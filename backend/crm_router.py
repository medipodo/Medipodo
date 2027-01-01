"""
Medipodo CRM router — isolated from the public form endpoint.

ALL admin-facing routes live here, under the `/api/crm` prefix. Two things flow
from that:

1. **Reverse-proxy protection is trivial.** You guard one path prefix
   (`/api/crm`) and the same rule covers every present and future CRM endpoint.
   See `CRM_PROTECTION.md` for ready-to-paste Nginx / Caddy / Cloudflare
   Zero Trust configs.

2. **In-app auth, if you later choose it, is a one-line change.** Every
   endpoint already depends on `require_admin`. Today that dependency is a
   no-op so the CRM stays open during development. Tomorrow, replace the body
   of `require_admin` with the check of your choice (shared header, Supabase
   JWT, signed cookie, etc.) and every endpoint is protected — no other code
   needs to change.
"""
from __future__ import annotations

import logging
import os
import secrets
from threading import Lock
from time import monotonic
from datetime import datetime, timedelta, timezone

import jwt
from typing import List, Optional

from fastapi import APIRouter, Depends, HTTPException, Request
from pydantic import BaseModel, ConfigDict

from supabase_service import (
    create_signed_urls,
    delete_assessment,
    get_assessment,
    list_assessments,
    ping_supabase,
    update_assessment,
)

logger = logging.getLogger("medipodo.crm")

# ---------------------------------------------------------------------------
# Shared-password authentication
# ---------------------------------------------------------------------------
auth_router = APIRouter(prefix="/api/crm/auth", tags=["crm-auth"])


class AdminLogin(BaseModel):
    password: str


# Per-process, per-client-IP lockout. Kept local so no database/schema changes
# are needed. A shared store is required if the service runs multiple workers.
_LOGIN_FAILURE_LIMIT = 7
_LOGIN_LOCK_SECONDS = 10 * 60
_LOGIN_WINDOW_SECONDS = 10 * 60
_login_attempts: dict[str, dict[str, float | int]] = {}
_login_attempts_lock = Lock()


def _login_client_ip(request: Request) -> str:
    # Render terminates the public connection and forwards the client address.
    forwarded = request.headers.get("x-forwarded-for", "")
    if forwarded:
        return forwarded.split(",", 1)[0].strip()[:64]
    if request.client and request.client.host:
        return request.client.host[:64]
    return "unknown"


def _login_lock_remaining(client_ip: str) -> int:
    now = monotonic()
    with _login_attempts_lock:
        state = _login_attempts.get(client_ip)
        if not state:
            return 0
        locked_until = float(state.get("locked_until", 0))
        if locked_until > now:
            return max(1, int(locked_until - now + 0.999))
        if locked_until:
            _login_attempts.pop(client_ip, None)
        return 0


def _record_failed_login(client_ip: str) -> int:
    now = monotonic()
    with _login_attempts_lock:
        # Remove expired entries to keep this small in a long-running process.
        for ip, state in list(_login_attempts.items()):
            locked_until = float(state.get("locked_until", 0))
            window_started = float(state.get("window_started", now))
            if (locked_until and locked_until <= now) or (
                not locked_until and now - window_started >= _LOGIN_WINDOW_SECONDS
            ):
                _login_attempts.pop(ip, None)

        state = _login_attempts.get(client_ip)
        if not state or now - float(state.get("window_started", now)) >= _LOGIN_WINDOW_SECONDS:
            state = {"count": 0, "window_started": now, "locked_until": 0}
        state["count"] = int(state["count"]) + 1
        if int(state["count"]) >= _LOGIN_FAILURE_LIMIT:
            state["locked_until"] = now + _LOGIN_LOCK_SECONDS
        _login_attempts[client_ip] = state
        locked_until = float(state["locked_until"])
        return max(0, int(locked_until - now + 0.999)) if locked_until else 0


@auth_router.post("/login")
async def crm_admin_login(payload: AdminLogin, request: Request):
    admin_password = os.environ.get("CRM_ADMIN_PASSWORD")
    session_secret = os.environ.get("CRM_SESSION_SECRET")
    if not admin_password or not session_secret:
        logger.error("CRM authentication environment variables are not configured")
        raise HTTPException(status_code=503, detail="CRM giriş sistemi henüz yapılandırılmadı.")
    client_ip = _login_client_ip(request)
    remaining = _login_lock_remaining(client_ip)
    if remaining:
        raise HTTPException(
            status_code=429,
            detail="Çok fazla hatalı giriş denemesi. 10 dakika sonra tekrar deneyin.",
            headers={"Retry-After": str(remaining)},
        )
    if not secrets.compare_digest(payload.password, admin_password):
        remaining = _record_failed_login(client_ip)
        if remaining:
            raise HTTPException(
                status_code=429,
                detail="7 hatalı giriş denemesi nedeniyle giriş 10 dakika kilitlendi.",
                headers={"Retry-After": str(remaining)},
            )
        raise HTTPException(status_code=401, detail="Şifre hatalı.")
    with _login_attempts_lock:
        _login_attempts.pop(client_ip, None)
    token = jwt.encode(
        {"sub": "crm-admin", "exp": datetime.now(timezone.utc) + timedelta(hours=12)},
        session_secret,
        algorithm="HS256",
    )
    return {"access_token": token, "token_type": "bearer", "expires_in": 43200}


def require_admin(request: Request) -> None:
    """Validate the signed bearer token for every protected CRM endpoint."""
    session_secret = os.environ.get("CRM_SESSION_SECRET")
    if not session_secret:
        raise HTTPException(status_code=503, detail="CRM giriş sistemi henüz yapılandırılmadı.")
    authorization = request.headers.get("authorization", "")
    scheme, _, token = authorization.partition(" ")
    if scheme.lower() != "bearer" or not token:
        raise HTTPException(status_code=401, detail="Oturum açmanız gerekiyor.")
    try:
        claims = jwt.decode(token, session_secret, algorithms=["HS256"])
        if claims.get("sub") != "crm-admin":
            raise jwt.InvalidTokenError("Invalid subject")
    except jwt.PyJWTError:
        raise HTTPException(status_code=401, detail="Oturum süresi doldu. Yeniden giriş yapın.")


# ---------------------------------------------------------------------------
# Constants & schemas
# ---------------------------------------------------------------------------
CRM_ALLOWED_STATUS = {"pending", "in_review", "contacted", "appointment_scheduled", "closed", "spam"}
CRM_UPDATABLE_FIELDS = {
    "status",
    "internal_notes",
    "reviewed_by",
    "reviewed_at",
    "appointment_date",
    "appointment_created",
}


class CRMUpdate(BaseModel):
    """Partial-update payload for an assessment record."""

    model_config = ConfigDict(extra="forbid")

    status: Optional[str] = None
    internal_notes: Optional[str] = None
    reviewed_by: Optional[str] = None
    reviewed_at: Optional[datetime] = None
    appointment_date: Optional[datetime] = None
    appointment_created: Optional[bool] = None


def _public_row(row: dict) -> dict:
    """Hook for future field redaction. Today: identity."""
    return row


# ---------------------------------------------------------------------------
# Router — every endpoint guarded by `require_admin`
# ---------------------------------------------------------------------------
router = APIRouter(
    prefix="/api/crm",
    tags=["crm"],
    dependencies=[Depends(require_admin)],
)


@router.get("/assessment-requests")
async def crm_list_requests(
    status: List[str] = [],  # noqa: B006 — FastAPI uses query repetition
    q: Optional[str] = None,
    limit: int = 100,
    offset: int = 0,
):
    statuses = [s for s in status if s in CRM_ALLOWED_STATUS]
    if status and not statuses:
        raise HTTPException(status_code=400, detail="Geçersiz status filtresi.")
    limit = max(1, min(limit, 200))
    offset = max(0, offset)
    try:
        rows = list_assessments(statuses=statuses or None, q=q, limit=limit, offset=offset)
    except Exception as exc:  # noqa: BLE001
        logger.exception("CRM list failed")
        raise HTTPException(status_code=502, detail="Veriler alınamadı.") from exc
    return {"items": [_public_row(r) for r in rows], "count": len(rows)}


@router.get("/assessment-requests/{record_id}")
async def crm_get_request(record_id: str):
    try:
        row = get_assessment(record_id)
    except Exception as exc:  # noqa: BLE001
        logger.exception("CRM get failed")
        raise HTTPException(status_code=502, detail="Kayıt alınamadı.") from exc
    if not row:
        raise HTTPException(status_code=404, detail="Kayıt bulunamadı.")

    image_paths = row.get("image_paths") or []
    images = create_signed_urls(image_paths, expires_in=3600) if image_paths else []

    return {**_public_row(row), "images": images}


@router.patch("/assessment-requests/{record_id}")
async def crm_update_request(record_id: str, payload: CRMUpdate):
    data = payload.model_dump(exclude_unset=True)
    if not data:
        raise HTTPException(status_code=400, detail="Güncellenecek alan yok.")

    # Whitelist (model already enforces — be explicit anyway)
    data = {k: v for k, v in data.items() if k in CRM_UPDATABLE_FIELDS}
    if not data:
        raise HTTPException(status_code=400, detail="Güncellenebilir alan yok.")

    if "status" in data and data["status"] not in CRM_ALLOWED_STATUS:
        raise HTTPException(status_code=400, detail="Geçersiz status değeri.")

    if "internal_notes" in data and data["internal_notes"] is not None:
        if len(data["internal_notes"]) > 8000:
            raise HTTPException(status_code=400, detail="İç notlar çok uzun (>8000).")

    if "reviewed_by" in data and data["reviewed_by"]:
        if len(data["reviewed_by"]) > 120:
            raise HTTPException(status_code=400, detail="reviewed_by çok uzun (>120).")

    # Auto-stamp reviewed_at when moving into in_review / contacted
    if data.get("status") in {"in_review", "contacted"} and "reviewed_at" not in data:
        data["reviewed_at"] = datetime.now(timezone.utc).isoformat()
    # Auto-flag appointment_created when appointment_date is provided
    if data.get("appointment_date") and "appointment_created" not in data:
        data["appointment_created"] = True

    # Convert datetimes to ISO strings for PostgREST
    for k in ("reviewed_at", "appointment_date"):
        if k in data and isinstance(data[k], datetime):
            data[k] = data[k].isoformat()

    try:
        updated = update_assessment(record_id, data)
    except Exception as exc:  # noqa: BLE001
        logger.exception("CRM update failed")
        raise HTTPException(status_code=502, detail="Güncelleme başarısız.") from exc
    if not updated:
        raise HTTPException(status_code=404, detail="Kayıt bulunamadı.")
    return _public_row(updated)


@router.delete("/assessment-requests/{record_id}", status_code=204)
async def crm_delete_request(record_id: str):
    """Permanently delete an assessment row and all attached storage images."""
    try:
        deleted = delete_assessment(record_id)
    except Exception as exc:  # noqa: BLE001
        logger.exception("CRM delete failed")
        raise HTTPException(status_code=502, detail="Kayıt silinemedi.") from exc
    if not deleted:
        raise HTTPException(status_code=404, detail="Kayıt bulunamadı.")
    return None


CRM_VERSION = "1.0.0"


@router.get("/health")
async def crm_health():
    """Lightweight health snapshot used by the CRM Settings modal."""
    supabase_ok = ping_supabase()
    return {
        "crm_version": CRM_VERSION,
        "backend": "ok",
        "supabase": "ok" if supabase_ok else "error",
        # The backend is hosted on Render — if this endpoint responded, Render
        # is up. Reported as a discrete field so the UI can show it explicitly.
        "render": "ok",
    }

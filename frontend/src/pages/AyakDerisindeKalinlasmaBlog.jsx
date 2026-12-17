import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import {
  ArrowLeft, Calendar, Clock, User, ChevronDown, ChevronUp,
  AlertTriangle, CheckCircle, Phone, Footprints, ShieldCheck
} from 'lucide-react';

const canonicalUrl = 'https://medipodo.com/blog/ayak-derisinde-kalinlasma-hiperkeratoz';

const faqItems = [
  {
    question: 'Ayak derisinde kalınlaşma neden olur?',
    answer: 'En sık nedenler tekrarlayan basınç ve sürtünmedir. Ayakkabı uyumsuzluğu, ayağın yük dağılımı, uzun süre ayakta kalma ve cilt kuruluğu da etkili olabilir. Kalınlaşmanın nedeni kişiye göre değişebilir.'
  },
  {
    question: 'Hiperkeratoz ile nasır aynı şey midir?',
    answer: 'Hiperkeratoz, derinin üst tabakasındaki keratin miktarının artmasıyla oluşan kalınlaşmayı tanımlayan genel bir terimdir. Nasır, çoğunlukla belirli bir noktadaki basınç ve sürtünmeyle ilişkili hiperkeratotik bir oluşumdur.'
  },
  {
    question: 'Ayak derisindeki kalınlaşma evde kesilebilir mi?',
    answer: 'Hayır. Jilet, makas veya benzeri kesici aletlerle deriyi kesmek yaralanma ve enfeksiyon riskini artırabilir. Özellikle diyabeti, dolaşım veya his kaybı bulunan kişiler kendi kendine müdahale etmemelidir.'
  },
  {
    question: 'Ayak derisi kalınlaşması tekrarlar mı?',
    answer: 'Kalınlaşmaya yol açan basınç veya sürtünme devam ederse yeniden oluşabilir. Bu nedenle yalnızca sertleşmiş deriyi uzaklaştırmak değil, altta yatan mekanik nedeni de değerlendirmek önemlidir.'
  },
  {
    question: 'Ne zaman uzmana başvurmalıyım?',
    answer: 'Ağrı, çatlama, kanama, kızarıklık, akıntı veya yürümeyi etkileyen hassasiyet varsa değerlendirme alınmalıdır. Diyabet, dolaşım bozukluğu ya da ayakta his kaybı bulunan kişilerde gecikmeden sağlık profesyoneline başvurulmalıdır.'
  }
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqItems.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer }
  }))
};

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Ayak Derisinde Kalınlaşma (Hiperkeratoz) Neden Olur?',
  description: 'Ayak derisinde kalınlaşmanın nedenlerini, hiperkeratoz ile nasır arasındaki ilişkiyi ve podolojik değerlendirme sürecini öğrenin.',
  author: { '@type': 'Person', name: 'Podolog Serdar Ceylan' },
  publisher: { '@type': 'Organization', name: 'Medipodo Ayak Sağlığı Merkezi', url: 'https://medipodo.com' },
  mainEntityOfPage: canonicalUrl,
  datePublished: '2026-12-17',
  dateModified: '2026-12-17'
};

const AyakDerisindeKalinlasmaBlog = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const toggleFaq = (index) => {
    setOpenFaqIndex((current) => current === index ? null : index);
  };

  return (
    <>
      <Helmet>
        <title>Ayak Derisinde Kalınlaşma Neden Olur? Hiperkeratoz | Medipodo</title>
        <meta name="description" content="Ayak derisinde kalınlaşma ve hiperkeratoz neden oluşur? Basınç, sürtünme, ayakkabı seçimi ve podolojik bakım hakkında Ankara Bağlıca Medipodo rehberi." />
        <meta name="keywords" content="ayak derisinde kalınlaşma, hiperkeratoz, ayak tabanı sertleşmesi, ayakta deri kalınlaşması, nasır, Ankara podolog, Etimesgut podoloji, Bağlıca podolog" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Ayak Derisinde Kalınlaşma (Hiperkeratoz) Neden Olur?" />
        <meta property="og:description" content="Ayak derisinde kalınlaşmanın nedenleri, nasırla ilişkisi ve doğru bakım yaklaşımı." />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:site_name" content="Medipodo Ayak Sağlığı Merkezi" />
        <meta property="og:locale" content="tr_TR" />
        <meta name="twitter:card" content="summary" />
        <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <article className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
        <header className="bg-gradient-to-r from-blue-950 to-blue-700 text-white pt-32 pb-14">
          <div className="container mx-auto px-4 max-w-5xl">
            <Link to="/blog" className="inline-flex items-center text-blue-100 hover:text-white mb-6">
              <ArrowLeft size={19} className="mr-2" /> Blog'a Dön
            </Link>
            <p className="text-sm font-semibold tracking-wide text-blue-200 mb-3">AYAK SAĞLIĞI · PODOLOJİ</p>
            <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-6">
              Ayak Derisinde Kalınlaşma (Hiperkeratoz) Neden Olur?
            </h1>
            <div className="flex flex-wrap gap-x-6 gap-y-3 text-blue-100 text-sm">
              <span className="inline-flex items-center"><User size={17} className="mr-2" /> Podolog Serdar Ceylan</span>
              <span className="inline-flex items-center"><Calendar size={17} className="mr-2" /> 17 Aralık 2026</span>
              <span className="inline-flex items-center"><Clock size={17} className="mr-2" /> 7 dakika okuma</span>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-12">
          <div className="max-w-4xl mx-auto">
            <figure className="mb-9 overflow-hidden rounded-2xl shadow-sm">
              <img
                src="/images/blog/ayak-derisinde-kalinlasma/ayak-derisinde-kalinlasma-hiperkeratoz.webp"
                alt="Hiperkeratoz nedeniyle topuk derisinde kuruluk ve kalınlaşma"
                className="w-full h-auto object-cover"
                width="1400"
                height="800"
                fetchPriority="high"
              />
            </figure>

            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-9">
              <p className="font-semibold text-blue-950 mb-3">Kısaca: Ayak derisi neden kalınlaşır?</p>
              <p className="text-gray-700 leading-relaxed">
                Ayak derisindeki kalınlaşma çoğunlukla cildin tekrarlayan basınç ve sürtünmeye karşı geliştirdiği koruyucu yanıttır. Ayakkabı uyumsuzluğu, ayağın yere basış biçimi ve uzun süre aynı bölgeye yük binmesi bu süreci etkileyebilir. Kalınlaşmanın nedenini anlamak, doğru bakımın ilk adımıdır.
              </p>
            </div>

            <section className="mb-10">
              <p className="text-lg text-gray-700 leading-relaxed mb-5">
                Ayak tabanında, topukta ya da parmak çevresinde zamanla sertleşen bir deri tabakası fark etmiş olabilirsiniz. Bazen yalnızca pürüzlü bir his verir; bazen ayakkabı giyerken veya yürürken rahatsızlık oluşturur. Bu görünümün arkasında çoğu zaman cildin kendini korumaya yönelik geliştirdiği kalınlaşma yanıtı bulunur.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Tıpta <strong>hiperkeratoz</strong> olarak adlandırılan bu durum, derinin en dış tabakasında keratin birikiminin artmasıyla ortaya çıkar. Her kalınlaşma aynı anlama gelmez. Görünümün bulunduğu yer, yayılımı, eşlik eden belirtiler ve kişinin ayak yapısı birlikte değerlendirilmelidir.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 border-l-4 border-blue-600 pl-4 mb-5">Hiperkeratoz nedir?</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Hiperkeratoz, cildin en üst tabakasında bulunan keratinin artmasına bağlı kalınlaşmayı ifade eder. Ayaklar gün boyunca vücut ağırlığını taşıdığı ve ayakkabı içinde sürtünmeye maruz kaldığı için bu değişiklik özellikle taban, topuk ve parmakların basınca açık bölgelerinde görülebilir.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Kalınlaşma bazen geniş bir alana yayılır, bazen de belirli bir noktada sınırlı kalır. Noktasal ve basınca bağlı sertleşmeler nasırla ilişkili olabilir. Ancak her deri kalınlaşmasını yalnızca görünümüne bakarak nasır olarak değerlendirmek doğru değildir.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 border-l-4 border-blue-600 pl-4 mb-6">Ayak derisi neden kalınlaşır?</h2>
              <div className="space-y-5">
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">1. Sürekli basınç ve sürtünme</h3>
                  <p className="text-gray-700 leading-relaxed">Yürürken veya ayakta dururken aynı bölgeye tekrar tekrar yük binmesi, cildin o alanı korumak için kalınlaşmasına yol açabilir. Özellikle tarak kemikleri altı, topuk kenarları ve parmak üstleri bu durumdan etkilenebilir.</p>
                </div>
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">2. Ayakkabının ayağa uygun olmaması</h3>
                  <p className="text-gray-700 leading-relaxed">Dar kalıplı, sert dikişli veya ayağın belirli noktalarını sıkan ayakkabılar sürtünmeyi artırabilir. Çok bol ayakkabılarda da ayağın içeride hareket etmesi benzer bir etki oluşturabilir.</p>
                </div>
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">3. Ayağın yük dağılımı ve basış özellikleri</h3>
                  <p className="text-gray-700 leading-relaxed">Ayak yapısı, parmakların pozisyonu ve yürüme sırasında yükün tabana dağılımı bazı bölgelerde basıncın artmasına neden olabilir. Aynı noktada tekrarlayan sertleşme varsa yalnızca deriyi değil, o bölgeye neden fazla yük bindiğini de değerlendirmek gerekir.</p>
                </div>
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">4. Cilt kuruluğu ve yaşla birlikte değişimler</h3>
                  <p className="text-gray-700 leading-relaxed">Cildin nemini kaybetmesi sertlik ve pürüzlülük hissini belirginleştirebilir. Yaşla birlikte cildin yapısında ve yağ üretiminde görülen değişimler de ayak derisinin daha kuru hissedilmesine katkıda bulunabilir.</p>
                </div>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 border-l-4 border-blue-600 pl-4 mb-5">Hiperkeratoz ile nasır arasındaki fark nedir?</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Hiperkeratoz, derideki kalınlaşmayı tarif eden genel bir kavramdır. Nasır ise çoğunlukla tekrarlayan basınç ve sürtünmenin belirli bir noktada oluşturduğu, daha sınırlı ve belirgin sertleşme şeklinde görülür. Bu nedenle nasır, hiperkeratotik değişikliklerin bir türü olarak düşünülebilir; ancak her hiperkeratoz nasır değildir.
              </p>
              <div className="bg-amber-50 border-l-4 border-amber-500 rounded-r-lg p-5 mb-5">
                <p className="text-gray-800">Kalınlaşmış her alan nasır olmayabilir. Siğil, egzama ve bazı farklı deri hastalıkları da benzer görünümler oluşturabilir. Şüpheli, ağrılı veya değişen lezyonlarda doğru değerlendirme önemlidir.</p>
              </div>
              <p className="text-gray-700 leading-relaxed">
                Nasır ve siğilin nasıl ayırt edildiğini merak ediyorsanız <Link to="/blog/nasir-sigil-farklari" className="text-blue-700 font-semibold underline">nasır ve siğil arasındaki farkları anlattığımız yazıyı</Link> da okuyabilirsiniz.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 border-l-4 border-blue-600 pl-4 mb-5">Ayak derisindeki kalınlaşma nasıl anlaşılır?</h2>
              <p className="text-gray-700 leading-relaxed mb-4">Kalınlaşan bölgede şu değişiklikler fark edilebilir:</p>
              <ul className="space-y-3 mb-5">
                {[
                  'Derinin çevresine göre daha sert veya kalın hissedilmesi',
                  'Sarımsı ya da mat bir görünüm oluşması',
                  'Yüzeyin pürüzlü ve kuru hale gelmesi',
                  'Basınç altında hassasiyet veya ağrı hissedilmesi',
                  'İleri kurulukta çatlakların gelişmesi'
                ].map((item) => (
                  <li key={item} className="flex items-start text-gray-700">
                    <CheckCircle className="text-blue-600 mr-3 mt-1 flex-shrink-0" size={19} /> {item}
                  </li>
                ))}
              </ul>
              <p className="text-gray-700 leading-relaxed">Bu belirtiler tek başına tanı koydurmaz. Özellikle renk değişikliği, kanama, yara veya belirgin ağrı varsa değerlendirme geciktirilmemelidir.</p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 border-l-4 border-blue-600 pl-4 mb-5">Ayak derisi kalınlaşması nasıl önlenir?</h2>
              <div className="bg-green-50 rounded-xl p-6">
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start"><ShieldCheck className="text-green-700 mr-3 mt-1 flex-shrink-0" size={19} /> Ayağı sıkmayan, uygun kalıplı ve rahat ayakkabılar tercih edin.</li>
                  <li className="flex items-start"><ShieldCheck className="text-green-700 mr-3 mt-1 flex-shrink-0" size={19} /> Ayak derisini düzenli nemlendirin; parmak aralarını nemli bırakmayın.</li>
                  <li className="flex items-start"><ShieldCheck className="text-green-700 mr-3 mt-1 flex-shrink-0" size={19} /> Aynı bölgede tekrarlayan sertleşmeyi fark ederseniz basınç nedenini değerlendirin.</li>
                  <li className="flex items-start"><ShieldCheck className="text-green-700 mr-3 mt-1 flex-shrink-0" size={19} /> Kalınlaşmış deriyi jilet, makas veya kesici aletlerle kendiniz çıkarmaya çalışmayın.</li>
                </ul>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 border-l-4 border-blue-600 pl-4 mb-5">Podolojik değerlendirme ve bakım süreci</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Kalınlaşmanın yeri, yaygınlığı, cildin durumu ve kişinin günlük yaşamda maruz kaldığı basınç birlikte ele alınır. Uygun görülen durumlarda sertleşmiş dokunun kontrollü şekilde uzaklaştırılması ve cildin bakımının planlanması gündeme gelebilir. Tekrarlayan sorunlarda ayakkabı, basış ve yük dağılımı gibi etkenlerin de değerlendirilmesi önem taşır.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Medipodo'da Ankara Etimesgut Bağlıca'da sunulan <Link to="/hizmet/ayak-bakimi" className="text-blue-700 font-semibold underline">medikal ayak bakımı</Link> ve <Link to="/hizmet/nasir-tedavisi" className="text-blue-700 font-semibold underline">nasır bakımı</Link> hakkında ilgili hizmet sayfalarından bilgi alabilirsiniz.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Kalınlaşma aynı noktada tekrar ediyorsa <Link to="/blog/nasir-neden-tekrar-eder" className="text-blue-700 font-semibold underline">nasırın neden tekrarladığına ilişkin yazımız</Link> da konuyu anlamanıza yardımcı olabilir.
              </p>
            </section>

            <section className="mb-12">
              <div className="bg-red-50 border border-red-200 rounded-xl p-6">
                <div className="flex items-start">
                  <AlertTriangle className="text-red-600 mr-3 mt-1 flex-shrink-0" size={23} />
                  <div>
                    <h2 className="text-xl font-bold text-gray-900 mb-2">Hangi durumlarda gecikmeden değerlendirme alınmalı?</h2>
                    <p className="text-gray-700 leading-relaxed">Şiddetli veya artan ağrı, kanama, açık yara, akıntı, yayılan kızarıklık ya da ısı artışı varsa sağlık profesyoneline başvurun. Diyabet, dolaşım bozukluğu veya ayakta his kaybı bulunan kişilerin kalınlaşmış deriye evde müdahale etmemesi özellikle önemlidir.</p>
                  </div>
                </div>
              </div>
            </section>

            <section className="mb-14">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-7">Sık Sorulan Sorular</h2>
              <div className="space-y-3">
                {faqItems.map((item, index) => (
                  <div key={item.question} className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                    <button
                      type="button"
                      onClick={() => toggleFaq(index)}
                      className="w-full px-5 py-4 text-left flex items-center justify-between hover:bg-blue-50"
                      aria-expanded={openFaqIndex === index}
                    >
                      <span className="font-semibold text-gray-900 pr-4">{item.question}</span>
                      {openFaqIndex === index ? <ChevronUp className="text-blue-700 flex-shrink-0" /> : <ChevronDown className="text-gray-500 flex-shrink-0" />}
                    </button>
                    {openFaqIndex === index && <p className="px-5 pb-5 text-gray-700 leading-relaxed">{item.answer}</p>}
                  </div>
                ))}
              </div>
            </section>

            <section className="bg-gradient-to-r from-blue-950 to-blue-700 text-white rounded-2xl p-8 md:p-10 mb-10">
              <div className="flex items-center mb-4"><Footprints size={27} className="mr-3" /><h2 className="text-2xl font-bold">Ayak sağlığınızı ihmal etmeyin</h2></div>
              <p className="text-blue-100 leading-relaxed mb-6">Ayak derisindeki kalınlaşma tekrarlıyorsa veya günlük yaşamınızı etkiliyorsa uygun değerlendirme için Medipodo ile iletişime geçebilirsiniz.</p>
              <div className="flex flex-wrap gap-3">
                <Link to="/iletisim" className="inline-flex items-center bg-white text-blue-900 px-6 py-3 rounded-full font-semibold hover:bg-blue-50">İletişim ve konum</Link>
                <a href="https://wa.me/905456569747" target="_blank" rel="noopener noreferrer" className="inline-flex items-center bg-green-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-green-400"><Phone size={18} className="mr-2" /> WhatsApp'tan yazın</a>
              </div>
            </section>

            <p className="text-sm text-gray-500 leading-relaxed border-t border-gray-200 pt-6">
              Bu yazı genel bilgilendirme amacıyla hazırlanmıştır; kişisel tanı veya tedavi önerisi yerine geçmez. Şikâyetleriniz için uygun sağlık profesyonelinden değerlendirme alın.
            </p>
          </div>
        </div>
      </article>
    </>
  );
};

export default AyakDerisindeKalinlasmaBlog;

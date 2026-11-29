import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { 
  Layers, ChevronRight, ShieldCheck, Zap, 
  Settings, Award, Sparkles, ArrowRight, Boxes, Microscope
} from 'lucide-react';

const ImplantSystems = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace('#', ''));
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash]);

  const sections = [
    {
      id: 'bluesky',
      title: 'blueSKY İmplant Sistemi',
      desc: 'Modern implantolojinin altın standardı. Tek aşamalı cerrahi ve anında yükleme için optimize edilmiş özgün yiv yapısı.',
      features: ['Hücre dostu yüzey', 'Mükemmel primer stabilite', 'Protez dostu platform switching'],
      image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80'
    },
    {
      id: 'copasky',
      title: 'copaSKY',
      desc: 'Kısa ve ultra kısa implant segmentinde lider çözüm. Yetersiz kemik yüksekliğinde kemik ogmentasyonu gerektirmeyen güvenli uygulama.',
      features: ['Ultra kısa gövde yapısı', 'Geniş yüzey alanı', 'Konik bağlantı teknolojisi'],
      image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80'
    },
    {
      id: 'cerrahi-setler-&-motorlar',
      title: 'Cerrahi Setler & Motorlar',
      desc: 'Hassasiyetin teknolojiyle buluştuğu nokta. Ergonomik tepsiler ve yüksek torklu akıllı cerrahi motor sistemleri.',
      features: ['Kişiselleştirilebilir dril setleri', 'Dokunmatik ekranlı motorlar', 'Sterilizasyon uyumlu tasarım'],
      image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80'
    },
    {
      id: 'protetik-komponentler',
      title: 'Protetik Komponentler',
      desc: 'Her vaka için kusursuz estetik. Standart abutmentlardan kişiye özel CAD/CAM çözümlerine kadar geniş ürün gamı.',
      features: ['Titanyum & Zirkonya seçenekleri', 'Yüksek hassasiyetli ölçü parçaları', 'Vida tutuculu estetik çözümler'],
      image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80'
    },
    {
      id: 'kemik-grefti-&-membran',
      title: 'Kemik Grefti & Membran',
      desc: 'Biyolojik rejenerasyonun anahtarı. Doğal ve sentetik greft materyalleri ile uzun ömürlü bariyer membranlar.',
      features: ['Hızlı kemik oluşumu', 'Biyo-uyumlu materyaller', 'Kontrollü rezorbsiyon'],
      image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80'
    },
    {
      id: 'dijital-implantoloji-(guide)',
      title: 'Dijital İmplantoloji (Guide)',
      desc: 'Hatasız cerrahi için dijital rehberler. Sanal planlamadan 3D yazıcı üretimine tam entegre iş akışı.',
      features: ['Sanal vaka planlama', '3D baskı cerrahi rehberler', 'Minimal invaziv yaklaşım'],
      image: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80'
    }
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Header Section */}
      <section className="pt-40 pb-20 bg-slate-50 border-b border-slate-100 relative overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 relative z-10">
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-sky-600 text-white rounded-full text-[10px] font-black tracking-widest uppercase mb-8">
            <Layers size={14} /> İMPLANT SİSTEMLERİ
          </div>
          <h1 className="text-6xl md:text-9xl font-black text-slate-900 leading-[0.8] tracking-tighter uppercase italic mb-8">
            Geleceğin <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-teal-500 not-italic">Restorasyonu.</span>
          </h1>
          <p className="text-xl text-slate-500 font-medium max-w-2xl uppercase leading-relaxed">
            Cerrahiden protetiğe, biyolojik rejenerasyondan dijital planlamaya kadar tek sistem mimarisiyle kliniğinizde kusursuzluğu yakalayın.
          </p>
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 grayscale pointer-events-none">
          <Layers size={800} className="text-sky-600 absolute -right-40 -top-40" />
        </div>
      </section>

      {/* Navigation Jumper */}
      <div className="sticky top-[80px] z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 py-4 hidden md:block">
        <div className="max-w-[1400px] mx-auto px-6 flex justify-between items-center">
          <div className="flex gap-6 overflow-x-auto no-scrollbar">
            {sections.map(s => (
              <a 
                key={s.id} 
                href={`#${s.id}`} 
                className="text-[10px] font-black text-slate-400 hover:text-sky-600 transition-colors uppercase tracking-widest whitespace-nowrap"
              >
                {s.title.split(' ')[0]}
              </a>
            ))}
          </div>
          <button className="bg-slate-900 text-white px-6 py-2.5 rounded-xl font-black text-[10px] tracking-widest uppercase hover:bg-sky-600 transition-all shadow-xl">Katalog İndir</button>
        </div>
      </div>

      {/* Content Sections */}
      <div className="max-w-[1400px] mx-auto px-6">
        {sections.map((section, index) => (
          <section 
            id={section.id} 
            key={section.id} 
            className={`py-24 md:py-40 border-b border-slate-100 last:border-0 scroll-mt-32 ${index % 2 !== 0 ? 'bg-slate-50/50 -mx-6 px-6' : ''}`}
          >
            <div className="grid lg:grid-cols-2 gap-16 md:gap-32 items-center">
              <div className={`${index % 2 !== 0 ? 'lg:order-2' : ''} space-y-10 text-left`}>
                <div className="space-y-4 text-left">
                  <span className="text-sky-600 font-black text-xs uppercase tracking-[0.4em] flex items-center gap-3 text-left">
                    <div className="w-8 md:w-12 h-[2px] bg-sky-600"></div> 0{index + 1}. BÖLÜM
                  </span>
                  <h2 className="text-4xl md:text-6xl font-black text-slate-900 leading-[0.9] tracking-tighter uppercase text-left">{section.title}</h2>
                </div>
                <p className="text-lg text-slate-500 font-medium leading-relaxed uppercase text-left">{section.desc}</p>
                <div className="grid gap-4 text-left">
                  {section.features.map(f => (
                    <div key={f} className="flex items-center gap-4 text-left">
                      <div className="w-6 h-6 bg-sky-50 rounded-lg flex items-center justify-center text-sky-600"><ShieldCheck size={14}/></div>
                      <span className="text-xs font-black text-slate-600 uppercase tracking-widest text-left">{f}</span>
                    </div>
                  ))}
                </div>
                <button className="group flex items-center gap-4 bg-slate-900 text-white px-10 py-5 rounded-[2rem] font-black text-[10px] tracking-widest uppercase hover:bg-sky-600 transition-all text-left">
                  ÜRÜN DETAYI <ArrowRight className="group-hover:translate-x-2 transition-transform" size={16} />
                </button>
              </div>
              <div className="relative group text-left">
                <div className="absolute inset-0 bg-sky-600 rounded-[3rem] md:rounded-[5rem] rotate-3 group-hover:rotate-0 transition-transform duration-700 opacity-10"></div>
                <div className="relative aspect-square md:aspect-video lg:aspect-square bg-slate-200 rounded-[3rem] md:rounded-[5rem] overflow-hidden border-8 border-white shadow-2xl">
                  <img 
                    src={section.image} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" 
                    alt={section.title} 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* Footer Support CTA */}
      <section className="bg-slate-950 py-24 text-center">
        <div className="max-w-4xl mx-auto px-6 space-y-12">
          <h2 className="text-4xl md:text-6xl font-black text-white leading-tight uppercase italic tracking-tighter">Uzman Desteğiyle <br/> Doğru Kararı Verin.</h2>
          <p className="text-slate-400 font-medium uppercase tracking-widest">Klinik vakanız için en uygun sistemi beraber seçelim.</p>
          <button className="bg-sky-600 text-white px-16 py-6 rounded-full font-black text-xs uppercase tracking-[0.3em] hover:bg-white hover:text-slate-950 transition-all shadow-2xl">DANIŞMANA SORUN</button>
        </div>
      </section>
    </div>
  );
};

export default ImplantSystems;

import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { 
  Scan, ChevronRight, ShieldCheck, Cpu, 
  Layers, Award, Sparkles, ArrowRight, Printer, Monitor
} from 'lucide-react';

const DigitalDentistry = () => {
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
      id: 'ağız-i̇çi-tarayıcılar',
      title: 'Ağız İçi Tarayıcılar',
      desc: 'SHINING 3D Aoralscan serisi ile konforlu ve yüksek hassasiyetli dijital ölçü deneyimi. Pudrasız, hızlı ve gerçek renkli tarama teknolojisi.',
      features: ['Yapay zeka destekli tarama', 'Klinik-Laboratuvar bulut entegrasyonu', 'Yüksek doğruluk oranı'],
      image: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80'
    },
    {
      id: 'laboratuvar-tarayıcıları',
      title: 'Laboratuvar Tarayıcıları',
      desc: 'Masaüstü taramada hız ve detay. Her türlü restorasyon için ultra hassas dijital veri elde etme kabiliyeti.',
      features: ['Otomatik tarama modları', 'Geniş tarama alanı', 'Artikülatör uyumluluğu'],
      image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80'
    },
    {
      id: '3d-yazıcılar-&-reçineler',
      title: '3D Yazıcılar & Reçineler',
      desc: 'AccuFab serisi ile klinikte anında üretim. Cerrahi rehberlerden geçici kuronlara kadar geniş uygulama yelpazesi.',
      features: ['Hızlı katmanlı üretim', 'Biyo-uyumlu reçine portföyü', 'Tak-çalıştır basitliği'],
      image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80'
    },
    {
      id: 'cad/cam-yazılımları',
      title: 'CAD/CAM Yazılımları',
      desc: 'Kullanıcı dostu arayüz ve akıllı tasarım araçları. Restorasyonlarınızı saniyeler içinde planlayın ve üretime gönderin.',
      features: ['exocad & Maestro entegrasyonu', 'Otomatik dizayn önerileri', 'Açık sistem mimarisi'],
      image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80'
    },
    {
      id: 'dijital-protez-iş-akışı',
      title: 'Dijital Protez İş Akışı',
      desc: 'Geleneksel yöntemleri geride bırakın. Ölçüden bitime kadar hatasız ve hızlı tam protez çözümleri.',
      features: ['Minimum randevu sayısı', 'Mükemmel doku uyumu', 'Dijital arşivleme avantajı'],
      image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80'
    },
    {
      id: 'şeffaf-plak-üretimi',
      title: 'Şeffaf Plak Üretimi',
      desc: 'Kendi ortodontik çözümlerinizi üretin. Planlamadan baskıya tam entegre şeffaf plak iş akışı.',
      features: ['Hızlı tedavi planlama', 'Yüksek çözünürlüklü baskı', 'Hassas bitirme protokolleri'],
      image: 'https://images.unsplash.com/photo-1576091160550-2173db999515?auto=format&fit=crop&q=80'
    }
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Header Section */}
      <section className="pt-40 pb-20 bg-cyan-50 relative overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 relative z-10">
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-cyan-600 text-white rounded-full text-[10px] font-black tracking-widest uppercase mb-8">
            <Scan size={14} /> DİJİTAL DİŞ HEKİMLİĞİ
          </div>
          <h1 className="text-6xl md:text-9xl font-black text-slate-900 leading-[0.8] tracking-tighter uppercase italic mb-8">
            Sanal <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-sky-500 not-italic">Mükemmellik.</span>
          </h1>
          <p className="text-xl text-slate-500 font-medium max-w-2xl uppercase leading-relaxed text-left">
            Ağız içi tarayıcıdan 3D yazıcı üretimine kadar kesintisiz ve hatasız iş akışı. SHINING 3D ekosistemi ile kliniğinizi geleceğe taşıyın.
          </p>
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <Cpu size={800} className="text-cyan-600 absolute -right-40 -top-40" />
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
                className="text-[10px] font-black text-slate-400 hover:text-cyan-600 transition-colors uppercase tracking-widest whitespace-nowrap"
              >
                {s.title.split(' ')[0]}
              </a>
            ))}
          </div>
          <button className="bg-cyan-600 text-white px-6 py-2.5 rounded-xl font-black text-[10px] tracking-widest uppercase hover:bg-slate-900 transition-all shadow-xl">İş Akışı Sunumu</button>
        </div>
      </div>

      {/* Content Sections */}
      <div className="max-w-[1400px] mx-auto px-6">
        {sections.map((section, index) => (
          <section 
            id={section.id} 
            key={section.id} 
            className={`py-24 md:py-40 border-b border-slate-100 last:border-0 scroll-mt-32 ${index % 2 !== 0 ? 'bg-cyan-50/20 -mx-6 px-6' : ''}`}
          >
            <div className="grid lg:grid-cols-2 gap-16 md:gap-32 items-center">
              <div className={`${index % 2 !== 0 ? 'lg:order-2' : ''} space-y-10 text-left`}>
                <div className="space-y-4 text-left">
                  <span className="text-cyan-600 font-black text-xs uppercase tracking-[0.4em] flex items-center gap-3 text-left">
                    <div className="w-8 md:w-12 h-[2px] bg-cyan-600"></div> 0{index + 1}. DİJİTAL SİSTEM
                  </span>
                  <h2 className="text-4xl md:text-6xl font-black text-slate-900 leading-[0.9] tracking-tighter uppercase text-left">{section.title}</h2>
                </div>
                <p className="text-lg text-slate-500 font-medium leading-relaxed uppercase text-left">{section.desc}</p>
                <div className="grid gap-4 text-left">
                  {section.features.map(f => (
                    <div key={f} className="flex items-center gap-4 text-left">
                      <div className="w-6 h-6 bg-cyan-50 rounded-lg flex items-center justify-center text-cyan-600"><ShieldCheck size={14}/></div>
                      <span className="text-xs font-black text-slate-600 uppercase tracking-widest text-left">{f}</span>
                    </div>
                  ))}
                </div>
                <button className="group flex items-center gap-4 bg-slate-900 text-white px-10 py-5 rounded-[2rem] font-black text-[10px] tracking-widest uppercase hover:bg-cyan-600 transition-all text-left">
                  SİSTEM DETAYI <ArrowRight className="group-hover:translate-x-2 transition-transform" size={16} />
                </button>
              </div>
              <div className="relative group text-left">
                <div className="absolute inset-0 bg-cyan-600 rounded-[3rem] md:rounded-[5rem] rotate-3 group-hover:rotate-0 transition-transform duration-700 opacity-10"></div>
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
      <section className="bg-cyan-600 py-24 text-center">
        <div className="max-w-4xl mx-auto px-6 space-y-12">
          <h2 className="text-4xl md:text-6xl font-black text-white leading-tight uppercase italic tracking-tighter text-left md:text-center">Dijital Dönüşümü <br/> Beraber Başlatalım.</h2>
          <p className="text-cyan-100 font-medium uppercase tracking-widest text-left md:text-center">SHINING 3D sistemlerinin kliniğinize entegrasyonu için uzman görüşü alın.</p>
          <button className="bg-white text-cyan-600 px-16 py-6 rounded-full font-black text-xs uppercase tracking-[0.3em] hover:bg-slate-900 hover:text-white transition-all shadow-2xl">DEMO TALEBİ</button>
        </div>
      </section>
    </div>
  );
};

export default DigitalDentistry;

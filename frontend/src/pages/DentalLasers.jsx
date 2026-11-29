import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { 
  Zap, ChevronRight, ShieldCheck, Activity, 
  Settings, Award, Sparkles, ArrowRight, Target, Microscope
} from 'lucide-react';

const DentalLasers = () => {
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
      id: 'er:yag-/-nd:yag-platformlar',
      title: 'Er:YAG / Nd:YAG Platformlar',
      desc: 'Sert ve yumuşak dokuda rakipsiz performans. TwinLight teknolojisi ile endodontiden estetiğe kadar geniş tedavi yelpazesi.',
      features: ['Fotona LightWalker serisi', 'Minimal invaziv cerrahi', 'Hızlı iyileşme süreci'],
      image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80'
    },
    {
      id: 'diyot-lazerler',
      title: 'Diyot Lazerler',
      desc: 'Yumuşak doku cerrahisi ve dekontaminasyonda taşınabilir güç. Yüksek enerji verimliliği ve hassas kesim kabiliyeti.',
      features: ['Kompakt tasarım', 'Fiber optik hassasiyet', 'Kanamasız cerrahi'],
      image: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80'
    },
    {
      id: 'endodontik-lazer-(twinlight)',
      title: 'Endodontik Lazer (TwinLight)',
      desc: 'Kök kanallarında %99.9 sterilizasyon. Ulaşılması zor alanlarda derinlemesine temizlik ve başarılı kanal tedavileri.',
      features: ['SWEEPS teknolojisi', 'Derinlemesine dezenfeksiyon', 'Daha az ağrı, daha çok başarı'],
      image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80'
    },
    {
      id: 'periodontal-uygulamalar',
      title: 'Periodontal Uygulamalar',
      desc: 'Diş eti hastalıklarında cerrahisiz çözümler. Lazer destekli yeni nesil periodontoloji protokolleri.',
      features: ['Subgingival küretaj', 'Peri-implantitis tedavisi', 'Bakteriyel yükün azaltılması'],
      image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80'
    },
    {
      id: 'fotobiyomodülasyon-(pbm)',
      title: 'Fotobiyomodülasyon (PBM)',
      desc: 'Hücresel düzeyde iyileşme. Post-operatif ağrı yönetimi ve doku rejenerasyonunu hızlandıran düşük seviyeli lazer terapisi.',
      features: ['Ağrı yönetimi', 'Ödem azaltma', 'Hızlı yara iyileşmesi'],
      image: 'https://images.unsplash.com/photo-1576091160550-2173db999515?auto=format&fit=crop&q=80'
    },
    {
      id: 'lazer-güvenliği-&-aksesuar',
      title: 'Lazer Güvenliği & Aksesuar',
      desc: 'Güvenli çalışma ortamı için profesyonel ekipmanlar. Koruyucu gözlüklerden duman tahliye sistemlerine tam koruma.',
      features: ['Onaylı koruyucu gözlükler', 'Duman tahliye üniteleri', 'Orijinal fiber uçlar'],
      image: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&q=80'
    }
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Header Section */}
      <section className="pt-40 pb-20 bg-slate-950 text-white relative overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 relative z-10">
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-red-600 text-white rounded-full text-[10px] font-black tracking-widest uppercase mb-8">
            <Zap size={14} /> DENTAL LAZERLER
          </div>
          <h1 className="text-6xl md:text-9xl font-black text-white leading-[0.8] tracking-tighter uppercase italic mb-8">
            Işığın <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-400 not-italic">Hassasiyeti.</span>
          </h1>
          <p className="text-xl text-slate-400 font-medium max-w-2xl uppercase leading-relaxed">
            Minimal invaziv tedavinin zirvesi. Fotona TwinLight teknolojisi ile diş hekimliğinde cerrahi sonrası iyileşmeyi yeniden tanımlayın.
          </p>
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <Zap size={800} className="text-red-600 absolute -right-40 -top-40" />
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
                className="text-[10px] font-black text-slate-400 hover:text-red-600 transition-colors uppercase tracking-widest whitespace-nowrap"
              >
                {s.title.split(' ')[0]}
              </a>
            ))}
          </div>
          <button className="bg-red-600 text-white px-6 py-2.5 rounded-xl font-black text-[10px] tracking-widest uppercase hover:bg-slate-900 transition-all shadow-xl">Teknoloji Sunumu</button>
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
                  <span className="text-red-600 font-black text-xs uppercase tracking-[0.4em] flex items-center gap-3 text-left">
                    <div className="w-8 md:w-12 h-[2px] bg-red-600"></div> 0{index + 1}. TEKNOLOJİ
                  </span>
                  <h2 className="text-4xl md:text-6xl font-black text-slate-900 leading-[0.9] tracking-tighter uppercase text-left">{section.title}</h2>
                </div>
                <p className="text-lg text-slate-500 font-medium leading-relaxed uppercase text-left">{section.desc}</p>
                <div className="grid gap-4 text-left">
                  {section.features.map(f => (
                    <div key={f} className="flex items-center gap-4 text-left">
                      <div className="w-6 h-6 bg-red-50 rounded-lg flex items-center justify-center text-red-600"><ShieldCheck size={14}/></div>
                      <span className="text-xs font-black text-slate-600 uppercase tracking-widest text-left">{f}</span>
                    </div>
                  ))}
                </div>
                <button className="group flex items-center gap-4 bg-slate-900 text-white px-10 py-5 rounded-[2rem] font-black text-[10px] tracking-widest uppercase hover:bg-red-600 transition-all text-left">
                  DETAYLI BİLGİ <ArrowRight className="group-hover:translate-x-2 transition-transform" size={16} />
                </button>
              </div>
              <div className="relative group text-left">
                <div className="absolute inset-0 bg-red-600 rounded-[3rem] md:rounded-[5rem] rotate-3 group-hover:rotate-0 transition-transform duration-700 opacity-10"></div>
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
      <section className="bg-red-600 py-24 text-center">
        <div className="max-w-4xl mx-auto px-6 space-y-12">
          <h2 className="text-4xl md:text-6xl font-black text-white leading-tight uppercase italic tracking-tighter text-left md:text-center">Klinik Potansiyelinizi <br/> Işık Hızıyla Artırın.</h2>
          <p className="text-red-100 font-medium uppercase tracking-widest text-left md:text-center">Fotona Lazer sistemleri hakkında klinik eğitim talebinde bulunun.</p>
          <button className="bg-white text-red-600 px-16 py-6 rounded-full font-black text-xs uppercase tracking-[0.3em] hover:bg-slate-900 hover:text-white transition-all shadow-2xl">RANDEVU ALIN</button>
        </div>
      </section>
    </div>
  );
};

export default DentalLasers;

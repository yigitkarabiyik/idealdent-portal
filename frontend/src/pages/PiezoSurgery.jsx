import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { 
  Microscope, ChevronRight, ShieldCheck, Zap, 
  Settings, Award, Sparkles, ArrowRight, Target, Activity
} from 'lucide-react';

const PiezoSurgery = () => {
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
      id: 'piezosurgery-üniteleri',
      title: 'Piezosurgery Üniteleri',
      desc: 'Mectron ile kemik cerrahisinde yeni bir çağ. Yumuşak dokuya zarar vermeyen, sadece kemiğe duyarlı ultrasonik kesim gücü.',
      features: ['Piezosurgery Touch teknolojisi', 'Otomatik tuning sistemi', 'Steril sulama hattı'],
      image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80'
    },
    {
      id: 'cerrahi-uçlar-(insert)',
      title: 'Cerrahi Uçlar (Insert)',
      desc: 'Her vaka için özel olarak tasarlanmış 80\'den fazla uç seçeneği. Titanyum nitrit kaplama ile maksimum dayanıklılık ve kesim performansı.',
      features: ['Altın uç teknolojisi', 'Hassas osteotomi uçları', 'Minimalist kemik kaybı'],
      image: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80'
    },
    {
      id: 'sinüs-lifting-setleri',
      title: 'Sinüs Lifting Setleri',
      desc: 'Kapalı ve açık sinüs operasyonlarında maksimum güvenlik. Schneider membranını koruyan özel uç tasarımları.',
      features: ['Hidrodinamik elevasyon', 'Güvenli membran ayrıştırma', 'Yüksek başarı oranı'],
      image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80'
    },
    {
      id: 'kemik-bloğu-&-greft-alımı',
      title: 'Kemik Bloğu & Greft Alımı',
      desc: 'Atravmatik kemik hasadı. Minimal invaziv yaklaşım ile donör bölgede hızlı iyileşme ve yüksek kaliteli otojen kemik.',
      features: ['Hassas blok kesimi', 'Sinir koruma garantisi', 'Kanamasız operasyon sahası'],
      image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80'
    },
    {
      id: 'periodontal-cerrahi',
      title: 'Periodontal Cerrahi',
      desc: 'Kök yüzeyi temizliğinden kemik şekillendirmeye kadar geniş uygulama alanı. Doku dostu ultrasonik mikrosurgery.',
      features: ['Etkin plak temizliği', 'Hassas kemik düzeltme', 'Daha az post-op şişlik'],
      image: 'https://images.unsplash.com/photo-1576091160550-2173db999515?auto=format&fit=crop&q=80'
    },
    {
      id: 'profilaksi-&-ultrasonik',
      title: 'Profilaksi & Ultrasonik',
      desc: 'Klinik hijyende Mectron kalitesi. Supra ve subgingival temizlikte ağrısız ve konforlu hasta deneyimi.',
      features: ['Combi touch entegrasyonu', 'Hassas güç ayarı', 'Geniş solüsyon seçeneği'],
      image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80'
    }
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Header Section */}
      <section className="pt-40 pb-20 bg-orange-50 relative overflow-hidden text-left">
        <div className="max-w-[1400px] mx-auto px-6 relative z-10 text-left">
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-orange-600 text-white rounded-full text-[10px] font-black tracking-widest uppercase mb-8 text-left">
            <Microscope size={14} /> PIEZOCERRAHİ
          </div>
          <h1 className="text-6xl md:text-9xl font-black text-slate-900 leading-[0.8] tracking-tighter uppercase italic mb-8 text-left">
            Selektif <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-500 not-italic text-left">Hassasiyet.</span>
          </h1>
          <p className="text-xl text-slate-500 font-medium max-w-2xl uppercase leading-relaxed text-left text-left">
            Mectron Piezosurgery® ile kemik cerrahisinde yumuşak dokuyu koruyun. Ultrasonik gücün cerrahi hassasiyetle buluştuğu orijinal teknoloji.
          </p>
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none text-left">
          <Microscope size={800} className="text-orange-600 absolute -right-40 -top-40 text-left" />
        </div>
      </section>

      {/* Navigation Jumper */}
      <div className="sticky top-[80px] z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 py-4 hidden md:block text-left">
        <div className="max-w-[1400px] mx-auto px-6 flex justify-between items-center text-left">
          <div className="flex gap-6 overflow-x-auto no-scrollbar text-left">
            {sections.map(s => (
              <a 
                key={s.id} 
                href={`#${s.id}`} 
                className="text-[10px] font-black text-slate-400 hover:text-orange-600 transition-colors uppercase tracking-widest whitespace-nowrap text-left"
              >
                {s.title.split(' ')[0]}
              </a>
            ))}
          </div>
          <button className="bg-orange-600 text-white px-6 py-2.5 rounded-xl font-black text-[10px] tracking-widest uppercase hover:bg-slate-900 transition-all shadow-xl text-left">Vaka Kitapçığı</button>
        </div>
      </div>

      {/* Content Sections */}
      <div className="max-w-[1400px] mx-auto px-6 text-left">
        {sections.map((section, index) => (
          <section 
            id={section.id} 
            key={section.id} 
            className={`py-24 md:py-40 border-b border-slate-100 last:border-0 scroll-mt-32 ${index % 2 !== 0 ? 'bg-orange-50/20 -mx-6 px-6' : ''} text-left`}
          >
            <div className="grid lg:grid-cols-2 gap-16 md:gap-32 items-center text-left">
              <div className={`${index % 2 !== 0 ? 'lg:order-2' : ''} space-y-10 text-left`}>
                <div className="space-y-4 text-left">
                  <span className="text-orange-600 font-black text-xs uppercase tracking-[0.4em] flex items-center gap-3 text-left">
                    <div className="w-8 md:w-12 h-[2px] bg-orange-600 text-left"></div> 0{index + 1}. TEKNOLOJİ
                  </span>
                  <h2 className="text-4xl md:text-6xl font-black text-slate-900 leading-[0.9] tracking-tighter uppercase text-left">{section.title}</h2>
                </div>
                <p className="text-lg text-slate-500 font-medium leading-relaxed uppercase text-left">{section.desc}</p>
                <div className="grid gap-4 text-left">
                  {section.features.map(f => (
                    <div key={f} className="flex items-center gap-4 text-left">
                      <div className="w-6 h-6 bg-orange-50 rounded-lg flex items-center justify-center text-orange-600 text-left"><ShieldCheck size={14}/></div>
                      <span className="text-xs font-black text-slate-600 uppercase tracking-widest text-left">{f}</span>
                    </div>
                  ))}
                </div>
                <button className="group flex items-center gap-4 bg-slate-900 text-white px-10 py-5 rounded-[2rem] font-black text-[10px] tracking-widest uppercase hover:bg-orange-600 transition-all text-left">
                  DETAYLI İNCELE <ArrowRight className="group-hover:translate-x-2 transition-transform text-left" size={16} />
                </button>
              </div>
              <div className="relative group text-left text-left">
                <div className="absolute inset-0 bg-orange-600 rounded-[3rem] md:rounded-[5rem] rotate-3 group-hover:rotate-0 transition-transform duration-700 opacity-10 text-left"></div>
                <div className="relative aspect-square md:aspect-video lg:aspect-square bg-slate-200 rounded-[3rem] md:rounded-[5rem] overflow-hidden border-8 border-white shadow-2xl text-left">
                  <img 
                    src={section.image} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 text-left" 
                    alt={section.title} 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent text-left"></div>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* Footer Support CTA */}
      <section className="bg-orange-600 py-24 text-center text-left">
        <div className="max-w-4xl mx-auto px-6 space-y-12 text-left">
          <h2 className="text-4xl md:text-6xl font-black text-white leading-tight uppercase italic tracking-tighter text-left md:text-center text-left">Cerrahi Güvenliğinizi <br/> En Üst Seviyeye Taşıyın.</h2>
          <p className="text-orange-100 font-medium uppercase tracking-widest text-left md:text-center text-left">Orijinal Mectron Piezosurgery® teknolojisi için klinik eğitim randevusu oluşturun.</p>
          <button className="bg-white text-orange-600 px-16 py-6 rounded-full font-black text-xs uppercase tracking-[0.3em] hover:bg-slate-900 hover:text-white transition-all shadow-2xl text-left">DANIŞMANA BAĞLANIN</button>
        </div>
      </section>
    </div>
  );
};

export default PiezoSurgery;

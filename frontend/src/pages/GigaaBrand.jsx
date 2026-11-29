import React, { useEffect } from 'react';
import { 
  Zap, ArrowRight, ShieldCheck, Activity, 
  Settings, Award, CheckCircle2, Target, Sparkles, Flame
} from 'lucide-react';

const GigaaBrand = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const technologies = [
    {
      title: 'Dental Diyot Lazerler',
      desc: 'Çok yönlü klinik uygulamalar için kompakt ve güçlü diyot sistemleri. Yumuşak doku cerrahisi ve dekontaminasyonda yüksek verim.',
      icon: <Flame className="text-blue-500" size={32} />,
      features: ['Çoklu Dalgaboyu Seçeneği', 'Taşınabilir Tasarım', 'Hassas Kesim Modları']
    },
    {
      title: 'Terapi ve Fizyoterapi',
      desc: 'Ağrı yönetimi ve biyo-stimülasyon için optimize edilmiş terapi protokolleri. Cerrahi sonrası hızlı iyileşme desteği.',
      icon: <Activity className="text-blue-500" size={32} />,
      features: ['PBM Uygulamaları', 'Geniş Başlık Seçenekleri', 'Kullanıcı Dostu Arayüz']
    }
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <section className="pt-48 pb-24 bg-slate-950 relative overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 relative z-10">
          <div className="inline-flex items-center gap-3 px-5 py-2 bg-blue-500 text-white rounded-full text-[10px] font-black tracking-widest uppercase mb-8">
            YENİLİKÇİ ÇÖZÜMLER
          </div>
          <h1 className="text-7xl md:text-9xl font-black text-white leading-[0.8] tracking-tighter uppercase italic mb-8 text-left">
            gigaa <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-sky-300 not-italic text-left">laser.</span>
          </h1>
          <p className="text-xl text-slate-400 font-medium max-w-2xl uppercase leading-relaxed text-left text-left">
            Ulaşılabilir lazer teknolojisi. Diş hekimliğinde diyot lazer uygulamalarını standart haline getiren fonksiyonel çözümler.
          </p>
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none text-left">
          <span className="text-[30rem] font-black text-blue-500 absolute -right-20 -top-20 italic text-left">G</span>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-32 max-w-[1400px] mx-auto px-6 text-left">
        <div className="grid lg:grid-cols-2 gap-24 items-center mb-40 text-left">
          <div className="space-y-12 text-left">
            <div className="space-y-6 text-left">
              <h2 className="text-5xl font-black text-slate-900 uppercase tracking-tighter leading-none text-left">Klinik Verimlilik <br /> & Taşınabilir Güç.</h2>
              <p className="text-lg text-slate-500 font-medium uppercase leading-relaxed text-left">Gigaa Laser, sunduğu gelişmiş diyot platformları ile her diş hekiminin lazer teknolojisinden faydalanmasını mümkün kılar.</p>
            </div>
            <div className="grid gap-6 text-left">
              {technologies.map((t, i) => (
                <div key={i} className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 group hover:bg-slate-900 transition-all duration-500 text-left">
                  <div className="flex gap-6 text-left">
                    <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform text-left">{t.icon}</div>
                    <div className="space-y-2 text-left">
                      <h4 className="text-xl font-black text-slate-900 group-hover:text-white uppercase tracking-tight text-left">{t.title}</h4>
                      <p className="text-sm text-slate-500 group-hover:text-slate-400 font-bold uppercase leading-snug text-left">{t.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative text-left">
            <div className="absolute inset-0 bg-blue-500 rounded-[4rem] rotate-3 opacity-10 text-left"></div>
            <div className="relative aspect-square rounded-[4rem] overflow-hidden border-8 border-white shadow-2xl text-left">
              <img src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80" className="w-full h-full object-cover text-left" alt="Gigaa Laser Technology" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-blue-500 py-24 text-white text-left">
        <div className="max-w-[1400px] mx-auto px-6 grid md:grid-cols-3 gap-12 text-center text-left">
          <div className="text-left md:text-center text-left">
            <p className="text-5xl font-black mb-2 italic text-left md:text-center text-left">15+</p>
            <p className="text-xs font-black tracking-widest uppercase opacity-80 text-left md:text-center text-left">Yıllık Uzmanlık</p>
          </div>
          <div className="text-left md:text-center text-left">
            <p className="text-5xl font-black mb-2 italic text-left md:text-center text-left">DIODE</p>
            <p className="text-xs font-black tracking-widest uppercase opacity-80 text-left md:text-center text-left">Diyot Lazer Uzmanı</p>
          </div>
          <div className="text-left md:text-center text-left">
            <p className="text-5xl font-black mb-2 italic text-left md:text-center text-left">60+</p>
            <p className="text-xs font-black tracking-widest uppercase opacity-80 text-left md:text-center text-left">Global Dağıtım Ağı</p>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="bg-white py-32 text-center text-left">
        <div className="max-w-4xl mx-auto px-6 space-y-10 text-left md:text-center text-left">
          <h2 className="text-5xl font-black text-slate-900 uppercase italic tracking-tighter text-left md:text-center text-left">Lazer Teknolojisiyle <br/> Tanışmanın En Kolay Yolu.</h2>
          <button className="bg-slate-900 text-white px-16 py-6 rounded-full font-black text-xs uppercase tracking-[0.3em] hover:bg-blue-500 transition-all shadow-2xl text-left md:text-center text-left">ÜRÜN SUNUMU İSTE</button>
        </div>
      </section>
    </div>
  );
};

export default GigaaBrand;

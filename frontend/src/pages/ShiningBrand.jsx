import React, { useEffect } from 'react';
import { 
  Scan, ArrowRight, ShieldCheck, Cpu, 
  Settings, Award, CheckCircle2, Monitor, Printer, Sparkles
} from 'lucide-react';

const ShiningBrand = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const technologies = [
    {
      title: 'Aoralscan Serisi',
      desc: 'Yapay zeka destekli ağız içi tarama teknolojisi. Pudrasız, yüksek hızlı ve gerçek renkli dijital ölçü deneyimi.',
      icon: <Scan className="text-cyan-500" size={32} />,
      features: ['AI Akıllı Tarama', 'Bulut Veri Entegrasyonu', 'Ergonomik Tasarım']
    },
    {
      title: 'AccuFab 3D Ekosistemi',
      desc: 'Klinik tipi 3D yazıcılar ve biyo-uyumlu reçinelerle üretimde hız. Cerrahi rehberden kalıcı restorasyona tam çözüm.',
      icon: <Printer className="text-cyan-500" size={32} />,
      features: ['Yüksek Hassasiyet', 'Geniş Materyal Yelpazesi', 'Hızlı Baskı']
    }
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <section className="pt-48 pb-24 bg-slate-950 relative overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 relative z-10">
          <div className="inline-flex items-center gap-3 px-5 py-2 bg-cyan-500 text-white rounded-full text-[10px] font-black tracking-widest uppercase mb-8">
            DİJİTAL DÖNÜŞÜM ÖNCÜSÜ
          </div>
          <h1 className="text-7xl md:text-9xl font-black text-white leading-[0.8] tracking-tighter uppercase italic mb-8 text-left">
            shining 3d <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-300 not-italic text-left">dental.</span>
          </h1>
          <p className="text-xl text-slate-400 font-medium max-w-2xl uppercase leading-relaxed text-left text-left">
            Dijital diş hekimliğinde uçtan uca çözüm. Tarayıcıdan yazıcıya, sanal dünyadan gerçek gülüşlere uzanan en kısa yol.
          </p>
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none text-left">
          <span className="text-[30rem] font-black text-cyan-500 absolute -right-20 -top-20 italic text-left">S</span>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-32 max-w-[1400px] mx-auto px-6 text-left">
        <div className="grid lg:grid-cols-2 gap-24 items-center mb-40 text-left">
          <div className="space-y-12 text-left">
            <div className="space-y-6 text-left">
              <h2 className="text-5xl font-black text-slate-900 uppercase tracking-tighter leading-none text-left">Geleceğin Kliniğini <br /> Bugün İnşa Edin.</h2>
              <p className="text-lg text-slate-500 font-medium uppercase leading-relaxed text-left">SHINING 3D Dental, sunduğu açık sistem mimarisi ile klinisyenlere özgürlük ve yüksek verimlilik sağlar.</p>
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
            <div className="absolute inset-0 bg-cyan-500 rounded-[4rem] rotate-3 opacity-10 text-left"></div>
            <div className="relative aspect-square rounded-[4rem] overflow-hidden border-8 border-white shadow-2xl text-left">
              <img src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80" className="w-full h-full object-cover text-left" alt="Shining 3D Dental Technology" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-cyan-500 py-24 text-white text-left">
        <div className="max-w-[1400px] mx-auto px-6 grid md:grid-cols-3 gap-12 text-center text-left">
          <div className="text-left md:text-center text-left">
            <p className="text-5xl font-black mb-2 italic text-left md:text-center text-left">2004</p>
            <p className="text-xs font-black tracking-widest uppercase opacity-80 text-left md:text-center text-left">Kuruluş Yılı</p>
          </div>
          <div className="text-left md:text-center text-left">
            <p className="text-5xl font-black mb-2 italic text-left md:text-center text-left">OPEN</p>
            <p className="text-xs font-black tracking-widest uppercase opacity-80 text-left md:text-center text-left">Açık Sistem Mimarisi</p>
          </div>
          <div className="text-left md:text-center text-left">
            <p className="text-5xl font-black mb-2 italic text-left md:text-center text-left">100K+</p>
            <p className="text-xs font-black tracking-widest uppercase opacity-80 text-left md:text-center text-left">Dünya Çapında Kullanıcı</p>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="bg-white py-32 text-center text-left">
        <div className="max-w-4xl mx-auto px-6 space-y-10 text-left md:text-center text-left">
          <h2 className="text-5xl font-black text-slate-900 uppercase italic tracking-tighter text-left md:text-center text-left">Dijital İş Akışınızı <br/> Hemen Optimize Edin.</h2>
          <button className="bg-slate-900 text-white px-16 py-6 rounded-full font-black text-xs uppercase tracking-[0.3em] hover:bg-cyan-500 transition-all shadow-2xl text-left md:text-center text-left">İŞ AKIŞI ANALİZİ İSTE</button>
        </div>
      </section>
    </div>
  );
};

export default ShiningBrand;

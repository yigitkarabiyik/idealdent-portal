import React, { useEffect } from 'react';
import { 
  ShieldCheck, ArrowRight, Layers, Sparkles, 
  Settings, Award, CheckCircle2, Microscope
} from 'lucide-react';

const BredentBrand = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const sections = [
    {
      title: 'İmplantolojide İnovasyon',
      desc: 'blueSKY ve copaSKY ile anında yükleme ve biyolojik genişlik korumasında dünya lideri çözümler.',
      icon: <Layers className="text-fuchsia-600" size={32} />,
      features: ['Prosthetic First Yaklaşımı', 'Bredent Bio-HPP Materyali', 'Cerrahi Hassasiyet']
    },
    {
      title: 'Protez ve Estetik',
      desc: 'Kişiye özel CAD/CAM bileşenleri ve estetik abutment çözümleriyle doğal görünümü yakalayın.',
      icon: <Sparkles className="text-fuchsia-600" size={32} />,
      features: ['Veneering Teknolojisi', 'Yüksek Biyo-uyumluluk', 'Hızlı İş Akışı']
    }
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <section className="pt-48 pb-24 bg-slate-950 relative overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 relative z-10">
          <div className="inline-flex items-center gap-3 px-5 py-2 bg-fuchsia-600 text-white rounded-full text-[10px] font-black tracking-widest uppercase mb-8">
            LİDER MARKA
          </div>
          <h1 className="text-7xl md:text-9xl font-black text-white leading-[0.8] tracking-tighter uppercase italic mb-8">
            bredent <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 to-purple-400 not-italic">medical.</span>
          </h1>
          <p className="text-xl text-slate-400 font-medium max-w-2xl uppercase leading-relaxed">
            Alman mühendisliği ile diş hekimliğinde "Anında Yükleme" ve "Kusursuz Estetik" vizyonunu hayata geçirin.
          </p>
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
          <span className="text-[30rem] font-black text-fuchsia-600 absolute -right-20 -top-20 italic">B</span>
        </div>
      </section>

      {/* Content */}
      <section className="py-32 max-w-[1400px] mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-24 items-center mb-40">
          <div className="space-y-12">
            <div className="space-y-6">
              <h2 className="text-5xl font-black text-slate-900 uppercase tracking-tighter leading-none">Biyolojik Mükemmellik <br/> & Fonksiyon.</h2>
              <p className="text-lg text-slate-500 font-medium uppercase leading-relaxed">bredent medical, cerrahiden protetiğe kadar tüm süreci tek bir ekosistemde birleştirerek klinisyenlere ve teknisyenlere hatasız bir çalışma ortamı sunar.</p>
            </div>
            <div className="grid gap-6">
              {sections.map((s, i) => (
                <div key={i} className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 group hover:bg-slate-900 transition-all duration-500">
                  <div className="flex gap-6">
                    <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">{s.icon}</div>
                    <div className="space-y-2">
                      <h4 className="text-xl font-black text-slate-900 group-hover:text-white uppercase tracking-tight">{s.title}</h4>
                      <p className="text-sm text-slate-500 group-hover:text-slate-400 font-bold uppercase leading-snug">{s.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-fuchsia-600 rounded-[4rem] rotate-3 opacity-10"></div>
            <div className="relative aspect-square rounded-[4rem] overflow-hidden border-8 border-white shadow-2xl">
              <img src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80" className="w-full h-full object-cover" alt="bredent" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-fuchsia-600 py-24 text-white">
        <div className="max-w-[1400px] mx-auto px-6 grid md:grid-cols-3 gap-12 text-center">
          <div>
            <p className="text-5xl font-black mb-2 italic">45+</p>
            <p className="text-xs font-black tracking-widest uppercase opacity-80">Yıllık Tecrübe</p>
          </div>
          <div>
            <p className="text-5xl font-black mb-2 italic">80+</p>
            <p className="text-xs font-black tracking-widest uppercase opacity-80">Ülkede Varlık</p>
          </div>
          <div>
            <p className="text-5xl font-black mb-2 italic">100%</p>
            <p className="text-xs font-black tracking-widest uppercase opacity-80">Alman Teknolojisi</p>
          </div>
        </div>
      </section>

      {/* Footer Support */}
      <section className="bg-white py-32 text-center">
        <div className="max-w-4xl mx-auto px-6 space-y-10">
          <h2 className="text-5xl font-black text-slate-900 uppercase italic tracking-tighter">Bredent Çözümleriyle <br/> Tanışın.</h2>
          <button className="bg-slate-900 text-white px-16 py-6 rounded-full font-black text-xs uppercase tracking-[0.3em] hover:bg-fuchsia-600 transition-all shadow-2xl">KATALOG TALEBİ</button>
        </div>
      </section>
    </div>
  );
};

export default BredentBrand;

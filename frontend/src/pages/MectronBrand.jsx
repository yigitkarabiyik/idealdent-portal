import React, { useEffect } from 'react';
import { 
  Microscope, ArrowRight, ShieldCheck, Activity, 
  Settings, Award, CheckCircle2, Zap, Sparkles, Waves
} from 'lucide-react';

const MectronBrand = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const technologies = [
    {
      title: 'Piezosurgery® Orijinali',
      desc: 'Mectron tarafından icat edilen ultrasonik kemik cerrahisi teknolojisi. Sadece kemiği kesen, yumuşak dokuya dokunmayan devrim.',
      icon: <Microscope className="text-orange-600" size={32} />,
      features: ['Maksimum Intraoperatif Görüş', 'Mikrometrik Kesim', 'Atravmatik Cerrahi']
    },
    {
      title: 'Profilaksi ve Hijyen',
      desc: 'Combi touch ve Multipiezo sistemleri ile supra ve subgingival temizlikte konforun yeni adı.',
      icon: <Waves className="text-orange-600" size={32} />,
      features: ['Ağrısız Tedavi', 'Hassas Güç Yönetimi', 'Ergonomik Tasarım']
    }
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <section className="pt-48 pb-24 bg-slate-950 relative overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 relative z-10">
          <div className="inline-flex items-center gap-3 px-5 py-2 bg-orange-600 text-white rounded-full text-[10px] font-black tracking-widest uppercase mb-8">
            İTALYAN TASARIMI & TEKNOLOJİSİ
          </div>
          <h1 className="text-7xl md:text-9xl font-black text-white leading-[0.8] tracking-tighter uppercase italic mb-8 text-left">
            mectron <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400 not-italic text-left">medical technology.</span>
          </h1>
          <p className="text-xl text-slate-400 font-medium max-w-2xl uppercase leading-relaxed text-left text-left">
            Ultrasonik cerrahinin mucidi. Diş hekimliğinde hassasiyetin ve klinik güvenliğin İtalyan mühendisliği ile buluştuğu nokta.
          </p>
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none text-left">
          <span className="text-[30rem] font-black text-orange-600 absolute -right-20 -top-20 italic text-left">m</span>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-32 max-w-[1400px] mx-auto px-6 text-left">
        <div className="grid lg:grid-cols-2 gap-24 items-center mb-40 text-left">
          <div className="space-y-12 text-left">
            <div className="space-y-6 text-left">
              <h2 className="text-5xl font-black text-slate-900 uppercase tracking-tighter leading-none text-left">Kemik Cerrahisinde <br /> Standartları Belirleyen Güç.</h2>
              <p className="text-lg text-slate-500 font-medium uppercase leading-relaxed text-left">Mectron, Piezosurgery® teknolojisi ile cerrahi prosedürleri daha güvenli, daha hızlı ve daha başarılı hale getirir.</p>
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
            <div className="absolute inset-0 bg-orange-600 rounded-[4rem] rotate-3 opacity-10 text-left"></div>
            <div className="relative aspect-square rounded-[4rem] overflow-hidden border-8 border-white shadow-2xl text-left">
              <img src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80" className="w-full h-full object-cover text-left" alt="Mectron Piezosurgery" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-orange-600 py-24 text-white text-left">
        <div className="max-w-[1400px] mx-auto px-6 grid md:grid-cols-3 gap-12 text-center text-left">
          <div className="text-left md:text-center text-left">
            <p className="text-5xl font-black mb-2 italic text-left md:text-center text-left">1979</p>
            <p className="text-xs font-black tracking-widest uppercase opacity-80 text-left md:text-center text-left">Kuruluş Yılı</p>
          </div>
          <div className="text-left md:text-center text-left">
            <p className="text-5xl font-black mb-2 italic text-left md:text-center text-left">ORIGINAL</p>
            <p className="text-xs font-black tracking-widest uppercase opacity-80 text-left md:text-center text-left">Piezosurgery® Mucidi</p>
          </div>
          <div className="text-left md:text-center text-left">
            <p className="text-5xl font-black mb-2 italic text-left md:text-center text-left">MADE IN ITALY</p>
            <p className="text-xs font-black tracking-widest uppercase opacity-80 text-left md:text-center text-left">Üstün Üretim Kalitesi</p>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="bg-white py-32 text-center text-left">
        <div className="max-w-4xl mx-auto px-6 space-y-10 text-left md:text-center text-left">
          <h2 className="text-5xl font-black text-slate-900 uppercase italic tracking-tighter text-left md:text-center text-left">Mectron Teknolojisiyle <br/> Cerrahi Konforu Keşfedin.</h2>
          <button className="bg-slate-900 text-white px-16 py-6 rounded-full font-black text-xs uppercase tracking-[0.3em] hover:bg-orange-600 transition-all shadow-2xl text-left md:text-center text-left">TEKNİK DOSYA TALEBİ</button>
        </div>
      </section>
    </div>
  );
};

export default MectronBrand;

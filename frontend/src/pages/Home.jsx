import React, { useState, useEffect } from 'react';
import { 
  Sparkles, ChevronDown, ArrowRight, Zap, Scan, 
  Layers, Microscope, ShieldCheck, Settings, BookOpen, 
  Truck, Clock, MapPin, FileText, Activity, Headphones, Award
} from 'lucide-react';
import TurkeyMap from 'turkey-map-react';
import { menuData } from '../data/navigation';

const Home = () => {
  const [settings, setSettings] = useState({});

  useEffect(() => {
    fetch('/api/settings')
      .then(res => res.json())
      .then(data => setSettings(data))
      .catch(err => console.error('Settings load error:', err));
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 scroll-smooth selection:bg-sky-100 selection:text-sky-900 text-left">
      {/* HERO SECTION - MOBILE OPTIMIZED */}
      <section className="relative h-screen min-h-[600px] flex items-center pt-20 overflow-hidden bg-white text-left">
        {settings.hero_bg_image && (
          <div className="absolute inset-0 z-0">
            <img 
              src={settings.hero_bg_image} 
              className="w-full h-full object-cover opacity-80 grayscale-[20%] hover:grayscale-0 transition-all duration-1000 scale-105" 
              alt="Hero Background" 
            />
            <div className="absolute inset-0 bg-gradient-to-r from-white/40 via-white/20 to-transparent lg:w-3/4"></div>
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/60"></div>
          </div>
        )}

        <div className="max-w-[1400px] mx-auto px-4 md:px-6 relative z-10 w-full text-left">
          <div className="max-w-4xl space-y-6 md:space-y-12 text-left">
            <div className="inline-flex items-center gap-3 px-4 py-2 bg-slate-900 text-white rounded-full text-[9px] md:text-[11px] font-black tracking-[0.2em] md:tracking-[0.3em] uppercase text-left">
              <Sparkles size={12} className="text-sky-400" />
              YETKİLİ SEKTÖR DİSTRİBÜTÖRÜ
            </div>
            <h1 className="text-[3.5rem] sm:text-[5rem] md:text-[8rem] lg:text-[9rem] font-black text-slate-900 leading-[0.85] md:leading-[0.8] tracking-tighter uppercase italic text-left">
              {settings.hero_pre_title || 'Klinik'} <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-teal-500 not-italic text-left">
                {settings.hero_title || 'Portal.'}
              </span>
            </h1>
            <div className="flex flex-col md:flex-row md:items-end gap-6 md:gap-10 text-left">
              <p className="text-lg md:text-2xl text-slate-500 md:text-slate-400 font-medium tracking-tight uppercase max-w-xl leading-snug text-left">
                {settings.hero_subtitle || '20 Yıllık Tecrübe, Dünya Lideri Markalar ve Uzman Eğitim Kadrosuyla Dijital Dönüşüm Başlıyor.'}
              </p>
              <button className="bg-sky-600 text-white p-8 md:p-10 rounded-full font-black text-[10px] md:text-xs hover:bg-slate-900 transition-all shadow-2xl shadow-sky-200 uppercase tracking-widest shrink-0 animate-bounce text-center self-start md:self-auto">
                KEŞFET <br className="hidden md:block"/> <ChevronDown className="mx-auto mt-1 md:mt-2" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAND 1 - RESPONSIVE GRID */}
      <section className="bg-white py-8 md:py-16 border-y border-slate-50 relative z-20 text-left">
        <div className="max-w-[1400px] mx-auto px-4 md:px-6 grid grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-4 md:gap-8 text-left">
          {[
            { label: 'Sektör Tecrübesi', val: '25+ Yıl', icon: <Award className="text-sky-600" /> },
            { label: 'Başarılı Vaka', val: '100Bin+', icon: <Activity className="text-emerald-600" /> },
            { label: 'Müşteri Memnuniyeti', val: '%99', icon: <Sparkles className="text-amber-500" /> },
            { label: 'Teknik Destek', val: '7/24 Yetkili', icon: <Headphones className="text-blue-600" /> }
          ].map((stat, i) => (
            <div key={i} className="flex flex-col items-center text-center space-y-2 group text-left">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-slate-50 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500 text-left">{stat.icon}</div>
              <span className="text-xl md:text-2xl font-black text-slate-900 tracking-tighter text-left">{stat.val}</span>
              <span className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest text-left">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* SOLUTIONS SECTION - MOBILE STACKED */}
      <section id="solutions" className="py-20 md:py-40 bg-slate-950 relative text-left">
        <div className="max-w-[1400px] mx-auto px-4 md:px-6 text-left">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start mb-16 md:mb-32 text-left">
            <div className="lg:col-span-4 lg:sticky lg:top-32 space-y-6 md:space-y-10 text-left">
               <span className="text-sky-400 font-black text-xs uppercase tracking-[0.4em] flex items-center gap-3 text-left">
                 <div className="w-8 md:w-12 h-[2px] bg-sky-400 text-left"></div> 01. ÇÖZÜMLER
               </span>
               <h2 className="text-4xl md:text-7xl font-black text-white leading-[0.9] tracking-tighter uppercase text-left">
                 {settings.solutions_title || 'Klinik İhtiyaç Odaklı Katalog.'}
               </h2>
               <p className="text-base md:text-lg text-slate-500 font-medium leading-relaxed max-w-xs uppercase text-left">
                 {settings.solutions_subtitle || 'CİHAZ BULMAK İÇİN MARKA BİLMENİZE GEREK YOK. UYGULAMA ALANINIZI SEÇİN.'}
               </p>
            </div>

            <div className="lg:col-span-8 space-y-6 md:space-y-8 text-left">
              {menuData.solutions.groups.map((group, i) => {
                const customBg = settings[`solution_${group.id}_bg`];
                return (
                  <div key={i} className={`group bg-white/5 rounded-[2.5rem] md:rounded-[4rem] p-8 md:p-12 lg:p-20 transition-all duration-700 ${group.hoverColor || 'hover:bg-sky-600'} lg:hover:translate-x-4 cursor-pointer relative overflow-hidden border border-white/5 hover:border-sky-400 text-left`}>
                    {customBg && (
                      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden text-left">
                        <img src={customBg} className="absolute inset-0 w-full h-full object-cover opacity-10 group-hover:opacity-40 transition-opacity duration-700 scale-100 text-left" alt="" />
                      </div>
                    )}
                    <div className="absolute top-[-10%] right-[-5%] opacity-5 group-hover:opacity-20 transition-opacity pointer-events-none text-white text-left scale-75 md:scale-100">
                      {group.icon}
                    </div>
                    <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-8 md:gap-12 text-left">
                      <div className="space-y-6 text-left">
                        <div className="flex items-center gap-4 md:gap-6 text-left">
                          <div className="w-16 h-16 md:w-20 md:h-20 bg-white/10 backdrop-blur rounded-2xl md:rounded-[2rem] shadow-sm flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 flex-shrink-0 text-left">
                             {React.cloneElement(group.icon, { size: 28, className: "text-sky-400 group-hover:text-white" })}
                          </div>
                          <div className="text-left">
                            <h3 className="text-2xl md:text-4xl font-black text-white transition-colors uppercase tracking-tight text-left">{group.label}</h3>
                            <p className="text-[9px] md:text-[11px] font-black text-sky-400 group-hover:text-sky-100 uppercase tracking-widest mt-1 text-left">{group.sublabel}</p>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-2 md:gap-3 text-left">
                          {group.items.slice(0, 3).map((item, j) => (
                            <span key={j} className="text-[9px] md:text-[10px] font-black px-3 py-1.5 md:px-4 md:py-2 bg-white/5 backdrop-blur-sm rounded-full text-slate-300 group-hover:bg-white/10 group-hover:text-white transition-all uppercase tracking-wider border border-white/5 text-left">
                              {item.name}
                            </span>
                          ))}
                          <span className="text-[9px] md:text-[10px] font-black px-3 py-1.5 md:px-4 md:py-2 bg-sky-600 text-white rounded-full group-hover:bg-white group-hover:text-sky-600 transition-all uppercase tracking-wider text-left">
                            +{group.items.length - 3}
                          </span>
                        </div>
                      </div>
                      <div className="w-14 h-14 md:w-20 md:h-20 rounded-full border-2 border-white/10 flex items-center justify-center group-hover:border-white group-hover:bg-white transition-all duration-500 text-left self-end sm:self-center">
                        <ArrowRight size={24} className="text-white/20 group-hover:text-sky-600 -rotate-45 group-hover:rotate-0 transition-all duration-500 text-left" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAND 2 - FLEXIBLE WRAP */}
      <section className="bg-white py-12 md:py-20 relative z-20 overflow-hidden text-left border-b border-slate-100">
         <div className="max-w-[1400px] mx-auto px-4 md:px-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10 md:gap-12 text-left">
            <div className="flex items-center gap-4 md:gap-6 text-left">
               <div className="w-12 h-12 md:w-16 md:h-16 bg-sky-50 rounded-2xl md:rounded-3xl flex items-center justify-center text-sky-600 text-left">
                  <ShieldCheck size={28} md:size={32} />
               </div>
               <div className="text-left">
                  <h3 className="text-xl md:text-2xl font-black text-slate-900 uppercase tracking-tighter leading-none text-left">Yetkili Teknik Servis</h3>
                  <p className="text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-widest mt-2 text-left">Fabrika Eğitimli Uzman Kadro & Orijinal Yedek Parça</p>
               </div>
            </div>
            <div className="hidden lg:block h-px w-32 bg-slate-100 text-left"></div>
            <div className="flex items-center gap-8 text-left">
               <div className="text-left">
                  <p className="text-2xl md:text-3xl font-black text-slate-900 tracking-tighter leading-none text-left">63</p>
                  <p className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1 text-left">İlde Hizmet</p>
               </div>
               <div className="text-left">
                  <p className="text-2xl md:text-3xl font-black text-slate-900 tracking-tighter leading-none text-left">82</p>
                  <p className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1 text-left">Yetkili Nokta</p>
               </div>
            </div>
            <button className="w-full lg:w-auto bg-slate-900 text-white px-8 md:px-10 py-4 md:py-5 rounded-2xl md:rounded-3xl font-black text-[10px] md:text-xs uppercase tracking-widest hover:bg-sky-600 transition-all shadow-xl shadow-slate-200 text-center">DESTEK TALEBİ OLUŞTUR</button>
         </div>
      </section>

      {/* BRANDS SECTION - GRID OPTIMIZED */}
      <section id="brands" className="py-20 md:py-40 bg-slate-950 overflow-hidden relative text-left">
        <div className="max-w-[1400px] mx-auto px-4 md:px-6 text-left">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 md:gap-16 mb-16 md:mb-32 text-left">
             <div className="space-y-6 md:space-y-10 text-left">
                <span className="text-sky-400 font-black text-xs uppercase tracking-[0.4em] flex items-center gap-3 text-left">
                  <div className="w-8 md:w-12 h-[2px] bg-sky-400 text-left"></div> 02. MARKALAR
                </span>
                <h2 className="text-5xl md:text-7xl lg:text-9xl font-black text-white leading-[0.8] tracking-tighter uppercase italic text-left">
                  {settings.brands_title || 'Global Teknoloji.'}
                </h2>
             </div>
             <p className="text-lg md:text-xl text-slate-500 font-medium max-w-sm uppercase leading-snug text-left">
               {settings.brands_subtitle || 'DÜNYA LİDERİ ÜRETİCİLERİN TÜRKİYE\'DEKİ TEK ADRESİ.'}
             </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
             {[
               { id: 'fotona', name: 'Fotona', char: 'F', color: 'from-red-600 to-red-900' },
               { id: 'bredent', name: 'bredent', char: 'b', color: 'from-fuchsia-600 to-fuchsia-900' },
               { id: 'mectron', name: 'mectron', char: 'm', color: 'from-orange-500 to-orange-800' },
               { id: 'shining', name: 'SHINING 3D', char: 'S', color: 'from-cyan-500 to-cyan-800' }
             ].map((brand, i) => {
               const brandBg = settings[`brand_${brand.id}_bg`];
               return (
                <div key={i} className={`group relative h-[25rem] md:h-[35rem] rounded-[2.5rem] md:rounded-[4rem] overflow-hidden bg-slate-900 cursor-pointer text-left`}>
                    {brandBg && (
                      <img src={brandBg} className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-all duration-700 text-left" alt={brand.name} />
                    )}
                    <div className={`absolute inset-0 bg-gradient-to-b ${brand.color} opacity-0 group-hover:opacity-80 transition-opacity duration-700 text-left`}></div>
                    <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-between z-10 text-white text-left">
                      <span className="text-6xl md:text-8xl font-black opacity-10 group-hover:opacity-30 transition-opacity uppercase italic tracking-tighter text-left">{brand.char}</span>
                      <h4 className="text-2xl md:text-4xl font-black uppercase tracking-tighter transform translate-y-6 md:translate-y-12 group-hover:translate-y-0 transition-transform duration-700 text-left">{brand.name}</h4>
                    </div>
                </div>
               );
             })}
          </div>
        </div>
      </section>

      {/* TRANSITION DIV 1 - WHITE DIV */}
      <div className="h-24 md:h-40 bg-white w-full"></div>

      {/* ACADEMY SECTION */}
      <section id="academy" className="py-24 md:py-48 bg-white relative overflow-hidden text-left">
        <div className="max-w-[1400px] mx-auto px-4 md:px-6 text-left">
          <div className="grid lg:grid-cols-2 gap-16 md:gap-32 items-center text-left">
            <div className="space-y-8 md:space-y-12 text-left">
              <span className="text-sky-600 font-black text-xs uppercase tracking-[0.4em] flex items-center gap-3 text-left">
                <div className="w-8 md:w-12 h-[2px] bg-sky-600 text-left"></div> 03. AKADEMİ
              </span>
              <h2 className="text-5xl md:text-8xl font-black text-slate-900 leading-[0.9] tracking-tighter uppercase text-left">
                {settings.academy_title || 'Bilgiyle Dönüşün.'}
              </h2>
              <p className="text-lg md:text-xl text-slate-500 font-medium leading-relaxed max-w-xl uppercase text-left">
                {settings.academy_subtitle || 'TEKNOLOJİ SADECE BİR ARAÇTIR. ONU SANATA DÖNÜŞTÜREN İSE EĞİTİMDİR. UZMAN KADROMUZLA GELECEĞİN DİŞ HEKİMLİĞİNE HAZIRLANIN.'}
              </p>
              <div className="flex flex-col sm:flex-row gap-6 text-left">
                <button className="bg-sky-600 text-white px-10 py-5 rounded-3xl font-black text-xs uppercase tracking-widest hover:bg-slate-900 transition-all shadow-xl shadow-sky-100 text-left">EĞİTİM TAKVİMİ</button>
                <button className="flex items-center gap-4 text-slate-900 font-black text-xs uppercase tracking-widest hover:text-sky-600 transition-colors group text-left">
                   E-ÖĞRENME PORTALI <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform text-left" />
                </button>
              </div>
            </div>
            <div className="relative group text-left">
               <div className="absolute inset-0 bg-sky-600 rounded-[3rem] md:rounded-[5rem] rotate-3 group-hover:rotate-0 transition-transform duration-700 text-left"></div>
               <div className="relative aspect-[4/5] md:aspect-square bg-slate-100 rounded-[3rem] md:rounded-[5rem] overflow-hidden border-8 border-white shadow-2xl text-left">
                  <img 
                    src={settings.academy_image || "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80"} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 text-left" 
                    alt="Academy" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent text-left"></div>
                  <div className="absolute bottom-12 left-12 text-white text-left">
                    <div className="flex items-center gap-3 mb-2 text-left">
                      <BookOpen className="text-sky-400 text-left" />
                      <span className="text-xs font-black tracking-widest uppercase text-left">CANLI CERRAHİ EĞİTİMLERİ</span>
                    </div>
                    <p className="text-2xl font-black uppercase tracking-tight text-left">Vaka Başında Öğrenme Deneyimi</p>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRANSITION DIV 2 - WHITE DIV */}
      <div className="h-24 md:h-40 bg-white w-full border-b border-slate-50"></div>

      {/* DEALERS SECTION */}
      <section id="dealers" className="py-24 md:py-48 bg-white text-left">
        <div className="max-w-[1400px] mx-auto px-4 md:px-6 text-left">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-12 mb-24 md:mb-32 text-left">
            <div className="space-y-8 md:space-y-12 text-left">
              <span className="text-sky-600 font-black text-xs uppercase tracking-[0.4em] flex items-center gap-3 text-left">
                <div className="w-8 md:w-12 h-[2px] bg-sky-600 text-left"></div> 04. YETKİLİ BAYİLER
              </span>
              <h2 className="text-5xl md:text-8xl font-black text-slate-900 leading-[0.9] tracking-tighter uppercase text-left">
                {settings.dealers_title || 'Size En Yakın Nokta.'}
              </h2>
            </div>
            <p className="text-lg md:text-xl text-slate-500 font-medium max-w-sm uppercase leading-snug text-left">
              {settings.dealers_subtitle || 'TÜRKİYE GENELİNDE YAYGIN BAYİ AĞIMIZLA HER AN YANINIZDAYIZ.'}
            </p>
          </div>

          {/* INTERACTIVE TURKEY MAP */}
          <div className="relative bg-slate-50 rounded-[3rem] p-8 md:p-20 overflow-hidden border border-slate-100 text-left">
            <div className="grid lg:grid-cols-12 gap-12 items-center text-left">
              <div className="lg:col-span-8 text-left">
                <div className="turkey-map-container">
                   <TurkeyMap 
                     hoverable={true}
                     customStyle={{
                       idleColor: '#e2e8f0',
                       hoverColor: '#0284c7',
                    }}
                   />
                </div>
              </div>
              <div className="lg:col-span-4 space-y-8 text-left">
                <div className="p-10 bg-white rounded-[2.5rem] shadow-sm border border-slate-100 text-left">
                   <div className="flex items-center gap-4 mb-6 text-left">
                      <div className="w-12 h-12 bg-sky-50 rounded-xl flex items-center justify-center text-sky-600 text-left">
                         <MapPin size={24} />
                      </div>
                      <div className="text-left">
                         <h4 className="text-xl font-black text-slate-900 uppercase tracking-tighter text-left">Bölge Seçimi</h4>
                         <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-left">Haritadan bir il seçin</p>
                      </div>
                   </div>
                   <div className="space-y-4 text-left">
                      <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl text-left">
                         <span className="text-xs font-black text-slate-400 uppercase text-left">Aktif Noktalar</span>
                         <span className="text-lg font-black text-slate-900 text-left">82</span>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl text-left">
                         <span className="text-xs font-black text-slate-400 uppercase text-left">Yetkili Servis</span>
                         <span className="text-lg font-black text-slate-900 text-left">24</span>
                      </div>
                   </div>
                </div>
                <button className="w-full bg-slate-900 text-white p-8 rounded-[2rem] font-black text-xs uppercase tracking-widest hover:bg-sky-600 transition-all text-left">
                  TÜM BAYİ LİSTESİ <ArrowRight className="inline ml-2" size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 py-20 md:py-32 text-slate-500 text-left">
        <div className="max-w-[1400px] mx-auto px-4 md:px-6 text-center space-y-8 md:space-y-12 text-left">
           <div className="flex flex-col items-center gap-4 md:gap-6 text-left">
              <div className="w-12 h-12 md:w-14 md:h-14 bg-sky-600 rounded-2xl flex items-center justify-center text-white font-black text-xl md:text-2xl shadow-xl shadow-sky-600/20 text-left">İ</div>
              <span className="text-[9px] md:text-[11px] font-black text-slate-400 uppercase tracking-[0.4em] md:tracking-[0.6em] text-center max-w-xs md:max-w-none">© 2026 İDEALDENT SAĞLIK ÜRÜNLERİ A.Ş. — TÜM HAKLARI SAKLIDIR.</span>
           </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;

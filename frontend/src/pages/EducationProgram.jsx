import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { 
  Calendar, Clock, MapPin, Users, Ticket, 
  ChevronRight, Sparkles, BookOpen, Star, Filter
} from 'lucide-react';

const EducationProgram = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    fetch('/api/events')
      .then(res => res.json())
      .then(data => {
        setEvents(data);
        setLoading(false);
      })
      .catch(err => console.error('Events load error:', err));
  }, []);

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-slate-50 font-black uppercase text-slate-300 tracking-[0.4em]">Akademi Verileri Yükleniyor...</div>;

  return (
    <div className="bg-slate-50 min-h-screen pb-40">
      {/* Header */}
      <section className="pt-48 pb-20 bg-slate-950 text-white relative overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 relative z-10">
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-sky-600 text-white rounded-full text-[10px] font-black tracking-widest uppercase mb-8">
            <Calendar size={14} /> AKADEMİ TAKVİMİ
          </div>
          <h1 className="text-6xl md:text-9xl font-black text-white leading-[0.8] tracking-tighter uppercase italic mb-8 text-left">
            Bilgi <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-teal-400 not-italic">Sahnesi.</span>
          </h1>
          <p className="text-xl text-slate-400 font-medium max-w-2xl uppercase leading-relaxed text-left text-left">
            Geleceğin diş hekimliği koltuğunda oturmak için doğru yerdesiniz. Uzman eğitmenlerle en güncel klinik vakalar.
          </p>
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none text-left">
          <BookOpen size={800} className="text-sky-600 absolute -right-40 -top-40 text-left" />
        </div>
      </section>

      {/* Booking Filter/Bar */}
      <div className="max-w-[1400px] mx-auto px-6 -mt-10 relative z-20 text-left">
         <div className="bg-white rounded-3xl p-6 shadow-2xl border border-slate-100 flex flex-col md:flex-row items-center gap-8 text-left">
            <div className="flex-1 flex items-center gap-6 w-full border-b md:border-b-0 md:border-r border-slate-100 pb-4 md:pb-0 text-left">
               <Filter className="text-sky-600 text-left" />
               <div className="text-left">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-left">Eğitim Türü</p>
                  <select className="text-sm font-black text-slate-900 bg-transparent outline-none uppercase tracking-tighter text-left">
                     <option>Tüm Programlar</option>
                     <option>Cerrahi Eğitimler</option>
                     <option>Lazer Kursları</option>
                     <option>Dijital Workshop</option>
                  </select>
               </div>
            </div>
            <div className="flex-1 flex items-center gap-6 w-full border-b md:border-b-0 md:border-r border-slate-100 pb-4 md:pb-0 text-left">
               <MapPin className="text-sky-600 text-left" />
               <div className="text-left">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-left">Lokasyon</p>
                  <select className="text-sm font-black text-slate-900 bg-transparent outline-none uppercase tracking-tighter text-left">
                     <option>Tüm Türkiye</option>
                     <option>İstanbul</option>
                     <option>Ankara</option>
                     <option>İzmir</option>
                  </select>
               </div>
            </div>
            <div className="flex-1 flex items-center gap-6 w-full text-left">
               <Users className="text-sky-600 text-left" />
               <div className="text-left">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-left">Kapasite</p>
                  <p className="text-sm font-black text-slate-900 uppercase tracking-tighter text-left">Müsaitlik Durumu</p>
               </div>
            </div>
            <button className="bg-sky-600 text-white px-10 py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-900 transition-all w-full md:w-auto shadow-xl shadow-sky-100 text-left">
               UYGULA
            </button>
         </div>
      </div>

      {/* Main Events List */}
      <section className="py-24 max-w-[1400px] mx-auto px-6 text-left">
        <div className="flex items-center justify-between mb-16 text-left">
           <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter italic text-left">Yaklaşan Oturumlar</h2>
           <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] text-left">Eylül 2026 Sezonu</span>
        </div>

        <div className="space-y-6 text-left">
           {events.map((event) => (
             <div key={event.id} className="group bg-white rounded-[2.5rem] border border-slate-100 hover:border-sky-200 transition-all duration-500 overflow-hidden flex flex-col lg:flex-row items-stretch shadow-sm hover:shadow-2xl text-left">
                {/* Date Side */}
                <div className="lg:w-48 bg-slate-950 p-8 flex flex-col items-center justify-center text-center space-y-2 relative overflow-hidden text-left">
                   {event.isHot === 1 && <div className="absolute top-0 left-0 w-full h-1 bg-sky-500 text-left"></div>}
                   <span className="text-4xl font-black text-white italic tracking-tighter leading-none text-left">{event.date}</span>
                   <span className="text-[10px] font-bold text-sky-400 uppercase tracking-[0.3em] text-left">{event.day}</span>
                   <div className="mt-4 pt-4 border-t border-white/10 w-full text-left">
                      <span className="text-xs font-black text-white/50 tracking-widest text-left">{event.price}</span>
                   </div>
                </div>

                {/* Content Side */}
                <div className="flex-1 p-8 lg:p-12 flex flex-col lg:flex-row justify-between gap-10 text-left">
                   <div className="space-y-6 max-w-xl text-left">
                      <div className="flex items-center gap-4 text-left">
                         <span className="bg-sky-50 text-sky-600 text-[9px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest text-left">{event.category}</span>
                         <div className="flex items-center gap-2 text-slate-400 text-left">
                            <Clock size={14} className="text-left" />
                            <span className="text-[10px] font-bold uppercase tracking-widest text-left">{event.time}</span>
                         </div>
                      </div>
                      <h3 className="text-3xl font-black text-slate-900 group-hover:text-sky-600 transition-colors uppercase leading-tight tracking-tighter text-left">{event.title}</h3>
                      <div className="flex flex-wrap items-center gap-8 text-left">
                         <div className="flex items-center gap-3 text-left">
                            <MapPin size={18} className="text-slate-300 text-left" />
                            <span className="text-[11px] font-black text-slate-500 uppercase tracking-widest text-left">{event.location}</span>
                         </div>
                         <div className="flex items-center gap-3 text-left">
                            <Users size={18} className="text-slate-300 text-left" />
                            <span className="text-[11px] font-black text-slate-500 uppercase tracking-widest text-left">{event.instructor}</span>
                         </div>
                      </div>
                   </div>

                   <div className="flex flex-col justify-between items-end gap-6 text-left">
                      <div className="text-right text-left">
                         <span className={`text-[10px] font-black uppercase tracking-widest ${event.status.includes('Sınırlı') ? 'text-amber-500' : 'text-emerald-500'} text-left`}>
                            • {event.status}
                         </span>
                      </div>
                      <button className="bg-slate-900 text-white px-10 py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-sky-600 transition-all flex items-center gap-4 shadow-xl text-left">
                         BİLET AL <ChevronRight size={18} className="text-left" />
                      </button>
                   </div>
                </div>
             </div>
           ))}
        </div>

        <div className="mt-20 text-center text-left">
           <button className="bg-transparent border-2 border-slate-200 text-slate-400 px-12 py-5 rounded-full font-black text-[10px] uppercase tracking-widest hover:border-sky-600 hover:text-sky-600 transition-all text-left">DAHA FAZLA GÖSTER</button>
        </div>
      </section>

      {/* Visual Banner */}
      <section className="max-w-[1400px] mx-auto px-6 text-left">
         <div className="relative h-[30rem] rounded-[4rem] overflow-hidden bg-slate-950 text-left">
            <img src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80" className="absolute inset-0 w-full h-full object-cover opacity-40 grayscale-[50%] text-left" alt="Akademi" />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/40 to-transparent flex items-center px-20 text-left">
               <div className="max-w-xl space-y-8 text-left">
                  <div className="w-16 h-16 bg-sky-600 rounded-3xl flex items-center justify-center text-white shadow-2xl shadow-sky-600/20 text-left">
                     <Star size={32} fill="currentColor" className="text-left" />
                  </div>
                  <h2 className="text-6xl font-black text-white uppercase italic leading-[0.9] tracking-tighter text-left">Kurumsal <br /> Eğitimler.</h2>
                  <p className="text-slate-400 font-medium uppercase tracking-widest leading-relaxed text-left">Ekibiniz için kişiselleştirilmiş klinik eğitim protokolleri ve yerinde danışmanlık hizmetleri.</p>
                  <button className="bg-white text-slate-950 px-10 py-5 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-sky-600 hover:text-white transition-all text-left">TALEP OLUŞTUR</button>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
};

export default EducationProgram;

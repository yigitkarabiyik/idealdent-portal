import React, { useState, useEffect } from 'react';
import { 
  Calendar, Plus, Trash2, Edit3, Save, X, Image as ImageIcon,
  CheckCircle2, AlertCircle, Clock, MapPin, Users, Tag, Star
} from 'lucide-react';

const AdminEvents = ({ token }) => {
  const [events, setEvents] = useState([]);
  const [isEditing, setIsEditing] = useState(null);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);

  const fetchEvents = async () => {
    try {
      const res = await fetch('/api/admin/events', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      setEvents(data);
    } catch (err) {
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleEdit = (event) => {
    setIsEditing(event.id);
    setFormData(event);
  };

  const handleSave = async (id) => {
    try {
      const res = await fetch(`/api/admin/events/${id}`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        setMessage({ type: 'success', text: 'Eğitim güncellendi' });
        setIsEditing(null);
        fetchEvents();
      }
    } catch (err) {
      setMessage({ type: 'error', text: 'Güncelleme hatası' });
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Bu eğitimi silmek istediğinize emin misiniz?')) return;
    try {
      const res = await fetch(`/api/admin/events/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        setMessage({ type: 'success', text: 'Eğitim silindi' });
        fetchEvents();
      }
    } catch (err) {
      setMessage({ type: 'error', text: 'Silme hatası' });
    }
  };

  const handleAddNew = async () => {
    const newEvent = {
      title: 'Yeni Eğitim Başlığı',
      category: 'Kategori',
      date: '01 OCA',
      day: 'Pazartesi',
      time: '09:00 - 17:00',
      location: 'Lokasyon',
      instructor: 'Eğitmen Adı',
      status: 'Kayıt Açık',
      price: '₺0',
      isHot: 0,
      image: ''
    };
    try {
      const res = await fetch('/api/admin/events', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(newEvent)
      });
      if (res.ok) {
        setMessage({ type: 'success', text: 'Yeni eğitim eklendi' });
        fetchEvents();
      }
    } catch (err) {
      setMessage({ type: 'error', text: 'Ekleme hatası' });
    }
  };

  if (loading) return <div className="p-10 text-slate-400 font-black animate-pulse uppercase tracking-widest">Veriler Yükleniyor...</div>;

  return (
    <div className="space-y-12 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-100 pb-12">
        <div className="space-y-4">
          <div className="flex items-center gap-3 text-sky-600">
             <Calendar size={24} />
             <span className="text-[10px] font-black tracking-[0.4em] uppercase">AKADEMİ YÖNETİMİ</span>
          </div>
          <h2 className="text-6xl font-black text-slate-900 uppercase italic tracking-tighter leading-none">Eğitim <br/> Programı.</h2>
          <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">Akademi sayfasındaki eğitim biletlerini buradan yönetin.</p>
        </div>
        <button 
          onClick={handleAddNew}
          className="bg-sky-600 text-white px-10 py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-900 transition-all flex items-center gap-4 shadow-xl shadow-sky-100"
        >
          <Plus size={18} /> YENİ EĞİTİM EKLE
        </button>
      </div>

      {message && (
        <div className={`p-6 rounded-3xl flex items-center gap-4 border ${message.type === 'success' ? 'bg-emerald-50 border-emerald-100 text-emerald-600' : 'bg-red-50 border-red-100 text-red-600'}`}>
          {message.type === 'success' ? <CheckCircle2 /> : <AlertCircle />}
          <span className="text-xs font-black uppercase tracking-widest">{message.text}</span>
          <button className="ml-auto" onClick={() => setMessage(null)}><X size={18} /></button>
        </div>
      )}

      <div className="grid gap-6">
        {events.map((event) => (
          <div key={event.id} className={`group bg-white rounded-[2.5rem] border ${isEditing === event.id ? 'border-sky-500 ring-4 ring-sky-50' : 'border-slate-100'} p-8 md:p-12 transition-all duration-500`}>
            {isEditing === event.id ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="space-y-4">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Eğitim Başlığı</label>
                  <input 
                    className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 text-sm font-bold focus:border-sky-500 outline-none transition-all"
                    value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})}
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Kategori</label>
                       <input 
                         className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 text-xs font-bold"
                         value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}
                       />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Fiyat</label>
                       <input 
                         className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 text-xs font-bold"
                         value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})}
                       />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                   <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                         <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Tarih (Örn: 12 EYL)</label>
                         <input 
                           className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 text-xs font-bold"
                           value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})}
                         />
                      </div>
                      <div className="space-y-2">
                         <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Gün</label>
                         <input 
                           className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 text-xs font-bold"
                           value={formData.day} onChange={e => setFormData({...formData, day: e.target.value})}
                         />
                      </div>
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Saat Aralığı</label>
                      <input 
                        className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 text-xs font-bold"
                        value={formData.time} onChange={e => setFormData({...formData, time: e.target.value})}
                      />
                   </div>
                </div>

                <div className="space-y-6">
                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Lokasyon</label>
                      <input 
                        className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 text-xs font-bold"
                        value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})}
                      />
                   </div>
                   <div className="flex items-center gap-8 px-4">
                      <label className="flex items-center gap-3 cursor-pointer group">
                        <input 
                          type="checkbox" className="w-5 h-5 accent-sky-600"
                          checked={formData.isHot} onChange={e => setFormData({...formData, isHot: e.target.checked ? 1 : 0})}
                        />
                        <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest group-hover:text-sky-600 transition-colors">Öne Çıkar (Popüler)</span>
                      </label>
                   </div>
                   <div className="flex items-center gap-4 pt-2">
                      <button onClick={() => handleSave(event.id)} className="flex-1 bg-slate-900 text-white py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-sky-600 transition-all flex items-center justify-center gap-3"><Save size={16}/> KAYDET</button>
                      <button onClick={() => setIsEditing(null)} className="w-14 h-14 bg-slate-100 text-slate-400 rounded-2xl flex items-center justify-center hover:bg-red-50 hover:text-red-500 transition-all"><X size={20}/></button>
                   </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10">
                <div className="flex items-center gap-10">
                   <div className="w-24 h-24 bg-slate-950 rounded-3xl flex flex-col items-center justify-center text-center p-4">
                      <span className="text-2xl font-black text-white italic tracking-tighter leading-none">{event.date}</span>
                      <span className="text-[8px] font-bold text-sky-400 uppercase tracking-[0.2em] mt-1">{event.day}</span>
                   </div>
                   <div className="space-y-4">
                      <div className="flex items-center gap-3">
                         <span className="bg-sky-50 text-sky-600 text-[9px] font-black px-2.5 py-1 rounded-full uppercase tracking-widest">{event.category}</span>
                         {event.isHot === 1 && <span className="bg-amber-50 text-amber-600 text-[9px] font-black px-2.5 py-1 rounded-full uppercase tracking-widest flex items-center gap-1.5"><Star size={10} fill="currentColor"/> POPÜLER</span>}
                      </div>
                      <h4 className="text-2xl font-black text-slate-900 uppercase tracking-tight leading-tight">{event.title}</h4>
                      <div className="flex items-center gap-6">
                         <div className="flex items-center gap-2 text-slate-400">
                            <MapPin size={14} />
                            <span className="text-[10px] font-bold uppercase tracking-widest">{event.location}</span>
                         </div>
                         <div className="flex items-center gap-2 text-slate-400">
                            <Clock size={14} />
                            <span className="text-[10px] font-bold uppercase tracking-widest">{event.time}</span>
                         </div>
                      </div>
                   </div>
                </div>
                <div className="flex items-center gap-4">
                   <button 
                     onClick={() => handleEdit(event)}
                     className="w-14 h-14 bg-slate-50 text-slate-400 rounded-2xl flex items-center justify-center hover:bg-sky-50 hover:text-sky-600 transition-all shadow-sm"
                   >
                     <Edit3 size={20} />
                   </button>
                   <button 
                     onClick={() => handleDelete(event.id)}
                     className="w-14 h-14 bg-slate-50 text-slate-400 rounded-2xl flex items-center justify-center hover:bg-red-50 hover:text-red-500 transition-all shadow-sm"
                   >
                     <Trash2 size={20} />
                   </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminEvents;

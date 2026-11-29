import React, { useState, useEffect } from 'react';
import { 
  Inbox, Package, Settings, LogOut, ExternalLink, 
  Plus, Upload, Trash2, Image as ImageIcon, Film, Save, X, Check, ChevronRight, Globe,
  Layout, Palette, Type, MousePointer2, Calendar, Mail, Phone
} from 'lucide-react';
import AdminEvents from './AdminEvents';

// --- SEPARATE INPUT COMPONENT TO ISOLATE STATE AND PREVENT RE-RENDERS ---
const SettingInput = ({ label, sKey, initialValue, onSave }) => {
  const [val, setVal] = useState(initialValue);

  // Update internal value only when initialValue changes from outside (e.g., initial load)
  useEffect(() => {
    setVal(initialValue);
  }, [initialValue]);

  return (
    <div className="space-y-2 text-left">
      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">{label}</label>
      <input 
        type="text" 
        value={val || ''} 
        onChange={(e) => setVal(e.target.value)}
        onBlur={() => onSave(sKey, val)}
        className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 text-sm font-bold focus:border-sky-500 outline-none transition-all text-slate-900"
      />
    </div>
  );
};

const AdminDashboard = ({ token, setToken }) => {
  const [activeTab, setActiveTab] = useState('leads');
  const [leads, setLeads] = useState([]);
  const [items, setItems] = useState([]);
  const [siteSettings, setSiteSettings] = useState({}); // Changed to object for easier access
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditItem] = useState(null);
  
  const [formData, setFormData] = useState({
    id: '', title: '', subtitle: '', description: '', type: 'product', brand_id: '', active: true, price: '', media: []
  });

  useEffect(() => {
    fetchLeads();
    fetchItems();
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    const res = await fetch('/api/admin/settings', { headers: { 'Authorization': `Bearer ${token}` } });
    if (res.ok) {
      const data = await res.json();
      const settingsObj = {};
      data.forEach(s => settingsObj[s.key] = s.value);
      setSiteSettings(settingsObj);
    }
  };

  const updateSetting = async (key, value) => {
    console.log(`Saving setting: ${key} = ${value}`);
    const res = await fetch('/api/admin/settings', {
      method: 'POST',
      headers: { 
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ key, value })
    });
    
    if (res.ok) {
      // Update local state without full re-fetch to keep it snappy
      setSiteSettings(prev => ({ ...prev, [key]: value }));
    }
  };

  const handleSettingUpload = async (e, key) => {
    const file = e.target.files[0];
    if (!file) return;
    const data = new FormData();
    data.append('file', file);
    const res = await fetch('/api/admin/upload', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}` },
      body: data
    });
    if (res.ok) {
      const result = await res.json();
      updateSetting(key, result.url);
    }
  };

  const fetchLeads = async () => {
    const res = await fetch('/api/admin/leads', { headers: { 'Authorization': `Bearer ${token}` } });
    if (res.ok) setLeads(await res.json());
  };

  const fetchItems = async () => {
    const res = await fetch('/api/admin/items', { headers: { 'Authorization': `Bearer ${token}` } });
    if (res.ok) {
       setItems(await res.json());
       setLoading(false);
    }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const data = new FormData();
    data.append('file', file);
    const res = await fetch('/api/admin/upload', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}` },
      body: data
    });
    if (res.ok) {
      const result = await res.json();
      setFormData(prev => ({ ...prev, media: [...prev.media, { url: result.url, type: result.type }] }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = editingItem ? `/api/admin/items/${editingItem.id}` : '/api/admin/items';
    const method = editingItem ? 'PUT' : 'POST';
    const res = await fetch(url, {
      method: method,
      headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    if (res.ok) {
      setIsModalOpen(false);
      setEditItem(null);
      fetchItems();
      setFormData({ id: '', title: '', subtitle: '', description: '', type: 'product', brand_id: '', active: true, price: '', media: [] });
    }
  };

  const deleteItem = async (id) => {
    if (!window.confirm('Silmek istediğinize emin misiniz?')) return;
    const res = await fetch(`/api/admin/items/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (res.ok) fetchItems();
  };

  const logout = () => {
    localStorage.removeItem('adminToken');
    setToken(null);
  };

  const SettingImage = ({ label, sKey }) => {
    const val = siteSettings[sKey];
    return (
      <div className="space-y-4 p-6 bg-slate-50 rounded-3xl border border-slate-100 text-left">
        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">{label}</label>
        <div className="aspect-video bg-white rounded-2xl overflow-hidden border border-slate-200 relative group">
          {val ? (
            <img src={val} className="w-full h-full object-cover" alt="" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-slate-300 italic text-[10px] uppercase font-black text-center p-4">Görsel Yok</div>
          )}
          <label className="absolute inset-0 bg-sky-600/80 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center cursor-pointer text-white">
            <Upload size={24} />
            <span className="text-[10px] font-black uppercase mt-2">Yükle</span>
            <input type="file" className="hidden" onChange={(e) => handleSettingUpload(e, sKey)} />
          </label>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-900">
      {/* Sidebar */}
      <aside className="w-80 bg-slate-900 text-white p-8 flex flex-col justify-between fixed h-full z-20 shadow-2xl shadow-slate-900/50">
        <div className="space-y-12">
          <div className="flex items-center gap-4 cursor-pointer" onClick={() => window.scrollTo(0,0)}>
            <div className="w-12 h-12 bg-sky-600 rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-sky-900/50 italic">İ</div>
            <div className="text-left">
              <h2 className="font-black text-sm uppercase tracking-widest">Portal Admin</h2>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">v2.6 Stable</p>
            </div>
          </div>
          <nav className="space-y-4 text-left">
            {[
              { id: 'leads', name: 'Talepler', icon: <Inbox size={18} /> },
              { id: 'items', name: 'Katalog', icon: <Package size={18} /> },
              { id: 'academy', name: 'Eğitimler', icon: <Calendar size={18} /> },
              { id: 'settings', name: 'Site Tasarımı', icon: <Palette size={18} /> }
            ].map(tab => (
              <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-4 p-4 rounded-2xl font-bold text-xs uppercase tracking-widest transition-all ${
                  activeTab === tab.id ? 'bg-sky-600 text-white shadow-xl shadow-sky-900/40' : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {tab.icon} {tab.name}
              </button>
            ))}
          </nav>
        </div>
        <button onClick={logout} className="flex items-center gap-4 p-4 text-red-400 font-bold text-xs uppercase tracking-widest hover:text-red-300 transition-colors border-t border-white/5 pt-8">
          <LogOut size={18} /> Güvenli Çıkış
        </button>
      </aside>

      {/* Main Content */}
      <main className="ml-80 flex-1 p-12 relative text-left">
        <header className="flex items-center justify-between mb-16 text-left border-b border-slate-100 pb-12">
          <div className="text-left">
            <h1 className="text-5xl font-black text-slate-900 uppercase tracking-tighter text-left">
              {activeTab === 'leads' ? 'Gelen Talepler' : activeTab === 'items' ? 'Katalog & Medya' : activeTab === 'academy' ? 'Akademi Yönetimi' : 'Site Tasarımı'}
            </h1>
            <p className="text-slate-400 font-bold text-xs uppercase tracking-widest mt-2 text-left">İdealdent Portal Yönetimi</p>
          </div>
          <div className="flex items-center gap-4">
            {activeTab === 'items' && (
              <button onClick={() => { setIsModalOpen(true); setEditItem(null); }} className="bg-sky-600 text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-900 shadow-xl shadow-sky-200 transition-all flex items-center gap-2"><Plus size={16} /> Yeni Ekle</button>
            )}
            <a href="/" target="_blank" className="bg-white border-2 border-slate-200 px-6 py-4 rounded-2xl text-[10px] font-black hover:border-sky-600 shadow-sm uppercase tracking-widest transition-all">Siteyi Gör</a>
          </div>
        </header>

        {activeTab === 'academy' && <AdminEvents token={token} />}

        {activeTab === 'settings' && (
          <div className="space-y-16 pb-24 text-left animate-in fade-in duration-500">
            
            {/* 01 HERO SECTION */}
            <div className="space-y-10">
               <div className="flex items-center gap-4 text-left bg-white p-8 rounded-[3rem] shadow-sm border border-slate-100">
                  <div className="w-12 h-12 bg-sky-600 rounded-2xl flex items-center justify-center text-white font-black">01</div>
                  <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">Hero (Giriş) Bölümü</h2>
               </div>
               <div className="grid lg:grid-cols-12 gap-12">
                  <div className="lg:col-span-7 bg-white p-10 rounded-[3.5rem] shadow-sm border border-slate-100 space-y-8">
                     <SettingInput label="Hero Üst Başlık" sKey="hero_pre_title" initialValue={siteSettings.hero_pre_title} onSave={updateSetting} />
                     <SettingInput label="Hero Ana Başlık" sKey="hero_title" initialValue={siteSettings.hero_title} onSave={updateSetting} />
                     <SettingInput label="Hero Alt Açıklama" sKey="hero_subtitle" initialValue={siteSettings.hero_subtitle} onSave={updateSetting} />
                  </div>
                  <div className="lg:col-span-5">
                     <SettingImage label="Hero Arka Plan Görseli" sKey="hero_bg_image" />
                  </div>
               </div>
            </div>

            {/* 02 SOLUTIONS SECTION */}
            <div className="space-y-10">
               <div className="flex items-center gap-4 text-left bg-white p-8 rounded-[3rem] shadow-sm border border-slate-100">
                  <div className="w-12 h-12 bg-sky-600 rounded-2xl flex items-center justify-center text-white font-black">02</div>
                  <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">Çözüm Alanları</h2>
               </div>
               <div className="bg-white p-10 rounded-[3.5rem] shadow-sm border border-slate-100 mb-8 grid lg:grid-cols-2 gap-12 items-center">
                  <div className="space-y-8">
                    <SettingInput label="Çözümler Bölüm Başlığı" sKey="solutions_title" initialValue={siteSettings.solutions_title} onSave={updateSetting} />
                    <SettingInput label="Çözümler Bölüm Alt Yazısı" sKey="solutions_subtitle" initialValue={siteSettings.solutions_subtitle} onSave={updateSetting} />
                  </div>
                  <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100 text-center">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-relaxed">Bu metinler ana sayfadaki katalog bölümünü günceller.</p>
                  </div>
               </div>
               <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
                  <SettingImage label="İmplantoloji" sKey="solution_implant_bg" />
                  <SettingImage label="Lazer" sKey="solution_laser_bg" />
                  <SettingImage label="Dijital" sKey="solution_digital_bg" />
                  <SettingImage label="Piezocerrahi" sKey="solution_piezo_bg" />
                  <SettingImage label="Sarf Malzeme" sKey="solution_sarf_bg" />
               </div>
            </div>

            {/* 03 BRANDS SECTION */}
            <div className="space-y-10">
               <div className="flex items-center gap-4 text-left bg-white p-8 rounded-[3rem] shadow-sm border border-slate-100">
                  <div className="w-12 h-12 bg-sky-600 rounded-2xl flex items-center justify-center text-white font-black">03</div>
                  <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">Marka Vitrini</h2>
               </div>
               <div className="bg-white p-10 rounded-[3.5rem] shadow-sm border border-slate-100 mb-8 grid lg:grid-cols-2 gap-12 items-center">
                  <div className="space-y-8">
                    <SettingInput label="Markalar Bölüm Başlığı" sKey="brands_title" initialValue={siteSettings.brands_title} onSave={updateSetting} />
                    <SettingInput label="Markalar Bölüm Alt Yazısı" sKey="brands_subtitle" initialValue={siteSettings.brands_subtitle} onSave={updateSetting} />
                  </div>
                  <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100 text-center">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-relaxed">Global teknoloji vitrinindeki ana sloganlar.</p>
                  </div>
               </div>
               <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <SettingImage label="Fotona" sKey="brand_fotona_bg" />
                  <SettingImage label="Bredent" sKey="brand_bredent_bg" />
                  <SettingImage label="Mectron" sKey="brand_mectron_bg" />
                  <SettingImage label="Shining 3D" sKey="brand_shining_bg" />
               </div>
            </div>

            {/* 04 ACADEMY SECTION */}
            <div className="space-y-10">
               <div className="flex items-center gap-4 text-left bg-white p-8 rounded-[3rem] shadow-sm border border-slate-100">
                  <div className="w-12 h-12 bg-sky-600 rounded-2xl flex items-center justify-center text-white font-black">04</div>
                  <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">Akademi Genel Bilgiler</h2>
               </div>
               <div className="bg-white p-10 rounded-[3.5rem] shadow-sm border border-slate-100 space-y-8">
                  <SettingInput label="Akademi Bölüm Başlığı" sKey="academy_title" initialValue={siteSettings.academy_title} onSave={updateSetting} />
                  <SettingInput label="Akademi Alt Yazısı" sKey="academy_subtitle" initialValue={siteSettings.academy_subtitle} onSave={updateSetting} />
                  <SettingImage label="Akademi Tanıtım Görseli" sKey="academy_image" />
               </div>
            </div>

          </div>
        )}

        {/* Other Tabs (leads, items) */}
        {activeTab === 'leads' && (
          <div className="bg-white rounded-[4rem] shadow-sm border border-slate-100 overflow-hidden text-left animate-in fade-in duration-500">
             <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/50">
                    {['Müşteri Bilgisi', 'İletişim', 'İlgi', 'Tarih', 'Durum'].map(h => (
                      <th key={h} className="p-8 text-[11px] font-black text-slate-400 uppercase tracking-widest text-left">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 text-left">
                  {leads.map((lead, i) => (
                    <tr key={i} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="p-8 text-left"><p className="font-black text-slate-900 text-base">{lead.first_name} {lead.last_name}</p></td>
                      <td className="p-8 text-left space-y-2">
                        <div className="flex items-center gap-3 text-slate-600 font-bold text-xs"><Mail size={14} className="text-sky-500" /> {lead.email}</div>
                        <div className="flex items-center gap-3 text-slate-600 font-bold text-xs"><Phone size={14} className="text-sky-500" /> {lead.phone}</div>
                      </td>
                      <td className="p-8 text-left"><span className="bg-sky-50 text-sky-600 px-4 py-1.5 rounded-xl font-black text-[10px] uppercase tracking-widest border border-sky-100">{lead.interest_type || 'Genel'}</span></td>
                      <td className="p-8 text-left"><span className="text-slate-400 font-black text-[11px]">{new Date(lead.created_at).toLocaleDateString('tr-TR')}</span></td>
                      <td className="p-8 text-left"><span className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
          </div>
        )}

        {activeTab === 'items' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 text-left animate-in fade-in duration-500">
            {items.map((item, i) => (
              <div key={i} className="bg-white rounded-[3.5rem] p-10 border border-slate-100 shadow-sm hover:shadow-2xl transition-all group flex flex-col justify-between text-left">
                <div className="space-y-8 text-left">
                   <div className="aspect-square bg-slate-50 rounded-[3rem] overflow-hidden relative border border-slate-100 text-left">
                      {item.media && item.media[0] ? (
                        <img src={item.media[0].url} className="w-full h-full object-cover" alt="" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-slate-300 italic text-xs uppercase font-black">Medya Yok</div>
                      )}
                      <div className="absolute top-6 left-6 bg-white/90 backdrop-blur px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm border border-slate-100">{item.type}</div>
                   </div>
                   <div className="text-left">
                      <h3 className="font-black text-slate-900 text-2xl uppercase tracking-tight text-left">{item.title}</h3>
                      <p className="text-[11px] text-slate-400 font-bold uppercase tracking-widest mt-2 text-left">{item.brand_id || 'Markasız'}</p>
                   </div>
                </div>
                <div className="flex items-center gap-4 mt-10 pt-10 border-t border-slate-100">
                   <button onClick={() => { setEditItem(item); setFormData(item); setIsModalOpen(true); }} className="flex-1 bg-slate-900 text-white py-5 rounded-[1.5rem] font-black text-[11px] uppercase tracking-widest hover:bg-sky-600 transition-all shadow-lg shadow-slate-200">Düzenle</button>
                   <button onClick={() => deleteItem(item.id)} className="w-16 h-16 bg-red-50 text-red-600 rounded-[1.5rem] flex items-center justify-center hover:bg-red-600 hover:text-white transition-all"><Trash2 size={20} /></button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;

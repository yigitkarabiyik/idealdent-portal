import React, { useState } from 'react';

const AdminLogin = ({ setToken }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      if (res.ok) {
        localStorage.setItem('adminToken', data.token);
        setToken(data.token);
      } else {
        setError(data.message || 'Giriş başarısız');
      }
    } catch (err) {
      setError('Bağlantı hatası');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 px-4">
      <div className="max-w-md w-full bg-white rounded-[2.5rem] p-10 shadow-2xl space-y-8">
        <div className="text-center space-y-2">
          <div className="w-16 h-16 bg-sky-600 rounded-2xl mx-auto flex items-center justify-center text-white font-black text-2xl shadow-xl shadow-sky-200">İ</div>
          <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">Admin Girişi</h2>
          <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">İdealdent Portal Yönetim</p>
        </div>
        
        {error && <div className="p-4 bg-red-50 text-red-600 rounded-2xl text-xs font-bold text-center uppercase tracking-wider border border-red-100">{error}</div>}
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Kullanıcı Adı</label>
            <input 
              type="text" value={username} onChange={e => setUsername(e.target.value)}
              className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 text-sm font-bold focus:border-sky-500 outline-none transition-all"
              placeholder="admin" required
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Şifre</label>
            <input 
              type="password" value={password} onChange={e => setPassword(e.target.value)}
              className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 text-sm font-bold focus:border-sky-500 outline-none transition-all"
              placeholder="••••••••" required
            />
          </div>
          <button type="submit" className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-sky-600 transition-all shadow-xl">
            Sisteme Bağlan
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;

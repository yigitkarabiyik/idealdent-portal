import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import ImplantSystems from './pages/ImplantSystems';
import DentalLasers from './pages/DentalLasers';
import DigitalDentistry from './pages/DigitalDentistry';
import PiezoSurgery from './pages/PiezoSurgery';
import BredentBrand from './pages/BredentBrand';
import FotonaBrand from './pages/FotonaBrand';
import MectronBrand from './pages/MectronBrand';
import ShiningBrand from './pages/ShiningBrand';
import GigaaBrand from './pages/GigaaBrand';
import EducationProgram from './pages/EducationProgram';

// Placeholder Pages with Real content
const Solutions = () => (
  <div className="pt-32 px-6 max-w-[1400px] mx-auto min-h-screen">
    <h1 className="text-6xl md:text-8xl font-black uppercase italic tracking-tighter">Çözümler</h1>
    <p className="mt-8 text-xl text-slate-500 max-w-2xl font-medium uppercase leading-relaxed">Dünya lideri markalar ve klinik ihtiyaçlarınıza özel teknolojik çözümlerimizle tanışın.</p>
  </div>
);

const Brands = () => (
  <div className="pt-32 px-6 max-w-[1400px] mx-auto min-h-screen">
    <h1 className="text-6xl md:text-8xl font-black uppercase italic tracking-tighter">Markalarımız</h1>
    <p className="mt-8 text-xl text-slate-500 max-w-2xl font-medium uppercase leading-relaxed">Fotona, bredent, mectron ve SHINING 3D gibi global devlerin Türkiye'deki tek yetkili distribütörü.</p>
  </div>
);

const Academy = () => (
  <div className="pt-32 px-6 max-w-[1400px] mx-auto min-h-screen">
    <h1 className="text-6xl md:text-8xl font-black uppercase italic tracking-tighter">Akademi</h1>
    <p className="mt-8 text-xl text-slate-500 max-w-2xl font-medium uppercase leading-relaxed">Canlı cerrahi eğitimleri, e-öğrenme portalı ve uzman kadromuzla dijital diş hekimliği eğitimi.</p>
  </div>
);

const Support = () => (
  <div className="pt-32 px-6 max-w-[1400px] mx-auto min-h-screen">
    <h1 className="text-6xl md:text-8xl font-black uppercase italic tracking-tighter">Teknik Destek</h1>
    <p className="mt-8 text-xl text-slate-500 max-w-2xl font-medium uppercase leading-relaxed">7/24 yetkili servis, orijinal yedek parça ve fabrika eğitimli uzman teknik kadro.</p>
  </div>
);

function App() {
  const [token, setToken] = useState(localStorage.getItem('adminToken'));

  useEffect(() => {
    const storedToken = localStorage.getItem('adminToken');
    if (storedToken) setToken(storedToken);
  }, []);

  return (
    <div className="bg-slate-50 min-h-screen">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/solutions" element={<Solutions />} />
        <Route path="/solutions/implant-sistemleri" element={<ImplantSystems />} />
        <Route path="/solutions/bluesky-i̇mplant-sistemi" element={<ImplantSystems />} />
        <Route path="/solutions/copasky" element={<ImplantSystems />} />
        <Route path="/solutions/cerrahi-setler-&-motorlar" element={<ImplantSystems />} />
        <Route path="/solutions/protetik-komponentler" element={<ImplantSystems />} />
        <Route path="/solutions/kemik-grefti-&-membran" element={<ImplantSystems />} />
        <Route path="/solutions/dijital-implantoloji-(guide)" element={<ImplantSystems />} />
        <Route path="/solutions/dental-lazerler" element={<DentalLasers />} />
        <Route path="/solutions/er:yag-/-nd:yag-platformlar" element={<DentalLasers />} />
        <Route path="/solutions/diyot-lazerler" element={<DentalLasers />} />
        <Route path="/solutions/endodontik-lazer-(twinlight)" element={<DentalLasers />} />
        <Route path="/solutions/periodontal-uygulamalar" element={<DentalLasers />} />
        <Route path="/solutions/fotobiyomodülasyon-(pbm)" element={<DentalLasers />} />
        <Route path="/solutions/lazer-güvenliği-&-aksesuar" element={<DentalLasers />} />
        <Route path="/solutions/dijital-dis-hekimligi" element={<DigitalDentistry />} />
        <Route path="/solutions/ağız-i̇çi-tarayıcılar" element={<DigitalDentistry />} />
        <Route path="/solutions/laboratuvar-tarayıcıları" element={<DigitalDentistry />} />
        <Route path="/solutions/3d-yazıcılar-&-reçineler" element={<DigitalDentistry />} />
        <Route path="/solutions/cad/cam-yazılımları" element={<DigitalDentistry />} />
        <Route path="/solutions/dijital-protez-iş-akışı" element={<DigitalDentistry />} />
        <Route path="/solutions/şeffaf-plak-üretimi" element={<DigitalDentistry />} />
        <Route path="/solutions/piezocerrahi" element={<PiezoSurgery />} />
        <Route path="/solutions/piezosurgery-üniteleri" element={<PiezoSurgery />} />
        <Route path="/solutions/cerrahi-uçlar-(insert)" element={<PiezoSurgery />} />
        <Route path="/solutions/sinüs-lifting-setleri" element={<PiezoSurgery />} />
        <Route path="/solutions/kemik-bloğu-&-greft-alımı" element={<PiezoSurgery />} />
        <Route path="/solutions/periodontal-cerrahi" element={<PiezoSurgery />} />
        <Route path="/solutions/profilaksi-&-ultrasonik" element={<PiezoSurgery />} />
        <Route path="/brands/bredent" element={<BredentBrand />} />
        <Route path="/brands/bredent-medical" element={<BredentBrand />} />
        <Route path="/brands/fotona" element={<FotonaBrand />} />
        <Route path="/brands/mectron" element={<MectronBrand />} />
        <Route path="/brands/shining-3d" element={<ShiningBrand />} />
        <Route path="/brands/gigaa-laser" element={<GigaaBrand />} />
        <Route path="/brands" element={<Brands />} />
        <Route path="/academy" element={<Academy />} />
        <Route path="/academy/yaklasan-egitimler" element={<EducationProgram />} />
        <Route path="/academy/egitim-programi" element={<EducationProgram />} />
        <Route path="/support" element={<Support />} />
        <Route 
          path="/admin" 
          element={token ? <Navigate to="/admin/dashboard" /> : <AdminLogin setToken={setToken} />} 
        />
        <Route 
          path="/admin/dashboard" 
          element={token ? <AdminDashboard token={token} setToken={setToken} /> : <Navigate to="/admin" />} 
        />
      </Routes>
    </div>
  );
}

export default App;

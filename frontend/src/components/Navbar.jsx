import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, User, MapPin, ShieldCheck, Zap, Layers, Scan, Microscope, Truck, BookOpen, Clock, FileText, Settings, Award, ArrowRight } from 'lucide-react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    if (location.pathname !== '/') {
      navigate('/#' + sectionId);
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setActiveDropdown(null);
    setIsOpen(false);
  };

  const navLinks = [
    { 
      name: 'ÇÖZÜMLER', 
      section: 'solutions',
      hasDropdown: true,
      promoTitle: "Klinik İhtiyaç Odaklı Teknoloji.",
      promoDesc: "Cihaz bulmak için marka bilmenize gerek yok. Uygulama alanınızı seçin ve dijital dönüşümü başlatın.",
      groups: [
        {
          id: 'implant',
          label: 'İmplant Sistemleri',
          sublabel: 'Cerrahiden protetiğe tek sistem mimarisi',
          icon: <Layers size={18} />,
          items: ['blueSKY İmplant Sistemi', 'copaSKY', 'Cerrahi Setler & Motorlar', 'Protetik Komponentler', 'Kemik Grefti & Membran', 'Dijital İmplantoloji (Guide)']
        },
        {
          id: 'laser',
          label: 'Dental Lazerler',
          sublabel: 'Sert ve yumuşak dokuda minimal invaziv tedavi',
          icon: <Zap size={18} />,
          items: ['Er:YAG / Nd:YAG Platformlar', 'Diyot Lazerler', 'Endodontik Lazer (TwinLight)', 'Periodontal Uygulamalar', 'Fotobiyomodülasyon (PBM)', 'Lazer Güvenliği & Aksesuar']
        },
        {
          id: 'digital',
          label: 'Dijital Diş Hekimliği',
          sublabel: 'Ağız içi tarayıcıdan üretime kesintisiz iş akışı',
          icon: <Scan size={18} />,
          items: ['Ağız İçi Tarayıcılar', 'Laboratuvar Tarayıcıları', '3D Yazıcılar & Reçineler', 'CAD/CAM Yazılımları', 'Dijital Protez İş Akışı', 'Şeffaf Plak Üretimi']
        },
        {
          id: 'piezo',
          label: 'Piezocerrahi',
          sublabel: 'Yumuşak dokuyu koruyan selektif kemik kesimi',
          icon: <Microscope size={18} />,
          items: ['Piezosurgery Üniteleri', 'Cerrahi Uçlar (Insert)', 'Sinüs Lifting Setleri', 'Kemik Bloğu & Greft Alımı', 'Periodontal Cerrahi', 'Profilaksi & Ultrasonik']
        },
        {
          id: 'sarf',
          label: 'Sarf Malzemeler',
          sublabel: 'Klinik tüketimi tek siparişte yönetin',
          icon: <Truck size={18} />,
          items: ['Cerrahi Sarf', 'Protetik Yardımcı Malzemeler', 'Orijinal Yedek Parça', 'Hızlı Tekrar Sipariş']
        }
      ]
    },
    { 
      name: 'MARKALAR', 
      section: 'brands',
      hasDropdown: true,
      promoTitle: "Global Teknoloji Ortakları.",
      promoDesc: "Dünya lideri üreticilerin Türkiye'deki tek yetkili adresi olarak en yeni teknolojileri kliniğinize taşıyoruz.",
      groups: [
        {
          id: 'brands-list',
          label: 'Temsil Edilen Markalar',
          disabled: true,
          icon: <Award size={18} />,
          items: ['Bredent', 'Fotona', 'mectron', 'SHINING 3D', 'Gigaa Laser']
        },
        {
          id: 'distributor',
          label: 'Distribütörlük',
          disabled: true,
          icon: <ShieldCheck size={18} />,
          items: ['Yetki Belgelerimiz', 'Orijinal Ürün Doğrulama', 'Garanti & Servis Kapsamı']
        }
      ]
    },
    { 
      name: 'AKADEMİ', 
      section: 'academy',
      hasDropdown: true,
      promoTitle: "Bilgiyle Geleceği İnşa Edin.",
      promoDesc: "Teknoloji sadece bir araçtır. Onu sanata dönüştüren ise eğitimdir. Uzman kadromuzla yanınızdayız.",
      groups: [
        {
          id: 'programs',
          label: 'Eğitim Programı',
          icon: <BookOpen size={18} />,
          items: ['Yaklaşan Eğitimler', 'Uygulamalı Kurslar', 'Webinar Serisi', 'Sertifika Programları']
        },
        {
          id: 'resources',
          label: 'Kaynaklar',
          icon: <FileText size={18} />,
          items: ['Klinik Vaka Arşivi', 'Eğitmen Kadrosu', 'Video Kütüphanesi']
        }
      ]
    },
    { 
      name: 'DESTEK', 
      section: 'dealers',
      hasDropdown: true,
      promoTitle: "Kesintisiz Klinik İş Akışı.",
      promoDesc: "7/24 yetkili servis, orijinal yedek parça ve fabrika eğitimli uzman kadromuzla her an yanınızdayız.",
      groups: [
        {
          id: 'service',
          label: 'Teknik Servis',
          icon: <Settings size={18} />,
          items: ['Servis Talebi Oluştur', 'Periyodik Bakım & Kalibrasyon', 'Kurulum ve Devreye Alma']
        },
        {
          id: 'docs',
          label: 'Doküman Merkezi',
          icon: <FileText size={18} />,
          items: ['Kullanım Kılavuzları', 'Ürün Katalogları', 'Fiyat Listeleri']
        }
      ]
    }
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
      isScrolled ? 'py-4 bg-white/95 backdrop-blur-xl border-b border-slate-100 shadow-sm' : 'py-8 bg-transparent'
    }`}>
      <div className="max-w-[1400px] mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <NavLink to="/" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})} className="flex items-center gap-3 group">
          <div className="w-12 h-12 bg-slate-900 text-white rounded-2xl flex items-center justify-center font-black text-2xl group-hover:bg-sky-600 transition-all duration-500 shadow-xl shadow-slate-900/10">
            İ
          </div>
          <div className="flex flex-col text-left">
            <span className="text-xl font-black tracking-tighter text-slate-900 leading-none">İDEALDENT</span>
            <span className="text-[10px] font-black tracking-[0.3em] text-sky-600 leading-none mt-1">PORTAL</span>
          </div>
        </NavLink>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <div 
              key={link.name} 
              className="relative"
              onMouseEnter={() => setActiveDropdown(link.name)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                onClick={() => scrollToSection(link.section)}
                className={`flex items-center gap-1.5 text-[11px] font-black tracking-widest transition-all duration-300 py-4 ${
                  activeDropdown === link.name ? 'text-sky-600' : 'text-slate-400 hover:text-slate-900'
                }`}
              >
                {link.name}
                <ChevronDown size={14} className={`transition-transform duration-300 ${activeDropdown === link.name ? 'rotate-180' : ''}`} />
              </button>

              {/* ULTRA MEGA DROPDOWN */}
              {activeDropdown === link.name && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-[1100px] opacity-100 transition-all duration-300">
                  <div className="bg-white rounded-[3rem] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.15)] border border-slate-100 flex overflow-hidden">
                    
                    {/* Left Sidebar - Marketing Promo */}
                    <div className="w-1/3 bg-slate-950 p-12 text-left flex flex-col justify-between relative overflow-hidden">
                       <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
                         <div className="absolute top-[-20%] right-[-20%] w-[150%] h-[150%] bg-gradient-to-br from-sky-500 to-transparent rounded-full blur-[100px]"></div>
                       </div>
                       <div className="relative z-10 space-y-6">
                          <span className="text-sky-400 font-black text-[10px] tracking-[0.4em] uppercase">İDEALDENT EKOSİSTEM</span>
                          <h3 className="text-3xl font-black text-white leading-tight uppercase italic tracking-tighter">{link.promoTitle}</h3>
                          <p className="text-slate-400 text-sm font-medium leading-relaxed uppercase">{link.promoDesc}</p>
                       </div>
                       <div className="relative z-10">
                          <button 
                            onClick={() => scrollToSection(link.section)}
                            className="bg-white text-slate-950 px-8 py-4 rounded-2xl font-black text-[10px] tracking-widest uppercase hover:bg-sky-600 hover:text-white transition-all flex items-center gap-3"
                          >
                            TÜMÜNÜ İNCELE <ArrowRight size={14} />
                          </button>
                       </div>
                    </div>

                    {/* Right Content - Full Grid */}
                    <div className="w-2/3 p-12 grid grid-cols-2 gap-x-12 gap-y-10 bg-white">
                      {link.groups.map((group) => (
                        <div key={group.id} className={`space-y-4 text-left ${group.disabled ? 'opacity-40 select-none' : ''}`}>
                          <div className="flex items-center gap-4 text-left group/label">
                            <div className={`w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 ${group.disabled ? '' : 'group-hover/label:bg-sky-50 group-hover/label:text-sky-600 transition-colors'}`}>
                              {group.icon}
                            </div>
                            <div className="text-left">
                              {group.disabled ? (
                                <h4 className="text-[13px] font-black text-slate-400 uppercase tracking-tight">{group.label}</h4>
                              ) : (
                                <NavLink 
                                  to={group.id === 'implant' ? "/solutions/implant-sistemleri" : group.id === 'laser' ? "/solutions/dental-lazerler" : group.id === 'digital' ? "/solutions/dijital-dis-hekimligi" : group.id === 'piezo' ? "/solutions/piezocerrahi" : "/solutions"}
                                  onClick={() => { setActiveDropdown(null); setIsOpen(false); }}
                                  className="text-[13px] font-black text-slate-900 uppercase tracking-tight hover:text-sky-600 transition-colors block text-left"
                                >
                                  {group.label}
                                </NavLink>
                              )}
                              {group.sublabel && <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">{group.sublabel}</p>}
                            </div>
                          </div>
                          <div className="grid gap-2.5 pl-14">
                            {group.items.map((item) => (
                              <NavLink 
                                key={item} 
                                to={
                                  group.id === 'implant' 
                                    ? `/solutions/implant-sistemleri#${item.toLowerCase().replace(/ /g, '-')}`
                                    : group.id === 'laser'
                                    ? `/solutions/dental-lazerler#${item.toLowerCase().replace(/ /g, '-')}`
                                    : group.id === 'digital'
                                    ? `/solutions/dijital-dis-hekimligi#${item.toLowerCase().replace(/ /g, '-')}`
                                    : group.id === 'piezo'
                                    ? `/solutions/piezocerrahi#${item.toLowerCase().replace(/ /g, '-')}`
                                    : group.id === 'brands-list'
                                    ? `/brands/${item.toLowerCase().replace(/ /g, '-')}`
                                    : group.id === 'programs'
                                    ? `/academy/yaklasan-egitimler`
                                    : `/${link.section}/${item.toLowerCase().replace(/ /g, '-')}`
                                }
                                className={`${group.id === 'brands-list' ? 'text-[13px] font-black' : 'text-[10px] font-bold'} text-slate-500 hover:text-sky-600 transition-colors uppercase tracking-wider block text-left`}
                              >
                                • {item}
                              </NavLink>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* User Actions */}
        <div className="hidden lg:flex items-center gap-6">
          <button className="text-[10px] font-black text-slate-400 hover:text-slate-900 tracking-widest transition-colors flex items-center gap-2">
            <User size={16} /> GİRİŞ YAP
          </button>
          <button className="bg-slate-900 text-white px-8 py-3.5 rounded-2xl text-[10px] font-black tracking-widest hover:bg-sky-600 transition-all shadow-xl shadow-slate-900/10">
            DANIŞMANA SOR
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="lg:hidden p-3 text-slate-900 bg-slate-50 rounded-xl" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-100 p-6 flex flex-col gap-8 shadow-xl max-h-[85vh] overflow-y-auto text-left">
          {navLinks.map((link) => (
            <div key={link.name} className="space-y-4">
              <button 
                onClick={() => scrollToSection(link.section)}
                className="text-lg font-black tracking-widest text-slate-900 text-left uppercase w-full border-b border-slate-50 pb-2"
              >
                {link.name}
              </button>
              <div className="pl-4 grid gap-6">
                {link.groups.map(group => (
                  <div key={group.id} className="space-y-3">
                    <span className="text-[11px] font-black text-sky-600 uppercase tracking-widest">{group.label}</span>
                    <div className="pl-2 grid gap-2">
                       {group.items.slice(0, 4).map(item => (
                         <NavLink key={item} to={`/${link.section}`} onClick={() => setIsOpen(false)} className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">• {item}</NavLink>
                       ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;

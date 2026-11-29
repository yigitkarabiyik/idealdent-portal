import React from 'react';
import { Layers, Zap, Scan, Microscope, Truck } from 'lucide-react';

export const navLinks = [
  { id: 'solutions', name: 'ÇÖZÜMLER' },
  { id: 'brands', name: 'MARKALAR' },
  { id: 'academy', name: 'AKADEMİ' },
  { id: 'support', name: 'DESTEK' }
];

export const menuData = {
  solutions: {
    title: 'Çözümler',
    subtitle: 'Markayla değil, klinik ihtiyacınızla başlayın.',
    description: 'Aradığınız cihazı bulmak için marka bilmenize gerek yok. Uygulama alanınızı seçin; doğru sistem, sarf malzemesi ve eğitim tek ekranda karşınıza gelsin.',
    groups: [
      {
        id: 'implant',
        label: 'İmplant Sistemleri',
        sublabel: 'Cerrahiden protetiğe tek sistem mimarisi',
        icon: <Layers size={24} />,
        hoverColor: 'hover:bg-fuchsia-600',
        items: [
          { name: 'blueSKY İmplant Sistemi' },
          { name: 'copaSKY', tag: 'Popüler' },
          { name: 'Cerrahi Setler & Motorlar' },
          { name: 'Protetik Komponentler' },
          { name: 'Kemik Grefti & Membran' },
          { name: 'Dijital İmplantoloji (Guide)' }
        ]
      },
      {
        id: 'laser',
        label: 'Dental Lazerler',
        sublabel: 'Sert ve yumuşak dokuda minimal invaziv tedavi',
        icon: <Zap size={24} />,
        hoverColor: 'hover:bg-red-600',
        items: [
          { name: 'Er:YAG / Nd:YAG Platformlar' },
          { name: 'Diyot Lazerler' },
          { name: 'Endodontik Lazer (TwinLight)' },
          { name: 'Periodontal Uygulamalar' },
          { name: 'Fotobiyomodülasyon (PBM)' },
          { name: 'Lazer Güvenliği & Aksesuar' }
        ]
      },
      {
        id: 'digital',
        label: 'Dijital Diş Hekimliği',
        sublabel: 'Ağız içi tarayıcıdan üretime kesintisiz iş akışı',
        icon: <Scan size={24} />,
        hoverColor: 'hover:bg-cyan-500',
        items: [
          { name: 'Ağız İçi Tarayıcılar' },
          { name: 'Laboratuvar Tarayıcıları' },
          { name: '3D Yazıcılar & Reçineler' },
          { name: 'CAD/CAM Yazılımları' },
          { name: 'Dijital Protez İş Akışı' },
          { name: 'Şeffaf Plak Üretimi' }
        ]
      },
      {
        id: 'piezo',
        label: 'Piezocerrahi',
        sublabel: 'Yumuşak dokuyu koruyan selektif kemik kesimi',
        icon: <Microscope size={24} />,
        hoverColor: 'hover:bg-orange-500',
        items: [
          { name: 'Piezosurgery Üniteleri', tag: 'Lansman' },
          { name: 'Cerrahi Uçlar (Insert)' },
          { name: 'Sinüs Lifting Setleri' },
          { name: 'Kemik Bloğu & Greft Alımı' },
          { name: 'Periodontal Cerrahi' },
          { name: 'Profilaksi & Ultrasonik' }
        ]
      },
      {
        id: 'sarf',
        label: 'Sarf Malzemeler',
        sublabel: 'Klinik tüketimi tek siparişte yönetin',
        icon: <Truck size={24} />,
        hoverColor: 'hover:bg-emerald-600',
        items: [
          { name: 'Cerrahi Sarf' },
          { name: 'Protetik Yardımcı Malzemeler' },
          { name: 'Orijinal Yedek Parça' },
          { name: 'Hızlı Tekrar Sipariş', tag: 'Portal' }
        ]
      }
    ]
  },
  brands: {
    title: 'Markalar',
    subtitle: 'Global üreticilerin Türkiye’deki tek adresi.',
    description: 'Her marka için yetki kapsamımız, teknik servis yetkinliğimiz ve eğitim programımız şeffaftır. Orijinal ürün ve üretici garantisi standarttır.',
    groups: [
      {
        label: 'Temsil Edilen Markalar',
        items: [
          { name: 'bredent medical' },
          { name: 'Fotona' },
          { name: 'mectron' },
          { name: 'SHINING 3D' },
          { name: 'Gigaa Laser' }
        ]
      },
      {
        label: 'Distribütörlük',
        items: [
          { name: 'Yetki Belgelerimiz' },
          { name: 'Orijinal Ürün Doğrulama' },
          { name: 'Garanti & Servis Kapsamı' }
        ]
      }
    ]
  },
  academy: {
    title: 'Akademi',
    subtitle: 'Cihazı satın almak başlangıç; ustalaşmak bizim işimiz.',
    description: 'Uluslararası eğitmenlerle uygulamalı kurslar, webinar serileri ve sertifika programları.',
    groups: [
      {
        label: 'Eğitim Programı',
        items: [
          { name: 'Yaklaşan Eğitimler' },
          { name: 'Uygulamalı Kurslar' },
          { name: 'Webinar Serisi' },
          { name: 'Sertifika Programları' }
        ]
      },
      {
        label: 'Kaynaklar',
        items: [
          { name: 'Klinik Vaka Arşivi' },
          { name: 'Eğitmen Kadrosu' },
          { name: 'Video Kütüphanesi' }
        ]
      }
    ]
  },
  support: {
    title: 'Destek',
    subtitle: 'Kesintisiz klinik verimliliği için yanınızdayız.',
    description: 'Teknik servis taleplerinden doküman merkezine kadar tüm satış sonrası ihtiyaçlarınız için.',
    groups: [
      {
        label: 'Teknik Servis',
        items: [
          { name: 'Servis Talebi Oluştur' },
          { name: 'Periyodik Bakım & Kalibrasyon' },
          { name: 'Kurulum ve Devreye Alma' }
        ]
      },
      {
        label: 'Doküman Merkezi',
        items: [
          { name: 'Kullanım Kılavuzları' },
          { name: 'Ürün Katalogları' },
          { name: 'Fiyat Listeleri' }
        ]
      }
    ]
  }
};

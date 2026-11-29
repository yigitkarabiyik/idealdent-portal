const bcrypt = require('bcryptjs');
const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

const dbPath = path.join(__dirname, 'data/idealdent.sqlite');
const dataDir = path.dirname(dbPath);
if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
}

const db = new Database(dbPath);

async function seed() {
    console.log('--- Veritabanı Şeması Güncelleniyor (v2.0) ---');
    
    db.exec(`
        -- Kategoriler (Ürün vs Eğitim ayırımı ile)
        CREATE TABLE IF NOT EXISTS categories (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL UNIQUE,
            slug TEXT UNIQUE,
            type TEXT DEFAULT 'product'
        );

        -- Ana Ürün/Eğitim Tablosu
        CREATE TABLE IF NOT EXISTS items (
            id TEXT PRIMARY KEY,
            title TEXT NOT NULL,
            slug TEXT UNIQUE,
            subtitle TEXT,
            description TEXT,
            technical_specs TEXT, -- JSON Formatında
            price TEXT,
            currency TEXT DEFAULT 'EUR',
            stock_count INTEGER DEFAULT -1, -- -1: Sınırsız, Eğitimler için kontenjan
            active INTEGER DEFAULT 1,
            type TEXT DEFAULT 'product', -- 'product' or 'training'
            brand_id TEXT, -- Fotona, Bredent vb.
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            meta_title TEXT,
            meta_desc TEXT
        );

        -- Çoklu Medya Tablosu (Görsel ve Videolar için)
        CREATE TABLE IF NOT EXISTS media (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            item_id TEXT,
            url TEXT NOT NULL,
            type TEXT DEFAULT 'image', -- 'image' or 'video'
            mime_type TEXT, -- 'image/png', 'video/mp4' vb.
            display_order INTEGER DEFAULT 0,
            is_main INTEGER DEFAULT 0,
            FOREIGN KEY (item_id) REFERENCES items(id) ON DELETE CASCADE
        );

        -- İlişki Tablosu (Ürün-Kategori)
        CREATE TABLE IF NOT EXISTS item_categories (
            item_id TEXT,
            category_id INTEGER,
            display_order INTEGER DEFAULT 0,
            PRIMARY KEY (item_id, category_id),
            FOREIGN KEY (item_id) REFERENCES items(id) ON DELETE CASCADE,
            FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
        );

        -- Site Ayarları (Sloganlar, Hero Görselleri vb.)
        CREATE TABLE IF NOT EXISTS settings (
            key TEXT PRIMARY KEY,
            value TEXT,
            type TEXT DEFAULT 'text' -- 'text', 'image', 'json'
        );

        -- Kullanıcılar ve Talepler (Zaten Vardı ama Garantiledik)
        CREATE TABLE IF NOT EXISTS leads (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            first_name TEXT,
            last_name TEXT NOT NULL,
            email TEXT,
            phone TEXT NOT NULL,
            interest_id TEXT,
            interest_type TEXT,
            source TEXT DEFAULT 'Web Portal',
            status TEXT DEFAULT 'New',
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT NOT NULL UNIQUE,
            password TEXT NOT NULL
        );
    `);

    console.log('Admin kullanıcısı kontrol ediliyor...');
    const salt = await bcrypt.genSalt(10);
    const adminUser = process.env.ADMIN_USER;
    const adminPass = process.env.ADMIN_PASS;
    if (!adminUser || !adminPass) { console.error('HATA: ADMIN_USER ve ADMIN_PASS tanimli olmali.'); process.exit(1); }
    const hashedPassword = await bcrypt.hash(adminPass, salt);
    db.prepare('INSERT OR IGNORE INTO users (username, password) VALUES (?, ?)').run(adminUser, hashedPassword);
    
    console.log('Varsayılan ayarlar yükleniyor...');
    const defaultSettings = [
        ['hero_pre_title', 'Klinik'],
        ['hero_title', 'Geleceği Kliniklerinize Taşıyın.'],
        ['hero_subtitle', 'Dünya lideri markaların yetkili distribütörlüğü ve İdealdent Akademi eğitimleriyle tanışın.'],
        ['solutions_title', 'Klinik İhtiyaç Odaklı Katalog.'],
        ['solutions_subtitle', 'CİHAZ BULMAK İÇİN MARKA BİLMENİZE GEREK YOK. UYGULAMA ALANINIZI SEÇİN.'],
        ['brands_title', 'Global Teknoloji.'],
        ['brands_subtitle', 'DÜNYA LİDERİ ÜRETİCİLERİN TÜRKİYE\'DEKİ TEK ADRESİ.'],
        ['hero_bg_image', ''],
        ['solution_implant_bg', ''],
        ['solution_laser_bg', ''],
        ['solution_digital_bg', ''],
        ['solution_piezo_bg', ''],
        ['solution_sarf_bg', ''],
        ['brand_fotona_bg', ''],
        ['brand_bredent_bg', ''],
        ['brand_mectron_bg', ''],
        ['brand_shining_bg', ''],
        ['contact_phone', '+90 212 000 00 00'],
        ['contact_email', 'info@idealdent.net']
    ];
    const insertSetting = db.prepare('INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)');
    defaultSettings.forEach(s => insertSetting.run(s[0], s[1]));

    console.log('✅ Veritabanı mimarisi başarıyla v2.0 sürümüne yükseltildi.');
}

seed().catch(console.error);

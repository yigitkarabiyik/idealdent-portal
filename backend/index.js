require('dotenv').config({ path: process.env.ENV_FILE || '.env' });
const express = require('express');
const cors = require('cors');
const path = require('path');
const multer = require('multer');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const { initDb } = require('./db');

const app = express();
app.set('trust proxy', 1);

const PORT = process.env.PORT || 5000;
const SECRET_KEY = process.env.JWT_SECRET;
if (!SECRET_KEY) { console.error('HATA: JWT_SECRET tanimli degil, uygulama baslatilmadi.'); process.exit(1); }
const db = initDb();

// Security & Middleware
app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Storage Configuration
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'uploads/'),
    filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

// Auth Middleware
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) return res.sendStatus(401);
    jwt.verify(token, SECRET_KEY, (err, user) => {
        if (err) return res.sendStatus(403);
        req.user = user;
        next();
    });
};

// --- AUTH ---
app.post('/api/auth/login', async (req, res) => {
    const { username, password } = req.body;
    try {
        const user = db.prepare('SELECT * FROM users WHERE username = ?').get(username);
        if (!user) return res.status(401).json({ message: 'Geçersiz bilgiler' });
        const valid = await bcrypt.compare(password, user.password);
        if (!valid) return res.status(401).json({ message: 'Geçersiz bilgiler' });
        const token = jwt.sign({ id: user.id, username: user.username }, SECRET_KEY, { expiresIn: '12h' });
        res.json({ token });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// --- ADMIN API - ITEMS & MEDIA ---

app.get('/api/admin/items', authenticateToken, (req, res) => {
    try {
        const items = db.prepare('SELECT * FROM items ORDER BY created_at DESC').all();
        // Fetch media for each item
        const itemsWithMedia = items.map(item => {
            const media = db.prepare('SELECT * FROM media WHERE item_id = ? ORDER BY display_order ASC').all(item.id);
            return { ...item, media };
        });
        res.json(itemsWithMedia);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/admin/items', authenticateToken, (req, res) => {
    const { id, title, subtitle, description, type, brand_id, active, technical_specs, price, media } = req.body;
    console.log('--- Post Item Attempt ---');
    console.log('Body:', req.body);
    try {
        const transaction = db.transaction(() => {
            const info = db.prepare(`
                INSERT INTO items (id, title, slug, subtitle, description, type, brand_id, active, technical_specs, price)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            `).run(id, title, id, subtitle, description, type, brand_id, active ? 1 : 0, JSON.stringify(technical_specs || {}), price);

            console.log('Item inserted:', info);

            if (media && Array.isArray(media)) {
                const insertMedia = db.prepare('INSERT INTO media (item_id, url, type, display_order, is_main) VALUES (?, ?, ?, ?, ?)');
                media.forEach((m, idx) => insertMedia.run(id, m.url, m.type || 'image', idx, idx === 0 ? 1 : 0));
                console.log('Media items inserted:', media.length);
            }
        });
        transaction();
        res.status(201).json({ message: 'Başarıyla oluşturuldu' });
    } catch (err) {
        console.error('--- Post Item ERROR ---');
        console.error(err);
        res.status(500).json({ error: err.message });
    }
});

app.put('/api/admin/items/:id', authenticateToken, (req, res) => {
    const { id } = req.params;
    const { title, subtitle, description, active, technical_specs, price, media } = req.body;
    try {
        const transaction = db.transaction(() => {
            db.prepare(`
                UPDATE items SET title = ?, subtitle = ?, description = ?, active = ?, technical_specs = ?, price = ?
                WHERE id = ?
            `).run(title, subtitle, description, active ? 1 : 0, technical_specs, price, id);

            if (media) {
                db.prepare('DELETE FROM media WHERE item_id = ?').run(id);
                const insertMedia = db.prepare('INSERT INTO media (item_id, url, type, display_order, is_main) VALUES (?, ?, ?, ?, ?)');
                media.forEach((m, idx) => insertMedia.run(id, m.url, m.type || 'image', idx, idx === 0 ? 1 : 0));
            }
        });
        transaction();
        res.json({ message: 'Başarıyla güncellendi' });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.delete('/api/admin/items/:id', authenticateToken, (req, res) => {
    try {
        db.prepare('DELETE FROM items WHERE id = ?').run(req.params.id);
        res.json({ message: 'Silindi' });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// Categories
app.get('/api/admin/categories', authenticateToken, (req, res) => {
    res.json(db.prepare('SELECT * FROM categories ORDER BY name ASC').all());
});

// Leads
app.get('/api/admin/leads', authenticateToken, (req, res) => {
    res.json(db.prepare('SELECT * FROM leads ORDER BY created_at DESC').all());
});

// File Upload
app.post('/api/admin/upload', authenticateToken, upload.single('file'), (req, res) => {
    if (!req.file) return res.status(400).send('Dosya yüklenemedi.');
    res.json({ url: `/uploads/${req.file.filename}`, type: req.file.mimetype.startsWith('video') ? 'video' : 'image' });
});

// Settings API
app.get('/api/settings', (req, res) => {
    try {
        const rows = db.prepare('SELECT * FROM settings').all();
        const settings = rows.reduce((acc, s) => ({ ...acc, [s.key]: s.value }), {});
        res.json(settings);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/api/admin/settings', authenticateToken, (req, res) => {
    res.json(db.prepare('SELECT * FROM settings').all());
});

app.post('/api/admin/settings', authenticateToken, (req, res) => {
    const { key, value } = req.body;
    try {
        db.prepare('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)').run(key, value);
        res.json({ message: 'Ayar güncellendi' });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// --- ACADEMY EVENTS API ---

app.get('/api/events', (req, res) => {
    try {
        const events = db.prepare('SELECT * FROM events ORDER BY created_at ASC').all();
        res.json(events);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/api/admin/events', authenticateToken, (req, res) => {
    try {
        const events = db.prepare('SELECT * FROM events ORDER BY created_at DESC').all();
        res.json(events);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/admin/events', authenticateToken, (req, res) => {
    const { title, category, date, day, time, location, instructor, status, price, isHot, image } = req.body;
    try {
        db.prepare(`
            INSERT INTO events (title, category, date, day, time, location, instructor, status, price, isHot, image)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `).run(title, category, date, day, time, location, instructor, status, price, isHot ? 1 : 0, image);
        res.status(201).json({ message: 'Eğitim başarıyla eklendi' });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.put('/api/admin/events/:id', authenticateToken, (req, res) => {
    const { id } = req.params;
    const { title, category, date, day, time, location, instructor, status, price, isHot, image } = req.body;
    try {
        db.prepare(`
            UPDATE events SET title = ?, category = ?, date = ?, day = ?, time = ?, location = ?, instructor = ?, status = ?, price = ?, isHot = ?, image = ?
            WHERE id = ?
        `).run(title, category, date, day, time, location, instructor, status, price, isHot ? 1 : 0, image, id);
        res.json({ message: 'Eğitim güncellendi' });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.delete('/api/admin/events/:id', authenticateToken, (req, res) => {
    try {
        db.prepare('DELETE FROM events WHERE id = ?').run(req.params.id);
        res.json({ message: 'Eğitim silindi' });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.listen(PORT, '0.0.0.0', () => console.log(`İdealdent Backend v2 running on port ${PORT}`));

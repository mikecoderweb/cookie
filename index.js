const express = require('express');
const cookieParser = require('cookie-parser');
const session = require('express-session');

const app = express();
const PORT = process.env.PORT || 3000;
const SECRET_KEY = 'secretKey';

app.use(express.json());
app.use(cookieParser(SECRET_KEY));

app.use(
  session({
    secret: SECRET_KEY,
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true },
  })
);

app.get('/', (req, res) => {
  res.json({
    message: "Express cookie-parser & express-session mini loyiha",
    endpoints: [
      'GET /set-cookie',
      'GET /read-cookie',
      'GET /login?name=Ali',
      'GET /me',
      'GET /logout',
      'GET /set-signed-cookie',
      'GET /read-signed-cookie',
    ],
  });
});

app.get('/set-cookie', (req, res) => {
  res.cookie('theme', 'dark', { maxAge: 24 * 60 * 60 * 1000 });
  res.json({ message: "'theme' cookie o'rnatildi (dark, 24 soat)" });
});

app.get('/read-cookie', (req, res) => {
  res.json({ theme: req.cookies.theme || null });
});

app.get('/login', (req, res) => {
  const { name } = req.query;
  if (!name) {
    return res.status(400).json({ error: "'name' query parametri kerak. Masalan: /login?name=Ali" });
  }
  req.session.user = { name };
  res.json({ message: `Xush kelibsiz, ${name}! Session yaratildi.`, user: req.session.user });
});

app.get('/me', (req, res) => {
  if (req.session.user) {
    return res.json({ user: req.session.user });
  }
  res.status(401).json({ error: 'Avtorizatsiyadan o\'tilmagan. Avval /login?name=... ga kiring.' });
});

app.get('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ error: 'Chiqishda xatolik yuz berdi.' });
    }
    res.clearCookie('connect.sid');
    res.json({ message: 'Muvaffaqiyatli chiqdingiz. Session tugatildi.' });
  });
});

app.get('/set-signed-cookie', (req, res) => {
  res.cookie('role', 'student', { signed: true });
  res.json({ message: "'role' signed cookie o'rnatildi (student)" });
});

app.get('/read-signed-cookie', (req, res) => {
  res.json({ role: req.signedCookies.role || null });
});

app.listen(PORT, () => {
  console.log(`Server http://localhost:${PORT} portida ishlamoqda`);
});

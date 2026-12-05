# Express cookie-parser + express-session mini loyiha

## Ishga tushirish

Kerak bo'ladi: [Node.js](https://nodejs.org) 18 yoki undan yangi, Git.

```bash
git clone https://github.com/mikecoderweb/cookie.git
cd cookie
npm install
npm start
```

Server `http://localhost:3000` da ishga tushadi. Port band bo'lsa: `PORT=3001 npm start`.
To'xtatish: `Ctrl+C`.

## Endpoint'lar (jadvaldagi barcha qadamlar)

| Endpoint | Tavsif |
|---|---|
| `GET /set-cookie` | `theme=dark` cookie'sini o'rnatadi (24 soat) |
| `GET /read-cookie` | `theme` cookie qiymatini JSON qilib qaytaradi |
| `GET /login?name=Ali` | `req.session.user = { name }` saqlaydi |
| `GET /me` | Login bo'lsa userni qaytaradi, bo'lmasa 401 |
| `GET /logout` | Sessionni `destroy()` qiladi |
| `GET /set-signed-cookie` | Bonus: signed cookie (`role=student`) o'rnatadi |
| `GET /read-signed-cookie` | Bonus: `req.signedCookies.role` ni o'qiydi |

## Tekshirish tartibi (Postman yoki brauzer)

1. **`GET /me`** ni birinchi chaqiring → `401 Unauthorized` qaytishi kerak (hali login qilinmagan).
2. **`GET /login?name=Ali`** ni chaqiring → session cookie (`connect.sid`) o'rnatiladi.
3. Endi **`GET /me`** ni qayta chaqiring (Postman'da "Send cookies" yoqilgan bo'lishi kerak, brauzerda avtomatik ishlaydi) → `{ "user": { "name": "Ali" } }` qaytishi kerak.
4. **`GET /set-cookie`** → keyin **`GET /read-cookie`** → `{ "theme": "dark" }` qaytishi kerak.
5. **`GET /set-signed-cookie`** → keyin **`GET /read-signed-cookie`** → `{ "role": "student" }` qaytishi kerak.
6. **`GET /logout`** ni chaqiring → session tugatiladi. Shundan keyin `/me` yana `401` qaytaradi.

> **Eslatma (Postman uchun):** Postman'da cookie'lar sessiyalar orasida saqlanishi uchun bitta Postman "Cookie Jar"/Collection ichida ketma-ket so'rovlar yuboring, yoki brauzerdan sinab ko'ring — brauzer cookie'larni avtomatik boshqaradi.

# Express cookie-parser + express-session mini loyiha

## Işga tuşiriş

Kerak böladi: [Node.js](https://nodejs.org) 18 yoki undan yangi, Git.

```bash
git clone https://github.com/mikecoderweb/cookie.git
cd cookie
npm install
npm start
```

Server `http://localhost:3000` da işga tuşadi. Port band bölsa: `PORT=3001 npm start`.
Töxtatiş: `Ctrl+C`.

## Endpoint'lar (jadvaldagi barça qadamlar)

| Endpoint | Tavsif |
|---|---|
| `GET /set-cookie` | `theme=dark` cookie'sini örnatadi (24 soat) |
| `GET /read-cookie` | `theme` cookie qiymatini JSON qilib qaytaradi |
| `GET /login?name=Ali` | `req.session.user = { name }` saqlaydi |
| `GET /me` | Login bölsa userni qaytaradi, bölmasa 401 |
| `GET /logout` | Sessionni `destroy()` qiladi |
| `GET /set-signed-cookie` | Bonus: signed cookie (`role=student`) örnatadi |
| `GET /read-signed-cookie` | Bonus: `req.signedCookies.role` ni öqiydi |

## Tekşiriş tartibi (Postman yoki brauzer)

1. **`GET /me`** ni birinçi çaqiring → `401 Unauthorized` qaytişi kerak (hali login qilinmagan).
2. **`GET /login?name=Ali`** ni çaqiring → session cookie (`connect.sid`) örnatiladi.
3. Endi **`GET /me`** ni qayta çaqiring (Postman'da "Send cookies" yoqilgan bölişi kerak, brauzerda avtomatik işlaydi) → `{ "user": { "name": "Ali" } }` qaytişi kerak.
4. **`GET /set-cookie`** → keyin **`GET /read-cookie`** → `{ "theme": "dark" }` qaytişi kerak.
5. **`GET /set-signed-cookie`** → keyin **`GET /read-signed-cookie`** → `{ "role": "student" }` qaytişi kerak.
6. **`GET /logout`** ni çaqiring → session tugatiladi. Şundan keyin `/me` yana `401` qaytaradi.

> **Eslatma (Postman uçun):** Postman'da cookie'lar sessiyalar orasida saqlanişi uçun bitta Postman "Cookie Jar"/Collection içida ketma-ket sörovlar yuboring, yoki brauzerdan sinab köring — brauzer cookie'larni avtomatik boşqaradi.

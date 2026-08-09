# Aniq Fanlar Markazi

Fan repetitorlik markazi uchun sayt va o'quvchilarni boshqarish paneli.

## Tuzilma

```
frontend/
  oquv-markazi.html          — asosiy ommaviy sayt (kurslar, o'qituvchilar, ariza formasi)
  oquvchilar-royxati.html    — admin panel (to'lov, qarzdorlik, davomat)

server/
  server.js                  — Express server
  routes/sms.js              — SMS yuborish endpointi (hozircha test rejimida)
  package.json               — kerakli kutubxonalar ro'yxati
  .env.example                — muhit o'zgaruvchilari shabloni
```

## Serverni ishga tushirish

```
cd server
npm install
cp .env.example .env
npm run dev
```

Server `http://localhost:3000` manzilida ishga tushadi.

## Holat

- Frontend: tayyor
- Backend: SMS endpointi test rejimida ishlayapti, haqiqiy SMS xizmatiga (Eskiz.uz) hali ulanmagan

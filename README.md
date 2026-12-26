# Live Translator

Birinchi bosqichdagi frontend prototip.

## Ishga tushirish
ES module ishlatilgani sababli loyihani oddiy `file://` orqali emas, lokal server orqali oching.

VS Code Live Server kengaytmasi bilan `index.html` faylida **Open with Live Server** ni tanlang.

Yoki Python o‘rnatilgan bo‘lsa, loyiha papkasida:

```bash
python -m http.server 8000
```

Keyin brauzerda `http://localhost:8000` manzilini oching.

## Hozir ishlaydigan qismlar
- Til tanlash va almashtirish
- Face to Face / Remote rejim tugmalari
- Mahalliy demo iboralar lug‘ati (to‘liq tarjimon emas)
- Brauzer qo‘llasa, Web Speech API orqali nutqni aniqlash
- Brauzer qo‘llasa, matnni ovoz chiqarib o‘qish
- LocalStorage orqali tarjima tarixi
- Nusxalash, tozalash va rang rejimi

## Cheklovlar
Haqiqiy umumiy tarjima uchun keyinchalik tarjima API yoki o‘z serverimiz kerak bo‘ladi. Nutqni aniqlash va ovoz chiqarish brauzer hamda qurilma qo‘llab-quvvatlashiga bog‘liq.

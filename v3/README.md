# Bilim Orollari v3 · 3-bosqich ochiq sinov namoyishi

O'zbekcha 6-sinf o'yin ilovasi, faqat katta yoshli loyiha egasi va sinovchilar uchun. Real o'quvchi shaxsiy ma'lumotini kiritmang. Tashqi xizmatlar, haqiqiy pul, reklama, qutilar, server yoki bolalar uchun AI yo'q.

## Ishga tushirish

**Bilim-Orollari-v3.html** bitta fayl: brauzerda ochiladi, internet talab qilmaydi. Tasdiqlangan kattalar sinov rejimini yoqib, bilim orollaridan birini tanlang. Olamim menyusida do'kon, qal'a, kasb xaritasi.
Modulli kod: index.html, math-bank.js, subjects.js, world.js, app.js. Fan/mavzu/grade ma’lumotlari alohida; hozir grade=6, keyingi 1–11 sinflar uchun yangi daraja registri va grade filtri kerak. build.py orqali bitta HTML qayta yig'iladi (python3 build.py). DNS, API kaliti yoki akkaunt kerak emas.

## Yangiliklar

- Jamg'arma yulduzlari va sarflanadigan balans alohida. Uy, daraxt, ko'prik, quyon, qalpoq: har biri oldindan ma'lum narxda. Olingan buyumni 9 katakli istalgan faol orolga joylashtiring, ko'chiring yoki inventarga qaytaring. Olingan buyum va nishonlar yo'qolmaydi.
- Sinovning har bir to'g'ri javobi (maslahat bilan ham) fan minorasiga 1 g'isht beradi; egallash mezoni faqat mustaqil javobni hisoblaydi. Noto'g'ri javob g'ishtni olmaydi.
- Haftalik ajdar: egallangan fanlardan 5 savol, kamida 4 mustaqil javob, haftasiga bitta +15 yulduz va tarixda qoladigan yutuq. O'tkazib yuborilsa hech qanday zarar yo'q.
- Bilim ko'prigi: faol oroldagi ochiq mavzulardan 5 savol mini-o'yini; g'isht bilan ko'prik bosqichlarini ko'rsatadi. Mustaqil mavzuni egallash holatini soxtalashtirmaydi.
- Kasb yo'li: 7 kasb va “hali tanlamadim” varianti. Istalgan vaqtda o'zgartiriladi. Ayrim matematika savollarida original kasbiy kontekst, boshqa fanlarda kasbiy bog'lanish tavsiyasi. Barcha fanlar saqlanadi. AI kasbni tanlamaydi.
- 2-bosqichdagi 523 original matematika savoli, 88 tasvir, 60 motivatsion gap, diagnostika, qiyinlikni moslash, eslab javob berish, 4/5 egallash, 1/3/7/30 takrorlash, refleksiya, aralash mashq, xato signallari va 5 ta mustaqil javoblik kunlik topshiriq saqlangan.
- Avvalgi demo localStorage mavjud bo'lsa yangi kalitga ko'chirishga urinish qilinadi. Brauzer file:// saqlashni fayl yoki kelib chiqish (origin) bo'yicha ajratishi mumkin; real qurilmadagi migratsiya hali tekshirilmagan. Avvalgi fayl o'zgarmagan.

## Testlar va cheklovlar

node --check app.js; node --check world.js; node --check subjects.js; node --check math-bank.js; node test-core.js. VM testlar haqiqiy kod funksiyalari/HTML render actionlarini stublangan DOM bilan tekshiradi, UI haqiqiy brauzerda tekshirilmagan. Browser regression uchun test.js: Playwright va mos Chromium talab qiladi. Bu muhitda Chromium binari yo'q va cloud browser file:// ni xavfsizlik siyosati bilan bloklagan. Telefon ekrani/touch, ekran o'quvchi, real brauzer localStorage va 60 daqiqalik limit hali qurilmada tekshirilishi kerak.
- Brauzer 60 daqiqa cheklovi server nazorati emas. Ota-ona uchun demo kabinet saqlangan; real rozilik/auth, backend, eMaktab OCR/API, Telegram va tashqi AI 4-bosqichga qoldirilgan.
- Darsliklar ko'chirilmagan, faqat mavzu doirasi asosida original mashqlar yozilgan. Darsliklar ommaviy repozitoriyga joylanmaydi.

## Fanlar bosqichi
Faol orollar: matematika, ingliz tili, ona tili, tarix, informatika, adabiyot, rus tili, tabiiy fanlar, tarbiya, tasviriy san'at, texnologiya, qo'shimcha fizika va geografiya. Musiqa ham faol: S. Begmatov (2017, 6-nashr) skaneri muqaddimasi OCR bilan tekshirilgan va 12 original konseptual savol yozilgan; audio, kuy, nota yoki darslik matni takrorlanmagan. Musiqa choraklar darajasidagi boshlang'ich namuna. Qo'shimcha fizika/geografiya eski nashrlar asosida alohida belgilangan. Yangi fanlar sinov klasterlari bo'lib, to'liq o'quv yili yoki barcha darslik sahifalari qamrab olingani da'vo qilinmaydi.

Hozirgi bank: 14 faol orol, 40 daraja, 883 savol yozuvi; yangi 20 daraja va 240 original savol (barcha darsliklar to'liq qamrab olingani yo'q).

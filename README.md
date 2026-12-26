# Bilim Orollari — matematika oroli, 2-bosqich sinov namoyishi

## Ishga tushirish
- index.html — bitta faylli, internetsiz ochiladigan namoyish; kompyuter yoki telefon brauzerida oching. Katta yoshli loyiha egasi uchun, faqat sun'iy / sinov ma'lumotlaridan foydalaning.
- Modulli kod: src/index.html + src/math-bank.js + src/app.js. Ular bitta jildda turishi kerak. Hech qanday API kaliti, paket, eMaktab paroli yoki server talab qilinmaydi.
- Original 3 fanli ilova saqlangan; matematika 5 darajadan 10 darajaga kengaytirildi. Avvalgi demo fayli o'zgartirilmagan. Alohida brauzer saqlash kaliti yordamida oldingi namoyish natijalari o'chirilmaydi; yangi versiyada avtomatik migratsiya yo'q.

## O'quv mexanikasi
2024 AHA! Matematika I–II qismlardagi 10 bob nomlari va ko'nikmalari asosida original savollar: algebra, kasrlar, nisbat, foiz, burchaklar, doira, tezlik, hajm, doiraviy diagramma, fazoviy shakllar. Jami 523 ta takrorlanmaydigan savol matni (boblar kesimida tekshirilgan), uch qiyinlik darajasi va 88 ta original vektor tasvirli savol. Bir xil matematik g'oyalarning sonli variantlari bor. Barcha kichik mavzular va original diagrammalar hali to'liq qamrab olinmagan.
- Har yangi matematika darsida diagnostika, javobdan keyingi qiyinlikni moslash, tushuntirish, eslab javob berish, 5 ta mustaqil savol, refleksiya. Kamida 4/5 mustaqil natija darajani ochadi.
- Yulduzlar kamaymaydi; maslahat mashq uchun, mustaqil natijaga qo'shilmaydi. 1/3/7/30 kunlik takrorlash, ikki egallangan mavzudan keyin aralash mashq, xato signallari, individual tavsiya, 60 original motivatsion gap.
- Oldingi ingliz va ona tili darajalari saqlangan; ular bu bosqichda yangi tekshiruvdan o'tmagan.
- Offline Bilimjon maslahatlari LLM emas. Mahalliy 60 daqiqalik limit server nazorati emas. Haqiqiy bolalar ma'lumotlari bilan ishlatmang. Ota-ona akkaunti, eMaktab/OCR, Telegram, kasb xaritasi, do'kon, qal'a va boshqa fanlar keyingi bosqichlarda.

## Testlar
cd src; node --check app.js; node --check math-bank.js; node test-core.js. VM testlar haqiqiy ilova action funksiyalarini, HTML renderini (DOM stub), 10+10 darajani, 60 takrorlanmas gapni, savol variantlarini, diagnostika/moslashuvni, 4/5 egallashni, maslahatni, takrorlash kunlarini va saqlashni tekshiradi.
test.js Playwright browser regression test. Muhitdagi Chromium fayli yo'q bo'lgani uchun bu sinov bajarilmadi. Cloud browser xususiy file:// manzilini xavfsizlik siyosati bilan blokladi. Real telefon brauzeri ko'rinishi, touch, ekran o'lchamlari va xavfsizlik taraflari hali sinovdan o'tishi kerak.


Ochiq namoyish faqat katta yoshli loyiha egasi va sinovchilar uchun. Haqiqiy bolalar ma’lumotlarini kiritmang. GitHub Pages faqat statik namoyish; jonli AI, Telegram va eMaktab xizmatlari o‘chiq.

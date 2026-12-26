
const subjects=[
{id:'math',name:'Matematika',icon:'📐',scene:'#f9dca0',color:'#d88b28',desc:'Sonlar, algebra va hayotiy masalalar',source:'AHA! Matematika, 2024, I–II qismlar'},
{id:'english',name:'Ingliz tili',icon:'🌍',scene:'#c7e4ff',color:'#468fcb',desc:'So‘zlar, grammatika va matnlar',source:'Guess What! Grade 6, 2021'},
{id:'uzbek',name:'Ona tili',icon:'📚',scene:'#dcd6fb',color:'#8873c7',desc:'Savodxonlik, nutq va matnni tushunish',source:'Ona tili, 6-sinf, 2022'}
];
subjects.push(...EXTRA_SUBJECTS);
const q=(prompt,answer,distractors,hint,why)=>({prompt,answer,choices:[answer,...distractors],hint,why});
const num=(prompt,a,wrong,hint,why)=>{const unique=[...new Set(wrong.filter(x=>x!==a))];for(let i=1;unique.length<3;i++)if(!unique.includes(a+i))unique.push(a+i);return q(prompt,String(a),unique.slice(0,3).map(String),hint,why);};
const topic=(id,subject,title,goal,lesson,example,questions)=>({id,subject,title,goal,lesson,example,questions});
const topics=[
...buildMathTopics(),
topic('e1','english','Seasons and weather','Ob-havo so‘zlarini tushunish','Ingliz tilida fasl va ob-havo haqida gapirishni mashq qilamiz. “It is sunny” — havo quyoshli. “It was windy” — shamol bo‘lgan. O‘tgan vaqt uchun was/were ishlatiladi.','It was cold yesterday. — Kecha havo sovuq edi.',[
q('Qaysi so‘z “bahor” degani?','spring',['winter','summer','fall'],'Qishdan keyingi fasl.','Spring — bahor.'),
q('It ___ rainy yesterday.','was',['is','were','be'],'Yesterday o‘tgan vaqt, it birlik.','It was rainy yesterday.'),
q('Qaysi gap “Bugun havo issiq”?','It is hot today.',['It was cold.','It is windy.','It is snowing.'],'Hot — issiq, today — bugun.','It is hot today.'),
q('“windy” tarjimasi?','shamolli',['quyoshli','tumanli','sovuq'],'Wind — shamol.','Windy — shamolli.'),
q('Was it sunny yesterday? — Yes, ___.','it was',['it is','they were','it did'],'Savol was bilan.','Yes, it was.'),
q('Qaysi faslda qor yog‘ishi ko‘proq uchraydi?','winter',['spring','summer','fall'],'Qishning inglizcha nomi.','Winter — qish.'),
q('“cloudy” nimani anglatadi?','bulutli',['yomg‘irli','shamolli','issiq'],'Cloud — bulut.','Cloudy — bulutli.'),
q('Yesterday, the days ___ cold.','were',['was','is','be'],'Days ko‘plikda.','Were ko‘plikda ishlatiladi.'),
q('It is ___ . The sun is shining.','sunny',['snowy','stormy','rainy'],'Sun — quyosh.','Sunny — quyoshli.'),
q('“autumn” ning boshqa nomi?','fall',['spring','winter','summer'],'Kuzning Amerikada keng ishlatiladigan nomi.','Fall va autumn — kuz.'),
q('Was it cold? — No, ___.','it wasn’t',['it isn’t','it weren’t','it didn’t'],'Was so‘rog‘iga wasn’t bilan inkor.','No, it wasn’t.'),
q('Snowy weather degani?','qorli ob-havo',['yomg‘irli havo','issiq havo','shamolli havo'],'Snow — qor.','Snowy — qorli.')]),
topic('e2','english','Camping','O‘tgan zamonda harakatni aytish','Past simple o‘tgan vaqtni ifodalaydi. Muntazam fe’llarga -ed qo‘shiladi: walk → walked. Ayrim fe’llar o‘zgaradi: go → went, see → saw. Did bilan savolda asosiy fe’l asl shaklda bo‘ladi.','We went camping last week. Did you go camping?',[
q('We ___ to the mountains last week.','went',['go','goes','going'],'Last week — o‘tgan hafta, go ning o‘tgan shakli.','Go → went.'),
q('Did you ___ a tent?','bring',['brought','brings','bringing'],'Did dan keyin fe’l asl shaklda.','Did you bring a tent?'),
q('She ___ near the lake yesterday.','walked',['walk','walks','walking'],'Walk muntazam fe’l.','Walked o‘tgan zamon.'),
q('“tent” nimani bildiradi?','chodir',['chiroq','ko‘l','daraxt'],'Kempingda tunash uchun.','Tent — chodir.'),
q('I ___ a bird in the forest.','saw',['see','sees','seeing'],'See ning o‘tgan shakli.','See → saw.'),
q('They didn’t ___ the bag.','take',['took','takes','taking'],'Didn’t dan keyin asl fe’l.','Didn’t take.'),
q('We ___ a map yesterday.','used',['use','uses','using'],'Use ga -d qo‘shiladi.','Used.'),
q('Did he go camping? — Yes, ___.','he did',['he went','he was','he does'],'Did savoliga did.','Yes, he did.'),
q('“forest” tarjimasi?','o‘rmon',['tog‘','ko‘l','yo‘l'],'Ko‘p daraxtlar o‘sadigan joy.','Forest — o‘rmon.'),
q('He ___ a fire last night.','made',['make','makes','making'],'Make → ?','Made.'),
q('“We visited a park” tarjimasi?','Biz bog‘ga bordik.',['Biz bog‘ga boramiz.','Biz uyda edik.','Biz bog‘ga bormadik.'],'Visited — o‘tgan zamon.','Biz bog‘ga bordik.'),
q('They ___ at the campsite in the evening.','arrived',['arrive','arrives','arriving'],'O‘tgan voqea.','Arrived; -d qo‘shilgan.')]),
topic('e3','english','Talent show','Qobiliyatni ifodalash','Can — biror ishni qila olish. Could — o‘tgan vaqtdagi qobiliyat. Can va could dan so‘ng fe’lning asl shakli ishlatiladi.','I can draw. When I was five, I could swim.',[
q('I can ___ a song.','sing',['sings','sang','singing'],'Can dan keyin asl fe’l.','Can sing.'),
q('When I was six, I ___ ride a bike.','could',['can','am','do'],'O‘tgan vaqt qobiliyati.','Could.'),
q('“Can you juggle?” tarjimasi?','Sen jonglyorlik qila olasanmi?',['Sen chiza olasanmi?','Sen o‘qidimmi?','Sen yuguryapsanmi?'],'Juggle — narsalarni havoga otib tutish.','Savol qobiliyat haqida.'),
q('She ___ dance very well now.','can',['couldn’t','is','does'],'Hozirgi qobiliyat.','Can dance.'),
q('Can he play the piano? — Yes, ___.','he can',['he does','he plays','he is'],'Can savoliga can.','Yes, he can.'),
q('I cannot ___ fast.','run',['runs','ran','running'],'Cannot dan keyin oddiy fe’l.','Cannot run.'),
q('“talent” nima?','iste’dod',['sport','musiqa','o‘yin'],'Biror sohada qobiliyat.','Talent — iste’dod.'),
q('They can ___ pictures.','draw',['draws','drew','drawing'],'Can + fe’l.','Can draw.'),
q('Could you swim at five? — No, ___.','I couldn’t',['I can','I didn’t','I wasn’t'],'Could savoliga couldn’t.','No, I couldn’t.'),
q('“perform” nimani anglatadi?','ijro etmoq',['uxlamoq','yemoq','yashirmoq'],'Sahnada chiqish.','Perform — ijro etmoq.'),
q('Can we ___ together?','practice',['practices','practiced','practicing'],'Can + asl shakl.','Can practice.'),
q('Ali ___ play chess now.','can',['is','were','does'],'Qobiliyatni bildiruvchi so‘z.','Can play.')]),
topic('e4','english','The environment','Tabiatga g‘amxo‘rlik haqida gapirish','Should maslahatni, shouldn’t esa tavsiya qilinmaydigan ishni bildiradi. Recycle — qayta ishlamoq, reuse — qayta foydalanmoq, reduce — kamaytirmoq.','We should reuse bags. We shouldn’t waste water.',[
q('We ___ save water.','should',['shouldn’t','were','did'],'Suvni tejash tavsiya qilinadi.','Should save.'),
q('“recycle” tarjimasi?','qayta ishlamoq',['otmoq','sotmoq','yuvmoq'],'Chiqindidan yangi mahsulot uchun foydalanish.','Recycle — qayta ishlamoq.'),
q('People shouldn’t ___ rubbish in parks.','drop',['drops','dropped','dropping'],'Shouldn’t dan keyin asosiy fe’l.','Shouldn’t drop.'),
q('Reuse nimani anglatadi?','qayta foydalanmoq',['yoqmoq','kamaytirmoq','unutmoq'],'Use — foydalanmoq, re — yana.','Reuse — qayta foydalanmoq.'),
q('We should ___ trees.','plant',['plants','planted','planting'],'Should + fe’l.','Should plant.'),
q('“pollution” nima?','ifloslanish',['daryo','chang‘i','bog‘'],'Atrof-muhitning iflos bo‘lishi.','Pollution — ifloslanish.'),
q('You ___ leave the tap running.','shouldn’t',['should','can','did'],'Suvni behuda oqizish yaxshi emas.','Shouldn’t leave.'),
q('“reduce waste” nimani bildiradi?','chiqindini kamaytirish',['suvni qaynatish','daraxt ekish','chiqindini ko‘paytirish'],'Reduce — kamaytirish.','Reduce waste.'),
q('What should we do?','We should recycle.',['We recycle yesterday.','We was recycle.','We should recycled.'],'Should + asl fe’l.','We should recycle.'),
q('“clean air” tarjimasi?','toza havo',['toza suv','issiq ovqat','yashil barg'],'Air — havo.','Clean air.'),
q('We should ___ the lights off.','turn',['turns','turned','turning'],'Asl shakl.','Should turn.'),
q('“environment” nima?','atrof-muhit',['ta’til','sayohat','o‘yin'],'Bizni o‘rab turgan tabiiy muhit.','Environment — atrof-muhit.')]),
topic('e5','english','Space','Koinot va kelajak haqida gapirish','Will kelajakdagi harakatni bildiradi. Will dan keyin fe’l asl shaklda ishlatiladi. Won’t — will not qisqartmasi. Planet — sayyora; moon — oy; star — yulduz.','One day people will explore new planets.',[
q('Tomorrow we ___ learn about stars.','will',['was','did','were'],'Tomorrow — ertaga.','Will kelajakni bildiradi.'),
q('“planet” tarjimasi?','sayyora',['yulduz','bulut','oy'],'Yer ham shunday osmon jismi.','Planet — sayyora.'),
q('Will you ___ the moon?','see',['saw','sees','seeing'],'Will dan keyin asl fe’l.','Will see.'),
q('“astronaut” kim?','kosmonavt',['o‘qituvchi','shifokor','rassom'],'Koinotga uchadigan odam.','Astronaut — kosmonavt.'),
q('She ___ travel to Mars tomorrow. (inkor)','won’t',['will','did','was'],'Will not qisqartmasi.','Won’t travel.'),
q('What is a star?','yulduz',['sayyora','qush','daryo'],'Quyosh ham yulduz.','Star — yulduz.'),
q('Will they visit a museum? — Yes, ___.','they will',['they did','they are','they were'],'Will savoliga will.','Yes, they will.'),
q('The moon is Earth’s ___.','satellite',['star','sun','planet'],'Oy Yerning tabiiy yo‘ldoshi.','Satellite — yo‘ldosh.'),
q('We will ___ a rocket model.','build',['built','builds','building'],'Will + asosiy fe’l.','Will build.'),
q('“space” bu yerda nima?','koinot',['sinf','uy','dengiz'],'Sayyoralar va yulduzlar olami.','Space — koinot.'),
q('Will he ___ a book about space?','read',['reads','reading','readed'],'Will + fe’l.','Will read.'),
q('“future” tarjimasi?','kelajak',['kecha','hozir','o‘tmish'],'Hali kelmagan vaqt.','Future — kelajak.')]),
topic('u1','uzbek','Til va muloqot','Nutq vaziyatiga mos so‘z tanlash','Til orqali fikr, his va ma’lumotni ifodalaymiz. Og‘zaki nutq tovush orqali, yozma nutq harflar orqali yetkaziladi. Suhbatda tinglash va odobli so‘zlash muhim.','Rasmiy murojaat: “Assalomu alaykum, ustoz. Savolim bor.” Do‘st bilan: “Salom, yordam bera olasanmi?”',[
q('Qaysi nutq yozma?','Xat yozish',['Suhbatlashish','Qo‘shiq aytish','Ovoz chiqarib gapirish'],'Matn harflar orqali ifodalanadi.','Xat yozma nutq shakli.'),
q('Ustozga eng mos murojaat?','Assalomu alaykum, ustoz!',['Hey, sen!','Qani, tez!','Hoy!'],'Hurmatni ifodalovchi so‘z.','Ustozga odobli murojaat qilamiz.'),
q('Muloqotda tinglash nima uchun muhim?','Fikrni tushunish uchun',['Gapni bo‘lish uchun','Har doim yutish uchun','Jim yurish uchun'],'Suhbat ikki tomonlama.','Tinglash tushunishga yordam beradi.'),
q('Qaysi gap iltimos bildiradi?','Iltimos, kitobni uzating.',['Kitob stol ustida.','Bugun seshanba.','Bu kitob qalin.'],'Iltimos so‘ziga e’tibor ber.','Bu buyruq emas, odobli iltimos.'),
q('Og‘zaki nutq vositasi?','Tovush',['Harflar','Chizma','Raqamlar'],'Gapirganimizda nima eshitiladi?','Tovush.'),
q('Qaysi so‘z minnatdorlik bildiradi?','Rahmat',['Salom','Xayr','Balki'],'Yordam olganda aytiladi.','Rahmat — minnatdorlik.'),
q('Rasmiy yozishmada qaysi ibora mos?','Hurmatli ustoz!',['Hey do‘st!','Nima gap?','Ha, bo‘pti.'],'Rasmiy ohang.','Hurmatli ustoz!'),
q('Savolga javob olish uchun nima qilish kerak?','Aniq savol berish',['Gapni yashirish','Tinglamaslik','Baqirish'],'Savol tushunarli bo‘lsin.','Aniqlik muloqotni yaxshilaydi.'),
q('“Kechirasiz” qanday vazifada?','Uzr so‘rash',['Buyruq','Tabrik','Hisoblash'],'Xato qilganimizda ishlatiladi.','Uzr so‘rash.'),
q('Odobli suhbatda qaysi ish to‘g‘ri?','Navbat bilan fikr bildirish',['Boshqani bo‘lish','Masxara qilish','Tinglamaslik'],'Boshqalarga hurmat.','Navbat bilan gaplashish.'),
q('Qaysi biri axborot beradi?','Ertaga dars soat 8 da.',['Voy!','Salom!','Xayr!'],'Aniq ma’lumotni top.','Dars vaqti axborotdir.'),
q('Telefon orqali gaplashish qanday nutq?','Og‘zaki',['Yozma','Chizma','Raqamli jadval'],'Tovush orqali.','Og‘zaki nutq.')]),
topic('u2','uzbek','Asos va qo‘shimcha','So‘z tarkibini ajratish','So‘zning asosiy ma’nosini bildiruvchi qism asos deyiladi. Qo‘shimcha asosga qo‘shilib, yangi so‘z yasashi yoki shaklini o‘zgartirishi mumkin.','Gulzor: gul — asos, -zor — so‘z yasovchi qo‘shimcha. Gullar: gul — asos, -lar — ko‘plik qo‘shimchasi.',[
q('“Kitoblar” so‘zining asosi?','kitob',['lar','kit','oblar'],'Ko‘plik qo‘shimchasini olib tashla.','Kitob + lar.'),
q('“Bog‘bon” so‘zida qo‘shimcha?','-bon',['bog‘','-on','-g‘bon'],'Asos — bog‘.','Bog‘ + bon.'),
q('“Gullar”dagi -lar nimani bildiradi?','Ko‘plik',['Zamon','Savol','Inkor'],'Bitta emas, ko‘p.','-lar ko‘plik.'),
q('“Ishchi” so‘zining asosi?','ish',['chi','ishch','i'],'Kasb bildiruvchi -chi ni ajrat.','Ish + chi.'),
q('Qaysi so‘z “gul” asosidan yasalgan?','gulzor',['daraxt','bog‘bon','kitob'],'Gulga yangi qo‘shimcha qo‘shilgan.','Gul + zor.'),
q('“Uyimiz” so‘zida asos?','uy',['imiz','uyim','yimiz'],'Egalik qo‘shimchasini ajrat.','Uy + imiz.'),
q('“Suvsiz” so‘zida qo‘shimcha?','-siz',['suv','-v','-z'],'Biror narsaning yo‘qligini bildiradi.','Suv + siz.'),
q('“Qalamlar” necha asosga ega?','Bitta',['Ikkita','Uchta','Yo‘q'],'Qalam — mustaqil ma’noli qism.','Bitta asos: qalam.'),
q('“Mevali” so‘zining asosi?','meva',['li','mev','vali'],'-li belgini bildiradi.','Meva + li.'),
q('“Maktabga” so‘zidagi -ga?','Yo‘nalish kelishigi',['Ko‘plik','Kasb','Inkor'],'Qayerga? savoliga javob.','-ga yo‘nalish.'),
q('“O‘quvchi”dagi -chi nima qiladi?','Shaxs bildiruvchi so‘z yasaydi',['Ko‘plik bildiradi','Inkor bildiradi','So‘roq bildiradi'],'Kim?','-chi shaxsni bildirishi mumkin.'),
q('“Daraxtning” asosi?','daraxt',['ning','dara','xtning'],'Qaratqich qo‘shimchasini ajrat.','Daraxt + ning.')]),
topic('u3','uzbek','Tinish belgilari','Gap maqsadiga mos tinish belgisini qo‘yish','Darak gap oxiriga nuqta, so‘roq gap oxiriga so‘roq belgisi qo‘yiladi. Kuchli his-hayajon ifodalangan gapda undov belgisi ishlatilishi mumkin. Uyushiq bo‘laklar orasida vergul qo‘yiladi.','Bugun havo ochiq. Sen darsga tayyormisan? Qanday ajoyib!',[
q('“Sen qayerga ketayapsan” oxirida nima?','?',['.','!',';'],'Bu savol.','So‘roq belgisi.'),
q('“Bugun kitob o‘qidim” oxirida nima?','.',['?',';',','],'Oddiy xabar.','Nuqta.'),
q('“Voy, qanday go‘zal manzara” oxirida nima?','!',['.','?',','],'His-hayajon.','Undov belgisi.'),
q('To‘g‘ri yozilgan qatorni top.','Olma, nok, uzum.',['Olma nok uzum.','Olma? nok. uzum','Olma nok, uzum?'],'Sanashda vergul.','Uyushiq so‘zlar vergul bilan ajratiladi.'),
q('“Kim keladi” gapining turi?','So‘roq',['Darak','Buyruq','Xabar'],'Kim? — savol so‘zi.','So‘roq gap.'),
q('“Dars boshlandi.” qaysi tur?','Darak',['So‘roq','Undov','Savol'],'Xabar berilmoqda.','Darak gap.'),
q('Qaysi gapda so‘roq belgisi to‘g‘ri?','Bugun dars bormi?',['Bugun dars bor? deb aytdi.','Quyosh chiqdi?','Rahmat?'],'Savol ma’nosi bor.','Bugun dars bormi?'),
q('“Aziza, kitobni olib kel.” vergul nima uchun?','Murojaatni ajratadi',['So‘z yasaydi','Gapni tugatadi','Ko‘plik bildiradi'],'Kimga murojaat qilindi?','Undalma vergul bilan ajratiladi.'),
q('Qaysi gap undov bilan mos?','Barakalla!',['Bugun maktabga bordim!','Kim keldi!','Soat necha!'],'Kuchli ijobiy his.','Barakalla!'),
q('“Suv, non va meva oldik.” vergul qayerda?','Suvdan keyin',['Va dan keyin','Mevadan keyin','Oldikdan keyin'],'Sanashning dastlabki qismi.','Suvdan keyin vergul.'),
q('“Qani, boshlaymiz!” gapida belgi?','Undov',['So‘roq','Nuqta','Ikki nuqta'],'Oxiriga qarang.','Undov belgisi.'),
q('Qaysi qator to‘g‘ri?','Assalomu alaykum, ustoz!',['Assalomu alaykum ustoz?','Assalomu alaykum. ustoz','Assalomu alaykum ustoz,'],'Murojaatdan oldin vergul.','Undalma “ustoz” ajratiladi.')]),
topic('u4','uzbek','So‘z turkumlari','Ot, sifat, fe’lni farqlash','Ot narsa, shaxs yoki joy nomini bildiradi. Sifat belgi bildiradi. Fe’l harakat yoki holatni bildiradi. So‘zga savol berish uning vazifasini aniqlashga yordam beradi.','Yashil barg o‘sdi: yashil — sifat, barg — ot, o‘sdi — fe’l.',[
q('Qaysi so‘z ot?','daraxt',['yashil','o‘qidi','tez'],'Narsa nomi.','Daraxt — ot.'),
q('Qaysi so‘z sifat?','shirin',['olma','yugurdi','maktab'],'Qanday? savoliga javob.','Shirin — sifat.'),
q('Qaysi so‘z fe’l?','yozdi',['qalam','oq','stol'],'Nima qildi?','Yozdi — fe’l.'),
q('“Katta uy” birikmasida sifat?','katta',['uy','birikma','yo‘q'],'Uyning belgisini top.','Katta — sifat.'),
q('“Bola o‘qiyapti” gapida fe’l?','o‘qiyapti',['bola','gap','yo‘q'],'Harakatni bildiradi.','O‘qiyapti — fe’l.'),
q('“Qizil gul” birikmasida ot?','gul',['qizil','rang','yo‘q'],'Narsa nomi.','Gul — ot.'),
q('“Quvnoq” qanday so‘z turkumi?','sifat',['ot','fe’l','son'],'Belgi bildiradi.','Quvnoq — sifat.'),
q('“Uchta kitob” birikmasida son?','uchta',['kitob','birikma','yo‘q'],'Miqdor.','Uchta — son.'),
q('“Kelmoq” qanday turkum?','fe’l',['sifat','ot','son'],'Harakat.','Kelmoq — fe’l.'),
q('“Chiroyli bog‘” birikmasida belgi?','chiroyli',['bog‘','ikkalasi','yo‘q'],'Qanday bog‘?','Chiroyli — sifat.'),
q('“Do‘st” qanday turkum?','ot',['sifat','son','fe’l'],'Shaxs nomi.','Do‘st — ot.'),
q('“U yugurdi.” harakat bildiruvchi so‘z?','yugurdi',['u','so‘z','gap'],'Nima qildi?','Yugurdi — fe’l.')]),
topic('u5','uzbek','Matnni tushunish','Asosiy fikrni aniqlash','Matnning asosiy fikri — muallif yetkazmoqchi bo‘lgan eng muhim g‘oya. Avval mazmunini tushun, keyin tafsilotlardan umumiy xulosa chiqar.','“Mahallada bolalar daraxt ekdi. Ular suv quydi. Yozda daraxtlar soyasi salqinlik berdi.” Asosiy fikr: daraxt ekish atrof-muhitga foyda keltiradi.',[
q('“Diyor har kuni 10 daqiqa kitob o‘qidi. Bir oyda yangi so‘zlarni o‘rgandi.” Asosiy fikr?','Muntazam o‘qish bilimni oshiradi.',['Diyor faqat rasm chizadi.','Kitob og‘ir edi.','Bir oy qisqa.'],'O‘qish natijasiga qarang.','Muntazam mashq foyda berdi.'),
q('“Lola suvni behuda oqizmaslik uchun jo‘mrakni yopdi.” Xulosa?','Suvni tejash kerak.',['Suvni to‘kish kerak.','Lola uyda emas.','Jo‘mrak buzilgan.'],'Harakat sababiga e’tibor ber.','Suvni asrash.'),
q('“Sardor masalani uch xil usulda yechdi va tekshirdi.” Qanday fazilat?','Izlanish va tekshirish',['Shoshqaloqlik','Dangasalik','Beparvolik'],'U bir usul bilan cheklanmagan.','Izlanish va tekshirish.'),
q('Matn sarlavhasi nima uchun kerak?','Asosiy mavzuni anglatish uchun',['Harflarni ko‘paytirish uchun','Gapni yashirish uchun','Raqamlarni sanash uchun'],'O‘quvchi nimani o‘qishini biladi.','Sarlavha mavzuni anglatadi.'),
q('“Aziza qiyin so‘zni lug‘atdan topdi.” U nima qildi?','Ma’lumot izlab topdi.',['So‘zni unutdi.','Kitobni tashladi.','Matnni yozmadi.'],'Lug‘at nima uchun kerak?','Notanish so‘zni izohlash uchun.'),
q('“Bahorda daraxtlar gulladi, qushlar qaytdi.” Matn mavzusi?','Bahor',['Qish','Koinot','Shahar'],'Fasl alomatlari.','Bahor.'),
q('“Olim tajribani qayta o‘tkazdi, natijani solishtirdi.” Nega?','Natijani tekshirish uchun',['Daftarni to‘ldirish uchun','Uyga ketish uchun','Vaqtni o‘tkazish uchun'],'Qayta sinash sababini top.','Natijani tekshirish.'),
q('Matnning asosiy fikrini tanlashda nima foydali?','Eng muhim fikrni qisqa aytish',['Biror so‘zni tasodifiy tanlash','Eng uzun gapni olish','Faqat oxirgi harfni ko‘rish'],'Mazmunning mohiyatini top.','Asosiy g‘oya qisqa ifodalanadi.'),
q('“Malika do‘stiga masalani tushuntirdi. Do‘sti keyin o‘zi yechdi.” Xulosa?','Tushuntirish mustaqil o‘rganishga yordam beradi.',['Javobni doim aytib berish kerak.','Mashq kerak emas.','Masalalar yechilmaydi.'],'Do‘sti oxirida o‘zi yechdi.','Yo‘naltirish mustaqillikka yordam beradi.'),
q('“Qish keldi. Havo sovudi. Qor yog‘di.” Eng mos sarlavha?','Qish manzarasi',['Kitoblar','Yozgi ta’til','Sayohat'],'Gaplarni umumlashtir.','Qish manzarasi.'),
q('“Akmal xatosini topdi va keyingi safar boshqa usulni sinadi.” Xulosa?','Xatodan o‘rganish mumkin.',['Xato qilish mumkin emas.','Mashqni to‘xtatish kerak.','Hamma usul bir xil.'],'Keyingi harakatga qarang.','Xato — o‘rganish uchun imkoniyat.'),
q('Tafsilot nima?','Asosiy fikrni aniqlashtiruvchi ma’lumot',['Faqat sarlavha','Faqat tinish belgisi','Har doim xulosa'],'Asosiy fikrni dalillovchi kichik ma’lumot.','Tafsilot fikrni boyitadi.')])
];
// Difficulty labels for the original English and Uzbek skills: recognition -> application -> inference.
const legacyLevels={
 e1:[1,2,3,1,3,1,1,2,2,1,3,2],e2:[2,3,2,1,2,3,2,3,1,2,3,2],
 e3:[2,3,3,2,3,2,1,2,3,1,2,2],e4:[2,1,3,1,2,1,3,2,3,1,2,1],
 e5:[2,1,2,1,3,1,3,2,2,1,2,1],
 u1:[1,2,3,2,1,1,3,3,1,3,2,1],u2:[1,1,1,1,2,2,2,1,2,3,3,2],
 u3:[1,1,1,3,1,2,3,3,3,2,2,3],u4:[1,1,1,2,2,2,1,2,1,2,1,3],
 u5:[3,2,3,1,2,1,3,2,3,2,3,1]
};
for(const t of topics){if(legacyLevels[t.id])t.questions=t.questions.map((q,i)=>({...q,level:legacyLevels[t.id][i]||2}));}
topics.push(...EXTRA_TOPICS);
const CURRENT_GRADE=6;for(const t of topics)t.grade=CURRENT_GRADE;for(const f of subjects)f.grade=CURRENT_GRADE;
const goals=[{id:'school',name:'Maktabdagi bilimimni mustahkamlash',icon:'🎒'},{id:'exam',name:'Nazorat ishiga tayyorlanish',icon:'🎯'},{id:'explore',name:'Yangi narsalarni kashf etish',icon:'🔭'}];
const interests=[{id:'science',name:'Kosmos va kashfiyotlar'},{id:'sport',name:'Sport va harakat'},{id:'art',name:'San’at va ijod'},{id:'nature',name:'Tabiat va hayvonlar'},{id:'general',name:'Hammasi qiziq'}];
const quotes=[
'Bugungi kichik qadaming ertangi yangi bilimingga yo‘l ochadi.',
'Xato — qayerdan boshlashni ko‘rsatadigan belgi.',
'Biror narsani tushunish uchun unga vaqt ber.',
'Har bir mustaqil yechgan savoling seni kuchaytiradi.',
'Qiyin savolni kichik qadamlarga ajrat.',
'Bugun kechagidan bir oz ko‘proq bilishing — yutuq.',
'Javobni izlash ham o‘rganishning bir qismi.',
'Bilimni mashq bilan mustahkamla.',
'O‘zingga savol berishing yangi fikrlarni ochadi.',
'Chuqur nafas ol, bir qadamdan boshlash kifoya.',
'Qayta urinish yangi usulni sinash uchun imkon.',
'Bitta tushungan qoida ko‘plab masalalarni yengillashtiradi.',
'Avval tushun, keyin tezlik haqida o‘yla.',
'O‘rganish yo‘lida dam olish ham kerak.',
'Esdan chiqqan bilimni qayta eslash uni mustahkamlaydi.',
'Savol berish bilim sari dadil qadamdir.',
'Yechimingni tushuntira olsang, uni yanada yaxshi anglaysan.',
'Harakatlaring natijangni asta-sekin o‘zgartiradi.',
'Qiziqish — yangi bilimlarni kashf qilishga undaydi.',
'Bugun bitta yangi g‘oyani kashf et.',
'Bilim bir kunda emas, qadamma-qadam o‘sadi.',
'Xatongni tekshir: u senga nimani o‘rgatyapti?',
'Qiyinlikka duch kelsang, boshqa usul mavjud bo‘lishi mumkin.',
'Mashq qilish o‘zingga bergan yordamdir.',
'Yaxshi o‘rganish uchun shoshilmasang ham bo‘ladi.',
'O‘zingning oldingi natijangga nazar tashla.',
'Yangi so‘zni gapda ishlat: bilim jonlanadi.',
'Masalani chizib ko‘rish yangi yo‘lni ochishi mumkin.',
'Bugungi mehnatingni qadrlashni unutma.',
'Kichik maqsadni bajarish katta maqsadga yaqinlashtiradi.',
'Qoidani yodlashdan oldin uning sababini izla.',
'Bilmaganingni tan olish o‘rganishning boshlanishidir.',
'To‘g‘ri javobdan tashqari to‘g‘ri fikrlash ham muhim.',
'Bir xil xatoni sezsang, yangi strategiyani sinab ko‘r.',
'Har kuni ozgina mashq ham foydali.',
'Muammoning yechimi bir necha yo‘l bilan topilishi mumkin.',
'O‘zingni tekshirish — bilimga g‘amxo‘rlik.',
'Qiziqqan mavzuingni bilim bilan bog‘la.',
'Bugungi savoling ertangi kashfiyoting bo‘lishi mumkin.',
'To‘g‘ri topolmasang ham, fikrlashda davom et.',
'O‘rganganingni o‘zingga sodda qilib aytib ber.',
'Yangi bilimni eski bilim bilan bog‘lashga urin.',
'Muvaffaqiyatning bir qismi — nimani bilmasligingni bilish.',
'Har bir fan dunyoni boshqacha ko‘rishga yordam beradi.',
'O‘z fikringni bir misol bilan tekshir.',
'Qayta ko‘rib chiqish bilimni yanada mustahkam qiladi.',
'Bitta ishonchli usuldan boshlab, yana boshqasini o‘rgan.',
'Savolga javob izlayotganda sabablarni ham kuzat.',
'O‘qishga ajratgan vaqtingni mazmunli qil.',
'Bilim yo‘lida o‘z sur’ating bor.',
'Nazorat ishiga tayyorlanishda har kuni ozgina eslash foydali.',
'Nazoratga tayyorlanayotganda xatolar daftaringdan boshlagin.',
'Bugun bir qoida, ertaga undan mustaqil foydalanish.',
'Fikrni tushuntira olish bahodan ham muhim ko‘nikma.',
'Maktabdagi qiyin mavzuni kichik mashqlarga bo‘lib o‘rgan.',
'Bugun darsda o‘rganganingdan yangi misol yasab ko‘r.',
'Kashfiyotlar ko‘pincha oddiy savoldan boshlanadi.',
'Qiziq narsani ko‘rsang, “nega?” deb so‘rab ko‘r.',
'Yangi til — yangi dunyoga ochiladigan yo‘l.',
'Bilimni kundalik hayotda sinab ko‘r.'
];
const goalQuoteIndices={school:[52,53,54,55],exam:[50,51,14,36],explore:[56,57,58,59,18,38]};


const STEPS=[1,3,7,30],CAP=3600000,PREV_KEY='bilim-orollari-math-stage2-v1',KEY='bilim-orollari-stage3-v1';
function today(now=Date.now()){return new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Samarkand',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(now));}
function addDays(day,n){const d=new Date(day+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10);}
function initial(day=today()){return {version:1,consent:false,goal:'school',interest:'general',lastQuote:-1,quoteDay:null,stars:0,topic:{},grades:{},errors:{},day,spent:0,started:null,dailyCorrect:0,dailyReward:false,sessions:[],reflection:{},limit:60,shopSpent:0,owned:[],objectSerial:0,bricks:{},dragon:{},career:'none',badgeEarned:{}};}
function hydrate(raw,day=today()){
  if(!raw||raw.version!==1)return initial(day);
  const migratedBricks=raw.bricks||Object.fromEntries(subjects.map(f=>[f.id,topics.filter(t=>t.subject===f.id).reduce((n,t)=>n+(raw.topic?.[t.id]?.correct||0),0)]));return {...initial(day),...raw,bricks:migratedBricks,limit:Math.max(1,Math.min(60,Number(raw.limit)||60)),spent:Math.max(0,Number(raw.spent)||0)};
}
function rotateDay(s,day=today(),now=Date.now()){
 if(s.day!==day){const priorBoundary=Date.parse(day+'T00:00:00+05:00');const cutoff=Math.min(now,priorBoundary);const previous=Math.min(s.limit*60000,s.spent+(s.started?Math.max(0,cutoff-s.started):0));s.sessions=[...s.sessions.filter(x=>x.day!==s.day),{day:s.day,ms:previous,correct:s.dailyCorrect}].slice(-30);const current=s.started?Math.max(0,now-priorBoundary):0;s.day=day;s.spent=Math.min(s.limit*60000,current);s.started=null;s.dailyCorrect=0;s.dailyReward=false;}
 return s;
}
function remaining(s,now=Date.now()){return Math.max(0,s.limit*60000-s.spent-(s.started?Math.max(0,now-s.started):0));}
function stop(s,now=Date.now()){if(s.started){s.spent=Math.min(s.limit*60000,s.spent+Math.max(0,now-s.started));s.started=null;}return s;}
function start(s,now=Date.now()){if(s.consent&&remaining(s,now)>0&&!s.started)s.started=now;return s;}
function topicState(s,id){return s.topic[id]||{mastered:false,best:0,attempts:0,correct:0,count:0,reviewIndex:0,due:null};}
function unlocked(s,t){const list=topics.filter(x=>x.subject===t.subject);const i=list.findIndex(x=>x.id===t.id);return i===0||list.slice(0,i).every(x=>topicState(s,x.id).mastered);}
function masteryPass(independent,total){return total===5&&independent>=4;}
function recordRun(s,t,{independent,total,mode},day=today()){
 const p={...topicState(s,t.id)};p.attempts++;p.count+=total;p.correct+=independent;p.best=Math.max(p.best,Math.round(independent/total*100));
 if(mode==='review'){
  if(masteryPass(independent,total)){p.reviewIndex++;p.due=p.reviewIndex<STEPS.length?addDays(p.masteredDay,STEPS[p.reviewIndex]):null;if(p.due&&p.due<=day)p.due=addDays(day,1);s.stars+=3;}
  else{p.due=addDays(day,1);}
 }else if(masteryPass(independent,total)&&!p.mastered){p.mastered=true;p.masteredDay=day;p.reviewIndex=0;p.due=addDays(day,STEPS[0]);s.stars+=10;}
 s.topic[t.id]=p;
 return p;
}
function recordCorrect(s){s.dailyCorrect++;if(s.dailyCorrect>=5&&!s.dailyReward){s.dailyReward=true;s.stars+=5;}}
function dueTopics(s,day=today()){return topics.filter(t=>{const p=topicState(s,t.id);return p.mastered&&p.due&&p.due<=day;}).sort((a,b)=>topicState(s,a.id).due.localeCompare(topicState(s,b.id).due));}
function recommend(s){const due=dueTopics(s);if(due.length)return {topic:due[0],mode:'review'};const available=topics.filter(t=>unlocked(s,t)&&!topicState(s,t.id).mastered);if(!available.length)return null;available.sort((a,b)=>{const pa=topicState(s,a.id),pb=topicState(s,b.id);const score=(t,p)=>(Number(s.grades[t.subject])||3)*10+(p.attempts?p.best/10:5);return score(a,pa)-score(b,pb)});return {topic:available[0],mode:'learn'};}
function chooseQuote(s,rng=Math.random){const list=goalQuoteIndices[s.goal]||[];const pool=(rng()<.55?list:quotes.map((_,i)=>i)).filter(i=>i!==s.lastQuote);const choice=pool.length?pool[Math.floor(rng()*pool.length)]:((s.lastQuote+1)%quotes.length);s.lastQuote=choice;return quotes[choice];}
function shuffle(list,rng=Math.random){const a=[...list];for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function questionSet(t,mode,rng=Math.random){const a=shuffle(t.questions,rng);return mode==='review'?a.slice(0,5):a.slice(0,6);}
function subjectProgress(s,id){const list=topics.filter(t=>t.subject===id);return Math.round(list.filter(t=>topicState(s,t.id).mastered).length/list.length*100);}
function formatTime(ms){const seconds=Math.max(0,Math.ceil(ms/1000));return String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0');}



const $=id=>document.getElementById(id), app=$('app'), overlay=$('overlay'), modal=$('modal');
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let persistence=true;
function read(){try{return hydrate(JSON.parse(localStorage.getItem(KEY)??localStorage.getItem(PREV_KEY)))}catch{persistence=false;return initial()}}
let s=read(),page='home',subjectId='math',run=null,quote='',lastFocus=null,toastTimer;
rotateDay(s);
const NAV=[['home','⌂','Bosh sahifa'],['islands','🏝','Orollar'],['reviews','↻','Takrorlash'],['awards','🏅','Yutuqlar'],['world','🏰','Olamim'],['parent','▣','Ota-ona']];
function persist(){try{localStorage.setItem(KEY,JSON.stringify(s))}catch{persistence=false;stop(s)}}
function syncTimer(){const day=today();if(day!==s.day){rotateDay(s,day);persist();}const left=remaining(s);$('timer-stat').textContent='◷ '+formatTime(left);$('timer-stat').classList.toggle('time-warning',left<=300000);$('star-stat').textContent='⭐ '+s.stars;if(left===0&&s.started){stop(s);persist();run=null;if(page!=='parent'){page='home';render();showModal('<div class="center"><div class="big-emoji">🌙</div><h2>Bugungi mashg‘ulot yakunlandi</h2><p>60 daqiqadan oshmaymiz. Dam ol, ertaga yana davom etamiz.</p><button class="primary" data-action="close">Tushunarli</button></div>');}}}
function showToast(msg){const t=$('toast');t.textContent=msg;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),2600);}
function showModal(html){lastFocus=document.activeElement;modal.innerHTML=html;overlay.hidden=false;modal.focus();document.body.style.overflow='hidden'}
function closeModal(){overlay.hidden=true;document.body.style.overflow='';if(lastFocus?.isConnected)lastFocus.focus()}
function navUI(){for(const id of ['side-nav','bottom-nav'])$(id).innerHTML=NAV.map(([key,icon,label])=>'<button class="nav-btn '+(page===key||key==='islands'&&page==='topic'?'active':'')+'" data-action="nav" data-value="'+key+'" '+(page===key?'aria-current="page"':'')+'><i>'+icon+'</i>'+label+'</button>').join('');$('page-name').textContent=page==='topic'?'Orol xaritasi':page==='lesson'?'Mashg‘ulot':NAV.find(x=>x[0]===page)?.[2]||'Bilim Orollari'}
const btn=(label,action,value='',klass='primary',disabled=false)=>'<button class="'+klass+'" data-action="'+action+'" data-value="'+esc(value)+'" '+(disabled?'disabled':'')+'>'+esc(label)+'</button>';
const bar=(n,color='')=>'<div class="progress" role="progressbar" aria-valuenow="'+n+'" aria-valuemin="0" aria-valuemax="100"><span style="width:'+n+'%;'+(color?'--bar:'+color:'')+'"></span></div>';
const header=(t,d)=>'<h1 class="page-title">'+esc(t)+'</h1><p class="page-desc">'+esc(d)+'</p>';
const canLearn=()=>s.consent&&persistence&&remaining(s)>0;
function welcome(){if(!persistence){showModal('<h2>Saqlash o‘chirilgan</h2><p>Vaqt va natijalar ishonchli saqlanishi uchun brauzerning mahalliy saqlash funksiyasi kerak. Uni yoqing va sahifani qayta oching.</p>');return;}
 quote=chooseQuote(s);persist();
 if(!s.consent){showModal('<div class="center"><div class="big-emoji">🦉</div><h2>Bilim Orollariga xush kelibsiz!</h2></div><div class="quote-screen center"><blockquote>“'+esc(quote)+'”</blockquote></div><p><b>Ochiq sinov namoyishi:</b> bu hozircha faqat katta yoshli loyiha egasi uchun sinov. Haqiqiy bola ma’lumotlarini kiritmang. Tashqi AI, Telegram va eMaktab ulanmagan. 60 daqiqalik chegara faqat ushbu brauzerda ishlaydi; server nazorati hali yo‘q.</p><label class="check-label"><input id="demo-consent" type="checkbox">Men voyaga yetganman va sinov rejimini tushundim.</label><div class="row-actions">'+btn('Sinovni boshlash','consent')+'</div>');}
 else{showModal('<div class="center quote-screen"><div class="big-emoji">🌱</div><div class="small-label">BILIMJONDAN BUGUNGI ILHOM</div><blockquote>“'+esc(quote)+'”</blockquote>'+btn(remaining(s)>0?'Mashg‘ulotni boshlash':'Natijalarni ko‘rish','enter')+'</div>');}}
function render(){navUI();if(page==='home')home();else if(page==='islands')islands();else if(page==='topic')topicPage();else if(page==='reviews')reviewPage();else if(page==='awards')awards();else if(page==='world')worldUI();else if(page==='parent')parent();else if(page==='lesson')lesson();syncTimer();}
function subjectCards(limit=subjects.length){return '<div class="grid">'+subjects.slice(0,limit).map(f=>{const p=subjectProgress(s,f.id);return '<article class="card subject-card"><div class="subject-scene" style="--scene:'+f.scene+'"><span>'+f.icon+'</span></div><div class="subject-body"><h3>'+f.name+' oroli</h3><p>'+f.desc+'</p><div class="between small"><span>'+topics.filter(t=>t.subject===f.id&&topicState(s,t.id).mastered).length+'/'+topics.filter(t=>t.subject===f.id).length+' daraja</span><b>'+p+'%</b></div>'+bar(p,f.color)+btn('Orolga kirish','subject',f.id,'secondary')+'</div></article>'}).join('')+'</div>'}
function home(){const rec=recommend(s),due=dueTopics(s),spent=Math.floor((s.limit*60000-remaining(s))/60000),done=Math.min(5,s.dailyCorrect);
 app.innerHTML='<section class="hero"><div class="hero-copy"><div class="small-label">6-SINF • SHAXSIY SAYOHAT</div><h1>Salom, yosh<br>bilimdon!</h1><p>'+(quote?esc(quote):'Bugun yangi bilimlarni kashf etamiz.')+'</p>'+btn(remaining(s)<=0?'Bugun dam olamiz':rec?(rec.mode==='review'?'Takrorlashni boshlash':'Sayohatni davom ettir'):'Orollarni ko‘rish',rec?'recommend':'nav',rec?'':'islands','pill-btn',remaining(s)<=0)+'</div><div class="hero-art" aria-hidden="true"><div class="cloud c1"></div><div class="cloud c2"></div><div class="island"></div><div class="hero-owl">🦉</div><div class="float-book">📖</div><div class="float-star">⭐</div></div></section>'+
 '<div class="section-head"><div><h2>Bilim orollari</h2><p>Har bir mavzu — yangi sarguzasht.</p></div>'+btn('Barchasi · '+subjects.length,'nav','islands','link-btn')+'</div>'+subjectCards(3)+
 '<div class="card row-actions">'+btn('🏰 Qal’a va do‘kon','nav','world','secondary')+'</div><div class="section-head"><h2>Bugungi reja</h2></div><div class="split"><article class="card"><div class="quest"><div class="quest-icon">🎯</div><div><h3>Kunlik topshiriq</h3><p>5 ta savolga mustaqil to‘g‘ri javob ber.</p></div></div><div class="between small"><span>'+done+' / 5</span><b>'+(s.dailyReward?'✓ Mukofot olindi':'+5 ⭐')+'</b></div>'+bar(done*20,'#e4a23d')+'<div class="row-actions">'+btn(rec?'Mashq qilish':'Orollar','recommend','','secondary',!rec||remaining(s)<=0)+'</div></article><article class="card"><div class="quest"><div class="quest-icon" style="background:#e5f1e8">⏳</div><div><h3>Kunlik vaqt</h3><p>'+spent+' / '+s.limit+' daqiqa</p></div></div>'+bar(Math.min(100,spent/s.limit*100))+'<p>'+due.length+' ta mavzu takrorlashga tayyor.</p><div class="row-actions">'+btn(s.started?'Tanaffus qilish':'Davom etish',s.started?'pause':'resume','','ghost',remaining(s)<=0)+'</div></article></div>'+
 '<div class="section-head"><h2>Bilimjon tavsiyasi</h2></div><article class="card quest"><div class="quest-icon" style="background:#e9f3d9">🦉</div><div><h3>'+(rec?esc(rec.topic.title):'Ajoyib natija!')+'</h3><p>'+(rec?esc(rec.mode==='review'?'Avval mustahkamlash vaqti kelgan mavzuni takrorlaymiz.':'Navbatdagi mos mavzuni o‘rganamiz. Tavsiya baho va mashqlarga asoslanadi.'):'Barcha sinov darajalari egallandi. Takrorlashni vaqtida bajaring.')+'</p></div></article>';
}
function islands(){app.innerHTML=header('Bilim orollari','O‘zingga mos fanni tanla. Keyingi mavzu avvalgisi egallanganda ochiladi.')+subjectCards()+(subjects.some(x=>x.id==='music')?'':'<div class="card muted">🔒 Musiqa: darslik nashri hali tasdiqlanmagan; mavzu va savollar kiritilmagan.</div>')}
function topicPage(){const f=subjects.find(x=>x.id===subjectId),list=topics.filter(t=>t.subject===subjectId);
 app.innerHTML=btn('Barcha orollar','nav','islands','link-btn')+header(f.icon+' '+f.name+' oroli',f.source+' • Original mashqlar, original sinov mavzulari')+'<div class="level-list">'+list.map((t,i)=>{const p=topicState(s,t.id),open=unlocked(s,t);return '<article class="card level '+(!open?'gated':'')+'"><div class="level-icon">'+(p.mastered?'✓':open?i+1:'🔒')+'</div><div class="level-info"><h3>'+esc(t.title)+'</h3><p>'+esc(t.goal)+' · '+(p.mastered?'Egallangan':open?(p.attempts?'Eng yaxshi: '+p.best+'%':'Tayyor'):'Oldingi mavzu kerak')+'</p></div>'+btn(p.mastered?'Qayta mashq':open?'Boshlash':'Yopiq','learn',t.id,open?'primary':'ghost',!open||remaining(s)<=0)+'</article>'}).join('')+'</div>'}
function beginMixed(){if(!canLearn())return;const mastered=topics.filter(t=>t.subject==='math'&&topicState(s,t.id).mastered);if(mastered.length<2)return;start(s);persist();const questions=mastered.flatMap(t=>t.questions.map(q=>({...q,sourceId:t.id})));run={topic:{id:'math-mixed',subject:'math',title:'Aralash matematika mashqi',questions},mode:'mixed',stage:'quiz',questions:Array(5),index:0,independent:0,selected:null,hint:false,checked:false,choices:[],confidence:null,plan:null,difficulty:2,used:[]};prepareQuestion();page='lesson';render();}
function reviewPage(){const due=dueTopics(s),planned=topics.filter(t=>topicState(s,t.id).due);app.innerHTML=header('Takrorlash bog‘i','Bilimni 1, 3, 7 va 30 kundan keyin eslab, uzoq muddat mustahkamlaymiz.')+'<div class="card"><h2>Aralash mashq</h2><p>Kamida ikki matematik mavzuni egalla, keyin ularni aralashtirib mashq qil.</p>'+btn('Aralash mashqni boshlash','mixed','','secondary',topics.filter(t=>t.subject==='math'&&topicState(s,t.id).mastered).length<2||remaining(s)<=0)+'</div><div class="card"><h2>Bugun tayyor: '+due.length+'</h2>'+(due.length?due.map(t=>'<div class="review-row"><div><strong>'+esc(t.title)+'</strong><div class="small">'+esc(subjects.find(f=>f.id===t.subject).name)+'</div></div>'+btn('Takrorlash','review',t.id,'primary',remaining(s)<=0)+'</div>').join(''):'<p>Hozir takrorlashga tayyor mavzu yo‘q. Avval biror darajani egalla.</p>')+'</div><div class="section-head"><h2>Takrorlash taqvimi</h2></div><div class="card">'+(planned.length?planned.map(t=>{const p=topicState(s,t.id);return '<div class="review-row"><div><strong>'+esc(t.title)+'</strong><div class="small">'+STEPS[p.reviewIndex]+'-kun bosqichi</div></div><span class="day-pill">'+esc(p.due)+'</span></div>'}).join(''):'<p>Egallagan mavzularing bu yerda ko‘rinadi.</p>')+'</div><div class="section-head"><h2>Xatolar daftari</h2></div><div class="card">'+(Object.keys(s.errors).length?Object.entries(s.errors).sort((a,b)=>b[1]-a[1]).map(([id,n])=>{const t=topics.find(x=>x.id===id);return t?'<div class="review-row"><div><strong>'+esc(t.title)+'</strong><div class="small">'+n+' ta o‘rganish signali</div></div>'+btn('Mashq','learn',id,'secondary',!unlocked(s,t)||remaining(s)<=0)+'</div>':''}).join(''):'<p>Hali mashq xatolari yo‘q. Xato qilsang, bu yerda qaysi mavzuni takrorlash kerakligi ko‘rinadi.</p>')+'</div>'}
function awards(){const mastered=topics.filter(t=>topicState(s,t.id).mastered).length;const marks=[['🌱','Birinchi qadam',mastered>=1,'Bitta mavzuni egalla'],['📐','Matematika sayyohi',subjectProgress(s,'math')===100,'Matematika orolini tugat'],['🌍','English Explorer',subjectProgress(s,'english')===100||[1,2,3,4,5].every(i=>topicState(s,'e'+i).mastered),'Ingliz tili orolini tugat'],['📚','So‘zlar ustasi',subjectProgress(s,'uzbek')===100||[1,2,3,4,5].every(i=>topicState(s,'u'+i).mastered),'Ona tili orolini tugat'],['🧠','Mustahkam xotira',Object.values(s.topic).some(p=>p.reviewIndex>=1),'Birinchi takrorlashni yakunla'],['🏝️','Orollar kashfiyotchisi',mastered===topics.length||topics.filter(t=>t.id.startsWith('math-v2-')||/^[eu][1-5]$/.test(t.id)).every(t=>topicState(s,t.id).mastered),'Barcha orollarda bilim egalla']];for(const m of marks){if(m[2])s.badgeEarned[m[1]]=true;m[2]=!!s.badgeEarned[m[1]];}persist();app.innerHTML=header('Mening yutuqlarim','Yulduzlar va nishonlar harakat va egallangan bilim uchun beriladi.')+'<div class="page-grid"><div class="card center"><div class="big-emoji">⭐</div><div class="metric">'+s.stars+'</div><p>Bilim yulduzlari</p></div><div class="card center"><div class="big-emoji">🏅</div><div class="metric">'+marks.filter(m=>m[2]).length+' / '+marks.length+'</div><p>Nishonlar</p></div></div><div class="section-head"><h2>Nishonlar javoni</h2></div><div class="badge-grid">'+marks.map(([icon,name,earned,desc])=>'<article class="card badge-card '+(!earned?'locked':'')+'"><span>'+icon+'</span><h3>'+name+'</h3><p>'+desc+'</p><b class="small">'+(earned?'Qo‘lga kiritildi':'Hali ochilmagan')+'</b></article>').join('')+'</div>'}
function parent(){const learned=topics.filter(t=>topicState(s,t.id).mastered).length,stats=Object.values(s.topic).reduce((a,p)=>({correct:a.correct+p.correct,count:a.count+p.count}),{correct:0,count:0});app.innerHTML=header('Ota-ona kabineti','Sinov qurilmasidagi natijalar. Masofadan kuzatish hali ulanmagan.')+
 '<div class="disclaimer">Haqiqiy bola ma’lumotlarini kiritmang. Hozir bu qurilmaga tegishli demo ma’lumotlar; tasdiqlangan ota-ona akkaunti, server va Telegram hali mavjud emas.</div><div class="section-head"><h2>O‘rganish statistikasi</h2></div><div class="page-grid"><article class="card"><p>Bugungi vaqt</p><div class="metric">'+Math.floor((s.limit*60000-remaining(s))/60000)+' daq</div><p>'+s.limit+' daqiqalik kunlik chegara</p></article><article class="card"><p>Egallangan mavzular</p><div class="metric">'+learned+' / '+topics.length+'</div><p>Mustaqil sinovdan o‘tgan</p></article><article class="card"><p>Mustaqil to‘g‘ri javoblar</p><div class="metric">'+(stats.count?Math.round(stats.correct/stats.count*100)+'%':'—')+'</div><p>'+stats.count+' ta yakuniy savol</p></article><article class="card"><p>Takrorlashga tayyor</p><div class="metric">'+dueTopics(s).length+'</div><p>Rejali eslash uchun</p></article></div>'+
 '<div class="section-head"><h2>Fanlar kesimida</h2></div><div class="card score-list">'+subjects.map(f=>'<div><div class="between"><strong>'+f.icon+' '+f.name+'</strong><b>'+subjectProgress(s,f.id)+'%</b></div>'+bar(subjectProgress(s,f.id),f.color)+'</div>').join('')+'</div>'+
 '<div class="section-head"><h2>So‘nggi 7 kun</h2></div><div class="card">'+[...s.sessions.slice(-6),{day:s.day,ms:s.limit*60000-remaining(s),correct:s.dailyCorrect}].map(d=>'<div class="review-row"><span>'+esc(d.day)+'</span><strong>'+Math.floor(d.ms/60000)+' daq · '+d.correct+' javob</strong></div>').join('')+'</div>'+
 '<div class="section-head"><h2>O‘quv maqsadi va baholar</h2></div><div class="card"><p>Baholar faqat tavsiya uchun. Ular bilimni aniq o‘lchamaydi. Shaxsiy ma’lumot yoki eMaktab parolini kiritmang.</p><form id="parent-form"><div class="form-field"><label for="goal">Maqsad</label><select id="goal" name="goal">'+goals.map(g=>'<option value="'+g.id+'" '+(s.goal===g.id?'selected':'')+'>'+g.icon+' '+g.name+'</option>').join('')+'</select></div><div class="form-field"><label for="interest">Qiziqish</label><select id="interest" name="interest">'+interests.map(g=>'<option value="'+g.id+'" '+(s.interest===g.id?'selected':'')+'>'+esc(g.name)+'</option>').join('')+'</select></div>'+subjects.map(f=>'<div class="grade-row form-field"><label for="grade-'+f.id+'">'+f.name+'</label><select id="grade-'+f.id+'" name="grade-'+f.id+'"><option value="">—</option>'+[1,2,3,4,5].map(g=>'<option '+(String(s.grades[f.id])===String(g)?'selected':'')+'>'+g+'</option>').join('')+'</select></div>').join('')+'<div class="form-field"><label for="limit">Kunlik limit (daq, faqat kamaytirish)</label><input type="number" id="limit" name="limit" min="1" max="'+s.limit+'" value="'+s.limit+'"></div><button class="primary" type="submit">Saqlash</button></form></div><div class="section-head"><h2>Maxfiylik va ulanishlar</h2></div><div class="card"><p>eMaktab: qo‘lda baholar. Telegram: ulanmagan. AI: mahalliy, oldindan yozilgan yo‘naltirish. Brauzerdan tashqariga ma’lumot yuborilmaydi.</p><div class="row-actions">'+btn('Natijalarni eksport qilish','export','','secondary')+btn('Sinov ma’lumotlarini o‘chirish','erase','','ghost danger')+'</div></div>';
 $('parent-form').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.currentTarget);s.goal=String(f.get('goal'));s.interest=String(f.get('interest'));for(const x of subjects){const v=f.get('grade-'+x.id);if(v)s.grades[x.id]=Number(v);else delete s.grades[x.id];}stop(s);s.limit=Math.min(s.limit,Math.max(1,Number(f.get('limit'))||s.limit));persist();render();showToast('Sozlamalar saqlandi.');});
}
function begin(t,mode){if(!canLearn()){if(!s.consent)welcome();else showToast('Bugungi vaqt tugadi yoki saqlash mavjud emas.');return}if(!unlocked(s,t)||(mode==='review'&&!dueTopics(s).some(x=>x.id===t.id)))return;start(s);persist();run={topic:t,mode,stage:mode==='review'?'quiz':'diagnostic',questions:questionSet(t,mode),index:0,independent:0,selected:null,hint:false,checked:false,choices:[],confidence:null,plan:null,difficulty:2,used:[]};if(mode==='review'||run.stage==='diagnostic')prepareQuestion();page='lesson';render();app.focus();}
function prepareQuestion(){
 if(run.topic.questions.length){
 let context=run.mode==='learn'?careerPractice(run.topic,s,run.difficulty):null;let pool=run.topic.questions.filter(q=>(q.level||2)===run.difficulty&&!run.used.includes(q.prompt));if(context&&!run.used.includes(context.prompt)&&Math.random()<0.45)pool=[context];
 if(!pool.length)pool=run.topic.questions.filter(q=>!run.used.includes(q.prompt));
 if(pool.length){let item=pool[Math.floor(Math.random()*pool.length)];run.questions[run.index]=item;run.used.push(item.prompt);}
 }
 run.selected=null;run.hint=false;run.checked=false;run.confidence=null;run.choices=shuffle(run.questions[run.index].choices);}
const contextTips={science:'Mavzuni kashfiyot kabi ko‘r: taxmin qil va javobni tekshir.',sport:'Mashqni sportdagi texnika kabi kichik qadamlarga ajrat.',art:'Fikringni rasm yoki belgilar bilan tasvirlab ko‘r.',nature:'Misolni tabiatdagi hodisa bilan bog‘lab ko‘r.',general:'Avval nimani bilishingni esla, so‘ng yangi qadamni tanla.'};
function questionVisual(v){
 if(!v)return '';
 const shell=z=>'<div style="max-width:220px;margin:12px auto"><svg viewBox="0 0 220 130" width="100%" role="img" aria-label="Savolga tegishli geometrik tasvir">'+z+'</svg></div>';
 const col='#2d8a76',accent='#e6a339',stroke='stroke="#165f54" stroke-width="3"';
 if(v.type==='pie'){
 const angle=2*Math.PI*v.fraction-Math.PI/2,x=110+49*Math.cos(angle),y=65+49*Math.sin(angle);
 return shell('<circle cx="110" cy="65" r="49" fill="#e3eee8" '+stroke+'/><path d="M110 65 L110 16 A49 49 0 '+(v.fraction>.5?1:0)+' 1 '+x+' '+y+' Z" fill="'+accent+'" '+stroke+'/>');
 }
 if(v.type==='semicircle')return shell('<path d="M35 92 A75 75 0 0 1 185 92 Z" fill="#dceee4" '+stroke+'/><line x1="110" y1="92" x2="110" y2="17" stroke-dasharray="5 5" '+stroke+'/><text x="115" y="63" fill="#165f54">r</text>');
 if(v.type==='quadrant')return shell('<path d="M65 105 L65 25 A80 80 0 0 1 145 105 Z" fill="#dceee4" '+stroke+'/><text x="89" y="119" fill="#165f54">r</text>');
 if(v.type==='angles')return shell('<g '+stroke+'><line x1="20" y1="100" x2="200" y2="30"/><line x1="20" y1="30" x2="200" y2="100"/></g><text x="145" y="65" fill="'+col+'">'+v.label+'</text><text x="40" y="65" fill="'+col+'">?</text>');
 if(v.type==='cylinder')return shell('<rect x="30" y="45" width="160" height="40" fill="#dceee4" '+stroke+'/><circle cx="110" cy="23" r="20" fill="'+accent+'" '+stroke+'/><circle cx="110" cy="108" r="20" fill="'+accent+'" '+stroke+'/>');
 if(v.type==='cone')return shell('<path d="M110 100 L35 45 A92 92 0 0 1 185 45 Z" fill="#dceee4" '+stroke+'/><circle cx="182" cy="100" r="22" fill="'+accent+'" '+stroke+'/>');
 if(v.type==='cubeNet')return shell([[80,10],[40,50],[80,50],[120,50],[160,50],[80,90]].map(([x,y])=>'<rect x="'+x+'" y="'+y+'" width="40" height="40" fill="#dceee4" '+stroke+'/>').join(''));
 return '';
}

function lesson(){if(!run){page='home';render();return}const t=run.topic;let html=btn('Mashg‘ulotdan chiqish','leave','','link-btn')+'<section class="card lesson"><div class="between small"><span>'+esc(subjects.find(f=>f.id===t.subject).name)+' · '+(run.mode==='bridge'?'Ko‘prik mini-o‘yini':run.mode==='dragon'?'Ajdar sinovi':run.mode==='mixed'?'Aralash mashq':run.mode==='review'?'Takrorlash':'Daraja')+'</span><b>'+esc(t.title)+'</b></div>';
 if(run.stage==='plan'){
 html+='<div class="small-label" style="margin-top:19px">REJALASHTIRISH</div><h2>Bugun nimaga erishamiz?</h2><div class="example">'+esc(t.goal)+'</div><p>'+esc(contextTips[s.interest])+'</p><p>'+esc(careerContext(t,s))+'</p><p>Bu mavzu haqida oldindan nimalarni bilasan?</p><div class="choices">'+['Hali o‘rganmaganman','Biroz eslayman','Misol yecha olaman'].map((v,i)=>btn(v,'plan',String(i),'choice')).join('')+'</div>';
 }else if(run.stage==='explain'){
 html+='<div class="small-label" style="margin-top:19px">TUSHUNISH</div><h2>'+esc(t.title)+'</h2><div class="lesson-text">'+esc(t.lesson)+'</div><div class="example"><strong>Misol</strong><p style="white-space:pre-line">'+esc(t.example)+'</p><p>'+esc(careerContext(t,s))+'</p></div><p class="callout">🦉 Bilimjon: Endi tushuntirishga qaramay, o‘zing eslab javob berib ko‘r.</p>'+btn('Eslab javob beraman','retrieval');
 }else if(run.stage==='reflect'){
 html+='<div class="small-label" style="margin-top:19px">O‘ZINGNI BAHOLA</div><h2>Qanday fikrlading?</h2><p>Qanday yechding? Qayerda qiynalding? Keyingi safar nimani boshqacha qilasan?</p><div class="choices">'+['Qoidani esladim','Rasm yoki misolga tayandim','Boshqa usulni sinadim','Menga yana mashq kerak'].map((v,i)=>btn(v,'reflect',String(i),'choice')).join('')+'</div>';
 }else if(run.stage==='result'){
 const pass=masteryPass(run.independent,5),p=topicState(s,t.id);html+='<div class="center"><div class="big-emoji">'+(pass?'🏆':'🌱')+'</div><h2>'+(pass?'Ajoyib, mustaqil bajarding!':'Yana bir qadam qoldi!')+'</h2><div class="metric">'+run.independent+' / 5</div><p>Mustaqil to‘g‘ri javoblar. Egallash mezoni: 4 / 5.</p>'+bar(run.independent*20)+'<div class="notice '+(pass?'success':'')+'">'+(pass?(run.mode==='bridge'?'Ko‘prik mashqi tugadi. G‘ishtlaring saqlandi.':run.mode==='dragon'?'Ajdar sinovi yakunlandi! Haftalik nishon va yulduzlar saqlandi.':run.mode==='mixed'?'Aralash mashq tugadi.':run.mode==='review'?'Takrorlash bajarildi.':'Mavzu egallandi! Keyingi daraja ochildi.'):'Boshqa usulda tushuntirishni ko‘rib, yangi savollar bilan yana urin. Yulduzlaring kamaymaydi.')+(p.due?' Keyingi takrorlash: '+esc(p.due):'')+'</div><div class="row-actions" style="justify-content:center">'+btn(pass?'Orolga qaytish':'Yangi mashq','result-action')+btn('Bosh sahifa','nav','home','secondary')+'</div></div>';
 }else{
 const question=run.questions[run.index],isRecall=run.stage==='retrieval',isDiagnostic=run.stage==='diagnostic',num=isRecall?1:run.mode!=='learn'?run.index+1:run.index;
 html+='<div class="between" style="margin-top:14px"><span class="small-label">'+(isDiagnostic?'DIAGNOSTIKA · '+run.difficulty+'/3':isRecall?'ESLAB JAVOB BERISH':'MUSTAQIL SINOV · '+run.difficulty+'/3')+'</span><b>'+(isDiagnostic?'Boshlang‘ich savol':isRecall?'1 savol':num+' / 5')+'</b></div>'+bar(isRecall||isDiagnostic?0:Math.max(0,((num-1)/5)*100))+'<div class="question">'+esc(question.prompt)+'</div>'+questionVisual(question.visual)+(run.mode==='bridge'?bridgeVisual(run.independent):'');
 html+='<div class="choices">'+run.choices.map((a,i)=>'<button class="choice '+(run.selected===a?'selected ':'')+(run.checked&&a===question.answer?'correct ':run.checked&&run.selected===a?'wrong ':'')+'" data-action="choice" data-value="'+i+'" '+(run.checked?'disabled':'')+'>'+esc(a)+'</button>').join('')+'</div>';
 if(!run.checked){if(run.hint)html+='<div class="notice">🦉 Bilimjon maslahati (oflayn): '+esc(question.hint)+'</div><div class="small">Maslahatli javob mashq uchun foydali, lekin mustaqil egallash hisobiga kirmaydi.</div>';
 html+='<div class="row-actions">'+btn('Javobni tekshir','check','','primary',run.selected===null)+btn('Maslahat ol','hint','','ghost',run.hint)+'</div>';
 }else{const right=run.selected===question.answer;html+='<div class="notice '+(right?'success':'')+'"><strong>'+(right?'To‘g‘ri!':'Yaxshi urinish. Birga tahlil qilamiz.')+'</strong><br>'+esc(question.why)+'</div><p class="small">Javobingga qanchalik ishongan eding?</p><div class="row-actions">'+['Ishonchim kam','O‘rtacha','Ishonchim yuqori'].map((label,i)=>btn(label,'confidence',String(i),run.confidence===i?'secondary':'ghost')).join('')+'</div><div class="row-actions">'+btn(isDiagnostic?'Tushuntirishni ko‘rish':isRecall?'Mustaqil sinovni boshlash':num===5?'Yakunlash':'Keyingi savol','next','','primary')+'</div>'}
 }
 app.innerHTML=html+'</section>';
}
function go(p){if(page==='lesson'&&run&&run.stage!=='result'){showModal('<h2>Mashg‘ulotni tark etamizmi?</h2><p>Bu yakunlanmagan sinov hisoblanmaydi. Avvalgi natijalaring saqlanadi.</p><div class="row-actions">'+btn('Chiqish','confirm-nav',p)+btn('Davom etish','close','','ghost')+'</div>');return;}run=null;page=p;if(p==='parent'){stop(s);persist();}render();app.focus();}
function chooseRecommendation(){const r=recommend(s);if(r)begin(r.topic,r.mode);else go('islands')}
function act(action,value){if(['choice','hint','check','next','reflect','plan','retrieval','confidence','learn','review','recommend'].includes(action)&&!canLearn()){page='home';run=null;render();showToast('Mashg‘ulot uchun vaqt yoki rozilik mavjud emas.');return}
 if(['choice','hint','check','next','reflect','plan','retrieval','confidence','learn','review','recommend','mixed','dragon','bridge','buy-object','place-cell','unplace'].includes(action)&&canLearn()&&!s.started){start(s);persist()}
 switch(action){
 case'nav':go(value);break;
 case'confirm-nav':closeModal();run=null;go(value);break;
 case'close':closeModal();break;
 case'consent':if(!$('demo-consent')?.checked){showToast('Iltimos, sinov shartini tasdiqlang.');return}s.consent=true;persist();closeModal();start(s);persist();render();break;
 case'enter':closeModal();if(remaining(s)>0){start(s);persist()}render();break;
 case'subject':subjectId=value;page='topic';render();app.focus();break;
 case'recommend':chooseRecommendation();break;
 case'learn':{const t=topics.find(x=>x.id===value);if(t)begin(t,'learn');break}
 case'world-tab':if(['shop','castle','career'].includes(value)){worldTab=value;page='world';render()}break;
 case'world-island':if(subjects.some(x=>x.id===value)){worldIsland=value;render()}break;
 case'buy-object':if(!canLearn())break;if(buyObject(s,value)){persist();render();showToast('Buyum saqlandi!')}else showToast('Yulduz yetarli emas.');break;
 case'select-object':if(s.owned.some(o=>o.id===value)){selectedObject=value;render()}break;
 case'place-cell':if(!canLearn())break;if(selectedObject&&placeObject(s,selectedObject,worldIsland,Number(value))){persist();render();showToast('Joylashtirildi!')}else showToast('Buyumni tanlang va bo‘sh katakni bosing.');break;
 case'unplace':if(!canLearn())break;if(unplaceObject(s,selectedObject)){persist();render()}break;
 case'career-select':if(!s.consent||!persistence)break;if(chooseCareer(s,value)){persist();render()}break;
 case'bridge':beginBridge();break;
 case'dragon':beginDragon();break;
 case'mixed':beginMixed();break;
 case'review':{const t=topics.find(x=>x.id===value);if(t)begin(t,'review');break}
 case'plan':if(!run||run.stage!=='plan')break;run.plan=Number(value);run.stage='explain';lesson();break;
 case'retrieval':if(!run||run.stage!=='explain')break;run.stage='retrieval';run.index=0;prepareQuestion();lesson();break;
 case'choice':if(!run||run.checked)break;run.selected=run.choices[Number(value)];lesson();break;
 case'hint':if(run&&!run.checked){run.hint=true;lesson()}break;
 case'check':if(!run||run.checked||run.selected===null)break;run.checked=true;{const correct=run.selected===run.questions[run.index].answer;if(run.stage==='quiz'&&correct){giveBrick(s,run.questions[run.index].sourceSubject||run.topic.subject);if(!run.hint){run.independent++;recordCorrect(s)}}else if(!correct){const errorId=run.questions[run.index].sourceId||run.topic.id;s.errors[errorId]=(s.errors[errorId]||0)+1}run.difficulty=Math.max(1,Math.min(3,run.difficulty+(correct&&!run.hint?1:-1)));persist();syncTimer();lesson()}break;
 case'confidence':if(run?.checked){run.confidence=Number(value);lesson()}break;
 case'next':if(!run?.checked)break;if(run.stage==='diagnostic'){run.stage=run.difficulty===1?'explain':'plan';lesson()}else if(run.stage==='retrieval'){run.stage='quiz';run.index=1;prepareQuestion();lesson()}else if(run.index===run.questions.length-1){run.stage='reflect';lesson()}else{run.index++;prepareQuestion();lesson()}break;
 case'reflect':if(!run||run.stage!=='reflect')break;s.reflection[run.topic.id]=Number(value);if(run.mode==='dragon')completeDragon(s,run.independent);else if(!['mixed','bridge'].includes(run.mode))recordRun(s,run.topic,{independent:run.independent,total:5,mode:run.mode});persist();run.stage='result';render();break;
 case'result-action':if(!run)break;{const old=run;run=null;if(old.mode==='bridge'){page='world';worldTab='shop';render()}else if(old.mode==='dragon'){page='world';worldTab='castle';render()}else if(old.mode==='mixed'){page='reviews';render()}else if(masteryPass(old.independent,5)){subjectId=old.topic.subject;page='topic';render()}else if(old.mode==='review'){page='reviews';render()}else begin(old.topic,'learn')}break;
 case'leave':go('islands');break;
 case'pause':stop(s);persist();render();showModal('<div class="center"><div class="big-emoji">🌿</div><h2>Tanaffus vaqti</h2><p>Ko‘zlaringni dam oldir, suv ich, bir oz harakat qil. Tayyor bo‘lsang, davom etamiz.</p>'+btn('Davom etish','enter')+' '+btn('Hozir emas','close','','ghost')+'</div>');break;
 case'resume':if(!s.consent){welcome();break}start(s);persist();render();break;
 case'export':{const data={demo:true,day:s.day,goal:s.goal,grades:s.grades,stars:s.stars,topic:s.topic,errors:s.errors,ms:s.limit*60000-remaining(s),sessions:s.sessions};const a=document.createElement('a');const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));a.href=url;a.download='bilim-orollari-demo-hisobot.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);showToast('Demo hisobot tayyor.');break}
 case'erase':showModal('<h2>Natijalarni o‘chirish</h2><p>Demo natijalari va sozlamalari ushbu qurilmadan o‘chiriladi. Bugungi vaqt sarfi yangi mashg‘ulot boshlash orqali tiklanmaydi.</p><div class="row-actions">'+btn('O‘chirish','erase-confirm','','ghost danger')+btn('Bekor qilish','close','','secondary')+'</div>');break;
 case'erase-confirm':{stop(s);const spent=s.spent,day=s.day,limit=s.limit;s=initial(day);s.spent=spent;s.limit=limit;persist();run=null;page='home';closeModal();render();welcome();break}
 }
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-action]');if(b&&!b.disabled)act(b.dataset.action,b.dataset.value||'')});
document.addEventListener('keydown',e=>{if(e.key==='Tab'&&!overlay.hidden){const els=[...modal.querySelectorAll('button:not([disabled]),input,select,a')];if(!els.length){e.preventDefault();return}if(e.shiftKey&&(document.activeElement===els[0]||document.activeElement===modal)){e.preventDefault();els.at(-1).focus()}else if(!e.shiftKey&&document.activeElement===els.at(-1)){e.preventDefault();els[0].focus()}}});
window.addEventListener('storage',e=>{if(e.key===KEY&&e.newValue){const fresh=hydrate(JSON.parse(e.newValue));s=fresh;rotateDay(s);run=null;if(page==='lesson')page='home';render();showToast('Boshqa oynadagi ma’lumotlar yangilandi.')}});setInterval(syncTimer,1000);

if(s.started){stop(s);persist()}render();welcome();


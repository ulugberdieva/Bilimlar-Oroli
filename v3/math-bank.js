// Original tasks; mapped to 2024 AHA! Matematika, I–II chapter headings (not textbook copies).
function buildMathTopics() {
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const rational=(a,b)=>{let g=gcd(a,b);return b/g===1?String(a/g):a/g+'/'+b/g};
const bank=(title,goal,lesson,example,make,id)=>{
 const questions=[];
 for(let i=1;i<=36;i++){let level=1+(i-1)%3;const question=make(i,level);questions.push({...question,level});}
 return topic('math-v2-'+id,'math',title,goal,lesson,example,questions);
};
const n=(p,a,h,w)=>num(p,a,[a+1,a+2,a-1],h,w||String(a));
const opt=(p,a,d,h,w)=>q(p,a,d,h,w);
const base=[
bank('Algebra','Ifodalar, soddalashtirish va tenglamalar','Bir xil harfli hadlarning koeffitsiyentlarini qo‘shish mumkin. Ifodaning qiymatini topishda harf o‘rniga son qo‘y. Tenglamaning ikki tomonida bir xil amal bajarilsa, tenglik saqlanadi.','3x+2x=5x. 2x+6=18 bo‘lsa, x=6.',(i,l)=>{
 let a=2+i%7,b=3+i%5,x=i+3,k=a*x+b;
 if(l===1)return n('x='+x+'. '+a+'x+'+b+' nechaga teng?',k,'Avval ko‘paytir, keyin qo‘sh.',a+'×'+x+'+'+b+'='+k);
 if(l===2)return opt(a+'x + '+b+'x ni soddalashtir.',(a+b)+'x',[(a+b+1)+'x',(a*b)+'x',(a+b)+'x²'].filter((v,j,arr)=>v!==(a+b)+'x'&&arr.indexOf(v)===j).concat('x').slice(0,3),'Bir xil harfli hadlarning koeffitsiyentlarini qo‘sh.',a+'+'+b+'='+(a+b));
 return n(a+'x+'+b+'='+k+'. x ni top.',x,'Avval ikkala tomondan '+b+' ni ayir, keyin '+a+' ga bo‘l.', '('+k+'−'+b+')÷'+a+'='+x);
},1),
bank('Oddiy kasrlar','Kasrlarni bo‘lish va masalalar','Kasrga bo‘lishda bo‘luvchi kasrni teskarisiga aylantirib ko‘paytiramiz. Butun songa bo‘lish uchun uni maxraji 1 bo‘lgan kasr deb yozish mumkin.','2/3 ÷ 4 = 2/3 × 1/4 = 1/6.',(i,l)=>{
 let a=i%5+1,b=a+3,c=i%4+2,d=c+5;
 let p=l===1?a+'/'+b+' ÷ '+c:l===2?c+' ÷ '+a+'/'+b:a+'/'+b+' ÷ '+c+'/'+d;
 let A=l===1?a:l===2?c*b:a*d,B=l===1?b*c:l===2?a:b*c;
 let r=rational(A,B),bad=[rational(A+1,B),rational(A,B+1),rational(A+2,B),rational(A+3,B)].filter((x,j,arr)=>x!==r&&arr.indexOf(x)===j);
 return opt(p+' = ?',r,bad.slice(0,3),'Bo‘luvchini teskari kasrga aylantir va ko‘paytir.',A+'/'+B+' = '+r);
},2),
bank('Nisbat','Nisbat, ulush va uch miqdor','Nisbat turli miqdorlarni bir xil birlikda taqqoslaydi. Ulushlar yig‘indisini topib, har bir ulush qiymatini hisoblash mumkin.','3:2 nisbatdagi 25 ta nihol: 5 ulush, bir ulush 5, demak 15 va 10.',(i,l)=>{
 let a=i%5+2,b=i%7+3,c=i%4+1,k=i+2;
 if(l===1)return n(a+':'+b+' nisbatda '+(a+b)*k+' ta gul bor. Birinchi guruh nechta?',a*k,'Jami ulushlar sonini top, so‘ng bitta ulushni hisobla.',a+'×'+k+'='+a*k);
 if(l===2)return n(a+':'+b+':'+c+' nisbatdagi '+(a+b+c)*k+' ta urug‘ning uchinchi guruhi nechta?',c*k,'Uchta ulushni qo‘sh.',c+'×'+k+'='+c*k);
 return opt((a*k)+':'+(b*k)+' nisbatni qisqartir.',(a/gcd(a,b))+':'+(b/gcd(a,b)),[a+':'+(b+1),(a+1)+':'+b,(a+2)+':'+(b+3)],'Ikkala sonni umumiy bo‘luvchiga bo‘l.','Eng katta umumiy bo‘luvchi: '+gcd(a*k,b*k));
},3),
bank('Foiz','Butunni topish, o‘sish va kamayish','p foiz — yuzdan p ulush. Qism ma’lum bo‘lsa, butun = qism × 100 ÷ foiz. O‘sishda qismni qo‘sh, kamayishda ayir.','20% = 16 bo‘lsa, butun 80. 80 ning 20% kamayishi 64.',(i,l)=>{
 let p=[10,20,25,50][i%4],base=(i+4)*20,part=base*p/100;
 if(l===1)return n(base+' ning '+p+'% i qancha?',part,'Sonni foizga ko‘paytir, 100 ga bo‘l.',base+'×'+p+'÷100='+part);
 if(l===2)return n('Sonning '+p+'% i '+part+'. Sonning o‘zi qancha?',base,'Qismni 100 ga ko‘paytirib, foizga bo‘l.',part+'×100÷'+p+'='+base);
 let inc=i%2===0;return n(base+' ball '+p+'% ga '+(inc?'oshdi':'kamaydi')+'. Natija?',inc?base+part:base-part,'Avval foiz miqdorini top.',base+(inc?'+':'−')+part+'='+(inc?base+part:base-part));
},4),
bank('Burchaklar','Shakllarda noma’lum burchaklar','To‘g‘ri chiziqdagi qo‘shni burchaklar 180°, uchburchak ichki burchaklari 180°, to‘rtburchak ichki burchaklari 360° bo‘ladi.','Uchburchakda 50° va 60° bo‘lsa, uchinchi burchak 70°.',(i,l)=>{
 let a=20+i,b=50+i,c=60+i;
 if(l===1)return n('To‘g‘ri chiziqdagi bir burchak '+a+'°. Ikkinchisi necha gradus?',180-a,'Ikki qo‘shni burchak yig‘indisi 180°.', '180−'+a+'='+(180-a));
 if(l===2)return n('Uchburchakda '+a+'° va '+b+'°. Uchinchi burchak?',180-a-b,'Yig‘indi 180°.', '180−'+a+'−'+b+'='+(180-a-b));
 return n('To‘rtburchakda '+a+'°, '+b+'°, '+c+'°. To‘rtinchi burchak?',360-a-b-c,'Yig‘indi 360°.', '360−'+a+'−'+b+'−'+c+'='+(360-a-b-c));
},5),
bank('Aylana va doira','Radius, uzunlik va yuza','Diametr = 2r. Aylana uzunligi 2πr, doira yuzi πr². Yarim doira perimetri yarim aylana va diametr yig‘indisi.','r=4 sm bo‘lsa, diametr 8 sm; π=3,14 bilan yuza 50,24 sm².',(i,l)=>{
 let r=i+2;
 if(l===1)return n('Doiraning radiusi '+r+' sm. Diametri?',2*r,'Radiusni ikki marta ol.', '2×'+r+'='+2*r);
 if(l===2)return opt('r='+r+' sm. Aylana uzunligi (π orqali)?',2*r+'π',[r+'π',r*r+'π',(2*r+1)+'π'],'C=2πr.','2×'+r+'×π='+2*r+'π');
 return opt('r='+r+' sm. Doira yuzi (π orqali)?',r*r+'π',[2*r+'π',r+'π',(r*r+1)+'π'],'S=πr².','π×'+r+'×'+r+'='+r*r+'π');
},6),
bank('Tezlik','Masofa, vaqt, o‘rtacha tezlik','Masofa = tezlik × vaqt. Tezlik = masofa ÷ vaqt. O‘rtacha tezlik barcha masofalar yig‘indisini barcha vaqtlar yig‘indisiga bo‘lish orqali topiladi.','1 soatda 12 km va 2 soatda 18 km: 30/3 = 10 km/soat.',(i,l)=>{
 let v=8+i,t=2+i%5;
 if(l===1)return n(v+' km/soat tezlikda '+t+' soat. Masofa necha km?',v*t,'Tezlikni vaqtga ko‘paytir.',v+'×'+t+'='+v*t);
 if(l===2)return n(v*t+' km masofa '+t+' soatda. Tezlik necha km/soat?',v,'Masofani vaqtga bo‘l.',v*t+'÷'+t+'='+v);
 return n('1 soatda '+v+' km, 3 soatda '+3*(v+4)+' km. O‘rtacha tezlik?',v+3,'Jami masofani jami vaqtga bo‘l.',(v+3*(v+4))+'÷4='+(v+3));
},7),
bank('Hajm','Kub, kuboid hajmi va qirra','Kuboid hajmi uch o‘lcham ko‘paytmasi; noma’lum qirra hajmni qolgan ikki o‘lcham ko‘paytmasiga bo‘lish bilan topiladi. Kubning barcha qirralari teng.','3×4×5 = 60 sm³. Hajm 60, asos yuzi 12 bo‘lsa balandlik 5 sm.',(i,l)=>{
 let a=i+2,b=3+i%5,c=2+i%3;
 if(l===1)return n(a+'×'+b+'×'+c+' sm o‘lchamli kuboid hajmi?',a*b*c,'Uch o‘lchamni ko‘paytir.',a+'×'+b+'×'+c+'='+a*b*c);
 if(l===2)return n('Kuboid hajmi '+a*b*c+' sm³. Asosi '+a*b+' sm². Balandlik?',c,'Hajmni asos yuziga bo‘l.',a*b*c+'÷'+a*b+'='+c);
 return n('Kub hajmi '+a**3+' sm³. Qirrasi necha sm?',a,'Qaysi son uch marta o‘ziga ko‘paytirilsa hajm chiqadi?',a+'×'+a+'×'+a+'='+a**3);
},8),
bank('Doiraviy diagrammalar','Ma’lumot ulushi va markaziy burchak','Doiraviy diagrammaning to‘la aylanasi 360°. Guruh ulushi = guruh soni ÷ jami. Burchak = ulush × 360°.','20 kishidan 5 tasi rasm chizishni tanladi: 1/4, 90°.',(i,l)=>{
 let k=i+2,parts=2+i%4,tot=12*k,group=parts*k;
 if(l===1)return n('12 teng bo‘lakdan '+parts+' tasi rangli. Markaziy burchak?',30*parts,'Har bo‘lak 360÷12=30°.', '30×'+parts+'='+30*parts);
 if(l===2)return n(tot+' o‘quvchidan '+group+' tasi shaxmat tanladi. Diagrammadagi burchak?',30*parts,'Guruh sonini jami songa bo‘l, 360 ga ko‘paytir.',parts+'/12×360='+30*parts);
 return n(tot+' ta javobning doiraviy diagrammasida '+30*parts+'° sportga tegishli. Nechta javob?',group,'Burchakni 360 ga bo‘l, jami songa ko‘paytir.',30*parts+'/360×'+tot+'='+group);
},9),
bank('Fazoviy shakllar va yoyilmalar','Jismlar, qirralar, yoqlar va yoyilmalar','Prizmaning ikki bir xil ko‘pburchak asosi va yon yoqlari bor. Piramidada bitta asos va uchburchak yon yoqlar bor. Silindr yoyilmasi ikki doira va to‘g‘ri to‘rtburchakdan iborat.','Uchburchak prizma: 5 yoq, 9 qirra, 6 uch.',(i,l)=>{
 const a=3+Math.floor((i-1)/3)%8;
 if(l===1)return n(a+' burchakli prizmaning uchlari nechta?',a*2,'Har asosda '+a+' ta uch mavjud.', '2×'+a+'='+a*2);
 if(l===2)return n(a+' burchakli prizmaning qirralari nechta?',a*3,'Ikkita asos va yon qirralarni qo‘sh.', '3×'+a+'='+a*3);
 return n(a+' burchakli piramidaning yoqlari nechta?',a+1,'Asos va har qirra uchun uchburchak yon yoq.',a+'+1='+(a+1));
},10)
 ];
// Additional original word problems and visual data. Each question has explicit difficulty,
// unique ID/prompt, and an explanation with the calculation.
const extra=(id,level,p,a,d,h,w,visual=null)=>base[id-1].questions.push({...opt(p,String(a),d.map(String),h,w),level,visual});
for(let i=1;i<=12;i++){
 const a=i+3,b=i+5,k=i+2,c=i+4;
 extra(1,3,'Robot uchun '+a+' ta modul va har modulga x ta detal kerak. '+b+' zaxira detal bilan jami '+(a*k+b)+' ta detal bo‘lsa, x nechta?',k,[k+1,k+2,k-1],'Tenglama tuz: '+a+'x+'+b+'.','('+(a*k+b)+'−'+b+')÷'+a+'='+k);
 extra(2,3,'Sayohat uchun '+a+' litr suvdan har idishga 1/'+b+' litr quyiladi. Nechta to‘liq idish to‘ladi?',a*b,[a*b+1,a*b-1,a+b],'Butun miqdorni bitta idish hajmiga bo‘l.',a+'÷(1/'+b+')='+a*b);
 extra(3,3,'Qizil va yashil chiroqlar 2:3 nisbatda. '+2*k+' qizil va '+3*k+' yashil chiroqqa yana '+k+' qizil qo‘shildi. Yangi nisbat?', '1:1',['2:3','3:2','1:2'],'Yangi qizil miqdorni top, har ikkalasini qisqartir.',(3*k)+':'+(3*k)+'=1:1');
 extra(4,3,'Kutubxona fondi '+a*100+' kitobdan '+a*125+' kitobga oshdi. Necha foiz o‘sdi?', '25%',['20%','50%','125%'],'Farqni OLDINGI miqdorga bo‘l va 100 ga ko‘paytir.',(25*a)+'÷'+(100*a)+'×100=25%');
 extra(5,2,'Vertikal qarama-qarshi ikkita burchakdan biri '+(40+i*4)+'°. Ikkinchisi necha gradus?',40+i*4,[140-i*4,50+i*4,45+i*4],'Kesishuvchi to‘g‘ri chiziqlarning qarama-qarshi burchaklari teng.', 'Ikkisi ham '+(40+i*4)+'°.',{type:'angles',label:(40+i*4)+'°'});
 extra(6,3,'Radiusi '+(2*k)+' sm bo‘lgan yarim doiraning perimetri (π orqali)?',2*k+'π + '+4*k,[4*k+'π',2*k+'π',k+'π + '+2*k],'Yarim aylana uzunligiga diametrni qo‘sh.', 'πr+2r = '+2*k+'π+'+4*k,{type:'semicircle'});
 extra(6,2,'Radiusi '+(2*k)+' sm bo‘lgan chorak doiraning yuzi (π orqali)?',k*k+'π',[2*k*k+'π',4*k*k+'π',(k*k+1)+'π'],'To‘la doira yuzini 4 ga bo‘l.', 'π×'+(2*k)+'²÷4='+k*k+'π',{type:'quadrant'});
 extra(6,3,'Radiusi '+(2*k)+' sm bo‘lgan yarim doiraning yuzi (π orqali)?',2*k*k+'π',[k*k+'π',4*k*k+'π',(2*k*k+1)+'π'],'To‘la doira yuzini 2 ga bo‘l.', 'π×'+(2*k)+'²÷2='+2*k*k+'π',{type:'semicircle'});
 extra(6,3,'Radiusi '+(2*k)+' sm bo‘lgan chorak doiraning perimetri (π orqali)?',k+'π + '+4*k,[2*k+'π + '+4*k,k+'π + '+2*k,4*k+'π'],'Chorak aylana uzunligiga ikki radiusni qo‘sh.', 'πr/2+2r='+k+'π+'+4*k,{type:'quadrant'});
 extra(6,3,'Tomoni '+(2*k)+' sm kvadratga radiusi '+k+' sm yarim doira bir tomondan biriktirildi. Jami yuza?',4*k*k+' + '+k*k+'π/2',[4*k*k+' + '+k*k+'π',k*k+' + '+k*k+'π/2',4*k*k+'π/2'],'Kvadrat yuzi bilan yarim doira yuzini qo‘sh.',(2*k)+'²+π×'+k+'²/2');
 extra(7,3,'Ikki velosipedchi qarama-qarshi tomonga '+a+' va '+b+' km/soat tezlikda yo‘lga chiqdi. '+k+' soatda oralig‘i?',(a+b)*k,[(b-a)*k,(a+b)*k+1,(a+b)*k-1],'Uzoqlashish tezligi ikki tezlik yig‘indisi.', '('+a+'+'+b+')×'+k+'='+(a+b)*k);
 extra(7,3,'Bir tomonga ketayotgan ikki velosipedchi tezliklari '+a+' va '+b+' km/soat. Tezroq yuruvchi '+k+' soatda qancha masofa yutadi?',(b-a)*k,[(a+b)*k,(b-a)*k+1,(b-a)*k-1],'Bir tomonga harakatda tezliklar farqini top.', '('+b+'−'+a+')×'+k+'='+(b-a)*k);
 extra(8,2,'Qutining hajmi '+a*b*k+' sm³, balandligi '+k+' sm. Asos yuzi necha sm²?',a*b,[a*b+1,a*b-1,a*b*k],'Hajmni balandlikka bo‘l.',a*b*k+'÷'+k+'='+a*b);
 extra(9,2,'Doiraviy diagrammada '+a*4+' o‘quvchining '+a+' tasi ko‘k rangni tanladi. Ko‘k sektor burchagi?',90,[45,180,120],'Ko‘k sektor butunning choragi.', '360×1/4=90°',{type:'pie',fraction:0.25});
 extra(9,3,'Diagrammada qizil sektor '+(i*15)+'°. Jami 120 ta ovoz bo‘lsa, qizil sektor ovozlari nechta?',i*5,[i*5+1,i*5-1,i*5+5],'Burchak ulushini jami ovozlar soniga ko‘paytir.',i*15+'/360×120='+i*5,{type:'pie',fraction:i/24});
}
const shape=(p,a,d,h,w,visual)=>extra(10,2,p,a,d,h,w,visual);
shape('Silindr yoyilmasida qaysi tekis shakllar bor?','Ikki doira va bitta to‘g‘ri to‘rtburchak',['To‘rtta uchburchak','Oltita kvadrat','Bitta doira va ikkita uchburchak'],'Ikki asos va o‘raladigan yon sirtni tasavvur qil.','Ikki doira asos, to‘g‘ri to‘rtburchak yon sirt.',{type:'cylinder'});
shape('Konus yoyilmasi qaysi qismlardan tuziladi?','Doira va doira sektori',['Ikki kvadrat','To‘rtburchak va ikkita doira','Oltita kvadrat'],'Konus tagligi va o‘ralgan yon sirtini ko‘z oldingga keltir.','Bitta doira va bitta sektor.',{type:'cone'});
shape('Rasmdagi yoyilma qaysi jismga tegishli?','Kub',['Silindr','Konus','Uchburchak prizma'],'Oltita teng kvadratni buklasang nima hosil bo‘ladi?','Oltita kvadrat kubning olti yog‘idir.',{type:'cubeNet'});
extra(10,3,'Oltita kvadratdan tuzilgan kub yoyilmasida bir kvadrat tomoni 4 sm. Kub hajmi?',64,[16,24,96],'Yoyilma tomoni kub qirrasiga teng.', '4×4×4=64',{type:'cubeNet'});
// Fix misleading explanations and eliminate repeated prompts even if generators overlap.
for(const t of base){const seen=new Set();t.questions=t.questions.filter(q=>!seen.has(q.prompt)&&seen.add(q.prompt));}
return base;
}


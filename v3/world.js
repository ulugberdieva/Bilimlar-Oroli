// Local demo economy and personalization. No real money, user accounts or network.
const INVENTORY=[
 {id:'home',icon:'🏡',name:'Uy',cost:12},{id:'tree',icon:'🌳',name:'Daraxt',cost:5},
 {id:'bridge',icon:'🌉',name:'Ko‘prik',cost:10},{id:'pet',icon:'🐇',name:'Quyon',cost:8},
 {id:'outfit',icon:'🎓',name:'Bilimdon qalpog‘i',cost:7}
];
const CAREERS=[
 {id:'none',icon:'🌱',name:'Hali tanlamadim',tip:'Turli fanlarni kashf et.',path:[],math:'Matematik fikrlash har kuni qaror qabul qilishga yordam beradi.'},
 {id:'architect',icon:'🏛️',name:'Me’mor',tip:'Maydon, o‘lcham va chizmalarni o‘rgan.',path:['math','art','technology'],math:'Me’mor xonaning maydoni va shaklini chizmada hisoblaydi.'},
 {id:'engineer',icon:'⚙️',name:'Muhandis',tip:'O‘lcha, model yarat, sinab ko‘r.',path:['math','informatics','technology','science'],math:'Muhandis tezlik, nisbat va hajm yordamida model yaratadi.'},
 {id:'doctor',icon:'🩺',name:'Shifokor',tip:'Tabiat, kuzatish va tushunarli muloqot.',path:['science','math','uzbek'],math:'Shifokor ma’lumotlarni jadval va diagrammada tahlil qiladi. Bu tibbiy maslahat emas.'},
 {id:'teacher',icon:'📚',name:'O‘qituvchi',tip:'Fikrni sodda misol bilan tushuntir.',path:['uzbek','literature','math'],math:'O‘qituvchi kasrni rangli bo‘laklar orqali tushuntirishi mumkin.'},
 {id:'artist',icon:'🎨',name:'Rassom',tip:'Rang, nisbat va tasvirni kashf et.',path:['art','literature','math'],math:'Rassom rasm nisbatini saqlab, o‘lchamni kattalashtiradi.'},
 {id:'developer',icon:'💻',name:'Dasturchi',tip:'Algoritm va tekshirishni mashq qil.',path:['informatics','math','english'],math:'Dasturchi ifoda va tenglama yordamida o‘yin qoidalarini yozadi.'},
 {id:'researcher',icon:'🔬',name:'Tadqiqotchi',tip:'Savol ber, dalilni tekshir, xulosa qil.',path:['science','geography','history','math'],math:'Tadqiqotchi tajriba natijalarini foiz va diagrammalar bilan taqqoslaydi.'}
];
function weekKey(day=today()){
 const d=new Date(day+'T12:00:00Z');d.setUTCDate(d.getUTCDate()-((d.getUTCDay()+6)%7));return d.toISOString().slice(0,10);
}
function wallet(state){return Math.max(0,(state.stars||0)-(state.shopSpent||0))}
function buyObject(state,type){
 const item=INVENTORY.find(x=>x.id===type);if(!item||wallet(state)<item.cost)return false;
 state.shopSpent=(state.shopSpent||0)+item.cost;
 state.owned??=[];state.objectSerial=(state.objectSerial||0)+1;
 state.owned.push({id:'o'+state.objectSerial,type:item.id,island:null,slot:null});return true;
}
function placeObject(state,id,island,slot){
 let object=state.owned.find(x=>x.id===id);
 if(!object||!subjects.some(x=>x.id===island)||!Number.isInteger(slot)||slot<0||slot>=9)return false;
 if(state.owned.some(x=>x.id!==id&&x.island===island&&x.slot===slot))return false;
 object.island=island;object.slot=slot;return true;
}
function unplaceObject(state,id){
 const object=state.owned.find(x=>x.id===id);if(!object)return false;
 object.island=null;object.slot=null;return true;
}
function giveBrick(state,subject){
 if(!subjects.some(x=>x.id===subject))return;
 state.bricks[subject]=(state.bricks[subject]||0)+1;
}
function completeDragon(state,score,day=today()){
 const w=weekKey(day);if(score<4||state.dragon[w])return false;
 state.dragon[w]={score,day};state.stars+=15;return true;
}
function careerFor(state){return CAREERS.find(x=>x.id===state.career)||CAREERS[0]}
function chooseCareer(state,id){if(!CAREERS.some(x=>x.id===id))return false;state.career=id;return true}
function careerContext(t,state){
 const c=careerFor(state);if(c.id==='none')return '';
 const names=subjects.find(x=>x.id===t.subject)?.name||'fan';
 return c.name+' mashqi: '+(t.subject==='math'?c.math:c.tip+' '+names+' bilimlari bu kasbda ham foydali.');
}
function careerPractice(t,state,difficulty){
 // Original occupational-context tasks tied to the current maths chapter; answers stay invariant.
 const c=careerFor(state);let a=2+difficulty,b=3+difficulty,x=a*b;
 const domain={architect:'me’mor chizmada',engineer:'muhandis modelda',doctor:'shifokor tahlil jadvalida',teacher:'o‘qituvchi darsda',artist:'rassom eskizda',developer:'dasturchi o‘yin modelida',researcher:'tadqiqotchi kuzatuvda'}[c.id];
 if(!domain||!t.id.startsWith('math-v2-'))return null;
 const n=Number(t.id.split('-').at(-1));
 if(n===1)return {...num(c.name+': '+domain+' '+a+'×x='+x+' ifodasini tekshirmoqda. x?',b,[a+b,b+1,b+2],'Ikkala tomonni '+a+' ga bo‘l.',x+'÷'+a+'='+b),level:difficulty};
 if(n===3)return {...num(c.name+': '+domain+' '+a+':'+b+' nisbatda '+(a+b)*4+' birlikni ajratdi. Birinchi qism?',a*4,[a*4+1,a*4+2,b*4],'Yig‘indi ulushlar sonidan bitta ulushni hisobla.',a+'×4='+a*4),level:difficulty};
 if(n===4)return {...num(c.name+': '+domain+' '+a*100+' birlikning 25 foizini topmoqda.',a*25,[a*25+1,a*25+2,a*50],'Sonni to‘rtga bo‘l.',a*100+'÷4='+a*25),level:difficulty};
 if(n===8)return {...num(c.name+': '+domain+' '+a+'×'+b+'×2 sm hajmli to‘g‘ri burchakli qutini hisoblamoqda. Hajmi (sm³)?',x*2,[x,x+2,x*2+1],'Uch o‘lchamni ko‘paytir.',a+'×'+b+'×2='+x*2),level:difficulty};
 if(n===9)return {...num(c.name+': '+domain+' '+a*4+' natijaning '+a+' tasini diagrammada ko‘rsatmoqda. Burchak?',90,[45,180,120],'Ulushni 360° ga ko‘paytir.','1/4×360=90°'),level:difficulty,visual:{type:'pie',fraction:.25}};
 return null;
}
let worldTab='shop',worldIsland='math',selectedObject=null;
function worldUI(){
 const tabs=[['shop','🛍️ Do‘kon'],['castle','🏰 Qal’a'],['career','🧭 Kasb']];
 const top=header('Mening olamim','Bilim bilan orolingni bezat. Sovg‘alar qat’iy narxda, faqat o‘yin yulduzlari evaziga.')+'<div class="row-actions world-tabs">'+tabs.map(([k,label])=>btn(label,'world-tab',k,k===worldTab?'primary':'secondary')).join('')+'</div>';
 if(worldTab==='castle'){
  const week=weekKey(),won=!!s.dragon[week],count=Object.keys(s.dragon).length,eligible=topics.some(t=>topicState(s,t.id).mastered);
  app.innerHTML=top+'<div class="world-hero castle-hero"><div class="big-emoji">🏰</div><h2>Bilim qal’asi</h2><p>Sinovdagi to‘g‘ri javob = bir g‘isht (maslahat bilan ham). Har bir fan o‘z minorasiga ega. Yutuqlar kamaymaydi.</p></div><div class="tower-grid">'+subjects.map(f=>{const n=s.bricks[f.id]||0;return '<article class="card tower-card"><div class="tower-wrap"><div class="tower" style="--tower:'+f.color+';height:'+Math.min(100,18+n*4)+'px"><b>'+f.icon+'</b></div></div><strong>'+esc(f.name)+'</strong><p>'+n+' 🧱</p></article>'}).join('')+'</div><div class="card dragon-card"><div class="big-emoji">🐲</div><h2>Haftalik ajdar sinovi</h2><p>Egallagan mavzulardan 5 ta savol. 4 ta mustaqil to‘g‘ri javob = +15 ⭐ va doimiy nishon. Xato qilganingda hech narsa yo‘qotmaysan.</p><p>Haftalik yutuqlar: '+count+'</p>'+btn(won?'Bu hafta erishildi!':'Sinovni boshlash','dragon','','primary',won||!eligible||remaining(s)<=0)+(!eligible?'<p class="small">Avval bitta mavzuni egalla.</p>':'')+'</div><div class="card"><h3>Ajdar yutuqlari</h3>'+(count?Object.keys(s.dragon).sort().reverse().map(w=>'<div class="review-row"><span>🐲 '+esc(w)+' haftasi</span><b>'+s.dragon[w].score+'/5</b></div>').join(''):'<p>Hali haftalik nishon yo‘q.</p>')+'</div>';
 }else if(worldTab==='career'){
 const career=careerFor(s);
 app.innerHTML=top+'<div class="world-hero"><div class="big-emoji">'+career.icon+'</div><h2>Mening kasb yo‘lim</h2><p>Kasbni o‘zing tanlaysan, xohlagan vaqtda o‘zgartirishing mumkin. Barcha fanlar ochiq qoladi.</p></div><div class="career-grid">'+CAREERS.map(c=>'<article class="card"><div class="big-emoji">'+c.icon+'</div><h3>'+esc(c.name)+'</h3><p>'+esc(c.tip)+'</p>'+btn(c.id===s.career?'Tanlangan':'Tanlash','career-select',c.id,c.id===s.career?'secondary':'primary',c.id===s.career)+'</article>').join('')+'</div><div class="card"><h2>'+esc(career.name)+' · xarita</h2><p>Bu faqat qiziqishingizga mos yo‘nalish, majburiy tanlov emas.</p>'+career.path.filter(id=>subjects.some(f=>f.id===id)).map(id=>{const f=subjects.find(x=>x.id===id);return '<div class="review-row"><span>'+f.icon+' '+esc(f.name)+'</span>'+btn('Orolni ko‘rish','subject',id,'secondary')+'</div>'}).join('')+'</div>';
 }else{
 const f=subjects.find(x=>x.id===worldIsland)||subjects[0];worldIsland=f.id;
 const owned=s.owned||[],active=owned.find(x=>x.id===selectedObject);
 app.innerHTML=top+'<div class="world-hero"><div class="big-emoji">🏝️</div><h2>Orol do‘koni</h2><p>Jami erishilgan: '+s.stars+' ⭐ · Ishlatish mumkin: '+wallet(s)+' ⭐</p><p>Yutuq va nishonlar saqlanadi. Faqat mavjud yulduzlardan qat’iy narxdagi buyum olinadi.</p></div><div class="shop-grid">'+INVENTORY.map(i=>'<article class="card center"><div class="big-emoji">'+i.icon+'</div><h3>'+esc(i.name)+'</h3><p>'+i.cost+' ⭐</p>'+btn('Olish','buy-object',i.id,'secondary',wallet(s)<i.cost)+'</article>').join('')+'</div><div class="section-head"><h2>Orolni bezatish</h2></div><div class="row-actions world-scroll">'+subjects.map(x=>btn(x.icon+' '+x.name,'world-island',x.id,x.id===worldIsland?'primary':'secondary')).join('')+'</div><div class="card"><h3>Bilim ko‘prigi</h3><p>Orolning ochiq mavzularidan 5 savol bilan g‘isht yig‘ing. Xatolar hech narsani kamaytirmaydi.</p>'+btn('Ko‘prik mini-o‘yini','bridge','','secondary',remaining(s)<=0)+'</div><div class="island-board" style="--scene:'+f.scene+'">'+Array.from({length:9},(_,n)=>{const obj=owned.find(o=>o.island===worldIsland&&o.slot===n),item=INVENTORY.find(i=>i.id===obj?.type);return '<button class="island-cell" aria-label="'+(item?esc(item.name):'Bo‘sh katak')+'" data-action="place-cell" data-value="'+n+'">'+(item?item.icon:'＋')+'</button>'}).join('')+'</div><div class="card"><h3>Buyumlarim</h3><p>'+(active?'Tanlandi: '+esc(INVENTORY.find(i=>i.id===active.type).name)+'. Orol katagini bosing.':'Buyumni tanlang, so‘ng orolda bo‘sh katakni bosing. Joyini o‘zgartirish mumkin.')+'</p><div class="row-actions inventory">'+(owned.length?owned.map(o=>{const item=INVENTORY.find(i=>i.id===o.type);return btn(item.icon+' '+item.name+(o.island?' ✓':''),'select-object',o.id,selectedObject===o.id?'primary':'secondary')}).join(''):'<p>Hali buyumlar yo‘q.</p>')+'</div>'+(active?.island?btn('Oroldan olish (saqlanadi)','unplace','', 'ghost'):'')+'</div>';
 }
}
function beginDragon(){
 if(!canLearn()||s.dragon[weekKey()])return;
 const eligible=topics.filter(t=>topicState(s,t.id).mastered);
 if(!eligible.length)return;
 start(s);persist();const questions=eligible.flatMap(t=>t.questions.map(q=>({...q,level:q.level||2,sourceId:t.id,sourceSubject:t.subject})));
 run={topic:{id:'dragon-'+weekKey(),subject:'math',title:'🐲 Haftalik ajdar sinovi',questions},mode:'dragon',stage:'quiz',questions:Array(5),index:0,independent:0,selected:null,hint:false,checked:false,choices:[],confidence:null,plan:null,difficulty:2,used:[]};prepareQuestion();page='lesson';render();
}
// Five stepping stones. Practice only: no false mastery, no risk to saved progress.
function beginBridge(){
 if(!canLearn())return;
 const eligible=topics.filter(t=>t.subject===worldIsland&&unlocked(s,t));
 if(!eligible.length)return;
 start(s);persist();const questions=eligible.flatMap(t=>t.questions.map(q=>({...q,level:q.level||2,sourceId:t.id,sourceSubject:t.subject})));
 run={topic:{id:'bridge-'+worldIsland,subject:worldIsland,title:'🌉 Bilim ko‘prigi',questions},mode:'bridge',stage:'quiz',questions:Array(5),index:0,independent:0,selected:null,hint:false,checked:false,choices:[],confidence:null,plan:null,difficulty:2,used:[]};prepareQuestion();page='lesson';render();
}
function bridgeVisual(n){return '<div class="bridge-trail" aria-label="'+n+' ta g‘isht joylashdi">'+Array.from({length:5},(_,i)=>'<span class="'+(i<n?'bridge-done':'')+'">'+(i<n?'🧱':'◌')+'</span>').join('')+'</div>'}

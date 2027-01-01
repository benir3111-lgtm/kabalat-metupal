(()=>{
let KEY='kabalat-metupal:v1';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const view=$('#view'), timer=$('#timer');
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))||[]}catch{return[]}};
const save=a=>localStorage.setItem(KEY,JSON.stringify(a));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const pad=n=>String(n).padStart(2,'0');
const fmtTime=t=>{const d=new Date(t);return pad(d.getHours())+':'+pad(d.getMinutes())};
const fmtDate=t=>{const d=new Date(t);return pad(d.getDate())+'.'+pad(d.getMonth()+1)+'.'+d.getFullYear()};
const LIB=window.LIB||[], GUIDE=window.GUIDE||{}, SITE='https://1221.org.il';
const S=(d,w=2.2)=>`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const IC={
 candle:S('<path d="M12 2.5c2 2.3 2.8 3.5 2.8 4.8a2.8 2.8 0 0 1-5.6 0c0-1.3.8-2.5 2.8-4.8zM12 10v3M8.5 13h7v8h-7zM5.5 21h13"/>'),
 chat:S('<path d="M3 5.5A1.5 1.5 0 0 1 4.500 4h9A1.500 1.500 0 0 1 15 5.500v5a1.500 1.500 0 0 1-1.500 1.500H8l-3.500 3v-3A1.500 1.500 0 0 1 3 10.500z"/><path d="M18 9h1.500A1.500 1.500 0 0 1 21 10.500v5a1.500 1.500 0 0 1-1.500 1.500v3l-3.500-3h-4a1.500 1.500 0 0 1-1.500-1.500"/>'),
 next2:S('<path d="m5 12.5 4.5 4.5L19 7.5"/>',3),
 mute:S('<path d="M4 9v6h4l5 4V5L8 9z"/><path d="m17 9.5 5 5M22 9.5l-5 5"/>'),
 say:S('<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>'),
 bell:S('<path d="M8.5 3h7l4 18h-15z"/><path d="M12 16 18 6M6 16h12"/>'),
 ring:S('<path d="M6 10a6 6 0 0 1 12 0c0 5.5 2 7 2 7H4s2-1.500 2-7zM10 20.500a2.300 2.300 0 0 0 4 0"/>'),
 pill:S('<rect x="2" y="8" width="20" height="8" rx="4" transform="rotate(-45 12 12)"/><path d="m9 9 6 6"/>'),
 mic:S('<rect x="9" y="2.5" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3.5"/>'),
 cam:S('<path d="M3 8a2 2 0 0 1 2-2h2.5L9 3.5h6L16.5 6H19a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><circle cx="12" cy="13" r="4"/>'),
 phone:S('<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>'),
 bolt:S('<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>'),
 book:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h14v15H6a2 2 0 0 0-2 2zM4 20a2 2 0 0 0 2 1h14M9 8h7"/></svg>',
 plus:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
 list:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>',
 next:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
 back:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>',
 wa:'<svg class="ic" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.4.6c-.1.2-.3.3-.1.6.2.3.8 1.3 1.6 2 1.1 1 2 1.3 2.3 1.4.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.1.1.7-.1 1.4z"/></svg>',
 heart:'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h4l2-5 4 10 2-5h6"/></svg>',
};


/* ---- טווחים כלליים לפי גיל (עזר בלבד, לא פרוטוקול) ---- */
/* שפות: בדף הניהול אין תרגום */
const LGX=window.LG||{t:x=>x,flush(){},find:()=>false};
const years=e=>e.age==null?null:(e.ageUnit==='m'?e.age/12:e.age);
function hrRange(y){
  if(y==null) return [60,100];
  if(y<0.25) return [100,205];
  if(y<1) return [100,180];
  if(y<3) return [98,140];
  if(y<6) return [80,120];
  if(y<12) return [75,118];
  return [60,100];
}
function minSys(y){
  if(y==null) return 90;
  if(y<1/12) return 60;
  if(y<1) return 70;
  if(y<10) return Math.round(70+2*Math.floor(y));
  return 90;
}
function flagHr(v,e){
  if(v==null||v==='') return null;
  const [lo,hi]=hrRange(years(e));
  if(v<lo) return {lv:'bad',tx:'דופק נמוך לגיל (תקין '+lo+'–'+hi+')'};
  if(v>hi) return {lv:'bad',tx:'דופק גבוה לגיל (תקין '+lo+'–'+hi+')'};
  return {lv:'ok',tx:'בטווח התקין לגיל'};
}
function flagSpo2(v){
  if(v==null||v==='') return null;
  if(v<=90) return {lv:'bad',tx:'סטורציה נמוכה מאוד'};
  if(v<95) return {lv:'warn',tx:'סטורציה נמוכה'};
  return {lv:'ok',tx:'תקינה'};
}
function flagBp(s,d,e){
  if(s==null||s==='') return null;
  const m=minSys(years(e)), adult=(years(e)??18)>=18;
  if(s<m) return {lv:'bad',tx:'לחץ דם נמוך לגיל (מתחת ל-'+m+')'};
  if(adult&&(s>=180||(d&&d>=120))) return {lv:'bad',tx:'לחץ דם גבוה מאוד'};
  if(adult&&(s>=140||(d&&d>=90))) return {lv:'warn',tx:'לחץ דם גבוה'};
  return {lv:'ok',tx:'תקין'};
}

function rrRange(y){if(y==null||y>=12)return [12,20];if(y<1)return [30,53];if(y<3)return [22,37];if(y<6)return [20,28];return [18,25]}
function flagRr(v,e){
  if(v==null||v==='')return null;
  const y=years(e),[lo,hi]=rrRange(y);
  if(y==null||y>=12){
    if(v<10)return {lv:'bad',tx:'נשימות איטיות מדי'};
    if(v>20)return {lv:'bad',tx:'נשימות מהירות מדי'};
    if(v<12)return {lv:'warn',tx:'נשימות איטיות'};
    return {lv:'ok',tx:'תקין'};
  }
  if(v<lo)return {lv:'bad',tx:'נשימות איטיות לגיל (תקין '+lo+'–'+hi+')'};
  if(v>hi)return {lv:'bad',tx:'נשימות מהירות לגיל (תקין '+lo+'–'+hi+')'};
  return {lv:'ok',tx:'תקין לגיל'};
}
function flagGlu(v){
  if(v==null||v==='')return null;
  if(v<60)return {lv:'bad',tx:'סוכר נמוך (מתחת ל-60)'};
  if(v<70)return {lv:'warn',tx:'סוכר גבולי'};
  if(v>300)return {lv:'bad',tx:'סוכר גבוה מאוד'};
  if(v>200)return {lv:'warn',tx:'סוכר גבוה'};
  return {lv:'ok',tx:'תקין'};
}
function flagGcs(v){
  if(v==null||v==='')return null;
  if(v<=8)return {lv:'bad',tx:'ירידה קשה בהכרה'};
  if(v<15)return {lv:'bad',tx:'ירידה בהכרה'};
  return {lv:'ok',tx:'הכרה מלאה'};
}
const bpTxt=v=>v.sys!=null?v.sys+(v.dia!=null?'/'+v.dia:''):null;
const VIT=[
 ['hr','דופק',v=>v.hr,(v,e)=>flagHr(v.hr,e)],
 ['bp','לחץ דם',bpTxt,(v,e)=>flagBp(v.sys,v.dia,e)],
 ['spo2','סטורציה %',v=>v.spo2,v=>flagSpo2(v.spo2)],
 ['rr','נשימות לדקה',v=>v.rr,(v,e)=>flagRr(v.rr,e)],
 ['glu','סוכר',v=>v.glu,v=>flagGlu(v.glu)],
 ['gcs','הכרה (GCS)',v=>v.gcs,v=>flagGcs(v.gcs)]];
const flags=(v,e)=>VIT.map(x=>x[3](v,e)).filter(f=>f&&f.lv!=='ok');
const measured=v=>VIT.some(x=>x[2](v)!=null);
const worst=e=>{const l=(e.vitals||[]).flatMap(v=>flags(v,e)).map(f=>f.lv);return l.includes('bad')?'bad':l.length?'warn':'ok'};
const CASES=['כאב בחזה','קוצר נשימה','איבוד הכרה','פרכוס','החייאה','אירוע מוחי','תגובה אלרגית','חנק','הכשה או עקיצה','סוכרת','תאונת דרכים','נפילה','פציעה ודימום','כוויה','פגיעת חום','היפותרמיה','לידה','מצב נפשי','אחר'];

/* ---- הבנת הסיפור: מדדים, גיל וסוג מקרה ---- */
const CONN='(?:\\s|,|:|-|–|=|שלו|שלה|של|הוא|היא|עכשיו|כרגע|בערך|היה|הייתה|יש לו|יש לה|עומד על|עומדת על|לדקה|בדקה|בדם|דם|אחוז)*?';
const LIM={hr:[20,300],spo2:[30,100],rr:[2,99],glu:[10,900],gcs:[3,15]};
function pick(t,words,k){
  const m=[...t.matchAll(new RegExp('(?:'+words+')'+CONN+'\\s*(\\d{1,3})(?![\\d/])','g'))].map(x=>+x[1]).filter(n=>n>=LIM[k][0]&&n<=LIM[k][1]);
  return m.length?m[m.length-1]:null;
}
function parseVitals(t){
  t=LANG.norm(t);
  const o={hr:pick(t,'דופק','hr'),spo2:pick(t,'סטורציה|סטורציית|סאטורציה|ריווי חמצן|רוויון|רוויה','spo2'),
    rr:pick(t,'קצב נשימה|קצב נשימות|נשימות','rr')??(m=>m?+m[1]:null)(t.match(/(?:^|[^\d])(\d{1,2})\s+נשימות/)),glu:pick(t,'סוכר|גלוקוז','glu'),gcs:pick(t,'GCS|gcs|גלזגו|גלאזגו|ג\'י סי אס','gcs')};
  const b=[...t.matchAll(new RegExp('(?:לחץ דם|לחץ|ל"ד|ל״ד)'+CONN+'\\s*(\\d{2,3})\\s*(?:על|/|\\\\)\\s*(\\d{2,3})','g'))].pop();
  if(b&&+b[1]>=40&&+b[1]<=300&&+b[2]>=10&&+b[2]<+b[1]){o.sys=+b[1];o.dia=+b[2]}
  return o;
}
function parseWho(t){
  t=LANG.norm(t);
  const o={};let m;
  if(/(?:בן|בת|גיל)\s+חצי שנה/.test(t)){o.age=6;o.ageUnit='m'}
  else if(/(?:בן|בת)\s+(?:שנה|שנתיים)/.test(t)){o.age=/שנתיים/.test(t)?2:1;o.ageUnit='y'}
  else if((m=t.match(/(?:בן|בת|גיל|בגיל)\s*-?\s*(\d{1,3})\s*(חודש|שבוע|יום|ימים)?/))&&+m[1]<=120){
    if(m[2]==='חודש'){o.age=+m[1];o.ageUnit='m'}else if(m[2]){o.age=m[2]==='שבוע'?Math.floor(+m[1]/4.35):0;o.ageUnit='m'}else{o.age=+m[1];o.ageUnit='y'}
  }
  if(/(?:^|\s)(?:בת\s+\S|אישה|אשה|ילדה|נקבה|קשישה|תינוקת|בהריון|יולדת|נערה|צעירה|מטופלת)/.test(t))o.sex='נ';
  else if(/(?:^|\s)(?:בן\s+\S|גבר|זכר|ילד(?!ה)|קשיש(?!ה)|נער(?!ה)|מטופל(?!ת))/.test(t))o.sex='ז';
  return o;
}
const KW=[
 ['החייאה',['לא נושם','לא נושמת','בלי דופק','אין דופק','ללא דופק','דום לב','החייאה','אין נשימה','ללא נשימה'],1],
 ['חנק',['נחנק','נחנקת','נחנקה','חנק','נתקע לו בגרון','נתקע לה בגרון','גוף זר','היימליך']],
 ['פרכוס',['פרכוס','מפרכס','פרכס','פירכוס','מפרכסת','פרכסה','אפילפסיה']],
 ['אירוע מוחי',['אירוע מוחי','שבץ','פנים עקומות','צניחת פנים','פה עקום','חולשה בצד','דיבור לא ברור','קשיי דיבור']],
 ['תגובה אלרגית',['אלרגי','אנפילקסיס','אנאפילקסיס','אפיפן','נפיחות בשפתיים','נפיחות בלשון']],
 ['הכשה או עקיצה',['נחש','עקרב','הכשה','הוכש','עקיצ','נעקץ','נעקצה','עכביש']],
 ['לידה',['צירים','ירידת מים','לידה','יולדת']],
 ['תאונת דרכים',['תאונה','תאונת','נדרס','דריסה','אופנוע','קורקינט','התנגש']],
 ['כוויה',['כוויה','כוויות','כווי','נכווה','נכוותה','רותחים','נשרף']],
 ['פציעה ודימום',['דימום','מדמם','מדממת','פצע','נפצע','נפצעה','חתך','דקירה','נדקר','ירי ','נורה','קטיעה']],
 ['נפילה',['נפל ','נפלה','נפילה','נפל,','נפל.','החליק','מעד']],
 ['כאב בחזה',['כאב בחזה','כאבים בחזה','כאבי חזה','לחץ בחזה','לוחץ בחזה','כואב לו בחזה','כואב לה בחזה','בחזה','התקף לב']],
 ['קוצר נשימה',['קוצר נשימה','לא נושם טוב','לא נושמת טוב','קושי לנשום','קשיי נשימה','קושי בנשימה','קשה לו לנשום','קשה לה לנשום','אסטמה','אסתמה','צפצופים','מצוקה נשימתית']],
 ['פגיעת חום',['מכת חום','התייבשות','התייבש','פגיעת חום','מכת שמש']],
 ['היפותרמיה',['היפותרמיה','קפא','קפוא','טבל בקור']],
 ['איבוד הכרה',['מחוסר הכרה','מחוסרת הכרה','איבד הכרה','איבדה הכרה','איבוד הכרה','התעלף','התעלפה','עילפון','לא מגיב','לא מגיבה','ללא הכרה','חסר הכרה','חסרת הכרה','לא בהכרה','איבד את ההכרה','איבדה את ההכרה','מעורפל','ירידה בהכרה','ירידה במצב ההכרה']],
 ['סוכרת',['היפוגליקמיה','סוכרת','סוכר נמוך','סוכר גבוה','אינסולין']],
 ['מצב נפשי',['אובדני','התקף פסיכוטי','פסיכוטי','התקף חרדה','להתאבד','מצב נפשי','הזיות']]];
const DIS=['אלרגי','אסטמה','סוכרת','אירוע מוחי','שבץ','התקף לב','אפילפסיה','אינסולין'];
const BGT='רקע מהשיחה:';
function detect(raw){
  raw=String(raw||'').replace(/רקע מהשיחה:[^.\n]*/g,' ');
  const t=' '+LANG.norm(raw)+' ';
  const go=strict=>{
    for(const [c,ws,neg] of KW)for(const w of ws){
      let i=-1;
      while((i=t.indexOf(w,i+1))>=0){
        if(!LANG.edge(t,i))continue;
        if(neg){if(/^\s+(?:טוב|כמו|רגיל|סדיר|נורמלי|היטב)/.test(t.slice(i+w.length)))continue;return c}
        if(LANG.state(t,i,w)==='no')continue;
        if(strict&&DIS.includes(w)&&(w==='אלרגי'?!/תגובה\s+$/.test(t.slice(0,i))&&!/אכל|אכלה|נעקץ|נעקצה|פריחה|נפיחות/.test(t):LANG.past(t,i,w)))continue;
        return c;
      }
    }
    return '';
  };
  return go(true)||go(false);
}

/* ---- מצב ---- */
let cur=null, tick=null, undoT=null, photos=[], here='home';
function status(){
  if(!cur||Date.now()-cur.t>6*3600e3){clearInterval(tick);tick=null;timer.innerHTML='';return}
  const up=()=>{const s=Math.floor((Date.now()-cur.t)/1000);timer.textContent=pad(Math.floor(s/60))+':'+pad(s%60)};
  clearInterval(tick);up();tick=setInterval(()=>cur?up():status(),1000);
}
function draft(){if(cur)localStorage.setItem(KEY+':draft',JSON.stringify({cur,step:0,here}))}
function draftClear(){localStorage.removeItem(KEY+':draft')}
function store(){const a=load(),i=a.findIndex(x=>x.id===cur.id);if(i<0)a.unshift(cur);else a[i]=cur;save(a);CLOUD.mark(cur.id,'put')}
function dropPhotos(){photos.forEach(p=>URL.revokeObjectURL(p.url));photos=[]}
function show(name,html){here=name;document.body.dataset.scr=ADM?'adm':name;stopMic();VOICE.stop();if(LGX.screen)LGX.screen(name);view.innerHTML=html;scrollTo(0,0);status()}
const back=(tx)=>`<button class="back" id="bk">${IC.back} ${tx}</button>`;

/* ---- בית ---- */
const MON={ינואר:1,פברואר:2,מרץ:3,אפריל:4,מאי:5,יוני:6,יולי:7,אוגוסט:8,ספטמבר:9,אוקטובר:10,נובמבר:11,דצמבר:12};
const dnum=s=>{const m=String(s).match(/(\d+)\s+ב(\S+)\s+(\d{4})/);return m?+m[3]*1e4+(MON[m[2]]||0)*100+ +m[1]:0};
/* ---- מצב בית: בלי כניסה, בלי ענן, שום דבר לא נשמר ---- */
const LAY='kabalat-metupal:bayit', lay=()=>{try{return localStorage.getItem(LAY)==='1'}catch{return false}};
const setLay=v=>{try{v?localStorage.setItem(LAY,'1'):localStorage.removeItem(LAY)}catch{}mode(v)};
function mode(v){const s=$('header h1 small');if(s&&!ADM)s.textContent=v?'לבית':'לחובש';if(METRO.lay!==v){METRO.stop();METRO.lay=v;METRO.mode=v?'0':'30'}}
const sos=()=>`<div class="row"><a class="btn call" href="tel:1221">${IC.phone}<span>מוקד 1221</span></a><a class="btn call" href="tel:101">${IC.phone}<span>אמבולנס 101</span></a></div>`;
function house(){
  cur=null;setLay(true);
  show('house',`<div><p class="hero">עזרה ראשונה <em>בבית.</em></p><p class="sub" style="margin-top:8px">קודם מתקשרים. אחר כך בוחרים מה קרה, ועושים צעד אחרי צעד.</p></div>
    ${sos()}
    <div class="stop">לפני שניגשים, בודקים שאין סכנה: אש, גז, חשמל או תנועה.</div>
    <h3 style="margin:0">מה קרה?</h3>
    <div class="lay">${BAYIT.map((x,i)=>`<button class="btn${x.hot?' hot':''}" data-i="${i}">${esc(x.t)}</button>`).join('')}</div>
    <button class="btn" id="met" style="flex:none">${IC.bell} מטרונום להחייאה</button>
    <p class="small">עובד גם בלי קליטה, אחרי שנפתח פעם אחת. שום דבר לא נשמר ולא נשלח. ההנחיות לפי גופי רפואה רשמיים בבריטניה ובארצות הברית. המקור כתוב בכל מקרה. הן לא מחליפות מוקד חירום, קורס עזרה ראשונה או רופא. אם המוקד אומר אחרת, עושים מה שהמוקד אומר.</p>
    <button class="link" id="med">כניסה לחובשים</button>`);
  $$('.lay button').forEach(b=>b.onclick=()=>layGuide(+b.dataset.i));
  $('#met').onclick=()=>{show('layMet',`${back('לכל המקרים')}${sos()}${METRO.html()}<div class="card guide"><p style="margin:0">לוחצים במרכז החזה, לחיצה אחת בכל צליל, בלי לעצור.</p></div>`);$('#bk').onclick=house;METRO.bind()};
  $('#med').onclick=()=>{setLay(false);login()};
}
function layGuide(i){
  const x=BAYIT[i];
  show('lay',`${back('לכל המקרים')}<h2>${esc(x.t)}</h2>${sos()}<p class="sub"><b>איך מזהים:</b> ${esc(x.q)}</p>${sayBtn()}
    <div class="card guide mda"><h3>מה עושים</h3><ol>${x.s.map(s=>`<li><span>${esc(s)}</span></li>`).join('')}</ol><div class="stop">${esc(x.n)}</div></div>${x.m?METRO.html():''}
    <details class="card guide"><summary>מאיפה ההנחיות</summary>${x.r.map(r=>`<a class="src" target="_blank" rel="noopener" href="${esc(r[1])}">${esc(r[0])}</a>`).join('')}</details>
    <p class="small">לא מחליף מוקד חירום, קורס או רופא. אם המוקד אומר אחרת, עושים מה שהמוקד אומר.</p>`);
  if(x.m)METRO.bind();
  const list=()=>{LGX.flush();const li=$$('.mda ol li');return [...li.map((e,n)=>({text:'שלב '+(n+1)+'. '+e.innerText,label:'שלב '+(n+1)+' מתוך '+li.length,el:e,gap:900})),{text:'חשוב. '+x.n,label:'חשוב',el:$('.mda .stop')}]};
  sayBind(list);$('#bk').onclick=house;if(VOICE.auto)VOICE.start(list());
}
const blank=()=>({id:uid(),t:Date.now(),age:null,ageUnit:'y',sex:'',cat:'',note:'',vitals:[{t:Date.now()}]});
function home(){
  if(ADM){admin();return}
  cur=null;dropPhotos();draftClear();
  if(!CLOUD.me||CLOUD.out){login();return}
  const n=load().length, last=[...LIB].sort((a,b)=>dnum(b[1])-dnum(a[1])).slice(0,3);
  show('home',`
    <div class="me"><span>שלום, ${esc(CLOUD.me.name)}</span><button id="bye">יציאה</button></div>
    <div><p class="hero">ההנחיה שלך<br><em>בכל אירוע.</em></p>
    <p class="sub" style="margin-top:8px">מספרים מה רואים ואומרים מדדים. מקבלים מה לעשות לפי הפרוטוקול.</p></div>
    <button class="big" id="go">${IC.plus} אירוע חדש</button>
    <div class="tiles">
      <button class="tile" id="t1">${IC.mic}הקלטת מקרה</button>
      <button class="tile" id="t2">${IC.cam}צילום מדדים</button>
      <button class="tile" id="t3">${IC.heart}פרוטוקולים</button></div>
    <button class="btn acc" id="inj" style="flex:none">${IC.cam} צילום פצוע וטיפול</button>
    <button class="btn" id="tlk" style="flex:none">${IC.chat} שיחה עם מטופל בשפה שלו</button>
    <div class="row"><button class="btn" id="met">${IC.bell} מטרונום</button><button class="btn" id="drg">${IC.pill} תרופות</button></div>
    <button class="btn" id="pry" style="flex:none">${IC.candle} תפילה ליציאת נשמה</button>
    <div class="row"><button class="btn" id="hist">${IC.list} אירועים (${n})</button><button class="btn" id="lib">${IC.book} ספרייה (${LIB.length})</button></div>
    <div class="card lib"><h3 style="margin:0">מאמרים אחרונים מאיחוד הצלה</h3>
      ${last.map(x=>`<a target="_blank" rel="noopener" href="${esc(encodeURI(SITE+x[4]))}">${esc(x[0])}<span>${esc(x[1])}</span></a>`).join('')}</div>`);
  const start=then=>{cur=blank();safety(then)};$('#tlk').onclick=()=>talkPick();
  $('#go').onclick=()=>start();$('#bye').onclick=bye;
  $('#t1').onclick=()=>start(micToggle);
  $('#t2').onclick=()=>start(()=>$('#file').click());
  $('#inj').onclick=()=>start(injury);$('#t3').onclick=protocols;$('#met').onclick=metronome;$('#drg').onclick=drugs;$('#pry').onclick=prayer;$('#hist').onclick=history;$('#lib').onclick=library;
}

/* ---- לפני האירוע: בטיחות, ואז משטרה וכבאות. בסוף: חוסן ---- */
const SVC={police:['משטרה','100','כחולים'],fire:['כבאות','102','כבאות'],hosen:['חוסן','1221','חוסן']};
const callsTx=e=>(e.calls||[]).filter(c=>SVC[c.k]).map(c=>SVC[c.k][0]+' '+fmtTime(c.t)).join(', ');
const dial=(k,tx,cls='')=>`<a class="btn ${cls}" data-dial="${k}" href="tel:${SVC[k][1]}">${IC.phone}<span>${tx}<small data-done="${k}"></small></span></a>`;
/* רושמים שנלחץ חיוג. אם השיחה נענתה או לא, הטלפון לא מספר לנו */
function dialBind(e,save){
  const ui=()=>$$('[data-done]').forEach(x=>{const c=(e.calls||[]).filter(c=>c.k===x.dataset.done).pop();x.textContent=c?'נלחץ חיוג ב־'+fmtTime(c.t):''});
  $$('[data-dial]').forEach(b=>b.addEventListener('click',()=>{const k=b.dataset.dial,a=e.calls=e.calls||[],l=a.filter(c=>c.k===k).pop();if((!l||Date.now()-l.t>6e4)&&a.length<20)a.push({k,t:Date.now()});save();ui()}));ui();
}
function safety(then){
  show('safety',`${back('ביטול האירוע')}<h2>קודם כל, הבטיחות שלך</h2>
    <div class="card guide"><ol>${['עוצרים רגע ומסתכלים: תנועה, חשמל, אש, עשן או גז, קריסה, אלימות או נשק','חונים במקום בטוח, עם אורות מהבהבים','אפוד זוהר וכפפות. מסכה ומשקפיים אם יש דם, הפרשות או שיעול','הזירה לא בטוחה? לא נכנסים. מתרחקים וקוראים לעזרה'].map(x=>`<li><span>${x}</span></li>`).join('')}</ol></div>
    <button class="big" id="safe">${IC.next2} בטוח, ממשיכים</button>
    <button class="btn" id="unsafe" style="flex:none">לא בטוח, צריך עזרה</button>`);
  draft();$('#bk').onclick=home;$('#safe').onclick=()=>services(then);$('#unsafe').onclick=()=>services(then,true);
}
function services(then,danger){
  show('services',`${back('חזרה לבטיחות')}<h2>צריך כחולים או כבאות?</h2><p class="sub">לחיצה פותחת את החייגן עם המספר. אחרי השיחה חוזרים לכאן.</p>
    ${danger?'<div class="alert">הזירה לא בטוחה: לא נכנסים עד שמישהו מוסמך מאשר.</div>':''}
    ${dial('police','כחולים, משטרה 100','call')}<p class="small">אלימות, נשק, תאונת דרכים, חשד לפלילים או אדם שמסכן אחרים.</p>
    ${dial('fire','כבאות והצלה 102','call')}<p class="small">אש, עשן, גז, חומר מסוכן, לכודים או דלת נעולה.</p>
    <button class="big" id="cont">${IC.next2} המשך לאירוע</button>`);
  draft();dialBind(cur,draft);$('#bk').onclick=()=>safety(then);$('#cont').onclick=()=>{event();if(then)then()};
}

/* ---- אירוע ---- */
let rec=null, live=false, base='';
function stopMic(){if(live){live=false;try{rec.stop()}catch{}}}
function micUi(tx){const m=$('#mic');if(!m)return;m.classList.toggle('live',live);m.setAttribute('aria-label',live?'עצירת ההקלטה':'התחלת הקלטה');if(tx)$('#status').textContent=tx}
const KWALL=KW.flatMap(k=>k[1]);
/* מכל האפשרויות שהזיהוי מציע בוחרים את ההגיונית ביותר רפואית. מספר ששמענו בשתי דרכים מסומן לבדיקה */
function choose(r){
  const A=[...r].map((x,i)=>{const t=LANG.norm(x.transcript),p=parseVitals(t);
    return {t,p,s:-i*1.2+(x.confidence||0)+Object.values(p).filter(z=>z!=null).length*1.5+KWALL.filter(w=>t.includes(w)).length*.8}});
  const b=A.reduce((m,x)=>x.s>m.s?x:m),v=cur.vitals[cur.vitals.length-1];v.doubt=v.doubt||{};
  for(const k of ['hr','spo2','rr','glu','gcs','sys','dia']){const o=A.find(x=>x.p[k]!=null&&b.p[k]!=null&&x.p[k]!==b.p[k]);if(o)v.doubt[k]={v:b.p[k],a:o.p[k]};else if(b.p[k]!=null)delete v.doubt[k]}
  return b.t.trim();
}
const doubt=(v,k)=>{const f=x=>{const d=v.doubt&&v.doubt[x];return d&&!(v.man&&v.man[k])&&d.v===v[x]?d.a:null};
  if(k!=='bp')return f(k);const s=f('sys'),d=f('dia');return s==null&&d==null?null:(s??v.sys)+'/'+(d??v.dia)};
const DONE=/[\s,.]*(?:סיימתי|איך לטפל|איך מטפלים|מה הטיפול)[\s?.]*$/;
let ended=null;
function micToggle(){
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;VOICE.stop();
  if(!SR){micUi('אין כאן זיהוי דיבור. אפשר ללחוץ על המיקרופון שבמקלדת, או להקליד.');$('#story').focus();return}
  if(live){stopMic();micUi('רגע, מסיים לכתוב');return}
  if(METRO.on)METRO.stop();
  try{if(navigator.audioSession)navigator.audioSession.type='play-and-record'}catch{}
  live=true;base=cur.note?cur.note.trim()+' ':'';let err='';const mine=cur;
  const run=()=>{
    const me=rec=new SR();rec.lang='he-IL';rec.continuous=!/Android/i.test(navigator.userAgent);rec.interimResults=true;rec.maxAlternatives=5;
    rec.onresult=e=>{
      if(cur!==mine||!$('#story'))return;
      let fin='',tmp='';for(const r of e.results)r.isFinal?fin+=choose(r)+' ':tmp+=r[0].transcript;
      let tx=(base+fin+LANG.norm(tmp)).replace(/ {2,}/g,' ');const go=!tmp&&DONE.test(tx);if(go)tx=tx.replace(DONE,'');
      $('#story').value=tx;storyIn();
      if(go){live=false;try{me.stop()}catch{}toGuide()}
    };
    rec.onerror=e=>{err=e.error};
    rec.onend=()=>{
      if(me!==rec)return;
      if(cur===mine&&$('#story'))base=$('#story').value.trim()?$('#story').value.trim()+' ':'';
      if(live&&(!err||err==='no-speech')){err='';try{run();return}catch{}}
      const m={'not-allowed':'אין אישור למיקרופון. מאשרים בהגדרות הדפדפן, או מקלידים.','network':'זיהוי דיבור צריך אינטרנט. אפשר להקליד.','service-not-allowed':'זיהוי הדיבור כבוי בטלפון. אפשר להקליד או להשתמש במיקרופון שבמקלדת.','audio-capture':'לא נמצא מיקרופון. אפשר להקליד.'}[err];
      live=false;micUi(m||'ההקלטה נעצרה. לעבור על האנמנזה למטה');if(ended){ended();ended=null}
    };
    rec.start();
  };
  try{run();micUi('מקשיב. בסוף אומרים "סיימתי", או לוחצים שוב')}catch{live=false;micUi('ההקלטה לא התחילה. אפשר להקליד.')}
}
/* אם עוד מקליטים: מחכים למילים האחרונות, ואז עוברים */
async function toGuide(){
  if(live){const w=new Promise(r=>{ended=r;setTimeout(r,1200)});stopMic();await w}
  if(!cur||!$('#story'))return;store();guide(true);
}
function storyIn(){
  cur.note=$('#story').value;
  const v=cur.vitals[cur.vitals.length-1], man=v.man||{}, auto=v.auto=v.auto||{};
  const p=parseVitals(cur.note.slice(v.from||0));
  for(const k of ['hr','spo2','rr','glu','gcs'])if(!man[k]&&(p[k]!=null||auto[k])){v[k]=p[k]??null;auto[k]=p[k]!=null}
  if(!man.bp&&(p.sys!=null||auto.bp)){v.sys=p.sys??null;v.dia=p.dia??null;auto.bp=p.sys!=null}
  const w=parseWho(cur.note);
  if(!cur.manAge&&w.age!=null){cur.age=w.age;cur.ageUnit=w.ageUnit}
  if(!cur.manSex&&w.sex)cur.sex=w.sex;
  if(!cur.manCat)cur.cat=detect(cur.note);
  draft();paint(true);
}
const anamOf=e=>LANG.anam(e,{years:years(e),age:e.age==null?'':ageTxt(e)});
const vitTxt=v=>VIT.filter(x=>x[2](v)!=null).map(x=>x[1].replace(' %','').replace(' לדקה','')+' '+x[2](v)+(x[0]==='spo2'?'%':'')).join(', ');
function anamHtml(e,live){
  const a=anamOf(e),v=e.vitals[e.vitals.length-1],vt=live?vitTxt(v):'';
  const miss=live?[...a.miss,...VIT.slice(0,4).filter(x=>x[2](v)==null).map(x=>x[1].replace(' %','').replace(' לדקה',''))]:[];
  return `<h3>אנמנזה</h3>`+(a.rows.length||vt?a.rows.concat(vt?[['מדדים',vt]]:[]).map(r=>`<div class="sr"><b>${r[0]}</b><span>${esc(r[1])}</span></div>`).join(''):'<p class="small">נכתבת לבד תוך כדי שמדברים.</p>')
    +(miss.length&&(a.rows.length||vt)?`<p class="small miss">עוד לא נאמר: ${miss.join(', ')}</p>`:'');
}
function paint(all){
  const v=cur.vitals[cur.vitals.length-1];
  VIT.forEach(([k,,g,f])=>{
    const box=$('#v-'+k),inp=box.querySelector('input'),fl=f(v,cur);
    if(all&&document.activeElement!==inp)inp.value=g(v)??'';
    const db=doubt(v,k);
    box.className='vital '+(db!=null?'ask':fl&&fl.lv!=='ok'?fl.lv:(v.auto&&v.auto[k]?'auto':''));
    box.querySelector('em').textContent=(db!=null?'לבדוק! נשמע גם '+db+'. ':'')+(fl&&fl.lv!=='ok'?fl.tx:'');
  });
  if(document.activeElement!==$('#age'))$('#age').value=cur.age??'';
  $$('#unit button').forEach(b=>{const on=b.dataset.u===cur.ageUnit;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
  $$('#sex button').forEach(b=>{const on=b.dataset.s===cur.sex;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
  $$('#cases button').forEach(b=>{const on=b.dataset.c===cur.cat;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
  $('#anam').innerHTML=anamHtml(cur,true);
  $('#catT').textContent=cur.cat?(cur.manCat?'':'זוהה מהסיפור. אפשר לשנות בלחיצה.'):'עוד לא זוהה. אפשר לבחור.';
}
function event(){
  const v=cur.vitals[cur.vitals.length-1], n=cur.vitals.length;
  show('event',`${back(n>1?'חזרה להנחיה':'ביטול האירוע')}
    <h2>${n>1?'מדידה '+n:'ספר מה קורה'}</h2>
    <button class="mic" id="mic" aria-label="התחלת הקלטה">${IC.mic}</button>
    <p class="status" id="status" role="status">לוחצים ומדברים: מה קרה, בן כמה, מה המדדים</p>
    <textarea id="story" dir="auto" aria-label="הסיפור" placeholder="לדוגמה: גבר בן 62, כאב בחזה, דופק 118, לחץ דם 95 על 60, סטורציה 92">${esc(cur.note)}</textarea>
    <p class="small">אפשר לתקן בדיבור: "דופק 108" מחליף את המספר הקודם. בלי שמות ובלי תעודת זהות. זיהוי הדיבור נעשה דרך הדפדפן וצריך אינטרנט.</p>
    <button class="btn" id="tlk" style="flex:none">${IC.chat} שיחה עם מטופל בשפה שלו</button>
    <div class="card" id="anam"></div>
    <div class="card"><h3>מדדים</h3><p class="small">נקלטים מהדיבור. לבדוק שהם נכונים.</p>
      <div class="vitals">${VIT.map(([k,l,g])=>`<label class="vital" id="v-${k}"><span>${l}</span><input data-k="${k}" ${k==='bp'?'inputmode="text" placeholder="120/80" dir="ltr" style="text-align:right"':'inputmode="numeric" maxlength="3" placeholder="—"'} value="${esc(g(v)??'')}" autocomplete="off"><em></em></label>`).join('')}</div>
      <div class="who"><label class="vital"><span>גיל</span><input id="age" inputmode="numeric" maxlength="3" placeholder="—" value="${cur.age??''}"></label>
        <div class="seg" id="unit"><button data-u="y">שנים</button><button data-u="m">חודשים</button></div>
        <div class="seg" id="sex"><button data-s="ז">זכר</button><button data-s="נ">נקבה</button></div></div></div>
    <div class="card"><h3>מה המקרה?</h3><p class="small" id="catT"></p>
      <div class="cases" id="cases">${CASES.map(c=>`<button data-c="${esc(c)}">${esc(c)}</button>`).join('')}</div></div>
    <div class="card"><h3>צילום פצוע</h3><p class="small" style="margin:4px 0 10px">מצלמים את הפציעה, בוחרים מה רואים ומקבלים טיפול.</p>
      <button class="btn acc" id="inj" style="width:100%">${IC.cam} צילום פצוע וטיפול</button></div>
    <div class="card"><h3>צילום אחר</h3><p class="small" style="margin:4px 0 10px">מוניטור או תרופות. התמונות לא נשמרות באפליקציה, ונמחקות בסיום האירוע. את המספרים מקלידים.</p>
      <button class="btn" id="cam" style="width:100%">${IC.cam} צילום</button><input id="file" type="file" accept="image/*" capture="environment" multiple hidden>
      <div class="photos" id="ph" style="margin-top:12px"></div></div>
    <button class="big" id="guide">${IC.bolt} איך לטפל?</button>`);
  draft();paint(true);drawPhotos();
  $('#bk').onclick=()=>{
    if(n>1){if(!measured(v))cur.vitals.pop();store();guide();return}
    if(!(cur.note||measured(v)||cur.cat||cur.age!=null)||confirm('לבטל את האירוע? מה שנרשם יימחק.')){if(load().some(x=>x.id===cur.id)){save(load().filter(x=>x.id!==cur.id));CLOUD.mark(cur.id,'del')}home()}
  };
  $('#tlk').onclick=()=>{stopMic();const s=talks[cur.id];s?talk(true,s.l):talkPick(true)};
  $('#mic').onclick=micToggle;
  $('#story').oninput=()=>{if(live)stopMic();storyIn()};
  $$('.vital input[data-k]').forEach(i=>i.oninput=()=>{
    const k=i.dataset.k;v.man=v.man||{};v.man[k]=true;if(v.auto)v.auto[k]=false;
    if(k==='bp'){i.value=i.value.replace(/[^\d/ ]/g,'').replace(/^(\d{3}) ?(\d)/,'$1/$2');const m=i.value.match(/^\s*(\d{2,3})(?:\s*[/ ]\s*(\d{2,3}))?/);v.sys=m?+m[1]:null;v.dia=m&&m[2]?+m[2]:null}
    else{i.value=i.value.replace(/\D/g,'');v[k]=i.value===''?null:+i.value}
    draft();paint();
  });
  $$('.vital input[data-k]').forEach(i=>i.onblur=()=>{if(!v.doubt)return;(i.dataset.k==='bp'?['sys','dia']:[i.dataset.k]).forEach(k=>delete v.doubt[k]);draft();if($('#anam'))paint()});
  $('#age').oninput=e=>{e.target.value=e.target.value.replace(/\D/g,'');cur.age=e.target.value===''?null:+e.target.value;cur.manAge=true;draft();paint()};
  $$('#unit button').forEach(b=>b.onclick=()=>{cur.ageUnit=b.dataset.u;cur.manAge=true;draft();paint()});
  $$('#sex button').forEach(b=>b.onclick=()=>{cur.sex=cur.sex===b.dataset.s?'':b.dataset.s;cur.manSex=true;draft();paint()});
  $$('#cases button').forEach(b=>b.onclick=()=>{cur.cat=cur.cat===b.dataset.c?'':b.dataset.c;cur.manCat=true;draft();paint()});
  $('#inj').onclick=injury;$('#cam').onclick=()=>$('#file').click();
  $('#file').onchange=e=>{[...e.target.files].forEach(f=>photos.push({f,url:URL.createObjectURL(f)}));e.target.value='';drawPhotos()};
  $('#guide').onclick=toGuide;
}
function drawPhotos(){
  const p=$('#ph');if(!p)return;
  p.innerHTML=photos.map((x,i)=>`<button data-i="${i}" aria-label="הגדלת תמונה ${i+1}"><img src="${x.url}" alt="תמונה ${i+1}"></button>`).join('');
  $$('#ph button').forEach(b=>b.onclick=()=>{const d=document.createElement('button');d.className='full';d.setAttribute('aria-label','סגירת התמונה');d.innerHTML=`<img src="${photos[b.dataset.i].url}" alt="">`;d.onclick=()=>d.remove();document.body.appendChild(d);d.focus()});
}

/* ---- שיחה עם המטופל בשפה שלו: משפט בעברית לחובש, ומשפט גדול עם הקראה למטופל ---- */
const talks={};
const talkName=l=>l==='he'?'עברית':LG.he[l];
function talkPick(ev){
  const k=Object.keys(TALK.L).sort((a,b)=>(b==='he')-(a==='he')||talkName(a).localeCompare(talkName(b),'he'));
  show('talk',`${back(ev?'חזרה לאירוע':'לדף הבית')}<h2>באיזו שפה המטופל מדבר?</h2><p class="sub">השאלות מופיעות בשפה שלך ובשפה של המטופל, עם הקראה.</p>
    <div class="tkL" translate="no">${k.map(l=>`<button class="btn" data-l="${l}"><b lang="he">${talkName(l)}</b>${l==='he'?'':`<span lang="${l}">${LG.names[l][0]}</span>`}</button>`).join('')}</div>`);
  $('#bk').onclick=ev?event:home;
  $$('.tkL button').forEach(b=>b.onclick=()=>talk(ev,b.dataset.l));
}
function talk(ev,l){
  const id=ev?cur.id:'new',S=talks[id]&&talks[id].l===l?talks[id]:{l,a:talks[id]?talks[id].a:{}};talks[id]=S;
  const H=TALK.L.he,X=TALK.L[l],dir=/^(he|ar|yi)$/.test(l)?'rtl':'ltr';
  const pt=i=>`<span class="tkp" lang="${l}" dir="${dir}" translate="no">${esc(X[i])}</span>`;
  const same=l===LG.code; /* המטופל והחובש באותה שפה: לא כותבים פעמיים */
  const row=i=>`<div class="tkq"><div>${same?'':`<p>${esc(H[i])}</p>`}<p>${pt(i)}</p></div><button class="tks" data-say="${i}" aria-label="להקריא למטופל">${IC.say}</button></div>`;
  const opt=q=>q.age?`<label class="vital tka"><span>גיל</span><input id="tkA" inputmode="numeric" maxlength="3" placeholder="—" value="${S.a[q.q]??''}"></label>`
    :q.scale?`<div class="tko sc" data-q="${q.q}" dir="ltr">${[0,1,2,3,4,5,6,7,8,9,10].map(n=>`<button data-v="${n}">${n}</button>`).join('')}</div>`
    :`<div class="tko" data-q="${q.q}">${q.a.map(a=>`<button data-v="${a[0]}">${pt(a[0])}${same?'':`<small>${esc(H[a[0]])}</small>`}</button>`).join('')}</div>`;
  show('talk',`${back(ev?'חזרה לאירוע':'לדף הבית')}<h2>שיחה עם המטופל</h2>
    <div class="me"><span translate="no">${talkName(l)}${l==='he'?'':' · '+LG.names[l][0]}</span><button id="tkC">החלפת שפה</button></div>
    <div class="card">${TALK.open.map(row).join('')}</div>
    <h3 style="margin:0">שאלות</h3>
    ${TALK.q.map(q=>`<div class="card">${row(q.q)}${opt(q)}</div>`).join('')}
    <h3 style="margin:0">להגיד למטופל</h3><div class="card">${TALK.say.map(row).join('')}</div>
    <div class="card" id="tkS"></div>
    <button class="big" id="tkG">${ev?'להוסיף את התשובות לאירוע':'לפתוח אירוע עם התשובות'}</button>
    ${same?'':'<p class="small">התרגום לא נבדק על ידי דובר שפה. תשובה חשובה מוודאים שוב. שם של תרופה או של אלרגיה רושמים באירוע.</p>'}`);
  const has=()=>Object.keys(S.a).length;
  const paintT=()=>{
    $$('.tko button').forEach(b=>{const v=S.a[b.parentNode.dataset.q],on=Array.isArray(v)?v.includes(+b.dataset.v):v===+b.dataset.v;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
    $('#tkS').innerHTML='<h3>התשובות</h3>'+(has()?TALK.q.filter(q=>S.a[q.q]!=null).map(q=>{const v=S.a[q.q];return `<div class="sr tkr"><b>${esc(H[q.q])}</b><span>${q.age||q.scale?v:[].concat(v).map(i=>`<i>${esc(H[i])}</i>`).join(', ')}</span></div>`}).join(''):'<p class="small">עוד אין תשובות.</p>');
    $('#tkG').disabled=!has();
  };
  $('#bk').onclick=()=>{if(ev){event();return}if(!has()||confirm('לצאת? התשובות יימחקו.')){delete talks.new;home()}};
  $('#tkC').onclick=()=>talkPick(ev);
  $$('[data-say]').forEach(b=>b.onclick=()=>VOICE.start([{text:X[+b.dataset.say],l,label:H[+b.dataset.say],el:b.closest('.tkq')}]));
  $$('.tko button').forEach(b=>b.onclick=()=>{
    const k=b.parentNode.dataset.q,q=TALK.q.find(x=>x.q===+k),v=+b.dataset.v,o=S.a[k];
    if(q.many){let n=Array.isArray(o)?[...o]:[];n=n.includes(v)?n.filter(x=>x!==v):v===q.none?[v]:[...n.filter(x=>x!==q.none),v];if(n.length)S.a[k]=n;else delete S.a[k]}
    else if(o===v)delete S.a[k];else S.a[k]=v;
    paintT()});
  $('#tkA').oninput=e=>{const n=e.target.value=e.target.value.replace(/\D/g,'');if(n===''||+n>120)delete S.a[3];else S.a[3]=+n;paintT()};
  $('#tkG').onclick=()=>{
    if(ev){talkAdd(S);return}
    delete talks.new;cur=blank();talks[cur.id]=S;safety(()=>talkAdd(S));
  };
  paintT();
}
/* התשובות נכנסות לסיפור. הוספה חוזרת מחליפה את הקודמת. תשובות רקע נרשמות בנפרד, כדי שמחלה ישנה לא תקבע את סוג המקרה */
function talkAdd(S){
  const now=[],bg=[];
  for(const q of TALK.q){const v=S.a[q.q];if(v==null||q.age)continue;
    if(q.scale){now.push(`עוצמת כאב ${v} מתוך 10`);continue}
    for(const i of [].concat(v)){const t=q.a.find(a=>a[0]===i);if(t&&t[1]&&!(q.q===4&&i===23&&S.a[5]))(q.b?bg:now).push(t[1])}}
  const tx=(now.length?'מהשיחה עם המטופל: '+now.join(', ')+'.':'')+(now.length&&bg.length?'\n':'')+(bg.length?BGT+' '+bg.join(', ')+'.':'');
  const old=cur.talk||'',n=cur.note||'',at=old?n.indexOf(old):-1;
  const nn=at>=0?n.slice(0,at)+tx+n.slice(at+old.length):(n.trim()?n.replace(/\s+$/,'')+'\n':'')+tx;
  const v=cur.vitals[cur.vitals.length-1];if(v.from)v.from=at>=0&&at<v.from?Math.max(0,v.from+tx.length-old.length):Math.min(v.from,nn.length);
  cur.note=nn;cur.talk=tx;
  if(S.a[3]!=null){cur.age=S.a[3];cur.ageUnit='y';cur.manAge=true}
  event();storyIn();micUi('התשובות נוספו לסיפור. בודקים שהן נכונות.');
}

/* ---- צילום פצוע: התמונה נשארת בטלפון, הסריקה מציעה, החובש קובע ---- */
const SKEY='kabalat-metupal:scan';
function injury(){
  const e=cur;let ph=photos.find(p=>p.inj),run=0;
  show('injury',`${back('חזרה לאירוע')}<h2>צילום פצוע</h2>
    <div class="alert">דימום חזק, אין נשימה או אין הכרה? קודם מטפלים, אחר כך מצלמים.</div>
    <div class="row"><button class="btn acc" id="ic">${IC.cam} צילום</button><button class="btn" id="ig">מהגלריה</button></div>
    <input id="if1" type="file" accept="image/*" capture="environment" hidden><input id="if2" type="file" accept="image/*" hidden>
    <p class="small">מצלמים מקרוב, באור טוב, רק את הפציעה ובלי פנים. התמונה נשארת בטלפון ונמחקת בסיום האירוע. היא יוצאת רק אם שולחים אותה בוואטסאפ.</p>
    <div id="ip"></div><div id="is" role="status"></div>
    <div class="card"><h3>מה רואים?</h3><p class="small" id="it" style="margin:4px 0 0">בוחרים סוג פציעה, ומקבלים את הטיפול.</p><div class="cases" id="ik"></div></div>`);
  const draw=top=>{const t=top||[];
    $('#it').textContent=t.length?'הסריקה מציעה את המסומנים. זה ניחוש: בבדיקה שלנו היא פספסה בערך אחת מכל חמש פציעות. היא לא מזהה הכשה, עקיצה, נשיכה, קטיעה או פגיעת ראש, חזה ובטן. אתה קובע לפי מה שאתה רואה.':'בוחרים סוג פציעה, ומקבלים את הטיפול.';
    $('#ik').innerHTML=[...t.map(k=>PETZA.find(x=>x.k===k)),...PETZA.filter(x=>!t.includes(x.k))].map(x=>`<button data-k="${x.k}" class="${t.includes(x.k)?'sug':''}">${esc(x.t)}${t.includes(x.k)?'<small> הצעה</small>':''}</button>`).join('');
    $$('#ik button').forEach(b=>b.onclick=()=>injGuide(b.dataset.k))};
  const say=h=>{const s=$('#is');if(s)s.innerHTML=h};
  const scan=async()=>{
    if(!ph)return;const me=++run;
    if(!SCAN.able()){say('<p class="small">הטלפון הזה לא תומך בסריקה. בוחרים למטה מה רואים.</p>');return}
    if(!await SCAN.ready()){if(me!==run||here!=='injury')return;offer();return}
    say('<div class="alert w">סורק את התמונה…</div>');
    try{const r=await SCAN.run(ph.f);if(me!==run||here!=='injury')return;
      const t=scanPick(r);say(t.length?'':'<p class="small">הסריקה לא זיהתה פציעה ברורה. בוחרים למטה מה רואים.</p>');draw(t)}
    catch{if(me===run&&here==='injury')say('<p class="small">הסריקה לא הצליחה. בוחרים למטה מה רואים.</p>')}
  };
  const offer=()=>{
    if(localStorage.getItem(SKEY)==='no'){say('<button class="link" id="sy">הפעלת סריקה אוטומטית</button>');$('#sy').onclick=()=>{localStorage.removeItem(SKEY);offer()};return}
    say(`<div class="card"><h3>להפעיל סריקה?</h3><p class="small" style="margin:4px 0 12px">הטלפון ינחש מה סוג הפציעה. צריך הורדה חד־פעמית של ${SCAN.mb} מגה, ועדיף ברשת אלחוטית. אחר כך זה עובד גם בלי קליטה. התמונות לא נשלחות.</p>
      <div class="row"><button class="btn acc" id="sy">להוריד</button><button class="btn" id="sn">לא עכשיו</button></div></div>`);
    $('#sn').onclick=()=>{localStorage.setItem(SKEY,'no');offer()};
    $('#sy').onclick=async()=>{
      say('<div class="card"><h3>מוריד את הסריקה</h3><p class="small" style="margin:4px 0 8px">אפשר להמשיך לבחור ולטפל בינתיים.</p><progress id="sp" max="1" value="0" style="width:100%;height:18px"></progress></div>');
      try{await SCAN.get(v=>{const p=$('#sp');if(p)p.value=v});if(here==='injury')scan()}
      catch{if(here==='injury'){say('<div class="alert w">ההורדה לא הושלמה. בודקים קליטה ומקום פנוי בטלפון, ומנסים שוב.</div><button class="btn" id="sr" style="width:100%;margin-top:10px">לנסות שוב</button>');$('#sr').onclick=offer}}
    }};
  const pic=()=>{$('#ip').innerHTML=ph?`<img class="injp" src="${ph.url}" alt="תמונת הפציעה">`:''};
  const take=ev=>{const f=ev.target.files[0];ev.target.value='';if(!f)return;photos.filter(p=>p.inj).forEach(p=>URL.revokeObjectURL(p.url));photos=photos.filter(p=>!p.inj);ph={f,url:URL.createObjectURL(f),inj:1};photos.push(ph);pic();draw();scan()};
  $('#bk').onclick=event;$('#ic').onclick=()=>$('#if1').click();$('#ig').onclick=()=>$('#if2').click();$('#if1').onchange=$('#if2').onchange=take;
  pic();draw();scan();draft();
}
/* מציעים עד 3 סוגים. כשהכי סביר הוא "לא פציעה", לא מציעים כלום */
function scanPick(r){if(!r.length||r[0].k==='none')return [];const o=[];for(const x of r){for(const k of (SCANHEAD.m[x.k]||[]))if(!o.includes(k))o.push(k);if(o.length>=3)break}return o.slice(0,4)}
function injHtml(x){
  const m=x.m?{...MDA[x.m[0]][x.m[1]]}:x,card=(t,y)=>`<div class="card guide mda"><h3>${esc(t)}</h3><ol>${y.s.map(s=>`<li><span>${esc(s)}</span></li>`).join('')}</ol>${y.n?`<div class="stop">${esc(y.n)}</div>`:''}
    ${y.b?`<p class="src" style="margin:10px 0 0">ספר "רפואת חירום לחובש", עמודים ${y.b}</p>`:''}
    ${y.r?`<a class="src" target="_blank" rel="noopener" href="${esc(y.r[1])}">${esc(y.r[0])}</a>`:''}
    ${y.p?`<a class="src" target="_blank" rel="noopener" href="${MDA_URL}#page=${y.p}">אוגדן פרוטוקולים לחובשים, 2016, עמוד ${y.p}</a>`:''}
    ${y.u?`<a class="src" target="_blank" rel="noopener" href="${esc(encodeURI(MDA24_URL))}">אוגדן פרוטוקולים לנט"ן, אפריל 2024, עמוד ${y.u}</a>`:''}</div>`;
  return card('מה עושים',m)+(x.x?card(x.x.t,x.x):'')+(x.c==='הכשה או עקיצה'||x.c==='כוויה'?'':card('בכל פציעה: נפגע טראומה',MDA['פציעה ודימום'][0]));
}
function injGuide(k){
  const x=PETZA.find(y=>y.k===k),e=cur,ph=photos.find(p=>p.inj);
  e.note=((e.note||'').replace(/(^|\n)סוג הפציעה: [^\n]*/g,'').trim()+'\nסוג הפציעה: '+x.t).trim();if(!e.manCat){e.cat=x.c;e.manCat=true}store();draft();
  show('injGuide',`${back('לבחירת סוג הפציעה')}<h2>${esc(x.t)}</h2>${ph?`<img class="injp" src="${ph.url}" alt="תמונת הפציעה">`:''}${sayBtn()}${injHtml(x)}
    <div class="stop">התמונה לא מראה דימום פנימי או פגיעה בצוואר. בודקים הכרה, נשימה ודופק, ומחפשים עוד פציעות.</div>
    <div class="row"><a class="btn call" href="tel:1221">${IC.phone}<span>מוקד 1221</span></a><button class="btn" id="wa">${IC.wa} וואטסאפ</button></div>
    <button class="big" id="ev">${IC.heart} מדדים והמשך האירוע</button>`);
  sayBind(()=>speech());$('#bk').onclick=injury;$('#wa').onclick=()=>share(e);$('#ev').onclick=event;
  if(VOICE.auto)VOICE.start(speech());
}

/* ---- הנחיה ---- */
function mdaHtml(k){
  return (window.MDA[k]||[]).map(m=>`<div class="card guide mda"><h3>${esc(m.t||'מה עושים')}</h3>
    <ol>${m.s.map(x=>`<li><span>${esc(x)}</span></li>`).join('')}</ol>
    ${m.n?`<div class="stop">${esc(m.n)}</div>`:''}
    ${m.p?`<a class="src" target="_blank" rel="noopener" href="${MDA_URL}#page=${m.p}">אוגדן פרוטוקולים לחובשים, 2016, עמוד ${m.p}</a>`:''}
    ${m.u?`<a class="src" target="_blank" rel="noopener" href="${esc(encodeURI(MDA24_URL))}">${m.p?'עודכן לפי':''} אוגדן פרוטוקולים לנט"ן, אפריל 2024, עמוד ${m.u}</a>`:''}</div>`).join('');
}
function guideHtml(cat,kid){
  const k=kid?'החייאה-ילד':cat, g=GUIDE[k];
  return (mdaHtml(k)||mdaHtml('אחר'))+(g?`<details class="card guide" ${window.MDA[k]?'':'open'}><summary>דגשים ממאמרי איחוד הצלה</summary>
    <ol>${g.s.map(x=>`<li><span>${esc(x)}</span></li>`).join('')}</ol>${g.w?`<div class="stop">${esc(g.w)}</div>`:''}
    ${g.r.map(r=>`<a class="src" target="_blank" rel="noopener" href="${esc(encodeURI(SITE+r[2]))}">${esc(r[0])}<span>${esc(r[1])}</span></a>`).join('')}</details>`:'');
}
const askHtml=k=>{const g=GUIDE[k];return g&&g.a.length?`<div class="card guide"><h3>מה לשאול</h3><ul class="ask">${g.a.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:''};
const isKid=e=>{const y=years(e);return e.cat==='החייאה'&&y!=null&&y<13};
function alertHtml(e){
  const v=[...e.vitals].reverse().find(measured),f=v?flags(v,e):[],w=LANG.warns(e,years(e)),d=v?VIT.map(x=>[x[1].replace(' %',''),doubt(v,x[0])]).filter(x=>x[1]!=null):[];
  return (w.length?`<div class="alert" id="warn" role="alert">${w.map(x=>`<div>${esc(x)}</div>`).join('')}</div>`:'')
    +(d.length?`<div class="alert w" id="dbt">לבדוק מספרים:${d.map(x=>`<div>${esc(x[0])}: נשמע גם ${esc(x[1])}</div>`).join('')}</div>`:'')
    +(f.length?`<div class="alert ${f.some(x=>x.lv==='bad')?'':'w'}" id="flg">שים לב:${f.map(x=>`<div>• ${esc(x.tx)}</div>`).join('')}</div>`:'');
}
/* מה מקריאים: מה נקלט, אזהרות, ואז הטיפול שלב אחרי שלב */
function speech(e){
  LGX.flush();
  const L=[],q=$('#view'),card=q.querySelector('.mda');
  /* בהחייאה ובחנק אין זמן: ישר לטיפול */
  if(e&&!['החייאה','חנק'].includes(e.cat)){
    const a=anamOf(e),v=[...e.vitals].reverse().find(measured),g=n=>(a.rows.find(r=>r[0]===n)||[])[1];
    const t=[g('מטופל'),g('המקרה'),g('אלרגיות')&&g('אלרגיות')!=='נשללו'&&'אלרגיה: '+g('אלרגיות'),v&&vitTxt(v)].filter(Boolean);
    if(t.length)L.push({text:'קלטתי: '+t.join('. ')+'.',label:'מה נקלט',el:null});
    const d=q.querySelector('#dbt'),w=q.querySelector('#warn'),f=q.querySelector('#flg');
    if(d)L.push({text:d.innerText.replace(/\n/g,'. '),label:'לבדוק',el:d});
    if(w)L.push({text:'אזהרה. '+w.innerText.replace(/\n/g,'. '),label:'אזהרה',el:w});
    if(f)L.push({text:f.innerText.replace(/[•]/g,'').replace(/\n/g,'. '),label:'מדדים חריגים',el:f});
  }
  if(card){
    const li=[...card.querySelectorAll('ol li')];
    li.forEach((x,i)=>L.push({text:(i?'':'הטיפול. ')+'שלב '+(i+1)+'. '+x.innerText,label:'שלב '+(i+1)+' מתוך '+li.length,el:x,gap:1100}));
    const s=card.querySelector('.stop');if(s)L.push({text:'חשוב. '+s.innerText,label:'חשוב',el:s});
    if(q.querySelectorAll('.mda').length>1)L.push({text:'יש עוד הנחיות בהמשך המסך.',label:'סיום'});
  }
  return L;
}
const sayBtn=()=>`<div class="snd"><div class="seg" id="snd" role="group" aria-label="השמעת הטיפול"><button data-v="1">${IC.say} להשמיע</button><button data-v="0">${IC.mute} לא להשמיע</button></div>
  <button class="btn acc" id="say" style="width:100%">${IC.say} הקראת הטיפול מההתחלה</button></div>`;
/* הבחירה נשמרת בטלפון, ותקפה לכל אירוע עד שמשנים */
function sayBind(list){
  const ui=()=>{$$('#snd button').forEach(b=>{const on=VOICE.auto===(b.dataset.v==='1');b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});$('#say').classList.toggle('hidden',!VOICE.auto)};
  $$('#snd button').forEach(b=>b.onclick=()=>{const on=b.dataset.v==='1',was=VOICE.auto;VOICE.setAuto(on);ui();if(!on)VOICE.stop();else if(!was||VOICE.state==='off')VOICE.start(list())});
  $('#say').onclick=()=>VOICE.start(list());ui();
}
function guide(speak){
  speak=speak===true;
  const e=cur,kid=isKid(e);
  show('guide',`${back('חזרה לאירוע')}
    <h2>${e.cat&&e.cat!=='אחר'?esc(kid?'החייאת ילד או תינוק':e.cat):'גישה כללית'}</h2>
    ${e.cat?'':'<p class="sub">לא נבחר סוג מקרה, ולכן זו ההנחיה הכללית.</p>'}
    ${sayBtn()}
    ${alertHtml(e)}${e.cat==='החייאה'?METRO.html():''}${guideHtml(e.cat||'אחר',kid)}${drugsFor(e.cat)}${askHtml(kid?'החייאה-ילד':e.cat)}
    <div class="card"><h3>התייעצות עם רופא</h3><p class="small" style="margin:4px 0 12px">בוואטסאפ נפתחת הודעה מוכנה עם הסיפור והמדדים. בוחרים למי, ושולחים.</p>
      <div class="row"><a class="btn acc" href="tel:1221">${IC.phone} מוקד 1221</a><button class="btn" id="wa">${IC.wa} וואטסאפ</button></div>
      <div class="row" style="margin-top:10px">${dial('police','משטרה 100')}${dial('fire','כבאות 102')}</div></div>
    <div class="row"><button class="btn" id="more">${IC.heart} מדידה נוספת</button><button class="btn" id="sum">${IC.list} סיום וסיכום</button></div>
    <button class="btn" id="pry" style="flex:none">${IC.candle} תפילה ליציאת נשמה</button>`);$('#pry').onclick=prayer;
  store();draft();if(e.cat==='החייאה')METRO.bind();
  LANG.warns(e,years(e)).forEach(w=>{const n=['אספירין','ניטרטים'].find(x=>w.startsWith('לא נותנים '+x));if(!n)return;
    $$('.mda ol li>span').forEach(x=>{if(x.textContent.includes(n)){const b=document.createElement('b');b.className='no';b.textContent=' אצל המטופל הזה: '+w+'.';x.appendChild(b)}})});
  sayBind(()=>speech(e));dialBind(e,()=>{store();draft()});
  if(speak&&VOICE.auto)VOICE.start(speech(e));
  $('#bk').onclick=event;$('#wa').onclick=()=>share(e);$('#more').onclick=()=>more(e);$('#sum').onclick=()=>summary();
}
function more(e){
  const l=e.vitals[e.vitals.length-1];
  if(measured(l))e.vitals.push({t:Date.now(),from:(e.note||'').length});else l.t=Date.now();
  event();
}
/* ---- סיכום ---- */
function ageTxt(e){if(e.age==null)return 'גיל לא ידוע';const p=e.sex==='נ'?'בת ':'בן ';return e.ageUnit==='m'?p+e.age+' חודשים':p+e.age}
function shareText(e){
  const L=['*סיכום אירוע* · '+fmtDate(e.t)+' '+fmtTime(e.t),ageTxt(e)+(e.sex?' · '+(e.sex==='ז'?'זכר':'נקבה'):''),'המקרה: '+(e.cat||'לא צוין')];
  anamOf(e).rows.filter(r=>r[0]!=='מטופל').forEach(r=>{if(r[0]!=='המקרה')L.push(r[0]+': '+r[1]);else if(r[1]!==e.cat)L[2]='המקרה: '+r[1]});
  if(callsTx(e))L.push('נלחץ חיוג: '+callsTx(e));
  if(e.note&&e.note.trim())L.push('מה שנאמר: '+e.note.trim());
  e.vitals.forEach((v,i)=>{
    const p=VIT.filter(x=>x[2](v)!=null).map(x=>x[1].replace(' %','')+' '+x[2](v)+(x[0]==='spo2'?'%':''));
    L.push('',(e.vitals.length>1?'מדידה '+(i+1)+' ':'מדדים ')+'('+fmtTime(v.t)+'): '+(p.join(' · ')||'לא נמדדו'));
    const f=flags(v,e);if(f.length)L.push('חריג: '+f.map(x=>x.tx).join(', '));
  });
  return L.join('\n');
}
async function share(e){
  const text=shareText(e),files=photos.map((p,i)=>new File([p.f],'photo-'+(i+1)+'.jpg',{type:p.f.type||'image/jpeg'}));
  if(files.length&&navigator.canShare&&navigator.canShare({files,text})){try{await navigator.share({files,text});return}catch(x){if(x.name==='AbortError')return}}
  window.open('https://wa.me/?text='+encodeURIComponent(text),'_blank','noopener');
}
function evHtml(e){return `<div class="card"><div class="sr"><b>תאריך</b><span>${fmtDate(e.t)} ${fmtTime(e.t)}</span></div>
      <div class="sr"><b>מטופל</b><span>${ageTxt(e)}${e.sex?' · '+(e.sex==='ז'?'זכר':'נקבה'):''}</span></div>
      <div class="sr"><b>המקרה</b><span>${esc(e.cat||'לא צוין')}</span></div>
      ${callsTx(e)?`<div class="sr"><b>נלחץ חיוג</b><span>${callsTx(e)}</span></div>`:''}
      ${e.note?`<div class="sr" style="display:block"><b>מה שנאמר</b><br><span translate="no" dir="auto" style="white-space:pre-wrap">${esc(e.note)}</span></div>`:''}</div>
    ${anamOf(e).rows.length>2?`<div class="card">${anamHtml(e)}</div>`:''}
    ${e.vitals.map((v,i)=>`<div class="card"><h3>${e.vitals.length>1?'מדידה '+(i+1):'מדדים'} · ${fmtTime(v.t)}</h3>
      ${VIT.filter(x=>x[2](v)!=null).map(x=>{const f=x[3](v,e);return `<div class="sr"><b>${x[1]}</b><span class="${f?f.lv:''}">${x[2](v)}${f&&f.lv!=='ok'?' · '+esc(f.tx):''}</span></div>`}).join('')||'<p class="small">לא נמדדו</p>'}</div>`).join('')}`}
function summary(fromHistory){
  const e=cur;if(!fromHistory)store();
  show('summary',`${back(fromHistory?'לכל האירועים':'חזרה להנחיה')}<h2>סיכום אירוע</h2>
    ${fromHistory||e.noHosen?'':`<div class="card" id="hz"><h3>צריך חוסן?</h3><p class="small" style="margin:4px 0 12px">סיוע נפשי ראשוני למשפחה, לעדים או לצוות אחרי אירוע קשה. החיוג הוא למוקד 1221, ומבקשים את יחידת החוסן.</p>
      <div class="row">${dial('hosen','כן, לחייג','acc')}<button class="btn" id="hzNo">לא צריך</button></div></div>`}
    ${e.rv?`<div class="alert w"><b>הערה מהמנהל</b><div translate="no" dir="auto" style="white-space:pre-wrap">${esc(e.rv)}</div></div>`:''}
    ${evHtml(e)}
    <div class="card"><h3>ההנחיה התאימה למקרה?</h3><p class="small">המנהל רואה את התשובה, כדי לשפר.</p>
      <div class="seg" id="fbS" style="margin-top:8px"><button data-v="1">כן</button><button data-v="0">לא</button></div>
      <textarea id="fbT" style="min-height:76px;margin-top:10px" maxlength="1000" aria-label="מה לשפר" placeholder="מה היה חסר או לא מדויק?"></textarea></div>
    <button class="big" id="wa">${IC.wa} שליחה בוואטסאפ</button>
    <div class="row"><button class="btn" id="copy">העתקה</button><button class="btn" id="more">מדידה נוספת</button></div>
    <div class="row"><button class="btn" id="g">ההנחיה</button><button class="btn" id="done">לדף הבית</button></div>
    <p class="small">סימון המדדים לפי טווחים כלליים לגיל, לעזרה בלבד.</p>
    <button class="link" id="del">מחיקת האירוע</button>`);
  if(!fromHistory)draft();
  dialBind(e,()=>{store();if(!fromHistory)draft()});if($('#hzNo'))$('#hzNo').onclick=()=>{e.noHosen=true;store();draft();$('#hz').remove()};
  $('#bk').onclick=fromHistory?history:guide;$('#g').onclick=guide;$('#more').onclick=()=>more(e);$('#done').onclick=home;
  $('#wa').onclick=()=>share(e);
  $('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(shareText(e));$('#copy').textContent='הועתק'}catch{$('#copy').textContent='לא הצליח להעתיק'}};
  $('#del').onclick=()=>removeEvent(e.id);
  const fb=()=>{$$('#fbS button').forEach(b=>{const on=!!e.fb&&e.fb.ok===(b.dataset.v==='1');b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)})};
  $('#fbT').value=e.fb&&e.fb.tx||'';fb();
  $$('#fbS button').forEach(b=>b.onclick=()=>{e.fb={ok:b.dataset.v==='1',tx:$('#fbT').value.trim()};store();fb()});
  $('#fbT').onchange=x=>{e.fb={ok:e.fb?e.fb.ok:null,tx:x.target.value.trim()};store()};
}

/* ---- פרוטוקולים בלי אירוע ---- */
function protocols(){
  cur=null;
  const names=[...CASES.filter(c=>c!=='אחר')];names.splice(5,0,'החייאה-ילד');names.unshift('אחר');
  const nm=k=>k==='אחר'?'גישה כללית לכל מטופל':k==='החייאה-ילד'?'החייאת ילד או תינוק':k;
  show('protocols',`${back('לדף הבית')}<h2>פרוטוקולים</h2><input class="search" id="q" type="search" placeholder="חיפוש מקרה או טיפול" aria-label="חיפוש פרוטוקול"><div id="pl"></div>`);
  $('#bk').onclick=home;
  const draw=()=>{const q=$('#q').value.trim();
    const L=names.filter(k=>!q||(nm(k)+JSON.stringify(window.MDA[k]||'')+JSON.stringify((GUIDE[k]||{}).s||'')).includes(q)||LGX.find([nm(k),window.MDA[k],(GUIDE[k]||{}).s],q));
    $('#pl').innerHTML=L.map(k=>`<button class="it" data-k="${esc(k)}"><span class="t"><b>${esc(nm(k))}</b>${(window.MDA[k]||[]).length>1?`<span>${esc(MDA[k].map(m=>m.t).filter(Boolean).join(' · '))}</span>`:''}</span>${IC.next}</button>`).join('')||'<div class="empty">לא נמצא</div>';
    $$('#pl .it').forEach(b=>b.onclick=()=>{const k=b.dataset.k;show('protocol',`${back('לכל הפרוטוקולים')}<h2>${esc(nm(k))}</h2>${sayBtn()}${k.startsWith('החייאה')?METRO.html():''}${guideHtml(k==='החייאה-ילד'?'החייאה':k,k==='החייאה-ילד')}${drugsFor(k)}${askHtml(k)}`);if(k.startsWith('החייאה'))METRO.bind();sayBind(()=>speech());$('#bk').onclick=protocols})};
  $('#q').oninput=draw;draw();
}

/* ---- תרופות ומטרונום ---- */
const li=a=>`<ul>${a.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
const drugHtml=d=>`<details class="drug"><summary>${esc(d.n)}<small class="${d.g.includes('רק')?'h':''}">${esc(d.g)}</small></summary>
  <p class="small">${esc(d.l)}</p><p style="margin:4px 0 10px"><b>למה:</b> ${esc(d.i)}</p>
  <div class="dose"><b>מבוגר</b><span>${esc(d.a)}</span></div><div class="dose"><b>ילד</b><span>${esc(d.k)}</span></div>
  <div class="stop"><h4>מתי לא נותנים</h4>${li(d.x)}</div>
  <h4>דגשים</h4>${li(d.d)}${d.h?`<h4>מתחיל להשפיע</h4><p>${esc(d.h)}</p>`:''}${d.e?`<h4>תופעות לוואי</h4><p>${esc(d.e)}</p>`:''}
  <a class="src" target="_blank" rel="noopener" href="${MDA_URL}#page=${d.p}">אוגדן פרוטוקולים לחובשים, 2016, עמוד ${d.p}</a>
  <a class="src" target="_blank" rel="noopener" href="${esc(encodeURI(MDA24_URL))}">אוגדן פרוטוקולים לנט"ן, אפריל 2024, עמוד ${d.u}</a></details>`;
function drugsFor(k){const L=DRUGS.filter(d=>d.c.includes(k));return L.length?`<div class="card"><h3>תרופות למקרה הזה</h3>${L.map(drugHtml).join('')}</div>`:''}
function drugs(){
  cur=null;
  show('drugs',`${back('לדף הבית')}<h2>תרופות</h2><p class="sub">מה חובש נותן, מה הוא רק עוזר לקחת, וכמה.</p>
    <input class="search" id="q" type="search" placeholder="חיפוש תרופה או מצב" aria-label="חיפוש תרופה"><div class="card" id="dl"></div>
    <p class="small">לפני כל תרופה: לשאול על אלרגיות, לבדוק תוקף, ולרשום שעה ומינון. בכל ספק מתייעצים עם המוקד הרפואי. הסמכויות בארגון שלך קובעות.</p>`);
  $('#bk').onclick=home;
  const draw=()=>{const q=$('#q').value.trim().toLowerCase();$('#dl').innerHTML=DRUGS.filter(d=>!q||[d.n,d.l,d.i,d.c].join(' ').toLowerCase().includes(q)||LGX.find([d.n,d.l,d.i,d.c],q)).map(drugHtml).join('')||'<div class="empty">לא נמצאה תרופה כזאת</div>'};
  $('#q').oninput=draw;draw();
}
function metronome(){
  cur=null;show('metronome',`${back('לדף הבית')}${METRO.html()}<div class="card guide"><h3>תזכורת</h3><ol>${['לחץ במרכז החזה. מבוגר: 5–6 ס"מ. ילד: שליש מעומק החזה','לתת לחזה לחזור עד הסוף בין לחיצה ללחיצה','לא מפסיקים לעסות, חוץ מהנשמות, בדיקת דופק ושוק','דפיברילטור בהקדם. מיד אחרי שוק חוזרים לעסות'].map(x=>`<li><span>${esc(x)}</span></li>`).join('')}</ol></div>`);
  $('#bk').onclick=home;METRO.bind();
}

/* ---- תפילה. הנוסח: שולחן ערוך יורה דעה שלח, ב. הסדר: גשר החיים, פרק ב ---- */
const TEH=`שִׁיר לַמַּעֲלוֹת אֶשָּׂא עֵינַי אֶל־הֶהָרִים מֵאַיִן יָבֹא עֶזְרִי.
עֶזְרִי מֵעִם ה' עֹשֵׂה שָׁמַיִם וָאָרֶץ.
אַל־יִתֵּן לַמּוֹט רַגְלֶךָ אַל־יָנוּם שֹׁמְרֶךָ.
הִנֵּה לֹא־יָנוּם וְלֹא יִישָׁן שׁוֹמֵר יִשְׂרָאֵל.
ה' שֹׁמְרֶךָ ה' צִלְּךָ עַל־יַד יְמִינֶךָ.
יוֹמָם הַשֶּׁמֶשׁ לֹא־יַכֶּכָּה וְיָרֵחַ בַּלָּיְלָה.
ה' יִשְׁמָרְךָ מִכָּל־רָע יִשְׁמֹר אֶת־נַפְשֶׁךָ.
ה' יִשְׁמָר־צֵאתְךָ וּבוֹאֶךָ מֵעַתָּה וְעַד־עוֹלָם.`;
function prayer(){
  const e=cur;
  show('prayer',`${back(e?'חזרה להנחיה':'לדף הבית')}<h2>תפילה ליציאת נשמה</h2>
    <div class="alert w">הטיפול קודם לתפילה. ממשיכים לטפל עד שרופא קובע אחרת. אומרים ליהודי, אם הוא או המשפחה רוצים בכך.</div>
    <button class="btn acc" id="shma" style="flex:none">אין זמן? ישר לשמע ישראל</button>
    <div class="card pray"><h3>וידוי, יחד עם המטופל</h3><p class="small">בשקט ובעדינות, כמה מילים בכל פעם, והוא חוזר אחריך. אם הוא לא יכול לדבר, הוא אומר בלב. כדי לא להבהיל אומרים לו: הרבה אמרו וידוי והחלימו.</p>
      <p class="tx">מודה אני לפניך, ה' אלוהיי ואלוהי אבותיי, שרפואתי ומיתתי בידך.</p>
      <p class="tx">יהי רצון מלפניך שתרפאני רפואה שלמה.</p>
      <p class="tx">ואם אמות, תהא מיתתי כפרה על כל חטאים ועוונות ופשעים שחטאתי ושעוויתי ושפשעתי לפניך.</p>
      <p class="tx">ותן חלקי בגן עדן, וזכני לעולם הבא הצפון לצדיקים.</p></div>
    <div class="card pray"><h3>אם יש זמן: תהלים קכ"א</h3>${TEH.split('\n').map(x=>`<p class="tx">${x}</p>`).join('')}</div>
    <div class="card pray hot"><h3>ברגע יציאת הנשמה</h3><p class="small">משתדלים ש"שמע ישראל" ייאמר ברגע עצמו. אם המטופל ממשיך לנשום, אומרים שוב.</p>
      <p class="tx"><b>פעם אחת</b>שמע ישראל, ה' אלוהינו, ה' אחד.</p>
      <p class="tx"><b>3 פעמים, בלחש</b>ברוך שם כבוד מלכותו לעולם ועד.</p>
      <p class="tx"><b>7 פעמים</b>ה' הוא האלוהים.</p>
      <p class="tx"><b>פעם אחת</b>ה' מלך, ה' מלך, ה' ימלוך לעולם ועד.</p></div>
    <p class="small">במקום ה' אומרים את השם, כמו בסידור. נוסח הווידוי מהשולחן ערוך, יורה דעה, סימן של"ח. הסדר לפי הספר "גשר החיים". יש מנהגים שונים, ובשאלה פונים לרב.</p>`);
  $('#bk').onclick=e?()=>guide():home;$('#shma').onclick=()=>$('.pray.hot').scrollIntoView({block:'center'});
}

/* ---- ספרייה ---- */
function library(){
  cur=null;const cats=[...new Set(LIB.map(x=>x[3]))];let c='';
  show('library',`${back('לדף הבית')}<h2>ספריית הרפואה</h2>
    <p class="sub">${LIB.length} מאמרים מאתר איחוד הצלה, ופרוטוקולים וספרי רפואת חירום. לקריאה צריך אינטרנט.</p>
    <input class="search" id="q" type="search" placeholder="חיפוש נושא" aria-label="חיפוש בספרייה">
    <div class="chips" id="chips"></div><div class="lib" id="lib"></div>`);
  $('#bk').onclick=home;
  const draw=()=>{
    const q=$('#q').value.trim();
    $('#chips').innerHTML=['',...cats].map(x=>`<button data-c="${esc(x)}" class="${x===c?'on':''}">${esc(x||'הכל')}</button>`).join('');
    $$('#chips button').forEach(b=>b.onclick=()=>{c=b.dataset.c;const l=$('#chips').scrollLeft;draw();$('#chips').scrollLeft=l});
    const L=LIB.filter(x=>(!c||x[3]===c)&&(!q||(x[0]+' '+x[3]).includes(q))), D=c?[]:DOCS.filter(x=>!q||(x[0]+' '+x[1]).includes(q));
    const a=(h,t,s)=>`<a target="_blank" rel="noopener" href="${esc(encodeURI(h))}">${esc(t)}<span>${esc(s)}</span></a>`;
    $('#lib').innerHTML=(D.length?`<h3>פרוטוקולים וספרים (${D.length})</h3>`+D.map(x=>a(x[2],x[0],x[1])).join(''):'')+
      cats.map(k=>{const r=L.filter(x=>x[3]===k);return r.length?`<h3>${esc(k)} (${r.length})</h3>`+r.map(x=>a(SITE+x[4],x[0],x[1])).join(''):''}).join('')||'<div class="empty">לא נמצא מאמר כזה</div>';
  };
  $('#q').oninput=draw;draw();
}

/* ---- היסטוריה ---- */
/* ---- הוצאה: מה שמוצג ברשימה הוא מה שיוצא ---- */
const outUi=n=>{$('#csv').disabled=$('#waL').disabled=!n;$('#outN').textContent=n?(n===1?'יוצא האירוע שמוצג למטה.':`יוצאים ${n} האירועים שמוצגים למטה. חיפוש מצמצם את הרשימה.`):''};
function listText(L,who){
  const out=[`*${L.length===1?'אירוע אחד':L.length+' אירועים'}* · פרוטוקול יד ביד לחובש`];let len=out[0].length,k=0;
  for(const e of L){
    const v=e.vitals[e.vitals.length-1],p=VIT.filter(x=>x[2](v)!=null).map(x=>x[1].replace(' %','')+' '+x[2](v)+(x[0]==='spo2'?'%':'')),f=flags(v,e);
    const t=[`*${fmtDate(e.t)} ${fmtTime(e.t)}* · ${e.cat||'מקרה לא צוין'}`,(who?who(e)+' · ':'')+ageTxt(e)+(e.sex?' · '+(e.sex==='ז'?'זכר':'נקבה'):''),p.length?'מדדים: '+p.join(' · '):'מדדים: לא נמדדו',f.length?'חריג: '+f.map(x=>x.tx).join(', '):''].filter(Boolean).join('\n');
    if(k&&len+t.length>3500)break;out.push(t);len+=t.length;k++;
  }
  if(k<L.length)out.push(`ועוד ${L.length-k} אירועים. הרשימה המלאה נמצאת בייצוא לאקסל.`);
  return out.join('\n\n');
}
const sendList=(L,who)=>window.open('https://wa.me/?text='+encodeURIComponent(L.length===1&&!who?shareText(L[0]):listText(L,who)),'_blank','noopener');
function history(){
  cur=null;dropPhotos();draftClear();
  show('history',`${back('לדף הבית')}<h2>אירועים קודמים</h2><p class="small" id="sync" role="status">${syncTx()}</p>
    <input class="search" id="q" type="search" placeholder="חיפוש לפי מקרה, גיל או פירוט" aria-label="חיפוש אירוע">
    <div class="row"><button class="btn" id="csv">${IC.list} ייצוא לאקסל</button><button class="btn" id="waL">${IC.wa} שליחה בוואטסאפ</button></div><p class="small" id="outN" role="status"></p><div id="list"></div>`);
  const found=()=>{const q=$('#q').value.trim();return load().filter(e=>!q||[e.cat,e.note,ageTxt(e),fmtDate(e.t)].join(' ').includes(q)||LGX.find([e.cat,ageTxt(e)],q))};
  const draw=()=>{
    const q=$('#q').value.trim(), all=found();outUi(all.length);
    $('#list').innerHTML=all.length?all.map(e=>`<button class="it" data-id="${e.id}"><span class="bar ${worst(e)}"></span>
      <span class="t"><b>${esc(e.cat||'מקרה לא צוין')}</b><span>${ageTxt(e)} · ${fmtDate(e.t)} ${fmtTime(e.t)}</span>${e.rv?'<span style="color:var(--or2);font-weight:700">יש הערה מהמנהל</span>':''}</span>${IC.next}</button>`).join('')
      :`<div class="empty">${q?'לא נמצא אירוע כזה':'עוד אין אירועים שמורים'}</div>`;
    $$('#list .it').forEach(b=>b.onclick=()=>{cur=load().find(x=>x.id===b.dataset.id);summary(true)});
  };
  $('#q').oninput=draw;draw();$('#csv').onclick=()=>exportCsv(found());$('#waL').onclick=()=>sendList(found());$('#bk').onclick=home;
}
function csvText(list=load(),who){
  const rows=[['תאריך','שעה','גיל','מין','מקרה','הסיפור','מדידה','דופק','סטורציה','לחץ עליון','לחץ תחתון','נשימות','סוכר','GCS','חריגים','ההנחיה התאימה','מה לשפר','הערת מנהל','נלחץ חיוג',...(who?['חובש']:[])]];
  list.forEach(e=>e.vitals.forEach((v,i)=>rows.push([fmtDate(e.t),fmtTime(v.t),ageTxt(e),e.sex,e.cat,e.note,i+1,v.hr,v.spo2,v.sys,v.dia,v.rr,v.glu,v.gcs,flags(v,e).map(f=>f.tx).join('; '),e.fb&&e.fb.ok!=null?(e.fb.ok?'כן':'לא'):'',e.fb&&e.fb.tx,e.rv,callsTx(e),...(who?[who(e)]:[])])));
  const cell=c=>{let s=String(c??'');if(/^[=+\-@]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"'};
  return '\ufeff'+rows.map(r=>r.map(cell).join(',')).join('\r\n');
}
function exportCsv(list,who){
  const a=document.createElement('a'),d=new Date();a.href=URL.createObjectURL(new Blob([csvText(list,who)],{type:'text/csv;charset=utf-8'}));
  a.download='אירועים-'+d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())+'.csv';a.click();
}
function removeEvent(id){
  const all=load(), idx=all.findIndex(x=>x.id===id);if(idx<0){home();return}
  const [gone]=all.splice(idx,1);save(all);CLOUD.mark(id,'del');history();$$('.toast').forEach(t=>t.remove());
  const t=document.createElement('div');t.className='toast';t.innerHTML='האירוע נמחק <button>ביטול</button>';document.body.appendChild(t);
  t.querySelector('button').onclick=()=>{const a=load();a.splice(idx,0,gone);save(a);CLOUD.mark(gone.id,'put');t.remove();history()};
  clearTimeout(undoT);undoT=setTimeout(()=>t.remove(),6000);
}

/* ---- כניסה ---- */
const ADM=!!window.ADMIN_PAGE;
const MSG={medic:'החשבון הזה הוא של חובש. לדף הניהול נכנסים רק עם חשבון מנהל.',none:'השם או קוד הכונן לא נכונים.',slow:'יותר מדי ניסיונות. לנסות שוב בעוד רבע שעה.',net:'אין חיבור לאינטרנט. בכניסה הראשונה צריך קליטה.',err:'הענן לא עונה כרגע. לנסות שוב בעוד רגע.',bad:'חסר פרט או שהוא לא תקין.',taken:'השם הזה כבר קיים.',used:'הקישור הזה כבר נוצל או לא תקין.',out:'צריך להיכנס מחדש.',no:'אין הרשאה.',ban:'ההרשמה מהטלפון הזה נחסמה על ידי המנהל.',many:'נשמרו יותר מדי אירועים היום.'};
const msg=j=>MSG[j.state]||MSG.err;
const syncTx=()=>{const n=CLOUD.pending();return n?`${n===1?'אירוע אחד מחכה':n+' אירועים מחכים'} לעלות לענן. זה יקרה לבד כשתהיה קליטה.`:'הכל שמור בענן. אתה והמנהל רואים את האירועים.'};
const fld=(id,tx,at)=>`<label class="fld">${tx}<input class="search" id="${id}" ${at}></label>`;
const PRIV=`<details><summary>מה נשמר ומי רואה</summary><p class="small" style="margin-top:6px">נשמרים בענן: השם שלך, גיל ומין של המטופל, סוג המקרה, מה שנאמר, המדדים, המשוב שלך והערות המנהל. המנהל רואה את כל האירועים. חובשים אחרים לא רואים. תמונות לא נשמרות. סריקת פציעה נעשית בתוך הטלפון, והתמונה לא נשלחת. לא אומרים ולא כותבים שם, תעודת זהות, כתובת או טלפון של מטופל. מספרים ארוכים נמחקים לבד, אבל שמות לא. נשמר גם מספר אקראי של הטלפון, כדי שהמנהל יוכל לחסום. המנהל מקבל התראה עם השם שלך כשאתה נכנס. למחיקת מידע פונים למנהל.</p></details>`;
function login(neu=location.hash==='#konan'){
  cur=null;const tok=(location.hash.match(/^#setup=([\w-]{20,80})$/)||[])[1];neu=neu===true&&!ADM&&!tok;
  if(!ADM&&!tok)mode(false);
  show('login',`${tok||ADM?'':`<button class="big" id="lay">${IC.heart} עזרה ראשונה בבית, בלי קוד</button><p class="sub or">או כניסה לחובשים</p>`}<div><p class="hero">${tok?'פתיחת חשבון <em>מנהל.</em>':ADM?'כניסת <em>מנהל.</em>':neu?'הרשמת <em>כונן חדש.</em>':'כניסה <em>לחובשים.</em>'}</p>
    <p class="sub" style="margin-top:8px">${tok?'בוחרים שם, קוד כונן וסיסמה. הקישור עובד פעם אחת.':ADM?'שם, קוד כונן וסיסמת המנהל.':neu?'כותבים שם מלא וקוד כונן, ומתחילים. נרשמים פעם אחת, והטלפון זוכר.':'השם וקוד הכונן שנרשמת איתם. נכנסים פעם אחת, והטלפון זוכר.'}</p></div>${tok||ADM?'':`<div class="seg" id="nw" role="group" aria-label="כניסה או הרשמה"><button data-v="0" class="${neu?'':'on'}" aria-pressed="${!neu}">כניסה</button><button data-v="1" class="${neu?'on':''}" aria-pressed="${neu}">כונן חדש</button></div>`}
    <form class="form" id="lf">${fld('ln',neu?'שם מלא':'שם משתמש','autocomplete="username" maxlength="40" required')}
      ${fld('lc','קוד כונן','inputmode="numeric" pattern="[0-9]{2,10}" maxlength="10" autocomplete="off" required')}
      <div id="lpw" class="${tok||ADM?'':'hidden'}">${fld('lp',tok?'סיסמה, לפחות 10 תווים':'סיסמת מנהל',`type="password" maxlength="72" ${tok?'minlength="10" required autocomplete="new-password"':'autocomplete="current-password"'}`)}</div>
      <p class="alert hidden" id="le" role="alert"></p>
      <button class="big" id="lb">${tok?'פתיחת החשבון':neu?'הרשמה וכניסה':'כניסה'}</button>${neu?'<p class="small">המנהל רואה את האירועים שתשמור, לבקרה ולשיפור. לא רושמים פרטים מזהים של מטופל.</p>':''}</form>${PRIV}
    <p class="small">${ADM||neu?'':'שכחת את הקוד? לפנות למנהל. '}כלי עזר פרטי, לא אפליקציה רשמית.</p>`);
  if($('#lay'))$('#lay').onclick=house;
  $('#lf').onsubmit=async ev=>{
    ev.preventDefault();const b=$('#lb'),e=$('#le');b.disabled=true;e.classList.add('hidden');
    const p={name:$('#ln').value,code:$('#lc').value,pass:$('#lp').value};
    const j=tok?await CLOUD.setup({...p,setup:tok}):neu?await CLOUD.join(p):await CLOUD.login(p);
    if(here!=='login')return;b.disabled=false;
    if(j.state==='ok'&&ADM&&j.role!=='admin'){await CLOUD.logout();j.state='medic'}
    if(j.state==='ok'){if(tok||location.hash==='#konan')window.history.replaceState(null,'',location.pathname);boot(true);return}
    if(j.state==='pass'){$('#lpw').classList.remove('hidden');$('#lp').focus();return}
    e.textContent=neu&&j.state==='taken'?'השם הזה כבר רשום. זה אתה? לוחצים למעלה על "כניסה". אם לא, להוסיף עוד שם או אות.':msg(j);e.classList.remove('hidden');
  };
  $$('#nw button').forEach(b=>b.onclick=()=>{const a=$('#ln').value,c=$('#lc').value;login(b.dataset.v==='1');$('#ln').value=a;$('#lc').value=c});
}
async function bye(){
  const n=ADM?0:CLOUD.pending();
  if(!confirm(n?`${n} אירועים עוד לא עלו לענן. הם יישמרו בטלפון ויעלו כשתיכנס שוב. לצאת?`:'לצאת מהחשבון?'))return;
  if(ADM)await pushOff().catch(()=>{});
  await CLOUD.logout();login();
}
/* אירועים מלפני הכניסה: עולים לענן רק אם אישרו */
function adopt(){
  const L=CLOUD.legacy;let old=[];try{old=JSON.parse(localStorage.getItem(L))||[]}catch{}
  if(!old.length||localStorage.getItem(L+':asked'))return;
  if(confirm(`בטלפון הזה שמורים ${old.length} אירועים מלפני הכניסה. להעלות אותם לענן, לחשבון שלך? המנהל יראה אותם.`)){
    const a=load();save([...a,...old.filter(x=>!a.some(y=>y.id===x.id))].sort((x,y)=>y.t-x.t));old.forEach(x=>CLOUD.mark(x.id,'put'));localStorage.removeItem(L);
  }else localStorage.setItem(L+':asked','1');
}
function boot(fresh){
  const h=location.hash;if(!ADM&&h.startsWith('#setup=')){location.replace('nihul.html'+h);return}
  if(!ADM&&h==='#bayit'&&(!CLOUD.me||CLOUD.out)){house();return}
  if(!CLOUD.me||h.startsWith('#setup=')){if(!ADM&&!CLOUD.me&&lay()&&h!=='#konan')house();else login();return}
  if(!ADM)setLay(false);
  if(ADM){admin();return}
  KEY=CLOUD.key();
  if(fresh||localStorage.getItem(CLOUD.legacy))adopt();
  let d=null;try{d=JSON.parse(localStorage.getItem(KEY+':draft'))}catch{}
  if(d&&d.cur&&Date.now()-d.cur.t<6*3600e3){cur=d.cur;d.here==='guide'?guide():d.here==='summary'?summary():d.here==='safety'?safety():d.here==='services'?services():event()}else home();
  CLOUD.onchange=()=>{ // לא מפריעים באמצע אירוע
    if(CLOUD.out&&['home','history'].includes(here)){login();return}
    if(here==='history'&&!$('#q').value){const s=$('#sync');if(s)s.textContent=syncTx();$('#q').oninput()}
    if(here==='home'&&$('#hist'))$('#hist').innerHTML=`${IC.list} אירועים (${load().length})`;
  };
  CLOUD.flush();CLOUD.pull();
}

/* ---- מנהל ---- */
let A=null, tab='all', fU='', fN=false;
const nameOf=e=>{const u=A.users.find(x=>x.id===e.u);return u?u.name:'חובש שנמחק'};
/* התראות למנהל: מופעלות פעם אחת בכל מכשיר. השליחה מהענן, גם כשהדף סגור */
const VAPID='BDekGlFBYOrVRDIN8m68xq4_ZDpW2TSqQ1SyTdi08dIIyqpyJgII-6IjiWFY3i1wxv5HbbPWGla6F02kjuPJW_c', PK='kabalat-metupal:pushk';
const pushOk='serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
const pushSub=async()=>{if(!pushOk)return null;const r=await navigator.serviceWorker.getRegistration();return r?r.pushManager.getSubscription():null};
const pushKind=()=>{try{return localStorage.getItem(PK)==='new'?'new':'all'}catch{return 'all'}};
const pushSave=s=>{const j=s.toJSON();return CLOUD.call('push',{endpoint:j.endpoint,keys:j.keys,kinds:pushKind()})};
async function pushOff(){const s=await pushSub();if(s){await CLOUD.call('unpush',{endpoint:s.endpoint});await s.unsubscribe()}}
async function pushCard(note=''){
  const s=await pushSub().catch(()=>null),box=$('#pc');if(!box)return;
  const on=s&&Notification.permission==='granted',ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
  box.innerHTML=`<div class="card form push"><h3>${IC.ring} התראה כשכונן נכנס</h3>${!pushOk?`<p>${ios?'באייפון צריך קודם: כפתור השיתוף בספארי, "הוספה למסך הבית", ואז לפתוח את הניהול מהסמל החדש.':'הדפדפן הזה לא תומך בהתראות. לפתוח בכרום.'}</p>`
    :on?`<p>פועלות במכשיר הזה, גם כשהדף סגור.</p><div class="seg" id="pk" role="group" aria-label="על מה להתריע"><button data-k="all" class="${pushKind()==='all'?'on':''}">כל כניסה</button><button data-k="new" class="${pushKind()==='new'?'on':''}">רק נרשמים חדשים</button></div><div class="row"><button class="btn" id="pt">בדיקה</button><button class="btn" id="po">כיבוי</button></div>`
    :'<p>תקפוץ לך התראה עם שם הכונן, גם כשהדף סגור.</p><button class="btn acc" id="pn">הפעלת התראות</button>'}<p class="small" id="ps" role="status">${esc(note)}</p></div>`;
  const say=t=>{if($('#ps'))$('#ps').textContent=t};
  if($('#pn'))$('#pn').onclick=async()=>{
    const b=$('#pn');b.disabled=true;
    try{
      if(await Notification.requestPermission()!=='granted'){b.disabled=false;say('ההתראות לא אושרו. אפשר לאשר אותן בהגדרות של הטלפון, באתר הזה.');return}
      const r=await navigator.serviceWorker.ready,k=Uint8Array.from(atob(VAPID.replace(/-/g,'+').replace(/_/g,'/')+'='),c=>c.charCodeAt(0));
      const n=await r.pushManager.getSubscription()||await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:k}),j=await pushSave(n);
      if(j.state!=='ok'){await n.unsubscribe();b.disabled=false;say(msg(j));return}
      await CLOUD.call('pushtest',{endpoint:n.endpoint});pushCard('הופעלו. תוך כמה שניות תגיע התראת בדיקה.');
    }catch{b.disabled=false;say('ההפעלה לא הצליחה. לנסות שוב.')}
  };
  $$('#pk button').forEach(b=>b.onclick=async()=>{const old=pushKind();localStorage.setItem(PK,b.dataset.k);const j=await pushSave(s);if(j.state!=='ok')localStorage.setItem(PK,old);pushCard(j.state==='ok'?'נשמר.':msg(j))});
  if($('#pt'))$('#pt').onclick=async()=>{let j=await CLOUD.call('pushtest',{endpoint:s.endpoint});if(j.state==='bad'){j=await pushSave(s);if(j.state==='ok')j=await CLOUD.call('pushtest',{endpoint:s.endpoint})}say(j.state==='ok'?'נשלחה. היא תגיע תוך כמה שניות.':msg(j))};
  if($('#po'))$('#po').onclick=async()=>{await pushOff();pushCard('ההתראות כבויות במכשיר הזה.')};
}
async function admin(keep){
  cur=null;if(!keep)A=null;
  show('admin',`<div class="me"><span>שלום, ${esc(CLOUD.me.name)}</span><button id="bye">יציאה</button></div><div id="pc"></div><h2>מקרים וחובשים</h2><div class="seg" id="tabs"><button data-t="all">מקרים</button><button data-t="sum">תמונה כללית</button><button data-t="med">חובשים</button></div><div id="ab" class="form"><p class="empty">טוען…</p></div>`);
  pushCard();$('#bye').onclick=bye;$$('#tabs button').forEach(b=>b.onclick=()=>{tab=b.dataset.t;admDraw()});
  if(!A){const j=await CLOUD.call('all');if(here!=='admin')return;
    if(j.state==='out'){login();return}
    if(j.state!=='ok'){$('#ab').innerHTML=`<p class="alert">${esc(msg(j))}</p><button class="btn" id="re">לנסות שוב</button>`;$('#re').onclick=()=>admin();return}
    A={users:j.users,ev:j.events.map(r=>({...CLOUD.norm(r),u:r.u,seen:!!r.seen,gone:!!r.gone}))}}
  admDraw();
}
function admDraw(){
  $$('#tabs button').forEach(b=>{b.classList.toggle('on',b.dataset.t===tab);b.setAttribute('aria-pressed',b.dataset.t===tab)});
  if(!A)return;const box=$('#ab');
  if(tab==='all'){
    box.innerHTML=`<input class="search" id="q" type="search" placeholder="חיפוש לפי מקרה, חובש או פירוט" aria-label="חיפוש מקרה">
      <select class="search" id="fu" aria-label="סינון לפי חובש"><option value="">כל החובשים</option>${A.users.map(u=>`<option value="${esc(u.id)}" ${u.id===fU?'selected':''}>${esc(u.name)}</option>`).join('')}</select>
      <label class="chk"><input type="checkbox" id="fn" ${fN?'checked':''}> רק מה שעוד לא נבדק</label><div class="row"><button class="btn" id="csv">${IC.list} ייצוא לאקסל</button><button class="btn" id="waL">${IC.wa} שליחה בוואטסאפ</button></div><p class="small" id="outN" role="status"></p><div id="list"></div>`;
    const pickd=()=>{const q=$('#q').value.trim();return A.ev.filter(e=>(!fU||e.u===fU)&&(!fN||!e.seen)&&(!q||[e.cat,e.note,nameOf(e),ageTxt(e),fmtDate(e.t)].join(' ').includes(q)))};
    const draw=()=>{const L=pickd();outUi(L.length);
      $('#list').innerHTML=L.slice(0,200).map(e=>`<button class="it" data-i="${A.ev.indexOf(e)}"><span class="bar ${worst(e)}"></span><span class="t"><b>${esc(e.cat||'מקרה לא צוין')}</b><span>${esc(nameOf(e))} · ${ageTxt(e)} · ${fmtDate(e.t)} ${fmtTime(e.t)}</span>
        <span class="tag">${[e.seen?'':'עוד לא נבדק',e.fb&&e.fb.ok===false?'ההנחיה לא התאימה':'',e.gone?'החובש מחק':''].filter(Boolean).join(' · ')}</span></span>${IC.next}</button>`).join('')+(L.length>200?'<p class="small">מוצגים 200 האחרונים. לחיפוש ישן יותר משתמשים בחיפוש.</p>':'')||'<div class="empty">אין מקרים להצגה</div>';
      $$('#list .it').forEach(b=>b.onclick=()=>admEvent(A.ev[b.dataset.i]))};
    $('#q').oninput=draw;$('#fu').onchange=x=>{fU=x.target.value;draw()};$('#fn').onchange=x=>{fN=x.target.checked;draw()};$('#csv').onclick=()=>exportCsv(pickd(),nameOf);$('#waL').onclick=()=>sendList(pickd(),nameOf);draw();
  }else if(tab==='sum'){
    const L=A.ev.filter(e=>!e.gone&&e.t>Date.now()-30*864e5),n=L.length,fb=L.filter(e=>e.fb&&e.fb.ok!=null),no=A.ev.filter(e=>e.fb&&(e.fb.ok===false||e.fb.tx)).slice(0,20),C={};L.forEach(e=>{const c=e.cat||'לא צוין';C[c]=(C[c]||0)+1});
    const bars=(R,m,f)=>R.map(([k,v])=>`<div class="hb"><div><span>${esc(k)}</span><span>${f(v)}</span></div><i style="width:${Math.round(v/m*100)}%"></i></div>`).join('');
    const top=Object.entries(C).sort((a,b)=>b[1]-a[1]);
    box.innerHTML=`<p class="small">30 הימים האחרונים</p><div class="nums"><div><b>${n}</b><span>מקרים</span></div><div><b>${new Set(L.map(e=>e.u)).size}</b><span>חובשים</span></div><div><b>${fb.length?Math.round(fb.filter(e=>e.fb.ok).length/fb.length*100)+'%':'—'}</b><span>ההנחיה התאימה</span></div></div>
      ${n?`<div class="card"><h3>סוגי מקרים</h3>${bars(top,top[0][1],v=>v)}</div>
      <div class="card"><h3>אילו מדדים נמדדו</h3><p class="small">בכמה מהמקרים נרשם כל מדד. נמוך אומר שכדאי להזכיר.</p>${bars(VIT.map(x=>[x[1],L.filter(e=>e.vitals.some(v=>x[2](v)!=null)).length]),n,v=>Math.round(v/n*100)+'%')}</div>`:'<div class="empty">עוד אין מקרים בחודש האחרון</div>'}
      <div class="card"><h3>מה החובשים ביקשו לשפר</h3>${no.map(e=>`<button class="it" data-i="${A.ev.indexOf(e)}"><span class="t">${esc(e.fb.tx||'ההנחיה לא התאימה')}<span>${esc(nameOf(e))} · ${esc(e.cat||'לא צוין')} · ${fmtDate(e.t)}</span></span>${IC.next}</button>`).join('')||'<p class="small">עוד אין הערות.</p>'}</div>`;
    $$('#ab .it').forEach(b=>b.onclick=()=>admEvent(A.ev[b.dataset.i]));
  }else{
    box.innerHTML=`<form class="card form" id="nf"><h3>חובש חדש</h3>${fld('nn','שם משתמש','maxlength="40" autocomplete="off" required')}${fld('nc','קוד כונן','inputmode="numeric" pattern="[0-9]{2,10}" maxlength="10" autocomplete="off" required')}<button class="btn acc">הוספה</button><p class="small" id="nm" role="status"></p></form>
      <input class="search" id="us" placeholder="חיפוש כונן" aria-label="חיפוש כונן"><p class="small" id="un" role="status"></p><div id="ul"></div>
      <details class="card"><summary>החלפת סיסמת המנהל</summary><form class="form" id="pf" style="margin-top:10px">${fld('p1','הסיסמה הנוכחית','type="password" autocomplete="current-password" required')}${fld('p2','סיסמה חדשה, לפחות 10 תווים','type="password" minlength="10" maxlength="72" autocomplete="new-password" required')}<button class="btn">החלפה</button><p class="small" id="pm" role="status"></p></form></details>`;
    const re=async j=>{if(j.state!=='ok'){alert(msg(j));return}A=null;admin()};
    $('#nf').onsubmit=async x=>{x.preventDefault();const j=await CLOUD.call('user',{name:$('#nn').value,code:$('#nc').value});if(j.state==='ok')re(j);else if($('#nm'))$('#nm').textContent=msg(j)};
    const list=()=>{const q=$('#us').value.trim().toLowerCase(),U=A.users.filter(u=>!q||u.name.toLowerCase().includes(q)||(q==='חסום'&&!u.active)).sort((a,b)=>new Date(b.at||0)-new Date(a.at||0)),n=A.users.filter(u=>!u.active).length;
      $('#un').textContent=`${A.users.length} רשומים${n?`, ${n} חסומים`:''}. החדשים למעלה.${U.length>200?' מוצגים 200, לחפש לפי שם.':''}`;
      $('#ul').innerHTML=U.slice(0,200).map(u=>`<div class="it usr"><span class="t"><b>${esc(u.name)}</b><span>${u.role==='admin'?'מנהל · ':''}${u.active?'':'חסום · '}${A.ev.filter(e=>e.u===u.id).length} מקרים · ${u.at?'נרשם '+fmtDate(u.at)+' · ':''}${u.last?'נכנס '+fmtDate(u.last):'עוד לא נכנס'}</span></span>
        <div class="ua"><button class="tag" data-code="${esc(u.id)}">קוד חדש</button>${u.role==='admin'?'':`<button class="tag" data-act="${esc(u.id)}">${u.active?'חסימה':'שחרור'}</button><button class="tag del" data-del="${esc(u.id)}">מחיקה</button>`}</div></div>`).join('')||'<p class="empty">לא נמצא כונן</p>';bind()};
    const bind=()=>{
    $$('[data-del]').forEach(b=>b.onclick=async()=>{const u=A.users.find(x=>x.id===b.dataset.del),n=A.ev.filter(e=>e.u===u.id).length;if(confirm(`למחוק את ${u.name} לתמיד? ${n?`יימחקו גם ${n===1?'המקרה שלו':n+' המקרים שלו'}. `:''}הטלפון שלו ייחסם להרשמה. אי אפשר לשחזר.`))re(await CLOUD.call('deluser',{id:u.id}))});
    $$('[data-code]').forEach(b=>b.onclick=async()=>{const c=prompt('קוד כונן חדש, מספרים בלבד. החובש יצטרך להיכנס מחדש.');if(c)re(await CLOUD.call('user',{id:b.dataset.code,code:c.trim()}))});
    $$('[data-act]').forEach(b=>b.onclick=async()=>{const u=A.users.find(x=>x.id===b.dataset.act);if(confirm(u.active?`לחסום את ${u.name}? הכניסה שלו תיפסק מיד, והטלפון שלו לא יוכל להירשם בשם אחר. המקרים יישארו.`:`לשחרר את ${u.name}?`))re(await CLOUD.call('user',{id:u.id,active:!u.active}))});
    };$('#us').oninput=list;list();
    $('#pf').onsubmit=async x=>{x.preventDefault();const j=await CLOUD.call('pass',{old:$('#p1').value,pass:$('#p2').value});if(!$('#pm'))return;$('#pm').textContent=j.state==='ok'?'הסיסמה הוחלפה.':j.state==='none'?'הסיסמה הנוכחית לא נכונה.':msg(j);if(j.state==='ok')x.target.reset()};
  }
}
function admEvent(e){
  show('admEvent',`${back('לכל המקרים')}<h2>${esc(e.cat||'מקרה לא צוין')}</h2><p class="sub">${esc(nameOf(e))}${e.gone?' · החובש מחק אצלו':''}</p>
    ${evHtml(e)}${e.fb?`<div class="card"><h3>משוב החובש</h3><p>${e.fb.ok==null?'':e.fb.ok?'ההנחיה התאימה. ':'ההנחיה לא התאימה. '}${esc(e.fb.tx)}</p></div>`:''}
    <div class="card"><h3>הערה לחובש</h3><p class="small">החובש רואה אותה בתוך האירוע.</p><textarea id="rv" maxlength="2000" style="margin-top:8px" aria-label="הערה לחובש">${esc(e.rv)}</textarea>
      <button class="btn acc" id="rs" style="width:100%;margin-top:10px">שמירה וסימון כנבדק</button><p class="small" id="rm" role="status"></p></div>
    <button class="btn" id="wa" style="flex:none">${IC.wa} שליחה בוואטסאפ</button>
    <button class="link" id="er">מחיקה סופית מהענן</button>`);
  $('#bk').onclick=()=>admin(true);$('#wa').onclick=()=>window.open('https://wa.me/?text='+encodeURIComponent('חובש: '+nameOf(e)+'\n'+shareText(e)),'_blank','noopener');
  $('#rs').onclick=async()=>{const tx=$('#rv').value.trim(),j=await CLOUD.call('review',{u:e.u,id:e.id,tx});if(j.state==='ok'){e.rv=tx;e.seen=true}if($('#rm'))$('#rm').textContent=j.state==='ok'?'נשמר.':msg(j)};
  $('#er').onclick=async()=>{if(!confirm('למחוק את המקרה מהענן לתמיד? אי אפשר לשחזר.'))return;const j=await CLOUD.call('erase',{u:e.u,id:e.id});if(j.state==='ok'){A.ev=A.ev.filter(x=>x!==e);admin(true)}else alert(msg(j))};
}

/* ---- התחלה: המשך אירוע פתוח ---- */
if(location.hostname==='localhost')window.__t={parseVitals,parseWho,detect,shareText,speech,listText,csvText};
boot();
if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('sw.js').catch(()=>{});
})();

/* שפות: המסכים נכתבים בעברית, והמילון מחליף את הטקסט על המסך. הנתונים השמורים נשארים בעברית */
(()=>{
const K='kabalat-metupal:lang', H=/[א-ת]/;
const LN={he:['עברית','עב','he-IL'],en:['English','EN','en-US'],ar:['العربية','ع','ar-SA'],ru:['Русский','RU','ru-RU'],fr:['Français','FR','fr-FR'],am:['አማርኛ','አማ','am-ET'],es:['Español','ES','es-ES'],uk:['Українська','UK','uk-UA'],ro:['Română','RO','ro-RO'],yi:['אידיש','איד','yi'],tl:['Filipino','TL','fil-PH'],th:['ไทย','TH','th-TH'],hi:['हिन्दी','HI','hi-IN']};
/* שפות שתורגם בהן רק החלק לבית. מסכי החובש עוברים בשלמותם, עם הקול והכיוון, לשפה שכבר נבדקה */
const PART={ro:'en',tl:'en',th:'en',hi:'en',am:'he',yi:'he'}, HOME=/^(login|house|lay|layMet)$/;
/* שם כל שפה בעברית, בקטן ליד השם שלה */
const HE={en:'אנגלית',ar:'ערבית',ru:'רוסית',fr:'צרפתית',am:'אמהרית',es:'ספרדית',uk:'אוקראינית',ro:'רומנית',yi:'יידיש',tl:'פיליפינית',th:'תאית',hi:'הינדי'};
let sel='he',scr='login',cur='he',D=null,R=[],memo=new Map(),outs=new Set();
const G=window.LG={miss:new Set(),names:LN,he:HE};
try{const v=localStorage.getItem(K);if(LN[v])sel=v}catch{}
const eff=()=>PART[sel]&&!HOME.test(scr)?PART[sel]:sel, need=l=>PART[l]&&PART[l]!=='he'?[l,PART[l]]:[l];
const esc=s=>s.replace(/[.*+?^$()|[\]\\\/]/g,'\\$&');
function use(l){
  D=l==='he'?null:(window.I18N||{})[l]||null;cur=D?l:'he';memo=new Map();outs=new Set();
  /* משפטי השיחה עם המטופל משמשים גם כתרגום לחובש */
  if(D&&window.TALK&&TALK.L[l]){const t={};TALK.L.he.forEach((h,i)=>t[h]=TALK.L[l][i]);D={...t,...D}}
  R=D?Object.keys(D).filter(k=>/\{[ns]\}/.test(k)).sort((a,b)=>b.replace(/\{.\}/g,'').length-a.replace(/\{.\}/g,'').length)
    .map(k=>[new RegExp('^'+esc(k).replace(/\{n\}/g,'(\\d+)').replace(/\{s\}/g,'([\\s\\S]+?)')+'$'),D[k]]):[];
  document.documentElement.lang=cur;document.documentElement.dir=cur==='he'||cur==='ar'||cur==='yi'?'rtl':'ltr';
}
/* משפט שלם מהמילון, אחר כך תבנית, ורק אז חלקים. מה שלא מוכר נשאר בעברית */
function whole(s){
  if(!H.test(s))return s;
  if(D[s]!=null)return D[s];
  if(D[s+'.']!=null)return D[s+'.'].replace(/\.$/,'');
  if(s.endsWith('.')&&D[s.slice(0,-1)]!=null)return D[s.slice(0,-1)]+'.';
  for(const [re,v] of R){const m=s.match(re);if(m){let i=0;const a=m.slice(1).map(x=>look(x.trim()));if(a.every(x=>x!=null))return v.replace(/\{[ns]\}/g,()=>a[i++])}}
  return null;
}
function look(s){
  if(outs.has(s))return s;
  const w=whole(s);if(w!=null)return w;
  let m=s.match(/^([א-ת][א-ת, "()A-Z]*?) (\(?\d[\d.\/:]*%?\.?\)?)$/);if(m&&D[m[1]])return D[m[1]]+' '+m[2];
  if(s.startsWith('• ')){const r=look(s.slice(2));return r==null?null:'• '+r}
  for(const sep of ['\n',' · ','. ','? ',', ']){
    if(!s.includes(sep))continue;
    const q=s.split(sep),a=[];
    /* קודם החלק הארוך ביותר שמוכר, כי יש משפטים עם פסיק באמצע */
    for(let i=0;i<q.length;){let j=q.length-(i?0:1),r=null;for(;j>i+1;j--){r=whole(q.slice(i,j).join(sep).trim());if(r!=null)break}
      if(r==null){j=i+1;r=q[i].trim()?look(q[i].trim()):q[i]}a.push([q.slice(i,j).join(sep),r]);i=j}
    if(a.some(x=>x[1]!=null&&H.test(x[0])))return a.map(x=>x[1]??(G.miss.add(x[0]),x[0])).join(cur==='ar'&&sep===', '?'، ':sep);
  }
  /* שם של אדם או מילה לא מוכרת בתוך תבנית: המשפט מתורגם, והמילה נשארת */
  for(const [re,v] of R){const m=s.match(re);if(m){let i=0;const a=m.slice(1).map(x=>look(x.trim())??x);return v.replace(/\{[ns]\}/g,()=>a[i++])}}
  return null;
}
G.t=s=>{
  if(!D||s==null||!H.test(s=String(s)))return s;
  if(memo.has(s))return memo.get(s);
  if(outs.has(s.trim()))return s; /* יידיש נכתבת באותיות עבריות, אז לא מתרגמים פעמיים */
  const a=s.match(/^\s*/)[0],b=s.match(/\s*$/)[0],c=s.trim().replace(/[ \t]*\n[ \t]*/g,'\n').replace(/[ \t]+/g,' ');
  let r=look(c);if(r==null&&c.includes('\n'))r=look(c.replace(/\n/g,' '));
  if(r==null)G.miss.add(c);if(r!=null&&cur==='yi')outs.add(r.trim());r=r==null?s:a+r+b;
  if(memo.size>4000)memo.clear();memo.set(s,r);return r;
};
/* תרגום המסך. המקור נשמר בצד, כדי שאפשר יהיה להחליף שפה באמצע */
const src=new WeakMap(),at=new WeakMap(),AT=['placeholder','aria-label','title','alt'];
const skip=n=>{const e=n.nodeType===1?n:n.parentElement;return !e||!!e.closest('textarea,script,style,select,[translate=no],.lib a')||(n.nodeType===3&&e.classList.contains('tx'))};
function text(n){const o=src.get(n),he=o&&n.data===o[1]?o[0]:n.data;if(!H.test(he)||skip(n))return;const v=G.t(he);src.set(n,[he,v]);if(n.data!==v)n.data=v}
function attrs(e){
  for(const a of AT){if(!e.hasAttribute(a))continue;const m=at.get(e)||{},now=e.getAttribute(a),o=m[a],he=o&&now===o[1]?o[0]:now;if(!H.test(he)||e.closest('select,[translate=no]'))continue;
    const v=G.t(he);m[a]=[he,v];at.set(e,m);if(now!==v)e.setAttribute(a,v)}
}
function walk(n){
  if(n.nodeType===3){text(n);return}if(n.nodeType!==1)return;
  attrs(n);n.querySelectorAll('[placeholder],[aria-label],[title],[alt]').forEach(attrs);
  const w=document.createTreeWalker(n,4);let x;while(x=w.nextNode())text(x);
}
const ob=new MutationObserver(l=>{if(D)take(l)});
function take(l){for(const m of l){if(m.type==='childList')m.addedNodes.forEach(walk);else if(m.type==='characterData')text(m.target);else attrs(m.target)}}
G.flush=()=>{const l=ob.takeRecords();if(D)take(l)};
/* חיפוש גם בשפה שעל המסך */
G.find=(o,q)=>{if(!D)return false;q=q.toLowerCase();const f=x=>typeof x==='string'?G.t(x).toLowerCase().includes(q):x&&typeof x==='object'?Object.values(x).some(f):false;return f(o)};
Object.defineProperty(G,'code',{get:()=>cur});
Object.defineProperty(G,'sel',{get:()=>sel});
Object.defineProperty(G,'tts',{get:()=>LN[cur][2]});
G.speak=s=>{
  s=G.t(s);if(cur==='he')return LANG.tts(s);
  const W={en:[' to ',' over ',' to '],ar:[' إلى ',' على ',' إلى '],ru:[' до ',' на ',' к '],fr:[' à ',' sur ',' pour '],es:[' a ',' sobre ',' a '],uk:[' до ',' на ',' до '],ro:[' până la ',' cu ',' la '],am:[' እስከ ',' ',' '],yi:[' ביז ',' ',' '],tl:[' hanggang ',' ',' '],th:[' ถึง ',' ',' ต่อ '],hi:[' से ',' ',' ']}[cur];
  s=s.replace(/\s*\n+\s*/g,'. ').replace(/(\d)\s*–\s*(\d)/g,'$1'+W[0]+'$2').replace(/\b(30|15):2\b/g,'$1'+W[2]+'2').replace(/(\d)\/(\d)/g,'$1'+W[1]+'$2');
  if(/^(ru|fr|es|uk|ro)$/.test(cur))s=s.replace(/(\d)\.(\d)/g,'$1,$2');
  if(cur==='ar')s=s.replace(/ ?\(\d\)/g,'');if(cur==='ar')for(const [a,b] of [['ملغ','ملليغرام'],['كغم','كيلوغرام'],['سم','سنتيمتر'],['مل','ملليلتر']])s=s.replace(new RegExp('(^|[^ء-ي])'+a+'(?![ء-ي])','g'),'$1'+b);
  return s.replace(/[()«»"]/g,' ').replace(/\s+/g,' ').replace(/\s+([,.])/g,'$1').trim();
};
const load=l=>l==='he'||(window.I18N||{})[l]?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='lang-'+l+'.js';s.onload=ok;s.onerror=()=>{s.remove();no()};document.head.appendChild(s)});
function ui(){const b=document.getElementById('lgC');if(!b)return;b.textContent=LN[sel][0];const s=document.getElementById('lgS');s.value=sel;document.getElementById('lgB').setAttribute('aria-label',G.t('בחירת שפה')+': '+LN[sel][0]);
  document.querySelectorAll('#lgL button').forEach(x=>x.setAttribute('aria-current',x.dataset.l===sel))}
G.set=async l=>{
  try{await Promise.all(need(l).map(load))}catch{ui();return false}
  if(window.VOICE)VOICE.stop();
  sel=l;try{localStorage.setItem(K,sel)}catch{}
  paint();return true;
};
function paint(){use(eff());ob.takeRecords();walk(document.body);ob.takeRecords();ui()}
/* נקרא לפני כל מסך. מחליף שפה רק אם המסך החדש בצד השני */
G.screen=n=>{scr=n;if(eff()!==cur)paint()};
for(const f of ['confirm','alert']){const o=window[f].bind(window);window[f]=s=>o(G.t(s))}
/* המילון של השפה שנבחרה נטען לפני שהמסך מצויר, גם בלי קליטה */
if(sel!=='he'&&document.readyState==='loading')need(sel).forEach(l=>document.write('<script src="lang-'+l+'.js"><\/script>'));
G.init=()=>{
  use(eff());const s=document.getElementById('lgS');
  s.innerHTML=Object.keys(LN).map(k=>`<option value="${k}" lang="${k}">${LN[k][0]}</option>`).join('');s.onchange=()=>G.set(s.value);
  const d=document.getElementById('lgD'),L=document.getElementById('lgL');
  L.innerHTML=Object.keys(LN).map(k=>`<button type="button" data-l="${k}"><span lang="${k}">${LN[k][0]}</span>${HE[k]?`<small lang="he">${HE[k]}</small>`:''}</button>`).join('');
  L.onclick=e=>{const b=e.target.closest('button');if(b){d.close();G.set(b.dataset.l)}};
  document.getElementById('lgB').onclick=()=>{d.showModal();const b=L.querySelector('[aria-current=true]');if(b){b.focus();b.scrollIntoView({block:'nearest'})}};
  document.getElementById('lgX').onclick=()=>d.close();d.onclick=e=>{if(e.target===d)d.close()};
  ob.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:AT});
  if(D)walk(document.body);ui();
};
})();

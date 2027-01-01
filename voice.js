/* הקראה בקול, שלב אחרי שלב. משתמש בקול העברי של הטלפון. */
(()=>{
const S=window.speechSynthesis, V=window.VOICE={auto:true,state:'off'}, K='kabalat-metupal:v1:voice';
try{V.auto=localStorage.getItem(K)!=='0'}catch{}
const $=s=>document.querySelector(s);
let items=[],i=0,tok=0,keep=null,timer=null,watch=null;
/* cl: שפת המטופל, כשמקריאים לו. אחרת השפה של המסך */
let cl=null;
const LGV=()=>{const c=cl||(window.LG?LG.code:'he');return c==='tl'?'(fil|tl)':c};
const he=()=>S?S.getVoices().filter(v=>(LGV()==="he"?/^(he|iw)([-_]|$)/i:new RegExp("^"+LGV()+"([-_]|$)","i")).test(v.lang)):[];
const best=()=>he().sort((a,b)=>sc(b)-sc(a))[0], sc=v=>(/natural|enhanced|premium|online/i.test(v.name)?4:0)+(/google/i.test(v.name)?2:0)+(v.default?1:0);
const HELP2='אין בטלפון הזה קול בשפה הזאת. מראים למטופל את המסך.';
const HELP='אין בטלפון קול בעברית. באנדרואיד: הגדרות, המרת טקסט לדיבור, ולהתקין עברית. באייפון: הגדרות, נגישות, תוכן מוקרא, קולות, עברית.';
if(S){S.getVoices();S.onvoiceschanged=()=>S.getVoices()}
function bar(tx,err){
  const b=$('#vBar');b.classList.toggle('hidden',V.state==='off'&&!err);
  $('#vTx').textContent=tx||'';$('#vPlay').textContent=V.state==='on'?'עצירה':'המשך';
  ['#vPlay','#vAgain','#vNext'].forEach(s=>$(s).classList.toggle('hidden',!!err));$('#vClose').classList.toggle('hidden',V.state==='on');
}
function mark(el){document.querySelectorAll('.saying').forEach(x=>x.classList.remove('saying'));if(el&&el.isConnected){el.classList.add('saying');el.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}}
function halt(){tok++;clearTimeout(timer);clearTimeout(watch);if(S)S.cancel()}
function run(){
  halt();const my=tok;
  if(i>=items.length){V.state='off';mark();bar();return}
  V.state='on';const it=items[i];cl=it.l||null;mark(it.el);bar(it.label||'מקריא');
  const u=keep=new SpeechSynthesisUtterance(it.l?it.text:window.LG?LG.speak(it.text):LANG.tts(it.text));const v=best();if(v)u.voice=v;u.lang=v?v.lang:it.l?LG.names[it.l][2]:window.LG?LG.tts:'he-IL';u.rate=.95;
  let started=false,done=false;
  const next=()=>{if(done||my!==tok)return;done=true;clearTimeout(watch);timer=setTimeout(()=>{if(my===tok){i++;run()}},it.gap??700)};
  u.onstart=()=>{started=true;clearTimeout(watch);watch=setTimeout(next,4000+u.text.length*160)};
  u.onend=next;
  u.onerror=e=>{if(my!==tok||done)return;done=true;clearTimeout(watch);fail(e.error)};
  /* ביטול ומיד דיבור נבלע בחלק מהדפדפנים, לכן השהיה קצרה */
  timer=setTimeout(()=>{if(my!==tok)return;S.resume();S.speak(u);watch=setTimeout(()=>{if(!started&&my===tok){done=true;fail('blocked')}},5000)},60);
}
function fail(e){
  halt();mark();V.state='pause';
  if(S.getVoices().length&&!he().length)return bar(cl?HELP2:HELP,true);
  bar(/not-allowed|blocked/.test(e||'')?'לחיצה על "המשך" מתחילה את ההקראה':'ההקראה נעצרה. "המשך" ינסה שוב');
}
V.start=list=>{
  items=list.filter(x=>x&&x.text);i=0;cl=items[0]&&items[0].l||null;
  if(!S){V.state='pause';return bar('הדפדפן הזה לא יודע להקריא. לפתוח בכרום או בספארי.',true)}
  if(S.getVoices().length&&!he().length){V.state='pause';return bar(cl?HELP2:HELP,true)}
  try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}
  run();
};
V.stop=()=>{halt();mark();V.state='off';items=[];if($('#vBar'))bar()};
V.setAuto=v=>{V.auto=v;try{localStorage.setItem(K,v?'1':'0')}catch{}};
$('#vPlay').onclick=()=>{if(V.state==='on'){halt();V.state='pause';bar('ההקראה נעצרה')}else run()};
$('#vAgain').onclick=()=>run();
$('#vNext').onclick=()=>{i++;run()};
$('#vClose').onclick=()=>V.stop();
document.addEventListener('visibilitychange',()=>{if(document.hidden&&V.state==='on'){halt();V.state='pause';bar('ההקראה נעצרה')}});
})();

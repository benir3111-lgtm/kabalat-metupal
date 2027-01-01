/* מטרונום להחייאה. הצלילים מתוזמנים מראש בשעון של מערכת השמע, כדי שהקצב יישאר מדויק. */
(()=>{
const M=window.METRO={on:false,bpm:110,mode:'30'};
const BREATH=4, SWAP=120;
let ctx,out,next=0,n=0,phase='c',q=[],iv,raf,t0=0,swaps=0,swapUntil=0,lock=null,flash=0;
const $=s=>document.querySelector(s), pad=x=>String(x).padStart(2,'0');
const lim=()=>M.mode==='0'?Infinity:+M.mode;
function beep(t,f,len,vol){
  const o=ctx.createOscillator(),g=ctx.createGain();o.type='square';o.frequency.value=f;
  g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+len);
  o.connect(g).connect(out);o.start(t);o.stop(t+len+.01);
}
function plan(){
  const now=ctx.currentTime, ahead=document.hidden?1.6:.25;
  if(next<now-.05)next=now+.05;
  while(next<now+ahead){
    if(phase==='c'){
      n++;beep(next,n===1?1320:990,.06,.5);q.push({t:next,k:'c',n});next+=60/M.bpm;
      if(n>=lim()){phase='b';}
    }else{
      beep(next,440,.35,.3);beep(next+BREATH/2,440,.35,.3);q.push({t:next,k:'b'});next+=BREATH;phase='c';n=0;
    }
  }
  const s=(Date.now()-t0)/1000;
  if(s>=(swaps+1)*SWAP){
    swaps=Math.floor(s/SWAP);swapUntil=Date.now()+12000;
    [0,.18,.36].forEach((d,i)=>beep(now+.02+d,[1500,1800,2200][i],.16,.55));
    if(navigator.vibrate)navigator.vibrate([300,120,300]);
  }
}
function frame(){
  if(!M.on)return;
  const now=ctx.currentTime;let ev;
  while(q.length&&q[0].t<=now)ev=q.shift();
  const s=Math.floor((Date.now()-t0)/1000), left=SWAP-s%SWAP, tm=pad(Math.floor(s/60))+':'+pad(s%60);
  const num=$('#mNum');
  if(num){
    if(ev){num.textContent=ev.k==='b'?'2 הנשמות':M.mode==='0'?'ללחוץ':ev.n;num.classList.toggle('br',ev.k==='b');if(ev.k==='c'){$('#mGo').classList.add('hit');flash=performance.now()+110}}
    if(flash&&performance.now()>flash){$('#mGo').classList.remove('hit');flash=0}
    $('#mTime').textContent='זמן החייאה '+tm+' · החלפה בעוד '+Math.floor(left/60)+':'+pad(left%60);
    $('#mSwap').classList.toggle('hidden',Date.now()>swapUntil);
    $('#mErr').classList.toggle('hidden',ctx.state==='running');
  }
  const b=$('#mBar');b.classList.toggle('hidden',!!num);
  if(!num)$('#mBarT').textContent=Date.now()<swapUntil?(M.lay?'להתחלף עם מישהו':'להחליף מעסה, לבדוק דופק'):'מטרונום '+M.bpm+' · '+tm;
  raf=requestAnimationFrame(frame);
}
async function wake(){try{lock=await navigator.wakeLock.request('screen')}catch{}}
M.start=()=>{
  if(M.on)return;
  try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}
  ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();ctx.resume();
  out=ctx.createGain();out.connect(ctx.destination);
  M.on=true;n=0;phase='c';q=[];swaps=0;swapUntil=0;t0=Date.now();next=ctx.currentTime+.1;
  iv=setInterval(plan,50);plan();wake();ui();raf=requestAnimationFrame(frame);
};
M.stop=()=>{
  if(!M.on)return;M.on=false;clearInterval(iv);cancelAnimationFrame(raf);out.disconnect();q=[];
  try{lock&&lock.release()}catch{}lock=null;$('#mBar').classList.add('hidden');ui();
};
/* שינוי באמצע: הקצב מתחלף מיד, בלי לאפס את הזמן */
function reset(){if(!M.on)return;out.disconnect();out=ctx.createGain();out.connect(ctx.destination);q=[];n=0;phase='c';next=ctx.currentTime+.08;plan()}
function ui(){
  if(!$('#mGo'))return;
  $('#mGo').classList.toggle('live',M.on);$('#mGo').setAttribute('aria-label',M.on?'עצירת המטרונום':'הפעלת המטרונום');
  $('#mTx').textContent=M.on?'לחיצה עוצרת':'הפעלה';
  if(!M.on){$('#mNum').textContent=M.bpm;$('#mNum').classList.remove('br');$('#mTime').textContent='צליל בקצב, ותזכורת להחליף כל 2 דקות';$('#mSwap').classList.add('hidden');$('#mErr').classList.add('hidden');$('#mGo').classList.remove('hit')}
  document.querySelectorAll('#mBpm button').forEach(b=>{const o=+b.dataset.v===M.bpm;b.classList.toggle('on',o);b.setAttribute('aria-pressed',o)});
  document.querySelectorAll('#mMode button').forEach(b=>{const o=b.dataset.v===M.mode;b.classList.toggle('on',o);b.setAttribute('aria-pressed',o)});
}
M.html=()=>`<div class="card metro"><h3>מטרונום להחייאה</h3>
  <button id="mGo"><b id="mNum">${M.bpm}</b><span id="mTx"></span></button>
  <p id="mTime" class="status"></p>
  <div id="mSwap" class="alert hidden" role="alert">${M.lay?'2 דקות. יש עוד מישהו? מתחלפים מהר וממשיכים ללחוץ.':'2 דקות. להחליף מעסה ולבדוק דופק.'}</div>
  <div id="mErr" class="alert w hidden">אין צליל. לעצור ולהפעיל שוב.</div>
  <div class="seg" id="mBpm" role="group" aria-label="קצב">${[100,110,120].map(v=>`<button data-v="${v}">${v}</button>`).join('')}</div>
  <div class="seg${M.lay?' hidden':''}" id="mMode" role="group" aria-label="יחס עיסויים והנשמות"><button data-v="30">30:2</button><button data-v="15">15:2</button><button data-v="0">רצוף</button></div>
  <p class="small">${M.lay?'':'15:2 רק לילד או לתינוק, כשיש שני מטפלים. '}להגביר את הטלפון ולהוציא ממצב שקט.</p></div>`;
M.bind=()=>{
  $('#mGo').onclick=()=>M.on?M.stop():M.start();
  document.querySelectorAll('#mBpm button').forEach(b=>b.onclick=()=>{M.bpm=+b.dataset.v;reset();ui()});
  document.querySelectorAll('#mMode button').forEach(b=>b.onclick=()=>{M.mode=b.dataset.v;reset();ui()});
  ui();
};
document.addEventListener('visibilitychange',()=>{if(M.on){plan();if(!document.hidden){ctx.resume();wake()}}});
$('#mBarStop').onclick=()=>M.stop();
})();

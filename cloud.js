/* כניסה וסנכרון. עובד גם בלי קליטה: שומר קודם בטלפון, ומעלה כשיש אינטרנט */
window.CLOUD=(()=>{
const BASE=location.hostname==='localhost'?location.origin:'https://sjvulccupotxtqlflase.supabase.co', APIKEY='sb_publishable_hpU6QvnweDoWntvkklqEtg_NdHo6jhC';
const P='kabalat-metupal:', ADM=!!window.ADMIN_PAGE, ME=P+(ADM?'me-admin':'me');
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}}, put=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
let me=get(ME,null), busy=false, again=false, out=false;
const api={onchange(){}, get me(){return me}, get out(){return out},
  key:()=>P+'v1:'+me.id, legacy:P+'v1'};
const qk=()=>P+'q:'+me.id, q=()=>me?get(qk(),{}):{};
async function call(act,p={},token=me&&me.token){
  const c=new AbortController(),t=setTimeout(()=>c.abort(),15000);
  try{
    const r=await fetch(BASE+'/rest/v1/rpc/chv',{method:'POST',signal:c.signal,headers:{'Content-Type':'application/json',apikey:APIKEY},body:JSON.stringify({p_act:act,p_token:token||'',p})});
    if(!r.ok)return {state:'err'};
    const j=await r.json();
    if(j.state==='out'&&token&&me&&token===me.token)out=true;
    return j;
  }catch{return {state:'net'}}finally{clearTimeout(t)}
}
const enter=j=>{me={id:j.id,name:j.name,role:j.role,token:j.token};out=false;put(ME,me)};
api.call=call;
/* מזהה אקראי של הטלפון, כדי שחסימה של מנהל תחזיק */
const dev=()=>{let d=get(P+'dev',null);if(!d){d=[...crypto.getRandomValues(new Uint8Array(16))].map(x=>x.toString(16).padStart(2,'0')).join('');put(P+'dev',d)}return d};
api.login=async p=>{const j=await call('login',ADM?p:{...p,dev:dev()},'');if(j.state==='ok')enter(j);return j};
api.join=async p=>{const j=await call('join',{...p,dev:dev()},'');if(j.state==='ok')enter(j);return j};
api.setup=async p=>{const j=await call('setup',p,'');if(j.state==='ok')enter(j);return j};
api.pending=()=>Object.keys(q()).length;
api.mark=(id,op)=>{if(!me)return;const a=q();a[id]={op,v:Date.now()+Math.random()};put(qk(),a);flush()};
api.logout=async()=>{
  const k=api.key(),clean=!ADM&&!api.pending();await call('logout');
  if(clean)[k,k+':draft',qk()].forEach(x=>localStorage.removeItem(x));
  localStorage.removeItem(ME);me=null;out=false;
};
/* מה שמגיע מהענן עובר ניקוי לפני שמציגים אותו */
const num=x=>typeof x==='number'&&isFinite(x)?x:null, str=(x,n=6000)=>typeof x==='string'?x.slice(0,n):'';
api.norm=r=>{const d=r.data||{},t=num(r.t)||Date.now();
  const vs=(Array.isArray(d.vitals)?d.vitals:[]).slice(0,60).map(v=>{v=v||{};const o={t:num(v.t)||t};['hr','spo2','sys','dia','rr','glu','gcs'].forEach(k=>{if(num(v[k])!=null)o[k]=v[k]});return o});
  const e={id:str(r.id,40),t,age:num(d.age),ageUnit:d.ageUnit==='m'?'m':'y',sex:d.sex==='ז'||d.sex==='נ'?d.sex:'',cat:str(d.cat,60),note:str(d.note),vitals:vs.length?vs:[{t}],rv:str(r.rv,2000)};
  if(Array.isArray(d.calls))e.calls=d.calls.slice(0,20).filter(c=>c&&num(c.t)&&['police','fire','hosen'].includes(c.k)).map(c=>({k:c.k,t:c.t}));
  if(d.fb)e.fb={ok:typeof d.fb.ok==='boolean'?d.fb.ok:null,tx:str(d.fb.tx,1000)};return e};
const pack=e=>({age:e.age,ageUnit:e.ageUnit,sex:e.sex,cat:e.cat,note:e.note,fb:e.fb,calls:e.calls,vitals:e.vitals.map(v=>{const o={t:v.t};['hr','spo2','sys','dia','rr','glu','gcs'].forEach(k=>{if(v[k]!=null)o[k]=v[k]});return o})});
async function flush(){
  if(!me||out)return;if(busy){again=true;return}
  busy=true;const who=me.id;
  try{for(const id of Object.keys(q())){
    if(!me||me.id!==who)break;
    const it=q()[id];if(!it)continue;const e=get(api.key(),[]).find(x=>x.id===id);let j;
    if(it.op==='del')j=await call('del',{id});else if(!e)j={state:'ok'};else j=await call('put',{id,t:String(e.t),data:pack(e)});
    if(!me||me.id!==who||j.state==='net'||j.state==='err'||j.state==='out')break;
    if(j.state==='ok'){const a=q();if(a[id]&&a[id].v===it.v){delete a[id];put(qk(),a)}}
  }}finally{busy=false;api.onchange()}
  if(again){again=false;flush()}
}
api.flush=flush;
/* מביא את האירועים מהענן, בלי לדרוס מה שעוד לא עלה */
let pulled=0;
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&me&&!ADM&&!out&&pulled&&Date.now()-pulled>31*60e3)api.pull()});
api.pull=async()=>{
  if(!me)return;pulled=Date.now();const who=me.id,j=await call('mine');if(j.state!=='ok'||!me||me.id!==who){api.onchange();return}
  const wait=q(),a=get(api.key(),[]);
  j.events.map(api.norm).forEach(e=>{const i=a.findIndex(x=>x.id===e.id);if(wait[e.id]){if(i>=0)a[i].rv=e.rv;return}if(i<0)a.push(e);else a[i]=e});
  a.sort((x,y)=>y.t-x.t);put(api.key(),a);api.onchange();
};
addEventListener('online',flush);setInterval(()=>{if(api.pending())flush()},45000);
return api})();

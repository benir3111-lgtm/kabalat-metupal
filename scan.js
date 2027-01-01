/* סריקת פציעה בתוך הטלפון. התמונה לא יוצאת מהמכשיר: רק המנוע יורד פעם אחת ונשמר.
   המנוע: CLIP ViT-B/32 (OpenAI, MIT), הרצה: onnxruntime-web (MIT). הגרסאות קבועות, וכל קובץ נבדק מול טביעת אצבע לפני שמפעילים אותו */
window.SCAN=(()=>{
  const ORT='https://cdn.jsdelivr.net/npm/onnxruntime-web@1.22.0/dist/',BOX='chv-scan-1';
  const FILES=[
    {u:ORT+'ort.wasm.min.js',n:48327,h:'65e09376df69107e881b5c34d2d37aed333a366b6d941073ec518168e269b87d'},
    {u:ORT+'ort-wasm-simd-threaded.mjs',n:20856,h:'30dd851d9c00622940500f71ddd2ff8820c5cb65270816080175b958705385a8'},
    {u:ORT+'ort-wasm-simd-threaded.wasm',n:11210254,h:'71aef04959c5c1b6de461b6538e2058e306610034a85aad2742d0c7fd4533fe4'},
    {u:'https://huggingface.co/Xenova/clip-vit-base-patch32/resolve/6b7c523703ae26e39be4b03774966f8571c7f523/onnx/vision_model_quantized.onnx',n:89117001,h:'583fd1110a514667812fee7d684952aaf82a99b959760c8d7dca7e0ab9839299'}];
  const SIZE=FILES.reduce((a,f)=>a+f.n,0);
  let sess=null,busy=null;
  const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
  const able=()=>typeof WebAssembly==='object'&&'caches' in window&&!!(window.crypto&&crypto.subtle);
  async function ready(){if(!able())return false;try{const c=await caches.open(BOX);return (await Promise.all(FILES.map(f=>c.match(f.u)))).every(Boolean)}catch{return false}}
  /* מוריד רק אחרי שהחובש לחץ. נכשל באמצע? מה שכבר ירד נשאר */
  async function get(on){
    const c=await caches.open(BOX);let done=0;
    for(const f of FILES){
      if(await c.match(f.u)){done+=f.n;on&&on(done/SIZE);continue}
      const r=await fetch(f.u,{credentials:'omit',referrerPolicy:'no-referrer'});if(!r.ok)throw Error('net');
      const parts=[],rd=r.body.getReader();let got=0;
      for(;;){const x=await rd.read();if(x.done)break;parts.push(x.value);got+=x.value.length;on&&on(Math.min(1,(done+got)/SIZE))}
      const b=new Blob(parts),h=hex(await crypto.subtle.digest('SHA-256',await b.arrayBuffer()));
      if(h!==f.h)throw Error('hash');
      await c.put(f.u,new Response(b,{headers:{'content-type':f.u.endsWith('.wasm')?'application/wasm':f.u.endsWith('js')?'text/javascript':'application/octet-stream'}}));done+=f.n;
    }
  }
  /* הקובץ כבר נבדק מול טביעת האצבע, ולכן מותר להריץ אותו ישירות */
  async function start(){
    if(sess)return sess;
    const c=await caches.open(BOX),b=async i=>{const r=await c.match(FILES[i].u);if(!r)throw Error('missing');return r};
    const url=async i=>URL.createObjectURL(await (await b(i)).blob());
    if(!window.ort){(0,eval)(await (await b(0)).text()+'\n;window.ort=ort;');if(!window.ort)throw Error('ort')}
    ort.env.wasm.numThreads=1;ort.env.wasm.wasmPaths={mjs:await url(1),wasm:await url(2)};
    sess=await ort.InferenceSession.create(await (await b(3)).arrayBuffer(),{executionProviders:['wasm']});return sess;
  }
  /* הכנת התמונה כמו שהמנוע למד: ריבוע 224 מהאמצע. מקטינים בשלבים כדי שלא ייווצרו קווים */
  async function pixels(file){
    const im=await createImageBitmap(file,{imageOrientation:'from-image'});let w=im.width,h=im.height,q=Math.min(w,h);
    let cv=document.createElement('canvas'),s=Math.min(q,896);cv.width=cv.height=s;cv.getContext('2d').drawImage(im,(w-q)/2,(h-q)/2,q,q,0,0,s,s);im.close();
    while(s>224){const n=Math.max(224,Math.ceil(s/2)),d=document.createElement('canvas');d.width=d.height=n;const g=d.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(cv,0,0,n,n);cv=d;s=n}
    if(s<224){const d=document.createElement('canvas');d.width=d.height=224;d.getContext('2d').drawImage(cv,0,0,224,224);cv=d}
    const p=cv.getContext('2d').getImageData(0,0,224,224).data,o=new Float32Array(3*50176),M=[.48145466,.4578275,.40821073],S=[.26862954,.26130258,.27577711];
    for(let i=0;i<50176;i++)for(let k=0;k<3;k++)o[k*50176+i]=(p[i*4+k]/255-M[k])/S[k];
    return o;
  }
  async function embed(file){
    const s=await start(),r=await s.run({[s.inputNames[0]]:new ort.Tensor('float32',await pixels(file),[1,3,224,224])}),e=r[s.outputNames[0]].data;
    let n=0;for(const x of e)n+=x*x;n=Math.sqrt(n);return Array.from(e,x=>x/n);
  }
  /* מחזיר סוגי פציעה מהסביר לפחות סביר */
  async function run(file){
    while(busy)await busy;let end;busy=new Promise(r=>end=r);
    try{const e=await embed(file),H=window.SCANHEAD;return H.c.map((k,i)=>({k,s:H.b[i]+H.w[i].reduce((a,x,j)=>a+x*e[j],0)})).sort((a,b)=>b.s-a.s)}
    finally{busy=null;end()}
  }
  const drop=()=>{sess=null;return caches.delete(BOX)};
  return {able,ready,get,run,embed,drop,mb:Math.round(SIZE/1e6)};
})();

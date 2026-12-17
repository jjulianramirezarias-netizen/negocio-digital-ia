/* Clara piloto: reemplaza las funciones de Claude del prototipo por las del celular + servidor propio */
(function(){
const CODE_KEY='clara_code';
function getCode(){try{return localStorage.getItem(CODE_KEY)||''}catch(e){return ''}}
function askCode(){const c=(prompt('Código de acceso de Clara (te lo da Julián):')||'').trim();try{localStorage.setItem(CODE_KEY,c)}catch(e){}return c}

async function shrink(file){ // foto ➜ JPEG de máx 1600 px en base64
  const url=URL.createObjectURL(file);const img=new Image();await new Promise((ok,ko)=>{img.onload=ok;img.onerror=ko;img.src=url});
  const k=Math.min(1,1600/Math.max(img.width,img.height));const c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);
  c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(url);return c.toDataURL('image/jpeg',.85).split(',')[1];
}
async function call(body,onDelta,signal){
  let code=getCode();
  for(let tries=0;tries<2;tries++){
    const r=await fetch('/api/clara',{method:'POST',headers:{'content-type':'application/json','x-clara-code':code},body:JSON.stringify(body),signal});
    if(r.status===401){code=askCode();continue}
    if(!r.ok||!r.body)throw {code:'upstream_error',message:'servidor '+r.status};
    const rd=r.body.getReader(),dec=new TextDecoder();let buf='',final=null;
    for(;;){const {value,done}=await rd.read();if(done)break;buf+=dec.decode(value,{stream:true});let i;
      while((i=buf.indexOf('\n'))>=0){const line=buf.slice(0,i);buf=buf.slice(i+1);if(!line.trim())continue;const ev=JSON.parse(line);
        if(ev.t==='text')onDelta&&onDelta(ev.d);else if(ev.t==='final')final=ev.m;else if(ev.t==='error')throw {code:ev.status===429?'rate_limited':'upstream_error',message:ev.msg}}}
    if(!final)throw {code:'upstream_error',message:'sin respuesta'};return final;
  }
  throw {code:'not_granted',message:'código inválido'};
}
async function sample(input,opts={}){
  let messages=typeof input==='string'?[{role:'user',content:input}]:input.map(m=>({role:m.role,content:m.content}));
  // el primer mensaje del prototipo trae el contexto: va como instrucción de sistema
  let system;if(messages.length>2&&messages[1].role==='assistant'&&messages[0].role==='user'){system=messages[0].content;messages=messages.slice(2)}
  if(opts.images){const files=[...(opts.images.length!==undefined?opts.images:[opts.images])];const blocks=[];for(const f of files)blocks.push({type:'image',source:{type:'base64',media_type:'image/jpeg',data:await shrink(f)}});
    const last=messages[messages.length-1];last.content=[...blocks,{type:'text',text:String(last.content)}]}
  const tools=(opts.tools||[]).map(t=>({name:t.name,description:t.description,input_schema:t.inputSchema||{type:'object'}}));
  let text='',container,sources=[];
  for(let round=0;round<8;round++){
    let roundText='';
    const m=await call({system,messages,tools,web:!!opts.webSearch,container,voz:true},d=>{roundText+=d;opts.onText&&opts.onText({text:text+roundText,delta:d})},opts.signal);
    if(m.container?.id)container=m.container.id;
    for(const b of m.content||[]){if(b.type==='text')text+=b.text;if(b.type==='web_search_tool_result'&&Array.isArray(b.content))for(const s of b.content)if(s.url)sources.push({url:s.url,title:s.title})}
    if(m.stop_reason==='refusal'){text=text||'Prefiero no responder eso. Si es sobre tu salud, consúltalo con tu médico.';break}
    messages.push({role:'assistant',content:m.content});
    if(m.stop_reason==='pause_turn')continue;
    if(m.stop_reason!=='tool_use')break;
    const results=[];
    for(const b of m.content)if(b.type==='tool_use'){const t=(opts.tools||[]).find(x=>x.name===b.name);let out,err=false;
      try{out=t?await t.execute(b.input||{},{signal:opts.signal}):'herramienta no existe';}catch(e){out=String(e?.message||e);err=true}
      results.push({type:'tool_result',tool_use_id:b.id,content:typeof out==='string'?out:JSON.stringify(out??'ok'),...(err?{is_error:true}:{})})}
    messages.push({role:'user',content:results});
  }
  return {text,sources:sources.slice(0,5)};
}
sample.limits=async()=>({images:true,webSearch:true});
sample.json=async(prompt,opts={})=>{const r=await sample(prompt+'\nResponde SOLO con el JSON, sin texto antes ni después.',opts);const s=r.text.indexOf('{'),e=r.text.lastIndexOf('}');return JSON.parse(r.text.slice(s,e+1))};

/* micrófono del celular (Safari / Chrome): misma forma que el dictado de Claude */
function makeDictation(){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR)return null;
  let rec=null,on=false;const H={p:[],f:[],s:[]};const emit=(k,v)=>H[k].forEach(f=>{try{f(v)}catch(e){}});
  function mk(lang){const r=new SR();r.lang=lang||'es-CO';r.continuous=true;r.interimResults=true;
    r.onresult=ev=>{for(let i=ev.resultIndex;i<ev.results.length;i++){const x=ev.results[i],t=x[0].transcript;x.isFinal?emit('f',{text:t}):emit('p',{text:t})}};
    r.onstart=()=>emit('s',{state:'listening'});
    r.onerror=ev=>{if(ev.error==='not-allowed'||ev.error==='service-not-allowed'){on=false;emit('s',{state:'idle',reason:'not_granted'})}};
    r.onend=()=>{if(on){try{r.start()}catch(e){on=false;emit('s',{state:'idle',reason:'stopped'})}}else emit('s',{state:'idle',reason:'stopped'})};return r}
  return {start(o){on=true;rec=mk(o&&o.language);emit('s',{state:'starting'});try{rec.start()}catch(e){on=false;return Promise.reject({code:'unavailable'})}return Promise.resolve()},
    stop(){on=false;try{rec&&rec.stop()}catch(e){}return Promise.resolve()},active(){return on},
    onPartial(f){H.p.push(f);return()=>{}},onFinal(f){H.f.push(f);return()=>{}},onState(f){H.s.push(f);return()=>{}}};
}
/* iPhone (y navegadores sin reconocimiento): graba, detecta cuándo terminas de hablar y transcribe en el servidor */
function makeRecorderDictation(){
  if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)return null;
  let on=false,paused=false,stream=null,ctx=null,an=null,timer=null,rec=null,chunks=[],talking=false,loud=0,quiet=0;
  const H={p:[],f:[],s:[]};const emit=(k,v)=>H[k].forEach(f=>{try{f(v)}catch(e){}});
  const mime=['audio/mp4','audio/webm;codecs=opus','audio/webm'].find(m=>MediaRecorder.isTypeSupported?.(m))||'';
  async function openMic(){stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});
    const src=ctx.createMediaStreamSource(stream);an=ctx.createAnalyser();an.fftSize=1024;src.connect(an);loud=quiet=0;talking=false;
    const buf=new Float32Array(an.fftSize);clearInterval(timer);
    timer=setInterval(()=>{if(!an||paused)return;an.getFloatTimeDomainData(buf);let e=0;for(const x of buf)e+=x*x;const rms=Math.sqrt(e/buf.length);
      if(rms>0.025){loud++;quiet=0}else{quiet++;loud=0}
      if(!talking&&loud>=3){talking=true;chunks=[];rec=new MediaRecorder(stream,mime?{mimeType:mime}:{});rec.ondataavailable=ev=>ev.data.size&&chunks.push(ev.data);rec.onstop=send;rec.start();emit('p',{text:'…'})}
      if(talking&&(quiet>=14||(rec&&Date.now()-rec._t>20000))){talking=false;try{rec.stop()}catch(e){}}
      if(rec&&!rec._t)rec._t=Date.now();
    },50);
    emit('s',{state:'listening'});}
  function closeMic(){clearInterval(timer);timer=null;try{rec&&rec.state!=='inactive'&&rec.stop()}catch(e){}talking=false;stream&&stream.getTracks().forEach(t=>t.stop());stream=null;an=null}
  async function send(){const blob=new Blob(chunks,{type:(rec&&rec.mimeType)||mime||'audio/mp4'});if(blob.size<4000)return;
    emit('p',{text:'(entendiendo…)'});
    try{const b64=await new Promise(ok=>{const fr=new FileReader();fr.onload=()=>ok(String(fr.result).split(',')[1]);fr.readAsDataURL(blob)});
      const r=await fetch('/api/voz',{method:'POST',headers:{'content-type':'application/json','x-clara-code':getCode()},body:JSON.stringify({op:'stt',audio:b64,mime:blob.type})});
      const j=await r.json();if(j.text&&j.text.trim())emit('f',{text:j.text.trim()});else emit('p',{text:''})}catch(e){emit('p',{text:''})}}
  return {
    start(){on=true;paused=false;ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();ctx.resume?.();emit('s',{state:'starting'});
      return openMic().catch(e=>{on=false;emit('s',{state:'idle',reason:'not_granted'});throw {code:'not_granted'}})},
    stop(){on=false;closeMic();emit('s',{state:'idle',reason:'stopped'});return Promise.resolve()},active(){return on},
    pause(){if(!on||paused)return;paused=true;closeMic()},               // mientras Clara habla: suelta el micrófono (el sonido va al parlante)
    resume(){if(!on||!paused)return;paused=false;openMic().catch(()=>{})},
    onPartial(f){H.p.push(f);return()=>{}},onFinal(f){H.f.push(f);return()=>{}},onState(f){H.s.push(f);return()=>{}}};
}
const IOS=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const DICT=(!IOS&&makeDictation())||makeRecorderDictation();
window.__claraMic=DICT;
/* voz natural (ElevenLabs vía /api/voz): cola de frases que se piden en paralelo y suenan en orden */
const SIL='data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//NwwAAAAAAAAAAAAEluZm8AAAAPAAAACAAAA/oAR0dHR0dHR0dHR0dHYmJiYmJiYmJiYmJifHx8fHx8fHx8fHx8fJaWlpaWlpaWlpaWlrGxsbGxsbGxsbGxsbHLy8vLy8vLy8vLy8vl5eXl5eXl5eXl5eXl////////////////AAAAAExhdmM2MC4zMQAAAAAAAAAAAAAAACQC1AAAAAAAAAP6yysejgAAAAAAAAAAAAAAAAD/80DEAAAAA0gAAAAATEFNRTMuMTAwVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQsRbAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQMSkAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NCxKMAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NAxKQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/80LEowAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/80DEpAAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQsSjAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ==';
const TTSN={ok:true,q:[],playing:false,au:new Audio(),onidle:null,onstart:null,fallback:null,
  say(text){if(!text||!text.trim())return;const p=fetch('/api/voz',{method:'POST',headers:{'content-type':'application/json','x-clara-code':getCode()},body:JSON.stringify({op:'tts',text:text.trim()})}).then(r=>r.ok?r.blob():Promise.reject(r.status));
    p.catch(()=>{});this.q.push({p,text});if(!this.playing)this.next()},
  async next(){const it=this.q.shift();if(!it){this.playing=false;this.onidle&&this.onidle();return}this.playing=true;
    try{const b=await it.p;const u=URL.createObjectURL(b);this.au.src=u;this.onstart&&this.onstart();await this.au.play();await new Promise(ok=>{this.au.onended=ok;this.au.onerror=ok});URL.revokeObjectURL(u)}
    catch(e){if(e===501)this.ok=false;this.playing=false;const rest=[it.text,...this.q.map(x=>x.text)];this.q=[];this.fallback&&this.fallback(rest.join(' '));return}
    this.next()},
  cancel(){this.q=[];try{this.au.pause()}catch(e){}this.playing=false},
  unlock(){try{this.au.playsInline=true;this.au.src=SIL;this.au.play().catch(()=>{})}catch(e){}}};
window.__claraTTS=TTSN;
/* ¿está la voz natural? (sin clave responde 501 al instante) */
TTSN.ok=false;fetch('/api/voz',{method:'POST',headers:{'content-type':'application/json','x-clara-code':getCode()},body:JSON.stringify({op:'tts',text:'.'})}).then(r=>{TTSN.ok=r.ok}).catch(()=>{});
/* el iPhone solo deja sonar la voz si se "desbloquea" en el primer toque */
let voiceUnlocked=false;
document.addEventListener('touchend',()=>{if(voiceUnlocked)return;voiceUnlocked=true;TTSN.unlock();try{const u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u)}catch(e){}},{capture:true});
document.addEventListener('click',()=>{if(!voiceUnlocked){voiceUnlocked=true;TTSN.unlock()}},{capture:true});
const perms={state:async()=>'granted',request:async()=>({sample:'granted',tts:'granted'})};
window.claude={use:async n=>({sample,dictation:DICT,permissions:perms}[n]||null)};
})();

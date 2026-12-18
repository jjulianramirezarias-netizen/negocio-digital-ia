/* Clara piloto: reemplaza las funciones de Claude del prototipo por las del celular + servidor propio */
(function(){
const CODE_KEY='clara_code';
function getCode(){try{return localStorage.getItem(CODE_KEY)||''}catch(e){return ''}}
function askCode(){const c=(prompt('Código de acceso de Clara (te lo da Julián):')||'').trim();try{localStorage.setItem(CODE_KEY,c)}catch(e){}return c}

/* registro de eventos para diagnosticar (sin lo que la persona dice): llega a los registros de Netlify */
const SID=Math.random().toString(36).slice(2,8),T0=Date.now(),EV=[];
function T(e,x){EV.push([Math.round((Date.now()-T0)/100)/10,e,x===undefined?'':String(x).slice(0,60)]);if(EV.length>80)EV.splice(0,EV.length-80)}
function flush(){if(!EV.length)return;const ev=EV.splice(0);fetch('/api/voz',{method:'POST',keepalive:true,headers:{'content-type':'application/json','x-clara-code':getCode()},body:JSON.stringify({op:'log',sid:SID,ua:(navigator.userAgent.match(/(iPhone|Android|Mac|Windows)[^;)]*/)||[''])[0],ev})}).catch(()=>{})}
setInterval(flush,8000);document.addEventListener('visibilitychange',()=>{if(document.hidden)flush()});
window.__claraT=T;
/* modo prueba (?prueba=1): micrófono falso que "habla" cuando Clara escucha, y oído con frases fijas. Sirve para probar muchos turnos seguidos. */
const PRUEBA=/[?&]prueba=1/.test(location.search);
const FRASES=['Hola Clara','¿Qué tengo pendiente hoy?','Ábreme mis medicamentos','¿Para qué sirve el losartán?','Llévame a citas y trámites','Ponme un aviso para tomar agua a las 3 de la tarde','¿Dónde reclamo mis medicamentos?','Vuelve al inicio','Muchas gracias Clara'];
let fraseN=0;window.__claraPrueba={turnos:[]};
if(PRUEBA&&navigator.mediaDevices){const AC=window.AudioContext||window.webkitAudioContext;let fc,g;
  navigator.mediaDevices.getUserMedia=async()=>{if(!fc){fc=new AC();const o=fc.createOscillator();o.frequency.value=220;g=fc.createGain();g.gain.value=0;o.connect(g);o.start()}fc.resume();const d=fc.createMediaStreamDestination();g.connect(d);return d.stream};
  window.__claraHabla=()=>{if(!g||fraseN>=FRASES.length)return;fc.resume();const t=fc.currentTime;g.gain.setValueAtTime(0.25,t+0.05);g.gain.setValueAtTime(0,t+1.3)}}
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
  let text='',container,sources=[],acts=[];
  for(let round=0;round<8;round++){
    let roundText='';const pre=()=>text&&!/\s$/.test(text)?' ':'';  // separa las frases de una vuelta y la siguiente
    const m=await call({system,messages,tools,web:!!opts.webSearch,container,voz:true},d=>{roundText+=d;opts.onText&&opts.onText({text:text+pre()+roundText,delta:d})},opts.signal);
    if(m.container?.id)container=m.container.id;
    for(const b of m.content||[]){if(b.type==='text'&&b.text)text+=pre()+b.text;if(b.type==='web_search_tool_result'&&Array.isArray(b.content))for(const s of b.content)if(s.url)sources.push({url:s.url,title:s.title})}
    if(m.stop_reason==='refusal'){text=text||'Prefiero no responder eso. Si es sobre tu salud, consúltalo con tu médico.';break}
    messages.push({role:'assistant',content:m.content});
    if(m.stop_reason==='pause_turn')continue;
    if(m.stop_reason!=='tool_use')break;
    const calls=(m.content||[]).filter(b=>b.type==='tool_use'),quick=opts.quick&&calls.length&&calls.every(b=>opts.quick.includes(b.name));
    const results=[];
    for(const b of m.content)if(b.type==='tool_use'){const t=(opts.tools||[]).find(x=>x.name===b.name);let out,err=false;acts.push(b.name+' '+JSON.stringify(b.input||{}).slice(0,100));
      try{out=t?await t.execute(b.input||{},{signal:opts.signal}):'herramienta no existe';}catch(e){out=String(e?.message||e);err=true}
      results.push({type:'tool_result',tool_use_id:b.id,content:typeof out==='string'?out:JSON.stringify(out??'ok'),...(err?{is_error:true}:{})})}
    messages.push({role:'user',content:results});
    if(quick){if(!roundText.trim()){const s=calls.map(b=>opts.quickSay?.(b.name,b.input||{})).filter(Boolean).join(' ');if(s){text+=(text?' ':'')+s;opts.onText&&opts.onText({text,delta:s})}}break}
  }
  return {text,sources:sources.slice(0,5),actions:acts};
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
/* iPhone (y navegadores sin reconocimiento): graba, detecta cuándo terminas de hablar y transcribe en el servidor.
   Rápido: a los 0,35 s de silencio ya manda lo grabado (sin parar de grabar); si sigues callado, esa respuesta vale; si vuelves a hablar, se descarta. */
async function stt(blob,again,ms=8000){if(PRUEBA){await new Promise(r=>setTimeout(r,700));const f=FRASES[fraseN++]||'';T('oido_prueba',fraseN);window.__claraPrueba.turnos.push({n:fraseN,oido:Date.now()});return f}
  T('oido_envia',blob.size);const t0=performance.now();const ac=new AbortController();const to=setTimeout(()=>ac.abort(),ms);let r;
  try{r=await fetch('/api/voz?op=stt',{method:'POST',headers:{'content-type':(blob.type||'audio/mp4').split(';')[0],'x-clara-code':getCode()},body:blob,signal:ac.signal})}
  catch(e){clearTimeout(to);T('oido_error',e&&e.name);if(!again&&ms>=8000)return stt(blob,true,8000);throw e}clearTimeout(to);
  if(r.status===401&&!again){askCode();return stt(blob,true)}             // sin código o código malo: lo pide y reintenta
  const j=await r.json().catch(()=>({}));window.__claraSTTms=Math.round(performance.now()-t0);T('oido_ok',r.status+' '+window.__claraSTTms+'ms');window.__claraSTTlast={status:r.status,j};
  const t=String(j.text||'').trim();return r.ok&&/[a-záéíóúñü0-9]/i.test(t)&&!/^\[?silencio\]?\.?$/i.test(t)?t:''}
function makeRecorderDictation(){
  if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)return null;
  const FR=40,SPEC=350,END=700,MAX=20000; // ms por cuadro, silencio para adelantar, silencio final, máximo
  let on=false,paused=false,stream=null,ctx=null,src=null,an=null,timer=null,rec=null,chunks=[],talking=false,loud=0,quiet=0,spec=null,seq=0,tStart=0;
  let gen=0,dead=0,revives=0,heard=false; // gen: invalida aperturas viejas del micrófono (antes quedaban micrófonos abiertos y se trababa)
  const H={p:[],f:[],s:[]};const emit=(k,v)=>H[k].forEach(f=>{try{f(v)}catch(e){}});
  const mime=['audio/mp4','audio/webm;codecs=opus','audio/webm'].find(m=>MediaRecorder.isTypeSupported?.(m))||'';
  const blobNow=()=>new Blob(chunks,{type:(rec&&rec.mimeType)||mime||'audio/mp4'});
  function done(text){talking=false;spec=null;loud=quiet=0;const r=rec;rec=null;if(r){r.onstop=null;try{r.state!=='inactive'&&r.stop()}catch(e){}}
    if(text)emit('f',{text});else{emit('p',{text:''});emit('s',{state:'listening'})}}
  function nada(){done('');emit('p',{text:'(no te entendí, repite por favor)'});setTimeout(()=>emit('p',{text:''}),2500)}
  function full(){const r=rec;if(!r)return;const g=gen;r.onstop=async()=>{const b=blobNow();if(b.size<3000){done('');return}emit('p',{text:'(entendiendo…)'});try{const t=await stt(b);if(g!==gen&&paused)return;t?done(t):nada()}catch(e){nada()}};try{r.stop()}catch(e){done('')}}
  function speculate(){const my={id:++seq,live:true,res:undefined};spec=my;try{rec.requestData()}catch(e){}
    setTimeout(()=>{if(!my.live)return;const b=blobNow();if(b.size<3000){my.res='';return}emit('p',{text:'(entendiendo…)'});
      stt(b,true,5000).then(t=>{my.res=t;if(my.live&&spec===my&&talking&&t)done(t)}).catch(()=>{my.res=''})},60)}
  const race=(p,ms)=>Promise.race([p,new Promise(r=>setTimeout(r,ms))]);
  async function ensureCtx(){const AC=window.AudioContext||window.webkitAudioContext;if(!ctx)ctx=new AC();
    if(ctx.state!=='running')await race(ctx.resume?.().catch(()=>{}),500);
    if(ctx.state!=='running'){T('ctx_'+ctx.state);try{ctx.close()}catch(e){}ctx=new AC();await race(ctx.resume?.().catch(()=>{}),500);T('ctx_nuevo_'+ctx.state)}}
  function stopStream(){try{src&&src.disconnect()}catch(e){}src=null;an=null;stream&&stream.getTracks().forEach(t=>{t.onended=t.onmute=null;t.stop()});stream=null}
  async function openMic(){const my=++gen,t0=performance.now();
    const s=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});
    if(my!==gen||!on||paused){s.getTracks().forEach(t=>t.stop());return}   // ya no hace falta: se cierra, no queda colgado
    stopStream();stream=s;await ensureCtx();if(my!==gen||!on||paused){stopStream();return}
    const tr=s.getAudioTracks()[0];if(tr){tr.onended=()=>{if(stream===s)revive('pista_terminada')};tr.onmute=()=>T('pista_muda')}
    src=ctx.createMediaStreamSource(s);an=ctx.createAnalyser();an.fftSize=1024;src.connect(an);loud=quiet=0;talking=false;dead=0;
    const buf=new Float32Array(an.fftSize);clearInterval(timer);
    timer=setInterval(()=>{if(!an||paused||my!==gen)return;if(ctx.state!=='running')ctx.resume?.().catch(()=>{});
      an.getFloatTimeDomainData(buf);let e=0;for(const x of buf)e+=x*x;const rms=Math.sqrt(e/buf.length);
      if(rms<1e-7){if(++dead>=125&&!talking&&revives<3){revive('micro_sin_senal');return}}else{dead=0;if(rms>0.01){heard=true;revives=0}}
      if(rms>0.022){loud++;quiet=0}else{quiet++;if(quiet>2)loud=0}
      if(!talking&&loud>=2){talking=true;chunks=[];spec=null;tStart=Date.now();rec=new MediaRecorder(stream,{...(mime?{mimeType:mime}:{}),audioBitsPerSecond:32000});rec.ondataavailable=ev=>ev.data.size&&chunks.push(ev.data);rec.start(1000);emit('p',{text:'…'});emit('s',{state:'hearing'});return}
      if(!talking)return;
      if(loud>=2&&spec){spec.live=false;spec=null}                       // volvió a hablar: lo adelantado no vale
      const sil=quiet*FR;
      if(sil>=SPEC&&!spec)speculate();
      if(sil>=END||Date.now()-tStart>MAX){
        if(spec&&spec.res===undefined)return;                             // ya va en camino: esperar esa respuesta
        if(spec&&spec.res){done(spec.res);return}
        if(spec)spec.live=false;spec=null;talking=false;full()}         // sin respuesta útil: archivo completo
    },FR);
    emit('s',{state:'listening'});T('micro_abierto',Math.round(performance.now()-t0)+'ms '+ctx.state)}
  function closeMic(){clearInterval(timer);timer=null;if(spec)spec.live=false;spec=null;const r=rec;rec=null;if(r){r.onstop=null;try{r.state!=='inactive'&&r.stop()}catch(e){}}talking=false;stopStream()}
  function revive(why){T('reabrir',why);if(!on||paused)return;revives++;closeMic();emit('s',{state:'reconnecting'});
    setTimeout(()=>{if(on&&!paused)openMic().catch(e=>{T('reabrir_falla',e&&e.name);emit('s',{state:'dead'})})},300)}
  return {
    start(){on=true;paused=false;revives=0;const AC=window.AudioContext||window.webkitAudioContext;if(!ctx||ctx.state==='closed')ctx=new AC();ctx.resume?.();emit('s',{state:'starting'});
      return openMic().catch(e=>{T('micro_negado',e&&e.name);on=false;emit('s',{state:'idle',reason:'not_granted'});throw {code:'not_granted'}})},
    stop(){on=false;gen++;closeMic();emit('s',{state:'idle',reason:'stopped'});return Promise.resolve()},active(){return on},
    pause(){if(!on||paused)return;paused=true;gen++;closeMic()},        // mientras Clara habla: suelta el micrófono (el sonido va al parlante)
    resume(){if(!on||!paused)return;paused=false;openMic().catch(e=>{T('reabrir_falla',e&&e.name);emit('s',{state:'dead'})})},
    isPaused(){return on&&paused},
    onPartial(f){H.p.push(f);return()=>{}},onFinal(f){H.f.push(f);return()=>{}},onState(f){H.s.push(f);return()=>{}}};
}
window.__claraSTT=stt;
const IOS=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const DICT=((!IOS&&!PRUEBA)&&makeDictation())||makeRecorderDictation();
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
/* sin código guardado (p. ej. Chrome nuevo en el iPhone) el oído fallaba en silencio: se pide y se comprueba al abrir */
async function ensureCode(){for(let i=0;i<3;i++){const r=await fetch('/api/voz',{method:'POST',headers:{'content-type':'application/json','x-clara-code':getCode()},body:JSON.stringify({op:'ping'})}).catch(()=>null);
  if(!r||r.status!==401)return;askCode()}}
TTSN.ok=false;ensureCode().then(()=>fetch('/api/voz',{method:'POST',headers:{'content-type':'application/json','x-clara-code':getCode()},body:JSON.stringify({op:'tts',text:'.'})})).then(r=>{TTSN.ok=r.ok}).catch(()=>{});
/* el iPhone solo deja sonar la voz si se "desbloquea" en el primer toque */
let voiceUnlocked=false;
document.addEventListener('touchend',()=>{if(voiceUnlocked)return;voiceUnlocked=true;TTSN.unlock();try{const u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u)}catch(e){}},{capture:true});
document.addEventListener('click',()=>{if(!voiceUnlocked){voiceUnlocked=true;TTSN.unlock()}},{capture:true});
const perms={state:async()=>'granted',request:async()=>({sample:'granted',tts:'granted'})};
window.claude={use:async n=>({sample,dictation:DICT,permissions:perms}[n]||null)};
})();

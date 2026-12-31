/* Đăng nhập bằng tên, mật khẩu và đồng bộ tiến độ giữa các máy.
   Luôn lưu trên máy trước, rồi mới gửi lên mạng; mất mạng vẫn học bình thường.
   Khi gộp hai máy: xét từng từ, từng câu và giữ bản mới hơn, không ghi đè cả cục. */

/* ---------- Làm sạch dữ liệu nhận từ ngoài (mạng, file nhập) ---------- */
function cleanData(d){
  const N=v=>Number.isFinite(+v)?+v:0,T=(v,n=300)=>String(v??'').slice(0,n),obj=o=>o&&typeof o==='object'?o:{};
  const map=(o,f,ok=()=>true)=>Object.fromEntries(Object.entries(obj(o)).filter(([k])=>ok(k)).map(([k,v])=>[k,f(v,k)]));
  const isDay=k=>/^\d{4}-\d\d-\d\d$/.test(k),out=defaults(),se=obj(d.settings);
  out.states=map(d.states,(s,id)=>({id,ease:Math.max(1.3,N(s.ease)||2.5),iv:N(s.iv),reps:N(s.reps),due:N(s.due),lapses:N(s.lapses),stage:STAGE_VI[s.stage]&&s.stage!=='new'?s.stage:'learning',added:N(s.added),u:N(s.u)}),k=>BY_ID[k]);
  for(const k of ['log','newLog','partLog'])out[k]=map(d[k],N,isDay);
  out.notes=map(d.notes,v=>T(v,2000),k=>BY_ID[k]);out.noteT=map(d.noteT,N,k=>BY_ID[k]);
  for(const k of ['p2','q'])out[k]=map(d[k],r=>({n:N(r.n),wrong:N(r.wrong),last:N(r.last)?1:0,u:N(r.u),...(N(r.box)?{box:Math.min(3,N(r.box)),due:N(r.due)}:{})}),k2=>QS[k2]||(k==='q'&&isBookId(k2)));
  out.nghe=map(d.nghe,r=>({p:T(r.p,40).replace(/[^A-D01-]/g,''),u:N(r.u),n:N(r.n)}),isNgId);
  out.errors=(Array.isArray(d.errors)?d.errors:[]).slice(0,1500).map(e=>({t:N(e.t),done:!!e.done,src:T(e.src,10),ref:T(e.ref,80),kind:T(e.kind,20),picked:T(e.picked),...(e.type?{type:T(e.type,10)}:{})})).filter(e=>e.src==='chunk'?BY_ID[e.ref]:QS[e.ref]||isBookId(e.ref)); /* câu của 10 đề vẫn giữ, kể cả khi máy này chưa tải xong đề */
  out.exams=(Array.isArray(d.exams)?d.exams:[]).slice(0,50).filter(x=>EXAMS[x.mode]&&N(x.total)>0).map(x=>({t:N(x.t),mode:x.mode,ok:N(x.ok),total:N(x.total),parts:map(x.parts,a=>[N(a[0]),N(a[1])],k=>PARTS[k])}));
  const s=out.settings;
  if(N(se.newPerDay))s.newPerDay=Math.max(1,Math.min(40,N(se.newPerDay)));
  if(['mix','word','exam','chunk'].includes(se.deck))s.deck=se.deck;
  if(se.accent==='mix'||ACCENTS[se.accent])s.accent=se.accent;
  if(['auto','light','dark'].includes(se.theme))s.theme=se.theme;
  if(isDay(se.examDate||''))s.examDate=se.examDate;
  if([15,30,45].includes(+se.len))s.len=+se.len;
  if(['en','vi'].includes(se.fcDir))s.fcDir=se.fcDir;
  if(['flash','quiz'].includes(se.revMode))s.revMode=se.revMode;
  s.p2text=!!se.p2text;out.setT=N(d.setT);out.resetT=N(d.resetT);
  return out;
}

/* ---------- Gộp hai bản tiến độ ---------- */
function mergeData(a,b){
  if((a.resetT||0)!==(b.resetT||0))return (a.resetT||0)>(b.resetT||0)?a:b; /* đã bấm xóa tiến độ ở một máy */
  const out={...a},time=(x)=>x.u||x.added||0;
  const newer=(m,n,f)=>{const r={...m};for(const k in n){const x=r[k],y=n[k];if(!x||f(y)>f(x)||(f(y)===f(x)&&(y.reps??y.n)>(x.reps??x.n)))r[k]=y}return r};
  out.states=newer(a.states,b.states,time);out.p2=newer(a.p2,b.p2,time);out.q=newer(a.q,b.q,time);out.nghe=newer(a.nghe||{},b.nghe||{},time);
  for(const k of ['log','newLog','partLog']){out[k]={...a[k]};for(const d in b[k])out[k][d]=Math.max(out[k][d]||0,b[k][d])}
  out.notes={...a.notes};out.noteT={...a.noteT};
  for(const k in b.notes)if(!(k in out.notes)||(b.noteT[k]||0)>(out.noteT[k]||0)){out.notes[k]=b.notes[k];out.noteT[k]=b.noteT[k]||0}
  const errs=new Map();
  [...a.errors,...b.errors].forEach(e=>{const k=[e.t,e.src,e.ref,e.kind].join('|'),x=errs.get(k);errs.set(k,x?{...x,done:x.done||e.done}:e)});
  out.errors=[...errs.values()].sort((x,y)=>y.t-x.t).slice(0,1500);
  const ex=new Map([...a.exams,...b.exams].map(x=>[x.t+x.mode,x]));
  out.exams=[...ex.values()].sort((x,y)=>y.t-x.t).slice(0,50);
  if((b.setT||0)>(a.setT||0)){out.settings=b.settings;out.setT=b.setT}
  return out;
}
const stable=v=>JSON.stringify(v,(k,x)=>x&&typeof x==='object'&&!Array.isArray(x)?Object.fromEntries(Object.keys(x).sort().map(i=>[i,x[i]])):x);
const hasProgress=d=>Object.keys(d.states).length+Object.keys(d.p2).length+Object.keys(d.q).length>0;

/* ---------- Đồng bộ ---------- */
const sync={busy:false,again:false,timer:null,state:SYNC_URL?'wait':'off',at:0};
const SYNC_TEXT={
  off:()=>'Chưa bật đồng bộ. Tiến độ đang lưu riêng trên máy này.',
  wait:()=>'Đang chờ đồng bộ…',busy:()=>'Đang đồng bộ…',
  ok:()=>'Đã đồng bộ lúc '+new Date(sync.at).toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'})+'.',
  err:()=>'Chưa gửi được lên mạng. Tiến độ vẫn an toàn trên máy này, trang sẽ tự thử lại.',
  pw:()=>'Tên này đã được tạo trên máy khác với mật khẩu khác, nên chưa đồng bộ. Hãy đăng xuất rồi đăng nhập bằng mật khẩu đó.'
};
const dbUrl=p=>SYNC_URL.replace(/\/+$/,'')+'/'+p+'.json';
async function getJSON(p){const r=await fetch(dbUrl(p),{cache:'no-store'});if(!r.ok)throw new Error('HTTP '+r.status);return r.json()}
let namedKey=''; /* đã chắc chắn tên có trong /names ở lần mở trang này */
function setSync(s){sync.state=s;$$('[data-sync]').forEach(e=>{e.textContent=SYNC_TEXT[s]()})}
function queueSync(ms=4000){if(!SYNC_URL||!USER.id)return;clearTimeout(sync.timer);sync.timer=setTimeout(syncNow,ms)}
async function syncNow(tries=0){
  if(!SYNC_URL||!USER.id)return;
  if(sync.busy){sync.again=true;return}
  sync.busy=true;setSync('busy');clearTimeout(sync.timer);
  const {id,key}=USER,url=dbUrl('progress/'+key);let retry=false;
  try{
    const res=await fetch(url,{headers:{'X-Firebase-ETag':'true'},cache:'no-store'});
    if(!res.ok)throw new Error('HTTP '+res.status);
    const etag=res.headers.get('ETag'),raw=await res.json();
    const taken=namedKey===key||await getJSON('names/'+id);
    if(USER.key!==key)return; /* đã đổi tên trong lúc chờ */
    if(!raw&&taken&&namedKey!==key){setSync('pw');return}
    const remote=raw&&raw.data?cleanData(JSON.parse(raw.data)):null,before=stable(S);
    if(remote)S=mergeData(S,remote);
    const now=stable(S),changed=now!==before;
    if(changed)persist();
    if(!remote||stable(remote)!==now){
      const put=await fetch(url,{method:'PUT',headers:{'Content-Type':'application/json',...(etag?{'if-match':etag}:{})},body:JSON.stringify({name:USER.name,t:Date.now(),data:JSON.stringify(S)})});
      if(put.status===412)retry=true; /* máy khác vừa ghi trước: đọc lại rồi gộp tiếp */
      else if(!put.ok)throw new Error('HTTP '+put.status);
    }
    /* Ghi tên sau khi đã có tiến độ, để mất mạng giữa chừng không khóa nhầm tên */
    if(!retry&&!taken){const p=await fetch(dbUrl('names/'+id),{method:'PUT',headers:{'Content-Type':'application/json'},body:'true'});if(!p.ok)throw new Error('HTTP '+p.status)}
    if(USER.key!==key)return;
    if(!retry)namedKey=key;
    sync.at=Date.now();setSync(retry?'wait':'ok');
    /* Có dữ liệu mới từ máy khác thì vẽ lại, trừ khi đang làm bài hoặc đang gõ */
    if(changed&&!document.body.classList.contains('focus')&&!$('.modal-bg')&&!document.activeElement?.matches('input,textarea,select'))route();
  }catch(e){console.warn('Đồng bộ lỗi:',e);if(USER.key===key){setSync('err');clearTimeout(sync.timer);sync.timer=setTimeout(syncNow,60000)}}
  finally{sync.busy=false;if(retry&&tries<4)setTimeout(()=>syncNow(tries+1),300*(tries+1));else if(sync.again||USER.key!==key){sync.again=false;queueSync(1000)}}
}
document.addEventListener('visibilitychange',()=>syncNow());
window.addEventListener('online',()=>syncNow());

/* ---------- Đăng nhập ----------
   Mật khẩu không được lưu hay gửi đi. Từ tên + mật khẩu, trang tính ra một mã dài 64 ký tự,
   và tiến độ nằm ở /progress/<mã>. Không có mật khẩu thì không tìm ra chỗ lưu.
   /names/<tên> chỉ ghi "tên này đã có người dùng", để báo sai mật khẩu. */
const slugOf=n=>String(n).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/gi,'d').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,40);
function knownNames(){try{return JSON.parse(localStorage.getItem('chunklab.names'))||[]}catch(e){return []}}
async function deriveKey(id,pw){
  const enc=new TextEncoder(),k=await crypto.subtle.importKey('raw',enc.encode(pw.normalize('NFC')),'PBKDF2',false,['deriveBits']);
  const bits=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:enc.encode('toeic-duc|'+id),iterations:300000},k,256);
  return [...new Uint8Array(bits)].map(b=>b.toString(16).padStart(2,'0')).join('');
}
/* Trả về: 'ok' đúng mật khẩu, 'new' tên chưa có, 'wrong' sai mật khẩu, 'net' cần mạng để kiểm tra */
async function checkLogin(id,key){
  const known=(knownNames().find(u=>u.id===id)||{}).key;
  if(SYNC_URL)try{
    if(await getJSON('progress/'+key))return 'ok';
    if(await getJSON('names/'+id))return 'wrong';
    return 'new';
  }catch(e){if(!known)return 'net'}
  return known?(known===key?'ok':'wrong'):'new';
}
function enter(name,id,key){
  USER={id,name,key};localStorage.setItem('chunklab.user',JSON.stringify(USER));
  localStorage.setItem('chunklab.names',JSON.stringify([USER,...knownNames().filter(u=>u.id!==id)].slice(0,5)));
  S=load();
  /* Lần đầu tạo tên trên máy này: nhận luôn tiến độ đã học trước khi có đăng nhập */
  if(!localStorage.getItem('chunklab.adopted')){
    const old=load('chunklab.v1');
    if(hasProgress(old))S=mergeData(S,{...old,resetT:S.resetT||0,setT:old.setT||1});
    localStorage.setItem('chunklab.adopted',id);
  }
  settingsSeen=JSON.stringify(S.settings);persist();syncNow();loadBook();
}
async function logout(){
  await Promise.race([syncNow(),new Promise(r=>setTimeout(r,3000))]); /* gửi nốt phần vừa học */
  USER={id:'',name:'',key:''};localStorage.removeItem('chunklab.user');S=defaults();dropBook();settingsSeen=JSON.stringify(S.settings);location.hash='#/';route();
}
function viewLogin(){
  const names=knownNames().filter(u=>u&&u.id);
  return `<div class="login"><form id="loginForm"><h1>TOEIC - DUC</h1><p>Nhập tên và mật khẩu để vào học. Dùng đúng tên và mật khẩu này trên máy khác để học tiếp.</p>
    <label for="loginName">Tên của bạn</label><input class="input" id="loginName" maxlength="30" autocomplete="username" autocapitalize="words" value="${esc(names[0]?names[0].name:'')}" required>
    <label for="loginPw">Mật khẩu</label><input class="input" id="loginPw" type="password" maxlength="100" autocomplete="current-password" required>
    <div id="pw2box" hidden><label for="loginPw2">Nhập lại mật khẩu</label><input class="input" id="loginPw2" type="password" maxlength="100" autocomplete="new-password"></div>
    <label class="chk"><input type="checkbox" id="showPw">Hiện mật khẩu</label>
    <p id="loginErr" class="err" role="alert"></p><button class="btn btn-primary" id="loginGo">Vào học</button>
    <p class="muted">${SYNC_URL?'Hãy ghi lại mật khẩu. Trang không gửi lại mật khẩu được nếu bạn quên.':SYNC_TEXT.off()}</p></form></div>`;
}
function bindLogin(){
  const nm=$('#loginName'),pw=$('#loginPw'),pw2=$('#loginPw2'),box=$('#pw2box'),err=$('#loginErr'),go=$('#loginGo');let busy=false;
  const single=()=>{box.hidden=true;pw2.value='';go.textContent='Vào học'};
  nm.oninput=()=>{single();err.textContent=''};
  $('#showPw').onchange=e=>{pw.type=pw2.type=e.target.checked?'text':'password'};
  $('#loginForm').onsubmit=async e=>{
    e.preventDefault();if(busy)return;
    const name=nm.value.trim().replace(/\s+/g,' '),id=slugOf(name),fail=(m,el)=>{err.textContent=m;el.focus()};err.textContent='';
    if(id.length<2)return fail('Tên cần ít nhất 2 chữ cái hoặc số.',nm);
    if(pw.value.length<6)return fail('Mật khẩu cần ít nhất 6 ký tự.',pw);
    if(!window.crypto||!crypto.subtle)return fail('Trình duyệt không cho dùng mật khẩu ở địa chỉ này. Hãy mở link bắt đầu bằng https://.',pw);
    if(!box.hidden&&pw2.value!==pw.value)return fail('Hai lần nhập mật khẩu chưa giống nhau.',pw2);
    busy=true;go.disabled=true;go.textContent='Đang kiểm tra…';
    let res,key;try{key=await deriveKey(id,pw.value);res=await checkLogin(id,key)}catch(x){console.warn(x);res='net'}
    busy=false;go.disabled=false;go.textContent=box.hidden?'Vào học':'Tạo tên mới';
    if(res==='wrong'){single();return fail('Sai mật khẩu, hoặc tên này đã có người dùng.',pw)}
    if(res==='net')return fail('Chưa kết nối được để kiểm tra mật khẩu. Hãy xem lại mạng rồi thử lại.',pw);
    if(res==='new'&&box.hidden){box.hidden=false;go.textContent='Tạo tên mới';return fail('Tên này chưa có. Nhập lại mật khẩu để tạo mới, hoặc sửa tên nếu gõ nhầm.',pw2)}
    enter(name,id,key);location.hash='#/';route();
  };
  (nm.value?pw:nm).focus();
}

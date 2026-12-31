/* Lõi: lưu dữ liệu, lịch ôn, tiện ích, phát âm */
const BY_ID = Object.fromEntries(CHUNKS.map(c=>[c.id,c]));

/* =========================================================
   STORE — localStorage
   ========================================================= */
/* Mỗi tên đăng nhập có một ô lưu riêng. 'chunklab.v1' là ô cũ, từ trước khi có đăng nhập */
let USER=(()=>{try{const u=JSON.parse(localStorage.getItem('chunklab.user'));if(u&&u.id&&u.key)return u}catch(e){}return{id:'',name:''}})();
const storeKey=()=>USER.id?'chunklab.u.'+USER.id:'chunklab.none';
const DAY=864e5;
const defaults=()=>({states:{},log:{},newLog:{},notes:{},errors:[],p2:{},q:{},nghe:{},partLog:{},exams:[],noteT:{},setT:0,resetT:0,settings:{newPerDay:12,deck:'mix',examDate:'',accent:'mix',accentV:2,p2text:false,fcDir:'en',revMode:'flash'}});
let S=load(),settingsSeen=JSON.stringify(S.settings);
/* Nâng cấp dữ liệu cũ: chuyển sang trộn 4 giọng một lần */
if(S.settings.accentV!==2){S.settings.accent='mix';S.settings.accentV=2;save()}
function load(key=storeKey()){try{const d=JSON.parse(localStorage.getItem(key));if(d&&d.states)return Object.assign(defaults(),d,{settings:Object.assign(defaults().settings,d.settings)})}catch(e){}return defaults()}
function persist(){if(USER.id)localStorage.setItem(storeKey(),JSON.stringify(S))}
function save(){
  const s=JSON.stringify(S.settings);if(s!==settingsSeen){settingsSeen=s;S.setT=Date.now()}
  persist();if(typeof queueSync==='function')queueSync();
}
function dkey(t=Date.now()){const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function startOfDay(t=Date.now()){const d=new Date(t);d.setHours(0,0,0,0);return d.getTime()}

/* SRS — SM-2 cải tiến. q: 0 Quên, 1 Khó, 2 Được, 3 Dễ */
function nextState(st,q,now=Date.now()){
  st={...st,u:now};
  if(q===0){
    if(st.stage==='review'||st.stage==='mastered')st.lapses++;
    st.reps=0;st.iv=0;st.ease=Math.max(1.3,st.ease-.2);st.due=now+10*60e3;st.stage='learning';
    return st;
  }
  let iv;
  if(st.reps===0)iv=[0,1,1,3][q];
  else if(st.reps===1)iv=[0,2,3,6][q];
  else iv=Math.round(st.iv*[0,1.2,st.ease,st.ease*1.3][q]);
  iv=Math.max(1,st.reps>=2&&q>=2?Math.max(iv,st.iv+1):iv);
  if(q===1)st.ease=Math.max(1.3,st.ease-.15);
  if(q===3)st.ease=st.ease+.15;
  st.reps++;st.iv=iv;st.due=startOfDay(now)+iv*DAY;st.stage=iv>=21?'mastered':'review';
  return st;
}
function fmtIv(st,q){if(q===0)return '10 phút';const n=nextState(st,q).iv;return n<30?n+' ngày':Math.round(n/30)+' tháng'}
function newState(id){return{id,ease:2.5,iv:0,reps:0,due:Date.now(),lapses:0,stage:'learning',added:Date.now(),u:Date.now()}}
function logReview(){const k=dkey();S.log[k]=(S.log[k]||0)+1}

/* SỔ LỖI — mỗi lỗi: {t, src:'part2'|'chunk', ref, kind, picked, done} */
const ERR_KIND={
  repeat:{vi:'Lặp từ',area:'Part 2'}, sound:{vi:'Âm gần giống',area:'Part 2'}, type:{vi:'Sai loại câu hỏi',area:'Part 2'},
  meaning:{vi:'Cùng từ, khác nghĩa',area:'Part 2'}, related:{vi:'Liên quan nhưng lạc đề',area:'Part 2'},
  vocab:{vi:'Nhầm nghĩa',area:'Từ vựng'}, recall:{vi:'Quên từ',area:'Từ vựng'}, spelling:{vi:'Sai chính tả',area:'Từ vựng'},
  listening:{vi:'Nghe sót từ',area:'Nghe – chép'}, pos:{vi:'Sai loại từ',area:'Part 5'}
};
const ERR_TIP={
  vocab:'Bạn hay nhầm nghĩa giữa các cụm. Đọc kỹ câu ví dụ và để ý ô “Dễ nhầm”.',
  recall:'Bạn nhận ra cụm nhưng chưa tự nhớ ra được. Quên thật lòng để hệ thống cho ôn sớm hơn.“Quên” thật lòng để hệ thống cho ôn sớm hơn.',
  spelling:'Lỗi chính tả nhỏ. Gõ chậm lại và để ý các chữ câm (receipt, schedule).',
  listening:'Bạn nghe sót từ. Dùng nút “Nghe chậm” và luyện nghe – chép thêm mỗi ngày.',
  pos:'Bạn hay chọn sai loại từ. Nhìn từ đứng trước chỗ trống: a/the → danh từ, be → tính từ, động từ → trạng từ.'
};
const errTip=k=>ERR_TIP[k]||(typeof TRAPS!=='undefined'&&TRAPS[k]?TRAPS[k].tip:'');
function logError(e){S.errors.unshift({t:Date.now(),done:false,...e});if(S.errors.length>1500)S.errors.length=1500}
function resolveErrors(src,ref,kind){S.errors.forEach(e=>{if(e.src===src&&e.ref===ref&&(!kind||e.kind===kind))e.done=true})}
const openErrors=()=>S.errors.filter(e=>!e.done);

/* Derived */
const allStates=()=>Object.values(S.states);
const dueList=()=>allStates().filter(s=>s.due<=Date.now()).sort((a,b)=>a.due-b.due);
const newToday=()=>S.newLog[dkey()]||0;
const newLeft=()=>Math.max(0,S.settings.newPerDay-newToday());
/* Ba kho: 800 từ cơ bản (word), từ hay gặp trong đề (exam) và cụm TOEIC (chunk). 'mix' = xen kẽ cả ba */
const inDeck=(c,d)=>d==='word'?!!c.n&&!c.hot:d==='exam'?!!c.hot:d==='chunk'?!c.n:true;
function unseen(){
  const left=CHUNKS.filter(c=>!S.states[c.id]),d=S.settings.deck;
  if(d!=='mix')return left.filter(c=>inDeck(c,d));
  const ks=['word','chunk','exam'].map(k=>left.filter(c=>inDeck(c,k))),out=[];
  for(let i=0;i<Math.max(...ks.map(k=>k.length));i++)ks.forEach(k=>{if(k[i])out.push(k[i])});
  return out;
}
const learnedIn=d=>CHUNKS.filter(c=>inDeck(c,d)&&S.states[c.id]&&S.states[c.id].reps>0).length;
const learnedCount=()=>allStates().filter(s=>s.reps>0).length;
const masteredCount=()=>allStates().filter(s=>s.stage==='mastered').length;
function streak(){let n=0,t=Date.now();if(!S.log[dkey(t)])t-=DAY;while(S.log[dkey(t)]){n++;t-=DAY}return n}
function stageOf(id){const s=S.states[id];return s?s.stage:'new'}
const STAGE_VI={new:'Mới',learning:'Đang học',review:'Đang ôn',mastered:'Đã thuộc'};

/* =========================================================
   UTIL
   ========================================================= */
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const reEsc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const norm=s=>String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[’‘]/g,"'").replace(/\./g,'').replace(/[^a-z0-9'\- ]/g,' ').replace(/\s+/g,' ').trim();
/* Khoảng cách chỉnh sửa (để nhận ra lỗi chính tả nhỏ) */
function lev(a,b){const m=a.length,n=b.length;if(!m)return n;if(!n)return m;let p=[...Array(n+1).keys()];for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]}
/* So khớp từng từ (nghe – chép). Trả về điểm 0..1 và HTML câu gốc, từ nghe sai/thiếu được gạch chân */
function wordDiff(expected,typed){
  const exp=expected.split(/\s+/).map(o=>({o,n:norm(o)})).filter(t=>t.n);
  const got=norm(typed).split(' ').filter(Boolean);
  const E=exp.length,U=got.length,dp=Array.from({length:E+1},()=>new Array(U+1).fill(0));
  for(let i=E-1;i>=0;i--)for(let j=U-1;j>=0;j--)dp[i][j]=exp[i].n===got[j]?dp[i+1][j+1]+1:Math.max(dp[i+1][j],dp[i][j+1]);
  const hit=new Set();let i=0,j=0;
  while(i<E&&j<U){if(exp[i].n===got[j]){hit.add(i);i++;j++}else if(dp[i+1][j]>=dp[i][j+1])i++;else j++}
  const score=E+U?2*dp[0][0]/(E+U):0;
  return{score,html:exp.map((t,k)=>hit.has(k)?esc(t.o):`<span class="miss">${esc(t.o)}</span>`).join(' ')};
}
/* Cụm liên quan: dùng chung một từ nội dung */
const STOP=new Set('a an the of to for in on at by with from be is are and or your you my our up out off over some each other someone'.split(' '));
const contentWords=c=>norm(c.p).split(' ').filter(w=>w.length>2&&!STOP.has(w));
function related(c){const ws=new Set(contentWords(c));return CHUNKS.filter(x=>x.id!==c.id&&!x.n&&contentWords(x).some(w=>ws.has(w))).slice(0,4)}
const POS_VI={n:'danh từ',v:'động từ',adj:'tính từ',adv:'trạng từ',conj:'liên từ',prep:'giới từ','n/v':'danh từ / động từ'};
const POS_RULE={
  n:'Cần DANH TỪ: thường đứng sau a/an/the, sau tính từ, sau từ sở hữu (our, your) hoặc sau giới từ. Đuôi hay gặp: -tion, -ment, -ance, -ence, -ity, -er/-or, -ee.',
  v:'Cần ĐỘNG TỪ: đứng sau chủ ngữ, sau will/can/must/should, hoặc sau “to”.',
  adj:'Cần TÍNH TỪ: đứng trước danh từ hoặc sau be/become/seem. Đuôi hay gặp: -ive, -able, -ful, -al, -ous, -ed.',
  adv:'Cần TRẠNG TỪ: bổ nghĩa cho động từ hoặc tính từ, thường có đuôi -ly.'
};
const famEntry=(c,w)=>c.fam&&c.fam.find(f=>f[0].split('/')[0]===w);
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const keyRe=k=>new RegExp('(^|[^A-Za-z])('+reEsc(k)+')(?![A-Za-z])','i');
function markKey(c){return esc(c.ex.en).replace(keyRe(esc(c.k)),(m,a,b)=>a+'<mark>'+b+'</mark>')}
function toast(msg){const t=document.createElement('div');t.className='toast';t.textContent=msg;document.body.appendChild(t);setTimeout(()=>t.remove(),2200)}
const ICON={
  speak:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
  x:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  loop:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 0 0-14.9-4M4 4v4h4M4 13a8 8 0 0 0 14.9 4M20 20v-4h-4"/></svg>',
  plus:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M12 8v8M8 12h8"/></svg>',
  ear:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h2l2-6 3 12 3-9 2 5 2-2h4"/></svg>',
  tree:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="12" cy="19" r="2"/><circle cx="19" cy="19" r="2"/><path d="M12 7v10M12 12H5v5M12 12h7v5"/></svg>',
  flip:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 15.5-6.2L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.5 6.2L3 16"/><path d="M3 21v-5h5"/></svg>',
  shuffle:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg>'
};

/* TTS */
let voices=[];
function loadVoices(){voices=speechSynthesis?speechSynthesis.getVoices():[]}
if('speechSynthesis' in window){loadVoices();speechSynthesis.onvoiceschanged=()=>{loadVoices();if(/^#\/settings/.test(location.hash)&&typeof route==='function')route()}}
/* 4 giọng của đề TOEIC. 'mix' = mỗi câu một giọng ngẫu nhiên trong các giọng trình duyệt có */
const ACCENTS={'en-US':'Mỹ','en-GB':'Anh','en-AU':'Úc','en-CA':'Canada'};
/* Chuẩn hóa mã ngôn ngữ: Android có máy trả về "en_us", "EN-US"... → "en-US" */
const vlang=v=>{const p=String(v.lang||'').replace('_','-').split('-');return p[0].toLowerCase()+(p[1]?'-'+p[1].toUpperCase():'')};
const NATURAL=/natural|online|neural|google/i;
function voiceFor(lang){const vs=voices.filter(v=>vlang(v)===lang);return vs.find(v=>NATURAL.test(v.name))||vs[0]||null}
function availableAccents(){return Object.keys(ACCENTS).filter(l=>voiceFor(l))}
function pickLang(except){
  const a=S.settings.accent;
  if(a!=='mix')return a;
  let pool=availableAccents();if(!pool.length)return 'en-US';
  if(except&&pool.length>1)pool=pool.filter(l=>l!==except);
  return pool[Math.floor(Math.random()*pool.length)];
}
let curLang=null; /* giọng của câu/thẻ hiện tại — giữ nguyên khi bấm nghe lại */
/* Chọn giọng nam/nữ cho hội thoại; máy không có đủ giọng thì đổi cao độ */
const FEMALE=/female|zira|aria|jenny|michelle|\bana\b|emma|\bava\b|sonia|libby|maisie|natasha|clara|samantha|karen|moira|hazel|susan|heather|catherine|linda/i;
const MALE=/\bmale|david|mark|guy|eric|roger|christopher|steffan|andrew|brian|ryan|thomas|william|liam|daniel|alex|george|james|richard/i;
const genderOf=v=>FEMALE.test(v.name)?'W':MALE.test(v.name)?'M':'';
function voiceBy(lang,g){
  const en=voices.filter(v=>vlang(v).startsWith('en')&&genderOf(v)===g);
  const same=en.filter(v=>vlang(v)===lang);
  return same.find(v=>NATURAL.test(v.name))||same[0]||en.find(v=>NATURAL.test(v.name))||en[0]||null;
}
function mkUtter(text,rate,lang,g){
  const u=new SpeechSynthesisUtterance(text);u.rate=rate;
  const gv=g&&voiceBy(lang,g);const v=gv||voiceFor(lang)||voices.find(v=>vlang(v).startsWith('en'));if(g&&!gv)u.pitch=g==='M'?.75:1.2;
  u.lang=v?vlang(v):lang;if(v)u.voice=v;return u;
}
/* Phát âm an toàn cho điện thoại:
   - Chrome Android bỏ qua speak() nếu gọi ngay sau cancel() → chờ một nhịp rồi mới phát
   - giữ tham chiếu utterance để không bị dọn bộ nhớ giữa chừng
   - gọi resume() vì Chrome đôi khi kẹt ở trạng thái "paused"
   - nếu giọng được chọn bị lỗi, thử lại một lần chỉ với mã ngôn ngữ */
const ttsKeep=[];let ttsSeq=0;
const tts={lastError:null,lastOk:false,warned:false};
function ttsWarn(err){
  if(tts.warned)return;tts.warned=true;
  const msg=err==='not-allowed'?'Chạm vào nút “Nghe” để bật âm thanh.'
    :(err==='language-unavailable'||err==='voice-unavailable'||err==='synthesis-unavailable')?'Điện thoại chưa có giọng tiếng Anh. Xem Cài đặt → Kiểm tra âm thanh.'
    :'Không phát được âm thanh. Xem Cài đặt → Kiểm tra âm thanh.';
  toast(msg);setTimeout(()=>tts.warned=false,8000);
}
/* Trình duyệt nhúng trong app (Zalo, Facebook, Messenger, Instagram, Android WebView) thường không có giọng đọc */
const IN_APP=/Zalo|FBAN|FBAV|Instagram|Line\/|; wv\)/i.test(navigator.userAgent);
const NO_TTS_MSG=IN_APP?'Trình duyệt trong ứng dụng (Zalo/Facebook) không phát âm được. Bấm ⋮ → “Mở bằng Chrome/Safari”.':'Trình duyệt này không hỗ trợ phát âm. Hãy dùng Chrome (Android) hoặc Safari (iPhone).';
const nativeTTS=()=>window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.TextToSpeech;
function ttsPlay(parts,rate,onStart){
  const capTTS=nativeTTS();
  if(capTTS){
    const my=++ttsSeq;
    (async()=>{
      try{await capTTS.stop()}catch(e){}
      for(const p of parts){
        if(my!==ttsSeq)return;
        try{
          tts.lastOk=true;tts.lastError=null;onStart&&onStart();
          await capTTS.speak({text:p.text,lang:p.lang||'en-US',rate:Math.max(.5,Math.min(1.5,rate||.92)),pitch:p.g==='M'?.82:p.g==='W'?1.12:1,volume:1,category:'ambient'});
        }catch(e){tts.lastError=String(e&&e.message||e);ttsWarn('error')}
      }
    })();
    return;
  }
  if(!('speechSynthesis' in window))return toast(NO_TTS_MSG);
  const ss=speechSynthesis,my=++ttsSeq;
  const go=()=>{
    if(my!==ttsSeq)return; /* đã có lệnh phát mới hơn */
    parts.forEach(p=>{
      const say=(withVoice)=>{
        const u=mkUtter(p.text,rate,p.lang,p.g);if(!withVoice){u.voice=null;}
        ttsKeep.push(u);
        const done=()=>{const i=ttsKeep.indexOf(u);if(i>=0)ttsKeep.splice(i,1)};
        u.onstart=()=>{tts.lastOk=true;tts.lastError=null;onStart&&onStart()};
        u.onend=done;
        u.onerror=e=>{done();const err=e.error||'error';if(err==='interrupted'||err==='canceled')return;
          tts.lastError=err;if(withVoice&&u.voice!==null&&err!=='not-allowed'){say(false);return}ttsWarn(err)};
        ss.speak(u);
      };
      say(true);
    });
    if(ss.paused)ss.resume();
  };
  if(ss.speaking||ss.pending){ss.cancel();setTimeout(go,150)}else go();
}
/* Mở khóa âm thanh ở lần chạm đầu (iOS/Android chỉ cho tự phát sau một thao tác của người dùng) */
function ttsUnlock(){
  if(!('speechSynthesis' in window))return;
  try{const u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u);loadVoices()}catch(e){}
}
document.addEventListener('pointerdown',ttsUnlock,{once:true,capture:true});
function speak(text,rate=.92,lang){ttsPlay([{text,lang:lang||curLang||pickLang()}],rate)}
/* Đọc nối tiếp nhiều đoạn, mỗi đoạn một giọng (Part 2: người hỏi ≠ người đáp) */
function speakSeq(parts,rate=.92,onStart){ttsPlay(parts,rate,onStart)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-speak]');if(b){e.preventDefault();speak(b.dataset.speak,b.dataset.rate?+b.dataset.rate:undefined)}});

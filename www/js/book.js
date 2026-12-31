/* 10 đề thi Đọc. Câu hỏi không nằm trong mã nguồn trang web mà được mã hóa,
   cất trong tài khoản; đăng nhập đúng mới tải và mở được. */
const BOOK={};            /* {số đề: [các bài]} */
let bookLoading=true;
const isBookId=id=>/^b([1-9]|10)-(1\d\d|200)$/.test(id);

/* ---------- Tách file thành đề ---------- */
const BOOK_Q=/^(\d{3})\. (.*?)\s*\(A\)\s*(.*?)\s*\(B\)\s*(.*?)\s*\(C\)\s*(.*?)\s*\(D\)\s*(.*?)\s*\*\*([A-D])\*\*\s*$/;
const PRON=new Set('i me my mine myself he him his himself she her hers herself it its itself we us our ours ourselves they them their theirs themselves you your yours who whom whose which what that those anyone everyone each other another none some any everybody somebody nothing something anything whoever whichever whatever others'.split(' '));
const LINK=new Set('in on at by for from with to of about into onto over under during until since within without between among before after because although though while if unless when whereas despite except than as but so yet once whether through throughout toward along across against near like that because_of in_spite_of instead_of due_to according_to as_well_as as_long_as so_that even_if even_though rather_than in_addition_to provided_that regardless_of apart_from such_as as_if now therefore however likewise furthermore moreover otherwise'.split(' '));
function bookSkill(part,q,o){
  const w=o.map(x=>x.toLowerCase().replace(/ /g,'_').replace(/[^a-z_]/g,''));
  if(part===7){
    if(/closest in meaning/i.test(q))return 'syn';
    if(/following sentence/i.test(q))return 'flow';
    if(/purpose|main topic|mainly|focus|article about|why (was|did|were) .*(written|sent|send|write|article|e-?mail|letter|memo)/i.test(q))return 'main';
    if(/asked to|instructed|encouraged to|advised to|do next|most likely do|will .* (probably|most likely)|recommend/i.test(q))return 'next';
    if(/suggest|impl|infer|indicated|most likely|probably|\bmean/i.test(q))return 'infer';
    return 'detail';
  }
  if(o.every(x=>x.split(' ').length>4))return 'flow';
  if(w.filter(x=>PRON.has(x)).length>=3)return 'pron';
  if(w.filter(x=>LINK.has(x)).length>=3)return 'conj';
  const stem=x=>x.replace(/^(to|be|is|are|was|were|has|have|had|will|been|being|did|must|most|more)_/,'').replace(/^(be|been|being|have|has)_/,'').slice(0,4);
  const s=w.map(stem);
  if(s.some(x=>s.filter(y=>y===x).length>=3))return w.filter(x=>/_|ing$|ed$/.test(x)).length>=3?'tense':'pos';
  return 'word';
}
function bookText(t){
  const slot=s=>esc(s).replace(/__\((\d+)\)__/g,'<span class="blank-slot">($1)</span>');
  let h='',txt=[],tab=[];
  const flushT=()=>{if(txt.join('').trim())h+=`<div class="bt">${txt.map(slot).join('\n').trim()}</div>`;txt=[]};
  const flushG=()=>{if(tab.length)h+=`<div class="btab"><table>${tab.map((r,i)=>`<tr>${r.map(c=>i?`<td>${slot(c)}</td>`:`<th>${slot(c)}</th>`).join('')}</tr>`).join('')}</table></div>`;tab=[]};
  t.split('\n').forEach(l=>{
    if(/^\|.*\|\s*$/.test(l)){flushT();if(!/^\|[\s:|-]+\|\s*$/.test(l)||!/-/.test(l))tab.push(l.trim().slice(1,-1).split('|').map(x=>x.trim()))}
    else{flushG();txt.push(l)}
  });
  flushT();flushG();return h;
}
const WHY={};
function bookWhy(n,no){
  if(!WHY[n]){WHY[n]={};const t=typeof EXPLAIN==='undefined'?'':EXPLAIN[n]||'';t.split('\n').forEach(l=>{const m=l.match(/^(\d{3})\|(.+)$/);if(m)WHY[n][m[1]]=m[2].trim()})}
  return WHY[n][no]||'';
}
function parseBook(text){
  const out={};
  text.replace(/\r/g,'').split(/^# TEST (?=\d+\s*$)/m).slice(1).forEach(b=>{
    const n=parseInt(b,10);if(!(n>=1&&n<=10))return;
    let part=0,title='',buf=[],set=null;const sets=[];
    b.split('\n').forEach(line=>{
      let m;
      if(m=line.match(/^## Part ([567])/)){part=+m[1];title='';buf=[];set=null;return}
      if(m=line.match(/^### (.*)/)){title=m[1];buf=[];set=null;return}
      if(!part)return;
      if(m=line.match(BOOK_Q)){
        const no=+m[1],opts=m.slice(3,7).map(x=>x.replace(/\s*_{2,}\s*/g,' ').trim());
        if(part===5||!set){
          set={id:`b${n}-s${no}`,part,book:n,qs:[]};
          if(part!==5)set.docs=[{type:'Đề '+n,title:'Câu '+title.replace(/^(\d+)-(\d+):\s*/,'$1–$2 · '),html:bookText(buf.join('\n').trim())}];
          sets.push(set);
        }
        const t=m[2].replace(/_{3,}/g,'___');
        set.qs.push({id:`b${n}-${no}`,book:n,no,part,set,skill:bookSkill(part,t,opts),why:bookWhy(n,no),q:part===5?t:part===6?'Chỗ trống ('+no+')':no+'. '+t,opts:opts.map((x,i)=>({t:x,l:'ABCD'[i],ok:'ABCD'[i]===m[7]}))});
      }else if(!set)buf.push(line);
    });
    if(sets.length)out[n]=sets;
  });
  return out;
}
const bookQs=n=>(BOOK[n]||[]).flatMap(s=>s.qs);
function useBook(text){
  const b=parseBook(text),n=Object.keys(b).length;if(!n)return 0;
  dropBook();Object.assign(BOOK,b);
  Object.keys(b).forEach(k=>bookQs(k).forEach(q=>{QS[q.id]=q}));
  return n;
}
function dropBook(){Object.keys(BOOK).forEach(k=>{bookQs(k).forEach(q=>delete QS[q.id]);delete BOOK[k]})}

/* ---------- Lưu đề ----------
   Đề được mã hóa rồi cất trong tài khoản, ở /progress/<mã riêng tính từ tên + mật khẩu>.
   Máy khác đăng nhập đúng thì tự tải về, giải mã và cất trong trình duyệt (IndexedDB). */
function bookDB(mode,fn){
  return new Promise((ok,no)=>{
    const r=indexedDB.open('toeic-duc',1);
    r.onupgradeneeded=()=>r.result.createObjectStore('files');
    r.onerror=()=>no(r.error);
    r.onsuccess=()=>{const db=r.result,tx=db.transaction('files',mode),q=fn(tx.objectStore('files'));
      tx.oncomplete=()=>{db.close();ok(q.result)};tx.onerror=tx.onabort=()=>{db.close();no(tx.error)}};
  });
}
const enc8=s=>new TextEncoder().encode(s),sha=s=>crypto.subtle.digest('SHA-256',enc8(s));
const b64=u=>{let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(s)};
const unb64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const bookPath=async key=>'progress/'+[...new Uint8Array(await sha(key+'|de'))].map(b=>b.toString(16).padStart(2,'0')).join('');
const bookKey=async key=>crypto.subtle.importKey('raw',await sha(key+'|ma'),'AES-GCM',false,['encrypt','decrypt']);
async function sealBook(key,text){
  const iv=crypto.getRandomValues(new Uint8Array(12)),ct=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},await bookKey(key),enc8(text)));
  const all=new Uint8Array(12+ct.length);all.set(iv);all.set(ct,12);return b64(all);
}
async function openBook(key,data){
  const u=unb64(data);return new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:u.subarray(0,12)},await bookKey(key),u.subarray(12)));
}
let bookCloud='off',bookRun=0; /* off | busy | ok | err */
const BOOK_SAY={off:'',busy:'Đang lưu đề vào tài khoản…',ok:'Đề đã lưu trong tài khoản. Máy khác đăng nhập là có sẵn.',err:'Chưa lưu được đề vào tài khoản. Trang sẽ tự thử lại khi có mạng.'};
function redraw(){if(USER.id&&!document.body.classList.contains('focus')&&!$('.modal-bg')&&!document.activeElement?.matches('input,textarea,select'))route()}
async function putBook(key,text){
  const url=dbUrl(await bookPath(key));
  const r=await fetch(url,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({t:Date.now(),data:await sealBook(key,text)})});
  if(!r.ok)throw new Error('HTTP '+r.status);
}
async function loadBook(){
  const me=++bookRun,{id,key}=USER,stale=()=>me!==bookRun||USER.key!==key;
  dropBook();bookCloud='off';bookLoading=!!id;if(!id)return;
  let text='';
  try{
    text=await bookDB('readonly',s=>s.get('rc|'+id))||'';
    if(!text){const old=await bookDB('readonly',s=>s.get('rc'));if(old){text=old;await bookDB('readwrite',s=>{s.put(old,'rc|'+id);return s.delete('rc')})}}
  }catch(e){console.warn('Không đọc được đề đã lưu:',e)}
  if(stale())return;
  if(text&&useBook(text)){bookLoading=false;redraw()}else text='';
  if(SYNC_URL&&key)try{
    if(text)bookCloud='busy';
    const path=await bookPath(key);
    if(text){if(!await getJSON(path+'/t')){if(stale())return;await putBook(key,text)}}
    else{
      const r=await getJSON(path);if(stale())return;
      if(r&&r.data){
        const t=await openBook(key,r.data);if(stale())return;
        if(useBook(t)){text=t;try{await bookDB('readwrite',s=>s.put(t,'rc|'+id))}catch(e){console.warn(e)}}
      }
    }
    if(stale())return;bookCloud=text?'ok':'off';
  }catch(e){console.warn('Chưa đồng bộ được đề:',e);if(stale())return;bookCloud='err'}
  bookLoading=false;redraw();
}
const retryBook=()=>{if(USER.id&&bookCloud==='err'&&!document.hidden&&!document.body.classList.contains('focus'))loadBook()};
window.addEventListener('online',retryBook);document.addEventListener('visibilitychange',retryBook);
async function importBook(file){
  const {id,key}=USER,msg=$('#bookMsg'),say=t=>{if(msg)msg.textContent=t};say('Đang đọc file…');
  let text='';try{text=await file.text()}catch(e){return say('Không mở được file. Hãy thử lại.')}
  if(!Object.keys(parseBook(text)).length)return say('File này không đúng dạng. Hãy chọn file New_Economy_TOEIC_RC.md.');
  bookRun++;const n=useBook(text);bookLoading=false;
  try{await bookDB('readwrite',s=>s.put(text,'rc|'+id));navigator.storage?.persist?.().catch(()=>{})}catch(e){console.warn(e)}
  bookCloud=SYNC_URL?'busy':'off';toast(`Đã nạp ${n} đề.`);redraw();
  if(SYNC_URL)try{await putBook(key,text);if(USER.key===key)bookCloud='ok'}catch(e){console.warn(e);if(USER.key===key)bookCloud='err'}
  redraw();
}
/* ---------- Bài thi làm dở (giữ trên máy này) ---------- */
const draftKey=m=>'chunklab.draft.'+USER.id+'.'+m;
function getDraft(m){try{const d=JSON.parse(localStorage.getItem(draftKey(m)));return d&&Array.isArray(d.picks)?d:null}catch(e){return null}}
function saveDraft(){
  if(!run||!run.exam||run.over||!EXAMS[run.mode].book)return;
  try{localStorage.setItem(draftKey(run.mode),JSON.stringify({i:run.i,left:Math.max(0,run.end-Date.now()),picks:run.items.map(it=>it.pick)}))}catch(e){}
}
function applyDraft(d){
  if(d.picks.length!==run.items.length)return;
  run.items.forEach((it,i)=>{it.pick=it.pick.map((_,k)=>{const v=d.picks[i]?.[k];return Number.isInteger(v)&&it.opts[k][v]?v:null})});
  run.i=Math.min(Math.max(0,d.i|0),run.items.length-1);run.end=Date.now()+Math.min(+d.left||0,75*60e3);
}

/* ---------- Trang 10 đề ---------- */
const bookStat=qs=>{let done=0,right=0;qs.forEach(q=>{const r=S.q[q.id];if(r){done++;if(r.last)right++}});return{total:qs.length,done,right}};
const bookBest=n=>S.exams.filter(x=>x.mode==='b'+n).reduce((a,x)=>Math.max(a,x.ok),-1);
const bookTiles=()=>`<div class="tgrid books">${Object.keys(BOOK).map(k=>{const s=bookStat(bookQs(k)),b=bookBest(k),d=getDraft('b'+k);return `<a href="#/book/${k}"><b>Đề ${k}</b><span class="cnt">${s.done}/${s.total}</span><span class="eg">${d?'Đang thi dở':b>=0?`Cao nhất ${b}/100`:s.done?'Đang luyện':'Chưa làm'}</span><span class="meter"><i style="width:${s.done/s.total*100}%"></i></span></a>`}).join('')}</div>${bookCloud==='off'?'':`<p class="muted" style="margin-top:14px;font-size:15px" role="status">${BOOK_SAY[bookCloud]}</p>`}`;
/* Trong trang Part 5, 6, 7: luyện part đó theo từng đề */
function bookPartList(p){
  if(!Object.keys(BOOK).length)return `<a class="bookcard" href="#/book"><span><b>${bookLoading?'Đang tải đề…':'Nạp 10 đề thi Đọc'}</b><span>Mỗi đề có ${PARTS[p].real} câu Part ${p}.</span></span><span aria-hidden="true">›</span></a>`;
  return `<div class="tgrid books">${Object.keys(BOOK).map(k=>{const s=bookStat(bookQs(k).filter(q=>q.part===p));return `<button data-book="${k}|${p}" data-back="#/part/${p}" class="${s.done===s.total?'full':''}"><b>Đề ${k}</b><span class="cnt">${s.done}/${s.total}</span><span class="eg">${s.done?`Đúng ${s.right} câu`:'Chưa làm'}</span><span class="meter"><i style="width:${s.done/s.total*100}%"></i></span></button>`}).join('')}</div>`;
}
function viewBook(n){
  const head='<a href="#/exam" class="back">‹ Ôn thi</a><h1>10 đề thi Đọc</h1>';
  if(!Object.keys(BOOK).length)return `<div class="wrap page narrow">${head}${bookLoading?'<p class="muted gap">Đang tải đề…</p>':`
    ${bookCloud==='err'?'<p style="margin-top:10px">Chưa tải được đề từ tài khoản. Hãy xem lại mạng.</p><button class="btn btn-primary" id="bookRetry" style="margin:16px 0 28px">Thử lại</button>':''}
    <p class="muted" style="margin-top:10px">Tài khoản này chưa có đề. Bạn nạp file <b>New_Economy_TOEIC_RC.md</b> một lần, sau đó máy nào đăng nhập cũng có sẵn 10 đề.</p>
    <div class="row" style="margin-top:20px"><label class="btn ${bookCloud==='err'?'btn-ghost':'btn-primary'}" for="bookFile">Nạp 10 đề</label><input type="file" id="bookFile" hidden></div><p id="bookMsg" role="status" style="margin-top:12px"></p>`}</div>`;
  if(!n||!BOOK[n])return `<div class="wrap page">${head}<p class="muted" style="margin-top:10px">Mỗi đề 100 câu, 75 phút như thi thật. Nên luyện từng part trước, rồi mới thi cả đề.</p>${bookTiles()}</div>`;
  const d=getDraft('b'+n),b=bookBest(n),bad=wrongQs().filter(q=>q.book===n).length,nx=Object.keys(BOOK).map(Number).find(k=>k>n);
  const row=p=>{const s=bookStat(bookQs(n).filter(q=>q.part===p));return `<li><div><b>Part ${p}: ${PARTS[p].name}</b><div class="meter"><i style="width:${s.done/s.total*100}%"></i></div><div class="muted">${s.done?`Đã làm ${s.done}/${s.total}, đúng ${s.right}`:`${s.total} câu`}</div></div><button class="btn btn-ghost btn-sm" data-book="${n}|${p}">${!s.done?'Luyện':s.done<s.total?'Luyện tiếp':'Luyện lại'}</button></li>`};
  return `<div class="wrap page narrow"><a href="#/exam" class="back">‹ Ôn thi</a><h1>Đề ${n}</h1>
    <div class="next bookgo"><p>${d?`Bạn đang làm dở, còn ${Math.ceil(d.left/60e3)} phút.`:b>=0?`Lần thi cao nhất: ${b}/100.`:'100 câu, 75 phút.'}</p><h2>Thi cả đề</h2><p>Đáp án chỉ hiện khi nộp bài. Thoát giữa chừng thì bài làm vẫn được giữ trên máy này.</p>
      <div class="row"><a class="btn" href="#/exam/b${n}">${d?'Làm tiếp':'Bắt đầu thi'}</a>${d?`<button class="btn two" data-fresh="${n}">Thi lại từ đầu</button>`:''}</div></div>
    <section><h2>Luyện từng part</h2><p class="muted">Chấm ngay sau mỗi câu, không tính giờ. Câu nào cũng có lời giải tiếng Việt.</p><ul class="list bookparts">${[5,6,7].map(row).join('')}</ul>
      <div class="row" style="margin-top:20px">${bad?`<button class="btn btn-primary" data-book="${n}|w">Làm lại ${Math.min(bad,20)} câu sai</button>`:''}${nx?`<a class="btn btn-ghost" href="#/book/${nx}">Đề ${nx}</a>`:''}</div></section></div>`;
}
function bindBook(){
  const f=$('#bookFile');if(f)f.onchange=()=>{if(f.files[0])importBook(f.files[0])};
  const x=$('#bookRetry');if(x)x.onclick=()=>{loadBook();route()};
}
/* Luyện: làm tiếp các câu chưa làm theo thứ tự trong đề; làm hết rồi thì quay lại câu sai, rồi cả part */
function startBook(n,p,back){
  let items;
  if(p==='w'){
    const by=new Map();wrongQs().filter(q=>q.book===n).sort((a,b)=>a.no-b.no).slice(0,20).forEach(q=>{if(!by.has(q.set))by.set(q.set,[]);by.get(q.set).push(q)});
    items=[...by].map(([s,qs])=>mkItem7(s,qs));
  }else{
    const all=BOOK[n].filter(s=>s.part===+p),un=all.filter(s=>s.qs.some(q=>!S.q[q.id])),bad=all.filter(s=>s.qs.some(q=>!S.q[q.id]?.last)),src=un.length?un:bad.length?bad:all;
    items=[];let c=0;for(const s of src){if(c>=10)break;items.push(mkItem7(s));c+=s.qs.length}
  }
  run={exam:false,part:+p||0,book:n,wrong:p==='w',items,i:0,ok:0,n:0,miss:{},text:false,back:back||'#/book/'+n};
  document.body.classList.add('focus');$('#app').innerHTML=shell(run.back);renderRun();
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-book],[data-fresh]');if(!b)return;
  if(b.dataset.book){const [n,p]=b.dataset.book.split('|');if(BOOK[n])startBook(+n,p,b.dataset.back||(run?.book?run.back:''))}
  else if(confirm('Bỏ bài đang làm dở và thi lại từ đầu?')){localStorage.removeItem(draftKey('b'+b.dataset.fresh));location.hash='#/exam/b'+b.dataset.fresh}
});

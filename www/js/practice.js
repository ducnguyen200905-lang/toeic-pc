/* Luyện 7 part và thi thử: gom mọi câu hỏi về một khuôn chung rồi dùng chung một màn làm bài */

const PARTS={
  1:{sec:'L',name:'Mô tả tranh',real:6,take:5,desc:'Nhìn một bức tranh, nghe 4 câu và chọn câu mô tả đúng. Các câu không được in ra.',
    how:['Nhìn tranh trước: ai, đang làm gì, có vật gì, ở đâu.','Nghe động từ. Đa số câu sai nằm ở hành động.','Loại ngay câu nhắc đến vật không có trong tranh.','Tranh không có người mà nghe “being” thì gần như chắc chắn sai.']},
  2:{sec:'L',name:'Hỏi – đáp',real:25,take:10,desc:'Nghe một câu hỏi và 3 câu trả lời, chọn câu phù hợp nhất. Không có gì được in ra.',
    how:['Bắt cho được từ đầu tiên: Who, Where, When, Why, How…','Câu hỏi Wh- thì loại ngay câu trả lời bắt đầu bằng Yes/No.','Nghe thấy từ lặp lại hoặc gần âm với câu hỏi thì cảnh giác.','Không chắc thì loại hai câu sai trước rồi chọn câu còn lại.']},
  3:{sec:'L',name:'Hội thoại ngắn',real:39,take:6,desc:'Nghe một đoạn hội thoại rồi trả lời 3 câu hỏi. Câu hỏi và đáp án được in sẵn.',
    how:['Đọc 3 câu hỏi trước khi nghe, gạch chân từ khóa.','Đáp án thường xuất hiện theo đúng thứ tự câu hỏi.','Đáp án đúng hay diễn đạt lại: broken → damaged.','Câu “làm gì tiếp theo” thường nằm ở lượt nói cuối.']},
  4:{sec:'L',name:'Bài nói ngắn',real:30,take:6,desc:'Nghe một người nói (thông báo, tin nhắn thoại, quảng cáo) rồi trả lời 3 câu hỏi.',
    how:['Hai câu đầu cho biết ai nói, nói với ai, ở đâu.','Đọc trước câu hỏi để biết cần chờ thông tin gì.','Để ý từ chuyển ý: unfortunately, but, now, please.','Lời yêu cầu người nghe làm gì thường ở cuối bài.']},
  5:{sec:'R',name:'Hoàn thành câu',real:30,take:10,desc:'Chọn từ đúng để điền vào một câu. Mục tiêu khoảng 20–30 giây mỗi câu.',
    how:['Nhìn 4 đáp án trước để biết câu hỏi về từ loại, thì hay từ vựng.','Câu từ loại: chỉ cần nhìn từ đứng trước và sau chỗ trống.','Câu về thì: tìm dấu hiệu thời gian (yesterday, since, next).','Quá 40 giây chưa ra thì chọn một đáp án rồi đi tiếp.']},
  6:{sec:'R',name:'Hoàn thành đoạn văn',real:16,take:4,desc:'Một văn bản ngắn có 4 chỗ trống, trong đó có một chỗ cần điền cả câu.',
    how:['Đọc từ đầu, đừng nhảy thẳng đến chỗ trống.','Ba chỗ điền từ: làm giống Part 5.','Chỗ điền câu: xem câu trước và câu sau đang nói về gì.','Để ý từ thay thế: it, this, they phải trỏ đúng thứ đã nhắc.']},
  7:{sec:'R',name:'Đọc hiểu',real:54,take:6,desc:'Đọc email, thông báo, bài báo, tin nhắn… rồi trả lời câu hỏi. Phần này chiếm nhiều điểm đọc nhất.',
    how:['Đọc câu hỏi trước, rồi tìm từ khóa trong bài.','Câu hỏi thường theo thứ tự của bài đọc.','Câu có NOT: đối chiếu từng lựa chọn và loại dần.','Bài có hai văn bản: tìm chi tiết chung như tên, giờ, giá.']}
};
const SKILLS={
  pos:'Từ loại',tense:'Thì và dạng động từ',prep:'Giới từ',conj:'Liên từ',pron:'Đại từ',comp:'So sánh',word:'Chọn từ đúng nghĩa',
  flow:'Chọn câu điền vào đoạn',main:'Ý chính, mục đích',detail:'Tìm chi tiết',infer:'Suy luận',next:'Yêu cầu và việc sắp làm',syn:'Từ gần nghĩa',cross:'Nối hai văn bản'
};
const kindName=k=>SKILLS[k]||P1_TRAPS[k]?.vi||ERR_KIND[k]?.vi||k;

/* ---------- Kho câu hỏi ---------- */
const mkOpts=a=>a.map((t,i)=>({t,ok:i===0}));
const SETS=[
  ...PART1.map(p=>({id:p.id,part:1,scene:p.scene,qs:[{id:p.id,q:'',opts:p.opts.map((o,i)=>({...o,ok:i===0}))}]})),
  ...PART2.map(p=>({id:p.id,part:2,ask:p.q,askVi:p.vi,note:p.note,qs:[{id:p.id,q:'',opts:p.opts}]})),
  ...[[3,PART3],[4,PART4]].flatMap(([part,a])=>a.map(p=>({id:p.id,part,lines:p.lines,qs:p.qs.map((q,i)=>({id:p.id+'-'+(i+1),skill:q[0],q:q[1],opts:mkOpts(q[2]),why:q[3]}))}))),
  ...PART5.map((p,i)=>{const id='p5-'+String(i+1).padStart(2,'0');return{id,part:5,qs:[{id,skill:p[0],q:p[1],opts:mkOpts(p[2]),vi:p[3],why:p[4]}]}}),
  ...PART6.map(p=>({id:p.id,part:6,docs:[p],vi:p.vi,qs:p.qs.map((q,i)=>({id:p.id+'-'+(i+1),skill:q[0],q:'Chỗ trống ('+(i+1)+')',opts:mkOpts(q[1]),why:q[2]}))})),
  ...PART7.map(p=>({id:p.id,part:7,docs:p.docs,vi:p.vi,qs:p.qs.map((q,i)=>({id:p.id+'-'+(i+1),skill:q[0],q:q[1],opts:mkOpts(q[2]),why:q[3]}))}))
];
const QS={};
SETS.forEach(s=>s.qs.forEach(q=>{q.set=s;q.part=s.part;QS[q.id]=q}));
const setsOf=n=>SETS.filter(s=>s.part===n);
const stat=q=>q.part===2?S.p2[q.id]:S.q[q.id];
function partStat(n){
  const qs=setsOf(n).flatMap(s=>s.qs);let done=0,right=0;
  qs.forEach(q=>{const r=stat(q);if(r){done++;if(r.last)right++}});
  return{total:qs.length,done,right,pct:done?Math.round(right/done*100):0};
}
const wrongQs=n=>[...new Set(openErrors().filter(e=>e.src!=='chunk'&&QS[e.ref]&&(!n||QS[e.ref].part===n)).map(e=>e.ref))].map(id=>QS[id]);

/* Câu sai được hỏi lại sau 1, 3 rồi 7 ngày. Đúng đủ 3 lần, mỗi lần khi đã đến hạn, thì coi là đã nắm */
const GAPS=[0,1,3,7];
const dueWrong=n=>wrongQs(n).filter(q=>(stat(q)?.due||0)<=Date.now()).sort((a,b)=>(stat(a)?.due||0)-(stat(b)?.due||0));
function record(q,o){
  const ok=!!(o&&o.ok),store=q.part===2?S.p2:S.q,src=q.part===2?'part2':'q';
  const r=store[q.id]||{n:0,wrong:0};r.n++;if(!ok)r.wrong++;r.last=ok?1:0;r.u=Date.now();store[q.id]=r;
  if(!ok){r.box=1;r.due=startOfDay()+DAY}
  else if(S.errors.some(e=>!e.done&&e.src===src&&e.ref===q.id)){
    if((r.due||0)<=Date.now()){r.box=(r.box||1)+1;r.due=startOfDay()+(GAPS[r.box]||0)*DAY;if(r.box>3){delete r.box;delete r.due;resolveErrors(src,q.id)}}
  }else{delete r.box;delete r.due}
  if(!ok)logError({src,ref:q.id,kind:(o&&o.trap)||q.skill||'type',picked:o?(q.book?o.l:o.t):''});
  const k=dkey();S.partLog[k]=(S.partLog[k]||0)+1;logReview();save();
  return ok;
}

/* ---------- Một lượt làm bài ---------- */
let run=null,timer=null;
const mkItem7=(set,qs=set.qs)=>({set,qs,opts:qs.map(q=>q.book?q.opts:shuffle(q.opts)),pick:qs.map(()=>null)});
/* Câu chưa làm trước, rồi câu từng sai, rồi ngẫu nhiên */
function pickSets(part,count){
  const score=s=>{const r=s.qs.map(stat);return r.some(x=>!x)?0:r.some(x=>!x.last)?1:2};
  const out=[];let n=0;
  for(const s of shuffle(setsOf(part)).sort((a,b)=>score(a)-score(b))){if(n>=count)break;out.push(mkItem7(s));n+=s.qs.length}
  return out;
}
const shell=(back,extra='')=>`<div class="focus-bar"><a href="${back}" class="x" aria-label="Thoát">${ICON.x}</a><div class="track"><i id="trk" style="width:0"></i></div>${extra}<span class="count" id="cnt"></span></div><div class="stage" id="stage"></div><div id="dock"></div>`;

function startPractice(part,wrong,max,plan){
  let items;
  if(wrong){
    const by=new Map();(dueWrong(part).length?dueWrong(part):wrongQs(part)).slice(0,max||20).forEach(q=>{if(!by.has(q.set))by.set(q.set,[]);by.get(q.set).push(q)});
    items=shuffle([...by]).map(([s,qs])=>mkItem7(s,s.qs.filter(q=>qs.includes(q))));
  }else items=plan?planSets(part):pickSets(part,PARTS[part].take);
  run={exam:false,part,wrong,items,i:0,ok:0,n:0,miss:{},text:!!S.settings.p2text,back:part?'#/part/'+part:'#/errors'};
  document.body.classList.add('focus');
  $('#app').innerHTML=shell(run.back);renderRun();
}

const EXAMS={
  full:{name:'Đề rút gọn',plan:{1:3,2:8,3:6,4:6,5:10,6:4,7:8}},
  listening:{name:'Chỉ phần Nghe',plan:{1:4,2:10,3:9,4:9}},
  reading:{name:'Chỉ phần Đọc',plan:{5:15,6:8,7:10}}
};
for(let n=1;n<=10;n++)EXAMS['b'+n]={name:'Đề '+n,book:n};
/* Đọc: 75 phút / 100 câu như đề thật. Nghe: 32 giây mỗi câu, vì giọng đọc của máy và thao tác bấm chậm hơn đĩa. */
const SEC_TIME={L:32,R:45};
function startExam(mode){
  const bk=EXAMS[mode].book,items=bk?BOOK[bk].map(s=>mkItem7(s)):Object.entries(EXAMS[mode].plan).flatMap(([p,n])=>pickSets(+p,n));
  run={exam:true,mode,items,i:0,text:false,back:bk?'#/book/'+bk:'#/exam',heard:{},sec:null,over:false};
  document.body.classList.add('focus');
  $('#app').innerHTML=shell(run.back,'<span class="time" id="time"></span>');
  const old=bk&&getDraft(mode);enterSec(PARTS[items[0].set.part].sec);if(old)applyDraft(old);renderRun();
}
const secItems=sec=>run.items.filter(it=>PARTS[it.set.part].sec===sec);
function enterSec(sec){
  run.sec=sec;run.end=Date.now()+secItems(sec).reduce((a,it)=>a+it.qs.length,0)*SEC_TIME[sec]*1000;
  clearInterval(timer);timer=setInterval(tick,500);tick();
}
function tick(){
  if(!run||!run.exam||run.over)return clearInterval(timer);
  const s=Math.max(0,Math.ceil((run.end-Date.now())/1000)),t=$('#time');
  if(t){t.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');t.classList.toggle('low',s<=60)}
  if(!s)endSec(true);else if(s%10===0)saveDraft();
}
function endSec(timeUp){
  if(run.sec==='L'&&secItems('R').length){run.i=run.items.findIndex(it=>PARTS[it.set.part].sec==='R');enterSec('R');toast(timeUp?'Hết giờ phần Nghe. Chuyển sang phần Đọc.':'Bắt đầu phần Đọc.');renderRun()}
  else finishExam(timeUp);
}

/* ---------- Âm thanh ---------- */
function playItem(slow){
  if(!run)return;const it=run.items[run.i];if(!it)return;const s=it.set;
  if(PARTS[s.part].sec!=='L')return;
  if(run.exam&&run.heard[run.i])return;
  if(!it.lang){it.lang=pickLang();it.lang2=pickLang(it.lang)}
  const say=(a,l)=>a.flatMap((o,i)=>[{text:LETTERS[i]+'.',lang:l},{text:o.t,lang:l}]);
  const seq=s.part===1?say(it.opts[0],it.lang):s.part===2?[{text:s.ask,lang:it.lang},...say(it.opts[0],it.lang2)]
    :s.lines.map(l=>({text:l[1],lang:l[0]==='W'?it.lang:it.lang2,g:l[0]}));
  const at=run.i;
  speakSeq(seq,slow?.7:.92,()=>{if(run&&run.exam&&!run.heard[at]){run.heard[at]=true;const b=$('#play');if(b&&run.i===at){b.disabled=true;b.textContent='Chỉ nghe một lần'}}});
}

/* ---------- Vẽ màn làm bài ---------- */
const LETTERS='ABCD';
const withBlank=t=>esc(t).replace(/___/g,'<span class="blank-slot">&nbsp;</span>').replace(/\{(\d)\}/g,'<span class="blank-slot">($1)</span>');
function srcHTML(it,open){
  const s=it.set,L=PARTS[s.part].sec==='L',show=open||run.text;let h='';
  if(s.scene)h+=`<svg class="scene" viewBox="0 0 640 400" role="img" aria-label="Tranh Part 1">${SCENES[s.scene]}</svg>`;
  if(s.part===2)h+=`<div class="prompt-sent">${show?esc(s.ask):'Nghe câu hỏi và chọn câu trả lời phù hợp nhất.'}</div>${open?`<p class="muted">${esc(s.askVi)}</p>`:''}`;
  if(L)h+=`<div class="listen-row"><button class="speak" id="play" ${run.exam&&run.heard[run.i]?'disabled':''}>${ICON.speak} ${run.exam?'Phát':'Nghe lại'}</button>${run.exam?'':`<button class="speak" id="slow">Nghe chậm</button>${open?'':`<button class="speak" id="txt" aria-pressed="${run.text}">${run.text?'Ẩn chữ':'Hiện chữ'}</button>`}`}</div>`;
  if(s.lines&&show)h+=`<ul class="lines">${s.lines.map(l=>`<li>${s.part===3?`<b>${l[0]==='W'?'Nữ':'Nam'}:</b> `:''}${esc(l[1])}${open?`<small>${esc(l[2])}</small>`:''}</li>`).join('')}</ul>`;
  if(s.docs)h+=s.docs.map(d=>`<div class="doc"><span class="kind">${esc(d.type)}</span><b>${esc(d.title)}</b>${d.html||withBlank(d.text)}</div>`).join('');
  if(s.docs&&open&&s.vi)h+=`<details><summary>Xem bản dịch</summary><p>${esc(s.vi)}</p></details>`;
  return h;
}
function qHTML(it,k,reveal){
  const q=it.qs[k],p=it.pick[k],spoken=q.part<=2,hide=spoken&&!reveal&&!run.text;
  const opts=it.opts[k].map((o,i)=>{
    const cls=reveal?(o.ok?'ok':i===p?'bad':''):i===p?'sel':'';
    const more=reveal&&spoken?`<small>${esc(o.vi)}</small><small><b>${o.ok?'Đúng':esc(kindName(o.trap))}:</b> ${esc(o.why)}</small>`:'';
    return `<button class="opt ${cls}" data-k="${k}" data-i="${i}" ${reveal?'disabled':''} aria-pressed="${i===p}"><kbd>${reveal&&o.ok?'✓':reveal&&i===p?'✕':LETTERS[i]}</kbd><span>${hide?`Câu ${LETTERS[i]}`:esc(o.t)}${more}</span></button>`}).join('');
  const good=reveal&&p!=null&&it.opts[k][p].ok;
  const why=reveal&&q.why?`<div class="explain ${good?'good':'no'}"><b>${good?'Đúng.':p==null?'Chưa trả lời.':'Chưa đúng.'}</b> ${esc(q.why)}${q.vi?`<div class="muted">${esc(q.vi)}</div>`:''}</div>`:'';
  const tip=reveal&&q.set.note?`<div class="explain">${esc(q.set.note)}</div>`:'';
  return `<div class="q ${reveal?'seen':''}">${q.q?`<h3>${q.part===5?`<span class="prompt-sent">${withBlank(q.q)}</span>`:esc(q.q)}</h3>`:''}<div class="opts">${opts}</div>${why}${tip}</div>`;
}
/* Luyện: mỗi bài một vạch, xanh là đúng, đỏ là có câu sai. Thi: chỉ một thanh, không lộ kết quả */
function drawTrack(pct){
  const t=$('.focus-bar .track');if(!t)return;
  if(run.exam){$('#trk').style.width=pct+'%';return}
  t.className='track segs';t.innerHTML=run.items.map((it,i)=>{const all=it.pick.every(p=>p!=null);return `<i class="${all?(it.pick.every((p,k)=>it.opts[k][p].ok)?'ok':'bad'):i===run.i?'cur':''}"></i>`}).join('');
}
/* Điện thoại, Part 7: bài đọc và câu hỏi nằm ở hai thẻ, mỗi thẻ nhớ vị trí đang đọc */
function showView(v){
  const it=$('#stage .item');if(!it||run.view===v)return;
  run.sc[run.view]=window.scrollY;run.view=v;
  it.classList.toggle('v-qs',v==='qs');$$('.vtabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===v));
  window.scrollTo(0,run.sc[v]);
}
function renderRun(quiet){
  const it=run.items[run.i],stage=$('#stage'),dock=$('#dock');
  if(!it)return finishPractice();
  if(!quiet){run.view='src';run.sc={src:0,qs:0}}
  const sec=run.exam?secItems(run.sec):run.items,pos=sec.indexOf(it),multi=!!(it.set.docs||it.set.lines);
  const all=it.pick.every(p=>p!=null);
  drawTrack(pos/sec.length*100);
  const nos=it.qs.map(q=>q.no),p7=it.set.part===7;
  $('#cnt').textContent=run.exam&&it.set.book?`Câu ${nos[0]}${nos.length>1?'–'+nos[nos.length-1]:''}`:`Part ${it.set.part} · ${pos+1}/${sec.length}`;
  const y=stage.querySelector('.src')?.scrollTop||0;
  stage.innerHTML=`${p7?`<div class="vtabs"><button data-view="src" aria-pressed="${run.view!=='qs'}">Bài đọc</button><button data-view="qs" aria-pressed="${run.view==='qs'}">Câu hỏi (${it.pick.filter(p=>p!=null).length}/${it.qs.length})</button></div>`:''}<div class="item ${multi?'two':''} ${p7?'tabbed':''} ${run.view==='qs'?'v-qs':''} ${PARTS[it.set.part].sec}">${it.set.part===5?'':`<div class="src">${srcHTML(it,!run.exam&&all)}${p7?'<button class="btn btn-ghost toq" data-view="qs">Sang câu hỏi</button>':''}</div>`}<div class="qs">${it.qs.map((q,k)=>qHTML(it,k,!run.exam&&it.pick[k]!=null)).join('')}</div></div>`;
  if(quiet&&stage.querySelector('.src'))stage.querySelector('.src').scrollTop=y;
  const last=pos===sec.length-1;
  if(run.exam){
    const R=run.sec==='R';
    dock.innerHTML=`<div class="rate-dock">${R?`<div class="qmap">${sec.map((x,i)=>`<button data-go="${i}" aria-label="Bài ${i+1}" class="${x===it?'cur':x.pick.every(p=>p!=null)?'has':''}">${x.qs[0].no||i+1}</button>`).join('')}</div>`:''}<div class="rate-single">${R&&pos?'<button class="btn btn-ghost" id="prev">Quay lại</button>':''}<button class="btn btn-primary" id="next">${last?(run.sec==='L'&&secItems('R').length?'Sang phần Đọc':'Nộp bài'):'Tiếp theo'}</button></div></div>`;
  }else dock.innerHTML=all?`<div class="rate-dock"><div class="rate-single"><button class="btn btn-primary" id="next">${last?'Xem kết quả':'Tiếp theo'}</button></div></div>`:'';
  const map=$('.qmap'),cur=map&&$('.qmap .cur');if(cur)map.scrollLeft=cur.offsetLeft-map.clientWidth/2+20;
  saveDraft();
  if(!quiet){window.scrollTo(0,0);if(PARTS[it.set.part].sec==='L')setTimeout(()=>{if(run&&run.items[run.i]===it)playItem()},350);else if('speechSynthesis' in window){ttsSeq++;speechSynthesis.cancel()}}
}
function choose(k,i){
  const it=run.items[run.i];if(!it||!it.opts[k]||!it.opts[k][i])return;
  if(run.exam){it.pick[k]=i;return renderRun(true)}
  if(it.pick[k]!=null)return;
  it.pick[k]=i;const q=it.qs[k],o=it.opts[k][i];run.n++;
  if(record(q,o))run.ok++;else{const m=o.trap||q.skill;run.miss[m]=(run.miss[m]||0)+1}
  renderRun(true);
}
function nextRun(){
  const it=run.items[run.i];if(!it)return;
  if(!run.exam){if(it.pick.every(p=>p!=null)){run.i++;renderRun()}return}
  const sec=secItems(run.sec);
  if(sec.indexOf(it)===sec.length-1){
    const blank=sec.reduce((a,x)=>a+x.pick.filter(p=>p==null).length,0);
    if(blank&&!confirm(`Còn ${blank} câu chưa trả lời. Vẫn kết thúc phần này?`))return;
    endSec(false);
  }else{run.i++;renderRun()}
}
document.addEventListener('click',e=>{
  if(!run)return;
  const x=e.target.closest('.focus-bar .x');
  if(x&&run.exam&&!run.over&&(saveDraft(),!confirm(EXAMS[run.mode].book?'Thoát bài thi? Bài làm được giữ lại để làm tiếp, đồng hồ sẽ dừng.':'Thoát bài thi? Kết quả lần này sẽ không được lưu.'))){e.preventDefault();return}
  const b=e.target.closest('button');if(!b||run.over)return;
  if(b.dataset.view)showView(b.dataset.view);
  else if(b.dataset.k)choose(+b.dataset.k,+b.dataset.i);
  else if(b.dataset.go){run.i=run.items.indexOf(secItems(run.sec)[+b.dataset.go]);renderRun()}
  else if(b.id==='next')nextRun();
  else if(b.id==='prev'){run.i--;renderRun()}
  else if(b.id==='play')playItem();
  else if(b.id==='slow')playItem(true);
  else if(b.id==='txt')toggleText();
});
function toggleText(){run.text=!run.text;S.settings.p2text=run.text;save();renderRun(true)}
function runKey(e){
  if(run.over||!run.items[run.i])return;const it=run.items[run.i],k=e.key.toLowerCase();
  const i='abcd'.includes(k)?'abcd'.indexOf(k):'1234'.indexOf(k);
  if(k.length===1&&i>=0){const un=it.pick.findIndex(p=>p==null);if(un>=0)choose(un,i);else if(run.exam&&it.qs.length===1)choose(0,i)}
  else if(e.key==='Enter'&&!e.target.closest('button,a,summary')){e.preventDefault();nextRun()}
  else if(e.key===' '&&!e.target.closest('button,a,summary')){e.preventDefault();playItem()}
  else if(k==='t'&&!run.exam&&PARTS[it.set.part].sec==='L')toggleText();
}
window.addEventListener('beforeunload',e=>{if(run&&run.exam&&!run.over)e.preventDefault()});

/* ---------- Kết quả ---------- */
function finishPractice(){
  run.over=true;$('#dock').innerHTML='';drawTrack();$('#cnt').textContent='';
  const p=run.part,left=dueWrong(p).length,flow=flowCTA(),again=run.n-run.ok,miss=Object.entries(run.miss).sort((a,b)=>b[1]-a[1]);
  $('#stage').innerHTML=!run.items.length?`<div class="done"><h1>Không còn câu sai nào</h1><p>Bạn đã làm đúng lại tất cả.</p>${flow||`<a class="btn btn-primary" href="${run.back}">Quay lại</a>`}</div>`
  :`<div class="done"><h2>${run.wrong?'Làm lại câu sai':`${run.book?`Đề ${run.book}, `:''}Part ${p}: ${PARTS[p].name}`}</h2><div class="n">${run.ok}/${run.n}</div>
    <p>${miss.length?`Nên xem lại: ${miss.map(([k,n])=>`<b>${esc(kindName(k))}</b> (${n} câu)`).join(', ')}.`:'Bạn làm đúng tất cả.'}${again?` ${again} câu sai sẽ được hỏi lại vào ngày mai.`:''}</p>
    <div class="hero-ctas">${flow?flow:run.book?(p?`<button class="btn btn-primary" data-book="${run.book}|${p}">Luyện tiếp Part ${p}</button>`:''):left?`<button class="btn btn-primary" data-start="${p||''}|1">Làm lại ${Math.min(left,20)} câu sai</button>`:''}${!flow&&p&&!run.book?`<button class="btn ${left?'btn-ghost':'btn-primary'}" data-start="${p}|">Luyện tiếp Part ${p}</button>`:''}${flow?'':`<a class="btn btn-ghost" href="${run.back}">Xong</a>`}</div></div>`;
}
function finishExam(timeUp){
  const bk=EXAMS[run.mode].book;clearInterval(timer);run.over=true;if(bk)localStorage.removeItem(draftKey(run.mode));if('speechSynthesis' in window){ttsSeq++;speechSynthesis.cancel()}
  const parts={};let ok=0,total=0;
  run.items.forEach(it=>it.qs.forEach((q,k)=>{const o=it.pick[k]==null?null:it.opts[k][it.pick[k]],r=record(q,o);const a=parts[q.part]=parts[q.part]||[0,0];a[1]++;total++;if(r){a[0]++;ok++}}));
  S.exams.unshift({t:Date.now(),mode:run.mode,ok,total,parts});S.exams.length=Math.min(S.exams.length,50);save();
  $('#dock').innerHTML='';$('#trk').style.width='100%';$('#cnt').textContent='';$('#time').textContent='';
  const bad=run.items.map(it=>({it,ks:it.qs.map((_,k)=>k).filter(k=>it.pick[k]==null||!it.opts[k][it.pick[k]].ok)})).filter(x=>x.ks.length);
  const weak=Object.entries(parts).sort((a,b)=>a[1][0]/a[1][1]-b[1][0]/b[1][1])[0];
  run.exam=false; /* để phần xem lại hiện bản dịch */
  $('#stage').innerHTML=`<div class="done"><h2>${EXAMS[run.mode].name}${timeUp?' · hết giờ':''}</h2><div class="n">${ok}/${total}</div>
    <p>${ok<total?`Yếu nhất lần này là <b>Part ${weak[0]}</b> (${PARTS[weak[0]].name}).`:'Bạn làm đúng tất cả.'} ${bk?'Đây là số câu đúng của phần Đọc':'Đề rút gọn chỉ cho biết tỉ lệ đúng'}, không quy đổi được ra điểm TOEIC.</p>
    <div class="hero-ctas">${ok<total?`<a class="btn btn-primary" href="#/part/${weak[0]}">Luyện Part ${weak[0]}</a>`:''}<a class="btn btn-ghost" href="${run.back}">${bk?'Về đề '+bk:'Về Ôn thi'}</a></div>
    <ul class="list bars" style="margin-top:28px">${Object.entries(parts).map(([p,a])=>`<li><span>Part ${p}</span><div class="meter"><i style="width:${a[0]/a[1]*100}%"></i></div><span>${a[0]}/${a[1]}</span></li>`).join('')}</ul>
    ${bad.length?`<h2 class="gap">Xem lại câu sai</h2>${bad.map(({it,ks})=>`<details><summary>Part ${it.set.part} · ${it.set.part===5?(it.qs[0].no?it.qs[0].no+'. ':'')+esc(it.qs[0].q):it.set.part===2?esc(it.set.ask):it.set.part===1?'Mô tả tranh':esc((it.set.docs?it.set.docs[0].title:it.set.lines[0][1]).slice(0,70))} (${ks.length} câu)</summary>${it.set.part===5?'':srcHTML(it,true).replace(/<div class="listen-row">.*?<\/div>/s,'').replace(/<button class="btn btn-ghost toq".*?<\/button>/,'')}<div style="margin-top:18px">${ks.map(k=>qHTML(it,k,true)).join('')}</div></details>`).join('')}`:''}</div>`;
  window.scrollTo(0,0);
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-start]');if(b){const [p,w]=b.dataset.start.split('|');startPractice(+p||0,!!w)}});

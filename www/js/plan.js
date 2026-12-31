/* Buổi học: trang tự xếp việc rồi dẫn đi từng bước, mỗi lúc chỉ một việc.
   Cơ sở: tự nhớ lại thay vì đọc lại, ôn giãn cách, học từng nhóm nhỏ, trộn dạng bài, nghỉ ngắn. */
const LENS={15:{name:'Ngắn',due:15,fresh:4,wrong:6,parts:0},30:{name:'Vừa',due:25,fresh:8,wrong:8,parts:1},45:{name:'Dài',due:30,fresh:12,wrong:12,parts:2}};
const planLen=()=>LENS[S.settings.len]?+S.settings.len:30;
const BREAK=25*60e3; /* học khoảng 25 phút thì nhắc nghỉ */

/* Part nên luyện: chưa làm thì đi theo thứ tự dễ vào, làm đủ rồi thì chọn part yếu nhất */
function weakPart(sec){
  const ps=sec==='L'?[2,1,3,4]:[5,6,7];
  return ps.find(n=>partProg(n).done===0)||[...ps].sort((a,b)=>partProg(a).pct-partProg(b).pct)[0];
}
function partStep(sec){
  const p=weakPart(sec),id=p<=4&&ngIndex?NG_ORDER.find(x=>x.startsWith(`p${p}-`)&&!S.nghe[x]):'';
  return id?{k:'nghe',p,id,min:7}:{k:'part',p,min:{1:4,2:6,3:6,4:6,5:6,6:6,7:9}[p]};
}
function buildPlan(len=planLen()){
  const L=LENS[len],due=dueList().length,steps=[],add=(k,n,each,x={})=>{if(n)steps.push({k,n,min:Math.max(1,Math.round(n*each)),...x})};
  add('review',Math.min(due,L.due),.3);
  const fresh=due>BACKLOG_LIMIT?0:Math.min(newLeft(),unseen().length,L.fresh);add('learn',fresh,.9);
  const wrong=Math.min(dueWrong().length,L.wrong);
  /* Hôm chẵn luyện Nghe, hôm lẻ luyện Đọc; buổi 45 phút thì cả hai */
  const first=new Date().getDate()%2?'R':'L',parts=L.parts||(wrong?0:1);
  for(let i=0;i<parts;i++)steps.push(partStep(i?(first==='L'?'R':'L'):first));
  add('wrong',wrong,.6);
  if(fresh||steps.some(x=>x.k==='review'))steps.push({k:'today',min:2});
  return{d:dkey(),len:+len,t0:Date.now(),brk:Date.now(),steps};
}
const flowKey=()=>'chunklab.flow.'+USER.id;
function getFlow(){try{const f=JSON.parse(localStorage.getItem(flowKey()));return f&&f.d===dkey()&&Array.isArray(f.steps)&&f.steps.length?f:null}catch(e){return null}}
const setFlow=f=>{try{localStorage.setItem(flowKey(),JSON.stringify(f))}catch(e){}};
const flowNow=f=>f&&f.steps.find(x=>!x.done);
const stepHash=x=>({review:'#/review?n='+x.n,learn:'#/learn?force=1&n='+x.n,nghe:'#/nghe/'+x.id,today:'#/practice/today'}[x.k]||'#/hoc/go');
const stepName=x=>({review:()=>`Ôn ${x.n} từ cũ`,learn:()=>`Học ${x.n} từ mới`,wrong:()=>`Làm lại ${x.n} câu từng sai`,today:()=>'Nhớ lại cuối buổi',
  nghe:()=>`Nghe Part ${x.p}: ${NG_STEPS[ngInfo(x.id).step][0].toLowerCase()}`,part:()=>`Luyện Part ${x.p}: ${PARTS[x.p].name}`}[x.k]());
const STEP_WHY={review:'Lật thẻ bài và tự đánh giá mức nhớ đúng lúc sắp quên.',learn:'Lật thẻ hai mặt Anh – Việt để học và ghi nhớ từ mới.',wrong:'Câu sai được hỏi lại sau 1, 3 rồi 7 ngày.',today:'Tự nhớ lại những từ vừa học, không nhìn đáp án.',nghe:'Nghe trước, đoán, rồi mới xem lời thoại.',part:'Trả lời xong hãy đọc lý do, kể cả câu đúng.'};

let flowHit=false; /* bước đang mở đã xong trong lần vào trang này */
const inFlow=()=>{const x=flowNow(getFlow());return !!x&&stepHash(x)===(location.hash||'#/')};
/* Gọi ở màn kết thúc của mỗi bài. Đang trong buổi học thì trả về nút sang bước sau */
function flowCTA(){
  if(!flowHit){if(!inFlow())return '';const f=getFlow();flowNow(f).done=true;setFlow(f);flowHit=true}
  const x=flowNow(getFlow());
  return `<button class="btn btn-primary" data-flow>${x?'Tiếp: '+stepName(x):'Xem kết quả buổi học'}</button>`;
}
function goTo(h){if((location.hash||'#/')===h)route();else location.hash=h}
function flowGo(skipBreak){
  const f=getFlow(),x=flowNow(f);
  if(!x)return goTo('#/hoc');
  if(!skipBreak&&Date.now()-f.brk>BREAK)return goTo('#/hoc');
  if(skipBreak){f.brk=Date.now();setFlow(f)}
  goTo(stepHash(x));
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-flow],[data-len],[data-newflow],[data-skipstep]');if(!b)return;const d=b.dataset;
  if('flow' in d)flowGo(d.flow==='1');
  else if(d.len){S.settings.len=+d.len;save();route()}
  else if('newflow' in d){const f=buildPlan();setFlow(f);flowGo(true)}
  else{const f=getFlow(),x=flowNow(f);if(x){x.done=true;x.skip=true;setFlow(f)}route()}
});

/* Bước không có địa chỉ riêng: luyện part và làm lại câu sai */
function runStep(){
  const x=flowNow(getFlow());if(!x||stepHash(x)!=='#/hoc/go')return location.replace('#/hoc');
  if(x.k==='wrong')startPractice(0,true,x.n);else startPractice(x.p,false,0,true);
}
/* Câu Đọc cho buổi học lấy từ Đề 1–6 trước. Đề 7–10 để dành thi thử */
function planSets(part){
  const out=[];let n=0;
  if(part>=5)for(let k=1;k<=6;k++)for(const s of BOOK[k]||[]){
    if(n>=PARTS[part].take)return out;
    if(s.part===part&&s.qs.some(q=>!S.q[q.id])){out.push(mkItem7(s));n+=s.qs.length}
  }
  return out.length?out:pickSets(part,PARTS[part].take);
}

const stepRows=(steps,now)=>steps.map(x=>`<li class="${x.done?'done-row':x===now?'now-row':''}"><div><span class="tick">${x.done&&!x.skip?'✓':''}</span><span><b>${esc(stepName(x))}</b></span><span class="muted">${x.skip?'bỏ qua':x.min+' phút'}</span></div></li>`).join('');
const planMin=steps=>steps.reduce((a,x)=>a+x.min,0);

/* Màn giữa các bước: chỉ hiện việc kế tiếp, lời nhắc nghỉ, hoặc tổng kết */
function viewHoc(){
  const f=getFlow();if(!f)return'';
  document.body.classList.add('focus');
  const x=flowNow(f),n=f.steps.filter(s=>s.done).length,rest=x&&n&&Date.now()-f.brk>BREAK;
  const bar=`<div class="focus-bar"><a href="#/" class="x" aria-label="Thoát">${ICON.x}</a><div class="track segs">${f.steps.map(s=>`<i class="${s.done?'ok':s===x?'cur':''}"></i>`).join('')}</div><span class="count">${n}/${f.steps.length}</span></div>`;
  if(rest)return bar+`<div class="stage"><div class="done"><h1>Nghỉ 5 phút</h1><p>Bạn đã học khoảng ${Math.round((Date.now()-f.brk)/60e3)} phút. Đứng dậy, uống nước, nhìn ra xa. Nghỉ ngắn giúp phần sau dễ tập trung hơn.</p><div class="hero-ctas"><button class="btn btn-primary" data-flow="1">Học tiếp: ${esc(stepName(x))}</button></div></div></div>`;
  if(x)return bar+`<div class="stage"><div class="done"><p class="muted" style="margin:0 0 6px">Bước ${n+1} trong ${f.steps.length}, khoảng ${x.min} phút</p><h1>${esc(stepName(x))}</h1><p>${STEP_WHY[x.k]}</p><div class="hero-ctas"><button class="btn btn-primary" data-flow="1">Bắt đầu</button><button class="btn btn-ghost" data-skipstep>Bỏ qua bước này</button></div></div></div>`;
  const tmr=startOfDay()+DAY,due=allStates().filter(s=>s.due<tmr+DAY).length,wr=wrongQs().filter(q=>(stat(q)?.due||0)<=tmr).length,k=dkey();
  const got=[[S.newLog[k],'từ mới'],[S.partLog[k],'câu hỏi đã làm']].filter(a=>a[0]).map(a=>`<b>${a[0]}</b> ${a[1]}`).join(', ');
  return bar+`<div class="stage"><div class="done"><h1>Xong buổi học hôm nay</h1><p>${got?`Hôm nay bạn đã học ${got}. `:''}${due||wr?`Ngày mai trang sẽ hỏi lại ${[due&&due+' từ',wr&&wr+' câu sai'].filter(Boolean).join(' và ')}.`:''}</p><p>Trước khi đóng trang, thử nhắm mắt nhớ lại 3 điều bạn vừa học.</p><div class="hero-ctas"><a class="btn btn-primary" href="#/">Về Hôm nay</a><button class="btn btn-ghost" data-newflow>Học thêm một buổi</button></div></div></div>`;
}

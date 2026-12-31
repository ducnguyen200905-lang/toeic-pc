/* Từ vựng: chi tiết cụm, kho cụm, học mới, ôn tập, nghe – chép, họ từ */
function chunkDetail(c,{note=true,open=true}={}){
  const fam=c.fam?`<div class="meta-box"><span class="label dim">Họ từ · Part 5</span><div class="fam">${c.fam.map(f=>`<span>${esc(f[0])}<i>${f[1]}</i></span>`).join('')}</div></div>`:'';
  const mn=c.mn?`<div class="meta-box"><span class="label dim">Mẹo nhớ</span><div style="font-size:14px">${esc(c.mn)}</div></div>`:'';
  const cf=c.cf?`<div class="meta-box cf"><span class="label">Dễ nhầm</span><div style="font-size:14px">${esc(c.cf)}</div></div>`:'';
  const rel=related(c);
  const relBox=rel.length?`<div class="meta-box"><span class="label dim">Cụm liên quan</span><div class="rel">${rel.map(r=>`<span>${esc(r.p)}</span>`).join('')}</div></div>`:'';
  const forms=c.forms?`<div class="meta-box"><span class="label dim">Ba dạng V1 – V2 – V3</span><div style="font-size:18px;font-weight:600">${esc(c.forms)}</div></div>`:'';
  const alt=c.alt?`<div class="meta-box"><span class="label dim">Cũng gặp dạng</span><div>${c.alt.slice(1).map(esc).join(', ')}</div></div>`:'';
  const boxes=[forms,alt,fam,cf,mn,relBox].filter(Boolean);
  /* Lúc học chỉ hiện từ, nghĩa và một ví dụ; phần phụ gập lại cho đỡ rối */
  const extra=(boxes.length?`<div class="meta-grid">${boxes.join('')}</div>`:'')+(note?`<div style="margin-top:16px"><span class="label dim" style="display:block;margin-bottom:8px">Câu của bạn / ghi chú</span><textarea class="input" data-note="${c.id}" placeholder="Tự viết một câu với ${c.n?'từ':'cụm'} này để nhớ lâu hơn.">${esc(S.notes[c.id]||'')}</textarea></div>`:'');
  return `
  <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:18px">
    <span class="label">${esc(TOPICS[c.topic].vi)}${c.hot?'':c.n?` · số ${c.n}/${WORDS.length}`:` · Level ${c.lv}`}</span>
    <button class="speak" data-speak="${esc(c.p)}">${ICON.speak} Nghe</button>
  </div>
  <div class="chunk-phrase">${esc(c.p)}</div>
  ${c.ipa?`<div class="ipa">/${esc(c.ipa)}/${c.pos?` · ${POS_VI[c.pos]}`:''}</div>`:''}
  <div class="chunk-vi">${esc(c.vi)}</div>
  <div class="ex"><div class="en">${markKey(c)} <button class="speak sm" data-speak="${esc(c.ex.en)}" aria-label="Nghe câu ví dụ">${ICON.speak}</button></div><div class="vi">${esc(c.ex.vi)}</div></div>
  ${open||!extra?extra:`<details class="more"><summary>Xem thêm</summary>${extra}</details>`}`;
}
document.addEventListener('input',e=>{const t=e.target.closest('[data-note]');if(t){S.notes[t.dataset.note]=t.value;S.noteT[t.dataset.note]=Date.now();save()}});
const LIB_PAGE=40;let libMax=LIB_PAGE,libKey='';
let libTopic='all',libQ='',libStage='all';
function renderLibList(){
  if(!$('#libList'))return;
  const q=norm(libQ);
  const list=CHUNKS.filter(c=>(libTopic==='all'||(libTopic==='word'||libTopic==='chunk'?inDeck(c,libTopic):c.topic===libTopic))&&(libStage==='all'||stageOf(c.id)===libStage)&&(!q||norm(c.p).includes(q)||c.vi.toLowerCase().includes(libQ.toLowerCase().trim())));
  const key=[libTopic,libStage,q].join('|');if(key!==libKey){libKey=key;libMax=LIB_PAGE}
  $('#libList').innerHTML=list.length?list.slice(0,libMax).map(c=>{const s=stageOf(c.id);return `<button class="lib-item" data-open="${c.id}"><span class="p">${esc(c.p)}</span><span class="v">${esc(c.vi)}</span><span class="foot-row"><span class="label dim" style="font-size:10.5px">${esc(TOPICS[c.topic].vi)}</span><span class="badge ${s}">${STAGE_VI[s]}</span></span></button>`}).join('')+(list.length>libMax?`<button class="btn btn-ghost" style="grid-column:1/-1;margin-top:18px" data-more>Xem thêm (còn ${list.length-libMax})</button>`:''):`<div class="empty" style="grid-column:1/-1">Không tìm thấy từ nào.</div>`;
}
function bindLibrary(){
  renderLibList();
  $('#libSearch').addEventListener('input',e=>{libQ=e.target.value;renderLibList()});
  $$('[data-t]').forEach(b=>b.addEventListener('click',()=>{libTopic=b.dataset.t;$$('[data-t]').forEach(x=>x.classList.toggle('on',x===b));renderLibList()}));
  $('#libList').addEventListener('click',e=>{const b=e.target.closest('[data-open]');if(b)openModal(BY_ID[b.dataset.open])});
}
function openModal(c){
  const bg=document.createElement('div');bg.className='modal-bg';
  const st=S.states[c.id];
  bg.innerHTML=`<div class="modal" role="dialog" aria-modal="true" aria-label="${esc(c.p)}">
    <div style="display:flex;justify-content:flex-end;margin-bottom:8px"><button class="speak" data-close aria-label="Đóng">${ICON.x}</button></div>
    ${chunkDetail(c)}
    <div style="display:flex;justify-content:space-between;align-items:center;margin-top:20px;gap:12px;flex-wrap:wrap">
      <span class="badge ${stageOf(c.id)}">${STAGE_VI[stageOf(c.id)]}${st&&st.reps?` · ôn lại sau ${st.iv} ngày`:''}</span>
      ${st?'':`<button class="btn btn-primary btn-sm" data-add>Thêm vào lịch ôn</button>`}
    </div></div>`;
  const close=()=>{bg.remove();document.removeEventListener('keydown',onKey)};
  const onKey=e=>{if(e.key==='Escape')close()};
  document.addEventListener('keydown',onKey);
  bg.addEventListener('click',e=>{if(e.target===bg||e.target.closest('[data-close]'))close();if(e.target.closest('[data-add]')){S.states[c.id]=newState(c.id);S.newLog[dkey()]=newToday()+1;save();toast('Đã thêm vào lịch ôn');close();renderLibList()}});
  document.body.appendChild(bg);$('[data-close]',bg).focus();
}

/* ---------- FLASHCARD (THẺ BÀI ANH – VIỆT) ---------- */
const fcDir=()=>S.settings.fcDir==='vi'?'vi':'en';
function fcFaceEN(c,isFront){
  const topic=esc(TOPICS[c.topic].vi);
  return `<div class="fc-face ${isFront?'fc-front':'fc-back'}">
    <div class="fc-head"><span class="fc-side en">Tiếng Anh</span><span class="fc-topic">${topic}</span></div>
    <div class="fc-body">
      <div class="fc-word">${esc(c.p)}</div>
      ${c.ipa||c.pos?`<div class="fc-ipa">${c.ipa?`/${esc(c.ipa)}/`:''}${c.ipa&&c.pos?' · ':''}${c.pos?POS_VI[c.pos]:''}</div>`:''}
      <div class="fc-audio">
        <button class="speak" type="button" data-speak="${esc(c.p)}">${ICON.speak} Nghe</button>
        <button class="speak" type="button" data-speak="${esc(c.p)}" data-rate=".68">Chậm</button>
      </div>
    </div>
    <div class="fc-foot">${ICON.flip}<span>${isFront?'Chạm vào thẻ để lật xem nghĩa tiếng Việt':'Chạm để lật lại mặt tiếng Việt'}</span></div>
  </div>`;
}
function fcFaceVI(c,isFront){
  const topic=esc(TOPICS[c.topic].vi);
  const fam=c.fam?`<div class="meta-box"><span class="label dim">Họ từ · Part 5</span><div class="fam">${c.fam.map(f=>`<span>${esc(f[0])}<i>${f[1]}</i></span>`).join('')}</div></div>`:'';
  const mn=c.mn?`<div class="meta-box"><span class="label dim">Mẹo nhớ</span><div style="font-size:14px">${esc(c.mn)}</div></div>`:'';
  const cf=c.cf?`<div class="meta-box cf"><span class="label">Dễ nhầm</span><div style="font-size:14px">${esc(c.cf)}</div></div>`:'';
  const forms=c.forms?`<div class="meta-box"><span class="label dim">Ba dạng V1 – V2 – V3</span><div style="font-size:17px;font-weight:600">${esc(c.forms)}</div></div>`:'';
  const alt=c.alt?`<div class="meta-box"><span class="label dim">Cũng gặp dạng</span><div>${c.alt.slice(1).map(esc).join(', ')}</div></div>`:'';
  const boxes=[forms,alt,fam,cf,mn].filter(Boolean);
  return `<div class="fc-face ${isFront?'fc-front':'fc-back'}">
    <div class="fc-head"><span class="fc-side vi">Tiếng Việt</span><span class="fc-topic">${topic}</span></div>
    <div class="fc-body">
      <div class="fc-meaning">${esc(c.vi)}</div>
      ${isFront&&c.pos?`<div class="fc-ipa">Loại từ: ${POS_VI[c.pos]}</div>`:''}
      ${isFront?'':`<div class="fc-ex"><div class="en">${markKey(c)} <button class="speak sm" type="button" data-speak="${esc(c.ex.en)}" aria-label="Nghe câu ví dụ">${ICON.speak}</button></div><div class="vi">${esc(c.ex.vi)}</div></div>`}
      ${!isFront&&boxes.length?`<details class="fc-more"><summary>Xem thêm (họ từ, mẹo nhớ)</summary><div class="meta-grid">${boxes.join('')}</div></details>`:''}
    </div>
    <div class="fc-foot">${ICON.flip}<span>${isFront?'Chạm vào thẻ để lật xem tiếng Anh':'Chạm để lật lại mặt tiếng Anh'}</span></div>
  </div>`;
}
function fcCardHTML(c,flipped,{dir=fcDir(),swipeLabels=true,extraTop=''}={}){
  const enFront=dir==='en';
  const front=enFront?fcFaceEN(c,true):fcFaceVI(c,true);
  const back=enFront?fcFaceVI(c,false):fcFaceEN(c,false);
  return `<div class="fc-wrap">
    <div class="fc-toolbar">
      <div class="fc-pill" role="group" aria-label="Mặt bắt đầu">
        <button type="button" data-fcdir="en" aria-pressed="${enFront}">Anh → Việt</button>
        <button type="button" data-fcdir="vi" aria-pressed="${!enFront}">Việt → Anh</button>
      </div>
      ${extraTop}
    </div>
    <div class="fc-scene">
      <div class="fc-swipe" id="fcSwipe">
        ${swipeLabels?'<span class="fc-hint-bad" id="fcHintBad">Chưa nhớ</span><span class="fc-hint-good" id="fcHintGood">Đã nhớ</span>':''}
        <div class="fc-card ${flipped?'flipped':''}" id="fcCard" role="button" tabindex="0" aria-label="Lật thẻ">${front}${back}</div>
      </div>
    </div>
  </div>`;
}
function bindFlashCard(onFlip,{onLeft=null,onRight=null,onDir=null}={}){
  const card=$('#fcCard'),sw=$('#fcSwipe');
  const hBad=$('#fcHintBad'),hGood=$('#fcHintGood');
  let startX=0,startY=0,dx=0,dragging=false,moved=false;
  const interactive=t=>t.closest('button,a,summary,details,input,textarea,select');
  card.addEventListener('click',e=>{
    if(moved||interactive(e.target))return;
    onFlip();
  });
  $$('[data-fcdir]').forEach(b=>b.onclick=()=>{
    const d=b.dataset.fcdir;if(fcDir()===d)return;
    S.settings.fcDir=d;save();if(onDir)onDir();
  });
  if(onLeft||onRight){
    sw.addEventListener('pointerdown',e=>{
      if(interactive(e.target))return;
      startX=e.clientX;startY=e.clientY;dx=0;dragging=true;moved=false;
      sw.classList.add('dragging');
    });
    sw.addEventListener('pointermove',e=>{
      if(!dragging)return;
      const nx=e.clientX-startX,ny=e.clientY-startY;
      if(!moved&&(Math.abs(ny)>Math.abs(nx)&&Math.abs(ny)>12)){dragging=false;sw.classList.remove('dragging');sw.style.transform='';return}
      if(Math.abs(nx)>10)moved=true;
      dx=nx;
      sw.style.transform=`translateX(${dx}px) rotate(${dx*0.04}deg)`;
      if(hBad)hBad.style.opacity=dx<-24?Math.min(1,(-dx-24)/60):0;
      if(hGood)hGood.style.opacity=dx>24?Math.min(1,(dx-24)/60):0;
    });
    const end=()=>{
      if(!dragging)return;dragging=false;sw.classList.remove('dragging');
      if(hBad)hBad.style.opacity=0;if(hGood)hGood.style.opacity=0;
      if(dx<-85&&onLeft){const res=onLeft();if(res===false){sw.style.transform='';moved=false;return}sw.style.transform='';sw.classList.add('out-left');setTimeout(()=>{if(sw.isConnected)sw.classList.remove('out-left')},240);return}
      if(dx>85&&onRight){const res=onRight();if(res===false){sw.style.transform='';moved=false;return}sw.style.transform='';sw.classList.add('out-right');setTimeout(()=>{if(sw.isConnected)sw.classList.remove('out-right')},240);return}
      sw.style.transform='';
      if(moved)setTimeout(()=>{moved=false},60);
    };
    sw.addEventListener('pointerup',end);
    sw.addEventListener('pointercancel',end);
  }
}

/* ---------- LEARN (HỌC TỪ MỚI BẰNG THẺ BÀI) ---------- */
let learnQ=[],learnI=0,learnGate=null,learnTopic='',learnFlipped=false,learnOK=0,learnMiss={},learnTotal=0;
const learnPool=()=>learnTopic?CHUNKS.filter(c=>c.topic===learnTopic&&!S.states[c.id]):unseen();
const BACKLOG_LIMIT=100;
function viewLearn(params){
  const due=dueList().length;
  learnTopic=TOPICS[params.get('t')]?params.get('t'):'';
  learnGate=due>BACKLOG_LIMIT?'block':(due>0&&!learnTopic&&params.get('force')!=='1'?'ask':null);
  const take=learnTopic?12:Math.min(newLeft(),+params.get('n')||12);
  learnQ=learnGate==='block'?[]:learnPool().slice(0,take);
  learnI=0;learnOK=0;learnFlipped=false;learnMiss={};learnTotal=learnQ.length;
  document.body.classList.add('focus');
  return `<div class="focus-bar"><a href="${learnTopic?'#/topic/'+learnTopic:'#/vocab'}" class="x" aria-label="Thoát">${ICON.x}</a><div class="track"><i id="trk" style="width:0"></i></div><span class="count" id="cnt"></span></div><div class="stage" id="stage"></div><div id="dock"></div>`;
}
function renderLearn(){
  const stage=$('#stage'),dock=$('#dock');
  if(learnGate){
    const due=dueList().length;$('#cnt').textContent='';$('#trk').style.width='0';
    stage.innerHTML=learnGate==='block'
      ?`<div class="done"><span class="label">Tạm dừng học mới</span><div class="n" style="margin-top:16px">${due}</div><p>từ đang chờ ôn, vượt mức ${BACKLOG_LIMIT}. Hãy ôn bớt bằng thẻ bài rồi quay lại nhé.</p><div class="hero-ctas">${flowCTA()}<a href="#/review" class="btn btn-primary">Ôn ngay</a><a href="#/" class="btn btn-ghost">Về Hôm nay</a></div></div>`
      :`<div class="done"><span class="label">Ôn cũ trước, học mới sau</span><div class="n" style="margin-top:16px">${due}</div><p>từ đã đến hạn ôn. Ôn trước giúp các từ cũ không bị quên, sau đó học từ mới sẽ hiệu quả hơn.</p><div class="hero-ctas"><a href="#/review" class="btn btn-primary">Ôn ${due} thẻ trước</a><a href="#/learn?force=1" class="btn btn-ghost">Vẫn học từ mới</a></div></div>`;
    dock.innerHTML='';return;
  }
  const doneCount=learnOK;
  const pct=learnTotal?Math.min(100,doneCount/learnTotal*100):100;
  $('#trk').style.width=pct+'%';
  $('#cnt').textContent=learnQ.length?`${Math.min(doneCount+1,learnTotal)} / ${learnTotal}`:'';
  if(learnI>=learnQ.length&&learnTopic){
    const left=learnPool().length,t=learnTopic;
    stage.innerHTML=`<div class="done"><h2>${esc(TOPICS[t].vi)}</h2><div class="n" style="margin-top:16px">${learnOK}</div><p>${learnOK?'thẻ từ mới đã học xong. Ngày mai trang sẽ hỏi lại để nhớ lâu.':''} ${left?`Chủ đề này còn ${left} từ chưa học.`:'Bạn đã học hết chủ đề này.'}</p>
      <div class="hero-ctas"><a href="#/practice/topic?t=${t}" class="btn btn-primary">Kiểm tra nhanh</a>${left?`<a href="#/learn?t=${t}" class="btn btn-ghost">Học tiếp</a>`:''}<a href="#/topic/${t}" class="btn btn-ghost">Về chủ đề</a></div></div>`;
    dock.innerHTML='';return;
  }
  if(learnI>=learnQ.length){
    const due=dueList().length,flow=flowCTA();
    stage.innerHTML=`<div class="done"><span class="label">Thẻ bài · Hoàn thành</span><div class="n" style="margin-top:16px">${learnOK}</div>
      <p>${learnTotal?'thẻ từ mới đã học xong. Ngày mai trang sẽ nhắc bạn lật ôn lại.':(unseen().length?`Hôm nay bạn đã học đủ ${S.settings.newPerDay} từ mới.`:'Bạn đã học hết kho đang chọn. Chọn kho khác trong trang Từ vựng.')}</p>
      <div class="hero-ctas">${flow||(due?`<a href="#/review" class="btn btn-primary">Ôn ${due} thẻ đến hạn</a>`:'')+'<a href="#/practice/today" class="btn btn-ghost">Kiểm tra lại</a><a href="#/" class="btn btn-ghost">Về Hôm nay</a>'}</div></div>`;
    dock.innerHTML='';return;
  }
  const c=learnQ[learnI];curLang=pickLang();
  const againN=learnMiss[c.id]||0;
  const meta=`<span class="fc-meta">${againN?`Xem lại lần ${againN+1}`:'Thẻ mới'}</span>`;
  stage.innerHTML=fcCardHTML(c,learnFlipped,{extraTop:meta});
  bindFlashCard(flipLearnCard,{
    onLeft:()=>setTimeout(learnAgain,180),
    onRight:()=>setTimeout(learnGotIt,180),
    onDir:()=>{learnFlipped=false;renderLearn()}
  });
  renderLearnDock();
  if(!learnFlipped&&fcDir()==='en')setTimeout(()=>speak(c.p),220);
}
function renderLearnDock(){
  const dock=$('#dock');if(!dock)return;
  if(!learnFlipped){
    dock.innerHTML=`<div class="rate-dock"><div class="rate-single"><button class="btn btn-ghost" id="known">Đã biết rồi</button><button class="btn btn-primary" id="flipBtn">${ICON.flip} Lật thẻ</button></div><div class="kbd-hint">Chạm thẻ hoặc Space để lật · S: nghe · Esc: thoát</div></div>`;
    $('#flipBtn').onclick=flipLearnCard;
    $('#known').onclick=learnKnown;
  }else{
    dock.innerHTML=`<div class="rate-dock"><div class="rate-single"><button class="btn fc-btn-bad" id="againBtn">Chưa nhớ</button><button class="btn fc-btn-good" id="gotIt">Đã nhớ</button></div><div class="kbd-hint">Vuốt trái: chưa nhớ · Vuốt phải: đã nhớ · S: nghe</div></div>`;
    $('#againBtn').onclick=learnAgain;
    $('#gotIt').onclick=learnGotIt;
  }
}
function flipLearnCard(){
  const c=learnQ[learnI];if(!c||learnGate||sess)return;
  learnFlipped=!learnFlipped;
  const card=$('#fcCard');if(card)card.classList.toggle('flipped',learnFlipped);
  if(learnFlipped&&fcDir()==='vi')speak(c.p);
  renderLearnDock();
}
function learnAgain(){
  const c=learnQ[learnI];if(!c||learnGate||sess)return;
  learnMiss[c.id]=(learnMiss[c.id]||0)+1;
  learnQ.push(c);learnI++;learnFlipped=false;
  renderLearn();window.scrollTo(0,0);
}
function learnGotIt(){
  const c=learnQ[learnI];if(!c||learnGate||sess)return;
  const m=learnMiss[c.id]||0;
  S.states[c.id]=nextState(newState(c.id),m>2?0:m?1:2);
  S.newLog[dkey()]=newToday()+1;
  logReview();learnOK++;learnI++;learnFlipped=false;save();
  renderLearn();window.scrollTo(0,0);
}
/* Từ đã biết sẵn: 30 ngày sau mới hỏi lại, và lấy từ khác bù vào */
function learnKnown(){
  const c=learnQ[learnI];if(!c||learnGate||sess)return;
  S.states[c.id]={...newState(c.id),reps:3,iv:30,due:startOfDay()+30*DAY,stage:'mastered'};save();
  learnQ.splice(learnI,1);
  const nx=learnPool().find(x=>!learnQ.includes(x));
  if(nx)learnQ.push(nx);else learnTotal=Math.max(0,learnTotal-1);
  learnFlipped=false;renderLearn();
}

/* ---------- FREE FLASHCARD DECK (#/flash) ---------- */
let fc=null;
function viewFlash(params){
  const t=TOPICS[params.get('t')]?params.get('t'):'';
  const base=t?CHUNKS.filter(c=>c.topic===t):CHUNKS.filter(c=>S.states[c.id]).length?CHUNKS.filter(c=>S.states[c.id]):CHUNKS.slice(0,40);
  fc={topic:t,list:[...base],i:0,flipped:false};
  document.body.classList.add('focus');
  return `<div class="focus-bar"><a href="${t?'#/topic/'+t:'#/vocab'}" class="x" aria-label="Thoát">${ICON.x}</a><div class="track"><i id="trk" style="width:0"></i></div><span class="count" id="cnt"></span></div><div class="stage" id="stage"></div><div id="dock"></div>`;
}
function renderFlash(){
  if(!fc)return;
  const stage=$('#stage'),dock=$('#dock'),total=fc.list.length;
  $('#trk').style.width=(total?(fc.i+1)/total*100:100)+'%';
  $('#cnt').textContent=total?`${fc.i+1} / ${total}`:'0';
  if(!total){stage.innerHTML=`<div class="done"><h2>Chưa có thẻ nào</h2><p>Chưa có từ phù hợp để lật thẻ.</p><div class="hero-ctas"><a href="#/vocab" class="btn btn-primary">Về Từ vựng</a></div></div>`;dock.innerHTML='';return}
  const c=fc.list[fc.i];curLang=pickLang();
  const shuf=`<button type="button" class="speak sm" id="fcShuf" aria-label="Xáo trộn thẻ">${ICON.shuffle} Trộn</button>`;
  stage.innerHTML=fcCardHTML(c,fc.flipped,{swipeLabels:false,extraTop:shuf});
  bindFlashCard(flipFreeCard,{
    onLeft:()=>{if(fc.i>=fc.list.length-1)return false;setTimeout(()=>fcStep(1),180)},
    onRight:()=>{if(fc.i<=0)return false;setTimeout(()=>fcStep(-1),180)},
    onDir:()=>{fc.flipped=false;renderFlash()}
  });
  $('#fcShuf').onclick=()=>{fc.list=shuffle(fc.list);fc.i=0;fc.flipped=false;toast('Đã xáo trộn thẻ');renderFlash()};
  dock.innerHTML=`<div class="rate-dock"><div class="fc-nav"><button class="btn btn-ghost" id="fcPrev" ${fc.i===0?'disabled':''}>‹ Trước</button><button class="btn btn-primary" id="fcFlip">${ICON.flip} Lật thẻ</button><button class="btn btn-ghost" id="fcNext" ${fc.i>=total-1?'disabled':''}>Sau ›</button></div></div>`;
  $('#fcPrev').onclick=()=>fcStep(-1);
  $('#fcNext').onclick=()=>fcStep(1);
  $('#fcFlip').onclick=flipFreeCard;
  if(!fc.flipped&&fcDir()==='en')setTimeout(()=>speak(c.p),220);
}
function flipFreeCard(){
  if(!fc||!fc.list.length)return;
  fc.flipped=!fc.flipped;
  const card=$('#fcCard');if(card)card.classList.toggle('flipped',fc.flipped);
  if(fc.flipped&&fcDir()==='vi')speak(fc.list[fc.i].p);
}
function fcStep(delta){
  if(!fc)return;
  const ni=fc.i+delta;if(ni<0||ni>=fc.list.length)return;
  fc.i=ni;fc.flipped=false;renderFlash();window.scrollTo(0,0);
}

/* ---------- REVIEW & PRACTICE ---------- */
let sess=null;
function famWordIn(c){if(!c.fam)return null;for(const f of c.fam){const w=f[0].split('/')[0];if(keyRe(w).test(c.ex.en))return w}return null}
function mkItem(c,type){
  const it={id:c.id,type};
  if(type==='recog'){/* Đáp án nhiễu cùng chủ đề, bỏ những nghĩa trùng nhau (shop / store) */
    const parts=v=>v.replace(/\(.*?\)/g,'').split(',').map(t=>t.trim().toLowerCase()),used=new Set(parts(c.vi)),wrong=[];
    const pool=shuffle(CHUNKS.filter(x=>x.id!==c.id&&x.p!==c.p&&!x.n===!c.n)).sort((a,b)=>(b.topic===c.topic)-(a.topic===c.topic));
    for(const x of pool){if(wrong.length===3)break;const ps=parts(x.vi);if(ps.some(t=>used.has(t)))continue;ps.forEach(t=>used.add(t));wrong.push(x.vi)}
    it.opts=shuffle([c.vi,...wrong]);it.ans=c.vi}
  if(type==='family'){const w=famWordIn(c);it.word=w;it.opts=shuffle(c.fam.map(f=>f[0].split('/')[0]));it.ans=w}
  return it;
}
function pickType(st){
  const c=BY_ID[st.id];
  if(st.reps===0)return st.lapses?'recog':(Math.random()<.5?'recog':'cloze');
  if(st.reps===1)return 'cloze';
  if(st.reps===2)return 'dict';
  const opts=['cloze','dict','prod'];if(famWordIn(c))opts.push('family');
  return opts[Math.floor(Math.random()*opts.length)];
}
function viewSession(mode,topic='',max=30){
  document.body.classList.add('focus');
  let items=[];
  if(mode==='review'){items=shuffle(dueList().slice(0,max)).map(s=>mkItem(BY_ID[s.id],pickType(s)))}
  else if(mode==='mistakes'){
    /* Luyện lại cụm từng sai — dạng bài khớp với kiểu lỗi */
    const seen=new Set();
    openErrors().filter(e=>e.src==='chunk'&&BY_ID[e.ref]).forEach(e=>{
      if(seen.has(e.ref)||seen.size>=15)return;seen.add(e.ref);const c=BY_ID[e.ref];
      const type=e.kind==='listening'?'dict':e.kind==='pos'&&famWordIn(c)?'family':e.kind==='vocab'?'recog':'prod';
      items.push(mkItem(c,type));
    });
    items=shuffle(items);
  }
  else if(mode==='today'){
    /* Cuối buổi: gõ lại từ học hôm nay và từ vừa quên */
    const t0=startOfDay(),bad=new Set(S.errors.filter(e=>e.src==='chunk'&&e.t>=t0).map(e=>e.ref));
    items=shuffle(CHUNKS.filter(c=>{const s=S.states[c.id];return s&&((s.added>=t0&&s.iv<30)||bad.has(c.id))})).slice(0,12).map(c=>mkItem(c,'prod'));
  }
  else if(mode==='topic'){
    items=shuffle(CHUNKS.filter(c=>c.topic===topic&&S.states[c.id])).slice(0,15).map(c=>mkItem(c,['recog','cloze','prod'][Math.floor(Math.random()*3)]));
  }
  else{
    const known=CHUNKS.filter(c=>S.states[c.id]);
    let pool=mode==='family'?(known.filter(famWordIn).length?known.filter(famWordIn):CHUNKS.filter(famWordIn)):(known.length?known:CHUNKS.slice(0,10));
    items=shuffle(pool).slice(0,10).map(c=>mkItem(c,mode==='family'?'family':'dict'));
  }
  sess={mode,items,i:0,ok:0,answered:false,answeredCount:0,flipped:false,last:null};
  return `<div class="focus-bar"><a href="${mode==='family'?'#/part/5':mode==='mistakes'?'#/errors':mode==='topic'?'#/topic/'+topic:'#/vocab'}" class="x" aria-label="Thoát">${ICON.x}</a><div class="track"><i id="trk" style="width:0"></i></div><span class="count" id="cnt"></span></div><div class="stage" id="stage"></div><div id="dock"></div>`;
}
const TYPE_VI={recog:'Nhận diện',cloze:'Điền khuyết',dict:'Nghe – chép',prod:'Nhớ lại',family:'Họ từ · Part 5'};
function renderQ(){
  const stage=$('#stage'),dock=$('#dock');
  const total=sess.items.length;
  $('#trk').style.width=(total?sess.i/total*100:100)+'%';
  $('#cnt').textContent=total?`${Math.min(sess.i+1,total)} / ${total}`:'';
  dock.innerHTML='';
  if(sess.i>=total){
    const flow=flowCTA();
    const nextDue=allStates().filter(s=>s.due>Date.now()).sort((a,b)=>a.due-b.due)[0];
    const title={review:'Ôn tập thẻ bài',family:'Họ từ',mistakes:'Luyện lại lỗi sai',topic:'Kiểm tra chủ đề',today:'Nhớ lại cuối buổi'}[sess.mode]||'Nghe – chép';
    const pct=sess.answeredCount?Math.round(sess.ok/sess.answeredCount*100):0;
    stage.innerHTML=total?`<div class="done"><span class="label">${title} · Hoàn thành</span><div class="n" style="margin-top:16px">${pct}%</div><p>Nhớ được ${sess.ok} / ${sess.answeredCount} lượt. ${nextDue?'Lần ôn tiếp theo: '+new Date(nextDue.due).toLocaleString('vi-VN',{hour:'2-digit',minute:'2-digit',day:'numeric',month:'numeric'})+'.':''}</p><div class="hero-ctas">${flow||(newLeft()&&unseen().length?`<a href="#/learn" class="btn btn-primary">Học từ mới</a>`:'')+'<a href="#/" class="btn btn-ghost">Về Hôm nay</a>'}</div></div>`
      :`<div class="done"><span class="label">${title}</span><div class="n" style="margin-top:16px">0</div><p>${sess.mode==='review'?'Không có từ nào đến hạn ôn. Học thêm từ mới hoặc quay lại sau.':sess.mode==='mistakes'?'Không còn lỗi nào cần luyện lại. Tốt lắm!':'Chưa có từ phù hợp.'}</p><div class="hero-ctas">${flow||(unseen().length?`<a href="#/learn" class="btn btn-primary">Học từ mới</a>`:'')+'<a href="#/" class="btn btn-ghost">Về Hôm nay</a>'}</div></div>`;
    return;
  }
  const it=sess.items[sess.i],c=BY_ID[it.id];sess.answered=false;curLang=pickLang();
  /* Ôn tập mặc định bằng thẻ bài hai mặt Anh – Việt */
  if(sess.mode==='review'&&S.settings.revMode!=='quiz'){
    const modePill=`<div class="fc-pill" role="group" aria-label="Kiểu ôn"><button type="button" data-revmode="flash" aria-pressed="true">Thẻ bài</button><button type="button" data-revmode="quiz" aria-pressed="false">Trắc nghiệm</button></div>`;
    stage.innerHTML=fcCardHTML(c,sess.flipped,{extraTop:modePill});
    bindFlashCard(flipReviewCard,{
      onLeft:()=>{if(!sess.flipped){flipReviewCard();return false}setTimeout(()=>rate(0),180)},
      onRight:()=>{if(!sess.flipped){flipReviewCard();return false}setTimeout(()=>rate(2),180)},
      onDir:()=>{sess.flipped=false;renderQ()}
    });
    $$('[data-revmode]').forEach(b=>b.onclick=()=>{if(b.dataset.revmode==='quiz'){S.settings.revMode='quiz';save();renderQ()}});
    renderReviewDock(c);
    if(!sess.flipped&&fcDir()==='en')setTimeout(()=>speak(c.p),220);
    return;
  }
  let body='';
  /* Từ đơn dễ trùng nghĩa (pants / trousers) nên cho biết chữ cái đầu */
  const clue=w=>c.n?` Bắt đầu bằng “${esc(w[0])}”, ${w.replace(/[^A-Za-z]/g,'').length} chữ cái.`:'';
  const blanked=w=>esc(c.ex.en).replace(keyRe(esc(w)),(m,a)=>a+'<span class="blank-slot">&nbsp;?&nbsp;</span>');
  if(it.type==='recog'){
    body=`<div class="chunk-phrase">${esc(c.p)}</div><div class="hint">Nghĩa là gì?</div>
      <div class="options">${it.opts.map((o,i)=>`<button class="opt" data-opt="${i}"><kbd>${i+1}</kbd>${esc(o)}</button>`).join('')}</div>`;
  }else if(it.type==='family'){
    body=`<div class="prompt-sent">${blanked(it.word)}</div><div class="hint">${esc(c.ex.vi)}</div>
      <div class="options">${it.opts.map((o,i)=>`<button class="opt" data-opt="${i}"><kbd>${i+1}</kbd>${esc(o)}</button>`).join('')}</div>`;
  }else{
    const prompt=it.type==='cloze'?`<div class="prompt-sent">${blanked(c.k)}</div><div class="hint">${esc(c.vi)} — ${esc(c.ex.vi.replace(/\.$/,""))}.${clue(c.k)}</div>`
      :it.type==='dict'?`<div class="prompt-sent">Nghe và gõ lại cả ${c.n?'cụm':'câu'}</div><div class="hint">Trong đó có một từ bạn đã học. Không cần viết hoa hay dấu câu.</div>
        <div class="listen-row"><button class="speak" data-speak="${esc(c.ex.en)}">${ICON.speak} Nghe lại</button><button class="speak" data-speak="${esc(c.ex.en)}" data-rate=".65">${ICON.speak} Nghe chậm</button></div>`
      :`<div class="chunk-phrase" style="font-size:clamp(26px,4vw,36px)">${esc(c.vi)}</div><div class="hint">${c.n?`${POS_VI[c.pos]}.${clue(c.p)}`:esc(c.ex.vi)}</div>`;
    body=`${prompt}<input class="input answer-input" id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${it.type==='cloze'?'Từ còn thiếu…':it.type==='dict'?'Gõ lại câu bạn nghe được…':'Gõ tiếng Anh…'}" />
      <div class="q-actions"><button class="btn btn-primary" id="check">Kiểm tra</button><button class="btn btn-ghost" id="skip">Không nhớ</button></div>`;
  }
  const revToggle=sess.mode==='review'?`<div class="fc-pill" role="group" aria-label="Kiểu ôn"><button type="button" data-revmode="flash" aria-pressed="false">Thẻ bài</button><button type="button" data-revmode="quiz" aria-pressed="true">Trắc nghiệm</button></div>`:`<span class="label">${TYPE_VI[it.type]}</span>`;
  stage.innerHTML=`<div class="qcard"><div class="top">${revToggle}${it.type==='recog'?`<button class="speak" data-speak="${esc(c.p)}">${ICON.speak} Nghe</button>`:''}</div>${body}</div>`;
  $$('[data-revmode]').forEach(b=>b.onclick=()=>{if(b.dataset.revmode==='flash'){S.settings.revMode='flash';sess.flipped=false;save();renderQ()}});
  dock.innerHTML=`<div class="kbd-hint" style="position:fixed;bottom:24px;left:0;right:0">${it.opts?'1–4: chọn':'Enter: kiểm tra'} · Space: nghe · Esc: thoát</div>`;
  if(it.type==='dict')setTimeout(()=>speak(c.ex.en,.9),300);
  const inp=$('#ans');
  if(inp){inp.focus();$('#check').onclick=()=>answer(inp.value);$('#skip').onclick=()=>answer(null);inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();e.stopPropagation();answer(inp.value)}})}
  $$('[data-opt]').forEach(b=>b.onclick=()=>answer(it.opts[+b.dataset.opt],+b.dataset.opt));
}
/* Giải thích ngắn sau khi trả lời — luôn có cho Part 5 và nghe – chép, các dạng khác chỉ khi sai */
function explain(it,c,val,ok,diff){
  const box=(title,html)=>`<div class="explain"><span class="label">${title}</span>${html}</div>`;
  if(it.type==='dict')return box(`Chép đúng ${Math.round(diff.score*100)}%`,`<div class="diff">${diff.html}</div>${diff.score<1?'<div class="muted" style="font-size:14px;margin-top:6px">Từ gạch chân đỏ là chỗ bạn nghe thiếu hoặc sai. Bấm nghe chậm lại và để ý những từ đó.</div>':''}`);
  if(it.type==='family'){
    const right=famEntry(c,it.ans),pos=right[1],rule=POS_RULE[pos.split('/')[0]]||'';
    const picked=!ok&&val?famEntry(c,val):null;
    return box('Vì sao',`Từ cần điền: <b>${esc(it.ans)}</b> (${POS_VI[pos]||pos}) — ${esc(right[2])}.${picked?` Bạn chọn <b>${esc(val)}</b> là ${POS_VI[picked[1]]||picked[1]}.`:''}<div class="muted" style="font-size:14px;margin-top:6px">${esc(rule)}</div>`);
  }
  if(ok)return '';
  if(it.type==='recog'){
    const other=CHUNKS.find(x=>x.vi===val&&x.id!==c.id);
    return box('Vì sao',`<b>${esc(c.p)}</b> nghĩa là “${esc(c.vi)}”.${other?` Đáp án bạn chọn là nghĩa của <b>${esc(other.p)}</b>.`:''}`);
  }
  if(it.type==='cloze')return box('Vì sao',`Từ còn thiếu là <b>${esc(c.k)}</b>, nằm trong cụm <b>${esc(c.n?c.ex.en:c.p)}</b> (${esc(c.n?c.ex.vi:c.vi)}). Hãy nhớ cả cụm, đừng chỉ nhớ từ lẻ.`);
  if(it.type==='prod')return box('Đáp án',`<b>${esc(c.p)}</b>${c.ipa?` <span class="ipa" style="display:inline">/${esc(c.ipa)}/</span>`:''}. Nhẩm lại một lần rồi hãy đi tiếp.`);
  return '';
}
function answer(val,optIdx){
  if(sess.answered)return;sess.answered=true;
  const it=sess.items[sess.i],c=BY_ID[it.id];
  let ok=false,near=false,diff=null;
  const target=it.type==='cloze'?c.k:c.p;
  if(it.opts)ok=val===it.ans;
  else if(it.type==='dict'){diff=wordDiff(c.ex.en,val||'');ok=diff.score>=.8;near=!ok&&diff.score>=.6}
  else if(val!=null){
    const v=norm(val);ok=v===norm(target)||(it.type==='prod'&&(v===norm(c.p.replace(/^be /,''))||(c.alt||[]).some(a=>norm(a)===v)));
    near=!ok&&v.length>2&&lev(v,norm(target))<=2;
  }
  sess.answeredCount=(sess.answeredCount||0)+1;if(ok)sess.ok++;
  /* Sổ lỗi: ghi lại kiểu lỗi; làm đúng trong chế độ luyện lại thì đánh dấu đã sửa */
  const kind=it.type==='dict'?'listening':it.type==='family'?'pos':it.type==='recog'?'vocab':near?'spelling':'recall';
  const soft=sess.mode==='learn'||sess.mode==='today'; /* mới học, chưa nhớ là bình thường, không ghi vào Sổ lỗi */
  if(soft){if(!ok&&sess.mode==='learn'){const m=sess.miss[c.id]=(sess.miss[c.id]||0)+1;if(m<4)sess.items.push(mkItem(c,it.type))}}
  else if(!ok)logError({src:'chunk',ref:c.id,kind,picked:val==null?'':String(val).slice(0,140),type:it.type});
  else if(sess.mode==='mistakes')resolveErrors('chunk',c.id);
  save();
  if(it.opts){$$('[data-opt]').forEach((b,i)=>{b.disabled=true;if(it.opts[i]===it.ans)b.classList.add('ok');else if(i===optIdx)b.classList.add('bad')})}
  const your=(!it.opts&&it.type!=='dict'&&val!=null&&!ok&&val.trim())?`<div class="your">Bạn gõ: <s>${esc(val)}</s></div>`:'';
  const fb=`<div class="verdict ${ok?'ok':'bad'}"><span class="d"></span>${ok?(diff&&diff.score<1?'Đạt — gần như chính xác':'Chính xác'):near?'Gần đúng — chú ý chính tả':'Chưa đúng — xem lại nhé'}${curLang?`<span class="subtle" style="font-size:13px;font-weight:400;margin-left:auto">Giọng: ${ACCENTS[curLang]||curLang}</span>`:''}</div>${your}`;
  sess.near=near;
  const card=$('.qcard');
  card.innerHTML=fb+explain(it,c,val,ok,diff)+`<div style="margin-top:24px">${chunkDetail(c,{note:false,open:false})}</div>`;
  card.style.animation='none';void card.offsetWidth;card.style.animation='';
  if(!ok)speak(c.p);
  const dock=$('#dock');
  if(sess.mode==='review'){
    /* Trả lời sai thì trang tự hẹn ôn lại; đúng thì chỉ hỏi dễ hay khó */
    const st=S.states[c.id];sess.sug=ok?2:near?1:0;
    const btn=(q,l)=>`<button data-q="${q}" class="${q===sess.sug?'suggest':''}">${l}<small>${q?'gặp lại sau '+fmtIv(st,q):'hỏi lại ngay trong buổi'}</small></button>`;
    const bs=ok?[[1,'Hơi khó'],[2,'Nhớ được'],[3,'Quá dễ']]:near?[[0,'Chưa nhớ'],[1,'Chỉ sai chính tả']]:[[0,'Đã xem, tiếp tục']];
    dock.innerHTML=`<div class="rate-dock"><div class="rate" style="grid-template-columns:repeat(${bs.length},minmax(0,1fr))">${bs.map(b=>btn(...b)).join('')}</div><div class="kbd-hint">Enter: ${bs.find(b=>b[0]===sess.sug)[1].toLowerCase()} · Space: nghe</div></div>`;
    $$('[data-q]').forEach(b=>b.onclick=()=>rate(+b.dataset.q));
  }else{
    dock.innerHTML=`<div class="rate-dock"><div class="rate-single"><button class="btn btn-primary" id="nxt">Tiếp tục</button></div><div class="kbd-hint">Enter: tiếp tục</div></div>`;
    $('#nxt').onclick=nextQ;setTimeout(()=>$('#nxt')&&$('#nxt').focus(),0);
  }
}
function renderReviewDock(c){
  const dock=$('#dock');if(!dock)return;
  if(!sess.flipped){
    dock.innerHTML=`<div class="rate-dock"><div class="rate-single"><button class="btn btn-primary" id="revFlip">${ICON.flip} Lật xem đáp án</button></div><div class="kbd-hint">Chạm thẻ hoặc Space để lật · S: nghe · Esc: thoát</div></div>`;
    $('#revFlip').onclick=flipReviewCard;
  }else{
    const st=S.states[c.id];
    const btn=(q,l,cls='')=>`<button type="button" data-q="${q}" class="${cls}">${l}<small>${q?fmtIv(st,q):'xem lại'}</small></button>`;
    dock.innerHTML=`<div class="rate-dock"><div class="rate">${btn(0,'Quên')}${btn(1,'Hơi khó')}${btn(2,'Nhớ được','suggest')}${btn(3,'Quá dễ')}</div><div class="kbd-hint">1–4: chọn mức nhớ · Enter: nhớ được · S: nghe</div></div>`;
    $$('[data-q]').forEach(b=>b.onclick=()=>rate(+b.dataset.q));
  }
}
function flipReviewCard(){
  if(!sess||sess.i>=sess.items.length)return;
  const c=BY_ID[sess.items[sess.i].id];
  sess.flipped=!sess.flipped;
  const card=$('#fcCard');if(card)card.classList.toggle('flipped',sess.flipped);
  if(sess.flipped&&fcDir()==='vi')speak(c.p);
  renderReviewDock(c);
}
function rate(q){
  const it=sess.items[sess.i];
  const isFlash=sess.mode==='review'&&S.settings.revMode!=='quiz';
  if(isFlash){
    sess.answeredCount=(sess.answeredCount||0)+1;
    if(q>0)sess.ok++;
    else logError({src:'chunk',ref:it.id,kind:'recall',picked:'',type:'flash'});
  }
  S.states[it.id]=nextState(S.states[it.id],q);logReview();save();
  if(q===0)sess.items.push(mkItem(BY_ID[it.id],'recog'));
  sess.flipped=false;
  nextQ();
}
function nextQ(){if(sess.mode!=='review'&&sess.answered){logReview();save()}sess.i++;renderQ();window.scrollTo(0,0)}

/* Các trang và điều hướng */

const pnavHTML=cur=>Object.entries(PARTS).map(([n,p])=>`<a href="#/part/${n}" class="${p.sec} ${+n===cur?'active':''}" aria-label="Part ${n}: ${p.name}" title="Part ${n}: ${p.name}">${n}</a>`).join('');
function daysLeft(){
  const d=S.settings.examDate;if(!/^\d{4}-\d\d-\d\d$/.test(d||''))return null;
  const [y,m,k]=d.split('-').map(Number);return Math.round((new Date(y,m-1,k)-startOfDay())/DAY);
}
/* Tiến độ một part, gộp cả bài học, đề và phần luyện nhanh */
function partProg(n){
  const s=partStat(n);let{done,total,right}=s;
  if(n<=4){
    const ids=NG_ORDER.filter(id=>id.startsWith(`p${n}-`)),st=ngDone(ids),u=NG_UNITS[n].length,fin=NG_UNITS[n].filter((_,i)=>ngDone(ngSteps(n,i+1))===4).length;
    ids.forEach(id=>{const x=ngScore(id);if(x&&!isFill(id)){done+=x.total;right+=x.ok}});
    return{done:done+st,pct:done?right/done*100:0,bar:st/ids.length*100,text:st?`Xong ${fin}/${u} bài`:`${u} bài`};
  }
  Object.keys(BOOK).forEach(k=>{const b=bookStat(bookQs(k).filter(q=>q.part===n));done+=b.done;total+=b.total;right+=b.right});
  return{done,pct:done?right/done*100:0,bar:done/total*100,text:done?`Đã làm ${done}/${total} câu`:`${total} câu`};
}
/* ---------- HÔM NAY ---------- */
function viewHome(){
  const left=daysLeft(),st=streak(),f=getFlow(),now=flowNow(f),fin=f&&!now,plan=f||buildPlan(),steps=plan.steps,n=steps.filter(x=>x.done).length;
  const tile=n=>{const p=PARTS[n],s=partProg(n);return `<a href="#/part/${n}"><div class="no">${n}</div><h3>${p.name}</h3><div class="meter"><i style="width:${s.bar}%"></i></div><p>${s.text}</p></a>`};
  const date=left==null?`<a href="#/settings" style="text-decoration:underline;text-underline-offset:4px">Đặt ngày thi</a> để đếm ngược.`:left>0?`Còn <b>${left} ngày</b> đến ngày thi.`:left===0?'Hôm nay là ngày thi. Chúc bạn làm bài tốt!':'Ngày thi đã qua. Đặt ngày mới trong Cài đặt.';
  return `<div class="wrap page">
    <section class="today">
      <div class="next">
        <p>${fin?'Hôm nay':now?`Đang học dở, xong ${n}/${steps.length} bước`:'Buổi học hôm nay'}</p>
        <h1>${fin?'Bạn đã xong buổi học':now?esc(stepName(now)):`${steps.length} bước, khoảng ${planMin(steps)} phút`}</h1>
        <p>${fin?'Nghỉ ngơi cho não kịp ghi nhớ. Mai học tiếp sẽ nhớ lâu hơn học dồn.':now?STEP_WHY[now.k]:'Trang đã xếp sẵn. Bạn chỉ cần bấm Bắt đầu và làm từng việc một.'}</p>
        ${f?'':`<div class="lens" role="group" aria-label="Độ dài buổi học">${Object.keys(LENS).map(k=>`<button data-len="${k}" aria-pressed="${+k===planLen()}">${LENS[k].name}</button>`).join('')}</div>`}
        ${now?'<button class="btn" data-flow="1">Học tiếp</button>':`<button class="btn" data-newflow>${fin?'Học thêm một buổi':'Bắt đầu'}</button>`}
      </div>
      <div class="plan"><h2>Các bước <span>${n}/${steps.length}</span></h2><ul class="todo">${stepRows(steps,now||(f?null:steps[0]))}</ul><p class="muted">${date}${st>1?` Bạn đã học ${st} ngày liên tiếp.`:''}</p>
        <details><summary>Vì sao học theo cách này</summary><ul class="whys"><li><b>Tự nhớ lại</b> trước khi xem đáp án giúp nhớ lâu hơn đọc đi đọc lại.</li><li><b>Ôn cách quãng:</b> từ và câu sai quay lại đúng lúc bạn sắp quên.</li><li><b>Từng nhóm nhỏ:</b> mỗi lần chỉ 4 từ mới, nhớ được rồi mới sang nhóm khác.</li><li><b>Một việc một lúc,</b> học khoảng 25 phút thì nghỉ 5 phút.</li></ul></details></div>
    </section>
    <section aria-label="7 part">
      <div class="half L"><h2>Phần Nghe <span>100 câu, 45 phút</span></h2><div class="ptiles">${[1,2,3,4].map(tile).join('')}</div></div>
      <div class="half R"><h2>Phần Đọc <span>100 câu, 75 phút</span></h2><div class="ptiles">${[5,6,7].map(tile).join('')}</div></div>
    </section></div>`;
}

/* ---------- TRANG PART ---------- */
function viewPart(n){
  const p=PARTS[n],s=partStat(n),bad=dueWrong(n).length;
  let kinds;
  if(n<=2){
    const cnt={};S.errors.forEach(e=>{if(QS[e.ref]?.part===n)cnt[e.kind]=(cnt[e.kind]||0)+1});
    kinds=Object.entries(n===1?P1_TRAPS:TRAPS).map(([k,t])=>`<li><div class="t">${t.vi}<span>${cnt[k]?`mắc ${cnt[k]} lần`:''}</span></div><p>${esc(t.tip)}</p></li>`).join('');
  }else{
    const by={};setsOf(n).forEach(x=>x.qs.forEach(q=>{const a=by[q.skill]=by[q.skill]||[0,0,0];a[2]++;const r=stat(q);if(r){a[1]++;if(r.last)a[0]++}}));
    kinds=Object.entries(by).sort((a,b)=>b[1][2]-a[1][2]).map(([k,a])=>`<li><div class="t">${SKILLS[k]}<span>${a[1]?`đúng ${a[0]}/${a[1]}`:'chưa làm'}</span></div>${a[1]?`<div class="meter"><i style="width:${a[0]/a[1]*100}%"></i></div>`:''}</li>`).join('');
  }
  const L=n<=4,ids=L?NG_ORDER.filter(id=>id.startsWith(`p${n}-`)):[],next=ngIndex&&ids.find(id=>!S.nghe[id]);
  const bk=L?0:Object.keys(BOOK).find(k=>bookQs(k).some(q=>q.part===n&&!S.q[q.id]));
  const main=next?`<a class="btn" href="#/nghe/${next}">${ngDone(ids)?'Học tiếp':'Bắt đầu'}: bài ${ngInfo(next).unit}, ${NG_STEPS[ngInfo(next).step][0].toLowerCase()}</a>`:bk?`<button class="btn" data-book="${bk}|${n}" data-back="#/part/${n}">Luyện tiếp Đề ${bk}</button>`:'';
  const more={1:['#/topic/picture','Học cụm từ mô tả tranh'],5:['#/practice/family','Luyện họ từ']}[n];
  return `<div class="pswitch wrap"><nav class="pnav" aria-label="7 part">${pnavHTML(n)}</nav></div>
  <div class="pband ${p.sec}"><div class="wrap"><div class="no" aria-hidden="true">${n}</div><div><h1>Part ${n}: ${p.name}</h1><p>${p.desc} Đề thật có ${p.real} câu.</p>
    <div class="row">${main}<button class="btn ${main?'two':''}" data-start="${n}|">Luyện nhanh ${p.take} câu</button>${bad?`<button class="btn two" data-start="${n}|1">Làm lại ${Math.min(bad,20)} câu sai</button>`:''}</div></div></div></div>
  <div class="wrap page">
    <section><h2>${L?`${NG_UNITS[n].length} bài học`:`Part ${n} trong 10 đề`}</h2>${L?ngList(n):bookPartList(n)}</section>
    <section class="tips"><details><summary>Cách làm Part ${n}</summary><ol class="steps">${p.how.map(x=>`<li>${x}</li>`).join('')}</ol></details>
      <details><summary>${n<=2?'Bẫy hay gặp':'Dạng câu hỏi hay gặp'}</summary><ul class="kinds">${kinds}</ul></details>${more?`<a href="${more[0]}">${more[1]} <span aria-hidden="true">›</span></a>`:''}</section></div>`;
}
/* ---------- ÔN THI ---------- */
function viewExam(){
  const left=daysLeft();
  const info=m=>{let q=0,t=0;Object.entries(EXAMS[m].plan).forEach(([p,n])=>{q+=n;t+=n*SEC_TIME[PARTS[p].sec]});return{q,t:Math.round(t/60)}};
  const quick=(m,name)=>{const i=info(m);return `<li><div><b>${name}</b><div class="muted">${i.q} câu, khoảng ${i.t} phút</div></div><a class="btn btn-ghost btn-sm" href="#/exam/${m}">Bắt đầu</a></li>`};
  const card=(h,c,b,t)=>`<a class="bookcard ${c}" href="${h}"><span><b>${b}</b><span>${t}</span></span><span aria-hidden="true">›</span></a>`;
  return `<div class="wrap page"><h1>Ôn thi</h1><p class="muted" style="margin-top:10px;max-width:66ch">${left>0?`Còn ${left} ngày đến ngày thi. `:''}Trang này chỉ để thi thử. Muốn học từng bước thì vào trang của từng part.</p>
    <section class="tgroup"><h2>Đề thi Nghe <span>2 đề, giọng người thật</span></h2>${ngIndex?`<div class="tgrid">${Object.keys(NG_TESTS).map(ngTestTile).join('')}</div>`:card('#/nghe','L',ngReady?'Nạp bài nghe':'Đang mở bài nghe…','Chọn file một lần trên máy này.')}</section>
    <section class="tgroup"><h2>Đề thi Đọc <span>10 đề, mỗi đề 100 câu trong 75 phút</span></h2>${Object.keys(BOOK).length?bookTiles():card('#/book','',bookLoading?'Đang tải đề…':'Nạp 10 đề thi Đọc','Chỉ cần nạp một lần cho mọi máy.')}</section>
    <section class="tgroup"><h2>Thi thử nhanh <span>giọng đọc của máy</span></h2><ul class="list" style="margin-top:0;border-top:0">${quick('full','Đủ 7 part')}${quick('listening','Chỉ phần Nghe')}${quick('reading','Chỉ phần Đọc')}</ul></section>
    ${S.exams.length?`<section class="tgroup"><h2>Các lần đã thi</h2><ul class="list bars" style="margin-top:0;border-top:0">${S.exams.slice(0,12).map(x=>`<li><span>${new Date(x.t).toLocaleDateString('vi-VN',{day:'numeric',month:'numeric'})}<br><span class="muted" style="font-size:14px">${EXAMS[x.mode]?.book?'Đọc, ':''}${EXAMS[x.mode]?.name||''}</span></span><div class="meter"><i style="width:${x.ok/x.total*100}%"></i></div><span>${+x.ok}/${+x.total} (${Math.round(x.ok/x.total*100)}%)</span></li>`).join('')}</ul></section>`:''}</div>`;
}
/* ---------- SỔ LỖI ---------- */
let errFilter='all';
const errArea=e=>e.src==='chunk'?'Từ vựng':'Part '+QS[e.ref].part;
function viewErrors(){
  const open=openErrors().filter(e=>e.src==='chunk'?BY_ID[e.ref]:QS[e.ref]);
  const groups=new Map();
  open.forEach(e=>{const k=e.src+'|'+e.ref,g=groups.get(k);if(g)g.n++;else groups.set(k,{e,n:1,k})});
  const all=[...groups.values()],areas=[...new Set(all.map(g=>errArea(g.e)))].sort();
  if(errFilter!=='all'&&!areas.includes(errFilter))errFilter='all';
  const qn=wrongQs().length,dn=dueWrong().length,cn=all.filter(g=>g.e.src==='chunk').length;
  const away=new Set(openErrors().filter(e=>e.src==='q'&&!QS[e.ref]&&isBookId(e.ref)).map(e=>e.ref)).size;
  const need=away&&!bookLoading?`<p style="margin-top:14px">Có ${away} câu sai trong 10 đề thi Đọc. <a class="back" href="#/book">Tải đề về máy này</a> để làm lại.</p>`:'';
  const ngw=ngWrong(),hear=ngw.length?`<section style="margin-top:36px"><h2>Bài nghe còn câu sai</h2><ul class="list">${ngw.slice(0,30).map(({id,s})=>`<li><div><b style="font-weight:600">${ngInfo(id).title}</b><div class="muted" style="font-size:15px">Sai ${s.bad.length}/${s.total}: câu ${s.bad.map(q=>q.no).join(', ')}</div></div><a class="btn btn-ghost btn-sm" href="#/nghe/${id}">Xem lại</a></li>`).join('')}</ul></section>`:'';
  if(!all.length&&hear)return `<div class="wrap page"><h1>Sổ lỗi</h1>${need}${hear}</div>`;
  if(!all.length)return `<div class="wrap page"><h1>Sổ lỗi</h1>${need}<div class="empty" style="margin-top:24px">Chưa có lỗi nào cần sửa. Câu bạn làm sai sẽ tự vào đây và được hỏi lại sau 1, 3 rồi 7 ngày.</div></div>`;
  return `<div class="wrap page"><h1>Sổ lỗi</h1><p class="muted" style="margin-top:10px">Câu sai được hỏi lại sau 1, 3 rồi 7 ngày. Đúng đủ 3 lần thì tự biến mất.</p>${need}
    <div class="row" style="margin-top:20px">${qn?`<button class="btn ${dn?'btn-primary':'btn-ghost'}" data-start="|1">${dn?`Làm lại ${Math.min(dn,20)} câu đến hạn`:'Luyện trước hạn'}</button>`:''}${cn?`<a class="btn ${dn?'btn-ghost':'btn-primary'}" href="#/practice/mistakes">Luyện lại ${Math.min(cn,15)} từ hay sai</a>`:''}</div>
    <div class="chips">${['all',...areas].map(a=>`<button class="chip-btn ${errFilter===a?'on':''}" data-ef="${a}">${a==='all'?`Tất cả (${all.length})`:`${a} (${all.filter(g=>errArea(g.e)===a).length})`}</button>`).join('')}</div>
    <ul class="list">${all.filter(g=>errFilter==='all'||errArea(g.e)===errFilter).slice(0,100).map(({e,n,k})=>{
      const q=QS[e.ref],c=BY_ID[e.ref];
      const main=e.src==='chunk'?`${c.p} – ${c.vi}`:q.book?`Đề ${q.book}, câu ${q.no}${q.part===6?'':': '+q.q.replace(/^\d+\. /,'').replace('___','……')}`:q.part===1?q.opts.find(o=>o.ok).t:q.part===2?q.set.ask:q.part===6?`${q.set.docs[0].title}, chỗ trống ${q.id.slice(-1)}`:q.q.replace('___','……');
      return `<li><div><b style="font-weight:600">${esc(main)}</b><div class="muted" style="font-size:15px">${errArea(e)} · ${esc(kindName(e.kind))}${n>1?` · sai ${n} lần`:''}${q?(stat(q)?.due||0)<=Date.now()?' · đến hạn':' · hỏi lại '+new Date(stat(q).due).toLocaleDateString('vi-VN',{day:'numeric',month:'numeric'}):''}${e.picked?` · bạn chọn “${esc(e.picked)}”`:''}</div></div><button class="btn btn-sm quiet" data-resolve="${esc(k)}">Đã nắm</button></li>`}).join('')}</ul>${hear}</div>`;
}
function showErrors(){
  $('#app').innerHTML=viewErrors();
  $$('[data-ef]').forEach(b=>b.onclick=()=>{errFilter=b.dataset.ef;showErrors()});
  $$('[data-resolve]').forEach(b=>b.onclick=()=>{const [src,ref]=b.dataset.resolve.split('|');resolveErrors(src,ref);save();showErrors()});
}

/* ---------- CÀI ĐẶT ---------- */
function viewSettings(){
  const av=availableAccents();
  return `<div class="wrap page" style="max-width:760px"><h1>Cài đặt</h1><div class="list" style="margin-top:22px">
    <div class="settings-row"><span>Đang học với tên <b>${esc(USER.name)}</b><br><span class="muted" style="font-size:15px" data-sync>${SYNC_TEXT[sync.state]()}</span></span><span class="row"><button class="btn btn-ghost btn-sm" id="syn" ${SYNC_URL?'':'hidden'}>Đồng bộ ngay</button><button class="btn btn-ghost btn-sm" id="lgo">Đăng xuất</button></span></div>
    <div class="settings-row"><label for="exd">Ngày thi</label><input id="exd" class="input" type="date" value="${esc(S.settings.examDate)}"></div>
    <div class="settings-row"><label for="thm">Màu nền</label><select id="thm" class="input" style="width:auto">${[['auto','Theo máy'],['light','Sáng'],['dark','Tối']].map(([k,t])=>`<option value="${k}" ${S.settings.theme===k?'selected':''}>${t}</option>`).join('')}</select></div>
    <div class="settings-row"><label for="npd">Số từ mới mỗi ngày</label><input id="npd" class="input" type="number" min="1" max="40" value="${+S.settings.newPerDay||12}"></div>
    <div class="settings-row"><label for="acc">Giọng đọc</label><select id="acc" class="input" style="width:auto"><option value="mix">Trộn các giọng như đề thật</option>${Object.entries(ACCENTS).map(([l,n])=>{const off=voices.length&&!voiceFor(l);return `<option value="${l}" ${S.settings.accent===l?'selected':''} ${off?'disabled':''}>${n}${off?' (máy không có)':''}</option>`}).join('')}</select></div>
    ${av.length<4?`<p class="muted" style="padding:12px 0;border-bottom:1px solid var(--border)">Trình duyệt này có giọng: ${av.map(l=>ACCENTS[l]).join(', ')||'chưa tìm thấy giọng tiếng Anh'}. Mở bằng Microsoft Edge trên máy tính để có đủ giọng Mỹ, Anh, Úc, Canada.</p>`:''}
    <div class="settings-row"><span>Không nghe thấy tiếng?</span><button class="btn btn-ghost btn-sm" id="ttsTest">Kiểm tra âm thanh</button></div>
    <div id="ttsReport" class="muted" style="display:none;padding:12px 0;border-bottom:1px solid var(--border)"></div>
    <div class="settings-row"><span>Sao lưu tiến độ<br><span class="muted" style="font-size:15px">Giữ một bản riêng để phòng khi cần.</span></span><span class="row"><button class="btn btn-ghost btn-sm" id="exp">Xuất file</button><label class="btn btn-ghost btn-sm" style="cursor:pointer" for="imp">Nhập file</label><input type="file" id="imp" accept="application/json" hidden></span></div>
    <div class="settings-row"><span>Xóa toàn bộ tiến độ</span><button class="btn btn-ghost btn-sm" id="rst" style="color:var(--danger)">Xóa</button></div>
  </div></div>`;
}

/* ---------- TỪ VỰNG THEO CHỦ ĐỀ ---------- */
const GROUPS=[['exam','Từ hay gặp trong đề'],['n','Danh từ cơ bản'],['adj','Tính từ cơ bản'],['v','Động từ cơ bản'],['adv','Trạng từ cơ bản'],['chunk','Cụm từ TOEIC']];
const topicWords=k=>CHUNKS.filter(c=>c.topic===k);
const topicName=k=>{const s=TOPICS[k].vi.replace(/^(Tính từ|Trạng từ): /,'');return s[0].toUpperCase()+s.slice(1)};
const groupTopics=g=>Object.keys(TOPICS).filter(k=>{const c=CHUNKS.find(x=>x.topic===k);return c&&(c.hot?'exam':c.n?c.pos:'chunk')===g});
const learnedOf=k=>topicWords(k).filter(c=>S.states[c.id]).length;
function viewVocab(){
  libTopic='all';libStage='all';
  const due=dueList().length,fresh=Math.min(newLeft(),unseen().length);
  const tile=k=>{const w=topicWords(k),n=learnedOf(k);return `<a href="#/topic/${k}" class="${n===w.length?'full':''}"><b>${esc(topicName(k))}</b><span class="cnt">${n}/${w.length}</span><span class="eg">${w.slice(0,4).map(c=>esc(c.p)).join(', ')}…</span><span class="meter"><i style="width:${n/w.length*100}%"></i></span></a>`};
  return `<div class="wrap page"><h1>Từ vựng</h1><p class="muted" style="margin-top:10px">${CHUNKS.length} từ và cụm, chia thành ${Object.keys(TOPICS).length} chủ đề. Bạn đã học ${Object.keys(S.states).length}.</p>
    <div class="duo"><a href="#/review" class="${due?'hot':''}"><span class="big">${due}</span><b>Từ cần ôn</b><span>Ôn bằng thẻ bài</span></a><a href="#/learn"><span class="big">${fresh}</span><b>Từ mới</b><span>Học bằng thẻ bài</span></a><a href="#/flash"><span class="big">${ICON.flip}</span><b>Lật thẻ tự do</b><span>Xem nhanh Anh – Việt</span></a></div>
    <div class="row" style="margin-top:12px"><a class="btn btn-ghost btn-sm" href="#/practice/dictation">Luyện nghe – chép (10 câu)</a><a class="btn btn-ghost btn-sm" href="#/practice/family">Luyện họ từ · Part 5</a></div>
    <div class="deck"><label for="deck">Từ mới lấy từ</label><select class="input" id="deck">${[['mix','Xen kẽ cả ba kho'],['exam','Từ hay gặp trong đề'],['word','800 từ cơ bản'],['chunk','Cụm từ TOEIC']].map(([k,t])=>`<option value="${k}" ${S.settings.deck===k?'selected':''}>${t}</option>`).join('')}</select></div>
    <section><input class="input" id="libSearch" style="width:100%" aria-label="Tìm từ" placeholder="Tìm tiếng Anh hoặc tiếng Việt" value="${esc(libQ)}"><div id="found" hidden><div class="lib" id="libList"></div></div></section>
    <div id="topics"><div class="chips">${GROUPS.map(([g,n])=>`<button class="chip-btn" data-jump="${g}">${n}</button>`).join('')}</div>
    ${GROUPS.map(([g,n])=>{const ks=groupTopics(g),all=ks.reduce((a,k)=>a+topicWords(k).length,0);return `<section class="tgroup" id="g-${g}"><h2>${n} <span>${ks.length} chủ đề, ${all} từ</span></h2><div class="tgrid">${ks.map(tile).join('')}</div></section>`}).join('')}</div></div>`;
}
function bindLib(){
  $('#libList').onclick=e=>{if(e.target.closest('[data-more]')){libMax+=LIB_PAGE;return renderLibList()}const b=e.target.closest('[data-open]');if(b)openModal(BY_ID[b.dataset.open])};
}
function bindVocab(){
  const find=()=>{const on=!!libQ.trim();$('#found').hidden=!on;$('#topics').hidden=on;if(on)renderLibList()};
  $('#libSearch').oninput=e=>{libQ=e.target.value;find()};
  $('#deck').onchange=e=>{S.settings.deck=e.target.value;save();e.target.blur();route()};
  $$('[data-jump]').forEach(b=>b.onclick=()=>$('#g-'+b.dataset.jump).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));
  bindLib();find();
}
function viewTopic(k){
  libTopic=k;libQ='';libStage='all';
  const w=topicWords(k),n=learnedOf(k),left=w.length-n,g=GROUPS.find(([x])=>groupTopics(x).includes(k)),ks=GROUPS.flatMap(([x])=>groupTopics(x)),nx=ks[(ks.indexOf(k)+1)%ks.length];
  return `<div class="wrap page"><a href="#/vocab" class="back">‹ Tất cả chủ đề</a><h1>${esc(topicName(k))}</h1>
    <p class="muted" style="margin-top:8px">${g[1]}. Đã học ${n}/${w.length}.</p><div class="meter tm"><i style="width:${n/w.length*100}%"></i></div>
    <div class="row">${left?`<a class="btn btn-primary" href="#/learn?t=${k}">Học thẻ bài (${Math.min(12,left)} từ)</a>`:''}<a class="btn ${left?'btn-ghost':'btn-primary'}" href="#/flash?t=${k}">Lật cả ${w.length} thẻ</a>${n?`<a class="btn btn-ghost" href="#/practice/topic?t=${k}">Kiểm tra (${Math.min(15,n)})</a>`:''}<a class="btn btn-ghost" href="#/topic/${nx}">Chủ đề sau: ${esc(topicName(nx))}</a></div>
    <div class="lib" id="libList" style="margin-top:28px"></div></div>`;
}

/* ---------- ĐIỀU HƯỚNG ---------- */
const applyTheme=()=>{const t=S.settings.theme;document.documentElement.style.colorScheme=t==='light'||t==='dark'?t:''};
function route(){
  applyTheme();
  const [path,qs]=location.hash.replace(/^#\/?/,'').split('?'),params=new URLSearchParams(qs||''),app=$('#app');
  const [r,a]=path.split('/');
  flowHit=false;ngStop();document.body.classList.remove('focus');sess=null;run=null;fc=null;curLang=null;clearInterval(timer);
  $$('.modal-bg').forEach(m=>m.remove());
  if('speechSynthesis' in window){ttsSeq++;speechSynthesis.cancel()}
  $$('[data-r]').forEach(x=>x.classList.toggle('active',x.dataset.r===r));
  const n=PARTS[a]?+a:0;
  document.body.classList.toggle('out',!USER.id);$('[data-user]').textContent=USER.name;
  if(!USER.id){app.innerHTML=viewLogin();bindLogin();return}
  $('[data-pnav]').innerHTML=pnavHTML(r==='part'?n:0);
  if(r==='part'&&n)app.innerHTML=viewPart(n);
  else if(r==='part2')location.replace('#/part/2'); /* đường dẫn cũ */
  else if(r==='book'||(r==='exam'&&EXAMS[a]?.book&&!BOOK[EXAMS[a].book])){app.innerHTML=viewBook(+a||0);bindBook();$$('[data-r="exam"]').forEach(x=>x.classList.add('active'))}
  else if(r==='nghe')routeNghe(a);
  else if(r==='exam'&&EXAMS[a])startExam(a);
  else if(r==='exam')app.innerHTML=viewExam();
  else if(r==='topic'&&TOPICS[a]){app.innerHTML=viewTopic(a);libMax=LIB_PAGE;renderLibList();bindLib();$$('[data-r="vocab"]').forEach(x=>x.classList.add('active'))}
  else if(r==='vocab'||r==='library'||r==='topic'){app.innerHTML=viewVocab();bindVocab()}
  else if(r==='hoc'){if(!getFlow())return location.replace('#/');if(a==='go')runStep();else app.innerHTML=viewHoc()}
  else if(r==='learn'){app.innerHTML=viewLearn(params);renderLearn()}
  else if(r==='flash'){app.innerHTML=viewFlash(params);renderFlash()}
  else if(r==='review'){app.innerHTML=viewSession('review','',+params.get('n')||30);renderQ()}
  else if(r==='practice'){app.innerHTML=a==='topic'&&TOPICS[params.get('t')]?viewSession('topic',params.get('t')):viewSession(a==='family'||a==='mistakes'||a==='today'?a:'dictation');renderQ()}
  else if(r==='errors')showErrors();
  else if(r==='settings'||r==='stats'){app.innerHTML=viewSettings();bindSettings();$('#thm').onchange=e=>{S.settings.theme=e.target.value;save();applyTheme()}}
  else app.innerHTML=viewHome();
  if(inFlow()||flowHit){const x=$('.focus-bar .x');if(x)x.href='#/hoc';if(run)run.back='#/hoc';if(ng)ng.x.back='#/hoc'}
  window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);
/* Bấm link trỏ về đúng trang đang mở (ví dụ thoát bài luyện) thì vẽ lại trang */
document.addEventListener('click',e=>{const l=e.target.closest('a[href^="#"]');if(l&&!e.defaultPrevented&&l.getAttribute('href')===(location.hash||'#/')){e.preventDefault();route()}});

document.addEventListener('keydown',e=>{
  if(!document.body.classList.contains('focus')||$('.modal-bg')||e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.key==='Escape'){if(e.target.matches?.('input,textarea')){e.target.blur();return}$('.focus-bar .x').click();return}
  const inInput=e.target.matches?.('input,textarea,select');
  if(run)return runKey(e);
  if(!sess&&learnQ.length&&location.hash.startsWith('#/learn')){
    if(inInput)return;
    if(e.key===' '||e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();flipLearnCard()}
    else if(e.key==='Enter'){if(e.target.closest('button,summary'))return;e.preventDefault();if(!learnFlipped)flipLearnCard();else learnGotIt()}
    else if(e.key==='ArrowLeft'&&learnFlipped){e.preventDefault();learnAgain()}
    else if(e.key==='ArrowRight'&&learnFlipped){e.preventDefault();learnGotIt()}
    else if(e.key.toLowerCase()==='s'){const c=learnQ[learnI];c&&speak(c.p)}
    return;
  }
  if(fc&&location.hash.startsWith('#/flash')){
    if(inInput)return;
    if(e.key===' '||e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();flipFreeCard()}
    else if(e.key==='ArrowLeft'){e.preventDefault();fcStep(-1)}
    else if(e.key==='ArrowRight'||e.key==='Enter'){e.preventDefault();if(e.key==='Enter'&&!fc.flipped)flipFreeCard();else fcStep(1)}
    else if(e.key.toLowerCase()==='s'){const c=fc.list[fc.i];c&&speak(c.p)}
    return;
  }
  if(!sess||sess.i>=sess.items.length||inInput)return;
  const it=sess.items[sess.i],c=BY_ID[it.id];
  if(sess.mode==='review'&&S.settings.revMode!=='quiz'){
    if(e.key===' '||e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();flipReviewCard()}
    else if(e.key==='Enter'){if(e.target.closest('button,a,summary'))return;e.preventDefault();if(!sess.flipped)flipReviewCard();else rate(2)}
    else if(sess.flipped&&/^[1-4]$/.test(e.key)){e.preventDefault();rate(+e.key-1)}
    else if(e.key.toLowerCase()==='s'){e.preventDefault();speak(c.p,.85)}
    return;
  }
  if(e.key===' '){e.preventDefault();speak(it.type==='dict'?c.ex.en:c.p,.85)}
  else if(!sess.answered&&it.opts&&/^[1-4]$/.test(e.key)){const i=+e.key-1;if(it.opts[i]!=null)answer(it.opts[i],i)}
  else if(sess.answered&&sess.mode==='review'&&e.key==='Enter'){if(e.target.closest('button,a,summary'))return;e.preventDefault();rate(sess.sug)}
  else if(sess.answered&&sess.mode!=='review'&&e.key==='Enter'){e.preventDefault();nextQ()}
});
route();syncNow();loadBook();ngLoad();

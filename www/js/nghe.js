/* Luyện nghe giọng thật: 35 bài theo Part 1–4 và 2 đề thi Nghe.
   Hình câu hỏi, lời thoại và ghi âm không nằm trong mã nguồn; người học nạp một file vào trình duyệt.
   Ở đây chỉ có đáp án và giải thích (data/nghe-*.js). */
const NG_UNITS={
  1:['Nhìn, xem, ngắm','Mang, cầm, dùng đồ vật','Làm việc, xây, sửa chữa','Mặc và đeo','Đứng, ngồi, đi lại','Cử chỉ bằng tay','Nói chuyện và lắng nghe','Xe cộ, tàu thuyền','Nhà cửa, công trình','Cảnh ngoài trời','Đồ đạc trong nhà, hàng hóa'],
  2:['Where: ở đâu','When: khi nào','Who: ai','How: thế nào, bao nhiêu','What, Which: gì, cái nào','Why: tại sao','Câu hỏi Yes/No','Nhờ vả và gợi ý','Chọn A hay B','Câu hỏi đuôi và phủ định'],
  3:['Công việc văn phòng','Tuyển dụng và thăng chức','Tiếp khách','Đặt hàng và mua bán','Hẹn gặp và họp','Ăn uống','Giải trí','Đi lại'],
  4:['Thông báo nơi công cộng','Quảng cáo, phát thanh, giao thông','Bản tin','Lời nhắn, hướng dẫn, tham quan','Thông báo trong công ty','Báo cáo và bài nói']
};
const NG_STEPS={f:['Nghe và điền từ','Nghe rồi gõ phần còn thiếu, trang chấm từng câu.'],t:['Làm thử','Vài câu ngắn để làm quen dạng bài.'],g:['Nghe lại mẫu câu','Nghe và đọc theo cho quen tai.'],c:['Kiểm tra','Làm như thi, chấm điểm và xem giải thích.']};
const NG_TESTS={h:['Đề Nghe rút gọn',50],a:['Đề Nghe đầy đủ',100]};
const NG_FILE='TOEIC_Nghe.toeic',NG_MISSING=135;
const NG_ORDER=[];
[1,2,3,4].forEach(p=>NG_UNITS[p].forEach((_,i)=>'ftgc'.split('').forEach(s=>NG_ORDER.push(`p${p}-${i+1}-${s}`))));
Object.keys(NG_TESTS).forEach(t=>[1,2,3,4].forEach(p=>NG_ORDER.push(t+'-'+p)));
const isNgId=id=>NG_ORDER.includes(id);
function ngInfo(id){
  const m=id.split('-');
  if(NG_TESTS[m[0]]){const p=+m[1];return{id,part:p,track:(m[0]==='h'?140:144)+p,back:'#/nghe/'+m[0],test:m[0],title:`${NG_TESTS[m[0]][0]}, Part ${p}`,step:'c'}}
  const p=+m[0][1],u=+m[1];
  return{id,part:p,unit:u,step:m[2],track:{1:0,2:44,3:84,4:116}[p]+4*(u-1)+'ftgc'.indexOf(m[2])+1,back:`#/nghe/p${p}-${u}`,title:`Part ${p}, bài ${u}: ${NG_STEPS[m[2]][0]}`};
}
const ngCache={};
function ngQs(id){
  if(!ngCache[id])ngCache[id]=(NGHE[id]||'').trim().split('\n').filter(Boolean).map(l=>{const m=l.trim().match(/^(\d+)([A-D])\|(.+)$/);return{no:+m[1],a:m[2],why:m[3]}});
  return ngCache[id];
}
/* Kết quả lần gần nhất: S.nghe[id] = {p:'AB-C', u, n}. Dấu - là câu bỏ trống. Bài điền từ: p là 1 (đúng), 0 (sai) */
const isFill=id=>id.endsWith('-f');
function ngScore(id){
  const r=S.nghe[id],qs=ngQs(id);if(!r)return null;
  if(isFill(id)){const p=/^[01]+$/.test(r.p||'')?[...r.p]:[],bad=p.map((c,i)=>({no:i+1,ok:c==='1'})).filter(x=>!x.ok);return{total:p.length,ok:p.length-bad.length,bad}}
  const bad=qs.filter((q,i)=>(r.p||'')[i]!==q.a);
  return{total:qs.length,ok:qs.length-bad.length,bad};
}
const ngWrong=()=>NG_ORDER.filter(id=>S.nghe[id]).map(id=>({id,s:ngScore(id)})).filter(x=>x.s.bad.length).sort((a,b)=>S.nghe[b.id].u-S.nghe[a.id].u);

/* ---------- Nạp file ---------- */
let ngIndex=null,ngFills={},ngCau={},ngTalk={},ngMau={},ngReady=false,ngMsg='',ngBusy=false;
async function ngLoad(){
  try{ngIndex=await bookDB('readonly',s=>s.get('ng|index'))||null;await ngReadFills()}catch(e){console.warn('Không đọc được bài nghe đã lưu:',e)}
  ngReady=true;if(/^#\/(nghe|exam|part|$)/.test(location.hash||'#/'))redraw();
}
/* Câu của bài điền từ: "She's {looking in the drawer}." Phần trong {} là chỗ trống, // là xuống dòng */
async function ngReadFills(){
  ngFills={};ngCau={};ngTalk={};ngMau={};
  const read=async(n,put)=>{
    const f=ngIndex&&ngIndex.includes(n)&&await ngGet(n);if(!f)return;
    new TextDecoder().decode(f.b).split(/^#/m).slice(1).forEach(b=>{const l=b.split('\n').map(x=>x.trim()).filter(Boolean);put(l[0],l.slice(1))});
  };
  await read('dien',(id,l)=>{ngFills[id+'-f']=l});
  /* Part 3, 4: câu hỏi "số|câu hỏi|A|B|C|D", lời thoại chia nhóm bằng dòng "=" */
  await read('cau',(id,l)=>{ngCau[id]=l.map(x=>{const f=x.split('|');return{no:+f[0],q:f[1],o:f.slice(2)}})});
  await read('thoai',(id,l)=>{const g=[];l.forEach(x=>x==='='?g.push([]):g[g.length-1].push(x));ngTalk[id]=g});
  await read('mau',(id,l)=>{ngMau[id]=l});
}
const ngGet=n=>bookDB('readonly',s=>s.get('ng|'+n));
const ngSay=t=>{ngMsg=t;const m=$('#ngMsg');if(m)m.textContent=t};
async function ngImport(file){
  if(ngBusy)return;ngBusy=true;ngMsg='';route();
  const bad=t=>{ngBusy=false;ngMsg=t;redraw()};
  let list,pos;
  try{
    const h=await file.slice(0,12).arrayBuffer(),magic=new TextDecoder().decode(h.slice(0,8));
    if(magic!=='TDNGHE01')return bad(`File này không đúng. Hãy chọn file ${NG_FILE}.`);
    const len=new DataView(h).getUint32(8,true);
    list=JSON.parse(await file.slice(12,12+len).text());pos=12+len;
    if(list.reduce((a,x)=>a+x.size,pos)!==file.size)return bad('File bị thiếu, có thể do tải chưa xong. Hãy tải lại rồi chọn lần nữa.');
  }catch(e){console.warn(e);return bad('Không mở được file. Hãy thử lại.')}
  try{
    navigator.storage?.persist?.().catch(()=>{});
    const all=file.size;let i=0;
    while(i<list.length){
      const part=[];let size=0;
      while(i<list.length&&(!part.length||size+list[i].size<8e6)){const x=list[i++];part.push([x,pos]);pos+=x.size;size+=x.size}
      const bufs=await Promise.all(part.map(([x,p])=>file.slice(p,p+x.size).arrayBuffer()));
      await bookDB('readwrite',s=>{let q;part.forEach(([x],k)=>{q=s.put({type:x.type,b:bufs[k]},'ng|'+x.n)});return q});
      ngSay(`Đang nạp ${Math.round(pos/all*100)}%. Đừng tắt trang.`);
    }
    const names=list.map(x=>x.n);const gone=(ngIndex||[]).filter(n=>!names.includes(n));await bookDB('readwrite',s=>{gone.forEach(n=>s.delete('ng|'+n));return s.put(names,'ng|index')});ngIndex=names;await ngReadFills();
  }catch(e){console.warn(e);return bad(e&&e.name==='QuotaExceededError'?'Máy không đủ chỗ trống. Cần khoảng 350 MB, hãy xóa bớt rồi thử lại.':'Nạp chưa xong. Hãy thử lại.')}
  ngBusy=false;ngMsg='';toast('Đã nạp xong bài nghe.');redraw();
}
const ngLoadBox=()=>!ngReady?'<p class="muted gap">Đang mở bài nghe…</p>':`<div class="empty ngload"><h2>Nạp bài nghe vào máy này</h2><p>Chọn file <b>${NG_FILE}</b> (khoảng 310 MB). Mỗi máy chỉ cần làm một lần, kết quả học vẫn đồng bộ.</p>
  ${ngBusy?'<p class="muted">Đang nạp, đừng tắt trang.</p>':'<label class="btn btn-primary" for="ngFile">Chọn file bài nghe</label><input type="file" id="ngFile" hidden>'}<p id="ngMsg" role="status">${esc(ngMsg)}</p></div>`;

/* ---------- Danh sách bài ---------- */
const ngDone=ids=>ids.filter(id=>S.nghe[id]).length;
const ngSteps=(p,u)=>'ftgc'.split('').map(s=>`p${p}-${u}-${s}`);
function ngResult(id){const s=ngScore(id);return s?s.total?`Đúng ${s.ok}/${s.total}`:'Đã học':''}
function ngTile(p,u){
  const ids=ngSteps(p,u),n=ngDone(ids);
  return `<a href="#/nghe/p${p}-${u}" class="${n===4?'full':''}"><b>${u}. ${NG_UNITS[p][u-1]}</b><span class="cnt">${n}/4</span><span class="eg">${S.nghe[ids[3]]?'Kiểm tra: '+ngResult(ids[3]).toLowerCase():n?'Đang học':'Chưa học'}</span><span class="meter"><i style="width:${n*25}%"></i></span></a>`;
}
function ngTestTile(t){
  const ids=[1,2,3,4].map(p=>t+'-'+p),n=ngDone(ids),ok=ids.reduce((a,id)=>a+(ngScore(id)?.ok||0),0);
  return `<a href="#/nghe/${t}" class="${n===4?'full':''}"><b>${NG_TESTS[t][0]}</b><span class="cnt">${n}/4 part</span><span class="eg">${n===4?`Đúng ${ok}/${NG_TESTS[t][1]}`:n?'Đang làm dở':NG_TESTS[t][1]+' câu'}</span><span class="meter"><i style="width:${n*25}%"></i></span></a>`;
}
/* Danh sách bài đặt ngay trong trang của từng part */
const ngOld=()=>ngBusy?'<p class="muted gap">Đang nạp bản mới, đừng tắt trang.</p><p id="ngMsg" role="status"></p>':`<div class="ngnew"><p>Câu hỏi Part 3 và 4 giờ là chữ, bấm chọn được ngay. Chọn lại file bài nghe bản mới một lần để dùng.</p><label class="btn btn-ghost btn-sm" for="ngFile">Chọn file</label><input type="file" id="ngFile" hidden><p id="ngMsg" role="status">${esc(ngMsg)}</p></div>`;
const ngList=p=>ngIndex?`${p>2&&!ngIndex.includes('cau')?ngOld():''}<div class="tgrid">${NG_UNITS[p].map((_,i)=>ngTile(p,i+1)).join('')}</div>`:ngLoadBox();
const viewNgLoad=()=>`<div class="wrap page narrow"><a href="#/exam" class="back">‹ Ôn thi</a><h1>Bài nghe</h1>${ngLoadBox()}</div>`;
function viewNgLesson(a){
  const test=NG_TESTS[a];let ids,title,sub,back;
  if(test){ids=[1,2,3,4].map(p=>a+'-'+p);title=test[0];back='#/exam';sub=`${test[1]} câu. Mỗi part có một bài ghi âm riêng, làm xong part nào chấm part đó.${a==='a'?' Đề này theo số câu kiểu cũ: Part 1 có 10 câu, ba part sau mỗi part 30 câu.':''}`}
  else{const [p,u]=a.slice(1).split('-').map(Number);ids=ngSteps(p,u);title=NG_UNITS[p][u-1];sub=`Part ${p}, bài ${u}`;back='#/part/'+p}
  const next=ids.find(id=>!S.nghe[id]),n=ngDone(ids);
  const row=(id,i)=>{const q=ngQs(id),x=ngInfo(id),r=ngResult(id),s=test?[`Part ${x.part}: ${PARTS[x.part].name}`,'']:NG_STEPS[x.step];
    return `<li><div><b>${test?'':i+1+'. '}${s[0]}</b><div class="muted">${r||(test?q.length+' câu':s[1])}</div></div><a class="btn ${id===next?'btn-primary':'btn-ghost'} btn-sm" href="#/nghe/${id}">${r?'Mở lại':'Bắt đầu'}</a></li>`};
  let after='';
  if(test&&n===4)after=`<p style="margin-top:20px;font-size:20px"><b>Tổng: đúng ${ids.reduce((t,id)=>t+ngScore(id).ok,0)}/${test[1]} câu</b></p>`;
  if(!test){const [p,u]=a.slice(1).split('-').map(Number);if(NG_UNITS[p][u])after=`<p style="margin-top:22px"><a class="btn btn-ghost" href="#/nghe/p${p}-${u+1}">Bài sau: ${NG_UNITS[p][u]}</a></p>`}
  return `<div class="wrap page narrow"><a href="${back}" class="back">‹ ${test?'Ôn thi':'Part '+a[1]}</a><h1>${title}</h1><p class="muted" style="margin-top:8px">${sub}</p><ul class="list bookparts">${ids.map(row).join('')}</ul>${after}</div>`;
}

/* ---------- Làm bài ---------- */
let ng=null; /* {id, picks, cur, graded, urls} */
const ngDraftKey=id=>`chunklab.nghe.${USER.id}.${id}`;
function ngStop(){
  if(!ng)return;
  const a=$('#ngAudio');if(a){a.pause();a.removeAttribute('src');a.load()}
  ng.urls.forEach(u=>URL.revokeObjectURL(u));ng=null;
}
async function ngUrl(me,name){
  const f=await ngGet(name);if(!f)throw new Error('Thiếu '+name);
  const u=URL.createObjectURL(new Blob([f.b],{type:f.type}));
  if(ng!==me){URL.revokeObjectURL(u);return ''}
  me.urls.push(u);return u;
}
const ngImgs=(id,k)=>ngIndex.filter(n=>n.startsWith(id+'-'+k)&&/^\d+$/.test(n.slice(id.length+2))).sort((a,b)=>a.slice(id.length+2)-b.slice(id.length+2));
async function ngFill(me,box,names,alt){
  box.innerHTML=names.map((n,i)=>`<div class="ngimg"><img alt="${alt} ${i+1}" data-n="${n}"></div>`).join('');
  for(const im of $$('img',box)){const u=await ngUrl(me,im.dataset.n);if(ng!==me)return;im.src=u}
}
function startNghe(id){
  const x=ngInfo(id),qs=ngQs(id),old=S.nghe[id];let d='';
  try{d=localStorage.getItem(ngDraftKey(id))||''}catch(e){}
  const graded=!!(old&&qs.length&&!d),src=graded?old.p:d;
  const me=ng={id,x,qs,picks:qs.map((_,i)=>/[A-D]/.test((src||'')[i]||'')?src[i]:''),cur:0,graded,urls:[]};
  me.cur=Math.max(0,me.picks.findIndex(p=>!p));if(isFill(id)){me.fill=ngFills[id]||null;me.typed=[]}
  if(ngCau[id]){me.qt=ngCau[id];me.talk=ngTalk[id]||[];me.dict=[];try{me.dict=JSON.parse(localStorage.getItem(ngDraftKey(id)+'.d'))||[]}catch(e){}}
  document.body.classList.add('focus');
  $('#app').innerHTML=`<div class="focus-bar"><a class="x" href="${x.back}" aria-label="Thoát">${ICON.x}</a><b class="ngtitle">${x.title}</b></div>
    <div class="ngplay"><div>${x.track===NG_MISSING?'<p>Phần này thiếu bài ghi âm. Bạn đọc các mẫu câu bên dưới rồi sang bước tiếp theo.</p>':`<audio id="ngAudio" controls preload="auto"></audio><div class="row"><button class="speak" data-ng="-5">Lùi 5 giây</button>${[.75,1,1.25].map(r=>`<button class="speak" data-rate-ng="${r}" aria-pressed="${r===1}">${String(r).replace('.',',')}x</button>`).join('')}</div>`}</div></div>
    <div class="stage ngstage"><div id="ngRes"></div><div id="ngQ" class="${qs.length?'two':''}"></div><div id="ngDict">${x.step==='t'&&!me.qt?ngDictHTML(x.part):''}</div></div><div class="rate-dock" id="ngDock"></div>`;
  (async()=>{
    try{
      const a=$('#ngAudio');if(a){const u=await ngUrl(me,'t'+String(x.track).padStart(3,'0'));if(ng!==me)return;a.src=u}
      if(isFill(id)){ngFillForm(me);return}if(me.qt)return;
      if(ngMau[id]){$('#ngQ').innerHTML=`<div class="mau">${ngMau[id].map(l=>l[0]==='*'?`<h3>${esc(l.slice(1))}</h3>`:`<p>${esc(l)}</p>`).join('')}</div>`;return}
      const im=ngImgs(id,'q');
      if(im.length)await ngFill(me,$('#ngQ'),im,'Câu hỏi');
      else $('#ngQ').innerHTML='<p class="muted ngnote">Part này không in câu hỏi, giống đề thật. Nghe câu hỏi và ba câu trả lời, rồi chọn A, B hoặc C ở dưới.</p>';
    }catch(e){console.warn(e);if(ng!==me)return;ngIndex=null;ngMsg='Trình duyệt đã xóa bài nghe trên máy này. Hãy nạp lại file.';location.hash='#/part/'+x.part}
  })();
  ngPaint();window.scrollTo(0,0);
}
/* ---------- Điền từ ---------- */
function ngFillForm(me){
  if(!me.fill){$('#ngQ').innerHTML=`<p style="text-align:center;margin-bottom:-8px">Bài điền từ giờ có ô để gõ. Bạn chọn lại file bài nghe bản mới một lần để dùng.</p>${ngLoadBox()}`;return}
  let old=[];try{old=JSON.parse(localStorage.getItem(ngDraftKey(me.id)))||[]}catch(e){}
  let k=0;me.ans=[];
  $('#ngQ').innerHTML=`<p class="muted fillnote">Nghe và gõ phần còn thiếu. Bấm Enter để sang ô tiếp theo.</p><ol class="fill">${me.fill.map(l=>`<li>${l.split(/(\{[^}]+\})/).map(t=>{
    if(t==='.')return '';
    if(t[0]!=='{')return esc(t).replace(/\/\//g,'<br>');
    me.ans.push(t.slice(1,-1));const v=typeof old[k]==='string'?old[k]:'';
    return `<input class="input" data-fill="${k++}" aria-label="Chỗ trống ${k}" value="${esc(v)}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="next">`}).join('')}<div class="fixed" hidden></div></li>`).join('')}</ol>`;
  ngPaint();
}
/* So đáp án: bỏ qua viết hoa, dấu câu, và coi số viết bằng chữ như chữ số */
const NG_NUM={one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,thirty:30};
const ngPlain=s=>norm(String(s).replace(/đ/gi,'d').replace(/%/g,' percent ')).replace(/'/g,'').replace(/-/g,' ').split(/\s+/).filter(Boolean).map(w=>NG_NUM[w]||w).join(' ');
function ngFillGrade(){
  const ins=$$('[data-fill]'),blank=ins.filter(i=>!i.value.trim()).length;
  if(blank===ins.length){toast('Bạn chưa gõ câu nào.');ins[0].focus();return}
  if(blank&&!confirm(`Còn ${blank} chỗ trống. Vẫn chấm điểm?`))return;
  const good=ins.map((i,k)=>ngPlain(i.value)===ngPlain(ng.ans[k]));
  ins.forEach((i,k)=>{i.readOnly=true;i.classList.add(good[k]?'ok':'bad')});
  $$('.fill li').forEach(li=>{const w=$$('[data-fill]',li).filter(i=>!good[+i.dataset.fill]),f=$('.fixed',li);f.hidden=!w.length;f.innerHTML=w.map(i=>`<b>Đáp án:</b> <span class="diff">${wordDiff(ng.ans[+i.dataset.fill],i.value).html}</span>`).join('<br>')});
  $('.fillnote').hidden=true;ng.picks=good.map(g=>g?'1':'0');ng.graded=true;ngSave(ins.length-blank);
  const ok=good.filter(Boolean).length;
  $('#ngRes').innerHTML=`<h1>Đúng ${ok}/${good.length} chỗ trống</h1><p class="muted" style="margin:8px 0 18px">${ok===good.length?'Bạn nghe đúng hết.':'Từ gạch chân là từ bạn nghe sót hoặc gõ sai. Nghe lại để nhận ra chúng.'}</p>`;
  ngPaint();window.scrollTo(0,0);
}
document.addEventListener('input',e=>{if(ng&&e.target.dataset.fill)try{localStorage.setItem(ngDraftKey(ng.id),JSON.stringify($$('[data-fill]').map(i=>i.value)))}catch(x){}});
document.addEventListener('keydown',e=>{
  if(!ng||e.key!=='Enter'||e.isComposing||!e.target.dataset?.fill||ng.graded)return;
  e.preventDefault();const n=$(`[data-fill="${+e.target.dataset.fill+1}"]`);n?n.focus():ngFillGrade();
});
document.addEventListener('change',e=>{if(e.target.id==='ngFile'&&e.target.files[0])ngImport(e.target.files[0])});
/* Chép chính tả trong bước Làm thử: tự so với lời thoại hiện ra sau khi chấm */
function ngDictHTML(p){
  const row=(q,l)=>`<label><span>${l}</span><input class="input" aria-label="Câu ${q}, ${l}" autocomplete="off" autocapitalize="off" spellcheck="false"></label>`;
  const body=p<=2?[1,2].map(q=>`<h3>Câu ${q}</h3>${(p===1?['A','B','C','D']:['Hỏi','A','B','C']).map(l=>row(q,l)).join('')}`).join('')
    :['Câu 1–3','Câu 4–6'].map(t=>`<h3>${t}</h3><textarea class="input" aria-label="Chép ${t}" autocapitalize="off" spellcheck="false" placeholder="Gõ những gì bạn nghe được"></textarea>`).join('');
  return `<details class="dict"><summary>Chép chính tả (không bắt buộc)</summary><p class="muted">Gõ lại những gì nghe được. Sau khi chấm điểm, lời thoại sẽ hiện ngay phía trên để bạn tự so.</p>${body}</details>`;
}

/* ---------- Part 3, 4: câu hỏi và lời thoại dạng chữ ---------- */
function ngTalkHTML(lines,start,show){
  let k=start;const body=lines.map(l=>{
    const m=/^([MW][12]?): (.*)$/.exec(l),who=m?`<b class="who">${{M:'Nam',W:'Nữ'}[m[1][0]]}${m[1][1]?' '+m[1][1]:''}</b>`:'';
    return `<p>${who}<span>${(m?m[2]:l).split(/(\{[^}]+\})/).map(t=>{
      if(t[0]!=='{')return esc(t);
      const a=t.slice(1,-1),v=typeof ng.dict[k]==='string'?ng.dict[k]:'',i=k++;
      if(!show)return `<input class="input" data-dict="${i}" aria-label="Chỗ trống ${i+1}" value="${esc(v)}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="next">`;
      if(!v.trim())return `<b class="said">${esc(a)}</b>`;
      return ngPlain(v)===ngPlain(a)?`<b class="said ok">${esc(a)}</b>`:`<b class="said bad diff">${wordDiff(a,v).html}</b>`;
    }).join('')}</span></p>`}).join('');
  return{html:`<div class="talk">${body}</div>`,next:k};
}
function ngTextPaint(){
  const {qs,qt,talk,picks,graded,x}=ng,sets=[];let k=0;
  for(let i=0;i<qt.length;i+=3){
    const g=qt.slice(i,i+3),lines=talk[i/3]||[],t=ngTalkHTML(lines,k,graded);k=t.next;
    const ask=g.map((q,j)=>{const n=i+j,r=qs[n],p=picks[n],good=p===r.a;
      return `<div class="q ${graded?'seen':''}" data-ng-row="${n}"><h3>${q.no}. ${esc(q.q)}</h3><div class="opts">${q.o.map((o,m)=>{const l='ABCD'[m];
        return `<button class="opt ${graded?l===r.a?'ok':l===p?'bad':'':l===p?'sel':''}" data-ng-o="${n}${l}" ${graded?'disabled':''} aria-pressed="${l===p}"><kbd>${l}</kbd><span>${esc(o)}</span></button>`}).join('')}</div>${graded?`<div class="explain ${good?'good':'no'}"><b>${good?'Đúng':p?`Bạn chọn ${p}, đáp án ${r.a}`:`Bạn bỏ trống, đáp án ${r.a}`}</b><p>${esc(r.why)}</p></div>`:''}</div>`}).join('');
    const say=graded?`<h3 class="ngh">Lời thoại</h3>${t.html}`:x.step==='t'&&lines.length?`<details class="dict" ${ng.dict.some(v=>v)?'open':''}><summary>Nghe và điền từ (không bắt buộc)</summary><p class="muted">Gõ phần còn thiếu, trang chấm cùng lúc với câu hỏi.</p>${t.html}</details>`:'';
    sets.push(`<section class="ngset"><h2>Câu ${g[0].no}–${g[g.length-1].no}</h2>${ask}${say}</section>`);
  }
  const box=$('#ngQ');box.className='';$('#ngRes').className='text';box.innerHTML=sets.join('');
  if(!graded){$('#ngRes').innerHTML='';ngTextMark();return}
  const bad=qs.map((q,i)=>i).filter(i=>picks[i]!==qs[i].a),ok=qs.length-bad.length,said=$$('.said.ok').length,typed=said+$$('.said.bad').length;
  $('#ngRes').innerHTML=`<h1>Đúng ${ok}/${qs.length} câu</h1><p class="muted" style="margin:8px 0 14px">${bad.length?'Xem giải thích dưới từng câu sai, rồi nghe lại kèm lời thoại.':'Bạn làm đúng hết.'}${typed?` Điền từ: đúng ${said}/${typed} chỗ đã gõ.`:''}</p>${bad.length?`<div class="ngbad"><span>Câu sai:</span>${bad.map(i=>`<button class="chip" data-ng-go="${i}">${qs[i].no}</button>`).join('')}</div>`:''}`;
  $('#ngDock').innerHTML=`<div class="rate-single"><button class="btn btn-ghost" data-ng-again>Làm lại</button>${ngGo()}</div>`;
}
function ngTextMark(){
  $$('[data-ng-o]').forEach(b=>{const on=ng.picks[parseInt(b.dataset.ngO)]===b.dataset.ngO.slice(-1);b.classList.toggle('sel',on);b.setAttribute('aria-pressed',on)});
  const n=ng.picks.filter(Boolean).length,all=ng.qs.length;
  $('#ngDock').innerHTML=`<div class="rate-single ngcount"><span>Đã chọn ${n}/${all}</span><button class="btn ${n===all?'btn-primary':'btn-ghost'}" data-ng-grade>Chấm điểm</button></div>`;
}
document.addEventListener('input',e=>{if(ng&&ng.qt&&e.target.dataset.dict){ng.dict[+e.target.dataset.dict]=e.target.value;try{localStorage.setItem(ngDraftKey(ng.id)+'.d',JSON.stringify(ng.dict))}catch(x){}}});
document.addEventListener('keydown',e=>{if(!ng||e.key!=='Enter'||e.isComposing||!e.target.dataset?.dict)return;e.preventDefault();const n=$(`[data-dict="${+e.target.dataset.dict+1}"]`);if(n){const d=n.closest('details');if(d)d.open=true;n.focus()}else e.target.blur()});

/* Đang trong buổi học thì nút cuối bài dẫn sang bước sau */
const ngGo=()=>flowCTA()||`<a class="btn btn-primary" href="${ngNext()}">Học tiếp</a>`;
function ngNext(){const i=NG_ORDER.indexOf(ng.id),n=NG_ORDER[i+1];return n&&n.slice(0,n.lastIndexOf('-'))===ng.id.slice(0,ng.id.lastIndexOf('-'))?'#/nghe/'+n:ng.x.back}
function ngPaint(){
  const {id,qs,picks,cur,graded,x}=ng,dock=$('#ngDock'),res=$('#ngRes');
  const go=`<a class="btn btn-primary" href="${inFlow()?'#/hoc':ngNext()}" data-ng-done>Xong, học tiếp</a>`;
  if(isFill(id)){dock.innerHTML=!ng.fill?'':graded&&ng.picks.length?`<div class="rate-single"><button class="btn btn-ghost" data-ng-again>Làm lại</button>${ngGo()}</div>`:'<div class="rate-single"><button class="btn btn-primary" data-ng-fill>Chấm điểm</button></div>';return}
  if(!qs.length){dock.innerHTML=`<div class="rate-single">${go}</div>`;return}
  if(ng.qt){ngTextPaint();return}
  if(!graded){
    const left=picks.filter(p=>!p).length;
    dock.innerHTML=`<div class="ngdock"><div class="qmap">${qs.map((q,i)=>`<button data-ng-q="${i}" class="${i===cur?'cur':picks[i]?'has':''}" aria-label="Câu ${q.no}${picks[i]?', đã chọn '+picks[i]:''}">${q.no}${picks[i]}</button>`).join('')}</div>
      <div class="ngpick"><b>Câu ${qs[cur].no}</b>${(x.part===2?'ABC':'ABCD').split('').map(l=>`<button data-ng-p="${l}" aria-pressed="${picks[cur]===l}">${l}</button>`).join('')}<button class="btn ${left?'btn-ghost':'btn-primary'} btn-sm" data-ng-grade>Chấm điểm</button></div></div>`;
    const c=$('.qmap .cur',dock),m=$('.qmap',dock);if(c)m.scrollLeft=c.offsetLeft-m.clientWidth/2+c.offsetWidth/2;
    res.innerHTML='';return;
  }
  const dict=$('#ngDict');if(dict){res.after(dict);const t=$('details',dict);if(t)t.open=$$('input,textarea',t).some(i=>i.value.trim())}
  const ok=qs.filter((q,i)=>q.a===picks[i]).length;
  res.innerHTML=`<h1>Đúng ${ok}/${qs.length} câu</h1><p class="muted" style="margin:8px 0 18px">${ok===qs.length?'Bạn làm đúng hết.':'Đọc giải thích câu sai, rồi nghe lại kèm lời thoại bên dưới.'}</p>
    ${qs.map((q,i)=>{const good=picks[i]===q.a;return `<div class="explain ${good?'good':'no'}"><b>Câu ${q.no}: ${good?`Đúng, ${q.a}`:`Đáp án ${q.a}. ${picks[i]?'Bạn chọn '+picks[i]:'Bạn bỏ trống'}`}</b><p>${esc(q.why)}</p></div>`}).join('')}
    <h2 class="ngh">Lời thoại và đáp án</h2><div id="ngAns"></div>${ngImgs(id,'q').length?'<h2 class="ngh">Câu hỏi</h2>':''}`;
  ngFill(ng,$('#ngAns'),ngImgs(id,'a'),'Lời thoại').catch(e=>console.warn(e));
  dock.innerHTML=`<div class="rate-single"><button class="btn btn-ghost" data-ng-again>Làm lại</button>${ngGo()}</div>`;
}
function ngPick(l,key){
  if(!ng||ng.graded||!ng.qs.length||(ng.x.part===2&&l==='D'))return;
  ng.picks[ng.cur]=l;
  try{localStorage.setItem(ngDraftKey(ng.id),ng.picks.map(p=>p||'-').join(''))}catch(e){}
  if(ng.cur<ng.qs.length-1)ng.cur++;
  if(!ng.qt)return ngPaint();
  ngTextMark();if(key)$(`[data-ng-row="${ng.cur}"]`).scrollIntoView({block:'center'});
}
function ngSave(n){
  const k=dkey(),old=S.nghe[ng.id];
  S.nghe[ng.id]={p:ng.picks.map(p=>p||'-').join(''),u:Date.now(),n:(old?old.n:0)+1};
  if(n)S.partLog[k]=(S.partLog[k]||0)+n;
  logReview();try{localStorage.removeItem(ngDraftKey(ng.id));localStorage.removeItem(ngDraftKey(ng.id)+'.d')}catch(e){}save();
}
function ngGrade(){
  const left=ng.picks.filter(p=>!p).length;
  if(left&&!confirm(`Còn ${left} câu chưa chọn. Vẫn chấm điểm?`))return;
  ngSave(ng.qs.length-left);ng.graded=true;ngPaint();window.scrollTo(0,0);
}
document.addEventListener('click',e=>{
  const f=e.target.closest('.ngimg');if(f){f.classList.toggle('zoom');return}
  const b=ng&&e.target.closest('button,[data-ng-done]');if(!b)return;
  const d=b.dataset,a=$('#ngAudio');
  if(d.ng&&a)a.currentTime=Math.max(0,a.currentTime+ +d.ng);
  else if(d.rateNg&&a){a.playbackRate=a.defaultPlaybackRate=+d.rateNg;$$('[data-rate-ng]').forEach(x=>x.setAttribute('aria-pressed',x===b))}
  else if(d.ngQ){ng.cur=+d.ngQ;ngPaint()}
  else if(d.ngP)ngPick(d.ngP);
  else if(d.ngO){ng.cur=parseInt(d.ngO);ngPick(d.ngO.slice(-1))}
  else if(d.ngGo)$(`[data-ng-row="${d.ngGo}"]`).scrollIntoView({block:'center'});
  else if('ngGrade' in d)ngGrade();
  else if('ngFill' in d)ngFillGrade();
  else if('ngAgain' in d){if(ng.fill){const id=ng.id;ngStop();startNghe(id);return}ng.graded=false;ng.picks=ng.qs.map(()=>'');ng.cur=0;ng.dict=[];ngPaint();window.scrollTo(0,0);if(a)a.currentTime=0}
  else if('ngDone' in d){ngSave(0);flowCTA()}
});
document.addEventListener('keydown',e=>{
  if(!ng||e.ctrlKey||e.metaKey||e.altKey||e.target.matches?.('input,textarea,select,audio'))return;
  const l=/^[1-4]$/.test(e.key)?'ABCD'[e.key-1]:/^[a-d]$/i.test(e.key)?e.key.toUpperCase():'',a=$('#ngAudio');
  if(l)ngPick(l,true);
  else if(e.key==='ArrowLeft'&&a){e.preventDefault();a.currentTime=Math.max(0,a.currentTime-5)}
  else if(e.key===' '&&a&&!e.target.closest?.('button,a')){e.preventDefault();a.paused?a.play().catch(()=>{}):a.pause()}
});
function routeNghe(a){
  const m=/^p([1-4])(?:-(\d+))?/.exec(a||''),p=m?+m[1]:0,app=$('#app');
  $('[data-pnav]').innerHTML=pnavHTML(p);if(!p)$$('[data-r="exam"]').forEach(x=>x.classList.add('active'));
  if(!ngIndex){app.innerHTML=viewNgLoad();return}
  if(isNgId(a))return startNghe(a);
  if(NG_TESTS[a]||(m&&NG_UNITS[p][m[2]-1]&&/^p\d-\d+$/.test(a)))app.innerHTML=viewNgLesson(a);
  else location.replace(p?'#/part/'+p:'#/exam');
}
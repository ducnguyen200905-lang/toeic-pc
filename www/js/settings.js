function exportData(){const b=new Blob([JSON.stringify(S,null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='toeic-duc-'+dkey()+'.json';a.click();URL.revokeObjectURL(a.href)}
function bindSettings(){
  $('#exd').onchange=e=>{S.settings.examDate=e.target.value;save();toast('Đã lưu ngày thi')};
  $('#npd').onchange=e=>{S.settings.newPerDay=Math.max(1,Math.min(40,+e.target.value||12));save();toast('Đã lưu')};
  $('#acc').onchange=e=>{S.settings.accent=e.target.value;save();const l=pickLang();speak('Welcome to the meeting.',.92,l);toast('Giọng: '+(ACCENTS[l]||l))};
  $('#exp').onclick=exportData;
  $('#ttsTest').onclick=()=>{
    const box=$('#ttsReport');box.style.display='block';
    const b=s=>`<b style="color:var(--text);font-weight:500">${s}</b>`;
    if(nativeTTS()){
      tts.lastOk=false;tts.lastError=null;
      box.innerHTML='Đang phát câu thử bằng giọng đọc Android…';
      speak('This is a sound test. Can you hear me?',.92,pickLang());
      setTimeout(()=>{
        box.innerHTML=tts.lastOk
          ?`✅ ${b('Đã phát được âm thanh bằng giọng đọc của máy Android.')} Nếu chưa nghe thấy, hãy tăng âm lượng media.`
          :`❌ ${b('Chưa phát được')}${tts.lastError?' — '+b(esc(tts.lastError)):''}. Kiểm tra Cài đặt máy → Chuyển văn bản thành giọng nói → Google → tải gói tiếng Anh.`;
      },2200);
      return;
    }
    if(!('speechSynthesis' in window)){box.innerHTML=(IN_APP?'Bạn đang mở trang '+b('bên trong ứng dụng (Zalo/Facebook)')+', nơi không có giọng đọc. Bấm ⋮ → '+b('Mở bằng Chrome')+' (iPhone: '+b('Mở bằng Safari')+').':'Trình duyệt này '+b('không hỗ trợ phát âm')+'. Hãy dùng Chrome (Android) hoặc Safari (iPhone).');return}
    loadVoices();
    const en=voices.filter(v=>vlang(v).startsWith('en'));
    const l=pickLang();
    tts.lastOk=false;tts.lastError=null;
    box.innerHTML='Đang phát câu thử…';
    speak('This is a sound test. Can you hear me?',.92,l);
    setTimeout(()=>{
      const tips=[];
      if(!tts.lastOk){
        tips.push('1. Tăng '+b('âm lượng nhạc / media')+' (nút âm lượng bên hông → kéo thanh có biểu tượng nốt nhạc). iPhone: tắt '+b('chế độ im lặng')+'.');
        tips.push('2. Android: Cài đặt → tìm “'+b('Chuyển văn bản thành giọng nói')+'” (Text-to-speech) → chọn công cụ '+b('Google')+' → Ngôn ngữ: '+b('English')+' → tải dữ liệu giọng nói.');
        tips.push('3. iPhone: Cài đặt → Trợ năng → Nội dung được đọc → Giọng nói → '+b('English')+' → tải một giọng.');
        tips.push('4. Tải lại trang rồi bấm Kiểm tra âm thanh lần nữa.');
      }
      box.innerHTML=(tts.lastOk?`✅ ${b('Đã phát được âm thanh')} (giọng ${ACCENTS[l]||l}). Nếu vẫn không nghe thấy, hãy tăng âm lượng media.`
        :`❌ ${b('Chưa phát được')}${tts.lastError?' — mã lỗi: '+b(esc(tts.lastError)):''}.`)
        +`<br>Số giọng tiếng Anh tìm thấy: ${b(en.length)} / tổng số giọng của máy: ${b(voices.length)}${en.length?' ('+esc(en.slice(0,6).map(v=>v.name+' · '+vlang(v)).join('; '))+(en.length>6?'…':'')+')':''}.`
        +(tips.length?'<br><br>Cách khắc phục:<br>'+tips.join('<br>'):'');
    },2500);
  };
  $('#imp').onchange=e=>{const f=e.target.files[0];if(!f)return;f.text().then(t=>{try{const d=JSON.parse(t);if(!d.states)throw 0;S=mergeData(S,{...cleanData(d),resetT:S.resetT});save();toast('Đã nhập dữ liệu');route()}catch(_){toast('File không hợp lệ')}})};
  $('#rst').onclick=()=>{if(confirm('Xóa toàn bộ tiến độ của tên này trên mọi máy? Không thể hoàn tác.')){S=defaults();S.resetT=Date.now();save();syncNow();route()}};
  $('#lgo').onclick=e=>{e.target.disabled=true;logout()};$('#syn').onclick=()=>syncNow();
}

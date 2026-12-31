/* =========================================================
   PART 1, 3, 4 — Tự soạn theo phong cách TOEIC, không sao chép đề ETS.
   Trong mỗi câu, đáp án ĐÚNG luôn viết đầu tiên; trang sẽ tự trộn thứ tự.
   ========================================================= */

/* ---------- PART 1: tranh vẽ bằng SVG ---------- */
const limb=(d,c,w=20)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const box=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const head=(x,y,long)=>`${long?`<path d="M${x-25} ${y+34}V${y-4}a25 27 0 0 1 50 0V${y+34}z" fill="#2b2f3a"/>`:''}<circle cx="${x}" cy="${y}" r="21" fill="#d9a583"/><path d="M${x-22} ${y-1}a22 23 0 0 1 44 0q-22 -15 -44 0z" fill="#2b2f3a"/>`;
const room=(wall='#dbe3ee',floor='#b9a48c')=>box(0,0,640,400,wall)+box(0,310,640,90,floor)+box(0,304,640,7,'#f3f6fa');
const car=(x,c)=>`<ellipse cx="${x+70}" cy="318" rx="76" ry="7" fill="#0003"/><path d="M${x} 300v-26q2 -14 20 -17l16 -28q5 -9 16 -9h38q11 0 18 9l17 26q15 3 17 19v26z" fill="${c}"/><path d="M${x+31} 256l13 -22q3 -5 9 -5h13v27zM${x+74} 256v-27h15q6 0 10 5l14 22z" fill="#e8f1f8"/><circle cx="${x+34}" cy="302" r="15" fill="#23262e"/><circle cx="${x+34}" cy="302" r="6" fill="#c9ced6"/><circle cx="${x+110}" cy="302" r="15" fill="#23262e"/><circle cx="${x+110}" cy="302" r="6" fill="#c9ced6"/>`;
const chair=(x,y)=>box(x,y,46,54,'#3b5b92',7)+box(x+4,y+58,38,9,'#2c4570',4)+box(x+8,y+66,5,40,'#4a4f5a')+box(x+33,y+66,5,40,'#4a4f5a');
const SCENES={
  typing:room()+box(60,50,150,120,'#a9cdea',4)+box(132,50,6,120,'#f3f6fa')+box(60,107,150,6,'#f3f6fa')
    +box(300,240,280,14,'#7a5a3c',3)+box(318,254,12,106,'#65492f')+box(552,254,12,106,'#65492f')
    +box(462,140,14,82,'#2b2f3a',4)+box(470,216,8,22,'#2b2f3a')+box(446,234,52,7,'#2b2f3a',3)+box(365,232,66,8,'#4a4f5a',3)
    +box(520,206,26,34,'#c9503f',4)
    +box(196,170,16,120,'#3b4250',7)+box(200,282,90,14,'#3b4250',7)+box(240,294,8,50,'#4a4f5a')+box(212,342,64,8,'#4a4f5a',4)
    +limb('M250 268L322 272L326 350L348 352','#39415a',24)+limb('M248 178L250 262','#2f6fb3',44)+head(256,122,true)+limb('M256 188L306 226L372 226','#255a94',17)+'<circle cx="380" cy="226" r="9" fill="#d9a583"/>',
  cars:box(0,0,640,400,'#cfe3f2')+[0,170,340,510].map((x,i)=>box(x,60+(i%2)*26,150,220,i%2?'#c7b9a6':'#b3bccb')+[0,1,2].map(r=>[0,1,2].map(k=>box(x+18+k*42,84+(i%2)*26+r*46,26,28,'#8fa3bb')).join('')).join('')).join('')
    +box(0,262,640,30,'#a8adb5')+box(0,290,640,110,'#5c616b')+box(0,352,640,5,'#e6e8ec')
    +car(14,'#c9503f')+car(170,'#f2f3f5')+car(326,'#2f6fb3')+car(482,'#e0a92e'),
  meeting:room('#e4e8ee','#8f9aa8')+box(190,40,260,120,'#fff',4)+box(182,32,276,8,'#8a919c')+box(182,160,276,8,'#8a919c')
    +[90,190,290,390,490].map(x=>chair(x,190)).join('')
    +'<path d="M60 262h520l44 70H16z" fill="#8a6442"/><path d="M16 332h608v14H16z" fill="#6b4c30"/>'+box(80,346,16,54,'#54391f')+box(544,346,16,54,'#54391f'),
  sofa:room('#e9e0d2','#a88768')+box(210,46,220,130,'#6b4c30',3)+box(220,56,200,110,'#bcd9ea')+'<path d="M220 166l56 -60 38 36 34 -46 72 70z" fill="#4d7d5b"/><circle cx="380" cy="82" r="12" fill="#f2c94c"/>'
    +box(136,222,368,82,'#4c6a8f',18)+box(120,252,46,84,'#3d5877',14)+box(474,252,46,84,'#3d5877',14)+box(160,282,320,46,'#5b7ba3',10)+box(318,284,4,42,'#4c6a8f')+box(140,334,12,18,'#54391f')+box(488,334,12,18,'#54391f')
    +box(568,180,7,170,'#4a4f5a')+box(544,346,56,8,'#4a4f5a',4)+'<path d="M548 130h46l18 54h-82z" fill="#f0d48a"/>',
  reach:room('#dfe6e2','#b0977b')+box(330,40,260,310,'#7a5a3c',3)+[52,150,248].map(y=>box(342,y,236,88,'#5d432b')).join('')
    +[[350,82,18,58,'#c9503f'],[370,74,16,66,'#2f6fb3'],[388,86,20,54,'#e0a92e'],[410,78,16,62,'#4d7d5b'],[428,84,18,56,'#e8e4da'],[500,80,18,60,'#2f6fb3'],[520,86,20,54,'#c9503f'],[350,178,20,60,'#4d7d5b'],[372,186,16,52,'#e8e4da'],[390,176,18,62,'#c9503f'],[470,180,18,58,'#e0a92e'],[490,186,20,52,'#2f6fb3'],[512,178,16,60,'#4d7d5b'],[352,276,70,60,'#c7a77d'],[440,286,80,50,'#b28f62']].map(a=>box(...a)).join('')
    +limb('M226 270L212 360L228 362','#39415a',24)+limb('M242 270L262 360L280 362','#39415a',24)+limb('M234 166L234 256','#c9503f',48)+head(238,106)+limb('M222 170L196 214L206 254','#a83f31',17)+limb('M246 164L300 142L344 106','#a83f31',17)+'<circle cx="351" cy="101" r="10" fill="#d9a583"/>',
  stairs:box(0,0,640,400,'#d5dfe8')+box(0,0,640,60,'#c3cfdb')
    +[0,1,2,3,4,5].map(i=>box(120+i*88,352-i*42,640,48+i*42,i%2?'#a3acb8':'#b4bcc7')+box(120+i*88,352-i*42,640,6,'#e6eaee')).join('')
    +limb('M96 300L560 78','#5a6270',8)+[150,270,390,510].map(x=>limb(`M${x} ${300-(x-96)*.478}V${360-(x-120)*.42}`,'#5a6270',5)).join('')
    +limb('M322 214L304 264L300 300L316 302','#39415a',23)+limb('M330 214L372 224L372 258L388 260','#39415a',23)+limb('M330 122L326 202','#2f6fb3',46)+head(340,64)+limb('M338 132L376 158L396 152','#255a94',16)+limb('M318 130L286 166L282 192','#255a94',16)+box(256,196,52,40,'#6b4c30',5)+limb('M270 196q12 -14 24 0','#6b4c30',5),
  shake:room('#dde4ea','#97a0ac')+box(40,50,110,254,'#b9c7d6')+box(490,50,110,254,'#b9c7d6')+box(230,60,180,110,'#a9cdea',3)+box(317,60,6,110,'#f3f6fa')
    +limb('M206 262L200 362L220 364','#2b2f3a',26)+limb('M222 262L236 362L254 364','#2b2f3a',26)+limb('M212 158L214 250','#39415a',50)+head(218,96)+limb('M226 168L270 208L314 202','#2f364a',18)
    +limb('M418 262L404 362L386 364','#6a2f45',24)+limb('M432 262L440 362L422 364','#6a2f45',24)+limb('M428 158L426 250','#9c4562',48)+head(422,96,true)+limb('M414 168L372 208L328 202','#843852',18)+'<circle cx="321" cy="202" r="12" fill="#d9a583"/>',
  cart:box(0,0,640,400,'#d8dde3')+box(0,300,640,100,'#9aa1ab')+[0,1,2].map(r=>box(20,70+r*78,230,8,'#c06a2b')+[0,1,2].map(k=>box(32+k*72,24+r*78,58,46,k%2?'#c7a77d':'#b28f62',2)+box(56+k*72,24+r*78,9,46,'#e4cfae')).join('')).join('')+box(20,20,8,290,'#2f6fb3')+box(242,20,8,290,'#2f6fb3')
    +box(424,318,170,10,'#4a4f5a',4)+limb('M428 320L410 210','#4a4f5a',8)+'<circle cx="448" cy="342" r="13" fill="#23262e"/><circle cx="570" cy="342" r="13" fill="#23262e"/>'
    +box(446,254,68,64,'#c7a77d',2)+box(476,254,9,64,'#e4cfae')+box(516,254,68,64,'#b28f62',2)+box(546,254,9,64,'#e4cfae')+box(480,190,72,64,'#c7a77d',2)+box(511,190,9,64,'#e4cfae')
    +limb('M322 262L292 312L274 356L290 360','#39415a',24)+limb('M330 262L346 312L340 358L358 360','#39415a',24)+limb('M344 164L328 250','#e0a92e',48)+head(356,104)+limb('M350 174L376 214L408 212','#bf8c1f',17)+'<circle cx="412" cy="211" r="9" fill="#d9a583"/>'
};
const P1_TRAPS={
  action:{vi:'Sai hành động',tip:'Đúng người, đúng vật nhưng sai động từ. Nghe kỹ động từ đuôi -ing.'},
  object:{vi:'Sai vật hoặc vị trí',tip:'Nhắc đến vật không có trong tranh, hoặc đặt sai chỗ. Nghe đến hết câu mới chọn.'},
  state:{vi:'Bẫy “being”',tip:'“is being + V3” nghĩa là có người đang làm việc đó. Tranh không có người thì gần như chắc chắn sai.'}
};
const p1no=(t,vi,trap,why)=>({t,vi,trap,why});
const PART1=[
 {id:'p1-01',scene:'typing',opts:[{t:"A woman is typing on a keyboard.",vi:"Một phụ nữ đang gõ bàn phím.",why:"Tay cô ấy đặt trên bàn phím."},
  p1no("A woman is turning off a monitor.","Một phụ nữ đang tắt màn hình.",'action',"Có màn hình, nhưng cô ấy không tắt nó."),
  p1no("A woman is standing by a window.","Một phụ nữ đang đứng cạnh cửa sổ.",'action',"Cô ấy đang ngồi, không đứng."),
  p1no("A woman is drinking from a cup.","Một phụ nữ đang uống nước từ cốc.",'action',"Cốc ở trên bàn, cô ấy không cầm uống.")]},
 {id:'p1-02',scene:'cars',opts:[{t:"Some cars are parked in a row.",vi:"Vài chiếc ô tô đỗ thành một hàng.",why:"Bốn chiếc xe đỗ nối nhau bên đường."},
  p1no("Some cars are being washed.","Vài chiếc ô tô đang được rửa.",'state',"“are being washed” cần có người đang rửa xe."),
  p1no("Some people are crossing the street.","Vài người đang băng qua đường.",'object',"Trong tranh không có người."),
  p1no("A bus is stopped at a traffic light.","Một chiếc xe buýt dừng ở đèn giao thông.",'object',"Không có xe buýt hay đèn giao thông.")]},
 {id:'p1-03',scene:'meeting',opts:[{t:"The meeting room is empty.",vi:"Phòng họp đang trống.",why:"Có bàn ghế nhưng không có ai."},
  p1no("The chairs are being moved.","Những chiếc ghế đang được di chuyển.",'state',"Không có ai đang chuyển ghế."),
  p1no("Some papers are spread out on the table.","Vài tờ giấy được trải trên bàn.",'object',"Mặt bàn trống, không có giấy."),
  p1no("A man is writing on the board.","Một người đàn ông đang viết lên bảng.",'object',"Có bảng nhưng không có người.")]},
 {id:'p1-04',scene:'sofa',opts:[{t:"A picture is hanging above the sofa.",vi:"Một bức tranh treo phía trên ghế sofa.",why:"Bức tranh ở trên tường, ngay trên ghế."},
  p1no("A picture is being hung on the wall.","Một bức tranh đang được treo lên tường.",'state',"“is being hung” cần có người đang treo. Tranh đã treo sẵn."),
  p1no("A lamp has been placed on the sofa.","Một cây đèn được đặt trên ghế sofa.",'object',"Đèn đứng cạnh ghế, không ở trên ghế."),
  p1no("Some cushions are on the floor.","Vài chiếc gối nằm trên sàn.",'object',"Trên sàn không có gối.")]},
 {id:'p1-05',scene:'reach',opts:[{t:"He is reaching for an item on a shelf.",vi:"Anh ấy đang với lấy một món đồ trên kệ.",why:"Tay anh ấy vươn lên phía kệ."},
  p1no("He is painting a bookcase.","Anh ấy đang sơn tủ sách.",'action',"Có tủ sách, nhưng anh ấy không sơn."),
  p1no("He is carrying a stack of books.","Anh ấy đang bê một chồng sách.",'action',"Tay anh ấy không bê sách."),
  p1no("He is sitting in front of a bookcase.","Anh ấy đang ngồi trước tủ sách.",'action',"Anh ấy đang đứng.")]},
 {id:'p1-06',scene:'stairs',opts:[{t:"A man is climbing the stairs.",vi:"Một người đàn ông đang leo cầu thang.",why:"Anh ấy đang bước lên bậc."},
  p1no("A man is repairing a railing.","Một người đàn ông đang sửa lan can.",'action',"Có lan can, nhưng anh ấy không sửa."),
  p1no("A man is opening a briefcase.","Một người đàn ông đang mở cặp.",'action',"Anh ấy xách cặp, không mở."),
  p1no("The stairs are being cleaned.","Cầu thang đang được lau dọn.",'state',"Không có ai đang lau cầu thang.")]},
 {id:'p1-07',scene:'shake',opts:[{t:"They are shaking hands.",vi:"Họ đang bắt tay.",why:"Tay hai người nắm nhau ở giữa tranh."},
  p1no("They are washing their hands.","Họ đang rửa tay.",'action',"Lặp từ “hands” nhưng sai hành động."),
  p1no("They are sitting across from each other.","Họ đang ngồi đối diện nhau.",'action',"Họ đối diện nhau, nhưng đang đứng."),
  p1no("They are putting on their jackets.","Họ đang mặc áo khoác vào.",'action',"“put on” là hành động mặc vào, ở đây không ai làm vậy.")]},
 {id:'p1-08',scene:'cart',opts:[{t:"A worker is pushing a cart.",vi:"Một công nhân đang đẩy xe hàng.",why:"Anh ấy nắm tay đẩy và bước tới."},
  p1no("A worker is opening some boxes.","Một công nhân đang mở vài cái thùng.",'action',"Các thùng vẫn đóng kín."),
  p1no("A worker is loading a truck.","Một công nhân đang chất hàng lên xe tải.",'object',"Trong tranh không có xe tải."),
  p1no("All of the shelves are empty.","Tất cả các kệ đều trống.",'object',"Trên kệ có nhiều thùng hàng.")]}
];

/* ---------- PART 3 & 4 ----------
   lines: [giọng M/W, câu tiếng Anh, bản dịch]
   qs   : [dạng câu, câu hỏi, [đúng, sai, sai, sai], giải thích] */
const PART3=[
 {id:'p3-01',lines:[
  ['W',"Hi, this is Anna from the sales department. The printer on the third floor isn't working again.","Chào anh, tôi là Anna ở phòng kinh doanh. Máy in ở tầng ba lại không hoạt động."],
  ['M',"I'm sorry about that. Have you tried turning it off and on?","Tôi rất tiếc. Cô đã thử tắt đi rồi bật lại chưa?"],
  ['W',"Yes, twice. And I need to print contracts for a client who's coming at two o'clock.","Rồi, hai lần. Mà tôi cần in hợp đồng cho một khách hàng sẽ đến lúc hai giờ."],
  ['M',"I see. I can't get there until three, but you can use the printer in our office. I'll send you the password now.","Tôi hiểu. Ba giờ tôi mới đến được, nhưng cô có thể dùng máy in ở phòng chúng tôi. Tôi sẽ gửi mật khẩu cho cô ngay."]],
  qs:[['main',"Why is the woman calling?",["To report a problem","To order supplies","To change an appointment","To ask for directions"],"“The printer … isn't working again” → cô ấy báo một sự cố."],
   ['detail',"What will happen at two o'clock?",["A client will visit.","A technician will arrive.","A sale will begin.","An office will close."],"“a client who's coming at two o'clock”. Ba giờ mới là lúc kỹ thuật viên đến."],
   ['next',"What does the man say he will do?",["Send a password","Print some contracts","Call a client","Buy a new printer"],"“I'll send you the password now.” Việc sắp làm thường nằm ở câu cuối, sau “I'll”."]]},
 {id:'p3-02',lines:[
  ['M',"Welcome to Green Table. Do you have a reservation?","Chào mừng đến Green Table. Quý khách có đặt bàn trước không?"],
  ['W',"Yes, under Parker, for four people at seven. But two more colleagues are joining us. Is that all right?","Có, tên Parker, bốn người lúc bảy giờ. Nhưng có thêm hai đồng nghiệp đến cùng. Như vậy có được không?"],
  ['M',"Let me check. We don't have a table for six inside right now, but there's one available on the terrace.","Để tôi kiểm tra. Hiện bên trong không có bàn sáu người, nhưng ngoài sân có một bàn trống."],
  ['W',"The terrace sounds lovely. Could we see the menu while we wait for the others?","Ngoài sân nghe tuyệt đấy. Chúng tôi xem thực đơn trong lúc chờ những người khác được không?"]],
  qs:[['main',"Where most likely are the speakers?",["At a restaurant","At a hotel","At an office","At a theater"],"“reservation”, “table”, “menu” → nhà hàng."],
   ['detail',"What has changed about the reservation?",["The number of guests","The time","The date","The name"],"“two more colleagues are joining us” → số khách thay đổi từ bốn lên sáu."],
   ['next',"What does the woman ask for?",["A menu","A discount","A parking space","A receipt"],"“Could we see the menu…?”"]]},
 {id:'p3-03',lines:[
  ['M',"Did you finish the slides for Thursday's presentation, Mei?","Mei, cô làm xong slide cho buổi thuyết trình thứ Năm chưa?"],
  ['W',"Almost. I'm still waiting for the budget figures from accounting.","Gần xong. Tôi vẫn đang chờ số liệu ngân sách từ phòng kế toán."],
  ['M',"Oh, Daniel emailed those to me this morning. I thought you were copied on it.","Ồ, Daniel gửi email cho tôi sáng nay rồi. Tôi tưởng cô cũng nhận được."],
  ['W',"I wasn't. Could you forward the message? Then I can finish everything before lunch.","Tôi không nhận được. Anh chuyển tiếp email đó được không? Vậy thì tôi có thể xong hết trước bữa trưa."]],
  qs:[['main',"What are the speakers discussing?",["Preparing a presentation","Hiring an accountant","Planning a lunch","Fixing a computer"],"Cả đoạn nói về việc hoàn thành slide cho buổi thuyết trình."],
   ['detail',"What is the woman waiting for?",["Some budget figures","A meeting room","A signed contract","Some new equipment"],"“I'm still waiting for the budget figures”."],
   ['next',"What will the man most likely do next?",["Forward an email","Go to lunch","Speak to a client","Cancel a meeting"],"Cô ấy nhờ “Could you forward the message?” → anh ấy sẽ chuyển tiếp email."]]},
 {id:'p3-04',lines:[
  ['W',"Excuse me, I bought this jacket here last week, but the zipper is broken. I'd like to return it.","Xin lỗi, tôi mua chiếc áo khoác này ở đây tuần trước nhưng khóa kéo bị hỏng. Tôi muốn trả lại."],
  ['M',"I'm sorry to hear that. Do you have your receipt?","Tôi rất tiếc. Chị có hóa đơn không?"],
  ['W',"I'm afraid I lost it, but I paid by credit card.","Tôi e là làm mất rồi, nhưng tôi đã trả bằng thẻ tín dụng."],
  ['M',"That's fine. I can find the purchase with your card. Would you like a refund or a new jacket?","Không sao. Tôi có thể tìm giao dịch bằng thẻ của chị. Chị muốn hoàn tiền hay lấy áo mới?"],
  ['W',"A new one, please. In the same size.","Cho tôi áo mới. Cùng cỡ nhé."]],
  qs:[['main',"What is the problem?",["An item is damaged.","A price is wrong.","A size is unavailable.","A delivery is late."],"“the zipper is broken” → món hàng bị hỏng. “damaged” là cách nói khác của “broken”."],
   ['detail',"What did the woman lose?",["A receipt","A credit card","A jacket","A coupon"],"“I lost it” – “it” thay cho “receipt” ở câu trước. Thẻ tín dụng là bẫy."],
   ['detail',"What does the woman choose?",["A replacement","A refund","A larger size","A gift card"],"“A new one, please” → đổi hàng mới (replacement)."]]},
 {id:'p3-05',lines:[
  ['M',"Hello, I'm calling about the apartment on Hill Street. Is it still available?","Xin chào, tôi gọi về căn hộ trên phố Hill. Căn đó còn không?"],
  ['W',"Yes, it is. It has two bedrooms, and it's only five minutes from the subway station.","Vẫn còn. Căn hộ có hai phòng ngủ và chỉ cách ga tàu điện ngầm năm phút."],
  ['M',"That's perfect, because I don't have a car. When could I see it?","Tuyệt quá, vì tôi không có xe. Khi nào tôi xem được?"],
  ['W',"I'm showing it to someone on Saturday morning, but I'm free in the afternoon. Let me give you my mobile number in case you get lost.","Sáng thứ Bảy tôi dẫn người khác đi xem, nhưng buổi chiều tôi rảnh. Để tôi cho anh số di động phòng khi anh bị lạc."]],
  qs:[['infer',"Who most likely is the woman?",["A real estate agent","A bus driver","A hotel clerk","A repair person"],"Cô ấy mô tả căn hộ và dẫn khách đi xem → nhân viên môi giới nhà."],
   ['detail',"Why does the man like the apartment?",["It is near a station.","It has a parking space.","It is newly painted.","It is inexpensive."],"“five minutes from the subway station” – “perfect, because I don't have a car”."],
   ['next',"What will the woman give the man?",["Her phone number","A key","A map","An application form"],"“Let me give you my mobile number”."]]}
];
const PART4=[
 {id:'p4-01',lines:[
  ['W',"Attention, passengers waiting for Flight 218 to Singapore.","Mời hành khách chờ chuyến bay 218 đi Singapore chú ý."],
  ['W',"Because of heavy rain, the flight has been delayed. The new departure time is six thirty p.m.","Do mưa lớn, chuyến bay bị hoãn. Giờ khởi hành mới là 6 giờ 30 chiều."],
  ['W',"Please note that the gate has also changed. You will now board at Gate 14, not Gate 9.","Xin lưu ý cổng lên máy bay cũng thay đổi. Quý khách sẽ lên máy bay ở cổng 14, không phải cổng 9."],
  ['W',"While you wait, show your boarding pass at any café in the terminal to receive a free drink.","Trong lúc chờ, hãy đưa thẻ lên máy bay tại bất kỳ quán cà phê nào trong nhà ga để nhận đồ uống miễn phí."]],
  qs:[['main',"Where is the announcement being made?",["At an airport","At a train station","On a ship","At a café"],"“Flight”, “gate”, “board” → sân bay. “café” chỉ là chi tiết phụ."],
   ['detail',"What caused the delay?",["Bad weather","A mechanical problem","A missing passenger","A security check"],"“Because of heavy rain” → thời tiết xấu."],
   ['detail',"What can listeners receive?",["A free drink","A seat upgrade","A refund","A hotel room"],"“to receive a free drink”."]]},
 {id:'p4-02',lines:[
  ['M',"Hello, Ms. Kim. This is Robert from City Dental Clinic.","Chào cô Kim. Tôi là Robert ở phòng khám nha khoa City."],
  ['M',"I'm calling about your appointment with Dr. Evans on Tuesday at ten. Unfortunately, she will be at a conference that day.","Tôi gọi về lịch hẹn của cô với bác sĩ Evans lúc 10 giờ thứ Ba. Rất tiếc, hôm đó bác sĩ đi dự hội nghị."],
  ['M',"We can offer you Wednesday at the same time, or you can see Dr. Shaw on Tuesday.","Chúng tôi có thể xếp cho cô vào thứ Tư cùng giờ, hoặc cô có thể gặp bác sĩ Shaw vào thứ Ba."],
  ['M',"Please call us back by Friday at 555-0142 to let us know which you prefer.","Vui lòng gọi lại cho chúng tôi trước thứ Sáu theo số 555-0142 để cho biết cô chọn cách nào."]],
  qs:[['main',"What is the purpose of the message?",["To reschedule an appointment","To announce a new clinic","To confirm a payment","To offer a job"],"Bác sĩ bận nên cần đổi lịch hẹn → “reschedule”."],
   ['detail',"Why is Dr. Evans unavailable?",["She is attending a conference.","She is on vacation.","She is sick.","She has moved to another city."],"“she will be at a conference that day”."],
   ['next',"What is Ms. Kim asked to do?",["Return a phone call","Fill out a form","Send an e-mail","Arrive early"],"“Please call us back by Friday” → gọi lại."]]},
 {id:'p4-03',lines:[
  ['W',"Good morning, everyone. Before we open the store, I have a quick announcement.","Chào buổi sáng mọi người. Trước khi mở cửa hàng, tôi có một thông báo ngắn."],
  ['W',"Our summer sale starts tomorrow, so we expect many more customers than usual.","Đợt giảm giá mùa hè bắt đầu từ ngày mai, nên chúng ta dự kiến đông khách hơn thường lệ nhiều."],
  ['W',"I need two people to work extra hours this weekend. If you're interested, write your name on the list in the break room.","Tôi cần hai người làm thêm giờ cuối tuần này. Nếu quan tâm, hãy ghi tên vào danh sách trong phòng nghỉ."],
  ['W',"Now, let's put the new price tags on the shoes.","Bây giờ, chúng ta hãy gắn bảng giá mới lên giày."]],
  qs:[['infer',"Who most likely are the listeners?",["Store employees","Customers","Fashion designers","Delivery drivers"],"“Before we open the store”, “work extra hours” → nhân viên cửa hàng."],
   ['detail',"What will happen tomorrow?",["A sale will begin.","A new store will open.","A manager will retire.","A shipment will arrive."],"“Our summer sale starts tomorrow”."],
   ['next',"What will the listeners probably do next?",["Put price tags on shoes","Write their names on receipts","Clean the break room","Open the doors"],"“Now, let's put the new price tags on the shoes.” Chú ý từ “Now, let's…”."]]},
 {id:'p4-04',lines:[
  ['M',"Welcome to the Riverside History Museum. My name is Tom, and I'll be your guide today.","Chào mừng đến Bảo tàng Lịch sử Riverside. Tôi là Tom, hướng dẫn viên của quý vị hôm nay."],
  ['M',"The tour takes about one hour. We'll begin on the second floor with our collection of old maps.","Chuyến tham quan kéo dài khoảng một giờ. Chúng ta bắt đầu ở tầng hai với bộ sưu tập bản đồ cổ."],
  ['M',"You may take photographs, but please do not use a flash because the light can damage the paper.","Quý vị có thể chụp ảnh, nhưng xin đừng dùng đèn flash vì ánh sáng có thể làm hỏng giấy."],
  ['M',"After the tour, don't forget to visit our gift shop. Everything is ten percent off this week.","Sau chuyến tham quan, đừng quên ghé cửa hàng quà tặng. Tuần này mọi thứ giảm giá mười phần trăm."]],
  qs:[['infer',"Who is the speaker?",["A tour guide","A photographer","A shop owner","A history teacher"],"“I'll be your guide today”."],
   ['detail',"What are listeners asked not to do?",["Use a flash","Touch the maps","Take photographs","Bring food"],"Được chụp ảnh nhưng “do not use a flash”. “Take photographs” là bẫy."],
   ['detail',"What does the speaker say about the gift shop?",["It is offering a discount.","It is on the second floor.","It closes in one hour.","It sells old maps."],"“ten percent off this week” → đang giảm giá."]]},
 {id:'p4-05',lines:[
  ['W',"Are you tired of carrying heavy bags home from the supermarket?","Bạn có mệt mỏi vì phải xách túi nặng từ siêu thị về nhà?"],
  ['W',"With Fresh Basket, you can order fruit, vegetables, and meat online, and we'll deliver them to your door in two hours.","Với Fresh Basket, bạn có thể đặt trái cây, rau và thịt trên mạng, và chúng tôi giao tận cửa trong hai giờ."],
  ['W',"Unlike other services, we never charge a delivery fee.","Khác với các dịch vụ khác, chúng tôi không bao giờ thu phí giao hàng."],
  ['W',"Download our app today and enter the code FRESH to save fifteen percent on your first order.","Hãy tải ứng dụng hôm nay và nhập mã FRESH để giảm mười lăm phần trăm cho đơn đầu tiên."]],
  qs:[['main',"What is being advertised?",["A grocery delivery service","A cooking class","A new supermarket","A line of bags"],"Đặt thực phẩm trên mạng, giao tận nhà. “bags” và “supermarket” là bẫy lặp từ."],
   ['detail',"What does the speaker say is special about the business?",["Delivery is free.","It is open all night.","It sells only local products.","It has many locations."],"“we never charge a delivery fee” → giao hàng miễn phí."],
   ['detail',"How can listeners get a discount?",["By entering a code","By visiting a store","By completing a survey","By inviting a friend"],"“enter the code FRESH to save fifteen percent”."]]}
];

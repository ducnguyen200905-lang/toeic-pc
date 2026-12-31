/* =========================================================
   PART 2 — Hỏi – đáp (Question–Response). Tự soạn, không sao chép đề ETS.
   Mỗi câu: q (câu hỏi), vi (dịch), qt (loại câu hỏi), chunk (id cụm liên quan),
   note (mẹo), opts: đúng 3 lựa chọn:
     P2ok(câu EN, nghĩa VI, vì sao NÊN chọn)          — đúng 1 lựa chọn
     P2no(câu EN, nghĩa VI, kiểu bẫy, vì sao KHÔNG chọn) — 2 lựa chọn
   trap: repeat   = lặp lại từ trong câu hỏi
         sound    = từ phát âm gần giống
         type     = trả lời sai loại câu hỏi (Where → thời gian, Yes/No cho câu Wh-...)
         meaning  = cùng từ nhưng khác nghĩa
         related  = liên quan chủ đề nhưng không trả lời câu hỏi
   Kiểm tra: node tools/validate-chunks.js
   ========================================================= */
const P2 = (id,qt,q,vi,opts,chunk,note='') => ({id,qt,q,vi,opts,chunk,note});
const P2ok = (t,vi,why) => ({t,vi,why,ok:true});
const P2no = (t,vi,trap,why) => ({t,vi,trap,why});

const PART2 = [
 P2('p2-01','where',"Where is the staff meeting being held?","Cuộc họp nhân viên được tổ chức ở đâu?",[
   P2ok("In Conference Room B.","Ở phòng họp B.","Câu hỏi Where cần một địa điểm, và “phòng họp B” là địa điểm."),
   P2no("It was held last week.","Nó đã được tổ chức tuần trước.",'repeat',"Lặp từ “held” và nói về thời gian, không trả lời “ở đâu”."),
   P2no("Yes, I'll meet you there.","Vâng, tôi sẽ gặp bạn ở đó.",'type',"Câu hỏi Where không trả lời bằng Yes/No.")],
   'meetings-conference-room',"Where → cần một địa điểm."),
 P2('p2-02','when',"When is the report due?","Báo cáo phải nộp khi nào?",[
   P2ok("By Friday afternoon.","Trước chiều thứ Sáu.","Câu hỏi When cần thời gian, và “trước chiều thứ Sáu” là một mốc thời gian."),
   P2no("Yes, it's a long report.","Vâng, đó là một bản báo cáo dài.",'repeat',"Lặp “report”, và câu hỏi When không trả lời Yes/No."),
   P2no("To the sales manager.","Gửi cho trưởng phòng kinh doanh.",'type',"Trả lời “gửi cho ai”, không phải thời gian.")],
   'office-submit-a-report',"When → cần thời gian (By Friday, next week, at 3 p.m.)."),
 P2('p2-03','who',"Who is in charge of the marketing team?","Ai phụ trách nhóm marketing?",[
   P2no("The charge is ten dollars.","Phí là mười đô la.",'meaning',"“charge” ở đây là phí — cùng từ, khác nghĩa với “in charge of” (phụ trách)."),
   P2ok("Ms. Lee is.","Cô Lee (phụ trách).","Câu hỏi Who cần một người, và câu trả lời nêu đúng tên người phụ trách."),
   P2no("In the marketing office.","Ở văn phòng marketing.",'type',"Who cần một người, không cần nơi chốn.")],
   'office-be-in-charge-of',"Who → cần người hoặc bộ phận."),
 P2('p2-04','request',"Could you make copies of this agenda?","Bạn có thể photo chương trình họp này không?",[
   P2ok("Sure, how many do you need?","Được thôi, bạn cần bao nhiêu bản?","Đồng ý giúp (“Sure”) rồi hỏi thêm chi tiết — đúng cách phản hồi một lời nhờ."),
   P2no("I'd like some coffee, please.","Cho tôi một ít cà phê.",'sound',"“coffee” nghe gần giống “copies”."),
   P2no("It's on the agenda.","Nó có trong chương trình họp.",'repeat',"Lặp “agenda” nhưng không trả lời lời nhờ.")],
   'office-make-copies-of',"Lời nhờ (Could you...?) → đồng ý/từ chối hoặc hỏi lại chi tiết."),
 P2('p2-05','why',"Why was the meeting called off?","Vì sao cuộc họp bị hủy?",[
   P2ok("Because the director was sick.","Vì giám đốc bị ốm.","Câu hỏi Why cần lý do, và “vì giám đốc bị ốm” là lý do hợp lý để hủy họp."),
   P2no("I'll call you back later.","Tôi sẽ gọi lại cho bạn sau.",'meaning',"“call” ở đây là gọi điện, khác “call off” (hủy)."),
   P2no("At two o'clock.","Lúc hai giờ.",'type',"Why cần lý do, không cần thời gian.")],
   'meetings-call-off',"Why → lý do (Because..., To...). Đáp án đôi khi không có “because”."),
 P2('p2-06','how',"How was the presentation?","Bài thuyết trình thế nào?",[
   P2no("Mr. Park gave it.","Anh Park đã trình bày nó.",'related',"Nói ai thuyết trình, không trả lời “thế nào”."),
   P2ok("It was very informative.","Nó rất nhiều thông tin hữu ích.","“How was...?” hỏi nhận xét, và câu này đưa ra một nhận xét về bài thuyết trình."),
   P2no("A present for my sister.","Một món quà cho em gái tôi.",'sound',"“present” (món quà) nghe giống “presentation”.")],
   'meetings-give-a-presentation',"How was...? → hỏi nhận xét, đánh giá."),
 P2('p2-07','yesno',"Have you booked a flight to Hanoi yet?","Bạn đã đặt vé máy bay đi Hà Nội chưa?",[
   P2ok("Yes, I did it this morning.","Rồi, tôi đã đặt sáng nay.","Câu hỏi Yes/No: trả lời “Yes” và nói thêm đã đặt lúc nào — hoàn toàn hợp lý."),
   P2no("I'm reading a book.","Tôi đang đọc một cuốn sách.",'meaning',"“book” danh từ = quyển sách; trong câu hỏi “book” = đặt chỗ."),
   P2no("The flight attendant.","Tiếp viên hàng không.",'repeat',"Lặp “flight” nhưng không trả lời.")],
   'travel-book-a-flight'),
 P2('p2-08','choice',"Would you like to pay in cash or by credit card?","Anh muốn trả tiền mặt hay thẻ tín dụng?",[
   P2no("Yes, I would.","Vâng, tôi muốn.",'type',"Câu hỏi lựa chọn (A or B) không trả lời Yes/No."),
   P2ok("I'll use my card.","Tôi sẽ dùng thẻ.","Câu hỏi lựa chọn “tiền mặt hay thẻ” — câu này chọn một trong hai (thẻ)."),
   P2no("It's in the cash register.","Nó ở trong máy tính tiền.",'repeat',"Lặp “cash” nhưng không chọn cách trả tiền.")],
   'finance-pay-in-cash',"Câu hỏi “A or B?” → chọn một trong hai (hoặc “cả hai / không cái nào”)."),
 P2('p2-09','statement',"The copy machine is out of order again.","Máy photo lại hỏng rồi.",[
   P2ok("I'll call the technician.","Tôi sẽ gọi kỹ thuật viên.","Nghe tin máy hỏng thì đề nghị gọi thợ sửa là phản hồi hợp lý."),
   P2no("I'd like to place an order.","Tôi muốn đặt một đơn hàng.",'meaning',"“order” = đơn hàng; “out of order” = bị hỏng."),
   P2no("Ten copies, please.","Cho tôi mười bản.",'repeat',"Lặp “copy” nhưng không phản hồi câu nói.")],
   'facilities-out-of-order',"Câu trần thuật → đáp án là một phản hồi hợp lý (đề nghị giúp, gợi ý giải pháp)."),
 P2('p2-10','suggest',"Why don't we reschedule the meeting for Thursday?","Sao chúng ta không dời cuộc họp sang thứ Năm nhỉ?",[
   P2no("Because I was busy.","Vì tôi đã bận.",'type',"“Why don't we...?” là lời đề nghị, không phải câu hỏi lý do."),
   P2ok("That works for me.","Lịch đó ổn với tôi.","Đây là lời đồng ý với đề nghị dời họp sang thứ Năm."),
   P2no("The schedule is on the wall.","Lịch được dán trên tường.",'repeat',"Lặp “schedule” (một phần của “reschedule”).")],
   'meetings-reschedule-the-meeting',"“Why don't we/you...?” = đề nghị → trả lời đồng ý/từ chối."),
 P2('p2-11','where',"Where can I pick up my package?","Tôi có thể nhận bưu kiện ở đâu?",[
   P2ok("At the front desk.","Ở quầy lễ tân.","Câu hỏi Where cần địa điểm, và “quầy lễ tân” là nơi nhận bưu kiện."),
   P2no("I packed it yesterday.","Tôi đã đóng gói nó hôm qua.",'sound',"“packed” nghe gần giống “package”."),
   P2no("It's a large box.","Đó là một cái hộp lớn.",'related',"Nói về bưu kiện nhưng không trả lời ở đâu.")],
   'shipping-pick-up-a-package'),
 P2('p2-12','when',"When does the flight depart?","Chuyến bay khởi hành lúc nào?",[
   P2no("From Gate 12.","Từ cổng 12.",'type',"Nói vị trí, không nói thời gian."),
   P2ok("In about an hour.","Khoảng một tiếng nữa.","Câu hỏi When cần thời gian, và “khoảng một tiếng nữa” trả lời đúng."),
   P2no("It's in the departure lounge.","Nó ở trong phòng chờ khởi hành.",'repeat',"Lặp gốc từ “depart” nhưng không trả lời khi nào.")],
   'travel-departure-time'),
 P2('p2-13','who',"Who's going to cater the event?","Ai sẽ lo đồ ăn cho sự kiện?",[
   P2ok("A local restaurant.","Một nhà hàng địa phương.","Who có thể trả lời bằng một đơn vị, và “một nhà hàng” là bên lo đồ ăn."),
   P2no("In the main hall.","Ở hội trường chính.",'type',"Who không trả lời bằng nơi chốn."),
   P2no("It starts later.","Nó bắt đầu muộn hơn.",'sound',"“later” nghe gần giống “cater”.")],
   'dining-cater-an-event',"Who có thể trả lời bằng tên công ty/bộ phận, không chỉ tên người."),
 P2('p2-14','yesno',"Is this jacket on sale?","Áo khoác này có đang giảm giá không?",[
   P2ok("Yes, it's twenty percent off.","Có, đang giảm hai mươi phần trăm.","Trả lời “Yes” và nói rõ mức giảm — đúng trọng tâm câu hỏi."),
   P2no("The sales team is upstairs.","Nhóm kinh doanh ở tầng trên.",'sound',"“sales” nghe giống “sale” nhưng nghĩa là bộ phận kinh doanh."),
   P2no("I'll try it on.","Tôi sẽ mặc thử nó.",'related',"Liên quan tới áo nhưng không trả lời có giảm giá không.")],
   'shopping-be-on-sale'),
 P2('p2-15','how',"How long will the renovation take?","Việc cải tạo sẽ mất bao lâu?",[
   P2ok("About three weeks.","Khoảng ba tuần.","“How long” hỏi khoảng thời gian, và “khoảng ba tuần” trả lời đúng."),
   P2no("The lobby is very long.","Sảnh rất dài.",'meaning',"“long” ở đây chỉ chiều dài; “How long” hỏi thời gian."),
   P2no("Yes, it took a while.","Vâng, nó đã mất một lúc.",'type',"Câu hỏi How không trả lời Yes/No.")],
   'facilities-renovate-the-lobby',"How long → khoảng thời gian. How many/much → số lượng. How far → khoảng cách."),
 P2('p2-16','yesno',"Did you receive my email about the budget?","Bạn đã nhận email của tôi về ngân sách chưa?",[
   P2ok("I haven't checked my inbox yet.","Tôi chưa kiểm tra hộp thư.","Câu trả lời gián tiếp: chưa xem hộp thư nghĩa là chưa biết đã nhận hay chưa — vẫn hợp lý."),
   P2no("Please keep the receipt.","Vui lòng giữ hóa đơn.",'sound',"“receipt” nghe gần giống “receive”."),
   P2no("It's within budget.","Nó nằm trong ngân sách.",'repeat',"Lặp “budget” nhưng không trả lời.")],
   'phone-reply-to-an-email',"Đáp án đúng có thể GIÁN TIẾP: không nói Yes/No nhưng vẫn là câu trả lời hợp lý."),
 P2('p2-17','why',"Why is the parking lot closed?","Vì sao bãi đỗ xe đóng cửa?",[
   P2ok("It's being cleaned today.","Hôm nay nó đang được dọn dẹp.","Câu hỏi Why cần lý do, và “đang được dọn dẹp” giải thích vì sao bãi xe đóng cửa."),
   P2no("It's close to the station.","Nó gần nhà ga.",'meaning',"“close” /kloʊs/ = gần, khác “closed” /kloʊzd/ = đóng cửa."),
   P2no("Yes, I parked there.","Vâng, tôi đã đỗ xe ở đó.",'type',"Why không trả lời Yes/No; lại còn lặp “park”.")],
   'facilities-parking-lot',"Đáp án Why không nhất thiết bắt đầu bằng “Because”."),
 P2('p2-18','request',"Can I take a message?","Tôi ghi lại lời nhắn nhé?",[
   P2ok("Yes, please tell her I called.","Vâng, nhờ bạn nói với cô ấy là tôi đã gọi.","Nhận lời đề nghị ghi lời nhắn và nói luôn nội dung cần nhắn."),
   P2no("She took the bus.","Cô ấy đã đi xe buýt.",'repeat',"Lặp “take/took” nhưng nghĩa khác hẳn."),
   P2no("It's a long massage.","Đó là một buổi mát-xa dài.",'sound',"“massage” nghe gần giống “message”.")],
   'phone-take-a-message'),
 P2('p2-19','who',"Who should I contact about the job opening?","Tôi nên liên hệ ai về vị trí đang tuyển?",[
   P2no("Contact lenses are expensive.","Kính áp tròng đắt lắm.",'meaning',"Lặp “contact” nhưng với nghĩa khác (kính áp tròng)."),
   P2ok("The personnel department.","Phòng nhân sự.","Who có thể trả lời bằng một bộ phận, và phòng nhân sự là nơi lo tuyển dụng."),
   P2no("It opens at nine.","Nó mở cửa lúc chín giờ.",'sound',"“opens” gần giống “opening” nhưng nói về giờ mở cửa.")],
   'hr-job-opening'),
 P2('p2-20','yesno',"Would you like to sign up for the workshop?","Bạn có muốn đăng ký hội thảo không?",[
   P2ok("I'd love to.","Tôi rất muốn.","Đây là lời nhận lời mời một cách tự nhiên."),
   P2no("The sign is on the door.","Tấm biển ở trên cửa.",'meaning',"“sign” = biển báo; “sign up” = đăng ký."),
   P2no("It's a workshop for managers.","Đó là hội thảo dành cho quản lý.",'repeat',"Lặp “workshop” nhưng không nhận lời hay từ chối.")],
   'events-sign-up-for',"Would you like...? = lời mời → I'd love to / Sure / Sorry, I can't."),
 P2('p2-21','where',"Where should I put these boxes?","Tôi nên đặt mấy cái thùng này ở đâu?",[
   P2ok("Next to the shelves.","Cạnh mấy cái kệ.","Câu hỏi Where cần vị trí, và “cạnh mấy cái kệ” chỉ rõ chỗ đặt thùng."),
   P2no("I'll put off the meeting.","Tôi sẽ hoãn cuộc họp.",'meaning',"“put off” = hoãn, khác “put” = đặt."),
   P2no("About twenty boxes.","Khoảng hai mươi thùng.",'repeat',"Lặp “boxes” và trả lời số lượng.")],
   'shipping-in-the-warehouse'),
 P2('p2-22','when',"When will the new product be launched?","Khi nào sản phẩm mới được ra mắt?",[
   P2no("We had lunch at noon.","Chúng tôi đã ăn trưa lúc mười hai giờ.",'sound',"“lunch” nghe gần giống “launch”."),
   P2ok("Sometime next spring.","Khoảng mùa xuân năm sau.","Câu hỏi When cần thời gian, và “mùa xuân năm sau” trả lời đúng."),
   P2no("It's a great product.","Đó là một sản phẩm tuyệt vời.",'repeat',"Lặp “product” nhưng không trả lời khi nào.")],
   'marketing-launch-a-product'),
 P2('p2-23','how',"How many people signed up for the conference?","Có bao nhiêu người đăng ký hội nghị?",[
   P2ok("Over two hundred.","Hơn hai trăm người.","“How many” hỏi số lượng, và “hơn hai trăm” là một con số."),
   P2no("In Seoul.","Ở Seoul.",'type',"How many cần số lượng, không cần nơi chốn."),
   P2no("Please sign here.","Vui lòng ký vào đây.",'meaning',"“sign” = ký tên, khác “sign up” = đăng ký.")],
   'events-attend-a-conference'),
 P2('p2-24','tag',"You've worked here for a long time, haven't you?","Bạn làm ở đây lâu rồi phải không?",[
   P2ok("Almost ten years.","Gần mười năm rồi.","Không cần nói Yes — trả lời thẳng là đã làm gần mười năm, xác nhận “lâu rồi”."),
   P2no("I'll work overtime tonight.","Tối nay tôi sẽ làm thêm giờ.",'repeat',"Lặp “work” nhưng không trả lời."),
   P2no("It's a long way.","Đường xa lắm.",'meaning',"“long” ở đây chỉ khoảng cách.")],
   'hr-years-of-experience',"Câu hỏi đuôi (..., haven't you?) giống câu Yes/No — đáp án có thể bỏ Yes và trả lời thẳng."),
 P2('p2-25','choice',"Should we take a taxi or the train to the airport?","Chúng ta nên đi taxi hay tàu ra sân bay?",[
   P2no("Yes, we should.","Vâng, chúng ta nên vậy.",'type',"Câu hỏi lựa chọn không trả lời Yes/No."),
   P2ok("The train is faster.","Tàu nhanh hơn.","Câu hỏi “taxi hay tàu” — câu này chọn tàu và nêu lý do."),
   P2no("Taxes are high this year.","Năm nay thuế cao.",'sound',"“taxes” nghe gần giống “taxi”.")],
   'travel-take-a-taxi'),
 P2('p2-26','what',"What time does the dental clinic open?","Phòng khám nha khoa mở cửa lúc mấy giờ?",[
   P2ok("At eight in the morning.","Lúc tám giờ sáng.","“What time” hỏi giờ, và “tám giờ sáng” là giờ cụ thể."),
   P2no("It's an open office.","Đó là văn phòng mở (không vách ngăn).",'repeat',"Lặp “open” với nghĩa khác (văn phòng không vách ngăn)."),
   P2no("I have a checkup there.","Tôi có lịch khám ở đó.",'related',"Liên quan phòng khám nhưng không trả lời mấy giờ.")],
   'health-dental-clinic',"What time → giờ cụ thể."),
 P2('p2-27','who',"Who will take over the project?","Ai sẽ tiếp quản dự án?",[
   P2ok("Ms. Diaz, I think.","Tôi nghĩ là cô Diaz.","Câu hỏi Who cần người, và câu này nêu tên người tiếp quản."),
   P2no("It's over there.","Nó ở đằng kia.",'repeat',"Lặp “over” nhưng chỉ vị trí."),
   P2no("Next month.","Tháng tới.",'type',"Who cần người, không cần thời gian.")],
   'office-take-over'),
 P2('p2-28','suggest',"Why don't you leave a tip?","Sao bạn không để lại tiền boa?",[
   P2ok("Good idea.","Ý hay đấy.","“Why don't you...?” là lời đề nghị, và “Ý hay đấy” là lời đồng ý."),
   P2no("I'll leave at five.","Tôi sẽ rời đi lúc năm giờ.",'meaning',"“leave” = rời đi, khác “leave a tip” = để lại tiền boa."),
   P2no("Because the trip was long.","Vì chuyến đi dài.",'sound',"“trip” nghe gần giống “tip”; và “Why don't you” là lời đề nghị chứ không hỏi lý do.")],
   'dining-leave-a-tip'),
 P2('p2-29','where',"Where is the training session?","Buổi đào tạo ở đâu?",[
   P2ok("On the third floor.","Ở tầng ba.","Câu hỏi Where cần địa điểm, và “tầng ba” là vị trí."),
   P2no("The train leaves at six.","Tàu chạy lúc sáu giờ.",'sound',"“train” nghe gần giống “training”."),
   P2no("It lasts two hours.","Nó kéo dài hai tiếng.",'type',"Nói thời lượng, không nói ở đâu.")],
   'hr-training-session'),
 P2('p2-30','yesno',"Has the shipment arrived?","Lô hàng đã đến chưa?",[
   P2ok("Not yet. It's been delayed.","Chưa. Nó bị chậm rồi.","Trả lời “chưa” và nói thêm lý do — đúng trọng tâm câu hỏi."),
   P2no("The ship is in the harbor.","Con tàu đang ở cảng.",'sound',"“ship” (con tàu) nghe gần giống “shipment”."),
   P2no("By express mail.","Bằng thư chuyển phát nhanh.",'related',"Nói cách gửi, không trả lời đã đến chưa.")],
   'shipping-arrive-on-time'),
 P2('p2-31','suggest',"How about going over the sales figures after lunch?","Sau bữa trưa mình xem lại số liệu bán hàng nhé?",[
   P2ok("Sure, let's do that.","Được, cứ làm vậy đi.","“How about...?” là lời đề nghị, và câu này đồng ý."),
   P2no("That figure is wrong.","Con số đó sai rồi.",'repeat',"Lặp “figure” nhưng không trả lời đề nghị."),
   P2no("Sales went over budget.","Doanh số vượt ngân sách.",'repeat',"Lặp “sales” và “over” nhưng không trả lời.")],
   'meetings-go-over',"How about + V-ing? = lời đề nghị."),
 P2('p2-32','request',"Could you turn off the lights when you leave?","Bạn tắt đèn khi về được không?",[
   P2ok("Of course.","Tất nhiên rồi.","Lời nhờ (Could you...?) → đồng ý giúp là phản hồi đúng."),
   P2no("It's my turn.","Đến lượt tôi.",'meaning',"“turn” = lượt, khác “turn off” = tắt."),
   P2no("The lights are bright.","Đèn sáng quá.",'repeat',"Lặp “lights” nhưng không trả lời lời nhờ.")],
   'facilities-turn-off-the-lights'),
 P2('p2-33','which',"Which hotel are you staying at?","Bạn ở khách sạn nào?",[
   P2ok("The one near the station.","Cái gần nhà ga.","Câu hỏi Which cần chỉ ra một cái cụ thể, và “cái gần nhà ga” chỉ rõ khách sạn nào."),
   P2no("For three nights.","Trong ba đêm.",'type',"Hỏi khách sạn nào, không hỏi bao lâu."),
   P2no("I'll check in at two.","Tôi sẽ nhận phòng lúc hai giờ.",'related',"Liên quan khách sạn nhưng không trả lời “khách sạn nào”.")],
   'travel-check-in-at-the-hotel',"Which → chọn một cái cụ thể; đáp án hay dùng “The one...”."),
 P2('p2-34','when',"When is Mr. Hall retiring?","Khi nào ông Hall nghỉ hưu?",[
   P2ok("At the end of June.","Vào cuối tháng Sáu.","Câu hỏi When cần thời gian, và “cuối tháng Sáu” trả lời đúng."),
   P2no("He's really tired.","Ông ấy thật sự mệt.",'sound',"“tired” nghe gần giống “retiring”."),
   P2no("From the company.","Khỏi công ty.",'type',"Không trả lời khi nào.")],
   'hr-retire-from'),
 P2('p2-35','yesno',"Isn't the café fully booked tonight?","Tối nay quán cà phê không phải đã kín chỗ rồi sao?",[
   P2ok("Yes, but I made a reservation.","Đúng vậy, nhưng tôi đã đặt chỗ rồi.","Xác nhận quán kín chỗ và cho biết mình đã đặt trước — câu trả lời hợp lý."),
   P2no("I read the whole book.","Tôi đã đọc hết cả cuốn sách.",'meaning',"“book” ở đây là quyển sách."),
   P2no("It's a full-time job.","Đó là công việc toàn thời gian.",'sound',"“full-time” nghe gần giống “fully”.")],
   'dining-be-fully-booked',"Câu hỏi phủ định (Isn't...?) trả lời như câu hỏi thường."),
 P2('p2-36','statement',"I can't find my boarding pass.","Tôi không tìm thấy thẻ lên máy bay.",[
   P2ok("Check your jacket pocket.","Bạn xem túi áo khoác đi.","Người kia không tìm thấy đồ, và đây là gợi ý chỗ để tìm."),
   P2no("The board meeting is at ten.","Cuộc họp hội đồng quản trị lúc mười giờ.",'meaning',"“board” ở đây là hội đồng quản trị."),
   P2no("Please pass the salt.","Làm ơn đưa giúp lọ muối.",'meaning',"“pass” ở đây là chuyền, đưa.")],
   'travel-boarding-pass'),
 P2('p2-37','what',"What did customers say about the new design?","Khách hàng nói gì về thiết kế mới?",[
   P2ok("Most of them liked it.","Phần lớn họ thích nó.","Câu hỏi What hỏi nội dung khách hàng nói, và câu này cho biết họ nhận xét gì."),
   P2no("It was designed in May.","Nó được thiết kế vào tháng Năm.",'repeat',"Lặp “design” và nói thời gian."),
   P2no("About fifty customers.","Khoảng năm mươi khách hàng.",'repeat',"Lặp “customers” và trả lời số lượng.")],
   'marketing-customer-feedback'),
 P2('p2-38','where',"Do you know where the fitness center is?","Bạn có biết phòng tập ở đâu không?",[
   P2ok("It's on the second floor.","Nó ở tầng hai.","Câu hỏi gián tiếp này thực chất hỏi Where, và câu trả lời chỉ ra vị trí."),
   P2no("Yes, I know him.","Có, tôi biết anh ấy.",'type',"Có “Yes” nhưng không nói vị trí — câu hỏi gián tiếp này vẫn cần địa điểm."),
   P2no("These shoes fit well.","Đôi giày này vừa lắm.",'sound',"“fit” nghe gần giống “fitness”.")],
   'health-fitness-center',"“Do you know where...?” thực chất là câu hỏi Where."),
 P2('p2-39','who',"Who's giving the keynote speech?","Ai sẽ phát biểu chính?",[
   P2ok("A famous economist.","Một nhà kinh tế học nổi tiếng.","Câu hỏi Who cần người, và câu trả lời mô tả người phát biểu."),
   P2no("I'll keep the notes.","Tôi sẽ giữ các ghi chú.",'sound',"“keep the notes” nghe gần giống “keynote”."),
   P2no("In the main hall.","Ở hội trường chính.",'type',"Who cần người, không cần nơi chốn.")],
   'events-keynote-speaker'),
 P2('p2-40','why',"Why did the prices rise?","Vì sao giá tăng?",[
   P2ok("The cost of materials increased.","Chi phí nguyên vật liệu đã tăng.","Câu hỏi Why cần lý do, và chi phí nguyên liệu tăng giải thích vì sao giá tăng (không cần chữ “because”)."),
   P2no("The sun rises at six.","Mặt trời mọc lúc sáu giờ.",'meaning',"“rise” ở đây là mặt trời mọc."),
   P2no("By about ten percent.","Khoảng mười phần trăm.",'type',"Why cần lý do, không cần mức độ.")],
   'finance-prices-rise')
];

const TRAPS = {
  repeat:{vi:'Lặp từ',tip:'Đáp án lặp lại đúng từ trong câu hỏi thường là bẫy. Đáp án đúng hay diễn đạt lại ý bằng từ khác.'},
  sound:{vi:'Âm gần giống',tip:'Cảnh giác từ nghe giống nhưng khác nghĩa (copies/coffee, launch/lunch). Luyện nghe – chép để tai phân biệt rõ hơn.'},
  type:{vi:'Sai loại câu hỏi',tip:'Nghe thật kỹ TỪ ĐẦU TIÊN của câu hỏi (Who/Where/When/Why/How). Câu Wh- không trả lời bằng Yes/No.'},
  meaning:{vi:'Cùng từ, khác nghĩa',tip:'Một từ có thể có nhiều nghĩa (book = sách / đặt chỗ). Đừng chọn chỉ vì nghe thấy từ quen.'},
  related:{vi:'Liên quan nhưng lạc đề',tip:'Đáp án cùng chủ đề nhưng không trả lời đúng điều được hỏi. Tự hỏi: “Câu này có trả lời câu hỏi không?”'}
};

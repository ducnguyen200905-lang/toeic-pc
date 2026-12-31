/* =========================================================
   800 TỪ CƠ BẢN theo chủ đề. Phiên âm, nghĩa và cụm ví dụ tự soạn.
   Mỗi dòng: từ | phiên âm (Anh–Mỹ) | nghĩa | cụm ví dụ | nghĩa cụm | (tùy chọn) dạng từ dùng trong cụm
   Từ có dấu / là các cách viết hoặc cách nói khác; ở phần động từ là 3 dạng V1/V2/V3.
   Dòng # mở chủ đề mới: # mã | tên | từ loại | số thứ tự của từ đầu tiên
   ========================================================= */
const WORDS_RAW=String.raw`
#wtime|Thời gian|n|1
morning|ˈmɔːrnɪŋ|buổi sáng|early in the morning|sáng sớm
noon|nuːn|buổi trưa, 12 giờ trưa|have lunch at noon|ăn trưa lúc 12 giờ
afternoon|ˌæftərˈnuːn|buổi chiều|a meeting this afternoon|cuộc họp chiều nay
evening|ˈiːvnɪŋ|buổi tối|have dinner in the evening|ăn tối vào buổi tối
night|naɪt|ban đêm|work at night|làm việc ban đêm
midnight|ˈmɪdnaɪt|nửa đêm|stay up until midnight|thức đến nửa đêm
overnight|ˌoʊvərˈnaɪt|qua đêm|stay overnight at a hotel|ở lại khách sạn qua đêm
second|ˈsekənd|giây|wait a second|đợi một giây
minute|ˈmɪnɪt|phút|in five minutes|trong năm phút nữa|minutes
hour|ˈaʊər|giờ, tiếng|an hour ago|một tiếng trước
day|deɪ|ngày|have a nice day|chúc một ngày tốt lành
week|wiːk|tuần|next week|tuần tới
month|mʌnθ|tháng|at the end of the month|vào cuối tháng
year|jɪr|năm|last year|năm ngoái
January|ˈdʒænjueri|tháng Một|start in January|bắt đầu vào tháng Một
February|ˈfebrueri|tháng Hai|a cold day in February|một ngày lạnh tháng Hai
March|mɑːrtʃ|tháng Ba|a trip in March|chuyến đi vào tháng Ba
April|ˈeɪprəl|tháng Tư|spring rain in April|mưa xuân tháng Tư
May|meɪ|tháng Năm|a holiday in May|kỳ nghỉ vào tháng Năm
June|dʒuːn|tháng Sáu|finish school in June|học xong vào tháng Sáu
July|dʒuˈlaɪ|tháng Bảy|a summer sale in July|đợt giảm giá hè tháng Bảy
August|ˈɔːɡəst|tháng Tám|a hot week in August|một tuần nóng tháng Tám
September|sepˈtembər|tháng Chín|go back to school in September|trở lại trường vào tháng Chín
October|ɑːkˈtoʊbər|tháng Mười|a conference in October|hội nghị vào tháng Mười
November|noʊˈvembər|tháng Mười Một|the end of November|cuối tháng Mười Một
December|dɪˈsembər|tháng Mười Hai|a party in December|bữa tiệc vào tháng Mười Hai
Monday|ˈmʌndeɪ|thứ Hai|a meeting on Monday|cuộc họp vào thứ Hai
Tuesday|ˈtuːzdeɪ|thứ Ba|every Tuesday morning|mỗi sáng thứ Ba
Wednesday|ˈwenzdeɪ|thứ Tư|by next Wednesday|trước thứ Tư tới
Thursday|ˈθɜːrzdeɪ|thứ Năm|arrive on Thursday|đến vào thứ Năm
Friday|ˈfraɪdeɪ|thứ Sáu|leave early on Friday|về sớm vào thứ Sáu
Saturday|ˈsætərdeɪ|thứ Bảy|open on Saturday|mở cửa vào thứ Bảy
Sunday|ˈsʌndeɪ|Chủ nhật|closed on Sunday|đóng cửa vào Chủ nhật
weekend|ˈwiːkend|cuối tuần|relax at the weekend|thư giãn vào cuối tuần
season|ˈsiːzn|mùa|the rainy season|mùa mưa
spring|sprɪŋ|mùa xuân|flowers in spring|hoa vào mùa xuân
summer|ˈsʌmər|mùa hè|a summer vacation|kỳ nghỉ hè
autumn|ˈɔːtəm|mùa thu|cool autumn weather|thời tiết mùa thu mát mẻ
winter|ˈwɪntər|mùa đông|a warm winter coat|áo khoác ấm mùa đông
past|pæst|quá khứ|in the past|trong quá khứ
present|ˈpreznt|hiện tại|at the present time|ở thời điểm hiện tại
future|ˈfjuːtʃər|tương lai|plan for the future|lên kế hoạch cho tương lai
period|ˈpɪriəd|giai đoạn, khoảng thời gian|a trial period|thời gian dùng thử
moment|ˈmoʊmənt|khoảnh khắc, chốc lát|just a moment, please|xin đợi một lát
#wevent|Sự kiện|n|45
event|ɪˈvent|sự kiện|attend an event|tham dự một sự kiện
wedding|ˈwedɪŋ|đám cưới|a wedding invitation|thiệp mời đám cưới
festival|ˈfestɪvl|lễ hội|a music festival|lễ hội âm nhạc
graduation|ˌɡrædʒuˈeɪʃn|lễ tốt nghiệp|a graduation ceremony|lễ tốt nghiệp
charity|ˈtʃærəti|từ thiện, tổ chức từ thiện|give money to charity|quyên tiền từ thiện
party|ˈpɑːrti|bữa tiệc|a birthday party|tiệc sinh nhật
picnic|ˈpɪknɪk|buổi dã ngoại|have a picnic in the park|đi dã ngoại trong công viên
holiday|ˈhɑːlədeɪ|ngày lễ, kỳ nghỉ|a public holiday|ngày nghỉ lễ
tour|tʊr|chuyến tham quan|a guided tour|chuyến tham quan có hướng dẫn
trip|trɪp|chuyến đi|a business trip|chuyến công tác
journey|ˈdʒɜːrni|hành trình|a long journey|một hành trình dài
situation|ˌsɪtʃuˈeɪʃn|tình huống, hoàn cảnh|a difficult situation|tình huống khó khăn
condition|kənˈdɪʃn|tình trạng, điều kiện|in good condition|trong tình trạng tốt
occasion|əˈkeɪʒn|dịp|a special occasion|một dịp đặc biệt
chance|tʃæns|cơ hội|a chance to win|cơ hội chiến thắng
meeting|ˈmiːtɪŋ|cuộc họp|hold a meeting|tổ chức cuộc họp
session|ˈseʃn|buổi, phiên|a question and answer session|phần hỏi đáp
training|ˈtreɪnɪŋ|sự đào tạo|staff training|đào tạo nhân viên
seminar|ˈsemɪnɑːr|hội thảo|sign up for a seminar|đăng ký hội thảo
conference|ˈkɑːnfərəns|hội nghị|an annual conference|hội nghị thường niên
#wpeople|Con người và nghề nghiệp|n|65
teacher|ˈtiːtʃər|giáo viên|an English teacher|giáo viên tiếng Anh
engineer|ˌendʒɪˈnɪr|kỹ sư|a software engineer|kỹ sư phần mềm
lawyer|ˈlɔːjər|luật sư|talk to a lawyer|nói chuyện với luật sư
cleaner|ˈkliːnər|người dọn dẹp|an office cleaner|người dọn văn phòng
pilot|ˈpaɪlət|phi công|an airline pilot|phi công hàng không
carrier|ˈkæriər|hãng vận chuyển, người đưa thư|a mail carrier|người đưa thư
delivery man|dɪˈlɪvəri mæn|người giao hàng|wait for the delivery man|đợi người giao hàng
architect|ˈɑːrkɪtekt|kiến trúc sư|hire an architect|thuê kiến trúc sư
doctor|ˈdɑːktər|bác sĩ|see a doctor|đi khám bác sĩ
dentist|ˈdentɪst|nha sĩ|a dentist appointment|lịch hẹn nha sĩ
nurse|nɜːrs|y tá|a hospital nurse|y tá bệnh viện
singer|ˈsɪŋər|ca sĩ|a famous singer|ca sĩ nổi tiếng
dancer|ˈdænsər|vũ công|a professional dancer|vũ công chuyên nghiệp
bookkeeper|ˈbʊkkiːpər|nhân viên giữ sổ sách|a part-time bookkeeper|người giữ sổ sách bán thời gian
salesperson|ˈseɪlzpɜːrsn|nhân viên bán hàng|ask a salesperson for help|nhờ nhân viên bán hàng giúp
staff|stæf|toàn bộ nhân viên|a staff meeting|cuộc họp nhân viên
clerk|klɜːrk|nhân viên văn phòng, nhân viên quầy|a hotel clerk|nhân viên lễ tân khách sạn
employee|ɪmˈplɔɪiː|người làm công, nhân viên|a new employee|nhân viên mới
employer|ɪmˈplɔɪər|người thuê, chủ lao động|a letter from my employer|thư từ chủ lao động của tôi
head|hed|người đứng đầu, trưởng|the head of the department|trưởng phòng
secretary|ˈsekrəteri|thư ký|leave a message with the secretary|để lại lời nhắn cho thư ký
boss|bɔːs|sếp|ask my boss|hỏi sếp của tôi
manager|ˈmænɪdʒər|quản lý|speak to the manager|nói chuyện với quản lý
director|dəˈrektər|giám đốc|the sales director|giám đốc kinh doanh
president|ˈprezɪdənt|chủ tịch, tổng thống|the company president|chủ tịch công ty
chairperson|ˈtʃerpɜːrsn|người chủ trì, chủ tọa|the chairperson of the committee|chủ tọa ủy ban
passenger/passengers|ˈpæsɪndʒər|hành khách|all passengers must board now|mọi hành khách phải lên tàu ngay|passengers
traveler/traveller|ˈtrævələr|du khách, người đi lại|a business traveler|người đi công tác
child|tʃaɪld|đứa trẻ (số ít)|a three-year-old child|đứa trẻ ba tuổi
children|ˈtʃɪldrən|trẻ em (số nhiều)|free for children|miễn phí cho trẻ em
son|sʌn|con trai|my oldest son|con trai cả của tôi
daughter|ˈdɔːtər|con gái|my daughter's school|trường của con gái tôi
father|ˈfɑːðər|bố|my father's car|xe của bố tôi
mother|ˈmʌðər|mẹ|call my mother|gọi cho mẹ tôi
sister|ˈsɪstər|chị gái, em gái|my younger sister|em gái tôi
brother|ˈbrʌðər|anh trai, em trai|my older brother|anh trai tôi
beginner|bɪˈɡɪnər|người mới bắt đầu|a class for beginners|lớp cho người mới|beginners
learner|ˈlɜːrnər|người học|a fast learner|người học nhanh
master|ˈmæstər|bậc thầy, chủ|a master of cooking|bậc thầy nấu ăn
member|ˈmembər|thành viên|a team member|thành viên nhóm
everyone/everybody|ˈevriwʌn|mọi người|thank you, everyone|cảm ơn mọi người
someone/somebody|ˈsʌmwʌn|ai đó|someone is at the door|có ai đó ở cửa
no one/nobody|ˈnoʊ wʌn|không ai|no one is in the room|không có ai trong phòng
anyone/anybody|ˈeniwʌn|bất kỳ ai|does anyone have a pen|có ai có bút không
#wplace|Địa điểm|n|109
hotel|hoʊˈtel|khách sạn|book a hotel room|đặt phòng khách sạn
theater/theatre|ˈθiːətər|nhà hát, rạp|a movie theater|rạp chiếu phim
library|ˈlaɪbreri|thư viện|borrow books from the library|mượn sách ở thư viện
school|skuːl|trường học|go to school by bus|đi học bằng xe buýt
hospital|ˈhɑːspɪtl|bệnh viện|work at a hospital|làm việc ở bệnh viện
restaurant|ˈrestrɑːnt|nhà hàng|an Italian restaurant|nhà hàng Ý
bank|bæŋk|ngân hàng|open a bank account|mở tài khoản ngân hàng
shop|ʃɑːp|cửa hàng nhỏ, tiệm|a gift shop|cửa hàng quà tặng
store|stɔːr|cửa hàng|a clothing store|cửa hàng quần áo
club|klʌb|câu lạc bộ|join a book club|tham gia câu lạc bộ sách
factory|ˈfæktri|nhà máy|a car factory|nhà máy ô tô
church|tʃɜːrtʃ|nhà thờ|go to church on Sunday|đi nhà thờ vào Chủ nhật
building|ˈbɪldɪŋ|tòa nhà|an office building|tòa nhà văn phòng
tower|ˈtaʊər|tòa tháp|a clock tower|tháp đồng hồ
station|ˈsteɪʃn|nhà ga, trạm|a train station|ga tàu
airport|ˈerpɔːrt|sân bay|take a taxi to the airport|đi taxi ra sân bay
college|ˈkɑːlɪdʒ|trường cao đẳng, đại học|a college student|sinh viên
university|ˌjuːnɪˈvɜːrsəti|trường đại học|study at a university|học ở một trường đại học
garage|ɡəˈrɑːʒ|nhà để xe, tiệm sửa xe|a parking garage|nhà đỗ xe
warehouse|ˈwerhaʊs|nhà kho|store goods in a warehouse|trữ hàng trong kho
court|kɔːrt|tòa án, sân thể thao|a tennis court|sân quần vợt
laboratory|ˈlæbrətɔːri|phòng thí nghiệm|a science laboratory|phòng thí nghiệm khoa học
supermarket|ˈsuːpərmɑːrkɪt|siêu thị|shop at the supermarket|mua sắm ở siêu thị
structure|ˈstrʌktʃər|cấu trúc, công trình|a steel structure|công trình bằng thép
room|ruːm|phòng|a meeting room|phòng họp
bathroom|ˈbæθruːm|phòng tắm, nhà vệ sinh|clean the bathroom|dọn phòng tắm
living room|ˈlɪvɪŋ ruːm|phòng khách|a sofa in the living room|ghế sofa trong phòng khách
bedroom|ˈbedruːm|phòng ngủ|a two-bedroom apartment|căn hộ hai phòng ngủ
kitchen|ˈkɪtʃɪn|nhà bếp|cook in the kitchen|nấu ăn trong bếp
classroom|ˈklæsruːm|lớp học, phòng học|an empty classroom|phòng học trống
mailroom|ˈmeɪlruːm|phòng thư|pick up a package in the mailroom|lấy gói hàng ở phòng thư
office|ˈɔːfɪs|văn phòng|the main office|văn phòng chính
flat|flæt|căn hộ (Anh–Anh)|rent a flat in London|thuê căn hộ ở London
apartment|əˈpɑːrtmənt|căn hộ|an apartment for rent|căn hộ cho thuê
#wfood|Đồ ăn và thức uống|n|143
pizza|ˈpiːtsə|bánh pizza|order a pizza|gọi một cái pizza
sandwich|ˈsænwɪtʃ|bánh mì kẹp|a cheese sandwich|bánh mì kẹp phô mai
pancake|ˈpænkeɪk|bánh kếp|pancakes for breakfast|bánh kếp cho bữa sáng|pancakes
hamburger|ˈhæmbɜːrɡər|bánh hamburger|a hamburger and fries|hamburger và khoai chiên
sushi|ˈsuːʃi|món sushi|a sushi restaurant|nhà hàng sushi
salad|ˈsæləd|món salad, rau trộn|a fresh green salad|salad rau xanh tươi
soup|suːp|súp, canh|a bowl of soup|một bát súp
sausage|ˈsɔːsɪdʒ|xúc xích|grilled sausage|xúc xích nướng
hot dog|ˈhɑːt dɔːɡ|bánh mì kẹp xúc xích|buy a hot dog at the park|mua hot dog ở công viên
meat|miːt|thịt|cut the meat|cắt thịt
beef|biːf|thịt bò|beef noodle soup|phở bò, bún bò
pork|pɔːrk|thịt heo|roast pork|thịt heo quay
fish|fɪʃ|cá|fresh fish from the market|cá tươi từ chợ
shrimp|ʃrɪmp|tôm|fried shrimp|tôm chiên
prawn|prɔːn|tôm (loại lớn)|a prawn salad|salad tôm
shellfish|ˈʃelfɪʃ|động vật có vỏ (tôm, cua, sò)|allergic to shellfish|dị ứng hải sản có vỏ
chicken|ˈtʃɪkɪn|thịt gà, con gà|grilled chicken|gà nướng
fruit|fruːt|trái cây|a basket of fruit|giỏ trái cây
vegetable/vegetables|ˈvedʒtəbl|rau củ|fresh vegetables|rau củ tươi|vegetables
herb/herbs|ɜːrb|rau thơm, thảo mộc|dried herbs|thảo mộc khô|herbs
breakfast|ˈbrekfəst|bữa sáng|have breakfast at seven|ăn sáng lúc bảy giờ
lunch|lʌntʃ|bữa trưa|take a lunch break|nghỉ trưa
dinner|ˈdɪnər|bữa tối|go out for dinner|đi ăn tối bên ngoài
food|fuːd|thức ăn|healthy food|đồ ăn tốt cho sức khỏe
meal|miːl|bữa ăn|a free meal|bữa ăn miễn phí
dish|dɪʃ|món ăn, cái đĩa|a popular dish|món ăn được ưa chuộng
diet|ˈdaɪət|chế độ ăn|a balanced diet|chế độ ăn cân bằng
water|ˈwɔːtər|nước|a glass of water|một ly nước
tea|tiː|trà|a cup of tea|một tách trà
milk|mɪlk|sữa|a carton of milk|một hộp sữa
milk tea|ˌmɪlk ˈtiː|trà sữa|order a milk tea|gọi một ly trà sữa
coffee|ˈkɔːfi|cà phê|a cup of coffee|một tách cà phê
liquid|ˈlɪkwɪd|chất lỏng|pour the liquid slowly|rót chất lỏng từ từ
sugar|ˈʃʊɡər|đường|coffee without sugar|cà phê không đường
salt|sɔːlt|muối|add some salt|thêm chút muối
lemon|ˈlemən|chanh vàng|a slice of lemon|một lát chanh
chili/chilli|ˈtʃɪli|ớt|chili sauce|tương ớt
pepper|ˈpepər|tiêu, ớt chuông|salt and pepper|muối và tiêu
garlic|ˈɡɑːrlɪk|tỏi|garlic bread|bánh mì bơ tỏi
onion|ˈʌnjən|hành tây|chop an onion|băm hành tây
ginger|ˈdʒɪndʒər|gừng|hot ginger tea|trà gừng nóng
mustard|ˈmʌstərd|mù tạt|a hot dog with mustard|hot dog với mù tạt
#wbody|Cơ thể|n|185
head|hed|cái đầu|nod your head|gật đầu
hair|her|tóc|brush your hair|chải tóc
face|feɪs|khuôn mặt|wash your face|rửa mặt
eye|aɪ|mắt|close your eyes|nhắm mắt lại|eyes
ear|ɪr|tai|cover your ears|bịt tai lại|ears
nose|noʊz|mũi|a runny nose|sổ mũi
mouth|maʊθ|miệng|open your mouth|há miệng ra
teeth|tiːθ|răng (số nhiều)|brush your teeth|đánh răng
tongue|tʌŋ|lưỡi|burn your tongue|bị bỏng lưỡi
lip|lɪp|môi|dry lips|môi khô|lips
neck|nek|cổ|a scarf around her neck|khăn quàng quanh cổ
throat|θroʊt|họng|a sore throat|đau họng
shoulder|ˈʃoʊldər|vai|a shoulder bag|túi đeo vai
arm|ɑːrm|cánh tay|fold your arms|khoanh tay|arms
hand|hænd|bàn tay|shake hands|bắt tay|hands
finger|ˈfɪŋɡər|ngón tay|cut my finger|bị đứt ngón tay
chest|tʃest|ngực|chest pain|đau ngực
back|bæk|lưng|lie on your back|nằm ngửa
lung|lʌŋ|phổi|healthy lungs|phổi khỏe mạnh|lungs
heart|hɑːrt|trái tim|a heart attack|cơn đau tim
stomach|ˈstʌmək|dạ dày, bụng|an empty stomach|bụng đói
belly|ˈbeli|bụng|a full belly|bụng no
body|ˈbɑːdi|cơ thể|the human body|cơ thể người
leg|leɡ|chân|cross your legs|bắt chéo chân|legs
ankle|ˈæŋkl|mắt cá chân|twist your ankle|bị trẹo mắt cá
foot/feet|fʊt|bàn chân (số nhiều: feet)|go on foot|đi bộ
#wclothes|Quần áo và phụ kiện|n|211
shirt|ʃɜːrt|áo sơ mi|iron a shirt|ủi áo sơ mi
T-shirt|ˈtiː ʃɜːrt|áo thun|a cotton T-shirt|áo thun cotton
jeans/jean|dʒiːnz|quần jean|a pair of jeans|một chiếc quần jean
pants|pænts|quần dài (Anh–Mỹ)|black pants|quần dài đen
trousers|ˈtraʊzərz|quần dài (Anh–Anh)|a pair of trousers|một chiếc quần dài
skirt|skɜːrt|chân váy|a long skirt|chân váy dài
dress|dres|váy liền, đầm|a wedding dress|váy cưới
jacket|ˈdʒækɪt|áo khoác ngắn|put on a jacket|mặc áo khoác vào
coat|koʊt|áo khoác dài|hang up your coat|treo áo khoác lên
clothes|kloʊðz|quần áo|wash the clothes|giặt quần áo
cloth|klɔːθ|vải, khăn lau|a table cloth|khăn trải bàn
button|ˈbʌtn|cúc áo, nút bấm|press the button|bấm nút
zipper|ˈzɪpər|khóa kéo|a broken zipper|khóa kéo bị hỏng
hat|hæt|mũ có vành|a straw hat|mũ rơm
helmet|ˈhelmɪt|mũ bảo hiểm|wear a helmet|đội mũ bảo hiểm
cap|kæp|mũ lưỡi trai|a baseball cap|mũ bóng chày
ring|rɪŋ|nhẫn|a gold ring|nhẫn vàng
watch|wɑːtʃ|đồng hồ đeo tay|check your watch|xem đồng hồ
tie|taɪ|cà vạt|a suit and tie|com lê và cà vạt
glasses|ˈɡlæsɪz|kính mắt|wear glasses|đeo kính
glove|ɡlʌv|găng tay|a pair of gloves|một đôi găng tay|gloves
sock|sɑːk|tất, vớ|a pair of socks|một đôi tất|socks
belt|belt|thắt lưng|a leather belt|thắt lưng da
necklace|ˈnekləs|vòng cổ|a pearl necklace|vòng cổ ngọc trai
bracelet|ˈbreɪslət|vòng tay|a silver bracelet|vòng tay bạc
earring/earrings|ˈɪrɪŋ|bông tai|a pair of earrings|một đôi bông tai|earrings
#wmoney|Tiền bạc|n|237
money|ˈmʌni|tiền|save money|tiết kiệm tiền
price|praɪs|giá|a low price|giá thấp
cost|kɔːst|chi phí|the cost of living|chi phí sinh hoạt
prize|praɪz|giải thưởng|win first prize|giành giải nhất
income|ˈɪnkʌm|thu nhập|a monthly income|thu nhập hằng tháng
wage|weɪdʒ|tiền công (theo giờ, tuần)|the minimum wage|lương tối thiểu
salary|ˈsæləri|lương (theo tháng, năm)|a salary increase|sự tăng lương
profit/profits|ˈprɑːfɪt|lợi nhuận|make a profit|thu lợi nhuận
payment|ˈpeɪmənt|sự thanh toán|a late payment|thanh toán trễ
loan|loʊn|khoản vay|a bank loan|khoản vay ngân hàng
cash|kæʃ|tiền mặt|pay in cash|trả bằng tiền mặt
coin|kɔɪn|đồng xu|collect old coins|sưu tầm đồng xu cũ|coins
gold|ɡoʊld|vàng|made of gold|làm bằng vàng
diamond|ˈdaɪəmənd|kim cương|a diamond ring|nhẫn kim cương
dollar|ˈdɑːlər|đô la|a ten-dollar bill|tờ mười đô la
cent|sent|xu (1/100 đô la)|fifty cents|năm mươi xu|cents
pound|paʊnd|bảng Anh, cân Anh|twenty pounds|hai mươi bảng Anh|pounds
penny|ˈpeni|đồng xu một xu|not worth a penny|không đáng một xu
yen|jen|yên Nhật|one thousand yen|một nghìn yên
euro|ˈjʊroʊ|đồng euro|pay in euros|trả bằng euro|euros
#wmove|Giao thông và phương hướng|n|257
bicycle|ˈbaɪsɪkl|xe đạp|ride a bicycle|đi xe đạp
motorbike|ˈmoʊtərbaɪk|xe máy|park a motorbike|đỗ xe máy
scooter|ˈskuːtər|xe tay ga|rent a scooter|thuê xe tay ga
car|kɑːr|ô tô|drive a car|lái ô tô
taxi|ˈtæksi|taxi|call a taxi|gọi taxi
bus|bʌs|xe buýt|catch the bus|bắt xe buýt
truck|trʌk|xe tải|load a truck|chất hàng lên xe tải
train|treɪn|tàu hỏa|miss the train|lỡ tàu
plane|pleɪn|máy bay|board the plane|lên máy bay
vehicle|ˈviːəkl|xe cộ, phương tiện|a company vehicle|xe của công ty
transportation|ˌtrænspərˈteɪʃn|sự vận chuyển, giao thông|public transportation|giao thông công cộng
cart|kɑːrt|xe đẩy|a shopping cart|xe đẩy mua hàng
forklift|ˈfɔːrklɪft|xe nâng|operate a forklift|vận hành xe nâng
wheelbarrow|ˈwiːlbæroʊ|xe cút kít|push a wheelbarrow|đẩy xe cút kít
wheel|wiːl|bánh xe|change a wheel|thay bánh xe
street|striːt|đường phố|cross the street|băng qua đường
road|roʊd|con đường|a busy road|con đường đông xe
bridge|brɪdʒ|cây cầu|walk across the bridge|đi bộ qua cầu
tunnel|ˈtʌnl|đường hầm|drive through a tunnel|lái xe qua hầm
highway|ˈhaɪweɪ|đường cao tốc, quốc lộ|a highway exit|lối ra đường cao tốc
railway|ˈreɪlweɪ|đường sắt|a railway station|ga đường sắt
subway|ˈsʌbweɪ|tàu điện ngầm|take the subway|đi tàu điện ngầm
traffic|ˈtræfɪk|giao thông, xe cộ|a traffic jam|kẹt xe
way|weɪ|đường đi, cách|on the way home|trên đường về nhà
path|pæθ|lối đi nhỏ|a garden path|lối đi trong vườn
row|roʊ|hàng (ngang)|sit in the front row|ngồi hàng đầu
line|laɪn|hàng (người), đường kẻ|wait in line|xếp hàng chờ
north|nɔːrθ|phía bắc|travel north|đi về phía bắc
south|saʊθ|phía nam|the south of Vietnam|miền nam Việt Nam
east|iːst|phía đông|the east side of town|phía đông thị trấn
west|west|phía tây|face west|quay về hướng tây
distance|ˈdɪstəns|khoảng cách|a short distance|khoảng cách ngắn
length|leŋθ|chiều dài, độ dài|the length of the table|chiều dài cái bàn
corner|ˈkɔːrnər|góc|turn at the corner|rẽ ở góc đường
center/centre|ˈsentər|trung tâm|a shopping center|trung tâm mua sắm
edge|edʒ|mép, cạnh|the edge of the table|mép bàn
surface|ˈsɜːrfɪs|bề mặt|a smooth surface|bề mặt nhẵn
#wthing|Đồ vật và thiết bị|n|294
seat|siːt|chỗ ngồi|have a seat, please|mời ngồi
table|ˈteɪbl|cái bàn|set the table|dọn bàn ăn
desk|desk|bàn làm việc|the front desk|quầy lễ tân
chair|tʃer|cái ghế|sit on a chair|ngồi trên ghế
bed|bed|giường|go to bed late|đi ngủ muộn
sofa|ˈsoʊfə|ghế sofa|a leather sofa|ghế sofa da
pillow|ˈpɪloʊ|gối nằm|a soft pillow|gối mềm
blanket|ˈblæŋkɪt|chăn, mền|a warm blanket|chăn ấm
towel|ˈtaʊəl|khăn tắm|a clean towel|khăn sạch
cushion|ˈkʊʃn|gối tựa, đệm lót|a seat cushion|đệm ngồi
clock|klɑːk|đồng hồ (treo, để bàn)|an alarm clock|đồng hồ báo thức
lamp|læmp|đèn bàn, đèn cây|a desk lamp|đèn bàn
light|laɪt|ánh sáng, đèn|turn off the light|tắt đèn
mirror|ˈmɪrər|gương|look in the mirror|soi gương
picture|ˈpɪktʃər|bức tranh, bức ảnh|take a picture|chụp ảnh
image|ˈɪmɪdʒ|hình ảnh|a clear image|hình ảnh rõ nét
painting|ˈpeɪntɪŋ|bức tranh vẽ|an oil painting|tranh sơn dầu
drawing|ˈdrɔːɪŋ|bản vẽ|a pencil drawing|bản vẽ bút chì
photo|ˈfoʊtoʊ|ảnh chụp|a photo album|album ảnh
box|bɑːks|cái hộp, thùng|a cardboard box|thùng các-tông
bag|bæɡ|túi, bao|a plastic bag|túi ni lông
briefcase|ˈbriːfkeɪs|cặp tài liệu|carry a briefcase|xách cặp tài liệu
knife|naɪf|con dao|a sharp knife|con dao sắc
spoon|spuːn|cái thìa, muỗng|a wooden spoon|thìa gỗ
fork|fɔːrk|cái nĩa|a knife and fork|dao và nĩa
bowl|boʊl|cái bát, tô|a bowl of rice|một bát cơm
plate|pleɪt|cái đĩa|a plate of food|một đĩa thức ăn
cup|kʌp|cái tách, cốc|a paper cup|cốc giấy
glass|ɡlæs|cái ly, thủy tinh|a glass of juice|một ly nước ép
bottle|ˈbɑːtl|cái chai|a bottle of water|một chai nước
hose|hoʊz|ống nước mềm|a garden hose|vòi tưới vườn
pump|pʌmp|cái bơm|a water pump|máy bơm nước
pipe|paɪp|ống dẫn|a leaking pipe|ống bị rò
tube|tuːb|ống, tuýp|a tube of toothpaste|một tuýp kem đánh răng
carpet|ˈkɑːrpɪt|tấm thảm|clean the carpet|giặt thảm
cupboard|ˈkʌbərd|tủ chén, tủ đựng đồ|a kitchen cupboard|tủ bếp
shelf/shelves|ʃelf|cái kệ (số nhiều: shelves)|on the top shelf|trên kệ trên cùng
drawer|drɔːr|ngăn kéo|open the drawer|mở ngăn kéo
pen|pen|bút mực, bút bi|borrow a pen|mượn cây bút
pencil|ˈpensl|bút chì|sharpen a pencil|gọt bút chì
marker|ˈmɑːrkər|bút lông|a whiteboard marker|bút viết bảng trắng
eraser|ɪˈreɪsər|cục tẩy|a pencil with an eraser|bút chì có đầu tẩy
ruler|ˈruːlər|cây thước|measure with a ruler|đo bằng thước
highlighter|ˈhaɪlaɪtər|bút dạ quang|a yellow highlighter|bút dạ quang vàng
ink|ɪŋk|mực|run out of ink|hết mực
sticker|ˈstɪkər|nhãn dán|a price sticker|nhãn dán giá
paper|ˈpeɪpər|giấy|a sheet of paper|một tờ giấy
page|peɪdʒ|trang giấy|turn the page|lật trang
piece|piːs|mảnh, miếng|a piece of cake|một miếng bánh
step|step|bậc thang, bước|watch your step|cẩn thận bước chân
stairs|sterz|cầu thang|go up the stairs|đi lên cầu thang
ladder|ˈlædər|cái thang|climb a ladder|leo thang
escalator|ˈeskəleɪtər|thang cuốn|take the escalator|đi thang cuốn
elevator|ˈelɪveɪtər|thang máy (Anh–Mỹ)|wait for the elevator|chờ thang máy
lift|lɪft|thang máy (Anh–Anh)|take the lift to the fifth floor|đi thang máy lên tầng năm
hall|hɔːl|hội trường, sảnh|a concert hall|phòng hòa nhạc
passage|ˈpæsɪdʒ|lối đi, đoạn văn|read a short passage|đọc một đoạn văn ngắn
window|ˈwɪndoʊ|cửa sổ|a window seat|ghế cạnh cửa sổ
door|dɔːr|cửa ra vào|knock on the door|gõ cửa
entrance|ˈentrəns|lối vào|the main entrance|lối vào chính
gate|ɡeɪt|cổng|the boarding gate|cổng lên máy bay
lock|lɑːk|ổ khóa|change the lock|thay ổ khóa
key|kiː|chìa khóa|a room key|chìa khóa phòng
wall|wɔːl|bức tường|a map on the wall|bản đồ trên tường
floor|flɔːr|sàn nhà, tầng|on the second floor|ở tầng hai
ceiling|ˈsiːlɪŋ|trần nhà|a high ceiling|trần nhà cao
roof|ruːf|mái nhà|repair the roof|sửa mái nhà
tool|tuːl|dụng cụ|a useful tool|dụng cụ hữu ích
device|dɪˈvaɪs|thiết bị|an electronic device|thiết bị điện tử
printer|ˈprɪntər|máy in|a color printer|máy in màu
machine|məˈʃiːn|máy móc|a coffee machine|máy pha cà phê
washing machine|ˈwɑːʃɪŋ məʃiːn|máy giặt|a new washing machine|máy giặt mới
air conditioner|ˈer kəndɪʃənər|máy lạnh, điều hòa|turn on the air conditioner|bật máy lạnh
refrigerator|rɪˈfrɪdʒəreɪtər|tủ lạnh|put milk in the refrigerator|cất sữa vào tủ lạnh
cooker|ˈkʊkər|bếp, nồi nấu|a rice cooker|nồi cơm điện
engine|ˈendʒɪn|động cơ|start the engine|khởi động động cơ
monitor|ˈmɑːnɪtər|màn hình máy tính|a computer monitor|màn hình máy tính
projector|prəˈdʒektər|máy chiếu|set up the projector|lắp máy chiếu
electronics|ɪˌlekˈtrɑːnɪks|đồ điện tử|an electronics store|cửa hàng điện tử
equipment|ɪˈkwɪpmənt|trang thiết bị|office equipment|thiết bị văn phòng
instrument|ˈɪnstrəmənt|nhạc cụ, dụng cụ|play a musical instrument|chơi nhạc cụ
model|ˈmɑːdl|mẫu, kiểu|the latest model|mẫu mới nhất
type|taɪp|loại|a new type of phone|loại điện thoại mới
kind|kaɪnd|loại|what kind of music|loại nhạc nào
example|ɪɡˈzæmpl|ví dụ|for example|ví dụ
sample|ˈsæmpl|mẫu thử|a free sample|mẫu thử miễn phí
set|set|bộ|a set of keys|một chùm chìa khóa
group|ɡruːp|nhóm|a group of tourists|một nhóm du khách
section|ˈsekʃn|phần, khu vực|the sports section|mục thể thao
part|pɑːrt|bộ phận, phần|part of the plan|một phần của kế hoạch
amount|əˈmaʊnt|lượng, số tiền|the total amount|tổng số tiền
anything|ˈeniθɪŋ|bất cứ thứ gì|do you need anything|bạn có cần gì không
nothing|ˈnʌθɪŋ|không có gì|nothing to worry about|không có gì phải lo
something|ˈsʌmθɪŋ|cái gì đó|something to drink|thứ gì đó để uống
#wdoc|Tài liệu và thông tin|n|388
news|nuːz|tin tức|good news|tin tốt
newspaper|ˈnuːzpeɪpər|báo giấy|read the newspaper|đọc báo
magazine|ˈmæɡəziːn|tạp chí|a fashion magazine|tạp chí thời trang
article|ˈɑːrtɪkl|bài báo|write an article|viết một bài báo
book|bʊk|quyển sách|a history book|sách lịch sử
note|noʊt|ghi chú|take notes in class|ghi chép trong lớp|notes
notebook|ˈnoʊtbʊk|sổ tay, vở|write in a notebook|viết vào sổ tay
contents|ˈkɑːntents|nội dung, mục lục|the table of contents|mục lục
title|ˈtaɪtl|tiêu đề, chức danh|a job title|chức danh
idea|aɪˈdiːə|ý tưởng|a good idea|ý tưởng hay
file|faɪl|tập tin, hồ sơ|open a file|mở một tập tin
report|rɪˈpɔːrt|báo cáo|a sales report|báo cáo doanh số
contract|ˈkɑːntrækt|hợp đồng|sign a contract|ký hợp đồng
document|ˈdɑːkjumənt|tài liệu|an important document|tài liệu quan trọng
insurance|ɪnˈʃʊrəns|bảo hiểm|health insurance|bảo hiểm y tế
license|ˈlaɪsns|giấy phép|a driver's license|bằng lái xe
agreement|əˈɡriːmənt|thỏa thuận|reach an agreement|đạt được thỏa thuận
information|ˌɪnfərˈmeɪʃn|thông tin|for more information|để biết thêm thông tin
instructions|ɪnˈstrʌkʃnz|hướng dẫn|follow the instructions|làm theo hướng dẫn
support/supports|səˈpɔːrt|sự hỗ trợ|technical support|hỗ trợ kỹ thuật
request|rɪˈkwest|yêu cầu, lời đề nghị|make a request|đưa ra yêu cầu
detail|ˈdiːteɪl|chi tiết|explain in detail|giải thích chi tiết
question|ˈkwestʃən|câu hỏi|ask a question|đặt câu hỏi
answer|ˈænsər|câu trả lời|the correct answer|câu trả lời đúng
language|ˈlæŋɡwɪdʒ|ngôn ngữ|a foreign language|ngoại ngữ
#wnature|Thời tiết và thiên nhiên|n|413
air|er|không khí|fresh air|không khí trong lành
wind|wɪnd|gió|a strong wind|gió mạnh
breeze|briːz|gió nhẹ|a cool breeze|làn gió mát
rain|reɪn|mưa|heavy rain|mưa to
snow|snoʊ|tuyết|play in the snow|chơi trong tuyết
storm|stɔːrm|cơn bão|a tropical storm|bão nhiệt đới
weather|ˈweðər|thời tiết|the weather forecast|dự báo thời tiết
climate|ˈklaɪmət|khí hậu|climate change|biến đổi khí hậu
heat|hiːt|sức nóng|the summer heat|cái nóng mùa hè
temperature|ˈtemprətʃər|nhiệt độ|a high temperature|nhiệt độ cao
park|pɑːrk|công viên|walk in the park|đi dạo trong công viên
garden|ˈɡɑːrdn|khu vườn|a flower garden|vườn hoa
yard|jɑːrd|sân|play in the yard|chơi trong sân
beach|biːtʃ|bãi biển|lie on the beach|nằm trên bãi biển
sea|siː|biển|swim in the sea|bơi ở biển
river|ˈrɪvər|con sông|a boat on the river|con thuyền trên sông
mountain|ˈmaʊntn|ngọn núi|climb a mountain|leo núi
field|fiːld|cánh đồng, lĩnh vực|a rice field|cánh đồng lúa
hill|hɪl|ngọn đồi|a house on the hill|ngôi nhà trên đồi
slope|sloʊp|con dốc, sườn dốc|a steep slope|con dốc đứng
flower|ˈflaʊər|bông hoa|water the flowers|tưới hoa|flowers
flowerpot|ˈflaʊərpɑːt|chậu hoa|a clay flowerpot|chậu hoa đất nung
fence|fens|hàng rào|paint the fence|sơn hàng rào
soil|sɔɪl|đất trồng|rich soil|đất màu mỡ
grass|ɡræs|cỏ|cut the grass|cắt cỏ
rock|rɑːk|tảng đá|sit on a rock|ngồi trên tảng đá
area|ˈeriə|khu vực|a parking area|khu đỗ xe
place|pleɪs|nơi, chỗ|a quiet place to study|nơi yên tĩnh để học
space|speɪs|không gian, chỗ trống|a parking space|một chỗ đỗ xe
#wsociety|Xã hội và tổ chức|n|442
government|ˈɡʌvərnmənt|chính phủ|a government office|cơ quan nhà nước
country|ˈkʌntri|đất nước|a developing country|nước đang phát triển
nation|ˈneɪʃn|quốc gia|an independent nation|quốc gia độc lập
state|steɪt|bang, nhà nước|the state of Texas|bang Texas
city|ˈsɪti|thành phố|a big city|thành phố lớn
district|ˈdɪstrɪkt|quận, khu|the business district|khu thương mại
province|ˈprɑːvɪns|tỉnh|a small province|một tỉnh nhỏ
town|taʊn|thị trấn|a quiet town|thị trấn yên tĩnh
village|ˈvɪlɪdʒ|ngôi làng|a fishing village|làng chài
neighborhood|ˈneɪbərhʊd|khu dân cư, khu phố|a friendly neighborhood|khu phố thân thiện
region|ˈriːdʒən|vùng, miền|the northern region|vùng phía bắc
law|lɔː|luật pháp|break the law|vi phạm pháp luật
rule|ruːl|quy tắc|follow the rules|tuân theo quy tắc|rules
defense/defence|dɪˈfens|sự phòng thủ, quốc phòng|national defense|quốc phòng
punishment|ˈpʌnɪʃmənt|hình phạt|a light punishment|hình phạt nhẹ
gun|ɡʌn|khẩu súng|a toy gun|súng đồ chơi
army|ˈɑːrmi|quân đội|join the army|nhập ngũ
threat|θret|mối đe dọa|a serious threat|mối đe dọa nghiêm trọng
crime|kraɪm|tội phạm, tội ác|report a crime|trình báo tội phạm
violence|ˈvaɪələns|bạo lực|stop the violence|chấm dứt bạo lực
system|ˈsɪstəm|hệ thống|a computer system|hệ thống máy tính
society|səˈsaɪəti|xã hội|modern society|xã hội hiện đại
organization|ˌɔːrɡənəˈzeɪʃn|tổ chức|an international organization|tổ chức quốc tế
arrangement|əˈreɪndʒmənt|sự sắp xếp|make travel arrangements|sắp xếp chuyến đi|arrangements
management|ˈmænɪdʒmənt|sự quản lý, ban quản lý|the management team|đội ngũ quản lý
relationship|rɪˈleɪʃnʃɪp|mối quan hệ|a good working relationship|quan hệ công việc tốt
headquarters/headquarter|ˈhedkwɔːrtərz|trụ sở chính|the company headquarters|trụ sở chính của công ty
company|ˈkʌmpəni|công ty|a travel company|công ty du lịch
business|ˈbɪznəs|việc kinh doanh, doanh nghiệp|start a business|khởi nghiệp
brand|brænd|thương hiệu|a famous brand|thương hiệu nổi tiếng
department|dɪˈpɑːrtmənt|phòng ban|the sales department|phòng kinh doanh
#wgood|Tính từ: tốt, thú vị|adj|473
good|ɡʊd|tốt|do a good job|làm tốt công việc
well|wel|khỏe|I'm not feeling well|tôi thấy không khỏe
better|ˈbetər|tốt hơn|a better way|cách tốt hơn
great|ɡreɪt|tuyệt vời|a great opportunity|cơ hội tuyệt vời
wonderful|ˈwʌndərfl|tuyệt diệu|have a wonderful time|có thời gian tuyệt vời
excellent|ˈeksələnt|xuất sắc|excellent service|dịch vụ xuất sắc
brilliant|ˈbrɪliənt|rất thông minh, xuất chúng|a brilliant idea|ý tưởng xuất sắc
best|best|tốt nhất|my best friend|bạn thân nhất của tôi
successful|səkˈsesfl|thành công|a successful business|doanh nghiệp thành công
interesting|ˈɪntrəstɪŋ|thú vị|an interesting story|câu chuyện thú vị
entertaining|ˌentərˈteɪnɪŋ|có tính giải trí|an entertaining show|chương trình giải trí hay
enjoyable|ɪnˈdʒɔɪəbl|thích thú, dễ chịu|an enjoyable evening|buổi tối vui vẻ
useful|ˈjuːsfl|hữu ích|useful information|thông tin hữu ích
helpful|ˈhelpfl|hay giúp đỡ, có ích|helpful advice|lời khuyên có ích
right|raɪt|đúng|the right answer|câu trả lời đúng
real|ˈriːəl|thật|real leather|da thật
true|truː|đúng sự thật|a true story|câu chuyện có thật
favorite|ˈfeɪvərɪt|yêu thích nhất|my favorite food|món ăn yêu thích của tôi
relaxing|rɪˈlæksɪŋ|thư giãn, dễ chịu|relaxing music|nhạc thư giãn
pleasing|ˈpliːzɪŋ|dễ chịu, làm hài lòng|a pleasing color|màu sắc dễ chịu
comfortable|ˈkʌmftəbl|thoải mái|a comfortable chair|ghế thoải mái
pretty|ˈprɪti|xinh xắn|a pretty garden|khu vườn xinh xắn
attractive|əˈtræktɪv|hấp dẫn|an attractive offer|lời đề nghị hấp dẫn
#wfeel|Tính từ: cảm xúc và thể trạng|adj|496
happy|ˈhæpi|vui, hạnh phúc|a happy customer|khách hàng vui vẻ
excited|ɪkˈsaɪtɪd|hào hứng|excited about the trip|hào hứng về chuyến đi
joyful|ˈdʒɔɪfl|vui sướng|a joyful celebration|buổi ăn mừng vui sướng
grateful|ˈɡreɪtfl|biết ơn|grateful for your help|biết ơn sự giúp đỡ của bạn
pleased|pliːzd|hài lòng, vui|pleased to meet you|rất vui được gặp bạn
satisfied|ˈsætɪsfaɪd|thỏa mãn, hài lòng|satisfied with the service|hài lòng với dịch vụ
confused|kənˈfjuːzd|bối rối|confused by the map|bối rối vì tấm bản đồ
nervous|ˈnɜːrvəs|hồi hộp, lo lắng|nervous before an interview|hồi hộp trước buổi phỏng vấn
surprised|sərˈpraɪzd|ngạc nhiên|surprised by the news|ngạc nhiên vì tin đó
unhappy|ʌnˈhæpi|không vui|unhappy with the result|không vui với kết quả
angry|ˈæŋɡri|tức giận|an angry customer|khách hàng tức giận
afraid|əˈfreɪd|sợ|afraid of heights|sợ độ cao
worried|ˈwɜːrid|lo lắng|worried about the exam|lo lắng về kỳ thi
relaxed|rɪˈlækst|thư thái|feel relaxed after work|thấy thư thái sau giờ làm
calm|kɑːm|bình tĩnh|stay calm|giữ bình tĩnh
sad|sæd|buồn|a sad movie|bộ phim buồn
depressed|dɪˈprest|chán nản, trầm cảm|feel depressed|cảm thấy chán nản
shy|ʃaɪ|nhút nhát|a shy child|đứa trẻ nhút nhát
ashamed|əˈʃeɪmd|xấu hổ|ashamed of the mistake|xấu hổ vì lỗi lầm
alive|əˈlaɪv|còn sống|keep the plants alive|giữ cho cây sống
sick|sɪk|ốm, bệnh|call in sick|gọi báo nghỉ ốm
healthy|ˈhelθi|khỏe mạnh|a healthy lifestyle|lối sống lành mạnh
strong|strɔːŋ|khỏe, mạnh|a strong team|đội mạnh
fast|fæst|nhanh|a fast car|chiếc xe nhanh
heavy|ˈhevi|nặng|a heavy box|cái thùng nặng
tall|tɔːl|cao|a tall building|tòa nhà cao
physical|ˈfɪzɪkl|thuộc về thể chất|physical exercise|bài tập thể chất
mental|ˈmentl|thuộc về tinh thần|mental health|sức khỏe tinh thần
#wtaste|Tính từ: mùi vị|adj|524
delicious|dɪˈlɪʃəs|ngon|a delicious meal|bữa ăn ngon
spicy|ˈspaɪsi|cay|spicy noodles|mì cay
sweet|swiːt|ngọt|a sweet dessert|món tráng miệng ngọt
sour|ˈsaʊər|chua|sour milk|sữa bị chua
bitter|ˈbɪtər|đắng|bitter coffee|cà phê đắng
salty|ˈsɔːlti|mặn|too salty for me|quá mặn với tôi
juicy|ˈdʒuːsi|mọng nước|a juicy orange|quả cam mọng nước
fresh|freʃ|tươi|fresh bread|bánh mì mới ra lò
hot|hɑːt|nóng|a hot drink|đồ uống nóng
cold|koʊld|lạnh|a cold drink|đồ uống lạnh
creamy|ˈkriːmi|béo mịn như kem|creamy soup|súp kem
cheesy|ˈtʃiːzi|có vị phô mai|a cheesy pizza|pizza nhiều phô mai
tender|ˈtendər|mềm (thịt)|tender beef|thịt bò mềm
crunchy|ˈkrʌntʃi|giòn|crunchy vegetables|rau củ giòn
#wlook|Tính từ: màu sắc và đặc điểm|adj|538
red|red|đỏ|a red dress|váy đỏ
pink|pɪŋk|hồng|a pink flower|bông hoa hồng nhạt
green|ɡriːn|xanh lá|a green light|đèn xanh
yellow|ˈjeloʊ|vàng|a yellow taxi|taxi màu vàng
brown|braʊn|nâu|brown shoes|giày nâu
white|waɪt|trắng|a white wall|bức tường trắng
black|blæk|đen|black coffee|cà phê đen
young|jʌŋ|trẻ|young people|người trẻ
new|nuː|mới|a new phone|điện thoại mới
nice|naɪs|đẹp, dễ chịu|nice weather|thời tiết đẹp
kind|kaɪnd|tốt bụng|a kind person|người tốt bụng
old|oʊld|cũ, già|an old house|ngôi nhà cũ
worn|wɔːrn|sờn, mòn|worn carpet|thảm sờn cũ
broken|ˈbroʊkən|bị vỡ, bị hỏng|a broken window|cửa sổ bị vỡ
flat|flæt|bằng phẳng, xẹp|a flat tire|lốp xe xẹp
hard|hɑːrd|cứng|a hard surface|bề mặt cứng
soft|sɔːft|mềm|a soft bed|giường mềm
long|lɔːŋ|dài|a long line|hàng dài
deep|diːp|sâu|deep water|nước sâu
short|ʃɔːrt|ngắn, thấp|a short break|giờ nghỉ ngắn
thick|θɪk|dày|a thick book|quyển sách dày
thin|θɪn|mỏng, gầy|thin paper|giấy mỏng
little|ˈlɪtl|nhỏ, ít|a little time|một chút thời gian
small|smɔːl|nhỏ|a small company|công ty nhỏ
big|bɪɡ|to, lớn|a big problem|vấn đề lớn
large|lɑːrdʒ|lớn, rộng|a large order|đơn hàng lớn
wide|waɪd|rộng (bề ngang)|a wide street|con đường rộng
tight|taɪt|chật, khít|a tight schedule|lịch trình dày đặc
warm|wɔːrm|ấm|a warm jacket|áo khoác ấm
ready|ˈredi|sẵn sàng|ready to order|sẵn sàng gọi món
available|əˈveɪləbl|có sẵn, rảnh|available on Monday|rảnh vào thứ Hai
full|fʊl|đầy|a full glass|ly đầy
empty|ˈempti|trống, rỗng|an empty seat|ghế trống
enough|ɪˈnʌf|đủ|enough time|đủ thời gian
quiet|ˈkwaɪət|yên tĩnh|a quiet room|căn phòng yên tĩnh
noisy|ˈnɔɪzi|ồn ào|a noisy street|con phố ồn ào
#wpos|Tính từ: vị trí, số lượng, thứ tự|adj|574
top|tɑːp|trên cùng, hàng đầu|the top floor|tầng trên cùng
bottom|ˈbɑːtəm|dưới cùng|the bottom drawer|ngăn kéo dưới cùng
front|frʌnt|phía trước|the front door|cửa trước
back|bæk|phía sau|the back seat|ghế sau
rear|rɪr|đằng sau|the rear entrance|lối vào phía sau
right|raɪt|bên phải|on the right side|ở phía bên phải
left|left|bên trái|your left hand|tay trái của bạn
inside|ˌɪnˈsaɪd|bên trong|an inside pocket|túi bên trong
outside|ˌaʊtˈsaɪd|bên ngoài|an outside wall|bức tường bên ngoài
close|kloʊs|gần, thân|close to the station|gần nhà ga
far|fɑːr|xa|not far from here|không xa chỗ này
downstairs|ˌdaʊnˈsterz|ở tầng dưới|the downstairs bathroom|phòng tắm tầng dưới
upstairs|ˌʌpˈsterz|ở tầng trên|an upstairs bedroom|phòng ngủ tầng trên
downtown|ˌdaʊnˈtaʊn|thuộc trung tâm thành phố|a downtown office|văn phòng ở trung tâm
uptown|ˌʌpˈtaʊn|thuộc khu ngoài trung tâm|an uptown apartment|căn hộ khu ngoài trung tâm
single|ˈsɪŋɡl|đơn, độc thân|a single room|phòng đơn
double|ˈdʌbl|đôi, gấp đôi|a double room|phòng đôi
couple|ˈkʌpl|một vài, một cặp|a couple of days|một vài ngày
few|fjuː|ít, vài (đếm được)|a few minutes|một vài phút
some|sʌm|một ít, một vài|some water|một ít nước
several|ˈsevrəl|một số, vài|several times|vài lần
many|ˈmeni|nhiều (đếm được)|many people|nhiều người
all|ɔːl|tất cả|all employees|tất cả nhân viên
whole|hoʊl|toàn bộ|the whole day|cả ngày
half|hæf|một nửa|half an hour|nửa tiếng
previous|ˈpriːviəs|trước đó|my previous job|công việc trước của tôi
first|fɜːrst|đầu tiên|the first time|lần đầu tiên
second|ˈsekənd|thứ hai|the second floor|tầng thứ hai
third|θɜːrd|thứ ba|the third day|ngày thứ ba
final|ˈfaɪnl|cuối cùng|the final decision|quyết định cuối cùng
last|læst|cuối, vừa qua|the last bus|chuyến xe buýt cuối
#wkind|Tính từ: tính chất|adj|605
dangerous|ˈdeɪndʒərəs|nguy hiểm|a dangerous road|con đường nguy hiểm
important|ɪmˈpɔːrtnt|quan trọng|an important meeting|cuộc họp quan trọng
special|ˈspeʃl|đặc biệt|a special offer|ưu đãi đặc biệt
unsafe|ʌnˈseɪf|không an toàn|unsafe working conditions|điều kiện làm việc không an toàn
safe|seɪf|an toàn|a safe place|nơi an toàn
sure|ʃʊr|chắc chắn|make sure to call|nhớ gọi điện
unsure|ˌʌnˈʃʊr|không chắc|unsure about the date|không chắc về ngày
strange|streɪndʒ|lạ|a strange noise|tiếng động lạ
unusual|ʌnˈjuːʒuəl|khác thường|an unusual request|yêu cầu khác thường
particular|pərˈtɪkjələr|cụ thể, riêng biệt|a particular reason|một lý do cụ thể
popular|ˈpɑːpjələr|được ưa chuộng|a popular restaurant|nhà hàng được ưa chuộng
usual|ˈjuːʒuəl|thông thường|at the usual time|vào giờ như thường lệ
common|ˈkɑːmən|phổ biến|a common mistake|lỗi phổ biến
same|seɪm|giống nhau, cùng|at the same time|cùng một lúc
different|ˈdɪfrənt|khác nhau|a different color|màu khác
general|ˈdʒenrəl|chung|general information|thông tin chung
public|ˈpʌblɪk|công cộng|a public park|công viên công cộng
private|ˈpraɪvət|riêng tư|a private room|phòng riêng
simple|ˈsɪmpl|đơn giản|a simple question|câu hỏi đơn giản
easy|ˈiːzi|dễ|easy to use|dễ sử dụng
basic|ˈbeɪsɪk|cơ bản|basic computer skills|kỹ năng máy tính cơ bản
difficult|ˈdɪfɪkəlt|khó khăn|a difficult choice|lựa chọn khó khăn
hard|hɑːrd|khó, vất vả|hard work|công việc vất vả
official|əˈfɪʃl|chính thức|an official document|văn bản chính thức
formal|ˈfɔːrml|trang trọng|formal clothes|trang phục trang trọng
informal|ɪnˈfɔːrml|thân mật, không trang trọng|an informal meeting|cuộc gặp thân mật
acceptable|əkˈseptəbl|chấp nhận được|an acceptable price|giá chấp nhận được
appropriate|əˈproʊpriət|thích hợp|appropriate clothing|trang phục thích hợp
suitable|ˈsuːtəbl|phù hợp|suitable for children|phù hợp cho trẻ em
religious|rɪˈlɪdʒəs|thuộc về tôn giáo|a religious holiday|ngày lễ tôn giáo
traditional|trəˈdɪʃənl|truyền thống|a traditional dish|món ăn truyền thống
#wvalue|Tính từ: nơi chốn, giá cả, chê|adj|636
beautiful|ˈbjuːtɪfl|đẹp|a beautiful view|khung cảnh đẹp
peaceful|ˈpiːsfl|yên bình|a peaceful village|ngôi làng yên bình
crowded|ˈkraʊdɪd|đông đúc|a crowded bus|xe buýt đông đúc
remote|rɪˈmoʊt|xa xôi, từ xa|a remote island|hòn đảo xa xôi
modern|ˈmɑːdərn|hiện đại|a modern kitchen|nhà bếp hiện đại
spacious|ˈspeɪʃəs|rộng rãi|a spacious office|văn phòng rộng rãi
cozy|ˈkoʊzi|ấm cúng|a cozy café|quán cà phê ấm cúng
free|friː|miễn phí, rảnh|free delivery|giao hàng miễn phí
cheap|tʃiːp|rẻ|a cheap ticket|vé rẻ
expensive|ɪkˈspensɪv|đắt|an expensive watch|đồng hồ đắt tiền
inexpensive|ˌɪnɪkˈspensɪv|không đắt|an inexpensive hotel|khách sạn giá phải chăng
bad|bæd|xấu, tệ|a bad habit|thói quen xấu
worse|wɜːrs|tệ hơn|worse than before|tệ hơn trước
worst|wɜːrst|tệ nhất|the worst case|trường hợp tệ nhất
wrong|rɔːŋ|sai|the wrong number|nhầm số
boring|ˈbɔːrɪŋ|nhàm chán|a boring speech|bài phát biểu nhàm chán
unpleasant|ʌnˈpleznt|khó chịu|an unpleasant smell|mùi khó chịu
inconvenient|ˌɪnkənˈviːniənt|bất tiện|an inconvenient time|thời điểm bất tiện
fake|feɪk|giả|a fake name|tên giả
imaginary|ɪˈmædʒɪneri|tưởng tượng, không có thật|an imaginary friend|người bạn tưởng tượng
#wverb|Động từ bất quy tắc|v|656
cut/cut/cut|kʌt|cắt|cut the paper in half|cắt đôi tờ giấy
put/put/put|pʊt|đặt, để|put it on the desk|đặt nó lên bàn
read/read/read|riːd|đọc (V2, V3 đọc là /red/)|read the instructions|đọc hướng dẫn
set/set/set|set|đặt, thiết lập|set a date|ấn định ngày
send/sent/sent|send|gửi|send an email|gửi email
spend/spent/spent|spend|tiêu, dành (thời gian)|spend time with family|dành thời gian cho gia đình
keep/kept/kept|kiːp|giữ|keep the receipt|giữ lại hóa đơn
sleep/slept/slept|sliːp|ngủ|sleep for eight hours|ngủ tám tiếng
feel/felt/felt|fiːl|cảm thấy|feel tired|cảm thấy mệt
deal/dealt/dealt|diːl|giải quyết (deal with)|deal with a problem|giải quyết vấn đề
leave/left/left|liːv|rời đi, để lại|leave the office|rời văn phòng
think/thought/thought|θɪŋk|suy nghĩ|think about it|suy nghĩ về điều đó
buy/bought/bought|baɪ|mua|buy a ticket|mua vé
mean/meant/meant|miːn|có nghĩa là, có ý|what does it mean|nó nghĩa là gì
meet/met/met|miːt|gặp|meet a client|gặp khách hàng
build/built/built|bɪld|xây dựng|build a house|xây nhà
sit/sat/sat|sɪt|ngồi|sit by the window|ngồi cạnh cửa sổ
tell/told/told|tel|kể, bảo|tell me the truth|nói cho tôi sự thật
sell/sold/sold|sel|bán|sell a car|bán xe
hear/heard/heard|hɪr|nghe thấy|I can't hear you|tôi không nghe thấy bạn
hold/held/held|hoʊld|cầm, tổ chức|hold the door open|giữ cửa mở
say/said/said|seɪ|nói|say goodbye|nói lời tạm biệt
pay/paid/paid|peɪ|trả tiền|pay the bill|thanh toán hóa đơn
make/made/made|meɪk|làm, tạo ra|make a decision|đưa ra quyết định
find/found/found|faɪnd|tìm thấy|find a job|tìm được việc
win/won/won|wɪn|thắng|win a prize|giành giải thưởng
stand/stood/stood|stænd|đứng|stand in line|đứng xếp hàng
understand/understood/understood|ˌʌndərˈstænd|hiểu|understand the question|hiểu câu hỏi
hang/hung/hung|hæŋ|treo|hang a picture|treo tranh
lose/lost/lost|luːz|mất, thua|lose my keys|làm mất chìa khóa
come/came/come|kʌm|đến|come back tomorrow|ngày mai quay lại
become/became/become|bɪˈkʌm|trở thành|become a manager|trở thành quản lý
ride/rode/ridden|raɪd|cưỡi, đi (xe)|ride a bike to work|đi xe đạp đi làm
write/wrote/written|raɪt|viết|write a letter|viết thư
steal/stole/stolen|stiːl|ăn trộm|steal a wallet|ăn trộm ví
choose/chose/chosen|tʃuːz|chọn|choose a color|chọn màu
speak/spoke/spoken|spiːk|nói (ngôn ngữ)|speak English|nói tiếng Anh
drive/drove/driven|draɪv|lái xe|drive to work|lái xe đi làm
forget/forgot/forgotten|fərˈɡet|quên|don't forget your umbrella|đừng quên ô
know/knew/known|noʊ|biết|know the answer|biết câu trả lời
blow/blew/blown|bloʊ|thổi|blow out the candles|thổi nến
go/went/gone|ɡoʊ|đi|go to a meeting|đi họp
eat/ate/eaten|iːt|ăn|eat out with friends|đi ăn ngoài với bạn
give/gave/given|ɡɪv|cho, đưa|give a presentation|thuyết trình
take/took/taken|teɪk|lấy, mang, đi (xe)|take a break|nghỉ giải lao
mistake/mistook/mistaken|mɪˈsteɪk|nhầm lẫn|mistake him for his brother|nhầm anh ấy với anh trai anh ấy
see/saw/seen|siː|thấy, xem|see you tomorrow|hẹn gặp bạn ngày mai
wear/wore/worn|wer|mặc, đeo, đội|wear a uniform|mặc đồng phục
fall/fell/fallen|fɔːl|rơi, ngã|fall down the stairs|ngã cầu thang
begin/began/begun|bɪˈɡɪn|bắt đầu|begin at nine o'clock|bắt đầu lúc chín giờ
drink/drank/drunk|drɪŋk|uống|drink more water|uống nhiều nước hơn
sing/sang/sung|sɪŋ|hát|sing a song|hát một bài
swim/swam/swum|swɪm|bơi|swim in the pool|bơi trong hồ
cost/cost/cost|kɔːst|có giá là|it will cost ten dollars|nó sẽ có giá mười đô la
cost/costed/costed|kɔːst|ước tính chi phí (cho dự án)|cost a new project|tính chi phí cho dự án mới
burn/burnt/burnt|bɜːrn|đốt, cháy (V2, V3 kiểu Anh–Anh)|don't burn the toast|đừng làm cháy bánh mì
burn/burned/burned|bɜːrn|đốt, cháy (V2, V3 kiểu Anh–Mỹ)|burn old papers|đốt giấy tờ cũ
learn/learnt/learnt|lɜːrn|học (V2, V3 kiểu Anh–Anh)|learn a new skill|học kỹ năng mới
learn/learned/learned|lɜːrn|học (V2, V3 kiểu Anh–Mỹ)|learn from mistakes|học từ sai lầm
#wwhen|Trạng từ: thời gian và tần suất|adv|715
now|naʊ|bây giờ|right now|ngay bây giờ
then|ðen|lúc đó, sau đó|see you then|hẹn gặp lúc đó
tonight|təˈnaɪt|tối nay|a party tonight|bữa tiệc tối nay
tomorrow|təˈmɔːroʊ|ngày mai|call me tomorrow|mai gọi cho tôi
yesterday|ˈjestərdeɪ|hôm qua|arrived yesterday|đã đến hôm qua
recently|ˈriːsntli|gần đây|recently moved to Hanoi|gần đây chuyển đến Hà Nội
early|ˈɜːrli|sớm|leave work early|tan làm sớm
shortly|ˈʃɔːrtli|chẳng bao lâu nữa|the train will arrive shortly|tàu sắp đến
soon|suːn|sớm, chẳng mấy chốc|as soon as possible|càng sớm càng tốt
late|leɪt|muộn|arrive late|đến muộn
finally|ˈfaɪnəli|cuối cùng|finally finished the report|cuối cùng đã xong báo cáo
afterwards|ˈæftərwərdz|sau đó|have coffee afterwards|uống cà phê sau đó
sometime|ˈsʌmtaɪm|một lúc nào đó|sometime next week|lúc nào đó tuần tới
always|ˈɔːlweɪz|luôn luôn|always on time|luôn đúng giờ
usually|ˈjuːʒuəli|thường xuyên, thường thì|usually start at nine|thường bắt đầu lúc chín giờ
often|ˈɔːfn|hay, thường|how often do you travel|bạn hay đi xa không
sometimes|ˈsʌmtaɪmz|thỉnh thoảng|sometimes work from home|thỉnh thoảng làm ở nhà
seldom|ˈseldəm|hiếm khi|seldom eat out|hiếm khi ăn ngoài
never|ˈnevər|không bao giờ|never been to Japan|chưa từng đến Nhật
regularly|ˈreɡjələrli|đều đặn|exercise regularly|tập thể dục đều đặn
daily|ˈdeɪli|hằng ngày|open daily|mở cửa hằng ngày
weekly|ˈwiːkli|hằng tuần|paid weekly|trả lương hằng tuần
monthly|ˈmʌnθli|hằng tháng|meet monthly|gặp nhau hằng tháng
quarterly|ˈkwɔːrtərli|hằng quý|published quarterly|xuất bản hằng quý
yearly|ˈjɪrli|mỗi năm|updated yearly|cập nhật mỗi năm
annually|ˈænjuəli|thường niên|held annually|được tổ chức thường niên
#wdegree|Trạng từ: khả năng và mức độ|adv|741
maybe|ˈmeɪbi|có thể, có lẽ|maybe next time|có lẽ lần sau
perhaps|pərˈhæps|có lẽ (trang trọng hơn maybe)|perhaps you are right|có lẽ bạn đúng
probably|ˈprɑːbəbli|có khả năng cao|probably rain tomorrow|có khả năng mai mưa
likely|ˈlaɪkli|có khả năng|most likely at home|nhiều khả năng ở nhà
exactly|ɪɡˈzæktli|chính xác|exactly ten minutes|đúng mười phút
completely|kəmˈpliːtli|hoàn toàn|completely free|hoàn toàn miễn phí
thoroughly|ˈθɜːroʊli|kỹ lưỡng|check it thoroughly|kiểm tra kỹ lưỡng
entirely|ɪnˈtaɪərli|toàn bộ|entirely new|mới toàn bộ
extremely|ɪkˈstriːmli|cực kỳ|extremely busy|cực kỳ bận
properly|ˈprɑːpərli|đúng cách|work properly|hoạt động đúng cách
correctly|kəˈrektli|một cách chính xác, đúng|fill in the form correctly|điền đơn cho đúng
really|ˈriːəli|thật sự|really interesting|thật sự thú vị
carefully|ˈkerfəli|cẩn thận|drive carefully|lái xe cẩn thận
deeply|ˈdiːpli|sâu sắc|deeply sorry|vô cùng xin lỗi
almost|ˈɔːlmoʊst|hầu như, suýt|almost finished|gần xong
fairly|ˈferli|khá, công bằng|fairly easy|khá dễ
quite|kwaɪt|khá là|quite good|khá tốt
nearly|ˈnɪrli|gần như|nearly 100 people|gần 100 người
slightly|ˈslaɪtli|hơi, một chút|slightly different|hơi khác
less|les|ít hơn|less expensive|ít tốn kém hơn
more|mɔːr|nhiều hơn|more important|quan trọng hơn
#wmanner|Trạng từ: cách thức|adv|762
safely|ˈseɪfli|một cách an toàn|arrive safely|đến nơi an toàn
badly|ˈbædli|tệ, trầm trọng|badly damaged|bị hư hỏng nặng
poorly|ˈpʊrli|kém|poorly designed|thiết kế kém
particularly|pərˈtɪkjələrli|đặc biệt, cụ thể là|particularly useful|đặc biệt hữu ích
especially|ɪˈspeʃəli|nhất là|especially on weekends|nhất là vào cuối tuần
socially|ˈsoʊʃəli|về mặt xã hội|socially active|tích cực giao tiếp xã hội
quietly|ˈkwaɪətli|một cách yên lặng|speak quietly|nói khẽ
softly|ˈsɔːftli|nhẹ nhàng, êm|sing softly|hát khẽ
silently|ˈsaɪləntli|im lặng (không tiếng động)|read silently|đọc thầm
noisily|ˈnɔɪzɪli|một cách ồn ào|play noisily|chơi ồn ào
loudly|ˈlaʊdli|to tiếng|talk loudly|nói to
quickly|ˈkwɪkli|nhanh chóng|respond quickly|phản hồi nhanh
slowly|ˈsloʊli|chậm rãi|speak slowly|nói chậm
suddenly|ˈsʌdənli|đột nhiên|suddenly stopped|đột nhiên dừng lại
gently|ˈdʒentli|nhẹ nhàng, dịu dàng|close the door gently|đóng cửa nhẹ nhàng
calmly|ˈkɑːmli|một cách bình tĩnh|answer calmly|trả lời bình tĩnh
far|fɑːr|xa (về khoảng cách)|live far away|sống ở xa
near|nɪr|ở gần|come near|lại gần
lately|ˈleɪtli|dạo gần đây|very busy lately|dạo này rất bận
nearby|ˌnɪrˈbaɪ|ở gần đó|live nearby|sống gần đây
alone|əˈloʊn|một mình|travel alone|đi du lịch một mình
away|əˈweɪ|đi khỏi, cách xa|throw it away|vứt nó đi
together|təˈɡeðər|cùng nhau|work together|làm việc cùng nhau
strongly|ˈstrɔːŋli|mạnh mẽ|strongly recommend|rất khuyến khích
kindly|ˈkaɪndli|tử tế, vui lòng|kindly reply by Friday|vui lòng trả lời trước thứ Sáu
bravely|ˈbreɪvli|dũng cảm|fight bravely|chiến đấu dũng cảm
nicely|ˈnaɪsli|tốt đẹp, tử tế|nicely decorated|được trang trí đẹp
honestly|ˈɑːnɪstli|thành thật|answer honestly|trả lời thành thật
truly|ˈtruːli|thực sự, chân thành|yours truly|trân trọng (cuối thư)
politely|pəˈlaɪtli|lịch sự|ask politely|hỏi một cách lịch sự
simply|ˈsɪmpli|đơn giản là|simply click here|chỉ cần bấm vào đây
firmly|ˈfɜːrmli|chắc chắn, kiên quyết|hold it firmly|cầm thật chắc
warmly|ˈwɔːrmli|ấm áp, nồng nhiệt|dress warmly|mặc ấm
lightly|ˈlaɪtli|nhẹ, ít|lightly salted|được ướp muối nhạt
brightly|ˈbraɪtli|rực rỡ|shine brightly|tỏa sáng rực rỡ
richly|ˈrɪtʃli|phong phú, lộng lẫy|richly decorated|trang trí lộng lẫy
closely|ˈkloʊsli|chặt chẽ, kỹ|work closely with clients|làm việc sát sao với khách hàng
fully|ˈfʊli|đầy đủ|fully booked|đã kín chỗ
freely|ˈfriːli|tự do|speak freely|nói chuyện thoải mái
`;
const WORDS=[];
{
  let topic='',pos='',n=0;
  WORDS_RAW.trim().split('\n').forEach(line=>{
    const f=line.split('|');
    if(line[0]==='#'){topic=f[0].slice(1);pos=f[2];TOPICS[topic]={vi:f[1],word:true};if(+f[3]!==n+1)console.error('Lệch số thứ tự ở '+topic,f[3],n+1);return}
    n++;const alt=f[0].split('/');
    WORDS.push({id:'w'+String(n).padStart(3,'0'),n,topic,pos,p:alt[0],ipa:f[1],vi:f[2],k:f[5]||alt[0],ex:{en:f[3],vi:f[4]},lv:1,
      ...(pos==='v'?{forms:alt.join(' – ')}:alt.length>1?{alt}:{})});
  });
  CHUNKS.push(...WORDS);
}

/* =========================================================
   TỪ HAY GẶP TRONG ĐỀ. Phiên âm, nghĩa và cụm ví dụ tự soạn.
   Mỗi dòng: từ | từ loại | phiên âm (Anh–Mỹ) | nghĩa | cụm ví dụ | nghĩa cụm
   Từ phải xuất hiện nguyên văn trong cụm. Dòng # mở chủ đề mới: # mã | tên
   ========================================================= */
const EXAM_WORDS_RAW=String.raw`
#xbuy|Mua bán và khách hàng
purchase|v|ˈpɜːrtʃəs|mua|purchase a ticket online|mua vé trên mạng
consumer|n|kənˈsuːmər|người tiêu dùng|meet consumer needs|đáp ứng nhu cầu người tiêu dùng
shopper|n|ˈʃɑːpər|người mua sắm|a regular shopper|người hay mua sắm
patron|n|ˈpeɪtrən|khách quen (nhà hàng, thư viện)|a library patron|bạn đọc của thư viện
coupon|n|ˈkuːpɑːn|phiếu giảm giá|use a coupon at checkout|dùng phiếu giảm giá khi thanh toán
voucher|n|ˈvaʊtʃər|phiếu quà tặng, phiếu đổi|a voucher for a free meal|phiếu đổi một bữa ăn miễn phí
grocery|n|ˈɡroʊsəri|hàng tạp hóa|a grocery store nearby|cửa hàng tạp hóa gần đây
boutique|n|buːˈtiːk|cửa hàng thời trang nhỏ|open a small boutique|mở một cửa hàng thời trang nhỏ
inventory|n|ˈɪnvəntɔːri|hàng tồn kho|check the inventory|kiểm tra hàng tồn kho
variety|n|vəˈraɪəti|sự đa dạng|a wide variety of colors|rất nhiều màu sắc
option|n|ˈɑːpʃn|lựa chọn|choose another option|chọn một phương án khác
replacement|n|rɪˈpleɪsmənt|hàng đổi, vật thay thế|send a replacement part|gửi linh kiện thay thế
defect|n|ˈdiːfekt|lỗi sản phẩm|find a defect in the product|phát hiện lỗi ở sản phẩm
defective|adj|dɪˈfektɪv|bị lỗi|return a defective item|trả lại món hàng bị lỗi
loyal|adj|ˈlɔɪəl|trung thành|reward loyal customers|tặng thưởng khách hàng trung thành
exclusive|adj|ɪkˈskluːsɪv|độc quyền, dành riêng|an exclusive offer for members|ưu đãi dành riêng cho hội viên
premium|adj|ˈpriːmiəm|cao cấp|a premium account|tài khoản cao cấp
rental|n|ˈrentl|việc thuê, đồ thuê|a car rental company|công ty cho thuê xe
beverage|n|ˈbevərɪdʒ|đồ uống|order a cold beverage|gọi một đồ uống lạnh
snack|n|snæk|đồ ăn nhẹ|bring a snack to work|mang đồ ăn nhẹ đi làm
recipe|n|ˈresəpi|công thức nấu ăn|follow a simple recipe|làm theo một công thức đơn giản
organic|adj|ɔːrˈɡænɪk|hữu cơ|buy organic vegetables|mua rau hữu cơ
subscription|n|səbˈskrɪpʃn|gói đăng ký dài hạn|renew a magazine subscription|gia hạn đặt mua tạp chí
membership|n|ˈmembərʃɪp|tư cách hội viên|apply for a gym membership|đăng ký hội viên phòng tập

#xwork|Công việc và tuyển dụng
candidate|n|ˈkændɪdət|ứng viên|interview a job candidate|phỏng vấn một ứng viên
resume|n|ˈrezəmeɪ|sơ yếu lý lịch|send your resume by e-mail|gửi sơ yếu lý lịch qua e-mail
intern|n|ˈɪntɜːrn|thực tập sinh|hire a summer intern|tuyển một thực tập sinh mùa hè
internship|n|ˈɪntɜːrnʃɪp|kỳ thực tập|complete a paid internship|hoàn thành kỳ thực tập có lương
degree|n|dɪˈɡriː|bằng cấp|a degree in business|bằng về kinh doanh
scholarship|n|ˈskɑːlərʃɪp|học bổng|win a scholarship|giành được học bổng
knowledge|n|ˈnɑːlɪdʒ|kiến thức|have good knowledge of the market|hiểu biết tốt về thị trường
leadership|n|ˈliːdərʃɪp|khả năng lãnh đạo|show strong leadership|thể hiện khả năng lãnh đạo tốt
coordinator|n|koʊˈɔːrdɪneɪtər|điều phối viên|contact the event coordinator|liên hệ điều phối viên sự kiện
instructor|n|ɪnˈstrʌktər|người hướng dẫn|a yoga instructor|người dạy yoga
executive|n|ɪɡˈzekjətɪv|giám đốc điều hành, lãnh đạo|meet with a senior executive|gặp một lãnh đạo cấp cao
workplace|n|ˈwɜːrkpleɪs|nơi làm việc|safety in the workplace|an toàn tại nơi làm việc
senior|adj|ˈsiːniər|cấp cao, lâu năm|a senior manager|quản lý cấp cao
former|adj|ˈfɔːrmər|cũ, trước đây|call a former employer|gọi cho sếp cũ
eligible|adj|ˈelɪdʒəbl|đủ điều kiện|be eligible for a bonus|đủ điều kiện nhận thưởng
dedicated|adj|ˈdedɪkeɪtɪd|tận tâm|a dedicated team|một đội ngũ tận tâm
temporary|adj|ˈtempəreri|tạm thời|hire temporary workers|tuyển lao động thời vụ
committed|adj|kəˈmɪtɪd|cam kết, tận tụy|be committed to quality|cam kết về chất lượng
confidence|n|ˈkɑːnfɪdəns|sự tự tin, sự tin tưởng|speak with confidence|nói một cách tự tin
communication|n|kəˌmjuːnɪˈkeɪʃn|giao tiếp|good communication skills|kỹ năng giao tiếp tốt
achieve|v|əˈtʃiːv|đạt được|achieve a sales goal|đạt mục tiêu bán hàng
encourage|v|ɪnˈkɜːrɪdʒ|khuyến khích|encourage staff to share ideas|khuyến khích nhân viên chia sẻ ý tưởng
recognize|v|ˈrekəɡnaɪz|công nhận, nhận ra|recognize hard work|ghi nhận sự chăm chỉ
assistance|n|əˈsɪstəns|sự giúp đỡ|ask for assistance|nhờ giúp đỡ

#xbiz|Kinh doanh và phát triển
industry|n|ˈɪndəstri|ngành|work in the travel industry|làm trong ngành du lịch
industrial|adj|ɪnˈdʌstriəl|thuộc công nghiệp|an industrial area|khu công nghiệp
manufacturer|n|ˌmænjuˈfæktʃərər|nhà sản xuất|a leading car manufacturer|nhà sản xuất ô tô hàng đầu
manufacturing|n|ˌmænjuˈfæktʃərɪŋ|ngành sản xuất|a manufacturing plant|nhà máy sản xuất
production|n|prəˈdʌkʃn|sự sản xuất|increase production this year|tăng sản lượng trong năm nay
produce|v|prəˈduːs|sản xuất|produce high-quality furniture|sản xuất đồ nội thất chất lượng cao
operation|n|ˌɑːpəˈreɪʃn|hoạt động, vận hành|begin operation in May|bắt đầu hoạt động vào tháng Năm
corporate|adj|ˈkɔːrpərət|thuộc công ty|visit the corporate office|đến văn phòng công ty
franchise|n|ˈfræntʃaɪz|nhượng quyền kinh doanh|own a coffee franchise|sở hữu một cửa hàng cà phê nhượng quyền
branch|n|bræntʃ|chi nhánh|open a new branch|mở chi nhánh mới
expand|v|ɪkˈspænd|mở rộng|expand into new markets|mở rộng sang thị trường mới
develop|v|dɪˈveləp|phát triển|develop a new product|phát triển sản phẩm mới
development|n|dɪˈveləpmənt|sự phát triển|support local development|hỗ trợ phát triển địa phương
improve|v|ɪmˈpruːv|cải thiện|improve customer service|cải thiện dịch vụ khách hàng
strategy|n|ˈstrætədʒi|chiến lược|a new marketing strategy|chiến lược tiếp thị mới
goal|n|ɡoʊl|mục tiêu|set a clear goal|đặt mục tiêu rõ ràng
success|n|səkˈses|thành công|the key to success|chìa khóa thành công
progress|n|ˈprɑːɡres|tiến độ, tiến bộ|make steady progress|tiến bộ đều đặn
proposal|n|prəˈpoʊzl|bản đề xuất|submit a written proposal|nộp bản đề xuất bằng văn bản
potential|adj|pəˈtenʃl|tiềm năng|meet a potential client|gặp khách hàng tiềm năng
advantage|n|ədˈvæntɪdʒ|lợi thế|take advantage of the sale|tận dụng đợt giảm giá
transition|n|trænˈzɪʃn|sự chuyển đổi|a smooth transition to new software|chuyển sang phần mềm mới suôn sẻ
technology|n|tekˈnɑːlədʒi|công nghệ|invest in new technology|đầu tư vào công nghệ mới
resource|n|ˈriːsɔːrs|nguồn lực, tài nguyên|a useful online resource|nguồn tài liệu hữu ích trên mạng

#xmoney|Tiền và quyền lợi
financial|adj|faɪˈnænʃl|thuộc tài chính|get financial advice|nhận tư vấn tài chính
fund|n|fʌnd|quỹ|set up an emergency fund|lập quỹ khẩn cấp
funding|n|ˈfʌndɪŋ|nguồn tài trợ|receive funding from the city|nhận tài trợ từ thành phố
donation|n|doʊˈneɪʃn|khoản quyên góp|make a small donation|quyên góp một khoản nhỏ
benefit|n|ˈbenɪfɪt|lợi ích, phúc lợi|a benefit of membership|một lợi ích của hội viên
coverage|n|ˈkʌvərɪdʒ|phạm vi bảo hiểm|full insurance coverage|bảo hiểm toàn phần
overdraft|n|ˈoʊvərdræft|rút quá số dư|pay an overdraft fee|trả phí rút quá số dư
property|n|ˈprɑːpərti|tài sản, bất động sản|sell a property downtown|bán bất động sản ở trung tâm
estate|n|ɪˈsteɪt|bất động sản, khu đất|a real estate agent|nhân viên môi giới nhà đất
agent|n|ˈeɪdʒənt|đại lý, nhân viên đại diện|talk to a travel agent|nói chuyện với nhân viên đại lý du lịch
owner|n|ˈoʊnər|chủ sở hữu|the owner of the restaurant|chủ nhà hàng
valuable|adj|ˈvæljuəbl|có giá trị|leave valuable items at home|để đồ có giá trị ở nhà
limited|adj|ˈlɪmɪtɪd|có hạn|for a limited time only|chỉ trong thời gian có hạn
additional|adj|əˈdɪʃənl|thêm, bổ sung|pay an additional fee|trả thêm phí

#xmail|Thông báo và thư từ
announce|v|əˈnaʊns|thông báo, công bố|announce a new policy|công bố chính sách mới
announcement|n|əˈnaʊnsmənt|thông báo|make an important announcement|đưa ra một thông báo quan trọng
notice|n|ˈnoʊtɪs|thông báo, tờ thông báo|read the notice on the door|đọc thông báo trên cửa
notify|v|ˈnoʊtɪfaɪ|báo cho biết|notify us of any changes|báo cho chúng tôi nếu có thay đổi
inform|v|ɪnˈfɔːrm|báo tin, cho biết|inform customers by e-mail|báo cho khách hàng qua e-mail
inquire|v|ɪnˈkwaɪər|hỏi thông tin|inquire about the price|hỏi về giá
indicate|v|ˈɪndɪkeɪt|cho thấy, nêu rõ|indicate your choice on the form|ghi rõ lựa chọn của bạn trong đơn
mention|v|ˈmenʃn|đề cập, nhắc đến|mention the problem in an e-mail|nhắc đến vấn đề trong e-mail
suggest|v|səˈdʒest|gợi ý, cho thấy|suggest a better time|gợi ý thời gian phù hợp hơn
suggestion|n|səˈdʒestʃən|lời gợi ý|make a helpful suggestion|đưa ra một gợi ý có ích
response|n|rɪˈspɑːns|phản hồi|wait for a response|chờ phản hồi
recipient|n|rɪˈsɪpiənt|người nhận|the recipient of the package|người nhận gói hàng
receive|v|rɪˈsiːv|nhận được|receive a letter|nhận được một lá thư
appreciate|v|əˈpriːʃieɪt|trân trọng, biết ơn|appreciate your help|cảm kích sự giúp đỡ của bạn
regret|v|rɪˈɡret|lấy làm tiếc|regret the mistake|lấy làm tiếc về sai sót
inconvenience|n|ˌɪnkənˈviːniəns|sự bất tiện|apologize for the inconvenience|xin lỗi vì sự bất tiện
hesitate|v|ˈhezɪteɪt|do dự, ngần ngại|do not hesitate to call|đừng ngại gọi điện
concern|n|kənˈsɜːrn|mối lo ngại|raise a safety concern|nêu lo ngại về an toàn
attention|n|əˈtenʃn|sự chú ý|pay attention to the details|chú ý đến chi tiết
newsletter|n|ˈnuːzletər|bản tin|sign up for our newsletter|đăng ký nhận bản tin
flyer|n|ˈflaɪər|tờ rơi|hand out a flyer|phát tờ rơi
edition|n|ɪˈdɪʃn|ấn bản, số báo|the latest edition of the guide|ấn bản mới nhất của sách hướng dẫn
paragraph|n|ˈpærəɡræf|đoạn văn|read the second paragraph|đọc đoạn văn thứ hai
purpose|n|ˈpɜːrpəs|mục đích|the purpose of this e-mail|mục đích của e-mail này

#xrule|Quy định và an toàn
policy|n|ˈpɑːləsi|chính sách|explain the return policy|giải thích chính sách trả hàng
standard|n|ˈstændərd|tiêu chuẩn|a high safety standard|tiêu chuẩn an toàn cao
violation|n|ˌvaɪəˈleɪʃn|sự vi phạm|a violation of the rules|vi phạm quy định
instruction|n|ɪnˈstrʌkʃn|chỉ dẫn|follow every instruction carefully|làm theo mọi chỉ dẫn cẩn thận
manual|n|ˈmænjuəl|sách hướng dẫn sử dụng|read the user manual|đọc sách hướng dẫn sử dụng
security|n|sɪˈkjʊrəti|an ninh|a security guard|nhân viên bảo vệ
secure|adj|sɪˈkjʊr|an toàn, chắc chắn|keep files in a secure place|giữ hồ sơ ở nơi an toàn
access|n|ˈækses|quyền vào, truy cập|have access to the building|được phép vào tòa nhà
allow|v|əˈlaʊ|cho phép|allow visitors to take photos|cho phép khách chụp ảnh
approve|v|əˈpruːv|phê duyệt|approve the budget|phê duyệt ngân sách
avoid|v|əˈvɔɪd|tránh|avoid heavy traffic|tránh kẹt xe
ensure|v|ɪnˈʃʊr|đảm bảo|ensure the safety of guests|đảm bảo an toàn cho khách
damage|n|ˈdæmɪdʒ|thiệt hại, hư hỏng|report any damage|báo mọi hư hỏng
incorrect|adj|ˌɪnkəˈrekt|không đúng|an incorrect address|địa chỉ sai
necessary|adj|ˈnesəseri|cần thiết|take the necessary steps|thực hiện các bước cần thiết
essential|adj|ɪˈsenʃl|thiết yếu|an essential part of the job|phần thiết yếu của công việc
effective|adj|ɪˈfektɪv|hiệu quả, có hiệu lực|find an effective solution|tìm giải pháp hiệu quả
accept|v|əkˈsept|chấp nhận|accept credit cards|nhận thẻ tín dụng

#xplace|Địa điểm và cộng đồng
location|n|loʊˈkeɪʃn|địa điểm, vị trí|move to a new location|chuyển đến địa điểm mới
locate|v|ˈloʊkeɪt|xác định vị trí, tìm ra|locate the nearest store|tìm cửa hàng gần nhất
facility|n|fəˈsɪləti|cơ sở, tiện ích|tour the storage facility|tham quan cơ sở lưu kho
premises|n|ˈpremɪsɪz|khuôn viên, cơ sở|no smoking on the premises|cấm hút thuốc trong khuôn viên
community|n|kəˈmjuːnəti|cộng đồng|help the local community|giúp đỡ cộng đồng địa phương
resident|n|ˈrezɪdənt|cư dân|a resident of the building|cư dân của tòa nhà
citizen|n|ˈsɪtɪzn|công dân|a senior citizen discount|giảm giá cho người cao tuổi
mayor|n|ˈmeɪər|thị trưởng|a speech by the mayor|bài phát biểu của thị trưởng
volunteer|n|ˌvɑːlənˈtɪr|tình nguyện viên|work as a volunteer|làm tình nguyện viên
rural|adj|ˈrʊrəl|thuộc nông thôn|live in a rural area|sống ở vùng nông thôn
outdoor|adj|ˈaʊtdɔːr|ngoài trời|an outdoor concert|buổi hòa nhạc ngoài trời
route|n|ruːt|tuyến đường|take a different route|đi tuyến đường khác
energy|n|ˈenərdʒi|năng lượng|save energy at home|tiết kiệm năng lượng ở nhà
environment|n|ɪnˈvaɪrənmənt|môi trường|protect the environment|bảo vệ môi trường
environmental|adj|ɪnˌvaɪrənˈmentl|thuộc môi trường|solve environmental problems|giải quyết các vấn đề môi trường
waste|n|weɪst|rác thải, sự lãng phí|reduce plastic waste|giảm rác thải nhựa
furniture|n|ˈfɜːrnɪtʃər|đồ nội thất|buy office furniture|mua nội thất văn phòng
accommodate|v|əˈkɑːmədeɪt|chứa được, đáp ứng|accommodate up to 200 guests|chứa được tối đa 200 khách

#xverb|Động từ hay gặp khác
provide|v|prəˈvaɪd|cung cấp|provide free parking|cung cấp chỗ đậu xe miễn phí
include|v|ɪnˈkluːd|bao gồm|include breakfast in the price|bao gồm bữa sáng trong giá
complete|v|kəmˈpliːt|hoàn thành, điền đầy đủ|complete the form|điền đầy đủ mẫu đơn
continue|v|kənˈtɪnjuː|tiếp tục|continue the discussion tomorrow|tiếp tục thảo luận vào ngày mai
prepare|v|prɪˈper|chuẩn bị|prepare for a presentation|chuẩn bị cho bài thuyết trình
create|v|kriˈeɪt|tạo ra|create a new account|tạo tài khoản mới
introduce|v|ˌɪntrəˈduːs|giới thiệu|introduce a new model|giới thiệu mẫu mới
invite|v|ɪnˈvaɪt|mời|invite guests to the party|mời khách đến dự tiệc
serve|v|sɜːrv|phục vụ|serve lunch until two|phục vụ bữa trưa đến hai giờ
expect|v|ɪkˈspekt|mong đợi, dự kiến|expect a large crowd|dự kiến có đông người
happen|v|ˈhæpən|xảy ra|happen every year|xảy ra hằng năm
belong|v|bɪˈlɔːŋ|thuộc về|belong to the company|thuộc về công ty
discover|v|dɪˈskʌvər|phát hiện|discover a problem|phát hiện một vấn đề
print|v|prɪnt|in|print two copies|in hai bản
feature|n|ˈfiːtʃər|tính năng, đặc điểm|a useful feature of the app|một tính năng hữu ích của ứng dụng

#xadj|Tính từ hay gặp khác
upcoming|adj|ˈʌpkʌmɪŋ|sắp tới|an upcoming event|sự kiện sắp tới
current|adj|ˈkɜːrənt|hiện tại|the current schedule|lịch trình hiện tại
recent|adj|ˈriːsnt|gần đây|a recent survey|một khảo sát gần đây
various|adj|ˈveriəs|nhiều loại khác nhau|for various reasons|vì nhiều lý do khác nhau
regular|adj|ˈreɡjələr|thường xuyên, thông thường|during regular business hours|trong giờ làm việc thông thường
frequent|adj|ˈfriːkwənt|thường xuyên|a frequent flyer program|chương trình khách bay thường xuyên
original|adj|əˈrɪdʒənl|gốc, ban đầu|keep the original receipt|giữ hóa đơn gốc
entire|adj|ɪnˈtaɪər|toàn bộ|the entire staff|toàn bộ nhân viên
specific|adj|spəˈsɪfɪk|cụ thể|give a specific date|đưa ra ngày cụ thể
major|adj|ˈmeɪdʒər|lớn, quan trọng|a major change|một thay đổi lớn
extensive|adj|ɪkˈstensɪv|rộng, nhiều|have extensive experience|có nhiều kinh nghiệm
efficient|adj|ɪˈfɪʃnt|hiệu quả, năng suất|an efficient way to work|cách làm việc hiệu quả
convenient|adj|kənˈviːniənt|thuận tiện|a convenient time to meet|thời gian thuận tiện để gặp
digital|adj|ˈdɪdʒɪtl|kỹ thuật số|a digital camera|máy ảnh kỹ thuật số
certain|adj|ˈsɜːrtn|nhất định, chắc chắn|at a certain time|vào một thời điểm nhất định

#xlink|Trạng từ và từ nối
currently|adv|ˈkɜːrəntli|hiện tại|be currently out of stock|hiện đang hết hàng
immediately|adv|ɪˈmiːdiətli|ngay lập tức|reply immediately|trả lời ngay lập tức
directly|adv|dəˈrektli|trực tiếp|contact the manager directly|liên hệ trực tiếp với quản lý
easily|adv|ˈiːzəli|một cách dễ dàng|find the office easily|dễ dàng tìm thấy văn phòng
exclusively|adv|ɪkˈskluːsɪvli|chỉ dành riêng|available exclusively online|chỉ có bán trên mạng
originally|adv|əˈrɪdʒənəli|ban đầu|as originally planned|như kế hoạch ban đầu
already|adv|ɔːlˈredi|đã, rồi|have already left|đã đi rồi
instead|adv|ɪnˈsted|thay vào đó|take the train instead|đi tàu thay vào đó
further|adj|ˈfɜːrðər|thêm nữa|for further information|để biết thêm thông tin
although|conj|ɔːlˈðoʊ|mặc dù|although it was raining|mặc dù trời đang mưa
while|conj|waɪl|trong khi|while you are waiting|trong khi bạn chờ
since|conj|sɪns|từ khi, vì|since last January|từ tháng Một năm ngoái
except|prep|ɪkˈsept|ngoại trừ|every day except Sunday|mọi ngày trừ Chủ nhật
among|prep|əˈmʌŋ|trong số, giữa|popular among students|được sinh viên ưa thích
between|prep|bɪˈtwiːn|giữa (hai thứ)|between nine and five|từ chín giờ đến năm giờ
throughout|prep|θruːˈaʊt|suốt, khắp|throughout the year|suốt cả năm
including|prep|ɪnˈkluːdɪŋ|bao gồm|including tax and service|bao gồm thuế và phí phục vụ
toward|prep|tɔːrd|về phía|walk toward the exit|đi về phía lối ra
`;
{
  let topic='',n=WORDS.length;
  EXAM_WORDS_RAW.trim().split('\n').forEach(line=>{
    if(!line.trim())return;
    const f=line.split('|');
    if(line[0]==='#'){topic=f[0].slice(1);TOPICS[topic]={vi:f[1],word:true};return}
    CHUNKS.push({id:'x-'+f[0],n:++n,hot:true,topic,pos:f[1],p:f[0],ipa:f[2],vi:f[3],k:f[0],ex:{en:f[4],vi:f[5]},lv:1});
  });
}

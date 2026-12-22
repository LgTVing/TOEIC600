/* Từ vựng đợt 5: 120 từ hợp TOEIC chọn từ Business Service List 1.2 (Browne, Culligan; CC BY-SA 4.0), chia 4 chủ đề.
 * Nghĩa và câu ví dụ tự soạn. Mỗi dòng: từ|loại|nghĩa|ví dụ. Nạp sau words4.js vì thêm vào T.groups. */
(function (T) {
  const at = T.topics.length;
  const add = (name, s) => T.topics.push({ name, words: s.trim().split('\n') });
  add('Kinh doanh: Thị trường và cạnh tranh', `
benchmark|n|chuẩn để so sánh|We use last year's sales as a benchmark.
competitiveness|n|sức cạnh tranh|Lower costs will improve our competitiveness.
slogan|n|khẩu hiệu quảng cáo|The new slogan is short and easy to remember.
marketer|n|người làm tiếp thị|A good marketer listens to customers.
marketplace|n|thị trường, nơi mua bán|Our products are sold on an online marketplace.
niche|n|thị trường ngách|The shop found a niche selling handmade bags.
mainstream|adj|phổ biến, chính thống|Electric cars are now a mainstream choice.
differentiate|v|tạo sự khác biệt, phân biệt|Good service helps differentiate us from our rivals.
outperform|v|vượt trội hơn|The new model continues to outperform the old one.
demographic|n|nhóm khách hàng theo tuổi, giới...|Young parents are our main demographic.
endorse|v|ủng hộ; làm gương mặt quảng cáo|A famous runner agreed to endorse our shoes.
endorsement|n|sự ủng hộ, sự chứng thực|The product received an endorsement from doctors.
newcomer|n|người mới, công ty mới vào|The company is a newcomer to the food industry.
wholesaler|n|nhà bán buôn, bán sỉ|We buy our coffee directly from a wholesaler.
importer|n|nhà nhập khẩu|The firm is the largest importer of Italian furniture.
exporter|n|nhà xuất khẩu|Vietnam is a major exporter of coffee.
sponsorship|n|sự tài trợ|The festival depends on sponsorship from local firms.
breakthrough|n|bước đột phá|The new battery is a real breakthrough.
surge|n|sự tăng vọt|There was a surge in orders before the holiday.
slump|n|sự sụt giảm mạnh|The store closed after a slump in sales.
rebound|v|hồi phục, tăng trở lại|Analysts expect sales to rebound next year.
thrive|v|phát triển mạnh|Small shops can thrive in this neighborhood.
flourish|v|phát triển thịnh vượng|Tourism began to flourish after the airport opened.
profitability|n|khả năng sinh lời|The manager wants to increase the store's profitability.
retention|n|việc giữ chân (khách, nhân viên)|Better training has improved staff retention.
enlarge|v|mở rộng, phóng to|They plan to enlarge the parking area.
overhaul|v|cải tổ, đại tu|The airline will overhaul its booking system.
headline|n|tiêu đề, dòng tít|The headline should catch the reader's attention.
distinctive|adj|đặc trưng, dễ nhận ra|The brand is known for its distinctive red boxes.
modest|adj|vừa phải, khiêm tốn|The company reported a modest increase in profit.`);
  add('Kinh doanh: Vay, thuê và hợp đồng', `
lawsuit|n|vụ kiện|The two companies settled the lawsuit last month.
taxpayer|n|người nộp thuế|Every taxpayer must file a return by April.
borrower|n|người vay|The borrower has five years to pay back the loan.
lender|n|bên cho vay|Ask your lender about lower interest rates.
insurer|n|công ty bảo hiểm|The insurer agreed to pay for the damage.
policyholder|n|người mua bảo hiểm|Each policyholder will receive a new card by mail.
refinance|v|vay lại để trả khoản vay cũ|They decided to refinance the loan at a lower rate.
repay|v|trả lại (tiền)|The firm must repay the money within two years.
repayment|n|sự trả nợ, khoản trả nợ|The first repayment is due on March 1.
installment|n|khoản trả góp, trả từng đợt|You can pay for the sofa in monthly installments.
payout|n|khoản tiền chi trả|Each worker received a payout from the bonus fund.
deductible|adj|được khấu trừ|Travel costs for work are tax deductible.
taxable|adj|phải chịu thuế|Gifts under fifty dollars are not taxable.
levy|v|thu, đánh (thuế, phí)|The city plans to levy a fee on plastic bags.
ledger|n|sổ cái kế toán|Please record every payment in the ledger.
shortfall|n|khoản thiếu hụt|We must cover a budget shortfall this year.
fluctuation|n|sự dao động|A small fluctuation in price is normal.
allowance|n|khoản trợ cấp, phụ cấp|Staff receive a daily meal allowance on business trips.
lessor|n|bên cho thuê|The lessor is responsible for major repairs.
lessee|n|bên thuê|The lessee must keep the property clean.
negotiable|adj|có thể thương lượng|The salary for this position is negotiable.
negotiator|n|người đàm phán|Ms. Park is a skilled negotiator.
clarity|n|sự rõ ràng|Please rewrite this section for clarity.
validity|n|hiệu lực, tính hợp lệ|The validity of the ticket is ninety days.
declaration|n|tờ khai, lời tuyên bố|Passengers must complete a customs declaration.
bidder|n|bên dự thầu, người trả giá|The contract will go to the lowest bidder.
contractual|adj|thuộc về hợp đồng|We have a contractual duty to finish by June.
legally|adv|về mặt pháp luật|The agreement is legally binding.
underestimate|v|đánh giá thấp, ước tính thiếu|Do not underestimate the cost of moving.
consolidate|v|gộp lại, hợp nhất|We will consolidate the two orders into one shipment.`);
  add('Kinh doanh: Con người và cách làm việc', `
stakeholder|n|bên liên quan|Every stakeholder was invited to the meeting.
deputy|adj|phó|Mr. Cole was named deputy manager in May.
predecessor|n|người tiền nhiệm|The new director thanked her predecessor.
practitioner|n|người hành nghề|She is a legal practitioner with twenty years of experience.
contributor|n|người đóng góp, cộng tác viên|He is a regular contributor to the company blog.
investigator|n|điều tra viên|An investigator will look into the accident.
spokesman|n|người phát ngôn (nam)|A company spokesman confirmed the news.
supervision|n|sự giám sát|Interns work under the supervision of a manager.
supervisory|adj|thuộc về giám sát|This is her first supervisory role.
credential|n|bằng cấp, chứng nhận năng lực|A teaching certificate is a useful credential.
credibility|n|sự đáng tin, uy tín|False advertising hurts a company's credibility.
diligence|n|sự chăm chỉ, cẩn thận|Her diligence was rewarded with a promotion.
competence|n|năng lực|The test measures your competence in English.
optimism|n|sự lạc quan|There is optimism about next year's sales.
privacy|n|sự riêng tư|We respect the privacy of our customers.
reluctance|n|sự miễn cưỡng, do dự|He showed some reluctance to change jobs.
misunderstand|v|hiểu lầm|Please ask questions if you misunderstand the rules.
empower|v|trao quyền|Good managers empower their teams to make decisions.
strive|v|nỗ lực, phấn đấu|We strive to answer every call within a minute.
persist|v|kéo dài, vẫn còn|If the problems persist, call a technician.
enrich|v|làm phong phú|Travel can enrich your life.
restructure|v|tái cơ cấu|The company will restructure its sales department.
outsource|v|thuê ngoài|Many firms outsource their cleaning services.
commence|v|bắt đầu (trang trọng)|Construction will commence on Monday.
constructive|adj|mang tính xây dựng|Thank you for your constructive comments.
cooperative|adj|hợp tác, sẵn lòng giúp|The hotel staff were friendly and cooperative.
sensible|adj|hợp lý, khôn ngoan|Booking early is a sensible idea.
skeptical|adj|hoài nghi|Some investors were skeptical about the plan.
entrepreneurial|adj|có tinh thần khởi nghiệp|The award honors young people with entrepreneurial skills.
respective|adj|tương ứng, của riêng từng người|After lunch, the staff returned to their respective offices.`);
  add('Kinh doanh: Vận hành và môi trường', `
batch|n|mẻ, lô hàng|The first batch of cookies sold out in an hour.
blend|n|hỗn hợp pha trộn|This jacket is made from a blend of wool and silk.
broadband|n|mạng băng thông rộng|Every room has free broadband Internet.
bundle|n|gói gồm nhiều món|The phone and case are sold as a bundle.
conservation|n|sự bảo tồn, tiết kiệm|The poster is about water conservation.
copper|n|đồng (kim loại)|The old pipes are made of copper.
cotton|n|vải bông, cotton|Our shirts are made of organic cotton.
detection|n|sự phát hiện|Early detection of problems saves money.
deploy|v|triển khai|We will deploy the new software next week.
disposable|adj|dùng một lần|The cafe no longer offers disposable cups.
enhancement|n|sự cải tiến, nâng cấp|The latest enhancement makes the app faster.
grid|n|mạng lưới (điện), ô lưới|The solar panels are connected to the power grid.
hub|n|trung tâm, đầu mối|The city is a transportation hub.
hurdle|n|trở ngại|Getting a permit was the biggest hurdle.
inadequate|adj|không đủ, không đạt|The lighting in the garage is inadequate.
incorrect|adj|không đúng|The address on the package was incorrect.
inefficiency|n|sự kém hiệu quả|The report points out inefficiency in the warehouse.
logistics|n|hậu cần, kho vận|Mr. Sousa handles the logistics for our events.
milestone|n|cột mốc quan trọng|Selling a million units was a milestone for us.
minimal|adj|rất ít, tối thiểu|The repairs caused minimal delay.
obstacle|n|chướng ngại, trở ngại|The high rent is an obstacle to opening a shop here.
optimize|v|tối ưu hóa|This tool helps drivers optimize their routes.
prevention|n|sự phòng ngừa|All staff attended a class on fire prevention.
renewable|adj|tái tạo được|The factory runs on renewable energy.
safeguard|v|bảo vệ|Strong passwords safeguard your personal data.
setup|n|việc lắp đặt, cách bố trí|The setup of the booth takes about two hours.
sustainability|n|sự bền vững|The company publishes a yearly sustainability report.
template|n|mẫu có sẵn|Please use this template for all invoices.
textile|n|hàng dệt, vải|The textile factory employs three hundred people.
worksheet|n|phiếu bài tập, bảng tính|Fill in the worksheet before the training session.`);
  T.groups[1][1].push(at); T.groups[3][1].push(at + 1); T.groups[0][1].push(at + 2); T.groups[4][1].push(at + 3);
})(window.TOEIC);

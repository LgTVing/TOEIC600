/* Từ vựng đợt 4: 4 chủ đề kinh doanh chọn từ Business Service List 1.2 (Browne, Culligan; CC BY-SA 4.0),
 * thêm cụm động từ và cụm từ cố định. Nghĩa và câu ví dụ tự soạn. Mỗi dòng: từ|loại|nghĩa|ví dụ */
(function (T) {
  const add = (name, s) => T.topics.push({ name, words: s.trim().split('\n') });
  add('Kinh doanh: Chiến lược và quản trị', `
infrastructure|n|cơ sở hạ tầng|The city is investing in new transport infrastructure.
objection|n|sự phản đối|If there is no objection, we will vote now.
alliance|n|liên minh|The two airlines formed an alliance last year.
subsidiary|n|công ty con|The firm opened a subsidiary in Singapore.
consolidation|n|sự hợp nhất|The consolidation of the two offices will save money.
reorganization|n|sự tái cơ cấu|Several roles changed after the reorganization.
hierarchy|n|hệ thống cấp bậc|The company has a simple management hierarchy.
successor|n|người kế nhiệm|The board is looking for a successor to Mr. Hall.
delegation|n|phái đoàn; sự giao việc|A delegation from Japan will visit the plant.
coordination|n|sự phối hợp|Good coordination between teams prevents delays.
integration|n|sự tích hợp|The integration of the two systems took six months.
likelihood|n|khả năng xảy ra|There is little likelihood of a delay.
scenario|n|kịch bản, tình huống|In the worst scenario, we would lose one client.
consensus|n|sự đồng thuận|The committee finally reached a consensus.
momentum|n|đà, động lực|Sales gained momentum after the holiday.
feasible|adj|khả thi|The engineers say the plan is feasible.
viable|adj|có thể thành công|We need a viable solution by Friday.
sustainable|adj|bền vững|The hotel uses sustainable building materials.
ambition|n|tham vọng, hoài bão|Her ambition is to run her own company.
pioneer|n|người tiên phong|He is a pioneer in online banking.
initiate|v|khởi xướng, bắt đầu|We will initiate the project next month.
widespread|adj|lan rộng, phổ biến|There is widespread support for the new policy.
diverse|adj|đa dạng|We serve a diverse group of customers.
straightforward|adj|đơn giản, dễ hiểu|The application process is straightforward.
autonomy|n|quyền tự chủ|Branch managers have a lot of autonomy.
oversight|n|sự giám sát; sơ suất|The error was a simple oversight.`);
  add('Kinh doanh: Pháp lý và tuân thủ', `
liable|adj|chịu trách nhiệm pháp lý|The store is not liable for lost items.
breach|n|sự vi phạm|A breach of contract may lead to a fine.
jurisdiction|n|thẩm quyền|This case is outside the court's jurisdiction.
enforcement|n|sự thực thi|Strict enforcement of the rules reduced accidents.
amend|v|sửa đổi (văn bản)|Both parties agreed to amend the contract.
default|n|sự không trả được nợ; mặc định|The loan is now in default.
fraud|n|sự gian lận|The bank called me about possible fraud.
negligence|n|sự bất cẩn|The accident was caused by negligence.
litigation|n|việc kiện tụng|Both companies want to avoid litigation.
arbitration|n|sự phân xử qua trọng tài|The dispute was settled through arbitration.
disclosure|n|sự công bố, tiết lộ|The law requires full disclosure of all fees.
exempt|adj|được miễn|Students are exempt from the entrance fee.
compulsory|adj|bắt buộc|Attendance at the safety training is compulsory.
mandate|n|chỉ thị; nhiệm vụ được giao|The agency has a mandate to protect consumers.
accountability|n|trách nhiệm giải trình|The new rules improve accountability in the office.
integrity|n|sự chính trực|She is respected for her honesty and integrity.
ethical|adj|có đạo đức|We only buy from ethical suppliers.
legitimate|adj|hợp pháp, chính đáng|Make sure that the Web site is legitimate.
confidentiality|n|sự bảo mật|All staff must sign a confidentiality agreement.
pending|adj|đang chờ xử lý|Your application is still pending.
explicit|adj|rõ ràng|You need explicit permission to take photos here.
remedy|n|biện pháp khắc phục|The simplest remedy is to replace the cable.
warrant|v|xứng đáng, đòi hỏi|These results warrant further study.
allegedly|adv|được cho là|He allegedly copied the design.`);
  add('Kinh doanh: Đầu tư và thuế', `
surplus|n|số dư, thặng dư|The company reported a budget surplus this year.
allocation|n|sự phân bổ|The allocation of funds will be discussed today.
equity|n|vốn chủ sở hữu|Investors received equity in the new company.
collateral|n|tài sản thế chấp|The bank asked for collateral on the loan.
creditor|n|chủ nợ|The firm paid its largest creditor in full.
debtor|n|người mắc nợ|The debtor agreed to pay in monthly installments.
depreciation|n|sự khấu hao, mất giá|The report includes depreciation of the vehicles.
valuation|n|sự định giá|We need a professional valuation of the property.
tariff|n|thuế quan|The new tariff will raise the price of imported steel.
taxation|n|hệ thống thuế|She is an expert in international taxation.
subsidy|n|trợ cấp|Farmers receive a subsidy from the government.
commodity|n|hàng hóa cơ bản|Coffee is an important export commodity.
volatile|adj|biến động mạnh|Oil prices have been volatile this month.
marginal|adj|không đáng kể|There was only a marginal increase in profit.
quota|n|chỉ tiêu, hạn ngạch|The sales team met its monthly quota.
quotation|n|báo giá|Please send us a quotation for fifty chairs.
steep|adj|tăng hoặc giảm mạnh; dốc|There was a steep rise in energy costs.
deficit|n|sự thâm hụt|The city is facing a budget deficit.
aggregate|adj|tổng cộng|The aggregate value of the orders was two million dollars.
threshold|n|ngưỡng|Orders above this threshold ship for free.
speculation|n|sự suy đoán, đầu cơ|There is speculation about a merger.
beneficiary|n|người thụ hưởng|Please name a beneficiary on the insurance form.
donor|n|nhà tài trợ, người hiến tặng|An anonymous donor paid for the new library.
scarce|adj|khan hiếm|Skilled workers are scarce in this region.
prosperity|n|sự thịnh vượng|Tourism brought prosperity to the island.
monetary|adj|thuộc tiền tệ|The prize has no monetary value.`);
  add('Kinh doanh: Kỹ thuật và vận hành', `
automation|n|sự tự động hóa|Automation has made the factory much faster.
prototype|n|mẫu thử|The team built a prototype in three weeks.
sensor|n|cảm biến|A sensor turns on the lights automatically.
interface|n|giao diện|The new software has a simple interface.
simulation|n|sự mô phỏng|Pilots train in a flight simulation.
configuration|n|cấu hình, cách bố trí|Check the network configuration before you start.
precision|n|độ chính xác|These parts are made with great precision.
optimal|adj|tối ưu|Store the medicine at the optimal temperature.
robust|adj|vững chắc, mạnh mẽ|The table is robust enough for daily use.
breakdown|n|sự hỏng máy; bảng phân tích chi tiết|A breakdown on the assembly line caused the delay.
wholesale|adj|bán sỉ|We offer wholesale prices to restaurants.
procurement|n|việc mua sắm, thu mua|She works in the procurement department.
crude|adj|thô|The ship was carrying crude oil.
emission|n|khí thải, sự phát thải|The city set a new emission limit for buses.
hybrid|adj|lai, kết hợp|Many employees now follow a hybrid work schedule.
obsolete|adj|lỗi thời|The old machines are now obsolete.
array|n|loạt, dãy đa dạng|The store carries a wide array of tools.
horizontal|adj|nằm ngang|Draw a horizontal line across the page.
vertical|adj|thẳng đứng|The logo has three vertical stripes.
manually|adv|bằng tay, thủ công|You can also open the door manually.
simultaneously|adv|đồng thời|Two teams worked on the problem simultaneously.
continuously|adv|liên tục|The machine can run continuously for ten hours.
forthcoming|adj|sắp tới|Details will appear in our forthcoming catalog.
offshore|adj|ngoài khơi; ở nước ngoài|The company runs an offshore wind farm.`);
  add('Cụm động từ hay gặp', `
turn in|phr v|nộp|You must turn in your report by Friday.
call off|phr v|hủy bỏ|They had to call off the picnic because of rain.
put off|phr v|hoãn lại|We decided to put off the meeting until Monday.
look into|phr v|xem xét, điều tra|Our staff will look into the problem right away.
look over|phr v|xem qua|Could you look over this contract for me?
go over|phr v|xem lại, rà soát|Let's go over the schedule one more time.
carry out|phr v|tiến hành, thực hiện|The team will carry out a customer survey.
take over|phr v|tiếp quản|Ms. Kim will take over the project in May.
take on|phr v|nhận (việc); tuyển|We cannot take on any more clients this month.
hand out|phr v|phân phát|Please hand out the agenda before the meeting.
drop off|phr v|đưa tới, gửi lại|You can drop off the car at the airport.
run out of|phr v|hết, cạn|We are about to run out of printer paper.
catch up on|phr v|làm bù cho kịp|I stayed late to catch up on my work.
cut back on|phr v|cắt giảm|The company plans to cut back on travel costs.
sign up for|phr v|đăng ký|You can sign up for the course online.
fill in for|phr v|làm thay|Can you fill in for Maria on Tuesday?
follow up on|phr v|theo dõi tiếp, nhắc lại|I am calling to follow up on my application.
get back to|phr v|trả lời lại (ai)|I will get back to you by this afternoon.
point out|phr v|chỉ ra|I would like to point out one small mistake.
lay off|phr v|cho nghỉ việc|The factory had to lay off fifty workers.
back up|phr v|sao lưu; ủng hộ|Remember to back up your files every week.
break down|phr v|bị hỏng (máy, xe)|Old copiers often break down.
hold on|phr v|chờ máy, chờ chút|Please hold on while I check your account.
throw away|phr v|vứt đi|Do not throw away your receipt.
try on|phr v|mặc thử|Would you like to try on this jacket?`);
  add('Cụm từ đi với nhau', `
meet a deadline|phr|kịp hạn chót|We worked all weekend to meet a deadline.
make a reservation|phr|đặt chỗ|I would like to make a reservation for four.
place an order|phr|đặt hàng|You can place an order by phone or online.
take inventory|phr|kiểm kê hàng|The store closes early to take inventory.
conduct a survey|phr|làm khảo sát|The town will conduct a survey of local residents.
reach an agreement|phr|đạt được thỏa thuận|The two sides hope to reach an agreement today.
raise funds|phr|gây quỹ|The concert was held to raise funds for the hospital.
attend a conference|phr|dự hội nghị|He flew to Berlin to attend a conference.
submit a proposal|phr|nộp đề xuất|Any employee may submit a proposal.
offer a discount|phr|giảm giá|We offer a discount to senior citizens.
take effect|phr|có hiệu lực|The new policy will take effect on July 1.
take advantage of|phr|tận dụng|Shoppers can take advantage of the summer sale.
keep track of|phr|theo dõi|This app helps you keep track of your expenses.
make an effort|phr|nỗ lực|Please make an effort to arrive on time.
make a profit|phr|có lãi|The café began to make a profit in its second year.
express interest in|phr|bày tỏ quan tâm tới|Several buyers express interest in the house every week.
be eligible for|phr|đủ điều kiện nhận|You may be eligible for a refund.
be responsible for|phr|chịu trách nhiệm về|You will be responsible for training new staff.
be familiar with|phr|quen thuộc với|Applicants should be familiar with the software.
be subject to change|phr|có thể thay đổi|All prices may be subject to change.
on short notice|phr|gấp, báo trước ít|Thank you for coming on short notice.
ahead of schedule|phr|sớm hơn kế hoạch|The bridge was finished ahead of schedule.
behind schedule|phr|chậm tiến độ|The construction is two weeks behind schedule.
free of charge|phr|miễn phí|Parking is free of charge on weekends.
at your convenience|phr|khi bạn thuận tiện|Please call us back at your convenience.
in charge of|phr|phụ trách|Mr. Novak is in charge of the warehouse.
on behalf of|phr|thay mặt|I am writing on behalf of the sales team.
out of stock|phr|hết hàng|This model is currently out of stock.`);
  /* Gom chủ đề thành nhóm để học theo mạch. Số là vị trí chủ đề trong T.topics. */
  T.groups = [
    ['Văn phòng và nhân sự', [0, 24, 12, 27, 1, 13, 25]],
    ['Kinh doanh và tiếp thị', [2, 35, 3, 15]],
    ['Tài chính, kế toán', [4, 14, 29, 37]],
    ['Hợp đồng và pháp lý', [26, 21, 36]],
    ['Sản xuất, kho vận, công nghệ', [7, 16, 28, 20, 38]],
    ['Đi lại, lưu trú, ăn uống', [5, 17, 31, 6, 18, 30]],
    ['Nhà cửa, sức khỏe, giải trí', [8, 19, 9, 32, 33, 34]],
    ['Từ nối, cụm từ, từ dùng chung', [10, 39, 40, 11, 22, 23]]
  ];
})(window.TOEIC);

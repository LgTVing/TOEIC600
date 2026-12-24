/* VNU-TEST tiếng Anh bậc 3, nội dung tự soạn theo định dạng trong Quyết định 3176/QĐ-ĐHNN ngày 06/11/2023.
 * Bài lấy từ tài liệu ôn thi nằm riêng ở vnu-tl.js; bỏ tệp đó ra thì phần này vẫn chạy.
 * Part 11 đến 14 trong app là Part 1 đến 4 của bài đọc VNU. Trong câu hỏi, đáp án đúng luôn viết đầu tiên, app tự xáo thứ tự.
 * Câu đúng sai: viết T hoặc F ở đầu. Từ in đậm trong bài đọc đặt giữa hai dấu sao. */
(function (T) {
  const lines = s => s.trim().split('\n').map(l => l.trim());
  const signs = (pre, s, x) => lines(s).map((l, i) => { const [sign, a, b, c, e] = l.split(' | '); return { id: pre + (i + 1), sign: sign.replace(/ \/ /g, '\n'), q: 'Biển báo hoặc thông báo này có nghĩa là gì?', o: [a, b, c], a: 0, e, ...x }; });
  const cloze = (id, title, text, s, x) => ({ id, title, text: text.trim(), qs: lines(s).map((l, i) => { const [o, e] = l.split(' | '); return { q: 'Chỗ trống [' + (i + 1) + ']', o: o.split(' / '), a: 0, e }; }), ...x });
  const tf = (id, title, text, s, x) => ({ id, title, passages: [text.trim()], qs: lines(s).map(l => { const [k, q, e] = l.split(' | '); return { q, o: ['True', 'False'], a: k === 'T' ? 0 : 1, e, keep: true }; }), ...x });
  const read = (id, title, text, s, x) => ({ id, title, passages: [text.trim()], qs: lines(s).map(l => { const [q, a, b, c, e] = l.split(' | '); return { q, o: [a, b, c], a: 0, e }; }), ...x });
  const E = { bank: true };

  const V = T.vnu = { p11: [], p12: [], p13: [], p14: [], tests: [] };

  /* ---------- luyện tập ---------- */
  V.p11.push(...signs('vs-', `
STAFF ONLY / Beyond this point | Only employees may go past this place. | Employees must not go past this place. | Visitors should wait for staff at this point. | Staff only = chỉ dành cho nhân viên, beyond this point = từ chỗ này trở đi.
KEEP OFF THE GRASS | You must not walk on the grass. | You should cut the grass here. | You can sit on the grass if you like. | Keep off = tránh ra, không bước lên.
OUT OF ORDER / Please use the stairs | The lift is not working at the moment. | The stairs are closed for repairs. | You must wait in line for the lift. | Out of order = bị hỏng. Bảo dùng cầu thang nên thứ bị hỏng là thang máy.
BUY ONE, GET ONE FREE / This weekend only | You pay for one item and receive two until Sunday. | Everything in the shop is free this weekend. | You can buy only one item per person. | Mua 1 tặng 1, chỉ trong cuối tuần này. Không phải mọi thứ đều miễn phí.
NO REFUNDS / without a receipt | You need your receipt to get your money back. | You can never get your money back here. | You will be given a receipt with every refund. | No ... without ... = không có hóa đơn thì không hoàn tiền, tức là có hóa đơn thì được.
CLOSED FOR MAINTENANCE / Reopens Monday 8 a.m. | You can use this place again from Monday morning. | This place is always closed on Mondays. | Repairs will begin on Monday morning. | Closed for maintenance = đóng để bảo trì; reopens Monday = mở lại vào thứ Hai.
CHILDREN UNDER 6 / must be with an adult | Young children cannot come in alone. | Children under six are not allowed in. | Each adult must bring a child. | Trẻ dưới 6 tuổi phải đi cùng người lớn, nghĩa là vẫn được vào, chỉ không được vào một mình.
LIMITED SEATS / Register by 5 May to join | You should sign up no later than 5 May. | The event will take place on 5 May. | You can register from 5 May. | By + ngày = không muộn hơn ngày đó. 5 May là hạn đăng ký, không phải ngày tổ chức.
TICKETS / Available online only | You cannot buy tickets at this place. | Tickets are cheaper on the Internet. | There are no tickets left. | Online only = chỉ có trên mạng, nên không mua trực tiếp được. Biển không nói gì về giá.
PLEASE SWITCH OFF PHONES / during the performance | You should not use your phone while the show is on. | You can take photos during the show. | You must leave your phone at the entrance. | Switch off = tắt máy trong lúc biểu diễn, không yêu cầu gửi lại điện thoại.
ONE BAG PER PASSENGER | Each traveller can take only one bag. | All passengers must have a bag. | Bags are free for each passenger. | One per + người = mỗi người một cái. Đây là giới hạn, không phải bắt buộc phải có.
WET FLOOR / Walk carefully | You could fall here, so take care. | You must not walk here. | Please help to clean the floor. | Wet floor = sàn ướt. Biển cảnh báo đi cẩn thận chứ không cấm đi.
VISITORS / Please report to reception | Guests should go to the front desk first. | Guests should write a report about their visit. | Guests are not welcome in this building. | Report to = đến gặp, đến trình diện tại; không phải viết báo cáo.
OFFER VALID UNTIL FRIDAY / except sale items | Goods that are already reduced are not included. | The offer starts on Friday. | Only sale items are part of the offer. | Except = ngoại trừ, nên hàng đang giảm giá không được áp dụng. Until Friday là ngày kết thúc.`));

  V.p12.push(
    cloze('vc-1', 'Cycling to work', `
More and more people in big cities are choosing to cycle to work. There are several reasons for this. First, cycling is cheap (1) you do not have to pay for petrol or parking. Second, it is good (2) your health. Doctors say that thirty minutes of cycling a day can help you (3) weight and sleep better.

However, cycling in a city can also be (4). Drivers do not always see cyclists, so it is important (5) bright clothes and a helmet. In some cities, special bike lanes have been (6) to make the roads safer. People (7) live far from their office can take their bike on the train and cycle the last few kilometres. If more people (8) their cars at home, the air in our cities will be cleaner.`, `
because / although / so | Vế sau nêu lý do đạp xe rẻ, nên dùng because.
for / with / to | Cụm cố định: be good for + danh từ = tốt cho.
lose / losing / lost | Help + người + V nguyên mẫu: help you lose weight.
dangerous / danger / dangerously | Sau be cần tính từ: be dangerous.
to wear / wear / wearing | It is important + to V.
built / build / building | Have been + V3: câu bị động, làn xe được xây.
who / which / whose | People là người và chỗ trống làm chủ ngữ của live, nên dùng who.
leave / left / will leave | Câu điều kiện loại 1: vế if dùng hiện tại đơn, vế chính dùng will.`),
    cloze('vc-2', 'The history of tea', `
Tea is one of (1) most popular drinks in the world. According to an old Chinese story, it (2) by accident almost 5,000 years ago. An emperor was sitting under a tree while his servant was boiling water. Some leaves fell (3) the pot, and the emperor decided to try the drink. He enjoyed (4) it very much.

For a long time, tea was drunk only in Asia. It did not arrive in Europe (5) the 1600s. At first it was so expensive (6) only rich people could buy it. Today, tea is grown in many countries, and people drink it in different ways. Some add milk and sugar, while (7) prefer it plain. Whatever you choose, a cup of tea is a simple way to (8) after a long day.`, `
the / a / Ø | So sánh nhất: one of the most + tính từ.
was discovered / discovered / is discovering | Trà được phát hiện nên dùng bị động quá khứ: was + V3.
into / on / at | Rơi vào bên trong ấm: fall into.
drinking / to drink / drank | Enjoy + V-ing.
until / since / for | Not ... until = mãi đến khi mới.
that / than / as | So + tính từ + that + mệnh đề = quá đến nỗi.
others / other / another | Some ... others: others đứng một mình thay cho những người khác. Other phải có danh từ theo sau.
relax / relaxing / relaxed | A way to + V nguyên mẫu.`));

  V.p13.push(
    tf('vt-1', 'Riverside Language Club', `
Riverside Language Club

Would you like to speak English with confidence? Come and join us! Our club meets every Tuesday and Thursday evening from 6.30 to 8.00 p.m. in Room 12 of the City Library.

Each evening begins with a short game, and then members talk in small groups about a topic such as travel, food or work. Our group leaders are university students who have lived abroad. They will help you with new words, but they do not give tests or homework.

The club is open to anyone aged 16 or over. You do not need a high level of English, but you should be able to hold a simple conversation. The first meeting is free. After that, members pay 200,000 VND a month, and students receive a 20% discount.

There are only 40 places, so please register before 15 March. Fill in the form on our website or visit the library information desk.`, `
T | The club meets twice a week. | Every Tuesday and Thursday = hai buổi mỗi tuần.
F | Group leaders are professional teachers. | Bài viết group leaders are university students: người dẫn nhóm là sinh viên, không phải giáo viên.
F | Members have to do homework after each meeting. | They do not give tests or homework = không có bài về nhà.
F | Complete beginners can join the club easily. | You should be able to hold a simple conversation: cần nói được hội thoại đơn giản, người mới hoàn toàn chưa hợp.
T | You can sign up in person or online. | Điền mẫu trên website (online) hoặc đến bàn thông tin của thư viện (in person).`),
    tf('vt-2', 'Green Valley Farm Stay', `
Green Valley Farm Stay

Are you tired of the noise of the city? Spend a weekend at Green Valley, a family farm only 50 kilometres from Hanoi.

Guests stay in one of our six wooden houses. Every house has a private bathroom and a small kitchen, but there are no televisions because we want our visitors to enjoy nature. Wi-Fi is available in the main building.

During the day, you can feed the animals, pick vegetables or learn to make traditional cakes with our grandmother. These activities are included in the price. You can also rent a bicycle for 50,000 VND a day and explore the villages nearby.

A house for four people costs 900,000 VND a night on weekdays and 1,200,000 VND at the weekend. Breakfast is served from 7 to 9 a.m. Pets are welcome, but please tell us before you arrive. To book, call us at least three days in advance.`, `
F | Guests can watch television in their houses. | There are no televisions: trong nhà không có tivi.
T | Learning to make cakes costs nothing extra. | These activities are included in the price: đã gồm trong giá.
F | Bicycles are free for all guests. | Thuê xe đạp mất 50,000 VND một ngày.
T | It is cheaper to stay from Monday to Thursday than at the weekend. | Weekdays 900,000, cuối tuần 1,200,000.
F | Visitors are not allowed to bring animals. | Pets are welcome: được mang thú cưng, chỉ cần báo trước.`));

  V.p14.push(
    read('vr-1', 'Working from home', `
Working from home used to be rare, but today millions of people do it at least one day a week. Many workers say they are happier because they no longer spend hours in traffic. They can also have lunch with their family or do some exercise during a break.

However, life at home is not always *smooth*. A recent survey of 2,000 office workers found that 40 percent felt lonely when they worked at home for more than three days a week. Others said it was difficult to stop working in the evening, because their computer was always near them.

"The secret is to have clear rules," says Mai Tran, who manages a team of designers. "I start at eight, I finish at five, and then I close the door of my office. I also meet my team in a café every Wednesday. We talk about work, but we also laugh a lot."

Companies are learning too. Some now let staff choose which days to come to the office. Others have made their offices smaller and use the money they save to pay for training. It seems that the future of work will be a mixture of home and office.`, `
What is the word "smooth" in paragraph 2 closest in meaning to? | easy | quiet | flat | Not always smooth = không phải lúc nào cũng suôn sẻ, dễ dàng. Quiet và flat là nghĩa khác, không hợp ngữ cảnh.
According to paragraph 1, why are many home workers happier? | They do not have to travel to work. | They earn more money. | They work fewer hours. | No longer spend hours in traffic = không phải mất giờ đi đường.
What did the survey find? | Some people felt lonely when they often worked at home. | Most people preferred to work in the evening. | Workers wanted a new computer. | 40 percent felt lonely khi làm ở nhà hơn ba ngày một tuần.
What does Mai Tran do every Wednesday? | She sees her team outside the office. | She finishes work early. | She works alone in a café. | I meet my team in a café: gặp cả nhóm ở quán cà phê, tức là bên ngoài văn phòng.
What is the main purpose of the passage? | To describe the good and bad sides of working from home | To advise companies to close their offices | To explain how to become a manager | Đoạn 1 nêu mặt tốt, đoạn 2 mặt khó, đoạn 3 và 4 nêu cách làm. Bài không khuyên đóng cửa văn phòng.`),
    read('vr-2', 'A library of things', `
Most people visit a library to borrow books. But in the small town of Weston, you can also borrow a tent, a sewing machine or even a cake tin. The "Library of Things" opened three years ago in an old post office, and it now has more than 900 members.

The idea came from Helen Ward, a retired nurse. "I bought a drill to put up one shelf," she says. "I used *it* for ten minutes and never touched it again. Then I thought: why does every house in this street need its own drill?" She asked her neighbours to give things they did not need, and in a month she had collected 200 objects.

Members pay £10 a year and can keep an item for one week. If something breaks, volunteers try to repair it. They also run free classes on Saturdays, where people learn to mend clothes or fix a bicycle.

The library saves people money, and it is good for the environment because fewer things are thrown away. But Helen thinks its greatest success is something else. "People who lived next door for years had never spoken," she says. "Now they meet here and become friends."`, `
What does the word "it" in paragraph 2 refer to? | the drill | the shelf | the house | Câu trước nói mua a drill để lắp một cái kệ. Thứ được dùng trong mười phút là cái khoan.
Why did Helen start the library? | She realised people own things they rarely use. | She wanted to sell her old tools. | She needed a job after she retired. | Bà dùng khoan mười phút rồi không đụng tới nữa, nên nghĩ không cần nhà nào cũng có một cái.
What is NOT mentioned about the library? | It lends things to people in other towns. | It has classes at the weekend. | Its members pay every year. | Lớp học thứ Bảy và phí 10 bảng một năm đều có trong bài. Không có câu nào nói cho thị trấn khác mượn.
What happens when an item is broken? | Volunteers try to fix it. | The member has to buy a new one. | It is thrown away. | If something breaks, volunteers try to repair it. Repair = fix.
What does Helen think is the best result of the library? | Neighbours have got to know each other. | People have saved a lot of money. | There is less rubbish in the town. | Greatest success là hàng xóm gặp nhau và thành bạn. Tiết kiệm tiền và môi trường cũng có nhắc, nhưng không phải điều bà coi trọng nhất.`));

  /* ---------- hai đề đọc: 25 câu, 40 phút ---------- */
  const exam = (n, s, c, t, r) => { V.p11.push(...s); V.p12.push(c); V.p13.push(t); V.p14.push(r); V.tests.push({ id: String(n), lv: 3, sk: 'R', name: 'Đề đọc ' + n, mins: 40, items: [...s.map(x => x.id), c.id, t.id, r.id] }); };
  exam(1, signs('v1-s', `
QUIET PLEASE / Exam in progress | You should not make noise because people are taking a test. | The exam will start when everyone is quiet. | You can talk quietly about the exam. | In progress = đang diễn ra, nên cần giữ im lặng.
FREE DELIVERY / on orders over $30 | You pay nothing for delivery if you spend more than $30. | Delivery costs $30 for every order. | You receive a free gift with your order. | On orders over $30 = với đơn trên 30 đô. Free delivery là miễn phí giao hàng.
NO ENTRY / except for residents | Only people who live here can go in. | People who live here cannot go in. | Nobody can go in at any time. | Except for residents = trừ cư dân, tức là chỉ cư dân được vào.
SWIMMING POOL / Closes 30 minutes early on Fridays | You have less time to swim on Fridays. | The pool is open for only 30 minutes on Fridays. | The pool opens earlier on Fridays. | Closes early = đóng cửa sớm hơn 30 phút, không phải chỉ mở 30 phút.
LOST: BLACK CAT / Reward for finder / Call Lan 0912 000 111 | Lan will give something to the person who finds her cat. | Lan has found a black cat. | Lan wants to buy a black cat. | Lost = bị lạc; reward for finder = có thưởng cho người tìm thấy.
MEDICINE / Take twice a day after meals | You should eat before you take this medicine. | You should take this medicine instead of eating. | You should take two different medicines a day. | After meals = sau bữa ăn; twice a day = hai lần một ngày.
LIBRARY NOTICE / Books returned late will be charged | You have to pay if you bring books back after the due date. | You have to pay to borrow books. | You cannot return books in the evening. | Returned late = trả muộn; be charged = bị tính tiền.`, E),
    cloze('v1-c', 'Sleep', `
Most adults need between seven and nine hours of sleep a night, but many people get much (1) than that. Some work long hours, while others stay up late (2) videos on their phones. This may not seem serious, but a lack of sleep (3) affect both your body and your mind.

When we sleep, our brain stores (4) information from the day. That is why students (5) sleep well before a test often get better results than those who study all night. Sleep also helps the body to repair (6).

If you find it hard to fall asleep, try to go to bed (7) the same time every day. Do not drink coffee in the evening, and keep your bedroom dark and cool. Your phone should (8) outside the room.`, `
less / fewer / least | So sánh hơn với than, thay cho lượng thời gian nói chung: much less than that.
watching / watch / to watching | Stay up late + V-ing: thức khuya làm gì.
can / has / is | Affect là V nguyên mẫu nên trước nó cần động từ khuyết thiếu can.
the / a / an | Information không đếm được nên không đi với a hoặc an; đây là thông tin cụ thể trong ngày nên dùng the.
who / which / whom | Students là người, chỗ trống làm chủ ngữ của sleep.
itself / it / its | The body tự sửa chữa chính nó: đại từ phản thân itself.
at / in / on | At the same time = vào cùng một giờ.
be left / leave / leaving | Điện thoại được để bên ngoài: should be + V3.`, E),
    tf('v1-t', 'Sunrise Community Kitchen', `
Sunrise Community Kitchen: volunteers needed!

Every Saturday, Sunrise Community Kitchen prepares over 300 hot meals for older people who live alone. We are now looking for friendly people to help us.

What will you do?
You can wash and cut vegetables, cook with our chef, or take meals to people's homes. You do not need any experience in cooking, as we will train you on your first day. Drivers must have a motorbike licence and be at least 18 years old. All other volunteers must be 15 or over.

When do we work?
The morning team works from 7 to 11 a.m., and the delivery team works from 10.30 a.m. to 1 p.m. We ask everyone to come at least twice a month.

What do you get?
This is unpaid work, but we offer a free lunch, a T-shirt and a certificate after three months. More importantly, you will make new friends and bring a smile to someone's face.

Interested? Send a short email to Ms. Hoa at join@sunrisekitchen.example before 30 June. Please do not call the kitchen, as we are very busy.`, `
T | The meals are for elderly people who live by themselves. | Older people who live alone = người lớn tuổi sống một mình.
F | Volunteers need to know how to cook before they join. | You do not need any experience in cooking: không cần kinh nghiệm.
F | A 16-year-old can deliver meals by motorbike. | Drivers phải từ 18 tuổi trở lên và có bằng lái.
F | Volunteers have to work every Saturday. | At least twice a month: tối thiểu hai lần mỗi tháng.
T | People who want to join should write to Ms. Hoa. | Send a short email to Ms. Hoa, và không gọi điện.`, E),
    read('v1-r', 'Learning a language as an adult', `
Many adults believe that they are too old to learn a new language. They remember difficult lessons at school and think that only children can learn quickly. Scientists, however, say that this is only partly true.

Children are certainly better at copying sounds, so they often have a more natural accent. But adults have other *strengths*. They already understand how language works, they can plan their study, and they usually know why they want to learn. In one study, adults learned grammar rules faster than ten-year-old children did.

David Moss started learning Vietnamese when he was 61. "My first month was terrible," he laughs. "Nobody understood me when I ordered coffee. But the café owner was patient, and she corrected me every morning. After a year, we could talk about our families." David studies for only twenty minutes a day, but he never misses a day.

Teachers agree that this is the best way. Short, regular practice works better than one long lesson a week. They also advise learners not to worry about mistakes. People who are afraid of being wrong speak less, and so they improve more slowly.`, `
What is the word "strengths" in paragraph 2 closest in meaning to? | advantages | muscles | problems | Câu sau liệt kê các điểm mạnh của người lớn, nên strengths = advantages.
According to paragraph 2, what do children do better than adults? | They copy sounds. | They learn grammar rules. | They plan their study. | Children are better at copying sounds. Hai ý còn lại là điểm mạnh của người lớn.
How did the café owner help David? | She told him when he made mistakes. | She taught him to make coffee. | She gave him lessons at her home. | She corrected me every morning = sửa lỗi cho ông mỗi sáng.
What do teachers recommend? | Studying a little and often | Having one long lesson every week | Speaking only when you are sure | Short, regular practice works better: học ngắn và đều.
What is the main purpose of the passage? | To show that adults can learn a new language well | To explain why children should learn languages early | To tell people to visit Vietnam | Cả bài phản bác suy nghĩ người lớn quá già để học, kèm nghiên cứu và ví dụ David.`, E));
  exam(2, signs('v2-s', `
FITTING ROOM / Maximum 3 items | You can take up to three pieces of clothing in. | You must buy at least three pieces of clothing. | Three people can use the room together. | Maximum 3 items = tối đa 3 món mang vào phòng thử đồ.
CAR PARK FULL / Please use Green Street | You need to park somewhere else. | You can park here if you come from Green Street. | Green Street is closed to cars. | Full = hết chỗ, nên phải đỗ ở Green Street.
DO NOT FEED THE ANIMALS / They may bite | It can be dangerous to give food to the animals. | The animals are hungry and need food. | You can buy food for the animals here. | Cấm cho thú ăn vì chúng có thể cắn, tức là nguy hiểm.
STUDENT TICKETS HALF PRICE / Show your card | Students pay less if they have proof. | Students can enter without a ticket. | All visitors get a discount with a card. | Half price = nửa giá, cần xuất trình thẻ sinh viên để chứng minh.
MEETING MOVED / Room 5, same time | Only the place of the meeting has changed. | The meeting will start later than planned. | The meeting has been cancelled. | Same time = giờ giữ nguyên, chỉ đổi sang phòng 5.
KITCHEN STAFF / must wash hands before work | People who work in the kitchen have to clean their hands first. | Customers should wash their hands before they eat. | Kitchen staff must wash the dishes before work. | Must = bắt buộc, đối tượng là kitchen staff, thứ cần rửa là tay.
ROOM TO RENT / No smokers / Available from 1 June | A person who does not smoke can move in from June. | You can smoke in the room until June. | The room is free of charge from June. | Available from = trống từ ngày đó; no smokers = không nhận người hút thuốc. Available không có nghĩa là miễn phí.`, E),
    cloze('v2-c', 'Plastic bags', `
Plastic bags are cheap and light, so shops all over the world have used them (1) the 1970s. The problem is that most bags are used only once and then (2) away. A bag can take hundreds of years to disappear, and many of them end up (3) the sea, where fish and birds eat them.

(4) this problem, many countries now ask customers to pay for each bag. The results have been surprising. In some places, the number of bags used has fallen (5) more than 80 percent. Shoppers have started to bring (6) own cloth bags.

Of course, one small change will not save the planet. (7), it shows that people can change their habits quickly. The next step is to find (8) materials that are strong but safe for nature.`, `
since / for / during | Hiện tại hoàn thành + since + mốc thời gian bắt đầu.
thrown / throw / throwing | Are used ... and then (are) thrown away: bị động.
in / on / at | End up in the sea = cuối cùng nằm trong biển.
To solve / Solving / Solved | To V ở đầu câu chỉ mục đích: để giải quyết vấn đề này.
by / with / of | Fall by + con số = giảm đi bao nhiêu.
their / them / theirs | Trước own + danh từ cần tính từ sở hữu: their own bags.
However / Because / So that | Hai câu trái ý nhau và có dấu phẩy: However.
other / another / others | Trước danh từ số nhiều materials dùng other. Another đi với số ít.`, E),
    tf('v2-t', 'City Bike Share', `
City Bike Share: how it works

City Bike Share is the easy way to travel around town. We have 1,200 bicycles at 85 stations, and more stations will open next year.

1. Download our app and create an account. You need a phone number and a bank card. We do not accept cash.
2. Find a station on the map and scan the code on a bicycle to unlock it.
3. Ride! You can return the bicycle to any station, not only the one where you started.

Prices
The first 15 minutes of every ride are free. After that, you pay 5,000 VND for each half hour. If you ride often, our monthly pass costs 120,000 VND and gives you 60 free minutes per ride.

Rules
Riders must be 14 or older. Only one person may use a bicycle at a time. Please wear a helmet; we do not provide one. If a bicycle is damaged, report it in the app and you will not have to pay for the repair.

Our service runs from 5 a.m. to 11 p.m. every day, including public holidays.`, `
F | You can pay for the service in cash. | We do not accept cash: cần thẻ ngân hàng.
F | You have to take the bicycle back to the station where you got it. | Return to any station: trả ở trạm nào cũng được.
T | A ten-minute ride costs nothing. | 15 phút đầu của mỗi chuyến miễn phí, nên 10 phút không mất tiền.
F | The company gives each rider a helmet. | We do not provide one: người đi phải tự có mũ.
T | People can use the bicycles on public holidays. | Every day, including public holidays = kể cả ngày lễ.`, E),
    read('v2-r', 'The night market', `
When the sun goes down in the town of Lan Phong, the main street changes completely. Cars disappear, coloured lights are switched on, and more than a hundred sellers put out their tables. The night market, which began in 2015 with only twelve sellers, is now the most famous attraction in the area.

Most of the sellers are farmers or craftspeople from nearby villages. Before the market opened, many young people had to leave home to find work in the city. "I used to work in a factory 300 kilometres away and saw my son twice a year," says Thao, who sells handmade bags. "Now I earn *roughly* the same, but I have dinner with him every day."

The market has brought problems too. In the first years, visitors left a lot of rubbish, and people living on the street complained about the noise. The town council listened. Now the music stops at 10 p.m., and every seller must clean the area around their table before they leave.

This year the council plans to add a small stage for local musicians. But it does not want the market to become too big. "People come here because it feels friendly," says the head of the council. "If we lose that, we lose everything."`, `
What is the word "roughly" in paragraph 2 closest in meaning to? | about | exactly | badly | Roughly the same = xấp xỉ như cũ. Badly là nghĩa dễ nhầm vì rough còn nghĩa là thô ráp.
What is mentioned about the market in paragraph 1? | It has grown a lot since it began. | It is open to cars in the evening. | It sells only food. | Từ mười hai người bán năm 2015 lên hơn một trăm.
Why is Thao happier now? | She can be with her child every day. | She earns much more money. | She works in a bigger factory. | Trước đây chị gặp con hai lần một năm, giờ ăn tối cùng con mỗi ngày. Thu nhập chỉ xấp xỉ như cũ.
What did the council do about the noise? | It set a time for the music to end. | It moved the market to another street. | It asked visitors to pay more. | The music stops at 10 p.m.
What can be inferred about the head of the council? | He or she wants to keep the market's friendly feeling. | He or she wants the market to grow quickly. | He or she thinks the market is too noisy to continue. | Câu cuối: mất cảm giác thân thiện là mất tất cả, và hội đồng không muốn chợ quá lớn.`, E));

  /* ---------- từ vựng: gộp từ nhóm từ khóa trong ghi chú ôn thi ---------- */
  V.topics = [
    ['Biển báo và quy định', `
entry|n|lối vào, sự đi vào|There is no entry after 9 p.m.
exit|n|lối ra|The exit is on your left.
permission|n|sự cho phép|You cannot enter without permission.
permit|n|giấy phép|You need a parking permit to leave your car here.
prohibited|adj|bị cấm|Smoking is prohibited in this building.
forbidden|adj|bị cấm|Taking photos is forbidden in the museum.
restricted|adj|bị hạn chế|This is a restricted area for staff only.
authorized|adj|được ủy quyền, được phép|Only authorized staff can open this door.
allowed|adj|được phép|Dogs are not allowed in the restaurant.
required|adj|bắt buộc, được yêu cầu|A ticket is required for all visitors.
resident|n|cư dân|Every resident has a key to the main gate.
warning|n|lời cảnh báo|The warning says the water is deep.
caution|n|sự thận trọng|Please use caution on the wet floor.
danger|n|sự nguy hiểm|The red sign means danger.
except|prep|ngoại trừ|The shop is open every day except Sunday.
without|prep|không có|Do not leave without your ticket.
tow|v|kéo xe đi|They will tow cars parked at the gate.
queue|v|xếp hàng|Please queue here to buy tickets.`],
    ['Thông báo, dịch vụ, lịch trình', `
available|adj|có sẵn, còn trống|Tickets are available online.
unavailable|adj|không có sẵn|The lift is unavailable this week.
valid|adj|có hiệu lực|This ticket is valid until Friday.
refill|n|phần rót thêm, nạp thêm|You can get a free refill of coffee.
refund|n|tiền hoàn lại|You need a receipt to get a refund.
receipt|n|hóa đơn, biên lai|Keep your receipt for thirty days.
reservation|n|sự đặt chỗ|We have a reservation for two people.
appointment|n|cuộc hẹn|My appointment with the doctor is at ten.
delivery|n|việc giao hàng|The delivery will arrive on Monday.
deadline|n|hạn chót|The deadline for the report is Friday.
schedule|n|lịch trình|The schedule is on the notice board.
register|v|đăng ký|You can register for the course online.
maintenance|n|việc bảo trì|The pool is closed for maintenance.
temporarily|adv|tạm thời|The road is temporarily closed.
instruction|n|lời hướng dẫn|Read each instruction carefully.
offer|n|ưu đãi, lời đề nghị|This special offer ends tomorrow.
extra|adj|thêm|There is an extra charge for large bags.
reception|n|quầy lễ tân|Please leave your key at reception.`],
    ['Học tập, sức khỏe, môi trường', `
knowledge|n|kiến thức|Reading gives us knowledge about the world.
skill|n|kỹ năng|Cooking is a useful skill.
experience|n|kinh nghiệm|She has ten years of experience.
opportunity|n|cơ hội|This job is a great opportunity for me.
memory|n|trí nhớ|Good sleep improves your memory.
essential|adj|thiết yếu|Clean water is essential for life.
practical|adj|thực tế|The course gives practical advice.
broaden|v|mở rộng|Travel can broaden your mind.
concentrate|v|tập trung|I cannot concentrate with this noise.
memorize|v|ghi nhớ|It is hard to memorize long lists.
fitness|n|thể lực, sự khỏe mạnh|Swimming improves your fitness.
strength|n|sức mạnh|Exercise builds strength.
well-being|n|sức khỏe thể chất và tinh thần|Friends are important for our well-being.
lifestyle|n|lối sống|He has a healthy lifestyle.
diet|n|chế độ ăn|A good diet includes a lot of vegetables.
stress|n|căng thẳng|Too much stress can make you ill.
release|v|giải phóng, giải tỏa|Sport helps to release stress.
flexible|adj|linh hoạt, dẻo dai|Yoga makes your body more flexible.
suffer|v|chịu đựng, mắc phải|Many people suffer from back pain.
pollution|n|ô nhiễm|Air pollution is a serious problem.
solution|n|giải pháp|We need a solution to this problem.
effort|n|nỗ lực|It takes effort to learn a language.
issue|n|vấn đề|Traffic is a big issue in the city.
challenge|n|thử thách|Learning to swim was a challenge.
awareness|n|nhận thức|The campaign raised awareness of recycling.
community|n|cộng đồng|The whole community helped to clean the park.
protect|v|bảo vệ|We must protect the forests.
preserve|v|bảo tồn|They work to preserve old buildings.
severe|adj|nghiêm trọng|The storm caused severe damage.
global|adj|toàn cầu|Climate change is a global problem.
local|adj|địa phương|We buy food from local farmers.`],
    ['Công việc và từ dùng khi viết', `
goal|n|mục tiêu|My goal is to pass the exam.
achievement|n|thành tích|Winning the prize was a great achievement.
achieve|v|đạt được|You can achieve your goal with hard work.
success|n|sự thành công|The project was a success.
responsibility|n|trách nhiệm|Checking the orders is my responsibility.
responsible|adj|có trách nhiệm|She is responsible for the design team.
dedicate|v|cống hiến|Nurses dedicate their time to helping others.
collaborate|v|hợp tác|The two teams collaborate on many projects.
professional|adj|chuyên nghiệp|The staff are friendly and professional.
manage|v|quản lý|She will manage the new project.
congratulate|v|chúc mừng|We congratulate Ha on her success.
contest|n|cuộc thi|Our team won the cooking contest.
improvement|n|sự cải thiện|There is a clear improvement in his work.
solve|v|giải quyết|We must solve this problem together.
reduce|v|giảm bớt|Buses help to reduce traffic.
develop|v|phát triển|The city plans to develop its bus system.
increase|v|tăng|Prices increase every year.
decrease|v|giảm|The number of accidents will decrease.
promote|v|thúc đẩy, thăng chức|The school wants to promote healthy eating.
avoid|v|tránh|Try to avoid sugary drinks.
effective|adj|hiệu quả|Walking is an effective way to relax.
benefit|n|lợi ích|One benefit of cycling is better health.
advantage|n|lợi thế, ưu điểm|Living in a city has one big advantage.
risk|n|nguy cơ, rủi ro|Smoking increases the risk of disease.
serious|adj|nghiêm trọng|Obesity is a serious problem.
provide|v|cung cấp|Parks provide a place to relax.`]
  ];

  /* ---------- bài học ---------- */
  const L = (id, part, name, points, course) => { T.tactics.push({ id, part, name, points, vnu: true }); T.course[id] = course; };
  L('n1', 11, 'VNU Biển báo: hiểu trong 30 giây', [
    'Tìm trước <b>từ điều khiển</b>: no, only, except, without, must, until, by.',
    'Đáp án đúng thường <b>diễn đạt lại</b> biển báo bằng từ khác.',
    'Loại đáp án thêm điều mà biển <b>không nói</b>.'
  ], `
> Đọc 7 biển báo trong khoảng 5 phút và không mắc bẫy only, except, without.
# Phần này hỏi gì
Có 7 câu, mỗi câu một biển báo hoặc thông báo ngắn, 3 lựa chọn. Bạn chọn câu có *nghĩa giống* biển.
# Ba câu cần tự hỏi
- Biển dành cho *ai*? residents, staff, customers, children under 6.
- *Được hay không được* làm gì? no, must, allowed.
- Có *điều kiện* nào không? thời gian, giấy tờ, số lượng.
# Từ khóa cấm và hạn chế
| Từ khóa | Nghĩa | Ví dụ |
| no, do not | cấm | No parking, Do not touch |
| prohibited, forbidden | bị cấm | Smoking prohibited |
| only | chỉ dành cho | Staff only |
| except | trừ | Except residents |
| without | nếu không có | No entry without ID |
| restricted area | khu vực hạn chế | Restricted area: keep out |
# Từ khóa ưu đãi và thời gian
| Từ khóa | Nghĩa | Ví dụ |
| free | miễn phí | Free refill |
| discount, sale, half price | giảm giá | Discount available online |
| available | có sẵn, áp dụng | Available from 1 June |
| valid until | có hiệu lực đến | Valid until Monday |
| by + ngày | không muộn hơn | Register by 5 May |
| subject to availability | tùy số lượng còn lại | Rooms subject to availability |
# Từ khóa dịch vụ
| Từ khóa | Nghĩa |
| out of order | bị hỏng |
| closed for maintenance | đóng để bảo trì |
| no refunds | không hoàn tiền |
| report to | đến gặp, đến trình diện tại |
| queue here | xếp hàng ở đây |
+ Đọc biển, tự nói lại bằng tiếng Việt một câu, rồi mới đọc A, B, C. Nhìn lựa chọn trước rất dễ bị dẫn theo.
%%
# Hai lần phủ định thành được phép
= No entry *without* permission. :: Không được vào nếu chưa xin phép. :: Tức là có phép thì được vào. Đáp án nói cấm mọi người là sai.
= No parking *except* residents. :: Cấm đỗ xe, trừ cư dân. :: Tức là chỉ cư dân được đỗ.
# Free có nhiều nghĩa
Free pizza là *miễn phí*. A free seat là *ghế trống*. Smoke-free area là khu vực *không có khói thuốc*.
# Available không phải miễn phí
Available chỉ nói là *có*, còn giá thì không nhắc đến.
# Per nghĩa là mỗi
One kid per paying adult: mỗi người lớn mua vé được kèm *một* trẻ.
? "Children under 12 must be with an adult" có cấm trẻ em không? :: Không. Trẻ vẫn vào được nếu có người lớn đi cùng.
? "Register by Friday": thứ Sáu còn đăng ký được không? :: Được. By Friday là không muộn hơn thứ Sáu.
? "Discount available for online shopping only": mua tại quầy có được giảm không? :: Không. Only giới hạn cho mua trực tuyến.`);
  L('n2', 12, 'VNU Điền từ vào đoạn văn', [
    'Đọc lướt cả đoạn để biết chủ đề, rồi mới xét từng chỗ trống.',
    'Nhìn từ <b>ngay trước và ngay sau</b> chỗ trống: giới từ, to be, danh từ.',
    'Hay ra: bị động, từ nối, mạo từ, giới từ, V-ing, other và another.',
    'Điền xong đọc lại cả đoạn một lần.'
  ], `
> Làm 8 chỗ trống trong khoảng 8 phút theo bốn bước cố định.
# Bốn bước
- *Đọc lướt* cả đoạn để nắm chủ đề, chưa điền gì.
- *Phân tích chỗ trống*: từ đứng trước và sau cần loại từ nào, đi với cấu trúc nào.
- *Chọn* đáp án đúng cả ngữ pháp lẫn nghĩa. Chưa chắc thì gạch đáp án chắc chắn sai trước.
- *Đọc lại* cả đoạn. Nhiều lỗi chỉ lộ ra khi đọc liền mạch.
# Tám điểm ngữ pháp hay gặp
| Điểm | Dấu hiệu | Ví dụ |
| Bị động | be + V3 | The tube is filled with water. |
| Từ nối nguyên nhân | because, since, as + câu | since it was late |
| Từ nối tương phản | although + câu | although it rained |
| Mạo từ | nói chung thì bỏ trống | in science, in water |
| Giới từ | by, through, in | connected by a bridge |
| Danh động từ | làm chủ ngữ, sau giới từ | Reading is useful. |
| Khác, thêm | other + số nhiều, another + số ít | other places, another cup |
| Kết hợp từ | động từ + danh từ quen thuộc | make a difference |
# Từ nối và cụm giới từ
| Nghĩa | Đi với câu | Đi với danh từ, V-ing |
| mặc dù | although, though | despite, in spite of |
| bởi vì | because, since, as | because of, due to |
| để | so that + câu | in order to, so as to + V |
= *Although* it was difficult, they succeeded. :: Dù khó, họ vẫn thành công. :: Sau although là một câu có chủ ngữ và động từ.
= *Despite* the difficulty, they succeeded. :: Dù khó khăn, họ vẫn thành công. :: Sau despite là danh từ.
+ Xem chỗ trống nằm trước một câu hay trước một danh từ. Chỉ việc đó đã loại được một nửa đáp án.
%%
# Since có hai nghĩa
= I have lived here *since* 2020. :: Tôi sống ở đây từ năm 2020. :: Mốc thời gian, đi với hiện tại hoàn thành.
= *Since* it was raining, we stayed inside. :: Vì trời mưa nên chúng tôi ở trong nhà. :: Nghĩa là bởi vì.
# Whether không phải although
Whether = *liệu có hay không*: I don't know whether he will come.
# Giới từ thời gian và nơi chốn
| Giới từ | Thời gian | Nơi chốn |
| at | giờ, night: at 7 o'clock | điểm cụ thể: at the bus stop |
| on | ngày, thứ: on Monday | bề mặt, tầng: on the third floor |
| in | tháng, năm, mùa: in 2026 | bên trong, thành phố: in Hanoi |
| by | hạn chót: by Friday | bên cạnh: by the river |
# Lỗi hay mắc
x Because of it was raining, we stayed inside. :: Because it was raining, we stayed inside. :: Sau because of là danh từ, không phải câu.
x Do you know any another places? :: Do you know any other places? :: Another chỉ đi với danh từ số ít.
? Chọn: ___ the rain, we went out. (Although, Despite) :: Despite, vì the rain là danh từ.
? Chọn: I need ___ cup. (other, another) :: Another, vì cup số ít và có nghĩa thêm một.
? Vì sao "in science" không có the? :: Vì nói về khoa học nói chung.`);
  L('n3', 13, 'VNU Đúng hay sai', [
    'Đọc câu hỏi trước, gạch từ khóa: số, tên, thời gian, <b>only, all, never</b>.',
    'Câu hỏi thường đi theo thứ tự bài đọc.',
    'Nghĩa giống dù khác từ là True; chỉ cần <b>một chi tiết</b> sai là False.'
  ], `
> Tìm đúng câu chứa thông tin và quyết định True hay False dựa vào bài, không dựa vào hiểu biết riêng.
# Phần này hỏi gì
Một bài đọc, thường là quảng cáo hoặc giới thiệu dịch vụ, và 5 nhận định đúng sai.
# Cách làm
- Đọc 5 nhận định, gạch từ khóa.
- Quét bài tìm từ khóa hoặc *từ đồng nghĩa* của nó.
- So từng chi tiết: ai, bao nhiêu, khi nào, có bắt buộc không.
# Bài viết và câu hỏi dùng từ khác nhau
| Trong bài | Trong câu hỏi |
| ancient practice | age-old method |
| tailored to individual needs | can change to meet members' goals |
| older people who live alone | elderly people who live by themselves |
| at no cost | free |
# Từ tuyệt đối
Gặp *only, all, always, never, every* thì đọc thật kỹ. Bài nói "for all levels" mà câu hỏi ghi "only for experienced athletes" là False.
+ Tính nhẩm khi có giá. Bài hay hỏi gói nào rẻ hơn: lấy tổng tiền chia cho số ngày.
%%
# Có nhắc đến chưa chắc là đúng
Bài có từ nutrition không có nghĩa là trung tâm *chỉ* dành cho người cần tư vấn dinh dưỡng. Nhận định phải khớp cả câu.
# Must khác should
| Trong bài | Mức độ |
| must, required, have to | bắt buộc |
| should, advised | nên |
| can, may, available | được phép, có thể |
Bài ghi "you can visit our website" mà câu hỏi ghi "you must" thì là False.
# Chỉ hai lựa chọn
Đề bậc 3 không có Not Given. Bài không ủng hộ nhận định thì nghiêng về False.
? Bài: "We offer more than treadmills and weights." Câu hỏi: "The gym focuses on weights only." :: False. More than nghĩa là còn nhiều thứ khác.
? Bài: "50,000 VND a day, 500,000 VND a month." Gói tháng có tiết kiệm hơn không? :: Có. Đi quá 10 ngày một tháng là rẻ hơn trả theo ngày.`);
  L('n4', 14, 'VNU Đọc hiểu: năm dạng câu hỏi', [
    'Đoán nghĩa từ bằng <b>câu chứa nó</b> và câu trước, câu sau; thử thay đáp án vào.',
    'it, they, this thường chỉ danh từ ở <b>ngay trước</b>, cùng số ít hoặc số nhiều.',
    'Câu NOT: tìm ba ý có trong bài rồi loại.',
    'Mục đích chính phải bao quát <b>cả bài</b>, không phải một đoạn.'
  ], `
> Nhận ra năm loại câu hỏi và dùng đúng cách làm cho từng loại.
# Phần này hỏi gì
Một bài khoảng 200 từ và 5 câu, 3 lựa chọn. Thường có một câu từ vựng, vài câu chi tiết, một câu NOT hoặc ý kiến, và một câu mục đích chính.
# Nhận dạng câu hỏi
| Loại | Câu hỏi | Cách làm |
| Từ vựng | closest in meaning to | thay từng đáp án vào câu |
| Thay thế | the word it refers to | tìm danh từ ngay trước |
| Chi tiết | According to paragraph 2 | tìm từ khóa trong đoạn đó |
| Không có trong bài | NOT mentioned, EXCEPT | loại ý có trong bài |
| Suy luận | can be inferred, implies | chọn ý bài gợi ra, không cãi lại bài |
| Mục đích | main purpose, main idea | nhìn câu đầu mỗi đoạn |
| Thái độ | tone, attitude | tìm tính từ khen, chê |
# Từ thay thế
= Capuchins crack *walnuts* by pounding *them* with stones. :: Khỉ mũ đập quả óc chó bằng đá. :: them thay cho walnuts, danh từ số nhiều đứng trước.
= The cost of a wooden house is lower than *that* of a brick house. :: Chi phí nhà gỗ thấp hơn chi phí nhà gạch. :: that thay cho the cost.
+ Làm câu mục đích chính sau cùng. Lúc đó bạn đã đọc gần hết bài khi làm bốn câu kia.
%%
# Từ có nhiều nghĩa
Đáp án sai hay là nghĩa quen thuộc nhất của từ. "Let activity levels *slide*" không phải trượt, mà là *giảm dần*.
# Mục đích: quá hẹp và quá rộng
Loại ý chỉ đúng với một đoạn (quá hẹp) và ý vượt ra ngoài bài (quá rộng).
# Từ đảo thái độ
| Từ | Ý nghĩa |
| despite, although | phần chính nằm ở vế kia |
| but, however | ý sau mới là ý tác giả nhấn mạnh |
"The poems were very popular, *but* today most critics find them uninteresting": thái độ là chê.
# Vì sao tác giả nhắc đến X
Câu "Why does the author mention X?" hỏi *mục đích*, thường là *làm ví dụ* cho ý ngay trước đó.
? "Despite some minor problems, this device has admirable features." Tác giả khen hay chê? :: Khen. Ý chính nằm ở vế sau.
? Câu NOT mentioned, bạn thấy đáp án A có trong bài. Chọn A không? :: Không. Có trong bài thì loại.`);
  L('n5', 0, 'VNU Viết bậc 3: hai bài trong 40 phút', [
    'Bài 1: viết theo gợi ý, ít nhất <b>80 từ</b>. Dùng hết mọi gợi ý.',
    'Bài 2: đoạn văn theo chủ đề, ít nhất <b>100 từ</b>, chọn 1 trong 2 đề.',
    'Mỗi bài khoảng 20 phút: 3 phút lập ý, 14 phút viết, 3 phút soát lỗi.'
  ], `
> Có sẵn khung cho cả hai bài và tự soát được những lỗi mất điểm nhiều nhất.
# Bài 1: viết theo gợi ý
Đề mẫu yêu cầu viết giới thiệu nhân viên xuất sắc từ một bảng thông tin. Cách làm là biến *mỗi gạch đầu dòng thành ít nhất một câu*, rồi thêm một câu bình luận.
- Mở: giới thiệu người hoặc sự việc.
- Thân: vị trí, kinh nghiệm, thành tích. Mỗi thành tích thêm kết quả hoặc nhận xét.
- Kết: chúc mừng, cảm ơn hoặc mong muốn.
# Bài 2: đoạn văn theo chủ đề
Đề mẫu hỏi về *ảnh hưởng* của một vấn đề hoặc *lợi ích* của một việc.
| Phần | Câu mẫu |
| Câu chủ đề | Air pollution has serious effects on people's lives. |
| Ý 1 | First, it is harmful to our health. |
| Giải thích | For example, many people suffer from ... |
| Ý 2 | In addition, it affects the economy because ... |
| Kết | In conclusion, we must take action to solve this problem. |
# Cụm từ nên thuộc
| Mục đích | Cụm từ |
| Nêu lợi ích | One benefit of ... is that ... |
| Nêu ảnh hưởng | have a positive effect on, have a negative effect on |
| Nêu kết quả | This leads to + danh từ. As a result, ... |
| Nêu giải pháp | To solve this problem, we should ... |
| Nêu mục đích | in order to + V, so that + câu |
| Thêm ý | not only ... but also ..., in addition |
+ Viết đủ số từ trước, hay sau. Thiếu từ mất điểm chắc chắn, còn câu đơn giản mà đúng thì không mất điểm.
%%
# Sửa bản nháp Best Employee
Đây là những câu trong ghi chú ôn thi và cách sửa.
x We are happy to introduce the Best Employee of the Year is Nguyen Thuy Ha! :: We are happy to introduce our Best Employee of the Year, Nguyen Thuy Ha. :: Một câu chỉ có một động từ chính. Tên đặt sau dấu phẩy.
x Because, Her position is Project Manager. :: She is a Project Manager. :: Because nối hai vế, không đứng một mình và không có dấu phẩy ngay sau.
x She provided many positive effects to our company. :: She had many positive effects on our company. :: Kết hợp từ đúng là have an effect on.
x Her achievements were very great. :: She had two great achievements this year. :: Great đã mạnh sẵn nên không dùng very.
x We thank her for her workings. :: We thank her for her hard work. :: Work không đếm được.
# Checklist 3 phút cuối
- Động từ đã chia đúng thì chưa? Việc đã xong trong năm nay dùng quá khứ đơn hoặc hiện tại hoàn thành.
- Ngôi thứ ba số ít có -s chưa?
- Danh từ đếm được số ít có a, an, the chưa?
- Đầu câu viết hoa, cuối câu có dấu chấm chưa? Giữa câu không viết hoa Her, She.
? Sửa: "Air pollution have bad effect to health." :: Air pollution has a bad effect on health.
? "This will lead to" đi với gì? :: Danh từ hoặc V-ing: This will lead to health problems.`);
  L('n6', 0, 'VNU Nghe và Nói bậc 3: cấu trúc và cách ôn', [
    'Nghe 20 câu, khoảng 25 phút, mỗi đoạn được nghe <b>hai lần</b>.',
    'Nói khoảng 8 phút: trả lời câu hỏi quen thuộc, rồi nói theo thẻ gợi ý.',
    'Điểm đạt là trung bình bốn kỹ năng từ <b>6,0</b>, không kỹ năng nào dưới 2,0.'
  ], `
> Biết bài nghe và bài nói diễn ra thế nào, và luyện bằng phần nào trong app.
# Bài nghe
| Phần | Nội dung | Số câu |
| 1 | thông báo, bài nói ngắn, chọn A, B, C | 7 |
| 2 | hội thoại ngắn, chọn A, B, C | 7 |
| 3 | hai đoạn dài hơn, đúng hay sai | 6 |
Nghe hai lần nên lần một chọn đáp án, lần hai kiểm tra lại. Cuối giờ có 5 phút chép sang phiếu.
# Luyện nghe trong app
- Trang VNU có các đề nghe đúng dạng, làm mỗi tuần một đề.
- Muốn luyện thêm: Part 4 của TOEIC giống phần 1, Part 3 giống phần 2.
- Nghe điền từ giúp bắt số, giờ, tên. Đây là thứ đề bậc 3 hỏi nhiều.
TOEIC khó hơn một chút, nên nghe được Part 3 và 4 là đủ sức cho bậc 3.
# Bài nói
| Phần | Việc cần làm | Thời gian |
| 1 | trả lời 3 đến 5 câu về bản thân, sở thích, gia đình | khoảng 3 phút |
| 2 | chọn 1 trong 2 thẻ, chuẩn bị 1 phút, nói theo 3 gợi ý, trả lời thêm 1 đến 2 câu | khoảng 5 phút |
# Công thức trả lời phần 1
Trả lời + lý do + ví dụ, khoảng 2 đến 3 câu.
= I like dogs *because* they are friendly. My family has a small dog called Lu. :: Tôi thích chó vì chúng thân thiện. Nhà tôi có một chú chó nhỏ tên Lu.
+ Đứng trước gương nói 2 phút mỗi ngày về một thẻ. Ghi âm rồi nghe lại một lần là thấy ngay chỗ ngập ngừng.
%%
# Khung nói theo thẻ
- Mở: I'd like to talk about ...
- Gợi ý 1 và 2: what, where, when. Kể một việc đã qua thì dùng *quá khứ đơn*.
- Gợi ý 3: how you felt. I felt ... because ...
- Kết: It was an experience I will never forget.
# Khi chưa nghe rõ hoặc bí từ
= Could you say that again, please? :: Thầy cô nhắc lại giúp em được không ạ?
= Let me think for a moment. :: Để em nghĩ một chút.
# Thẻ tự luyện
- Describe a trip you enjoyed: where you went, who you went with, why you enjoyed it.
- Describe a person who helped you: who the person is, how he or she helped you, how you felt.
- Describe a skill you want to learn: what it is, how you will learn it, why it is useful.
? Nghe lần một bị lỡ một câu thì làm gì? :: Bỏ qua, nghe tiếp câu sau, chờ lần hai.
? Được Nghe 5,0, Đọc 8,0, Viết 6,0, Nói 5,0 thì có đạt không? :: Đạt. Trung bình là 6,0 và không kỹ năng nào dưới 2,0.`);

  /* ngữ pháp trọng tâm trong ghi chú, trỏ tới bài đã có trong app */
  V.grammar = ['g17', 'g26', 'g8', 'g5', 'g7', 'g9', 'g32', 'g30', 'g1', 'g22', 'g4', 'g10'];

  /* ---------- đề viết. min: số từ tối thiểu, mins: số phút ---------- */
  V.write = [
    { id: 'w80', lv: 3, name: 'Bài 1: Nhân viên xuất sắc', min: 80, mins: 20,
      task: 'A staff member of your company has won the title "Best Employee of the Year". Use the prompts to write a paragraph about her for your company\'s website.',
      box: 'BEST EMPLOYEE OF THE YEAR\nName: Nguyen Thuy Ha\nPosition: Project manager\nYears of work experience: 10\nAchievement:\n+ Led 3 successful projects\n+ Won an office improvement contest',
      check: ['Nêu tên và chức vụ', 'Nêu 10 năm kinh nghiệm', 'Nêu cả hai thành tích', 'Có câu chúc mừng hoặc cảm ơn'],
      model: 'We are happy to introduce our Best Employee of the Year, Nguyen Thuy Ha. Ms. Ha is a project manager and has ten years of work experience. She is an important member of our team, and everyone enjoys working with her.\n\nThis year, she had two great achievements. First, she led three successful projects, which brought many new customers to our company. In addition, she won an office improvement contest with a simple idea to save paper. These results show not only her skills but also her hard work.\n\nWe congratulate Ms. Ha on this title and thank her for everything she has done.' },
    { id: 'w80b', lv: 3, name: 'Bài 1: Thông báo khóa học', min: 80, mins: 20,
      task: 'Your company is going to open a free English course for its staff. Use the prompts to write an announcement for the company\'s website.',
      box: 'ENGLISH COURSE FOR STAFF\nStarting date: 5 March\nTime: Tuesday and Thursday, 5.30 - 7.00 p.m.\nPlace: Meeting room 2\nBenefits:\n+ Improve speaking skills\n+ Receive a certificate\nRegister: by 25 February, email Ms. Lan',
      check: ['Nêu ngày bắt đầu, giờ và địa điểm', 'Nêu cả hai lợi ích', 'Nói cách đăng ký và hạn chót', 'Dùng đúng on, at, in, by với thời gian'],
      model: 'We are pleased to announce a free English course for all members of staff. The course will start on 5 March. Classes will take place in meeting room 2 every Tuesday and Thursday from 5.30 to 7.00 p.m.\n\nThere are two main benefits. First, the course will help you improve your speaking skills, so you can talk to foreign customers with more confidence. Second, you will receive a certificate at the end of the course.\n\nIf you are interested, please send an email to Ms. Lan by 25 February. The number of places is limited, so register early. We look forward to seeing you in class.' },
    { id: 'w100', lv: 3, name: 'Bài 2: Ảnh hưởng của mạng xã hội', min: 100, mins: 20,
      task: 'Write a paragraph about the effects of social media on young people\'s lives.',
      check: ['Câu đầu nêu ý chung', 'Có ít nhất hai ảnh hưởng', 'Mỗi ảnh hưởng có giải thích hoặc ví dụ', 'Có câu kết'],
      model: 'Social media has both good and bad effects on young people\'s lives. On the positive side, it helps them stay in touch with friends and family who live far away. It is also a useful place to learn. For example, many students watch free videos to practise English or prepare for exams. However, social media can be harmful if it is used too much. Some teenagers spend five or six hours a day on their phones, so they sleep less and cannot concentrate at school. In addition, they may feel sad when they compare their lives with the perfect photos of others. In conclusion, social media is useful, but young people should limit their time online in order to protect their health.' },
    { id: 'w100b', lv: 3, name: 'Bài 2: Lợi ích của việc đi xe buýt', min: 100, mins: 20,
      task: 'Write a paragraph about the benefits of using public transport in big cities.',
      check: ['Câu đầu nêu ý chung', 'Có ít nhất hai lợi ích', 'Mỗi lợi ích có giải thích hoặc ví dụ', 'Có câu kết'],
      model: 'Using public transport brings many benefits to people who live in big cities. First, it helps to reduce traffic. One bus can carry fifty passengers, so there are fewer cars and motorbikes on the road. Second, it is good for the environment because it produces less pollution for each person. As a result, the air is cleaner and people suffer from fewer health problems. Another advantage is that it saves money. For example, a monthly bus ticket for students is much cheaper than petrol and parking. Finally, passengers can read or relax during the journey instead of driving. In conclusion, public transport is good not only for each person but also for the whole city, so we should use it more often.' }
  ];
})(window.TOEIC);

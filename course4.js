/* Giáo trình tự soạn, phần 4: bài tập đi kèm bài giảng.
 * T.fix  : câu sửa lỗi cho từng bài ngữ pháp, mỗi dòng là: câu sai :: câu đúng :: vì sao
 * T.hunt : đoạn văn tìm lỗi. Chỗ sai viết [từ sai|từ đúng|mã bài|vì sao]
 * Câu Part 5 bổ sung: đáp án đúng luôn viết đầu tiên, app tự xáo thứ tự. */
(function (T) {
  const F = {
g1: `
The manage of the hotel answered our question. :: The manager of the hotel answered our question. :: Sau The, trước of cần danh từ.
The staff was very help during our stay. :: The staff was very helpful during our stay. :: Sau was very cần tính từ.
Please check the address careful before mailing. :: Please check the address carefully before mailing. :: Tả động từ check nên cần trạng từ.`,
g2: `
Our store open at nine every morning. :: Our store opens at nine every morning. :: store số ít, hiện tại đơn thêm -s.
Mr. Lim is usually taking the train to work. :: Mr. Lim usually takes the train to work. :: usually báo thói quen.
The painters work in the lobby right now. :: The painters are working in the lobby right now. :: right now báo việc đang diễn ra.`,
g3: `
We have received your letter two days ago. :: We received your letter two days ago. :: ago là mốc đã khép lại.
Ms. Bae worked here since 2018. :: Ms. Bae has worked here since 2018. :: since kéo tới hiện tại.
The prices have rose twice this year. :: The prices have risen twice this year. :: Sau have là cột 3.`,
g4: `
If the client will call, please take a message. :: If the client calls, please take a message. :: Vế if không dùng will.
The company is going to hiring ten people next year. :: The company is going to hire ten people next year. :: be going to + V nguyên mẫu.
We will let you know as soon as the parts will arrive. :: We will let you know as soon as the parts arrive. :: Sau as soon as dùng hiện tại đơn.`,
g5: `
The training session is in Monday at 2 P.M. :: The training session is on Monday at 2 P.M. :: Thứ đi với on.
Our office is in the fifth floor. :: Our office is on the fifth floor. :: Tầng đi với on.
The café is closed until March since May. :: The café is closed from March to May. :: Khoảng từ lúc này tới lúc kia dùng from ... to.`,
g6: `
Ms. Ortiz left hers umbrella in the taxi. :: Ms. Ortiz left her umbrella in the taxi. :: Trước danh từ dùng tính từ sở hữu.
Please ask they to wait in the lobby. :: Please ask them to wait in the lobby. :: Sau động từ dùng tân ngữ.
The company changed it's name last year. :: The company changed its name last year. :: it's là it is; sở hữu là its.`,
g7: `
The invoices sent yesterday by the accounting team. :: The invoices were sent yesterday by the accounting team. :: Hóa đơn được gửi: were + V3.
A meeting will hold in Room 5. :: A meeting will be held in Room 5. :: Cuộc họp được tổ chức: will be + V3.
The accident was occurred near the gate. :: The accident occurred near the gate. :: occur không có bị động.`,
g8: `
Despite it was raining, the tour went ahead. :: Although it was raining, the tour went ahead. :: Phía sau là câu nên dùng liên từ.
Because the bad weather, the ferry was canceled. :: Because of the bad weather, the ferry was canceled. :: Phía sau là cụm danh từ.
During the guests were eating, a band played. :: While the guests were eating, a band played. :: Phía sau là câu nên dùng while.`,
g9: `
The clerk which helped me was very kind. :: The clerk who helped me was very kind. :: Người thì dùng who.
We hired a firm who prices are fair. :: We hired a firm whose prices are fair. :: prices là của firm nên dùng whose.
The employees who works at night get extra pay. :: The employees who work at night get extra pay. :: Động từ chia theo employees.`,
g10: `
This printer is more fast than the old one. :: This printer is faster than the old one. :: fast là tính từ ngắn.
It is the more popular dish on the menu. :: It is the most popular dish on the menu. :: Có the và phạm vi on the menu: so sánh nhất.
They decided opening a second store. :: They decided to open a second store. :: decide + to V.`,
g11: `
We received many informations about the event. :: We received a lot of information about the event. :: information không đếm được.
Every guests will receive a gift. :: Every guest will receive a gift. :: every + số ít.
Three woman were chosen for the project. :: Three women were chosen for the project. :: Số nhiều của woman là women.`,
g12: `
The price of the tickets have gone up. :: The price of the tickets has gone up. :: Chủ ngữ chính là price.
Everyone in the two offices know the rule. :: Everyone in the two offices knows the rule. :: everyone đi với số ít.
There is several boxes in the hallway. :: There are several boxes in the hallway. :: Chủ ngữ thật là several boxes.`,
g13: `
All visitors must to sign in at the front desk. :: All visitors must sign in at the front desk. :: Sau must không có to.
The report should finished by noon. :: The report should be finished by noon. :: Báo cáo được làm xong: should be + V3.
Does the hotel offers free parking? :: Does the hotel offer free parking? :: does đã mang -s nên động từ về dạng gốc.`,
g14: `
By the time the police came, the driver has left. :: By the time the police came, the driver had left. :: Vế kia là quá khứ đơn: had + V3.
By next month, we will finished the new bridge. :: By next month, we will have finished the new bridge. :: Xong trước một mốc tương lai.
The shop had opened yesterday at ten. :: The shop opened yesterday at ten. :: Chỉ có một việc nên không cần had.`,
g15: `
If I was the director, I will hire more people. :: If I were the director, I would hire more people. :: Loại 2: were và would.
If we would have known, we would have come earlier. :: If we had known, we would have come earlier. :: would không nằm trong vế if.
Should you needs help, call this number. :: Should you need help, call this number. :: Sau Should you là nguyên mẫu.`,
g16: `
The speech was so bored that some guests left. :: The speech was so boring that some guests left. :: Bài nói gây chán nên dùng -ing.
Please read the attaching file. :: Please read the attached file. :: Tệp được đính kèm.
We are interesting in your offer. :: We are interested in your offer. :: Người cảm thấy thì dùng -ed.`,
g17: `
She works for an European airline. :: She works for a European airline. :: European mở đầu bằng âm ju.
Our manager is best speaker in the company. :: Our manager is the best speaker in the company. :: So sánh nhất cần the.
We need new printer for the front office. :: We need a new printer for the front office. :: printer đếm được số ít, phải có a.`,
g18: `
The road is been repaired this week. :: The road is being repaired this week. :: Đang được sửa: is being + V3.
All staff are require to wear badges. :: All staff are required to wear badges. :: be + V3 + to V.
Guests are very satisfied by of the food. :: Guests are very satisfied with the food. :: satisfied đi với with.`,
g19: `
Our success depends of your support. :: Our success depends on your support. :: depend on.
Who is responsible to the budget? :: Who is responsible for the budget? :: responsible for.
The hotel provides guests by free breakfast. :: The hotel provides guests with free breakfast. :: provide người with vật.`,
g20: `
Please return the applications form by Friday. :: Please return the application form by Friday. :: Danh từ phụ ở số ít.
We stayed in a five-stars hotel. :: We stayed in a five-star hotel. :: Số + danh từ đứng trước danh từ thì bỏ -s.
The sale team met its target. :: The sales team met its target. :: Cụm cố định sales team.`,
g21: `
This chair is as comfortable than that one. :: This chair is as comfortable as that one. :: as ... as.
The sooner you order, the soon it will arrive. :: The sooner you order, the sooner it will arrive. :: Hai vế đều là the + so sánh hơn.
The new system is very faster. :: The new system is much faster. :: Nhấn mạnh so sánh hơn dùng much.`,
g22: `
The team worked hardly to finish on time. :: The team worked hard to finish on time. :: hardly nghĩa là hầu như không.
He arrives usually before eight. :: He usually arrives before eight. :: Trạng từ tần suất đứng trước động từ thường.
Near fifty people applied for the job. :: Nearly fifty people applied for the job. :: Trước con số dùng nearly.`,
g23: `
The supervisor made us to stay late. :: The supervisor made us stay late. :: make + người + V nguyên mẫu.
I had my car repair at the garage. :: I had my car repaired at the garage. :: Xe được sửa: have + vật + V3.
We request that every guest shows an ID card. :: We request that every guest show an ID card. :: Sau request that là nguyên mẫu.`,
g24: `
We hope the weather does not effect our plans. :: We hope the weather does not affect our plans. :: Cần động từ affect.
Everyone attended accept Mr. Kwon. :: Everyone attended except Mr. Kwon. :: except nghĩa là trừ.
Please be careful not to loose your key card. :: Please be careful not to lose your key card. :: lose là động từ làm mất.`,
g25: `
Could you tell me where is the exit? :: Could you tell me where the exit is? :: Câu hỏi gián tiếp không đảo.
That we need is more time. :: What we need is more time. :: need thiếu tân ngữ nên dùng What.
We talked about if to hire a new driver. :: We talked about whether to hire a new driver. :: Sau giới từ và trước to V dùng whether.`,
g26: `
We need other week to finish the work. :: We need another week to finish the work. :: another + số ít.
Some guests chose fish, and other chose beef. :: Some guests chose fish, and others chose beef. :: Đứng một mình thì dùng others.
Is there important anything in the letter? :: Is there anything important in the letter? :: Tính từ đứng sau anything.`,
g27: `
Sales increased steadily since last June. :: Sales have increased steadily since last June. :: since đi với hiện tại hoàn thành.
When the lights went out, we have a meeting. :: When the lights went out, we were having a meeting. :: Việc đang dở trong quá khứ.
Next week the team is visited two factories. :: Next week the team will visit two factories. :: Next week là tương lai, và đội tự đi thăm.`,
g28: `
The manager's approve is needed for this order. :: The manager's approval is needed for this order. :: Sau 's cần danh từ.
This is a very effect way to save money. :: This is a very effective way to save money. :: Trước danh từ way cần tính từ, đuôi -ive.
We must strength our security system. :: We must strengthen our security system. :: Sau must cần động từ, đuôi -en.`,
g29: `
Each application must bring two photographs. :: Each applicant must bring two photographs. :: Người mới mang ảnh tới.
Thank you for your kind assistant. :: Thank you for your kind assistance. :: Cảm ơn sự giúp đỡ.
Our biggest competition, Harlow Foods, closed two stores. :: Our biggest competitor, Harlow Foods, closed two stores. :: Một công ty cụ thể là competitor.`,
g30: `
We look forward to hear from you. :: We look forward to hearing from you. :: to là giới từ, sau nó là V-ing.
The bank refused changing the interest rate. :: The bank refused to change the interest rate. :: refuse + to V.
Please avoid to park near the entrance. :: Please avoid parking near the entrance. :: avoid + V-ing.`,
g31: `
You can pay either online and at the counter. :: You can pay either online or at the counter. :: either đi với or.
Neither the lift or the stairs are open. :: Neither the lift nor the stairs are open. :: neither đi với nor.
It was so a busy day that we skipped lunch. :: It was such a busy day that we skipped lunch. :: Có danh từ day nên dùng such.`,
g32: `
The woman sits near the window is our new designer. :: The woman sitting near the window is our new designer. :: Động từ chính là is, nên phần kia rút gọn thành V-ing.
The goods shipping last week have arrived. :: The goods shipped last week have arrived. :: Hàng được gửi: V3.
Anyone wants to join should sign the list. :: Anyone wanting to join should sign the list. :: Hoặc Anyone who wants. Động từ chính là should sign.`,
g33: `
When entered the lab, wear safety glasses. :: When entering the lab, wear safety glasses. :: Bạn tự vào, lại có tân ngữ the lab.
Before sign the contract, read every page. :: Before signing the contract, read every page. :: before + V-ing.
The work was finished as plan. :: The work was finished as planned. :: Cụm cố định as planned.`,
g34: `
The gift shop stays open by 8 P.M. :: The gift shop stays open until 8 P.M. :: stay là việc kéo dài.
Several phones rang for the presentation. :: Several phones rang during the presentation. :: presentation là sự kiện.
She divided the work between the five interns. :: She divided the work among the five interns. :: Từ ba người trở lên dùng among.`,
g35: `
The hotel was full. Although, we found a room nearby. :: The hotel was full. However, we found a room nearby. :: Trước dấu phẩy cần trạng từ nối.
The road is closed. Otherwise, please use Elm Street. :: The road is closed. Therefore, please use Elm Street. :: Câu sau là kết quả.
Do not call the office. In addition, send an e-mail. :: Do not call the office. Instead, send an e-mail. :: Đừng làm A, làm B thay thế.`,
g36: `
Whoever want a ticket should see Ms. Hahn. :: Whoever wants a ticket should see Ms. Hahn. :: whoever đi với động từ số ít.
You may sit whatever you like. :: You may sit wherever you like. :: Nói về chỗ ngồi: bất cứ nơi nào.
Whatever tired he is, he always smiles. :: However tired he is, he always smiles. :: Trước tính từ dùng however.`,
g37: `
I am writing in behalf of our director. :: I am writing on behalf of our director. :: on behalf of.
Please reserve your seat on advance. :: Please reserve your seat in advance. :: in advance.
In spite the cost, the board agreed. :: In spite of the cost, the board agreed. :: in spite phải có of.`
  };
  T.fix = {};
  for (const id in F) T.fix[id] = F[id].trim().split('\n').map(l => l.split(' :: '));

  T.hunt = [
    { id: 'e1', name: 'Tìm lỗi đầu vào: thư của trung tâm hội nghị', goal: 'Làm trước khi học để biết mình yếu phần nào.', text: `Dear Ms. Carter,
Thank you for your interest in the Lakeside Conference Center. We [have open|opened|g3|Có mốc in 2015 đã khép lại nên dùng quá khứ đơn.] our doors in 2015, and since then we [hosted|have hosted|g3|since then kéo tới hiện tại nên dùng have + V3.] more than two hundred events. The center is close to [a|an|g17|airport bắt đầu bằng âm nguyên âm.] airport, so your guests can reach us [easy|easily|g22|Tả động từ reach nên cần trạng từ.].
We have ten meeting [room|rooms|g11|Sau ten là danh từ số nhiều.], and each room [are|is|g12|each đi với động từ số ít.] equipped with a large screen. All of our [equipments|equipment|g11|equipment không đếm được, không thêm -s.] is checked every morning. The main hall is now [more larger|larger|g10|Chỉ dùng một dấu so sánh.] than it was last year. On sunny days, lunch [can served|can be served|g7|Bữa trưa được phục vụ: can be + V3.] in the garden.
Last spring, your assistant visited the center and met with my colleague and [I|me|g6|Sau giới từ with dùng tân ngữ. Che my colleague: with me.]. He asked us [sending|to send|g30|ask + người + to V.] you a price list, which is attached to this letter.
To reserve the hall, please pay the deposit [until|by|g34|Trả một lần trước hạn thì dùng by.] May 10. We hope to receive a quick [respond|response|g28|Sau tính từ quick cần danh từ.] from you. If you need further [advise|advice|g24|advise là động từ, advice là danh từ.], please call me at any time. We look forward to [welcome|welcoming|g30|to ở đây là giới từ, sau nó là V-ing.] you.` },
    { id: 'e2', name: 'Tìm lỗi tổng kết: thông báo chuyển văn phòng', goal: 'Làm sau khi học xong các chuyên đề để xem mình đã tiến bộ tới đâu.', text: `After twelve years on Pine Street, our company [is move|is moving|g2|Kế hoạch đã sắp xếp: is + V-ing.] to a new building next month. The decision [was make|was made|g7|Bị động cần V3: made.] in January, after the managers had visited six different [property|properties|g11|Sau six different là số nhiều; phụ âm + y đổi thành -ies.]. The new office is only ten minutes from here, and it is [near|nearly|g22|Trước twice cần trạng từ nghĩa là gần như.] twice as large as our current one.
We know that a move is never simple. To make it [easily|easy|g1|make + tân ngữ + tính từ.], we have hired [a|an|g17|experienced bắt đầu bằng âm nguyên âm.] experienced moving company. Its workers will pack the computers, but employees must pack [they|their|g6|Trước danh từ desks cần tính từ sở hữu.] own desks. The boxes will [be arrive|arrive|g7|arrive không có bị động.] at the new office on Friday morning.
Parking will also change. There are [less|fewer|g11|spaces đếm được nên dùng fewer.] parking spaces at the new building, so we encourage everyone [take|to take|g30|encourage + người + to V.] the bus. Staff members [which|who|g9|Người thì dùng who.] need a space should write to Mr. Adams. He is responsible [of|for|g19|responsible đi với for.] all parking permits.
The moving team has already [began|begun|g3|Sau has là cột 3.] to work on the plan. Last week they [have tested|tested|g3|Last week là mốc đã khép lại.] the phones and the Internet connection. We thank you for your [patient|patience|g28|Sau your cần danh từ.] and hope that the change will have a positive [affect|effect|g24|Sau tính từ positive cần danh từ effect.] on your work.` }
  ];
  /* Nhóm lỗi để chấm "đã vững" hay "cần ôn". */
  T.huntKinds = [['Danh từ số ít, số nhiều', ['g11']], ['Dạng từ', ['g1', 'g28']], ['Mạo từ', ['g17']], ['Đại từ', ['g6', 'g9']], ['Trạng từ và so sánh', ['g10', 'g22']],
    ['Dạng động từ', ['g12', 'g30']], ['Thì', ['g2', 'g3']], ['Chủ động và bị động', ['g7']], ['Giới từ', ['g19', 'g34']], ['Từ dễ nhầm', ['g24']]];

  [
    ['g17', 1, 'The marketing team hired ------- outside consultant last month.', ['an', 'a', 'these', 'several'], 'Consultant số ít; từ ngay sau là outside, bắt đầu bằng âm nguyên âm.'],
    ['g17', 1, 'Ms. Reyes is ------- only employee who speaks Portuguese.', ['the', 'a', 'an', 'some'], 'Only luôn đi với the.'],
    ['g17', 2, 'All cooks must wear ------- uniform while working in the kitchen.', ['a', 'an', 'these', 'several'], 'Uniform đọc bắt đầu bằng âm ju nên dùng a.'],
    ['g17', 3, '------- number of complaints has fallen since the new system was installed.', ['The', 'A', 'An', 'Every'], 'Động từ has ở số ít nên là The number of (số lượng).'],
    ['g17', 3, '------- number of employees have asked about the new parking policy.', ['A', 'The', 'An', 'Every'], 'Động từ have ở số nhiều nên là A number of (nhiều).'],
    ['g17', 2, 'The shuttle bus to the airport runs twice ------- hour.', ['an', 'a', 'the', 'of'], 'Mỗi giờ hai chuyến: twice an hour. Chữ h trong hour câm.'],
    ['g17', 1, 'The conference center is on ------- top floor of the building.', ['the', 'a', 'an', 'some'], 'Chỉ có một tầng trên cùng nên dùng the.'],
    ['g17', 2, 'Mr. Olsen earned ------- MBA from a university in Toronto.', ['an', 'a', 'these', 'many'], 'MBA đọc bắt đầu bằng em, là âm nguyên âm.'],
    ['g17', 1, 'This hotel has ------- same owner as the restaurant next door.', ['the', 'a', 'an', 'every'], 'Same luôn đi với the.'],
    ['g17', 2, 'Visitors may not bring ------- food into the laboratory.', ['any', 'a', 'many', 'these'], 'Food không đếm được, câu phủ định nên dùng any.'],
    ['g17', 2, '------- tickets on the front desk are for our guests from Seoul.', ['The', 'A', 'An', 'Every'], 'On the front desk cho biết là vé nào, và tickets số nhiều nên dùng The.'],
    ['g17', 1, 'We need ------- replacement part before we can repair the copier.', ['a', 'an', 'these', 'several'], 'Part đếm được số ít, replacement bắt đầu bằng âm phụ âm.'],
    ['g17', 3, 'Our warehouse is larger than ------- of our main competitor.', ['that', 'those', 'this', 'it'], 'That thay cho the warehouse, danh từ số ít.'],
    ['g17', 1, 'The clinic is looking for ------- experienced nurse to work on weekends.', ['an', 'a', 'several', 'many'], 'Nurse số ít; experienced bắt đầu bằng âm nguyên âm.'],

    ['g11', 1, 'Two ------- from the Osaka branch will visit us on Thursday.', ['employees', 'employee', 'employs', 'employment'], 'Sau two cần danh từ đếm được số nhiều.'],
    ['g11', 2, 'The store sells kitchen ------- made of recycled wood.', ['shelves', 'shelf', 'shelfs', 'shelve'], 'Không có mạo từ nên cần số nhiều; shelf đổi thành shelves.'],
    ['g11', 1, 'More than forty ------- attended the grand opening.', ['people', 'person', 'personal', 'personally'], 'Sau forty cần số nhiều: people.'],
    ['g11', 2, 'There are ------- customers in the store on weekdays than on weekends.', ['fewer', 'less', 'little', 'much'], 'Customers đếm được, có than: fewer.'],
    ['g11', 2, 'The new machine uses ------- electricity than the old one.', ['less', 'fewer', 'few', 'many'], 'Electricity không đếm được, có than: less.'],
    ['g11', 3, 'The financial ------- in this report were prepared by two consultants.', ['analyses', 'analysis', 'analyze', 'analyzed'], 'Động từ were cần chủ ngữ số nhiều: analyses.'],

    ['g7', 1, 'The old equipment ------- next week.', ['will be replaced', 'will replace', 'replaced', 'was replacing'], 'Thiết bị được thay, thời điểm next week: will be replaced.'],
    ['g7', 3, 'The lobby was ------- painted when the guests checked in.', ['being', 'been', 'be', 'is'], 'Đang được sơn trong quá khứ: was being painted.'],
    ['g7', 2, 'Your order ------- and will leave our warehouse this afternoon.', ['has been packed', 'has packed', 'is packing', 'packs'], 'Đơn hàng được đóng gói: has been packed.'],
    ['g7', 3, 'The winner of the design contest ------- at tomorrow\'s dinner.', ['is going to be announced', 'is going to announce', 'announced', 'has announced'], 'Tên người thắng được công bố, việc ngày mai: is going to be announced.'],
    ['g18', 1, 'Drivers are ------- to show their permits at the gate.', ['required', 'requiring', 'requires', 'requirement'], 'Be required to + V: phải.'],
    ['g18', 2, 'The museum is known ------- its collection of old maps.', ['for', 'as', 'by', 'to'], 'Known for: nổi tiếng vì điều gì.'],
    ['g18', 3, 'Our company is committed to ------- waste at all of its factories.', ['reducing', 'reduce', 'reduces', 'reduction'], 'To ở đây là giới từ, có tân ngữ waste phía sau nên dùng V-ing.'],

    ['g24', 2, 'We regret that we cannot ------- personal checks.', ['accept', 'except', 'excerpt', 'access'], 'Accept: nhận. Except là giới từ, nghĩa là trừ.'],
    ['g24', 1, 'The gift shop is open every day ------- Monday.', ['except', 'accept', 'expect', 'access'], 'Mở mọi ngày trừ thứ Hai: except.'],
    ['g24', 2, 'Passengers should ------- to Gate 12 for boarding.', ['proceed', 'precede', 'process', 'produce'], 'Proceed to: đi tới. Precede nghĩa là đi trước.'],
    ['g24', 3, 'A short safety video will ------- the factory tour.', ['precede', 'proceed', 'progress', 'persuade'], 'Video chiếu trước chuyến tham quan: precede, có tân ngữ.'],
    ['g24', 2, 'Keep your receipt so that you do not ------- your right to a refund.', ['lose', 'loose', 'loss', 'lost'], 'Sau do not cần động từ nguyên mẫu: lose.'],
    ['g24', 2, 'The mechanic found a ------- wire behind the control panel.', ['loose', 'lose', 'loosely', 'loss'], 'Trước danh từ wire cần tính từ loose: lỏng.'],
    ['g24', 1, 'The library provides a ------- place to study.', ['quiet', 'quite', 'quietly', 'quit'], 'Quiet: yên tĩnh. Quite: khá.'],
    ['g24', 2, 'The new office is ------- spacious, so everyone has enough room.', ['quite', 'quiet', 'quietly', 'quit'], 'Trước tính từ spacious cần trạng từ quite: khá.'],
    ['g24', 2, 'Train ------- will rise by five percent in January.', ['fares', 'fairs', 'farms', 'fairly'], 'Fare: tiền vé tàu xe. Fair: hội chợ.'],
    ['g24', 1, 'Sales were higher in May ------- in April.', ['than', 'then', 'that', 'them'], 'So sánh hơn higher đi với than.'],
    ['g24', 1, 'Complete the form, and ------- give it to the receptionist.', ['then', 'than', 'that', 'them'], 'Then: sau đó.'],
    ['g24', 3, 'The delivery date ------- affected by the holiday.', ['may be', 'maybe', 'may', 'might'], 'Trước affected cần động từ bị động: may be. Maybe viết liền là trạng từ.'],
    ['g24', 3, 'The building is ------- against fire and flood damage.', ['insured', 'assured', 'ensured', 'issued'], 'Insure against: mua bảo hiểm cho rủi ro gì.'],
    ['g24', 3, 'The manager ------- the customers that their orders would arrive on time.', ['assured', 'ensured', 'insured', 'secured'], 'Assure + người + that: cam đoan với ai.'],
    ['g24', 2, 'The city ------- approved the plan for a new stadium.', ['council', 'counsel', 'console', 'counseling'], 'City council: hội đồng thành phố.'],
    ['g24', 2, 'For ------- information, please visit our Web site.', ['further', 'farther', 'farthest', 'far'], 'Further information: thông tin thêm. Farther chỉ khoảng cách.'],
    ['g24', 3, 'The shuttle drives ------- the museum on its way to the hotel.', ['past', 'passed', 'passes', 'pass'], 'Câu đã có động từ drives nên cần giới từ past: ngang qua.'],
    ['g24', 2, 'The rain had little ------- on attendance at the festival.', ['effect', 'affect', 'effective', 'affected'], 'Have an effect on: có ảnh hưởng tới. Sau little cần danh từ.']
  ].forEach(([t, d, q, o, e], i) => T.p5.push({ id: 'p5-c4-' + (i + 1), t, d, q, o, a: 0, e }));
})(window.TOEIC);

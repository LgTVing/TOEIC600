/* Đề 2, Part 2 và Part 5: câu hỏi tự soạn theo dạng đề TOEIC (không lấy từ đề thi chính thức của ETS).
 * Đáp án đúng luôn viết đầu tiên, app tự xáo thứ tự khi hiển thị. */
(function (T) {
  const p2 = [
    [1, "Who left this umbrella by the door?", ["I think it's Ms. Reed's.", "It's going to rain.", "Close the door, please."], "Who hỏi người: của cô Reed. Câu nói về mưa chỉ liên quan đến umbrella, không trả lời câu hỏi."],
    [1, "When will the new employees start?", ["Next Monday morning.", "In the training room.", "Twelve people."], "When hỏi thời gian: sáng thứ Hai tới. Hai câu còn lại trả lời cho Where và How many."],
    [1, "Where did you buy that briefcase?", ["At a shop near the station.", "For my business trip.", "It was forty dollars."], "Where hỏi nơi chốn: ở cửa hàng gần nhà ga. Forty dollars trả lời cho How much."],
    [1, "How do you usually get to work?", ["I take the number six bus.", "At eight thirty.", "Yes, it works well."], "How ... get to hỏi phương tiện: đi xe buýt số 6. Bẫy lặp từ work."],
    [1, "Is the bank open on Saturdays?", ["Only until noon.", "Open an account, please.", "I went last Saturday."], "Câu hỏi Yes/No có thể đáp thẳng thông tin: chỉ mở đến trưa. Hai câu còn lại lặp từ open và Saturday."],
    [2, "Why did Mr. Cole leave early?", ["He had a dentist appointment.", "At four o'clock.", "The leaves are falling."], "Why hỏi lý do: có hẹn nha sĩ. Bẫy: leaves (lá cây) nghe giống leave."],
    [2, "What did you think of the presentation?", ["It was a little too long.", "In the main hall.", "I'll present it to her."], "What did you think of hỏi ý kiến: hơi dài. Bẫy present lặp gốc từ presentation."],
    [2, "Which candidate did you like best?", ["The one from Osaka.", "It's the best price.", "Candy is over there."], "Which hỏi lựa chọn, đáp bằng The one ... rất hay gặp. Candy nghe giống candidate."],
    [2, "How often is the equipment inspected?", ["Twice a year.", "By a technician.", "Yes, I expected it."], "How often hỏi tần suất: hai lần mỗi năm. Expected nghe giống inspected."],
    [2, "Do you know where the stapler is?", ["Try the top drawer.", "No, it's a new table.", "I know him well."], "Câu hỏi gián tiếp về vị trí: thử tìm ngăn kéo trên cùng. Table nghe giống stapler."],
    [2, "Shouldn't we order more paper?", ["Yes, we're almost out.", "In alphabetical order.", "The newspaper arrived."], "Câu hỏi phủ định gợi ý: đúng, gần hết giấy rồi. Hai câu kia lặp order và paper."],
    [2, "Would you mind closing the window?", ["Not at all.", "It's a nice view.", "The store closes at six."], "Would you mind ... đồng ý thì đáp Not at all (không phiền gì)."],
    [2, "Let's take a short break before the next session.", ["Good idea. I need some coffee.", "It isn't broken.", "Session three was full."], "Lời đề nghị, đáp đồng ý: ý hay đấy. Broken nghe giống break."],
    [2, "You're coming to the dinner tonight, aren't you?", ["I wouldn't miss it.", "She came by taxi.", "The food was excellent."], "Câu hỏi đuôi: I wouldn't miss it nghĩa là chắc chắn sẽ đến. Dinner là tối nay nên câu dùng quá khứ was không hợp."],
    [2, "Do you want to meet in person or online?", ["Either is fine with me.", "Yes, I met her.", "That person is my boss."], "Câu hỏi lựa chọn: cách nào cũng được. Không đáp Yes/No cho câu hỏi or."],
    [2, "Has the shipment from Busan arrived?", ["It's been delayed until Friday.", "By ship or by plane.", "He arrived last night."], "Đáp gián tiếp: bị hoãn đến thứ Sáu, tức là chưa đến. Bẫy ship, arrived."],
    [2, "Who should I talk to about my paycheck?", ["The accounting department can help you.", "Check it twice.", "I paid in cash."], "Who có thể đáp bằng tên phòng ban: phòng kế toán. Bẫy check, paid."],
    [2, "How many chairs do we need for the workshop?", ["Let me check the sign-up sheet.", "The shop is closed.", "She's the chairperson."], "Đáp gián tiếp: để tôi xem danh sách đăng ký, tức là chưa biết số lượng. Bẫy shop, chair."],
    [3, "When is the client visiting our factory?", ["Didn't you get the e-mail?", "In the factory cafeteria.", "Yes, it was a nice visit."], "Đáp bằng một câu hỏi khác: bạn chưa nhận e-mail à, ý là thông tin ở trong e-mail."],
    [3, "Why hasn't the sign been replaced yet?", ["The new one is still being printed.", "Please sign here.", "In place of Mr. Yoon."], "Lý do: biển mới vẫn đang được in. Bẫy sign (ký tên) và place."],
    [3, "Can you join us for lunch?", ["I have a deadline at two.", "The lunch menu is on the wall.", "He joined the company in May."], "Từ chối gián tiếp: tôi có hạn chót lúc 2 giờ. Hai câu kia lặp lunch và join."],
    [3, "I can't open the file you sent me.", ["I'll send it in a different format.", "The cabinet is over there.", "It opens at ten."], "Câu trần thuật nêu vấn đề, đáp bằng cách giải quyết: gửi lại ở định dạng khác."],
    [3, "Where are we going to put all these samples?", ["Isn't there space in the storage room?", "They're simple to use.", "We put it off."], "Đáp bằng câu hỏi gợi ý: phòng kho còn chỗ mà. Simple nghe giống samples; put off là hoãn."],
    [3, "The elevator is being repaired again.", ["I guess we're taking the stairs.", "A pair of shoes.", "On the tenth floor."], "Câu trần thuật, đáp hợp lý: vậy ta đi thang bộ thôi. Pair nghe giống repair."],
    [3, "Do you have the budget figures for next year?", ["Ms. Olsen is still working on them.", "I figured it out last year.", "It's a budget hotel."], "Đáp gián tiếp: cô Olsen vẫn đang làm, tức là chưa có. Bẫy figure, budget."]
  ];
  p2.forEach(([d, q, o, e], i) => T.p2.push({ id: 'p2-' + (26 + i), d, q, o, a: 0, e }));

  const p5 = [
    ["g1", 1, "The company offers ------- prices on office furniture.", ["reasonable", "reason", "reasonably", "reasoning"], "Trước danh từ prices cần tính từ: reasonable (hợp lý)."],
    ["g1", 2, "The marketing director spoke ------- about the new campaign.", ["enthusiastically", "enthusiastic", "enthusiasm", "enthusiast"], "Bổ nghĩa cho động từ spoke cần trạng từ: enthusiastically (đầy nhiệt huyết)."],
    ["g1", 2, "Customer ------- is the main goal of our support team.", ["satisfaction", "satisfy", "satisfied", "satisfactorily"], "Customer satisfaction (sự hài lòng của khách hàng) là cụm danh từ làm chủ ngữ."],
    ["g1", 2, "The new scanner is more ------- than the old model.", ["reliable", "reliably", "rely", "reliability"], "Sau is more ... than cần tính từ: reliable (đáng tin cậy)."],
    ["g1", 3, "Ms. Duarte made a ------- argument for opening a second branch.", ["convincing", "convinced", "convince", "convincingly"], "Lập luận có tính thuyết phục người khác: tính từ đuôi -ing, convincing. Convinced là bị thuyết phục, dùng cho người."],
    ["g2", 1, "The shuttle bus ------- the hotel every thirty minutes.", ["leaves", "leaving", "leave", "is left"], "Lịch lặp lại (every thirty minutes) dùng hiện tại đơn, chủ ngữ số ít: leaves."],
    ["g2", 2, "The technicians ------- the network at the moment, so the Internet is slow.", ["are checking", "check", "checked", "have been checked"], "At the moment là dấu hiệu hiện tại tiếp diễn: are checking."],
    ["g2", 2, "Mr. Abe usually ------- by train, but today he is driving.", ["commutes", "commuting", "is commuting", "commute"], "Usually chỉ thói quen, dùng hiện tại đơn: commutes."],
    ["g3", 1, "Ms. Novak ------- the contract two days ago.", ["signed", "signs", "has signed", "will sign"], "Two days ago là mốc quá khứ xác định, dùng quá khứ đơn: signed."],
    ["g3", 2, "Sales ------- steadily since the store was renovated.", ["have risen", "rise", "are rising", "will rise"], "Since + mốc quá khứ, mệnh đề chính dùng hiện tại hoàn thành: have risen."],
    ["g3", 2, "The committee has not ------- a decision yet.", ["made", "make", "making", "makes"], "Has not + V3: has not made a decision yet (chưa ra quyết định)."],
    ["g4", 1, "The new branch ------- next month if the permits arrive on time.", ["will open", "opened", "has opened", "opening"], "Câu điều kiện loại 1: if + hiện tại đơn, mệnh đề chính dùng will + động từ."],
    ["g4", 2, "Please call the front desk if your room key ------- not work.", ["does", "will", "did", "is"], "Mệnh đề if dùng hiện tại đơn, không dùng will: does not work."],
    ["g4", 2, "We will send you a confirmation as soon as we ------- your payment.", ["receive", "will receive", "received", "receiving"], "Sau as soon as nói về tương lai vẫn dùng hiện tại đơn: receive."],
    ["g5", 2, "The parking area is located directly ------- the main building.", ["behind", "among", "during", "into"], "Chỉ vị trí so với một tòa nhà: behind (phía sau). Among dùng cho giữa nhiều thứ."],
    ["g5", 2, "The workshop will be held ------- the second floor.", ["on", "in", "at", "to"], "Tầng nhà dùng giới từ on: on the second floor."],
    ["g6", 2, "Mr. Hahn and ------- assistant will meet you at the airport.", ["his", "him", "he", "himself"], "Trước danh từ assistant cần tính từ sở hữu: his."],
    ["g6", 3, "If this pen is not yours, it must be -------.", ["mine", "my", "me", "myself"], "Cần đại từ sở hữu đứng một mình thay cho my pen: mine."],
    ["g7", 1, "Fresh bread is ------- to the restaurant every morning.", ["delivered", "delivering", "delivers", "delivery"], "Bánh mì được giao, bị động is + V3: delivered."],
    ["g7", 2, "All orders must ------- by a manager before they are shipped.", ["be approved", "approve", "approving", "have approved"], "Must + be + V3 khi chủ ngữ nhận hành động: be approved."],
    ["g7", 2, "The annual report ------- on the company Web site yesterday.", ["was posted", "posted", "is posting", "has posted"], "Báo cáo được đăng, có yesterday: bị động quá khứ was posted."],
    ["g8", 2, "The restaurant is popular ------- its prices are high.", ["although", "despite", "because of", "during"], "Sau chỗ trống là mệnh đề và ý trái ngược: although. Despite đi với danh từ."],
    ["g8", 2, "You may pay either by credit card ------- in cash.", ["or", "and", "nor", "but"], "Cặp either ... or (hoặc ... hoặc)."],
    ["g8", 3, "------- the construction is finished, visitors should use the side entrance.", ["Until", "Due to", "During", "Despite"], "Until + mệnh đề: cho đến khi thi công xong. Due to, During và Despite đi với danh từ."],
    ["g9", 2, "The hotel ------- we stayed last year has a new swimming pool.", ["where", "which", "who", "whose"], "Sau chỗ trống là mệnh đề đủ chủ ngữ và vị ngữ, danh từ chỉ nơi chốn: where."],
    ["g10", 2, "Our delivery service is ------- than any other in the city.", ["faster", "fast", "fastest", "as fast"], "Có than nên dùng so sánh hơn: faster."],
    ["g10", 2, "We look forward to ------- you at the opening ceremony.", ["seeing", "see", "seen", "saw"], "Look forward to + V-ing: to ở đây là giới từ."],
    ["vocab", 2, "Employees must wear a helmet to ------- with safety rules.", ["comply", "obey", "follow", "accept"], "Chỉ comply đi với with: comply with rules (tuân thủ quy định). Obey và follow không cần giới từ."],
    ["vocab", 2, "The company will ------- a new line of kitchen products in May.", ["launch", "attend", "remind", "borrow"], "Launch a product line là ra mắt dòng sản phẩm mới."],
    ["vocab", 3, "Seats are limited, so early registration is highly -------.", ["recommended", "crowded", "expensive", "satisfied"], "Highly recommended (rất nên làm) là cụm thường gặp; chỗ có hạn nên nên đăng ký sớm."]
  ];
  p5.forEach(([t, d, q, o, e], i) => T.p5.push({ id: 'p5-' + (46 + i), t, d, q, o, a: 0, e }));
})(window.TOEIC);

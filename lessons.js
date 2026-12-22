/* Bài học bổ sung tự soạn: 16 bài ngữ pháp (kèm câu luyện dạng Part 5) và 14 bài chiến thuật.
 * Trong câu luyện, đáp án đúng luôn viết đầu tiên, app tự xáo thứ tự khi hiển thị. */
(function (T) {
  const G = [
    ["g11", "Danh từ đếm được, không đếm được và lượng từ", [
      "Danh từ đếm được số ít luôn cần từ đứng trước: a report, the report, this report. Không viết trơ trọi <b>report</b>.",
      "Không đếm được, không thêm -s và không dùng a/an: information, equipment, furniture, advice, luggage, research, merchandise.",
      "<b>many / few / a few / several</b> + danh từ số nhiều. <b>much / little / a little</b> + danh từ không đếm được.",
      "<b>each / every</b> + danh từ số ít. <b>all / most / some</b> + danh từ số nhiều hoặc không đếm được."
    ], ["------- employee has a locker. → Each (employee số ít)", "We need more -------. → equipment (không có -s)"], [
      [1, "------- applicant must complete the online form.", ["Every", "All", "Many", "Several"], "Applicant ở số ít nên dùng Every. All, many, several đi với danh từ số nhiều."],
      [2, "The company bought new ------- for the meeting rooms.", ["furniture", "furnitures", "a furniture", "furnish"], "Furniture không đếm được: không có -s, không dùng a."],
      [2, "Only a ------- seats are still available for the seminar.", ["few", "little", "much", "every"], "Seats đếm được số nhiều nên dùng a few."],
      [2, "We do not have ------- information about the new client.", ["much", "many", "few", "several"], "Information không đếm được nên dùng much trong câu phủ định."],
      [3, "Our consultant gave us some useful ------- on reducing costs.", ["advice", "advices", "advise", "advised"], "Sau tính từ useful cần danh từ; advice không đếm được. Advise là động từ."]
    ]],
    ["g12", "Hòa hợp chủ ngữ và động từ", [
      "Tìm danh từ chính của chủ ngữ, bỏ qua cụm giới từ đứng giữa: The <b>list</b> of names <b>is</b> on the desk.",
      "each, every, everyone, someone, nobody + động từ số ít: Everyone <b>is</b> ready.",
      "either A or B, neither A nor B: động từ theo danh từ gần nhất.",
      "<b>The number of</b> + danh từ số nhiều + động từ số ít. <b>A number of</b> + danh từ số nhiều + động từ số nhiều."
    ], ["The results of the test ------- good. → are (chính là results)", "The number of visitors ------- rising. → is"], [
      [2, "The boxes in the storage room ------- to be moved today.", ["need", "needs", "needing", "is needed"], "Chủ ngữ chính là boxes (số nhiều), không phải room: need."],
      [2, "Everyone in the sales team ------- invited to the dinner.", ["is", "are", "were", "have"], "Everyone đi với động từ số ít: is invited."],
      [3, "The number of online orders ------- since January.", ["has increased", "have increased", "increase", "are increasing"], "The number of ... dùng động từ số ít, since đi với hiện tại hoàn thành: has increased."],
      [3, "Neither the manager nor her assistants ------- available this afternoon.", ["are", "is", "was", "has been"], "Neither A nor B: động từ theo danh từ gần nhất là assistants (số nhiều)."],
      [2, "One of our delivery trucks ------- a new tire.", ["requires", "require", "requiring", "are required"], "One of + danh từ số nhiều, nhưng chủ ngữ chính là One: requires."]
    ]],
    ["g13", "Động từ khuyết thiếu", [
      "can, could, may, might, must, should, will, would + <b>động từ nguyên mẫu</b>, không có to và không thêm -s.",
      "must / have to: bắt buộc. should: lời khuyên. may / might: có thể xảy ra. can: khả năng hoặc xin phép.",
      "<b>must not</b> là cấm; <b>do not have to</b> là không cần thiết. Hai nghĩa khác hẳn nhau.",
      "Bị động: must <b>be signed</b>, can <b>be returned</b>."
    ], ["Visitors must ------- a badge. → wear", "The form should ------- today. → be sent"], [
      [1, "Employees should ------- their passwords every three months.", ["change", "changes", "changing", "to change"], "Sau should dùng động từ nguyên mẫu: change."],
      [2, "Items bought on sale cannot ------- to the store.", ["be returned", "return", "returning", "returned"], "Hàng được trả lại: bị động sau cannot là be returned."],
      [2, "You do not ------- bring your own laptop; one will be provided.", ["have to", "must", "should", "can"], "Máy đã có sẵn nên không cần mang: do not have to. Sau do not không dùng must, should, can."],
      [2, "The flight ------- be delayed because of the heavy snow.", ["may", "has", "is", "does"], "Chỉ khả năng xảy ra và đứng trước be: may be delayed."],
      [3, "Passengers ------- not leave their bags unattended at any time.", ["must", "need", "have", "ought"], "Quy định cấm: must not + động từ nguyên mẫu."]
    ]],
    ["g14", "Quá khứ hoàn thành và tương lai hoàn thành", [
      "Quá khứ hoàn thành (<b>had + V3</b>): việc xảy ra trước một việc khác trong quá khứ. The train <b>had left</b> when we arrived.",
      "Dấu hiệu: by the time + quá khứ đơn, before, after, already.",
      "Tương lai hoàn thành (<b>will have + V3</b>): việc sẽ xong trước một mốc tương lai. By next May, she <b>will have worked</b> here for ten years.",
      "Dấu hiệu: by + mốc tương lai, by the time + hiện tại đơn."
    ], ["By the time we got there, the shop -------. → had closed", "By Friday, we ------- the work. → will have finished"], [
      [2, "The meeting ------- by the time Mr. Oh arrived.", ["had ended", "ends", "will end", "has ended"], "Cuộc họp kết thúc trước khi anh Oh đến (arrived, quá khứ): had ended."],
      [3, "By the end of this month, we ------- over five hundred customers.", ["will have served", "served", "have served", "are serving"], "By + mốc tương lai: will have + V3."],
      [2, "Ms. Bell ------- the report before the director asked for it.", ["had finished", "finishes", "has finished", "will finish"], "Hoàn thành trước một việc trong quá khứ (asked): had finished."],
      [3, "By the time the new store opens, workers ------- all the shelves.", ["will have installed", "installed", "had installed", "install"], "By the time + hiện tại đơn (opens) nói về tương lai: will have installed."],
      [3, "Mr. Ruiz said that he ------- the invoice the day before.", ["had sent", "sends", "will send", "has sent"], "Việc gửi xảy ra trước lúc nói (said): had sent."]
    ]],
    ["g15", "Câu điều kiện loại 2, loại 3 và đảo ngữ", [
      "Loại 2, trái với hiện tại: If + quá khứ đơn, <b>would + V</b>. If we <b>had</b> more staff, we <b>would open</b> on Sundays.",
      "Loại 3, trái với quá khứ: If + had + V3, <b>would have + V3</b>. If he <b>had called</b>, I <b>would have helped</b>.",
      "Đảo ngữ bỏ if: <b>Should you</b> have any questions, please call. <b>Had we</b> known, we would have waited.",
      "unless = if ... not; provided that / as long as = miễn là."
    ], ["If I ------- you, I would accept the offer. → were", "------- you need help, press this button. → Should"], [
      [2, "If the rent were lower, we ------- a larger office.", ["would choose", "will choose", "chose", "choose"], "If + were (loại 2) nên mệnh đề chính là would + V."],
      [3, "If the order had been placed earlier, it ------- on time.", ["would have arrived", "will arrive", "arrives", "had arrived"], "If + had been placed (loại 3): would have + V3."],
      [3, "------- you have any questions about your bill, please contact our office.", ["Should", "Would", "Had", "Do"], "Đảo ngữ loại 1: Should you have = If you should have, rất hay gặp trong thư."],
      [2, "The museum will let you in free ------- you show a student card.", ["as long as", "unless", "despite", "until"], "Miễn là bạn đưa thẻ sinh viên: as long as."],
      [3, "------- we known about the delay, we would have taken another flight.", ["Had", "If", "Have", "Should"], "Đảo ngữ loại 3: Had we known = If we had known."]
    ]],
    ["g16", "Phân từ V-ing và V-ed", [
      "Tính từ <b>-ing</b> tả vật gây ra cảm xúc: an <b>interesting</b> talk. Tính từ <b>-ed</b> tả người có cảm xúc: <b>interested</b> customers.",
      "Rút gọn mệnh đề quan hệ, chủ động dùng V-ing: the man <b>standing</b> by the door (= who is standing).",
      "Rút gọn bị động dùng V3: the report <b>written</b> by Ms. Lee (= which was written).",
      "Cụm cố định: <b>attached</b> file, <b>detailed</b> plan, <b>limited</b> time, <b>leading</b> company, <b>existing</b> customers, <b>growing</b> demand."
    ], ["Customers ------- to return items need a receipt. → wishing", "Products ------- in Italy → made"], [
      [2, "The audience was ------- by the speaker's story.", ["fascinated", "fascinating", "fascinate", "fascination"], "Khán giả có cảm xúc và có by: fascinated (bị cuốn hút)."],
      [2, "Please read the ------- instructions before using the machine.", ["enclosed", "enclosing", "enclose", "encloses"], "Bản hướng dẫn được gửi kèm: enclosed (V3 làm tính từ)."],
      [3, "Employees ------- in the training should sign up by Friday.", ["interested", "interesting", "interest", "interests"], "Rút gọn từ who are interested in: interested."],
      [3, "The factory ------- near the river was built in 1985.", ["located", "locating", "locates", "location"], "Rút gọn từ which is located near: located. Động từ chính là was built."],
      [3, "Travelers ------- for international flights should arrive three hours early.", ["checking in", "checked in", "check in", "checks in"], "Rút gọn chủ động: travelers who are checking in. Động từ chính là should arrive."]
    ]],
    ["g17", "Mạo từ và từ hạn định", [
      "<b>a / an</b>: nhắc lần đầu, một cái bất kỳ. <b>an</b> đứng trước âm nguyên âm: an hour, an MBA; nhưng a university, a one-day trip.",
      "<b>the</b>: người nghe đã biết cái nào, hoặc vật duy nhất: the CEO, the second floor, the best price.",
      "Không dùng mạo từ với danh từ số nhiều nói chung: <b>Customers</b> like fast service.",
      "Đã có my, his, this, each, every thì không thêm a/an/the."
    ], ["She will be back in ------- hour. → an (h câm)", "It is ------- largest store in town. → the"], [
      [1, "Mr. Kang will arrive in about ------- hour.", ["an", "a", "the", "one of"], "Hour bắt đầu bằng âm nguyên âm (h câm): an hour."],
      [2, "This is ------- most popular item on our menu.", ["the", "a", "an", "some"], "So sánh nhất đi với the."],
      [2, "The company is looking for ------- university graduate with sales experience.", ["a", "an", "some", "these"], "University đọc /juː/, bắt đầu bằng phụ âm: a university graduate."],
      [2, "Please return ------- forms to the front desk before you leave.", ["these", "this", "a", "every"], "Forms là số nhiều nên dùng these."],
      [3, "Ms. Vega took ------- day off to attend her son's graduation.", ["a", "an", "few", "all"], "Take a day off: nghỉ một ngày."]
    ]],
    ["g18", "Bị động nâng cao và cấu trúc be + V3 + to", [
      "Bị động với các thì: is being repaired, has been repaired, will be repaired, had been repaired.",
      "be + V3 + to V: be <b>required to</b>, be <b>expected to</b>, be <b>asked to</b>, be <b>allowed to</b>, be <b>scheduled to</b>, be <b>invited to</b>.",
      "Giới từ không phải by: be satisfied <b>with</b>, be interested <b>in</b>, be located <b>in</b>, be known <b>for</b>, be equipped <b>with</b>.",
      "<b>be used to + V-ing</b>: quen với. <b>used to + V</b>: đã từng. <b>be used to + V</b>: được dùng để."
    ], ["The road is ------- repaired now. → being", "The train is ------- to arrive at six. → scheduled"], [
      [2, "The elevator is currently ------- repaired.", ["being", "been", "be", "to be"], "Currently: hiện tại tiếp diễn bị động is being repaired."],
      [2, "All visitors are ------- to wear a name tag.", ["required", "requiring", "require", "requirement"], "Be required to + V: được yêu cầu phải."],
      [2, "The new conference room is equipped ------- a large screen.", ["with", "by", "for", "to"], "Be equipped with: được trang bị."],
      [3, "Mr. Lind is used to ------- with international clients.", ["working", "work", "worked", "works"], "Be used to + V-ing: quen với việc gì."],
      [3, "The broken windows have already ------- replaced.", ["been", "being", "be", "to be"], "Hiện tại hoàn thành bị động: have been replaced."]
    ]],
    ["g19", "Giới từ đi với động từ và tính từ", [
      "Tính từ + giới từ: responsible <b>for</b>, familiar <b>with</b>, eligible <b>for</b>, similar <b>to</b>, aware <b>of</b>, capable <b>of</b>.",
      "Động từ + giới từ: apply <b>for</b> a job, register <b>for</b>, depend <b>on</b>, consist <b>of</b>, participate <b>in</b>, specialize <b>in</b>.",
      "Động từ + tân ngữ + giới từ: provide someone <b>with</b> something, replace A <b>with</b> B, remind someone <b>of</b>.",
      "Cụm cố định: in advance, on time, at no cost, in charge of, on behalf of, in case of, according to."
    ], ["She is in charge ------- the project. → of", "Our price depends ------- the size. → on"], [
      [2, "Ms. Farah is responsible ------- training new employees.", ["for", "of", "to", "with"], "Responsible for: chịu trách nhiệm về."],
      [2, "More than forty people applied ------- the assistant manager position.", ["for", "to", "with", "on"], "Apply for a position: nộp đơn xin một vị trí."],
      [2, "All staff should be familiar ------- the new safety rules.", ["with", "to", "of", "for"], "Familiar with: quen thuộc, nắm rõ."],
      [3, "Our firm specializes ------- tax services for small businesses.", ["in", "on", "at", "of"], "Specialize in: chuyên về."],
      [2, "Please reserve your tickets at least one week in -------.", ["advance", "front", "early", "time"], "In advance: trước, sớm. Cụm cố định."]
    ]],
    ["g20", "Danh từ ghép và cụm danh từ", [
      "Danh từ có thể bổ nghĩa cho danh từ: <b>sales</b> report, <b>customer</b> service, <b>job</b> application, <b>safety</b> regulations.",
      "Danh từ đứng trước thường ở số ít: a <b>shoe</b> store, <b>ticket</b> sales. Ngoại lệ hay gặp: <b>sales</b> team, <b>savings</b> account, <b>customs</b> office.",
      "Phân biệt người và vật: applicant và application, manager và management, consultant và consultation, employer và employment.",
      "Chỗ trống giữa tính từ và danh từ có thể là một danh từ: a new <b>delivery</b> schedule."
    ], ["The ------- department will call you. → sales", "Fill out the job ------- form. → application"], [
      [2, "Please complete the job ------- form and bring it to the interview.", ["application", "applicant", "apply", "applied"], "Job application form: mẫu đơn xin việc. Applicant là người nộp đơn."],
      [2, "Customer ------- representatives are available until 9 P.M.", ["service", "serve", "served", "serving"], "Customer service representative: nhân viên chăm sóc khách hàng."],
      [2, "The ------- team reached its target two weeks early.", ["sales", "sell", "sold", "selling"], "Sales team: đội bán hàng, sales luôn có -s trong cụm này."],
      [3, "Mr. Doyle works as a tax ------- for a large bank.", ["consultant", "consultation", "consult", "consulting"], "Works as + nghề nghiệp nên cần danh từ chỉ người: consultant."],
      [3, "The ------- date is printed on the bottom of the package.", ["expiration", "expire", "expired", "expiring"], "Expiration date: ngày hết hạn, danh từ ghép cố định."]
    ]],
    ["g21", "So sánh bằng, so sánh kép và nhấn mạnh", [
      "So sánh bằng: <b>as + adj/adv + as</b>. Câu phủ định: not as expensive as.",
      "So sánh kép: <b>the + so sánh hơn, the + so sánh hơn</b>. The earlier you book, the less you pay.",
      "Nhấn mạnh so sánh hơn bằng <b>much, far, even, a lot</b>. Không dùng very trước so sánh hơn.",
      "Bất quy tắc: good, better, best; bad, worse, worst; far, farther/further; little, less, least."
    ], ["This room is as ------- as that one. → large", "The new laptop is ------- lighter. → much"], [
      [2, "The new printer is as ------- as the old one.", ["quiet", "quieter", "quietest", "more quiet"], "Giữa as ... as dùng dạng gốc: quiet."],
      [2, "This year's conference was ------- more successful than last year's.", ["much", "very", "many", "so"], "Nhấn mạnh so sánh hơn: much more successful."],
      [3, "The sooner you reply, the ------- we can process your request.", ["faster", "fast", "fastest", "more fast"], "So sánh kép the + so sánh hơn, the + so sánh hơn: faster."],
      [2, "Of the three proposals, Ms. Tan's was the -------.", ["best", "better", "good", "well"], "So sánh từ ba thứ trở lên, có the: best."],
      [3, "Sales were ------- than expected because of the bad weather.", ["worse", "bad", "worst", "badly"], "Có than: so sánh hơn của bad là worse."]
    ]],
    ["g22", "Trạng từ: vị trí và các cặp dễ nhầm", [
      "Trạng từ chỉ tần suất đứng trước động từ thường, sau be: He <b>usually arrives</b> early. She <b>is always</b> polite.",
      "Giữa trợ động từ và V3 thường là trạng từ: has <b>recently</b> been updated, will be <b>carefully</b> checked.",
      "<b>hard</b> (chăm chỉ) và <b>hardly</b> (hầu như không); <b>late</b> (muộn) và <b>lately</b> (gần đây); <b>high</b> và <b>highly</b> (rất).",
      "<b>still</b> (vẫn), <b>already</b> (đã rồi), <b>yet</b> (chưa, cuối câu phủ định hoặc câu hỏi). Không phải -ly nào cũng là trạng từ: friendly, timely, costly là tính từ."
    ], ["The report has ------- been approved. → already", "She works very -------. → hard"], [
      [2, "The Web site has ------- been updated with new prices.", ["recently", "recent", "more recent", "recentness"], "Giữa has và been cần trạng từ: recently."],
      [2, "Everyone in the design team worked ------- to meet the deadline.", ["hard", "hardly", "harden", "hardness"], "Work hard: làm việc chăm chỉ. Hardly nghĩa là hầu như không."],
      [2, "The manager has not signed the contract -------.", ["yet", "already", "still", "ever"], "Câu phủ định hiện tại hoàn thành, cuối câu: yet."],
      [3, "Our staff is known for giving ------- service.", ["friendly", "friend", "friendship", "friendliness"], "Friendly là tính từ dù có đuôi -ly, bổ nghĩa cho service."],
      [3, "Ms. Ortega is a ------- respected lawyer in the city.", ["highly", "high", "higher", "highest"], "Highly respected: rất được kính trọng. High nghĩa đen là cao."]
    ]],
    ["g23", "Câu mệnh lệnh, let/make/help và thể giả định", [
      "Câu mệnh lệnh bắt đầu bằng động từ nguyên mẫu: <b>Submit</b> the form. Phủ định: Do not <b>open</b>.",
      "let / make / have + người + <b>V nguyên mẫu</b>. help + người + (to) V. get + người + <b>to V</b>.",
      "have / get + vật + <b>V3</b>: have the car <b>repaired</b> (nhờ người sửa).",
      "Giả định: suggest / recommend / request / insist / It is important <b>that + S + V nguyên mẫu</b>: We recommend that he <b>arrive</b> early."
    ], ["The manager let us ------- early. → leave", "She had her laptop -------. → repaired"], [
      [1, "Please ------- off all lights before leaving the office.", ["turn", "turning", "turned", "to turn"], "Sau Please dùng động từ nguyên mẫu: turn off."],
      [2, "The supervisor let the staff ------- home early on Friday.", ["go", "to go", "going", "went"], "Let + người + V nguyên mẫu: go."],
      [3, "The travel agent recommends that Mr. Cho ------- the morning flight.", ["take", "takes", "took", "taking"], "Recommend that + S + V nguyên mẫu, không thêm -s: take."],
      [3, "Ms. Avery had her office ------- last weekend.", ["painted", "paint", "painting", "to paint"], "Have + vật + V3: nhờ người sơn văn phòng."],
      [2, "This software helps users ------- their expenses.", ["track", "tracks", "tracked", "tracking to"], "Help + người + V nguyên mẫu: track."]
    ]],
    ["g24", "Các cặp từ dễ nhầm trong Part 5", [
      "<b>rise</b> (tự tăng, không có tân ngữ) và <b>raise</b> (nâng cái gì lên, có tân ngữ).",
      "<b>borrow</b> (vay, mượn về) và <b>lend</b> (cho mượn). <b>affect</b> (động từ: ảnh hưởng) và <b>effect</b> (danh từ: sự ảnh hưởng).",
      "<b>say</b> something; <b>tell</b> someone something; <b>speak / talk</b> to someone; <b>discuss</b> something (không có about).",
      "<b>attend</b> a meeting (không có to); <b>arrive at / in</b>; <b>reach</b> a place (không có giới từ); <b>economic</b> (thuộc kinh tế) và <b>economical</b> (tiết kiệm)."
    ], ["Gas prices ------- last month. → rose", "We will ------- the plan tomorrow. → discuss"], [
      [2, "The company plans to ------- the price of its tickets next month.", ["raise", "rise", "arise", "grow up"], "Có tân ngữ the price nên dùng raise. Rise không có tân ngữ."],
      [2, "The new law will ------- small businesses across the country.", ["affect", "effect", "effective", "effectively"], "Sau will cần động từ: affect (ảnh hưởng đến)."],
      [2, "The board will ------- the budget at tomorrow's meeting.", ["discuss", "talk", "speak", "say"], "Discuss + tân ngữ trực tiếp. Talk và speak cần about."],
      [3, "This small car is very ------- because it uses little fuel.", ["economical", "economic", "economy", "economics"], "Tiết kiệm nhiên liệu: economical. Economic là thuộc về kinh tế."],
      [2, "Could you ------- me your charger until this afternoon?", ["lend", "borrow", "rent", "owe"], "Lend someone something: cho ai mượn. Borrow là mượn về."]
    ]],
    ["g25", "Mệnh đề danh từ: that, what, whether", [
      "<b>that</b> + câu đủ ý: The report shows <b>that</b> sales increased.",
      "<b>what</b> + câu thiếu chủ ngữ hoặc tân ngữ: <b>What</b> customers want is speed.",
      "<b>whether / if</b>: có hay không. Đứng đầu câu, sau giới từ hoặc trước to V chỉ dùng whether.",
      "Câu hỏi gián tiếp giữ trật tự câu thường: Do you know where the office <b>is</b>? (không phải where is the office)."
    ], ["I am not sure ------- he will come. → whether", "This is ------- we ordered. → what"], [
      [2, "The survey shows ------- most customers prefer to shop online.", ["that", "what", "which", "whose"], "Mệnh đề sau đủ chủ ngữ, động từ, tân ngữ: that."],
      [3, "The director has not decided ------- to open a branch in Hue.", ["whether", "if", "that", "what"], "Trước to V chỉ dùng whether."],
      [3, "------- the client needs is a faster delivery schedule.", ["What", "That", "Which", "Whether"], "Needs thiếu tân ngữ nên dùng What (điều mà)."],
      [2, "Could you tell me when the next train -------?", ["leaves", "does leave", "is leave", "leaving"], "Câu hỏi gián tiếp dùng trật tự câu thường: when the next train leaves."],
      [3, "The manual explains ------- to replace the ink.", ["how", "what", "that", "which"], "How to + V: cách làm gì."]
    ]],
    ["g26", "Other, another và đại từ bất định", [
      "<b>another</b> + danh từ số ít: một cái khác, thêm một cái. <b>other</b> + danh từ số nhiều. <b>others</b> đứng một mình.",
      "<b>the other</b>: cái còn lại trong hai cái. <b>the others</b>: tất cả những cái còn lại.",
      "<b>each other / one another</b>: lẫn nhau.",
      "something, anyone, nobody ... + tính từ đứng sau: something <b>new</b>. any dùng trong câu phủ định, câu hỏi; <b>anyone who</b>: bất cứ ai mà."
    ], ["One store is here; ------- is downtown. → the other (có hai cửa hàng)", "Some like tea; ------- like coffee. → others"], [
      [2, "This shirt is too small. Could you show me ------- one?", ["another", "other", "others", "each other"], "Another + danh từ số ít (one): một cái khác."],
      [2, "We have two offices: one is in Hanoi and ------- is in Da Nang.", ["the other", "another", "other", "others"], "Cái còn lại trong hai cái: the other."],
      [3, "Some employees work from home, while ------- come to the office every day.", ["others", "other", "another", "the other"], "Đứng một mình, chỉ những người khác nói chung: others."],
      [2, "------- who wants to join the trip should sign up today.", ["Anyone", "Someone", "They", "Those"], "Anyone who + động từ số ít (wants): bất cứ ai muốn. Those who đi với want."],
      [3, "The two departments share information with ------- every week.", ["each other", "another", "other", "themselves"], "Chia sẻ lẫn nhau: each other."]
    ]]
  ];
  G.forEach(([id, name, points, ex, quiz]) => {
    T.grammar.push({ id, name, points, ex });
    quiz.forEach(([d, q, o, e], i) => T.p5.push({ id: 'p5-' + id + '-' + (i + 1), t: id, d, q, o, a: 0, e }));
  });

  /* Chiến thuật: part là phần sẽ luyện ngay sau bài đọc. */
  T.tactics = [
    ["s1", 0, "Đề thi TOEIC gồm những gì", [
      "200 câu trong 120 phút: <b>Listening</b> 100 câu (khoảng 45 phút) và <b>Reading</b> 100 câu (75 phút). Mỗi phần 5 đến 495 điểm.",
      "Không bị trừ điểm khi sai, nên <b>không bao giờ bỏ trống</b>. Hết giờ thì tô hết các câu còn lại.",
      "Mốc 600 cần khoảng 60% số câu đúng. Bạn được phép sai rất nhiều, nên hãy giữ chắc câu dễ thay vì sa lầy ở câu khó.",
      "Ăn điểm nhanh nhất cho người mới: Part 5 (ngữ pháp), Part 2 (hỏi đáp) và Part 1."
    ]],
    ["s2", 1, "Part 1: loại đáp án sai trong ảnh", [
      "Trước khi nghe, nhìn ảnh và tự hỏi: ai, đang làm gì, có đồ vật gì, ở đâu.",
      "Nghe kỹ <b>động từ</b>. Bẫy phổ biến nhất là đúng đồ vật nhưng sai hành động: có xe đạp nhưng câu nói là đang sửa xe.",
      "Ảnh không có người mà nghe <b>is/are being + V3</b> thì gần như chắc chắn sai, vì cần có người đang làm.",
      "Ảnh không có người thường dùng: have been placed, is parked, are lined up, is hanging, are stacked.",
      "Đáp án đúng hay dùng từ chung: <b>vehicle</b> thay cho car, <b>instrument</b> thay cho guitar."
    ]],
    ["s3", 2, "Part 2: bắt từ để hỏi", [
      "Hai từ đầu tiên quyết định câu trả lời: Who, When, Where, Why, How long, How much, Do you, Would you.",
      "Câu hỏi Wh- <b>không bao giờ</b> trả lời bằng Yes hoặc No. Gạch ngay những câu đó.",
      "When và Where nghe rất giống nhau, nhất là giọng Anh. Tập phân biệt: when là thời gian, where là nơi chốn.",
      "Who có thể trả lời bằng tên người, chức vụ hoặc phòng ban."
    ]],
    ["s4", 2, "Part 2: bẫy lặp âm và câu trả lời gián tiếp", [
      "Đáp án lặp lại đúng một từ trong câu hỏi, hoặc nghe na ná (copy và coffee, train và training), thường là <b>bẫy</b>.",
      "Các câu đáp vạn năng hay đúng: I'm not sure. / Let me check. / It hasn't been decided yet. / Ask Ms. Lee.",
      "Trả lời gián tiếp: hỏi báo cáo xong chưa, đáp <b>I'm waiting for the figures</b>, tức là chưa xong.",
      "Câu hỏi lựa chọn A or B có thể đáp: Either is fine. / Neither. / Whichever is cheaper."
    ]],
    ["s5", 3, "Part 3: đọc câu hỏi trước khi nghe", [
      "Dùng thời gian trống để đọc trước 3 câu hỏi, gạch từ khóa: who, where, problem, next, offer.",
      "Thứ tự câu hỏi thường theo thứ tự hội thoại: câu 1 ở đầu, câu 2 ở giữa, câu 3 ở cuối.",
      "Câu hỏi về nam hay nữ: nếu hỏi <b>What does the man offer</b> thì tập trung lời của người nam.",
      "Đáp án thường <b>diễn đạt lại</b>: nghe call the supplier, đáp án là contact a company."
    ]],
    ["s6", 3, "Part 3: câu hỏi ẩn ý và 3 người nói", [
      "Dạng <b>What does the man mean when he says ...</b>: nghĩa phụ thuộc câu ngay trước và sau, không phải nghĩa đen.",
      "Đề nghị và lời mời hay bắt đầu bằng: Why don't we, How about, Would you like me to, I can.",
      "Hội thoại 3 người có hai người cùng giới. Hãy bám vào nội dung thay vì cố đoán tên.",
      "Câu <b>What will ... do next?</b> nằm ở câu cuối cùng: I'll, Let me, I'm going to."
    ]],
    ["s7", 4, "Part 4: nhận dạng loại bài nói", [
      "Câu đầu tiên cho biết loại bài: <b>Attention passengers</b> là thông báo; <b>You've reached</b> là lời nhắn tự động; <b>Welcome to</b> là hướng dẫn tham quan hoặc sự kiện.",
      "Tin nhắn thoại: tên người gọi và nơi làm việc ở đầu, việc cần làm ở cuối.",
      "Quảng cáo: tìm sản phẩm, điểm khác biệt, và ưu đãi (this week only, visit our Web site).",
      "Yêu cầu hành động nằm sau please, be sure to, don't forget to, you should."
    ]],
    ["s8", 5, "Part 5: giải trong 20 giây", [
      "Nhìn 4 đáp án trước. Cùng gốc từ (decide, decision, decisive) là câu <b>từ loại</b>: chỉ cần xem từ trước và sau chỗ trống.",
      "Cùng một động từ khác dạng là câu <b>thì hoặc thể</b>: tìm dấu hiệu thời gian, rồi xét chủ động hay bị động.",
      "Bốn từ khác nhau hoàn toàn là câu <b>từ vựng</b>: lúc này mới cần dịch cả câu.",
      "Quá 30 giây thì chọn đại, đánh dấu và đi tiếp. Tiết kiệm thời gian cho Part 7."
    ]],
    ["s9", 6, "Part 6: chọn câu chèn vào đoạn", [
      "Đọc cả đoạn, đừng chỉ đọc câu có chỗ trống. Thì của động từ thường phụ thuộc các câu xung quanh.",
      "Câu chèn: tìm từ nối ý như <b>this, it, they, also, however</b> ở câu trước hoặc câu sau.",
      "Loại câu nói sang chủ đề khác, dù ngữ pháp của nó đúng.",
      "Từ nối hay thi: however (tuy nhiên), therefore (vì vậy), in addition (ngoài ra), otherwise (nếu không), for example."
    ]],
    ["s10", 7, "Part 7: đọc câu hỏi trước, quét thông tin sau", [
      "Đọc câu hỏi, gạch từ khóa (tên, ngày, số tiền), rồi mới quét bài để tìm đúng chỗ đó.",
      "Câu hỏi thường theo thứ tự của bài. Câu 1 hay hỏi mục đích: đọc tiêu đề và hai câu đầu.",
      "Đáp án đúng thường dùng <b>từ đồng nghĩa</b> với bài đọc: free thành at no cost, two weeks thành fourteen days.",
      "Câu <b>NOT / EXCEPT</b>: tìm ba ý có trong bài, ý còn lại là đáp án."
    ]],
    ["s11", 7, "Part 7: đoạn kép và đoạn ba", [
      "Mỗi bộ có 5 câu, trong đó 1 đến 2 câu phải <b>ghép thông tin</b> từ hai văn bản.",
      "Dấu hiệu câu ghép: một văn bản có bảng giá hoặc lịch trình, văn bản kia nói lựa chọn của một người.",
      "Đọc lướt loại văn bản và quan hệ giữa chúng trước: quảng cáo rồi đơn hàng rồi e-mail khiếu nại.",
      "Câu <b>What is suggested / implied</b> không có sẵn nguyên văn, bạn phải suy ra từ chi tiết."
    ]],
    ["s12", 7, "Chia thời gian phần Reading", [
      "75 phút cho 100 câu. Mức gợi ý: Part 5 mất 12 phút, Part 6 mất 8 phút, Part 7 mất 55 phút.",
      "Đặt mốc kiểm tra: xong Part 5 và 6 khi còn khoảng 55 phút.",
      "Với mục tiêu 600, hãy làm chắc các đoạn đơn trước, rồi mới đến đoạn kép và đoạn ba.",
      "5 phút cuối: tô kín mọi câu còn trống."
    ]],
    ["s13", 5, "Từ đồng nghĩa hay đổi trong đáp án", [
      "buy = <b>purchase</b>; get = <b>obtain, receive</b>; need = <b>require</b>; help = <b>assist</b>; fix = <b>repair</b>.",
      "free = <b>complimentary, at no charge</b>; cheap = <b>affordable, reasonable</b>; about = <b>approximately</b>.",
      "put off = <b>postpone, delay</b>; call off = <b>cancel</b>; fill out = <b>complete</b>; hand in = <b>submit</b>.",
      "worker = <b>employee, staff member</b>; boss = <b>supervisor, manager</b>; store = <b>shop, retailer</b>."
    ]],
    ["s14", 0, "Tuần cuối trước ngày thi", [
      "Làm trọn một đề 200 câu, không dừng, đúng 120 phút để quen sức bền.",
      "Không học từ mới dồn dập. Ôn lại câu đã sai và các từ đã học.",
      "Tập đoán có chọn lọc: loại 1 đến 2 đáp án chắc chắn sai rồi mới chọn.",
      "Trong phòng thi, lỡ một câu nghe thì <b>bỏ ngay</b>, đọc câu tiếp theo. Tiếc một câu dễ mất luôn ba câu sau."
    ]]
  ].map(([id, part, name, points]) => ({ id, part, name, points }));
})(window.TOEIC);

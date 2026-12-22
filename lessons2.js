/* Bài học đợt 3, tự soạn: 11 bài ngữ pháp (g27 đến g37) và 6 bài họ từ (w1 đến w6), mỗi bài kèm câu luyện dạng Part 5.
 * Họ từ đối chiếu với từ điển lõi của dự án Nhịp (CC BY-SA 4.0). Trong câu luyện, đáp án đúng luôn viết đầu tiên. */
(function (T) {
  const G = [
    ["g27", "Chọn thì nhanh bằng dấu hiệu thời gian", [
      "<b>yesterday, last week, ago, in 2019</b>: quá khứ đơn. Thời điểm đã khép lại.",
      "<b>since, for, so far, recently, over the past year</b>: hiện tại hoàn thành (have/has + V3).",
      "<b>tomorrow, next month, soon, by the end of this week</b>: tương lai. <b>By next June</b> + kết quả đã xong: will have + V3.",
      "<b>every day, usually, always</b>: hiện tại đơn. <b>now, currently, at the moment</b>: hiện tại tiếp diễn.",
      "Mẹo: tìm từ chỉ thời gian <b>trước khi</b> dịch câu. Thường 5 giây là chọn xong."
    ], ["Sales ------- over the past six months. → have risen", "The team is currently ------- the data. → reviewing"], [
      [1, "Ms. Tran ------- the contract two days ago.", ["signed", "signs", "has signed", "will sign"], "Two days ago là mốc đã qua: quá khứ đơn signed."],
      [2, "The company ------- three new branches since last spring.", ["has opened", "opened", "opens", "will open"], "Since + mốc thời gian đi với hiện tại hoàn thành: has opened."],
      [1, "The technicians are currently ------- the elevator in the east wing.", ["repairing", "repaired", "repair", "repairs"], "Are currently cần V-ing: are repairing."],
      [3, "By the end of next month, the crew ------- the parking area.", ["will have finished", "has finished", "finished", "finishes"], "By + mốc tương lai, việc hoàn tất trước mốc đó: will have finished."],
      [2, "Our customer base has grown steadily ------- the past five years.", ["over", "since", "until", "by"], "Over the past five years là cụm cố định. Since cần một mốc, không phải khoảng thời gian."],
      [2, "The shuttle bus usually ------- the hotel every thirty minutes.", ["leaves", "is leaving", "left", "has left"], "Usually, every thirty minutes: thói quen, dùng hiện tại đơn."]
    ]],
    ["g28", "Nhận biết từ loại bằng đuôi từ", [
      "Danh từ: <b>-tion, -ment, -ness, -ity, -ance, -ship, -al</b> (approval, proposal, arrival, renewal).",
      "Tính từ: <b>-ful, -less, -ous, -ive, -able, -ic</b>. Động từ: <b>-ize, -ify, -en</b> (organize, clarify, strengthen).",
      "Bẫy lớn: <b>costly, timely, friendly, orderly, likely</b> có đuôi -ly nhưng là <b>tính từ</b>.",
      "Bẫy: <b>approval, proposal, arrival</b> có đuôi -al nhưng là <b>danh từ</b>.",
      "<b>representative, alternative, objective, initiative</b> có đuôi -ive nhưng hay dùng làm <b>danh từ</b>."
    ], ["We need the manager's -------. → approval (danh từ)", "Please respond in a ------- manner. → timely (tính từ)"], [
      [2, "All travel requests require the ------- of a department head.", ["approval", "approve", "approved", "approvingly"], "Sau the, trước of cần danh từ. Approval có đuôi -al nhưng là danh từ."],
      [3, "Please return the completed forms in a ------- manner.", ["timely", "time", "timing", "timer"], "Trước danh từ manner cần tính từ. Timely có đuôi -ly nhưng là tính từ."],
      [2, "The new software will ------- the billing process.", ["simplify", "simple", "simply", "simplicity"], "Sau will cần động từ nguyên mẫu; đuôi -ify là động từ."],
      [2, "A sales ------- will contact you within one business day.", ["representative", "represent", "represented", "representing"], "Sau a sales cần danh từ chỉ người: representative."],
      [3, "Replacing the entire heating system would be a ------- project.", ["costly", "cost", "costing", "costs"], "Trước project cần tính từ: costly là tốn kém."],
      [2, "The training is designed to ------- communication between teams.", ["strengthen", "strong", "strength", "strongly"], "Be designed to + động từ nguyên mẫu; đuôi -en ở strengthen là động từ."]
    ]],
    ["g29", "Danh từ chỉ người và danh từ chỉ vật", [
      "Nhiều câu Part 5 cho hai danh từ cùng gốc: một chỉ <b>người</b>, một chỉ <b>việc hoặc vật</b>.",
      "applicant / application; assistant / assistance; attendee / attendance; competitor / competition.",
      "employee / employment; supervisor / supervision; manufacturer / manufacture; participant / participation.",
      "Danh từ chỉ người đếm được: số ít phải có a, an, the. Thấy chỗ trống <b>không có mạo từ</b>, hãy nghĩ tới danh từ không đếm được hoặc số nhiều.",
      "Nhìn động từ: hire, interview, contact thường đi với người; submit, review, require đi với vật."
    ], ["Each ------- must bring photo ID. → applicant (người)", "Your ------- has been received. → application (đơn)"], [
      [2, "Every ------- must submit two letters of reference.", ["applicant", "application", "applying", "applies"], "Nộp thư giới thiệu là việc của người: applicant."],
      [2, "The front desk staff will provide ------- with your luggage.", ["assistance", "assistant", "assisted", "assist"], "Không có mạo từ nên dùng danh từ không đếm được: assistance. Assistant (người) cần an."],
      [3, "------- at this year's trade fair exceeded ten thousand people.", ["Attendance", "Attendee", "Attendant", "Attending"], "Con số người dự là attendance. Attendee và attendant số ít cần mạo từ."],
      [2, "Our main ------- has just lowered its prices.", ["competitor", "competition", "competitive", "compete"], "Bên hạ giá là một công ty đối thủ: competitor."],
      [2, "New employees work under the ------- of a senior engineer.", ["supervision", "supervisor", "supervise", "supervised"], "Under the supervision of là cụm cố định: dưới sự giám sát của."],
      [3, "The workshop is limited to twenty -------.", ["participants", "participation", "participate", "participating"], "Sau số đếm twenty cần danh từ đếm được số nhiều: participants."]
    ]],
    ["g30", "Động từ đi với to V hay V-ing", [
      "Đi với <b>to V</b>: decide, plan, agree, offer, expect, hope, refuse, afford, intend, promise.",
      "Đi với <b>V-ing</b>: consider, avoid, finish, enjoy, suggest, recommend, postpone, keep, mind.",
      "Tân ngữ + to V: <b>ask, allow, encourage, require, remind, invite</b> someone to do.",
      "<b>look forward to, be committed to, be used to, be dedicated to</b> + V-ing. Chữ to ở đây là giới từ."
    ], ["We decided ------- the event. → to postpone", "Please consider ------- early. → booking"], [
      [1, "The board has decided ------- the launch until March.", ["to delay", "delaying", "delay", "delayed"], "Decide + to V."],
      [2, "You should avoid ------- the machine during a storm.", ["using", "to use", "use", "used"], "Avoid + V-ing."],
      [3, "We look forward to ------- you at the conference.", ["meeting", "meet", "met", "be meeting"], "Look forward to + V-ing, vì to là giới từ."],
      [2, "The airline allows passengers ------- one bag free of charge.", ["to check", "checking", "check", "checked"], "Allow + người + to V."],
      [2, "The consultant suggested ------- the reception area.", ["expanding", "to expand", "expand", "expanded"], "Suggest + V-ing."],
      [3, "Hartwell Foods is committed to ------- its use of plastic.", ["reducing", "reduce", "reduced", "reduction"], "Be committed to + V-ing; phía sau còn tân ngữ its use nên không dùng danh từ reduction."]
    ]],
    ["g31", "Liên từ đi theo cặp", [
      "<b>both</b> A <b>and</b> B; <b>either</b> A <b>or</b> B; <b>neither</b> A <b>nor</b> B; <b>not only</b> A <b>but also</b> B.",
      "Thấy một nửa của cặp là chọn được nửa còn lại, không cần dịch.",
      "A và B phải <b>cùng dạng</b>: danh từ với danh từ, động từ với động từ.",
      "<b>whether</b> A <b>or</b> B: dù A hay B. <b>between</b> A <b>and</b> B: giữa A và B.",
      "<b>so</b> + tính từ + <b>that</b>; <b>such</b> + (a) + tính từ + danh từ + <b>that</b>: quá đến nỗi."
    ], ["Both the hotel ------- the airport offer free Wi-Fi. → and", "Neither the fax ------- the scanner works. → nor"], [
      [1, "Payment can be made ------- by credit card or by bank transfer.", ["either", "both", "neither", "not only"], "Có or nên chọn either."],
      [1, "Neither the printer ------- the scanner is working today.", ["nor", "or", "and", "but"], "Neither đi với nor."],
      [2, "The new model is not only lighter ------- more affordable.", ["but also", "and also", "as well", "or else"], "Not only ... but also."],
      [2, "The seminar is suitable for ------- beginners and experienced users.", ["both", "either", "neither", "whether"], "Có and nên chọn both."],
      [3, "The demand was ------- high that the store ran out of stock in a day.", ["so", "such", "very", "too"], "So + tính từ + that. Such cần danh từ phía sau."],
      [2, "Staff may choose ------- working at home and working in the office.", ["between", "both", "either", "among"], "Choose between A and B."]
    ]],
    ["g32", "Rút gọn mệnh đề quan hệ", [
      "Bỏ who/which/that + be, giữ lại phân từ.",
      "Chủ động dùng <b>V-ing</b>: employees <b>who work</b> here → employees <b>working</b> here.",
      "Bị động dùng <b>V3</b>: the report <b>which was written</b> by Ann → the report <b>written</b> by Ann.",
      "Kiểm tra: câu đã có động từ chính chưa? Nếu có rồi, chỗ trống sau danh từ thường là V-ing hoặc V3.",
      "Sau chỗ trống có tân ngữ thì nghiêng về V-ing; có <b>by, in, to</b> thì nghiêng về V3."
    ], ["Anyone ------- to attend must register. → wishing", "The documents ------- to the e-mail are confidential. → attached"], [
      [2, "Employees ------- in the downtown office may use the gym for free.", ["working", "work", "worked", "works"], "Câu đã có động từ may use. Nhân viên làm việc (chủ động): working."],
      [2, "The photos ------- by the marketing team will appear on the Web site.", ["taken", "taking", "took", "take"], "Có by, ảnh được chụp (bị động): taken."],
      [2, "Please read the instructions ------- to this e-mail.", ["attached", "attaching", "attach", "attaches"], "Hướng dẫn được đính kèm: attached to."],
      [3, "Customers ------- a refund must present the original receipt.", ["requesting", "requested", "request", "are requesting"], "Sau chỗ trống có tân ngữ a refund, câu đã có must present: requesting."],
      [3, "The factory, ------- in 1985, still uses much of its original equipment.", ["built", "building", "build", "was built"], "Rút gọn which was built: built. Câu đã có động từ uses nên không dùng was built."],
      [2, "The new highway ------- the two cities opened last week.", ["connecting", "connected", "connect", "connects"], "Con đường nối hai thành phố (chủ động, có tân ngữ): connecting."]
    ]],
    ["g33", "Rút gọn mệnh đề trạng ngữ", [
      "Khi hai vế <b>cùng chủ ngữ</b>, có thể bỏ chủ ngữ và be sau when, while, before, after, if, once.",
      "Chủ động: <b>When visiting</b> the plant, wear a helmet. Bị động: <b>Once approved</b>, the form is sent to payroll.",
      "<b>before / after / since</b> + V-ing: after <b>reviewing</b> the plan.",
      "<b>as</b> + V3: as <b>discussed</b>, as <b>noted</b>, as <b>expected</b>, as <b>scheduled</b>.",
      "<b>unless otherwise</b> + V3: unless otherwise <b>stated</b>, trừ khi có ghi khác."
    ], ["When ------- the building, show your badge. → entering", "As ------- in the memo, the office is closed. → stated"], [
      [2, "When ------- the laboratory, visitors must wear safety glasses.", ["entering", "entered", "enter", "entrance"], "Khách tự vào (chủ động): when entering."],
      [2, "Before ------- the document, please check the page numbers.", ["printing", "print", "printed", "to print"], "Before + V-ing."],
      [3, "Once -------, the invoice will be forwarded to the finance department.", ["approved", "approving", "approve", "approval"], "Hóa đơn được duyệt (bị động): once approved."],
      [3, "As ------- in yesterday's meeting, the deadline has been extended.", ["discussed", "discussing", "discuss", "discussion"], "As discussed: như đã bàn."],
      [3, "Unless otherwise -------, all sessions will be held in Room 200.", ["noted", "noting", "note", "notes"], "Unless otherwise noted: trừ khi có ghi chú khác."],
      [2, "While ------- abroad, Mr. Sato answers e-mail only in the evening.", ["traveling", "traveled", "travels", "travel"], "Cùng chủ ngữ Mr. Sato, chủ động: while traveling."]
    ]],
    ["g34", "Các cặp giới từ dễ nhầm", [
      "<b>by</b> Friday: chậm nhất là thứ Sáu (làm xong một lần). <b>until</b> Friday: kéo dài liên tục tới thứ Sáu.",
      "<b>for</b> + khoảng thời gian (for three days). <b>during</b> + danh từ sự kiện (during the meeting).",
      "<b>within</b> ten days: trong vòng mười ngày. <b>in</b> ten days: mười ngày nữa.",
      "<b>between</b> hai đối tượng; <b>among</b> từ ba trở lên.",
      "<b>besides</b> là ngoài ra; <b>beside</b> là bên cạnh. <b>throughout</b> là khắp nơi hoặc suốt thời gian."
    ], ["Submit it ------- Friday. → by", "The shop is open ------- 9 P.M. → until"], [
      [2, "All expense reports must be submitted ------- the last day of the month.", ["by", "until", "during", "within"], "Hạn chót, làm một lần: by."],
      [2, "The museum will remain closed ------- the end of April.", ["until", "by", "within", "for"], "Trạng thái kéo dài (remain) tới một mốc: until."],
      [2, "Please turn off your phones ------- the performance.", ["during", "while", "for", "among"], "Trước danh từ sự kiện dùng during. While cần mệnh đề hoặc V-ing."],
      [2, "Your order will be delivered ------- three business days.", ["within", "until", "since", "between"], "Within + khoảng thời gian: trong vòng."],
      [3, "The prize money will be divided equally ------- the five winners.", ["among", "between", "beside", "within"], "Từ ba đối tượng trở lên dùng among."],
      [3, "The company operates more than sixty stores ------- the country.", ["throughout", "between", "during", "along"], "Throughout the country: trên khắp cả nước."]
    ]],
    ["g35", "Từ nối giữa hai câu trong Part 6", [
      "Từ nối đứng đầu câu, sau có dấu phẩy: <b>However, Therefore, In addition, For example</b>.",
      "Tương phản: however, nevertheless, on the other hand. Kết quả: therefore, as a result, consequently.",
      "Thêm ý: in addition, moreover, furthermore. Trình tự: then, afterward, finally.",
      "Điều kiện: <b>otherwise</b> (nếu không thì). Thay thế: <b>instead</b> (thay vào đó).",
      "Không dùng <b>although, because, despite</b> trước dấu phẩy ngay sau nó: chúng cần mệnh đề hoặc danh từ đi liền."
    ], ["The room is small. -------, it has a great view. → However", "Register today. -------, you may lose your seat. → Otherwise"], [
      [2, "The hotel is far from the center. -------, it offers a free shuttle every hour.", ["However", "Therefore", "For example", "Otherwise"], "Hai ý trái ngược (xa nhưng có xe đưa đón): However."],
      [2, "Our supplier raised its prices. -------, we must adjust our own rates.", ["As a result", "Nevertheless", "For instance", "Instead"], "Vế sau là kết quả: As a result."],
      [3, "Please confirm your booking by noon. -------, your room may be given to another guest.", ["Otherwise", "Moreover", "Similarly", "Therefore"], "Nếu không xác nhận thì mất phòng: Otherwise."],
      [2, "The plan includes unlimited calls. -------, members receive ten gigabytes of data.", ["In addition", "However", "Otherwise", "Instead"], "Thêm một quyền lợi nữa: In addition."],
      [3, "The meeting will not be held in Room 4. -------, please go to the main hall.", ["Instead", "Moreover", "For example", "Nevertheless"], "Thay vào đó hãy tới sảnh chính: Instead."],
      [3, "------- the rain, the outdoor concert attracted a large crowd.", ["Despite", "Although", "However", "Because"], "Trước cụm danh từ the rain dùng Despite. Although cần mệnh đề, However cần dấu phẩy."]
    ]],
    ["g36", "Whoever, whatever và các từ có -ever", [
      "<b>whoever</b> = bất cứ ai mà; đứng trước động từ: Whoever <b>arrives</b> first opens the door.",
      "<b>whatever</b> = bất cứ điều gì; <b>whichever</b> = cái nào cũng được trong một nhóm đã biết.",
      "<b>whenever</b> = bất cứ khi nào; <b>wherever</b> = bất cứ nơi nào.",
      "<b>however</b> + tính từ/trạng từ = dù thế nào: However <b>busy</b> she is, she answers every call.",
      "Phân biệt: <b>anyone who</b> = whoever. Không viết anyone whoever."
    ], ["------- needs a parking pass should see Tom. → Whoever", "Call me ------- you have questions. → whenever"], [
      [2, "------- finishes the survey first will receive a gift card.", ["Whoever", "Whatever", "Whenever", "However"], "Chủ ngữ chỉ người, trước động từ finishes: Whoever."],
      [2, "Feel free to call our support line ------- you need help.", ["whenever", "whoever", "whatever", "whichever"], "Bất cứ khi nào cần: whenever."],
      [3, "------- difficult the task is, the team always meets its deadlines.", ["However", "Whatever", "Whenever", "Whichever"], "However + tính từ: dù khó thế nào."],
      [3, "You may choose the morning or the evening class, ------- suits you better.", ["whichever", "whoever", "wherever", "however"], "Chọn một trong hai đã nêu: whichever."],
      [2, "Our mobile app lets you check your account ------- you are.", ["wherever", "whoever", "whatever", "whichever"], "Bất cứ nơi nào bạn ở: wherever."],
      [2, "Anyone ------- wishes to join the tour should sign up today.", ["who", "whoever", "whose", "which"], "Đã có anyone nên chỉ dùng who."]
    ]],
    ["g37", "Cụm giới từ cố định hay ra", [
      "<b>on behalf of</b>: thay mặt. <b>in charge of</b>: phụ trách. <b>in advance</b>: trước. <b>on time</b>: đúng giờ.",
      "<b>at no cost, free of charge</b>: miễn phí. <b>at your convenience</b>: khi nào bạn tiện.",
      "<b>in accordance with</b>: theo đúng. <b>in response to</b>: để đáp lại. <b>with regard to</b>: về việc.",
      "<b>under construction</b>: đang xây. <b>out of order</b>: hỏng. <b>in stock / out of stock</b>: còn / hết hàng.",
      "<b>regardless of</b>: bất kể. <b>in spite of</b>: mặc dù. <b>on account of, due to</b>: vì."
    ], ["I am writing ------- behalf of Dr. Lee. → on", "Book two weeks in -------. → advance"], [
      [2, "Mr. Ortiz accepted the award on ------- of the entire design team.", ["behalf", "account", "charge", "response"], "On behalf of: thay mặt."],
      [1, "Tickets should be reserved at least two weeks in -------.", ["advance", "advanced", "advancing", "advancement"], "In advance: trước."],
      [2, "Ms. Kaya is in ------- of the company's overseas accounts.", ["charge", "care", "order", "place"], "In charge of: phụ trách."],
      [3, "All waste must be disposed of in ------- with local regulations.", ["accordance", "according", "accord", "accordingly"], "In accordance with: theo đúng."],
      [2, "Membership is open to all residents, ------- of age.", ["regardless", "despite", "although", "instead"], "Regardless of: bất kể. Despite không đi với of."],
      [2, "The elevator in Building C is currently out of -------.", ["order", "stock", "date", "reach"], "Thang máy hỏng: out of order."]
    ]]
  ];
  /* Họ từ: mỗi dòng gồm các dạng, rồi câu luyện có chỗ trống. */
  const W = [
    ["w1", "Họ từ 1: Công việc và quyết định", [
      ["decide (v) | decision (n) | decisive (adj) | decisively (adv)", 1, "The committee will announce its ------- on Monday morning.", ["decision", "decide", "decisive", "decisively"], "Sau tính từ sở hữu its cần danh từ: decision."],
      ["apply (v) | application, applicant (n) | applicable (adj)", 2, "Please add any ------- taxes to the total amount.", ["applicable", "apply", "application", "applicant"], "Trước danh từ taxes cần tính từ: applicable là có áp dụng."],
      ["manage (v) | management, manager (n) | managerial (adj)", 2, "The position requires at least three years of ------- experience.", ["managerial", "manage", "manages", "manageably"], "Trước danh từ experience cần tính từ: managerial, thuộc về quản lý."],
      ["organize (v) | organization, organizer (n) | organizational (adj)", 2, "Ms. Bell was praised for her excellent ------- skills.", ["organizational", "organize", "organizer", "organizes"], "Organizational skills: kỹ năng tổ chức."],
      ["employ (v) | employment, employer, employee (n)", 2, "The new factory will provide ------- for two hundred people.", ["employment", "employer", "employ", "employed"], "Sau provide cần danh từ không đếm được: việc làm, employment. Employer cần mạo từ."],
      ["supervise (v) | supervision, supervisor (n) | supervisory (adj)", 3, "After ten years, Mr. Diaz moved into a ------- role.", ["supervisory", "supervise", "supervision", "supervises"], "Trước role cần tính từ: supervisory."],
      ["assist (v) | assistance, assistant (n)", 1, "Our staff will be happy to ------- you with your order.", ["assist", "assistance", "assistant", "assisting"], "Happy to + động từ nguyên mẫu: assist."],
      ["qualify (v) | qualification (n) | qualified (adj)", 2, "We received résumés from many highly ------- candidates.", ["qualified", "qualify", "qualification", "qualifies"], "Highly + tính từ + danh từ: highly qualified candidates."],
      ["perform (v) | performance, performer (n)", 1, "Each employee's ------- is reviewed twice a year.", ["performance", "perform", "performed", "performer"], "Sau employee's cần danh từ: hiệu quả làm việc, performance."],
      ["profession (n) | professional (adj, n) | professionally (adv)", 2, "The brochure was ------- designed by a local agency.", ["professionally", "professional", "profession", "professionals"], "Giữa was và designed cần trạng từ: professionally."]
    ]],
    ["w2", "Họ từ 2: Kinh doanh và cạnh tranh", [
      ["compete (v) | competition, competitor (n) | competitive (adj) | competitively (adv)", 2, "All of our products are ------- priced.", ["competitively", "competitive", "compete", "competition"], "Bổ nghĩa cho priced cần trạng từ: competitively priced, giá cạnh tranh."],
      ["produce (v) | product, production, producer (n) | productive (adj) | productively (adv)", 2, "Flexible hours have made our employees more -------.", ["productive", "productively", "production", "produce"], "Make + tân ngữ + tính từ: productive."],
      ["succeed (v) | success (n) | successful (adj) | successfully (adv)", 1, "The team ------- completed the project ahead of schedule.", ["successfully", "successful", "success", "succeed"], "Trước động từ completed cần trạng từ: successfully."],
      ["promote (v) | promotion (n) | promotional (adj)", 2, "Free samples will be given out during the ------- event.", ["promotional", "promote", "promotes", "promoter"], "Trước event cần tính từ: promotional, để quảng bá."],
      ["expand (v) | expansion (n) | expansive (adj)", 2, "The airport ------- is expected to create hundreds of jobs.", ["expansion", "expand", "expansive", "expanded"], "Cần danh từ làm chủ ngữ của is expected: airport expansion."],
      ["attract (v) | attraction (n) | attractive (adj) | attractively (adv)", 2, "The gifts were ------- wrapped in silver paper.", ["attractively", "attractive", "attract", "attraction"], "Giữa were và wrapped cần trạng từ: attractively."],
      ["impress (v) | impression (n) | impressive (adj) | impressively (adv)", 2, "The candidate made a strong ------- on the interviewers.", ["impression", "impress", "impressive", "impressively"], "Sau tính từ strong cần danh từ: make an impression on."],
      ["innovate (v) | innovation, innovator (n) | innovative (adj)", 2, "Lumora is known for its ------- kitchen appliances.", ["innovative", "innovate", "innovation", "innovates"], "Trước cụm danh từ kitchen appliances cần tính từ: innovative."],
      ["advertise (v) | advertisement, advertising (n)", 2, "The ------- for the sales position was posted online yesterday.", ["advertisement", "advertise", "advertised", "advertises"], "Sau The cần danh từ: một mẩu quảng cáo, advertisement."],
      ["consume (v) | consumer, consumption (n)", 3, "The new engine greatly reduces fuel -------.", ["consumption", "consumer", "consume", "consumed"], "Fuel consumption: mức tiêu thụ nhiên liệu. Consumer là người tiêu dùng."]
    ]],
    ["w3", "Họ từ 3: Tài chính và số liệu", [
      ["finance (n, v) | financial (adj) | financially (adv)", 2, "The company is ------- stable despite the recent slowdown.", ["financially", "financial", "finance", "finances"], "Trước tính từ stable cần trạng từ: financially."],
      ["economy, economics (n) | economic, economical (adj) | economically (adv)", 3, "This small car is a more ------- choice for long trips.", ["economical", "economy", "economist", "economically"], "Trước choice cần tính từ; economical là tiết kiệm, còn economic là thuộc về kinh tế."],
      ["profit (n, v) | profitability (n) | profitable (adj) | profitably (adv)", 2, "Online sales have become the most ------- part of our business.", ["profitable", "profitably", "profit", "profitability"], "The most + tính từ + danh từ: profitable."],
      ["reduce (v) | reduction (n) | reduced (adj)", 1, "Customers can enjoy a ten percent ------- on all winter coats.", ["reduction", "reduce", "reduces", "reduced"], "A ten percent + danh từ: reduction on."],
      ["estimate (v, n) | estimation (n) | estimated (adj)", 2, "The ------- cost of the repairs is four hundred dollars.", ["estimated", "estimate", "estimates", "estimation"], "Trước cost cần tính từ: chi phí ước tính, estimated cost."],
      ["accurate (adj) | accuracy (n) | accurately (adv)", 2, "Please check the figures for ------- before sending the report.", ["accuracy", "accurate", "accurately", "more accurate"], "Sau giới từ for cần danh từ: accuracy."],
      ["rely (v) | reliability, reliance (n) | reliable (adj) | reliably (adv)", 2, "Our delivery service is known for its speed and -------.", ["reliability", "reliable", "rely", "reliably"], "Song song với danh từ speed: reliability."],
      ["consider (v) | consideration (n) | considerable (adj) | considerably (adv)", 3, "Rents in this area have risen ------- since the subway opened.", ["considerably", "considerable", "consideration", "consider"], "Bổ nghĩa cho động từ risen: trạng từ considerably."],
      ["significance (n) | significant (adj) | significantly (adv)", 2, "There has been a ------- increase in online bookings.", ["significant", "significantly", "significance", "signify"], "Trước danh từ increase cần tính từ: significant."],
      ["substance (n) | substantial (adj) | substantially (adv)", 3, "The new insulation has ------- lowered our heating bills.", ["substantially", "substantial", "substance", "substances"], "Giữa has và lowered cần trạng từ: substantially."]
    ]],
    ["w4", "Họ từ 4: Dịch vụ và khách hàng", [
      ["satisfy (v) | satisfaction (n) | satisfied, satisfactory (adj)", 2, "Customer ------- is our highest priority.", ["satisfaction", "satisfy", "satisfied", "satisfactory"], "Danh từ ghép làm chủ ngữ: customer satisfaction."],
      ["convenience (n) | convenient (adj) | conveniently (adv)", 1, "The hotel is ------- located near the train station.", ["conveniently", "convenient", "convenience", "conveniences"], "Trước located cần trạng từ: conveniently located."],
      ["complete (v, adj) | completion (n) | completely (adv)", 2, "You will receive a certificate upon ------- of the course.", ["completion", "complete", "completely", "completed"], "Upon + danh từ + of: upon completion of."],
      ["confirm (v) | confirmation (n)", 1, "A ------- e-mail will be sent after you place your order.", ["confirmation", "confirm", "confirms", "to confirm"], "Danh từ ghép: confirmation e-mail, thư xác nhận."],
      ["recommend (v) | recommendation (n)", 1, "We chose this restaurant on the ------- of a coworker.", ["recommendation", "recommend", "recommended", "recommending"], "Sau the, trước of cần danh từ: recommendation."],
      ["respond (v) | response, respondent (n) | responsive (adj)", 2, "Our technicians are always ------- to customer requests.", ["responsive", "respond", "response", "responds"], "Sau are always cần tính từ: be responsive to."],
      ["prompt (adj) | promptness (n) | promptly (adv)", 2, "The meeting will begin ------- at nine o'clock.", ["promptly", "prompt", "promptness", "prompted"], "Bổ nghĩa cho begin cần trạng từ: promptly at nine, đúng 9 giờ."],
      ["courtesy (n) | courteous (adj) | courteously (adv)", 3, "The staff at the front desk were friendly and -------.", ["courteous", "courtesy", "courteously", "courtesies"], "Song song với tính từ friendly: courteous, lịch sự."],
      ["enthusiasm (n) | enthusiastic (adj) | enthusiastically (adv)", 3, "The audience responded ------- to the new product.", ["enthusiastically", "enthusiastic", "enthusiasm", "enthusiast"], "Bổ nghĩa cho responded cần trạng từ: enthusiastically."],
      ["access (n, v) | accessibility (n) | accessible (adj)", 2, "The conference center is easily ------- by public transportation.", ["accessible", "access", "accessibility", "accesses"], "Is easily + tính từ: easily accessible."]
    ]],
    ["w5", "Họ từ 5: Vận hành và quy định", [
      ["operate (v) | operation, operator (n) | operational (adj)", 2, "The new assembly line will be fully ------- by June.", ["operational", "operate", "operation", "operator"], "Be fully + tính từ: operational, đi vào hoạt động."],
      ["efficient (adj) | efficiency (n) | efficiently (adv)", 2, "The updated system allows us to work more -------.", ["efficiently", "efficient", "efficiency", "efficiencies"], "Bổ nghĩa cho work cần trạng từ: efficiently."],
      ["comply (v) | compliance (n) | compliant (adj)", 3, "All equipment must be in ------- with safety standards.", ["compliance", "comply", "compliant", "complies"], "In compliance with: tuân thủ."],
      ["regulate (v) | regulation, regulator (n) | regulatory (adj)", 2, "Visitors must follow all safety ------- inside the plant.", ["regulations", "regulate", "regulatory", "regulates"], "Danh từ ghép sau all: safety regulations."],
      ["permit (v, n) | permission (n) | permissible (adj)", 2, "You must obtain ------- before using the company logo.", ["permission", "permit", "permissible", "permitted"], "Không có mạo từ nên dùng danh từ không đếm được: permission. Permit (giấy phép) cần a."],
      ["require (v) | requirement (n) | required (adj)", 1, "A valid driver's license is a ------- for this job.", ["requirement", "require", "required", "requires"], "Sau a cần danh từ: requirement."],
      ["maintain (v) | maintenance (n)", 1, "The pool will be closed for routine ------- on Tuesday.", ["maintenance", "maintain", "maintained", "maintains"], "Sau tính từ routine cần danh từ: maintenance."],
      ["install (v) | installation, installer (n)", 1, "Free ------- is included with every air conditioner.", ["installation", "install", "installed", "installs"], "Sau tính từ free, trước is cần danh từ: installation."],
      ["secure (v, adj) | security (n) | securely (adv)", 2, "Please make sure that all windows are ------- locked.", ["securely", "secure", "security", "secured"], "Giữa are và locked cần trạng từ: securely."],
      ["prevent (v) | prevention (n) | preventive (adj)", 3, "Regular inspections are an important ------- measure.", ["preventive", "prevent", "prevents", "prevented"], "Trước measure cần tính từ: preventive measure, biện pháp phòng ngừa."]
    ]],
    ["w6", "Họ từ 6: Giao tiếp và thái độ", [
      ["communicate (v) | communication (n) | communicative (adj)", 1, "Good ------- is essential for any successful team.", ["communication", "communicate", "communicative", "communicated"], "Sau tính từ good cần danh từ: communication."],
      ["inform (v) | information (n) | informative (adj)", 2, "Many attendees found the workshop very -------.", ["informative", "information", "inform", "informs"], "Find + tân ngữ + tính từ: found it informative."],
      ["persuade (v) | persuasion (n) | persuasive (adj) | persuasively (adv)", 3, "The sales team gave a very ------- presentation to the investors.", ["persuasive", "persuade", "persuasion", "persuasively"], "Very + tính từ + danh từ: persuasive presentation."],
      ["cooperate (v) | cooperation (n) | cooperative (adj)", 2, "Thank you in advance for your -------.", ["cooperation", "cooperate", "cooperative", "cooperatively"], "Sau your cần danh từ: cooperation."],
      ["collaborate (v) | collaboration, collaborator (n) | collaborative (adj)", 3, "The two museums will ------- on a photography exhibit.", ["collaborate", "collaboration", "collaborative", "collaborator"], "Sau will cần động từ nguyên mẫu: collaborate on."],
      ["confide (v) | confidence (n) | confident (adj) | confidently (adv)", 2, "The director is ------- that sales will improve next quarter.", ["confident", "confidence", "confidently", "confide"], "Be + tính từ + that: confident that."],
      ["create (v) | creation, creativity, creator (n) | creative (adj) | creatively (adv)", 2, "The judges were impressed by the ------- of the designs.", ["creativity", "creative", "create", "creatively"], "Sau the, trước of cần danh từ: creativity, sự sáng tạo."],
      ["frequent (adj, v) | frequency (n) | frequently (adv)", 1, "Our password policy is ------- updated.", ["frequently", "frequent", "frequency", "frequencies"], "Giữa is và updated cần trạng từ: frequently."],
      ["rapid (adj) | rapidity (n) | rapidly (adv)", 1, "The town's population is growing -------.", ["rapidly", "rapid", "rapidity", "more rapid"], "Bổ nghĩa cho growing cần trạng từ: rapidly."],
      ["generosity (n) | generous (adj) | generously (adv)", 2, "Thanks to a ------- donation, the library will stay open.", ["generous", "generously", "generosity", "generousness"], "Trước donation cần tính từ: generous."]
    ]]
  ];
  const add = (id, name, points, ex, qs) => {
    T.grammar.push({ id, name, points, ex });
    qs.forEach(([d, q, o, e], i) => T.p5.push({ id: 'p5-' + id + '-' + (i + 1), t: id, d, q, o, a: 0, e }));
  };
  G.forEach(x => add(...x));
  const bold = s => s.replace(/(^|\| |, )([a-z]+)(?=[ ,])/g, '$1<b>$2</b>').replace(/ \| /g, ', ');
  W.forEach(([id, name, rows]) => add(id, name, rows.map(r => bold(r[0])),
    ['Cách làm: nhìn chỗ trống cần loại từ nào, rồi chọn đúng dạng trong họ từ.', 'its ------- on Monday → danh từ', 'is ------- located → trạng từ', 'a ------- increase → tính từ'],
    rows.map(r => r.slice(1))));
  /* Lộ trình ngữ pháp theo chuyên đề, mỗi chuyên đề kết thúc bằng một bài kiểm tra trộn. */
  T.tracks = [
    { id: 'r1', name: 'Từ loại', goal: 'Dạng ăn điểm nhất Part 5: nhìn vị trí, chọn đuôi từ.', ids: ['g1', 'g28', 'g29', 'g22', 'g24'] },
    { id: 'r2', name: 'Họ từ', goal: 'Học một từ, nhớ luôn danh từ, tính từ, trạng từ của nó.', ids: ['w1', 'w2', 'w3', 'w4', 'w5', 'w6'] },
    { id: 'r3', name: 'Thì và động từ', goal: 'Nhìn dấu hiệu thời gian, chọn thì, chọn to V hay V-ing.', ids: ['g2', 'g3', 'g4', 'g27', 'g14', 'g13', 'g12', 'g10', 'g30', 'g23', 'g15'] },
    { id: 'r4', name: 'Bị động và phân từ', goal: 'Phân biệt V-ing chủ động với V3 bị động, kể cả khi câu đã rút gọn.', ids: ['g7', 'g18', 'g16', 'g32', 'g33'] },
    { id: 'r5', name: 'Danh từ, đại từ, so sánh', goal: 'Mạo từ, lượng từ, đại từ và các dạng so sánh.', ids: ['g6', 'g11', 'g17', 'g20', 'g26', 'g21'] },
    { id: 'r6', name: 'Giới từ, liên từ, mệnh đề', goal: 'Nối cụm từ và nối câu, dùng nhiều trong Part 5 và 6.', ids: ['g5', 'g34', 'g19', 'g37', 'g8', 'g31', 'g35', 'g9', 'g25', 'g36'] }
  ];
})(window.TOEIC);

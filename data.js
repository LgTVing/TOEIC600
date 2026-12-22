/* Nội dung TOEIC L&R tự soạn cho app (không lấy từ đề thi chính thức của ETS). */
window.TOEIC = {
  topics: [
    { name: "Văn phòng", words: [
      "agenda|n|chương trình họp|Please review the agenda before the meeting.",
      "colleague|n|đồng nghiệp|My colleague will cover my shift tomorrow.",
      "deadline|n|hạn chót|The deadline for the report is Friday.",
      "supervisor|n|người giám sát, cấp trên|Ask your supervisor to sign the form.",
      "schedule|n/v|lịch trình; lên lịch|The meeting is scheduled for 3 P.M.",
      "submit|v|nộp|Please submit your application by e-mail.",
      "attend|v|tham dự|All staff must attend the training session.",
      "postpone|v|hoãn lại|The conference was postponed until next month.",
      "reschedule|v|dời lịch|Can we reschedule our call to Thursday?",
      "memo|n|bản ghi nhớ nội bộ|The manager sent a memo about the new policy.",
      "assignment|n|nhiệm vụ được giao|She finished the assignment ahead of time.",
      "reminder|n|lời nhắc|This is a reminder that the office closes early today.",
      "photocopier|n|máy photocopy|The photocopier on the second floor is out of order.",
      "supplies|n|đồ dùng, vật tư|We are running low on office supplies.",
      "extension|n|số máy lẻ; sự gia hạn|You can reach me at extension 204."
    ]},
    { name: "Nhân sự", words: [
      "applicant|n|người nộp đơn|Each applicant must provide two references.",
      "candidate|n|ứng viên|The candidate has five years of experience.",
      "hire|v|tuyển dụng|The company plans to hire ten new engineers.",
      "position|n|vị trí công việc|The position requires strong communication skills.",
      "resume|n|sơ yếu lý lịch (CV)|Please attach your resume to the e-mail.",
      "interview|n/v|phỏng vấn|Her interview is scheduled for Monday morning.",
      "qualified|adj|đủ năng lực, đủ tiêu chuẩn|He is highly qualified for the job.",
      "experience|n|kinh nghiệm|Previous sales experience is preferred.",
      "promote|v|thăng chức; quảng bá|Ms. Lee was promoted to sales director.",
      "retire|v|nghỉ hưu|Mr. Park will retire at the end of the year.",
      "benefit|n|phúc lợi, lợi ích|Full-time employees receive health benefits.",
      "salary|n|lương|The salary depends on experience.",
      "employee|n|nhân viên|The employee handbook explains our rules.",
      "training|n|đào tạo|New staff will complete a two-day training.",
      "performance|n|hiệu suất; buổi biểu diễn|Managers review employee performance every year."
    ]},
    { name: "Kinh doanh và hợp đồng", words: [
      "contract|n|hợp đồng|Both sides signed the contract yesterday.",
      "negotiate|v|đàm phán|We need to negotiate a better price.",
      "client|n|khách hàng|The client approved the final design.",
      "proposal|n|đề xuất|The team presented a proposal to the board.",
      "merger|n|sự sáp nhập|The merger will create the largest firm in the region.",
      "revenue|n|doanh thu|Revenue increased by 12 percent last quarter.",
      "profit|n|lợi nhuận|The store made a small profit this year.",
      "competitor|n|đối thủ cạnh tranh|Our prices are lower than our competitor's.",
      "expand|v|mở rộng|The company will expand into Asia next year.",
      "headquarters|n|trụ sở chính|Our headquarters is located in Singapore.",
      "branch|n|chi nhánh|The bank opened a new branch downtown.",
      "partnership|n|quan hệ đối tác|The two firms announced a partnership.",
      "launch|v/n|ra mắt|The new phone will be launched in May.",
      "strategy|n|chiến lược|We need a new marketing strategy.",
      "quarter|n|quý (3 tháng)|Sales were strong in the third quarter."
    ]},
    { name: "Marketing và bán hàng", words: [
      "advertise|v|quảng cáo|We advertise on radio and social media.",
      "campaign|n|chiến dịch|The campaign attracted many new customers.",
      "discount|n|giảm giá|Members receive a 10 percent discount.",
      "customer|n|khách hàng|Customer satisfaction is our priority.",
      "survey|n|khảo sát|Please complete this short survey.",
      "feedback|n|phản hồi|We welcome feedback from our users.",
      "brochure|n|tờ giới thiệu, tờ quảng cáo|Pick up a brochure at the front desk.",
      "promotion|n|khuyến mãi; sự thăng chức|The holiday promotion ends on Sunday.",
      "product|n|sản phẩm|This product comes in three colors.",
      "purchase|v/n|mua; việc mua|You can purchase tickets online.",
      "receipt|n|biên lai|Keep your receipt for returns.",
      "refund|n/v|hoàn tiền|We will refund the full amount.",
      "exchange|v/n|đổi; sự trao đổi|You may exchange the item within 30 days.",
      "available|adj|có sẵn; rảnh|The blue model is not available now.",
      "inventory|n|hàng tồn kho|We check the inventory every Friday."
    ]},
    { name: "Tài chính và ngân hàng", words: [
      "budget|n|ngân sách|The project is over budget.",
      "invoice|n|hóa đơn đòi tiền|The invoice must be paid within 30 days.",
      "payment|n|khoản thanh toán|We accept payment by credit card.",
      "account|n|tài khoản|Please log in to your account.",
      "balance|n|số dư|Check your account balance online.",
      "deposit|n/v|tiền gửi; đặt cọc|A deposit is required to reserve a room.",
      "withdraw|v|rút (tiền)|You can withdraw cash at any ATM.",
      "loan|n|khoản vay|The bank approved the loan.",
      "expense|n|chi phí|Travel expenses will be paid by the company.",
      "reimburse|v|hoàn trả chi phí|The company will reimburse your taxi fare.",
      "estimate|n/v|ước tính; bản báo giá|The repair estimate is $300.",
      "afford|v|đủ khả năng chi trả|We cannot afford a new office this year.",
      "fee|n|phí|There is no fee for online transfers.",
      "financial|adj|thuộc về tài chính|The financial report is due next week.",
      "accountant|n|kế toán viên|Our accountant prepares the tax forms."
    ]},
    { name: "Du lịch và đi lại", words: [
      "itinerary|n|lịch trình chuyến đi|Your itinerary is attached to this e-mail.",
      "reservation|n|sự đặt chỗ|I'd like to make a reservation for two.",
      "depart|v|khởi hành|The flight departs at 9:15.",
      "arrival|n|sự đến nơi|Please check the arrival time.",
      "boarding pass|n|thẻ lên máy bay|Show your boarding pass at the gate.",
      "luggage|n|hành lý|Each passenger may bring one piece of luggage.",
      "delay|n/v|sự chậm trễ; làm chậm|The train was delayed by heavy snow.",
      "destination|n|điểm đến|Paris is a popular destination.",
      "accommodation|n|chỗ ở|The price includes accommodation and meals.",
      "passenger|n|hành khách|Passengers should arrive two hours early.",
      "fare|n|giá vé|The bus fare is two dollars.",
      "round-trip|adj|khứ hồi|A round-trip ticket is cheaper.",
      "check in|v|làm thủ tục nhận phòng, lên máy bay|Guests can check in after 2 P.M.",
      "commute|v/n|đi làm hằng ngày|She commutes to work by subway.",
      "shuttle|n|xe đưa đón|A free shuttle runs to the airport."
    ]},
    { name: "Nhà hàng và sự kiện", words: [
      "cater|v|cung cấp đồ ăn cho tiệc|A local company will cater the party.",
      "banquet|n|tiệc lớn|The awards banquet starts at seven.",
      "venue|n|địa điểm tổ chức|The venue can hold 300 guests.",
      "register|v|đăng ký|Register online to attend the workshop.",
      "registration|n|sự đăng ký|Registration closes on June 1.",
      "conference|n|hội nghị|The annual conference is in Tokyo.",
      "participant|n|người tham gia|Each participant will receive a certificate.",
      "refreshments|n|đồ ăn nhẹ và nước uống|Refreshments will be served after the talk.",
      "menu|n|thực đơn|The menu changes every season.",
      "order|v/n|gọi món; đơn hàng|Are you ready to order?",
      "serve|v|phục vụ|Breakfast is served from 6 to 10.",
      "host|v/n|tổ chức; chủ nhà|The city will host the trade fair.",
      "exhibition|n|triển lãm|The art exhibition opens next week.",
      "attendee|n|người tham dự|Attendees should wear their name tags.",
      "speaker|n|diễn giả; loa|The keynote speaker is a famous author."
    ]},
    { name: "Sản xuất và vận chuyển", words: [
      "factory|n|nhà máy|The factory produces car parts.",
      "manufacture|v|sản xuất|They manufacture furniture.",
      "equipment|n|thiết bị|Safety equipment must be worn at all times.",
      "shipment|n|lô hàng|The shipment will arrive on Tuesday.",
      "deliver|v|giao hàng|We deliver within three business days.",
      "warehouse|n|nhà kho|The boxes are stored in the warehouse.",
      "supplier|n|nhà cung cấp|We changed our paper supplier.",
      "quality|n|chất lượng|Quality checks are done daily.",
      "defective|adj|bị lỗi|Return any defective items for a refund.",
      "assemble|v|lắp ráp|Workers assemble the machines by hand.",
      "maintenance|n|sự bảo trì|The elevator is closed for maintenance.",
      "repair|v/n|sửa chữa|The technician will repair the printer.",
      "install|v|lắp đặt, cài đặt|New software was installed on all computers.",
      "package|n|gói hàng|A package arrived for you this morning.",
      "track|v|theo dõi|You can track your order online."
    ]},
    { name: "Nhà cửa và bất động sản", words: [
      "rent|n/v|tiền thuê; thuê|The rent is due on the first of the month.",
      "lease|n|hợp đồng thuê|We signed a two-year lease.",
      "tenant|n|người thuê nhà|Tenants must not keep pets.",
      "landlord|n|chủ nhà cho thuê|The landlord fixed the heater.",
      "property|n|bất động sản, tài sản|The property is near the station.",
      "renovate|v|cải tạo, sửa sang|They are renovating the lobby.",
      "construction|n|sự xây dựng|Construction will finish in spring.",
      "utilities|n|điện, nước, ga|Rent includes utilities.",
      "spacious|adj|rộng rãi|The apartment is bright and spacious.",
      "located|adj|nằm ở|The hotel is located downtown.",
      "neighborhood|n|khu phố|It is a quiet neighborhood.",
      "facility|n|cơ sở vật chất|The facility has a gym and a pool.",
      "resident|n|cư dân|Residents can park for free.",
      "inspect|v|kiểm tra kỹ|An engineer will inspect the building.",
      "permit|n|giấy phép|You need a permit to park here."
    ]},
    { name: "Sức khỏe và dịch vụ", words: [
      "appointment|n|cuộc hẹn|I have a dentist appointment at four.",
      "clinic|n|phòng khám|The clinic is open on Saturdays.",
      "prescription|n|đơn thuốc|Take this prescription to the pharmacy.",
      "pharmacy|n|hiệu thuốc|The pharmacy closes at nine.",
      "patient|n/adj|bệnh nhân; kiên nhẫn|The doctor will see the next patient now.",
      "insurance|n|bảo hiểm|Does your insurance cover this visit?",
      "recommend|v|giới thiệu, khuyên dùng|I recommend the fish.",
      "annual|adj|hằng năm|The annual check-up is free.",
      "confirm|v|xác nhận|Please call to confirm your appointment.",
      "cancel|v|hủy|You can cancel without a fee.",
      "requirement|n|yêu cầu|A passport is a requirement for travel.",
      "procedure|n|quy trình, thủ tục|Follow the safety procedure.",
      "regulation|n|quy định|New regulations take effect in July.",
      "policy|n|chính sách|Our return policy is very simple.",
      "complaint|n|lời phàn nàn|We received a complaint about the noise."
    ]},
    { name: "Từ nối hay gặp", words: [
      "however|adv|tuy nhiên|The plan is good; however, it is expensive.",
      "therefore|adv|vì vậy|Sales fell; therefore, prices were cut.",
      "although|conj|mặc dù (+ mệnh đề)|Although it rained, the event continued.",
      "despite|prep|mặc dù (+ danh từ)|Despite the rain, the event continued.",
      "unless|conj|trừ khi|You cannot enter unless you have a badge.",
      "because of|prep|vì (+ danh từ)|The flight was canceled because of the storm.",
      "in addition|adv|ngoài ra|In addition, lunch will be provided.",
      "prior to|prep|trước (khi)|Prior to the meeting, read the report.",
      "according to|prep|theo như|According to the report, sales rose.",
      "instead of|prep|thay vì|Let's meet on Friday instead of Monday.",
      "as soon as|conj|ngay khi|Call me as soon as you arrive.",
      "whether|conj|liệu ... hay không|We don't know whether he will come.",
      "otherwise|adv|nếu không thì|Hurry; otherwise, you will miss the bus.",
      "meanwhile|adv|trong khi đó|Meanwhile, the team prepared the slides.",
      "so that|conj|để mà|Speak slowly so that everyone understands."
    ]},
    { name: "Tính từ và trạng từ hay gặp", words: [
      "efficient|adj|hiệu quả|The new system is more efficient.",
      "reliable|adj|đáng tin cậy|We need a reliable supplier.",
      "convenient|adj|thuận tiện|Is 10 A.M. convenient for you?",
      "temporary|adj|tạm thời|This is a temporary position.",
      "permanent|adj|lâu dài, cố định|She got a permanent job.",
      "previous|adj|trước đó|In my previous job, I was a cashier.",
      "recent|adj|gần đây|Recent sales have been strong.",
      "approximately|adv|khoảng chừng|The trip takes approximately two hours.",
      "immediately|adv|ngay lập tức|Please reply immediately.",
      "recently|adv|gần đây|The office was recently renovated.",
      "frequently|adv|thường xuyên|Customers frequently ask about delivery.",
      "currently|adv|hiện tại|We are currently hiring.",
      "successfully|adv|thành công|The project was completed successfully.",
      "separately|adv|riêng biệt|Batteries are sold separately.",
      "carefully|adv|cẩn thận|Read the instructions carefully."
    ]}
  ],

  grammar: [
    { id: "g1", name: "Từ loại và vị trí trong câu", points: [
      "Đây là kỹ năng ăn điểm nhất ở Part 5. Nhìn từ đứng trước và sau chỗ trống để biết cần loại từ nào.",
      "Danh từ (n) đứng sau a/an/the, sau tính từ, sau giới từ: the <b>construction</b> of, a good <b>decision</b>. Đuôi hay gặp: -tion, -ment, -ness, -ity, -ance, -er/-or.",
      "Tính từ (adj) đứng trước danh từ hoặc sau be/become/seem: a <b>reliable</b> employee, The room is <b>spacious</b>. Đuôi: -ful, -ive, -able, -al, -ous, -ent.",
      "Trạng từ (adv) bổ nghĩa cho động từ, tính từ hoặc cả câu, thường có đuôi -ly: read <b>carefully</b>, <b>conveniently</b> located.",
      "Động từ (v) đứng sau chủ ngữ; sau will/can/should/must và sau Please dùng động từ nguyên mẫu: will <b>lead</b>, Please <b>sign</b>."
    ], ex: ["The ------- of the factory took two years. → construction (sau The, trước of cần danh từ)", "She is a ------- worker. → reliable (trước danh từ worker cần tính từ)"] },
    { id: "g2", name: "Hiện tại đơn và hiện tại tiếp diễn", points: [
      "Hiện tại đơn diễn tả thói quen, lịch cố định, sự thật: The office <b>opens</b> at 8. Dấu hiệu: every day, usually, always, often.",
      "Chủ ngữ số ít (he, she, it, the company) thì động từ thêm -s/-es: The team <b>launches</b> ...",
      "Hiện tại tiếp diễn (am/is/are + V-ing) diễn tả việc đang xảy ra: He <b>is writing</b> a report. Dấu hiệu: now, right now, at the moment, currently."
    ], ex: ["Our store ------- at 9 every day. → opens", "Ms. Hall ------- a client right now. → is meeting"] },
    { id: "g3", name: "Quá khứ đơn và hiện tại hoàn thành", points: [
      "Quá khứ đơn (V-ed hoặc cột 2) cho việc đã xong ở thời điểm xác định: <b>reached</b> the goal last month. Dấu hiệu: yesterday, last week, ago, in 2020.",
      "Hiện tại hoàn thành (have/has + V3) cho việc bắt đầu trong quá khứ và còn kéo dài, hoặc kết quả còn liên quan hiện tại: We <b>have worked</b> with them since 2019.",
      "Dấu hiệu hiện tại hoàn thành: since + mốc thời gian, for + khoảng thời gian, already, yet, recently, so far."
    ], ex: ["They ------- the contract two days ago. → signed", "She ------- here for five years. → has worked"] },
    { id: "g4", name: "Tương lai và câu điều kiện loại 1", points: [
      "Tương lai: will + V (quyết định, dự đoán), be going to + V (kế hoạch). Dấu hiệu: tomorrow, next week, soon.",
      "Câu điều kiện loại 1: If + hiện tại đơn, will + V. Mệnh đề If KHÔNG dùng will: If you <b>have</b> questions, please call.",
      "Sau when, as soon as, before, after, until chỉ thời gian tương lai cũng dùng hiện tại đơn: Call me as soon as you <b>arrive</b>."
    ], ex: ["If the shipment ------- late, we will call you. → arrives"] },
    { id: "g5", name: "Giới từ thời gian và nơi chốn", points: [
      "at + giờ (at 10 A.M.), on + ngày/thứ (on Monday, on May 5), in + tháng/năm/buổi (in July, in 2025, in the morning).",
      "by = trước hoặc chậm nhất là (hạn chót): submit <b>by</b> Friday. until = kéo dài đến: open <b>until</b> 9 P.M.",
      "for + khoảng thời gian (for ten years), since + mốc (since 2019), during + danh từ (during the meeting).",
      "Nơi chốn: in the room, on the desk, at the front desk, next to, between, across from."
    ], ex: ["The sale lasts ------- Sunday. → until", "Please reply ------- noon. → by"] },
    { id: "g6", name: "Đại từ", points: [
      "Chủ ngữ: I, you, he, she, it, we, they. Tân ngữ (sau động từ, giới từ): me, you, him, her, it, us, them.",
      "Tính từ sở hữu đứng trước danh từ: my, your, his, her, its, our, their (their <b>desks</b>).",
      "Đại từ sở hữu đứng một mình: mine, yours, his, hers, ours, theirs. Đại từ phản thân: himself, herself, themselves (tự mình làm)."
    ], ex: ["Please give the key to -------. → her", "They finished it -------. → themselves"] },
    { id: "g7", name: "Câu bị động", points: [
      "Dùng khi chủ ngữ là vật nhận hành động: The software <b>was installed</b> (phần mềm được cài).",
      "Công thức: be + V3. Thì của câu nằm ở động từ be: is/are installed, was/were installed, will be installed, has been installed.",
      "Mẹo: nếu sau chỗ trống không có tân ngữ và chủ ngữ là vật, thường chọn dạng bị động."
    ], ex: ["The results ------- next week. → will be announced"] },
    { id: "g8", name: "Liên từ và giới từ nối", points: [
      "although / even though / because / unless / while + mệnh đề (có chủ ngữ và động từ).",
      "despite / in spite of / because of / due to / during + danh từ hoặc cụm danh từ.",
      "however, therefore, in addition, otherwise là trạng từ nối, thường đứng đầu câu và có dấu phẩy sau.",
      "Cặp liên từ: both ... and, either ... or, neither ... nor, not only ... but also."
    ], ex: ["------- the rain, the show continued. → Despite", "------- it rained, the show continued. → Although"] },
    { id: "g9", name: "Mệnh đề quan hệ", points: [
      "who thay cho người (làm chủ ngữ), which thay cho vật, that thay cho cả người và vật (không dùng sau dấu phẩy).",
      "whose + danh từ: chỉ sở hữu (a company <b>whose</b> products ...).",
      "whom thay cho người làm tân ngữ (the man whom I met), ít gặp hơn who."
    ], ex: ["The man ------- called you is my boss. → who", "A firm ------- staff are friendly. → whose"] },
    { id: "g10", name: "So sánh, V-ing và to V", points: [
      "So sánh hơn: tính từ ngắn + -er + than (higher than); tính từ dài: more + adj + than (more expensive than).",
      "So sánh nhất: the + -est / the most + adj (the most expensive hotel in the city).",
      "Sau consider, enjoy, avoid, finish, suggest, recommend dùng V-ing: consider <b>moving</b>.",
      "Sau decide, plan, want, agree, hope, need, be required dùng to V: decided <b>to extend</b>."
    ], ex: ["This model is ------- than that one. → cheaper", "We plan ------- a new store. → to open"] }
  ],

  p1: [], // xem photos.js

  p2: [
    { id: "p2-1", d: 1, q: "Where is the nearest post office?", o: ["It's next to the bank.", "Yes, I posted it.", "At nine o'clock."], a: 0, e: "Câu hỏi Where hỏi nơi chốn, nên trả lời bằng vị trí. Bẫy (B) lặp âm post. Câu hỏi Wh- không trả lời bằng Yes/No." },
    { id: "p2-2", d: 1, q: "When does the meeting start?", o: ["In Room 5.", "At two thirty.", "Mr. Brown will."], a: 1, e: "When hỏi thời gian, nên chọn At two thirty. (A) trả lời cho Where, (C) trả lời cho Who." },
    { id: "p2-3", d: 1, q: "Who is in charge of the new project?", o: ["Ms. Chen is.", "It's free of charge.", "Next Monday."], a: 0, e: "Who hỏi người. Bẫy (B) lặp từ charge với nghĩa khác (miễn phí)." },
    { id: "p2-4", d: 1, q: "Why was the train late?", o: ["By train.", "Because of the snow.", "At the station."], a: 1, e: "Why hỏi lý do, thường trả lời bằng Because hoặc Because of." },
    { id: "p2-5", d: 1, q: "How long will the repair take?", o: ["About two hours.", "It's very long.", "The repair shop."], a: 0, e: "How long hỏi khoảng thời gian. Bẫy (B) lặp từ long." },
    { id: "p2-6", d: 1, q: "Would you like some coffee?", o: ["Yes, please. With milk.", "I like the copy.", "He made it yesterday."], a: 0, e: "Would you like là lời mời, trả lời Yes, please hoặc No, thanks. Bẫy (B): copy nghe giống coffee." },
    { id: "p2-7", d: 2, q: "Did you send the invoice to the client?", o: ["I'll do it this afternoon.", "A new client.", "Yes, it's invisible."], a: 0, e: "Câu trả lời gián tiếp: chưa gửi, chiều nay sẽ gửi. Bẫy (C): invisible nghe giống invoice." },
    { id: "p2-8", d: 1, q: "Can you help me move these boxes?", o: ["Sure, where do they go?", "The boxes are new.", "I moved last year."], a: 0, e: "Đây là lời nhờ giúp, đáp Sure rồi hỏi thêm là tự nhiên. (C) lặp từ move." },
    { id: "p2-9", d: 2, q: "Which printer should I use?", o: ["The one by the window.", "Print two copies.", "Yes, you should."], a: 0, e: "Which hỏi lựa chọn, đáp The one ... (cái ở cạnh cửa sổ). Câu Wh- không đáp Yes." },
    { id: "p2-10", d: 1, q: "How much does the ticket cost?", o: ["Twenty dollars.", "Too many people.", "At the ticket office."], a: 0, e: "How much hỏi giá tiền." },
    { id: "p2-11", d: 2, q: "The new menu looks great, doesn't it?", o: ["Yes, the chef did a good job.", "I'll look for it.", "A table for four."], a: 0, e: "Câu hỏi đuôi xin sự đồng tình. Đáp Yes kèm ý khen là hợp lý. (B) lặp âm look." },
    { id: "p2-12", d: 2, q: "Should we take a taxi or the subway?", o: ["The subway is faster at this hour.", "Yes, we should.", "I took it yesterday."], a: 0, e: "Câu hỏi lựa chọn A or B không trả lời Yes/No. Chọn một phương án kèm lý do." },
    { id: "p2-13", d: 2, q: "Why don't we have lunch outside today?", o: ["That sounds nice.", "Because it was closed.", "At noon."], a: 0, e: "Why don't we ... là lời rủ rê, không phải hỏi lý do. Đáp That sounds nice. Bẫy (B) trả lời như câu hỏi Why thật." },
    { id: "p2-14", d: 3, q: "Isn't the conference in Seoul this year?", o: ["No, it moved to Busan.", "A conference room.", "Last year's speech."], a: 0, e: "Câu hỏi phủ định, cứ trả lời theo sự thật: No, đã chuyển sang Busan." },
    { id: "p2-15", d: 3, q: "Where can I find the sales report?", o: ["I sent it to you this morning.", "Sales went up.", "Yes, I found it."], a: 0, e: "Trả lời gián tiếp: tôi đã gửi cho bạn sáng nay (tức là nó ở trong e-mail của bạn). (B) lặp từ sales." }
  ],

  p3: [
    { id: "p3-1", d: 1, lines: [
      ["W", "Hi, Daniel. The printer on our floor is out of ink again. Do you know if we have any more cartridges?"],
      ["M", "I think we used the last one on Monday. I'll call the supplier and order a box this morning."],
      ["W", "Thanks. I need to print the handouts for the two o'clock training session."],
      ["M", "In that case, you can use the printer in the marketing department until the new cartridges arrive."]
    ], qs: [
      { q: "What problem does the woman mention?", o: ["A printer has no ink.", "A meeting was canceled.", "A computer is broken.", "An order is late."], a: 0, e: "Câu đầu: The printer ... is out of ink (hết mực)." },
      { q: "What will the man do this morning?", o: ["Repair a printer", "Contact a supplier", "Lead a training session", "Visit the marketing department"], a: 1, e: "I'll call the supplier: gọi cho nhà cung cấp, tức là contact a supplier." },
      { q: "What does the man suggest?", o: ["Printing fewer handouts", "Postponing a session", "Using another department's printer", "Buying a new printer"], a: 2, e: "you can use the printer in the marketing department: dùng máy in của phòng khác." }
    ]},
    { id: "p3-2", d: 1, lines: [
      ["M", "Good evening, Bella Cucina. How can I help you?"],
      ["W", "Hello, I'd like to book a table for six people this Friday at seven P.M. It's for a colleague's farewell dinner."],
      ["M", "I'm sorry, the main dining room is fully booked at seven. We do have a table at eight thirty, or we could seat you in our private room at seven for a small extra fee."],
      ["W", "The private room sounds perfect. Could you also prepare a cake? I'll pay for it when we arrive."]
    ], qs: [
      { q: "Why is the woman calling?", o: ["To cancel an order", "To make a reservation", "To complain about a meal", "To apply for a job"], a: 1, e: "I'd like to book a table: đặt bàn, tức là make a reservation." },
      { q: "What does the man say about seven P.M.?", o: ["The kitchen closes then.", "The main dining room is full.", "There is a special menu.", "The restaurant opens then."], a: 1, e: "the main dining room is fully booked at seven: phòng chính đã kín chỗ." },
      { q: "What does the woman ask for?", o: ["A discount", "A cake", "A vegetarian menu", "Directions"], a: 1, e: "Could you also prepare a cake? Cô ấy nhờ chuẩn bị bánh." }
    ]},
    { id: "p3-3", d: 2, lines: [
      ["W", "Mr. Ortiz, this is Hana Kim from Brightway Electronics. We received your application for the sales manager position, and we'd like to invite you for an interview."],
      ["M", "That's great news. When would you like me to come in?"],
      ["W", "Are you available next Wednesday at ten A.M.? You'll meet our sales director and me."],
      ["M", "Wednesday works for me. Should I bring anything?"],
      ["W", "Please bring a copy of your resume and a list of two references."]
    ], qs: [
      { q: "What is the purpose of the call?", o: ["To invite the man to an interview", "To sell a product", "To confirm a delivery", "To offer a discount"], a: 0, e: "we'd like to invite you for an interview: mời phỏng vấn." },
      { q: "When will the interview take place?", o: ["On Monday", "On Tuesday", "On Wednesday", "On Friday"], a: 2, e: "next Wednesday at ten A.M., và người đàn ông đồng ý." },
      { q: "What should the man bring?", o: ["A photo ID", "A resume and references", "A laptop", "Product samples"], a: 1, e: "bring a copy of your resume and a list of two references." }
    ]},
    { id: "p3-4", d: 2, lines: [
      ["M", "Hi, I'm calling about my order, number four five two. It was supposed to arrive yesterday, but I haven't received it yet."],
      ["W", "Let me check. I see that your package is still at our warehouse. There was a problem with one of our delivery trucks."],
      ["M", "I need those chairs for an event on Saturday."],
      ["W", "I understand. I'll send them by express delivery today at no extra charge, so they'll arrive tomorrow."]
    ], qs: [
      { q: "Why is the man calling?", o: ["His order has not arrived.", "He wants to change an address.", "He received the wrong item.", "He needs to cancel an event."], a: 0, e: "It was supposed to arrive yesterday, but I haven't received it: hàng chưa tới." },
      { q: "According to the woman, what caused the problem?", o: ["Bad weather", "A truck problem", "A wrong address", "A missing payment"], a: 1, e: "There was a problem with one of our delivery trucks." },
      { q: "What does the woman offer to do?", o: ["Give a full refund", "Send a replacement next week", "Use express delivery for free", "Call the event organizer"], a: 2, e: "express delivery ... at no extra charge: giao nhanh, không tính thêm phí." }
    ]},
    { id: "p3-5", d: 3, lines: [
      ["W", "Kevin, have you heard that our team is moving to the fifth floor next month?"],
      ["M", "Yes, the manager mentioned it at the meeting. The new space has more natural light, and we'll be closer to the conference rooms."],
      ["W", "That's good. But I'm worried about packing everything while we're working on the Lawson project."],
      ["M", "Actually, the company has hired a moving service. We just need to label our boxes by Friday the twentieth."]
    ], qs: [
      { q: "What are the speakers mainly discussing?", o: ["A new project", "An office relocation", "A job opening", "A client meeting"], a: 1, e: "moving to the fifth floor: chuyển chỗ làm việc. relocation là cách nói khác của moving." },
      { q: "Why is the woman concerned?", o: ["The new office is small.", "She will be busy with a project.", "The move will be expensive.", "She missed a meeting."], a: 1, e: "worried about packing everything while we're working on the Lawson project: đang bận dự án." },
      { q: "What do the speakers need to do by Friday?", o: ["Finish a project", "Hire a moving service", "Label their boxes", "Clean the conference rooms"], a: 2, e: "We just need to label our boxes by Friday: dán nhãn thùng đồ." }
    ]}
  ],

  p4: [
    { id: "p4-1", d: 1, kind: "Thông báo ở sân bay", lines: [
      ["N", "Attention, passengers on Flight two oh eight to Singapore. Due to heavy rain, this flight will be delayed by approximately forty-five minutes. The new departure time is ten fifteen. Boarding will now take place at Gate twelve instead of Gate nine. Passengers who need assistance may speak to any staff member at the information desk. We apologize for the inconvenience."]
    ], qs: [
      { q: "Why is the flight delayed?", o: ["A mechanical problem", "Bad weather", "A late crew", "Heavy traffic"], a: 1, e: "Due to heavy rain: do mưa lớn, tức là thời tiết xấu." },
      { q: "What has changed besides the time?", o: ["The destination", "The gate", "The airline", "The seat numbers"], a: 1, e: "Gate twelve instead of Gate nine: đổi cửa lên máy bay." },
      { q: "Where can passengers get help?", o: ["At Gate nine", "On the plane", "At the information desk", "At the ticket office"], a: 2, e: "speak to any staff member at the information desk." }
    ]},
    { id: "p4-2", d: 1, kind: "Tin nhắn thoại", lines: [
      ["W", "Hi, this is Laura from Greenfield Dental Clinic calling for Mr. Patel. I'm calling to remind you about your appointment tomorrow, Thursday, at three P.M. with Doctor Wong. Please arrive fifteen minutes early to fill out some forms. If you need to reschedule, please call us before noon today. Thank you."]
    ], qs: [
      { q: "What is the purpose of the message?", o: ["To remind a patient of an appointment", "To advertise a new clinic", "To ask for a payment", "To cancel an appointment"], a: 0, e: "I'm calling to remind you about your appointment: nhắc lịch hẹn." },
      { q: "What is the listener asked to do?", o: ["Bring a friend", "Arrive early", "Pay online", "Call Doctor Wong directly"], a: 1, e: "Please arrive fifteen minutes early." },
      { q: "When should the listener call to reschedule?", o: ["Before noon today", "Tomorrow morning", "After three P.M.", "Next week"], a: 0, e: "please call us before noon today." }
    ]},
    { id: "p4-3", d: 2, kind: "Hướng dẫn tham quan", lines: [
      ["M", "Welcome to the Riverside Chocolate Factory. I'm Tom, and I'll be your guide today. Our tour will take about one hour. First, we'll see how cocoa beans are roasted, and then we'll visit the packaging area. For safety reasons, please don't touch any of the machines. At the end of the tour, everyone will receive a free sample in our gift shop, where you can also buy chocolates at a ten percent discount."]
    ], qs: [
      { q: "Who most likely is the speaker?", o: ["A factory owner", "A tour guide", "A shop cashier", "A truck driver"], a: 1, e: "I'll be your guide today: người hướng dẫn tham quan." },
      { q: "What are the listeners asked not to do?", o: ["Take photos", "Eat in the factory", "Touch the machines", "Leave the group"], a: 2, e: "please don't touch any of the machines." },
      { q: "What will listeners receive at the end of the tour?", o: ["A discount coupon", "A free sample", "A gift bag", "A certificate"], a: 1, e: "everyone will receive a free sample." }
    ]},
    { id: "p4-4", d: 3, kind: "Bản tin kinh doanh", lines: [
      ["N", "In business news, Nova Motors announced today that it will open a new factory in Da Nang next spring. The company says the factory will create about eight hundred jobs and will produce electric scooters for the Asian market. Construction will begin in March. Nova's chief executive, Sarah Lim, said the location was chosen because of its port and its skilled workforce. Stay tuned for the weather report after this short break."]
    ], qs: [
      { q: "What did Nova Motors announce?", o: ["A new product price", "A new factory", "A change of chief executive", "A merger"], a: 1, e: "it will open a new factory in Da Nang." },
      { q: "What will the factory produce?", o: ["Cars", "Electric scooters", "Batteries", "Ships"], a: 1, e: "will produce electric scooters." },
      { q: "Why was the location chosen?", o: ["Low rent", "Its port and skilled workers", "Government support", "Good weather"], a: 1, e: "because of its port and its skilled workforce. workforce = lực lượng lao động." }
    ]}
  ],

  p5: [
    { id: "p5-1", t: "g1", d: 1, q: "The new manager will ------- the staff meeting on Monday.", o: ["lead", "leading", "leader", "leadership"], a: 0, e: "Sau will cần động từ nguyên mẫu: will lead." },
    { id: "p5-2", t: "g1", d: 1, q: "Ms. Tran is a very ------- employee who always finishes her work on time.", o: ["rely", "reliable", "reliably", "reliability"], a: 1, e: "Trước danh từ employee (và sau very) cần tính từ: reliable." },
    { id: "p5-3", t: "g1", d: 1, q: "Please read the safety instructions -------.", o: ["careful", "care", "carefully", "caring"], a: 2, e: "Bổ nghĩa cho động từ read cần trạng từ đuôi -ly: carefully." },
    { id: "p5-4", t: "g1", d: 1, q: "The ------- of the new factory will create 200 jobs.", o: ["construct", "constructive", "constructed", "construction"], a: 3, e: "Giữa The và of cần danh từ: construction (đuôi -tion)." },
    { id: "p5-5", t: "g2", d: 1, q: "Our office ------- at 8:30 every morning.", o: ["open", "opens", "opening", "to open"], a: 1, e: "every morning là thói quen nên dùng hiện tại đơn. Chủ ngữ số ít office nên động từ thêm -s: opens." },
    { id: "p5-6", t: "g2", d: 1, q: "Mr. Kim ------- a report right now, so he cannot take your call.", o: ["writes", "is writing", "wrote", "has written"], a: 1, e: "right now là dấu hiệu hiện tại tiếp diễn: is writing." },
    { id: "p5-7", t: "g3", d: 1, q: "The company ------- its annual sales goal last month.", o: ["reach", "reaches", "reached", "will reach"], a: 2, e: "last month là quá khứ: reached." },
    { id: "p5-8", t: "g3", d: 2, q: "We ------- with this supplier since 2019.", o: ["work", "worked", "have worked", "are working"], a: 2, e: "since + mốc thời gian là dấu hiệu hiện tại hoàn thành: have worked." },
    { id: "p5-9", t: "g7", d: 2, q: "The results of the survey ------- next Friday.", o: ["announced", "will be announced", "announcing", "have announced"], a: 1, e: "Kết quả được công bố (bị động) và next Friday là tương lai: will be announced." },
    { id: "p5-10", t: "g5", d: 1, q: "The meeting will start ------- 10 A.M.", o: ["in", "on", "at", "for"], a: 2, e: "at + giờ cụ thể." },
    { id: "p5-11", t: "g5", d: 1, q: "The store is closed ------- Sundays.", o: ["at", "on", "in", "by"], a: 1, e: "on + thứ trong tuần." },
    { id: "p5-12", t: "g5", d: 2, q: "Please submit your report ------- Friday.", o: ["by", "until", "since", "during"], a: 0, e: "by = chậm nhất là (hạn chót). until dùng cho hành động kéo dài, không hợp với submit." },
    { id: "p5-13", t: "g5", d: 2, q: "Phones must be turned off ------- the presentation.", o: ["while", "during", "when", "as"], a: 1, e: "Sau chỗ trống là cụm danh từ the presentation nên cần giới từ during. while/when + mệnh đề." },
    { id: "p5-14", t: "g6", d: 1, q: "Ms. Garcia asked us to send the files to ------- by noon.", o: ["she", "her", "hers", "herself"], a: 1, e: "Sau giới từ to cần đại từ tân ngữ: her." },
    { id: "p5-15", t: "g6", d: 2, q: "Mr. Lopez designed the company website -------.", o: ["he", "his", "him", "himself"], a: 3, e: "Đứng cuối câu với nghĩa tự mình làm: himself." },
    { id: "p5-16", t: "g6", d: 1, q: "Employees should keep ------- desks clean.", o: ["they", "them", "their", "theirs"], a: 2, e: "Trước danh từ desks cần tính từ sở hữu: their." },
    { id: "p5-17", t: "g7", d: 2, q: "The new software ------- by our IT team last week.", o: ["installed", "was installed", "installing", "is installing"], a: 1, e: "Phần mềm được cài (bị động, có by our IT team) và last week là quá khứ: was installed." },
    { id: "p5-18", t: "g10", d: 2, q: "All visitors are required ------- at the front desk.", o: ["sign in", "signing in", "to sign in", "signed in"], a: 2, e: "be required + to V: are required to sign in." },
    { id: "p5-19", t: "g8", d: 2, q: "------- the weather was bad, the outdoor concert continued.", o: ["Despite", "Although", "Because of", "However"], a: 1, e: "Sau chỗ trống là mệnh đề (the weather was bad) nên dùng liên từ Although." },
    { id: "p5-20", t: "g8", d: 2, q: "------- heavy traffic, the bus arrived on time.", o: ["Although", "Even though", "Despite", "Unless"], a: 2, e: "Sau chỗ trống là cụm danh từ heavy traffic nên dùng giới từ Despite." },
    { id: "p5-21", t: "g8", d: 1, q: "The flight was canceled ------- the storm.", o: ["because", "because of", "so", "although"], a: 1, e: "the storm là cụm danh từ nên dùng because of." },
    { id: "p5-22", t: "g8", d: 2, q: "You cannot enter the lab ------- you have a security badge.", o: ["unless", "despite", "so that", "because of"], a: 0, e: "unless = trừ khi, và theo sau là mệnh đề. Nghĩa: không vào được trừ khi có thẻ." },
    { id: "p5-23", t: "g9", d: 1, q: "The woman ------- is standing by the door is our new director.", o: ["which", "whose", "who", "whom"], a: 2, e: "Thay cho người, làm chủ ngữ của is standing: who." },
    { id: "p5-24", t: "g9", d: 2, q: "We visited a company ------- products are sold worldwide.", o: ["who", "whose", "which", "what"], a: 1, e: "whose + danh từ chỉ sở hữu: sản phẩm của công ty đó." },
    { id: "p5-25", t: "g9", d: 1, q: "The report ------- you requested is on your desk.", o: ["who", "whose", "that", "where"], a: 2, e: "Thay cho vật the report: that (hoặc which)." },
    { id: "p5-26", t: "g10", d: 1, q: "This year's sales were ------- than last year's.", o: ["high", "higher", "highest", "highly"], a: 1, e: "Có than nên dùng so sánh hơn: higher." },
    { id: "p5-27", t: "g10", d: 1, q: "This is the ------- hotel in the city.", o: ["more expensive", "expensive", "most expensive", "expensively"], a: 2, e: "the ... in the city là so sánh nhất: the most expensive." },
    { id: "p5-28", t: "g10", d: 2, q: "Ms. Ito is considering ------- to the Tokyo office.", o: ["move", "to move", "moving", "moved"], a: 2, e: "consider + V-ing: considering moving." },
    { id: "p5-29", t: "g10", d: 2, q: "The manager decided ------- the project deadline.", o: ["extending", "to extend", "extend", "extended"], a: 1, e: "decide + to V: decided to extend." },
    { id: "p5-30", t: "g1", d: 1, q: "Please ------- the attached document and send it back to me.", o: ["sign", "signs", "signing", "signature"], a: 0, e: "Câu đề nghị Please + động từ nguyên mẫu: Please sign." },
    { id: "p5-31", t: "vocab", d: 1, q: "Guests can ------- their reservation online at no extra cost.", o: ["cancel", "attend", "apply", "hire"], a: 0, e: "cancel a reservation = hủy đặt chỗ. Các từ khác không đi với reservation." },
    { id: "p5-32", t: "g1", d: 2, q: "All ------- for the sales position must have a driver's license.", o: ["applicants", "applies", "applications", "applied"], a: 0, e: "Người phải có bằng lái nên cần danh từ chỉ người: applicants. applications là đơn xin việc (vật)." },
    { id: "p5-33", t: "vocab", d: 1, q: "The hotel offers a free ------- service to and from the airport.", o: ["shuttle", "luggage", "fare", "passenger"], a: 0, e: "shuttle service = dịch vụ xe đưa đón." },
    { id: "p5-34", t: "vocab", d: 2, q: "Travel expenses will be ------- within two weeks of the trip.", o: ["reimbursed", "withdrawn", "afforded", "estimated"], a: 0, e: "expenses ... reimbursed = chi phí được hoàn trả." },
    { id: "p5-35", t: "g1", d: 2, q: "The museum is ------- located near the central station.", o: ["convenience", "convenient", "conveniently", "convene"], a: 2, e: "Bổ nghĩa cho located (phân từ) cần trạng từ: conveniently located." },
    { id: "p5-36", t: "vocab", d: 1, q: "The training session has been ------- until next Tuesday.", o: ["postponed", "attended", "submitted", "promoted"], a: 0, e: "postpone until = hoãn đến." },
    { id: "p5-37", t: "g5", d: 1, q: "Ms. Ahmed has worked at the company ------- ten years.", o: ["since", "for", "during", "ago"], a: 1, e: "for + khoảng thời gian (ten years)." },
    { id: "p5-38", t: "vocab", d: 1, q: "Customers who are not satisfied may return the item for a full -------.", o: ["receipt", "refund", "budget", "invoice"], a: 1, e: "a full refund = hoàn tiền toàn bộ." },
    { id: "p5-39", t: "g2", d: 1, q: "The marketing team ------- a new campaign every spring.", o: ["launch", "launches", "launching", "to launch"], a: 1, e: "every spring là thói quen, chủ ngữ team số ít: launches." },
    { id: "p5-40", t: "g4", d: 2, q: "If you ------- any questions, please contact Human Resources.", o: ["have", "had", "having", "will have"], a: 0, e: "Câu điều kiện loại 1: If + hiện tại đơn. Không dùng will trong mệnh đề If." },
    { id: "p5-41", t: "g1", d: 3, q: "The proposal was ------- approved by the board of directors.", o: ["unanimity", "unanimous", "unanimously", "unanimousness"], a: 2, e: "Đứng giữa was và approved, bổ nghĩa cho động từ: trạng từ unanimously (nhất trí)." },
    { id: "p5-42", t: "g5", d: 3, q: "------- the end of the year, the company will have opened five new branches.", o: ["By", "Since", "Until", "For"], a: 0, e: "By the end of + thời gian đi với tương lai hoàn thành (will have opened)." },
    { id: "p5-43", t: "g8", d: 3, q: "Neither the manager ------- the assistant was told about the change.", o: ["or", "and", "nor", "but"], a: 2, e: "Cặp neither ... nor." },
    { id: "p5-44", t: "g9", d: 3, q: "The CEO, ------- speech opened the conference, will stay for questions.", o: ["who", "whose", "which", "that"], a: 1, e: "whose speech = bài phát biểu của vị CEO. Sau dấu phẩy không dùng that." },
    { id: "p5-45", t: "g9", d: 2, q: "Only employees ------- have completed the safety course may use the machine.", o: ["which", "whom", "who", "whose"], a: 2, e: "Thay cho người làm chủ ngữ của have completed: who." }
  ],

  p6: [
    { id: "p6-1", d: 1, title: "E-mail gửi toàn bộ nhân viên", text: "To: All staff\nSubject: Parking lot repairs\n\nDear employees,\n\nPlease note that the north parking lot will be closed for repairs from May 3 to May 7. During this time, employees [1] park in the south lot or on Green Street. The repairs are [2] to improve lighting and safety. [3] We [4] your patience and cooperation.\n\nFacilities Department", qs: [
      { q: "Chỗ trống [1]", o: ["should", "is", "having", "been"], a: 0, e: "Sau chủ ngữ employees và trước động từ park cần động từ khuyết thiếu: should park." },
      { q: "Chỗ trống [2]", o: ["need", "necessary", "necessity", "necessarily"], a: 1, e: "Sau are cần tính từ: necessary (cần thiết)." },
      { q: "Chỗ trống [3]", o: ["We expect the work to finish on schedule.", "The cafeteria will serve a new menu.", "Please submit your timesheets today.", "Our new logo was designed last year."], a: 0, e: "Câu chèn phải tiếp ý về việc sửa bãi xe. Chỉ (A) nói về công việc sửa chữa." },
      { q: "Chỗ trống [4]", o: ["appreciate", "appreciation", "appreciative", "appreciating"], a: 0, e: "Sau chủ ngữ We cần động từ: appreciate (cảm kích)." }
    ]},
    { id: "p6-2", d: 2, title: "Thông báo của thư viện", text: "Join the Westwood Book Club!\n\nThe Westwood Public Library is [1] new members to its monthly book club. Meetings are held on the first Tuesday of every month at 6 P.M. in Room B. Each month, members read one book and share [2] opinions. [3] Membership is free, but space is limited, so please register at the front desk [4] September 30.", qs: [
      { q: "Chỗ trống [1]", o: ["invite", "inviting", "invited", "invitation"], a: 1, e: "is + V-ing (hiện tại tiếp diễn, chủ động): is inviting new members." },
      { q: "Chỗ trống [2]", o: ["they", "them", "their", "theirs"], a: 2, e: "Trước danh từ opinions cần tính từ sở hữu: their." },
      { q: "Chỗ trống [3]", o: ["This month's book is a mystery novel by Kate Rivers.", "The library will close for renovations.", "Parking fees have increased.", "Our cafe sells fresh sandwiches."], a: 0, e: "Câu trước nói mỗi tháng đọc một cuốn sách, nên câu giới thiệu sách của tháng này là hợp nhất." },
      { q: "Chỗ trống [4]", o: ["by", "since", "during", "among"], a: 0, e: "register by + ngày = đăng ký chậm nhất vào ngày đó." }
    ]},
    { id: "p6-3", d: 3, title: "Thư từ bộ phận chăm sóc khách hàng", text: "Dear Ms. Nguyen,\n\nThank you for your recent purchase from HomeStyle Furniture. We are sorry to hear that the table you ordered arrived [1]. As requested, we will send a replacement at no cost. [2], we have included a gift card worth $25 for your next purchase. Our driver will pick up the original table when the new one is [3]. [4]\n\nSincerely,\nMark Ellis, Customer Service", qs: [
      { q: "Chỗ trống [1]", o: ["damage", "damaged", "damaging", "damages"], a: 1, e: "arrive + tính từ/phân từ chỉ trạng thái: arrived damaged (đến nơi trong tình trạng hư hỏng)." },
      { q: "Chỗ trống [2]", o: ["However", "Otherwise", "In addition", "Instead"], a: 2, e: "Ý sau bổ sung thêm quyền lợi (tặng thẻ quà) nên dùng In addition." },
      { q: "Chỗ trống [3]", o: ["delivered", "delivering", "deliver", "delivery"], a: 0, e: "the new one is delivered: bị động, cái bàn mới được giao." },
      { q: "Chỗ trống [4]", o: ["Please contact us if you have any other questions.", "Our store is opening a branch in Hanoi.", "The table was made in Italy.", "We are hiring new drivers."], a: 0, e: "Câu kết thư lịch sự, phù hợp với thư xin lỗi khách hàng." }
    ]}
  ],

  p7: [
    { id: "p7-1", d: 1, title: "Thông báo", passages: ["NOTICE TO ALL TENANTS\n\nThe water will be turned off in the building on Saturday, June 14, from 9:00 A.M. to 1:00 P.M. so that workers can replace old pipes on the third floor. We recommend that you store some water before Saturday. If you have any questions, please contact the building manager, Mr. Alan Reyes, at the office on the first floor."], qs: [
      { q: "What is the purpose of the notice?", o: ["To announce a rent increase", "To inform tenants about a water shutoff", "To introduce a new manager", "To invite tenants to a party"], a: 1, e: "The water will be turned off: thông báo cắt nước." },
      { q: "Why will the work be done?", o: ["To repaint the walls", "To replace pipes", "To install new windows", "To clean the water tank"], a: 1, e: "so that workers can replace old pipes." },
      { q: "Where is Mr. Reyes's office?", o: ["On the first floor", "On the third floor", "Next door", "In the basement"], a: 0, e: "at the office on the first floor." }
    ]},
    { id: "p7-2", d: 2, title: "Tin nhắn trao đổi", passages: ["Minh Le [9:02 A.M.]: Hi Sara, are you still coming to the client meeting at 11?\nSara Gomez [9:05 A.M.]: Yes, but my bus is stuck in traffic. I might be 10 minutes late.\nMinh Le [9:06 A.M.]: No problem. I'll start with the budget section.\nSara Gomez [9:07 A.M.]: Great. The slides for the design section are in the shared folder.\nMinh Le [9:08 A.M.]: Got it. I'll open them on the projector."], qs: [
      { q: "Why might Ms. Gomez be late?", o: ["She missed her bus.", "Her bus is in traffic.", "She is meeting another client.", "She forgot the slides."], a: 1, e: "my bus is stuck in traffic: xe buýt đang kẹt xe." },
      { q: "At 9:06 A.M., what does Mr. Le mean when he writes, \"No problem\"?", o: ["He is not worried about her being late.", "He has fixed a computer problem.", "He does not need the slides.", "He will cancel the meeting."], a: 0, e: "Đáp lại việc cô ấy đến trễ 10 phút: không sao cả, anh ấy sẽ bắt đầu trước." },
      { q: "Where are the design slides?", o: ["In an e-mail", "On Ms. Gomez's laptop", "In a shared folder", "At the client's office"], a: 2, e: "The slides ... are in the shared folder." }
    ]},
    { id: "p7-3", d: 2, title: "Tin tuyển dụng", passages: ["Sunrise Hotel: Now Hiring a Front Desk Clerk\n\nSunrise Hotel in Nha Trang is looking for a friendly front desk clerk to join our team. Responsibilities include checking guests in and out, answering phone calls, and handling reservations. Applicants must speak English well and have at least one year of experience in customer service. Experience in a hotel is preferred but not required. The position is full-time and includes free meals and health insurance. To apply, bring your resume to our Human Resources office by July 15."], qs: [
      { q: "What is NOT mentioned as a responsibility?", o: ["Checking guests in", "Answering phone calls", "Cleaning rooms", "Handling reservations"], a: 2, e: "Dạng câu NOT: dò từng ý. Dọn phòng không có trong danh sách nhiệm vụ." },
      { q: "What is required for the job?", o: ["Hotel experience", "A university degree", "Customer service experience", "A driver's license"], a: 2, e: "must ... have at least one year of experience in customer service. Kinh nghiệm khách sạn chỉ là preferred (ưu tiên)." },
      { q: "What benefit is offered?", o: ["Free meals", "A company car", "Extra vacation days", "Free parking"], a: 0, e: "includes free meals and health insurance." }
    ]},
    { id: "p7-4", d: 2, title: "E-mail", passages: ["From: Rachel Moore\nTo: Daniel Ito\nSubject: Conference schedule\n\nHi Daniel,\n\nThanks for agreeing to speak at the Asia Marketing Conference on October 8. Your presentation, \"Social Media for Small Businesses,\" is scheduled for 2:00 P.M. in Hall C. Each speaker has 40 minutes, including 10 minutes for questions. Please send me your slides by October 1 so that our technical team can test them. Lunch will be provided for all speakers in the VIP lounge at 12:30.\n\nBest regards,\nRachel"], qs: [
      { q: "Why did Ms. Moore write the e-mail?", o: ["To invite Mr. Ito to lunch only", "To give details about a presentation", "To cancel a conference", "To ask for a payment"], a: 1, e: "E-mail đưa thông tin giờ, phòng, thời lượng bài nói: chi tiết về bài thuyết trình." },
      { q: "How long can Mr. Ito talk before the questions?", o: ["10 minutes", "30 minutes", "40 minutes", "50 minutes"], a: 1, e: "40 phút bao gồm 10 phút hỏi đáp, nên phần nói là 30 phút. Đây là câu suy luận." },
      { q: "What is Mr. Ito asked to do by October 1?", o: ["Register for the conference", "Book a hotel room", "Send his slides", "Test the equipment"], a: 2, e: "Please send me your slides by October 1." }
    ]},
    { id: "p7-5", d: 3, title: "Quảng cáo và e-mail (đoạn kép)", passages: ["City Fitness: Spring Special!\n\nJoin before April 30 and pay only $30 a month (regular price $45). All members can use the gym 24 hours a day. Group classes such as yoga and cycling are included only for Premium members ($50 a month). Bring a friend, and you both get your first month free!", "To: City Fitness\nFrom: Linh Pham\nDate: April 26\n\nHello,\n\nI joined City Fitness with my coworker last week under your spring special. I would like to take yoga classes, but the staff told me they are not part of my membership. Could you tell me how to change my plan?\n\nThank you,\nLinh Pham"], qs: [
      { q: "How much does Ms. Pham most likely pay each month?", o: ["$30", "$45", "$50", "Nothing"], a: 0, e: "Cô ấy đăng ký theo chương trình spring special trước ngày 30/4, nên giá là $30 mỗi tháng." },
      { q: "Why can't Ms. Pham take yoga classes?", o: ["The classes are full.", "She is not a Premium member.", "The gym is closed at night.", "She joined too late."], a: 1, e: "Lớp yoga chỉ dành cho Premium members. Phải ghép thông tin của cả hai đoạn." },
      { q: "What is suggested about Ms. Pham's first month?", o: ["It was free.", "It cost $45.", "It included classes.", "It started on April 30."], a: 0, e: "Cô ấy đăng ký cùng đồng nghiệp (Bring a friend), nên cả hai được miễn phí tháng đầu." }
    ]}
  ],

  placement: {
    L: ["p1-9", "p1-10", "p2-1", "p2-3", "p2-7", "p2-12", "p3-1", "p4-2"],
    R: ["p5-1", "p5-3", "p5-8", "p5-19", "p5-24", "p5-35", "p6-1", "p7-2"]
  }
};

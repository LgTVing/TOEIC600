/* Đề 2, Part 3 và Part 4: hội thoại và bài nói tự soạn theo dạng đề TOEIC (không lấy từ đề thi chính thức của ETS).
 * Đáp án đúng luôn viết đầu tiên, app tự xáo thứ tự khi hiển thị. */
(function (T) {
  const qs = list => list.map(([q, o, e]) => ({ q, o, a: 0, e }));

  const p3 = [
    [1, [["W", "Hi, I'd like to mail this package to Canada. How much will it cost?"], ["M", "Let me weigh it first. It's two kilograms, so standard mail is thirty dollars and express is fifty-five."], ["W", "How long does standard mail take?"], ["M", "About ten days. Express takes only three."], ["W", "It's a birthday gift for next week, so I'll choose express."]], [
      ["Where most likely are the speakers?", ["At a post office", "At a bank", "At a gift shop", "At an airport"], "Gửi bưu kiện (mail this package), cân hàng, chọn express: ở bưu điện."],
      ["What does the woman ask about?", ["The delivery time", "The size of a box", "The opening hours", "A tracking number"], "How long does standard mail take?: hỏi thời gian giao."],
      ["How much will the woman most likely pay?", ["$55", "$30", "$10", "$25"], "Cô ấy chọn express, giá fifty-five."]
    ]],
    [1, [["M", "Excuse me, does this bus go to the city museum?"], ["W", "No, you need the number twelve. It stops across the street, in front of the pharmacy."], ["M", "Thank you. Do you know how often it comes?"], ["W", "Every fifteen minutes, I think. But the museum is only a ten-minute walk from here, and the weather is lovely today."], ["M", "Oh, in that case I'll go on foot."]], [
      ["Where does the man want to go?", ["To a museum", "To a pharmacy", "To a train station", "To a park"], "Does this bus go to the city museum?: muốn đến bảo tàng."],
      ["What does the woman say about the number twelve bus?", ["It stops across the street.", "It is often late.", "It has just left.", "It costs a lot."], "It stops across the street, in front of the pharmacy."],
      ["What will the man most likely do next?", ["Walk to his destination", "Wait for a bus", "Call a taxi", "Buy a ticket"], "I'll go on foot: anh ấy sẽ đi bộ."]
    ]],
    [2, [["W", "Hi, Marcus. How are the plans for the trade show going?"], ["M", "Mostly fine. Our booth is reserved, but the banners haven't arrived yet, and the show is on Friday."], ["W", "That's only three days away. Have you called the supplier?"], ["M", "I left a message this morning, but no one has called back."], ["W", "I know the manager there. Let me give her a call right now."]], [
      ["What are the speakers preparing for?", ["A trade show", "A staff party", "A job interview", "A store opening"], "The plans for the trade show: chuẩn bị cho hội chợ thương mại."],
      ["What problem does the man mention?", ["Some items have not been delivered.", "A booth is too small.", "A date has been changed.", "An employee is sick."], "The banners haven't arrived yet: băng rôn chưa được giao."],
      ["What does the woman offer to do?", ["Contact a supplier", "Design a banner", "Reserve a booth", "Drive to the show"], "I know the manager there. Let me give her a call: cô ấy sẽ gọi nhà cung cấp."]
    ]],
    [2, [["M", "Riverton Fitness Center, this is Leo. How can I help you?"], ["W", "Hi, I'm a member there, and I'd like to cancel my membership. I'm moving to another city next month."], ["M", "I'm sorry to hear that. Actually, we have locations in eight cities. Which city are you moving to?"], ["W", "To Lakewood."], ["M", "Then you're in luck. We opened a center there in March. I can transfer your membership today at no charge."], ["W", "Oh, that would be perfect."]], [
      ["Why is the woman calling?", ["To cancel a membership", "To sign up for a class", "To ask about a job", "To report a lost card"], "I'd like to cancel my membership."],
      ["What will the woman do next month?", ["Move to a different city", "Start a new class", "Open a business", "Travel abroad"], "I'm moving to another city next month."],
      ["What does the man offer to do?", ["Transfer the woman's membership", "Give the woman a refund", "Send a new card", "Lower the monthly fee"], "I can transfer your membership today at no charge."]
    ]],
    [2, [["W", "Mr. Bauer, I finished the first draft of the training manual."], ["M", "Already? I wasn't expecting it until Thursday! Thank you, Priya."], ["W", "I used some parts of last year's manual, so it didn't take long. Could you look it over?"], ["M", "Sure. I have a meeting now, but I'll read it this afternoon. Did you include the new safety rules?"], ["W", "Yes, they're in chapter three."]], [
      ["What has the woman completed?", ["A draft of a manual", "A safety inspection", "A training course", "A sales report"], "I finished the first draft of the training manual."],
      ["Why does the man say, \"I wasn't expecting it until Thursday\"?", ["He is pleased that the work was done early.", "He is worried about a deadline.", "He wants to change a schedule.", "He forgot about a meeting."], "Kèm Already? và Thank you: ngạc nhiên và hài lòng vì xong sớm."],
      ["What will the man do this afternoon?", ["Review a document", "Attend a workshop", "Write chapter three", "Meet a client"], "I'll read it this afternoon: sẽ đọc bản nháp. Cuộc họp diễn ra ngay bây giờ, không phải buổi chiều."]
    ]],
    [2, [["M", "Hello, I have a reservation for two nights under the name Fischer."], ["W", "Welcome, Mr. Fischer. I see it here, a single room. Unfortunately, your room isn't ready yet. Check-in starts at two."], ["M", "I see. It's only noon. Can I leave my suitcase here?"], ["W", "Of course. And here's a coupon for a free drink at our cafe. You can wait there if you like."], ["M", "Thanks, but I'd rather take a walk by the river first."]], [
      ["Who most likely is the woman?", ["A hotel receptionist", "A travel agent", "A cafe server", "A taxi driver"], "Check-in, a single room, reservation: lễ tân khách sạn."],
      ["What does the man want to do with his suitcase?", ["Leave it at the front desk", "Have it repaired", "Take it to a cafe", "Send it to the airport"], "Can I leave my suitcase here?"],
      ["What will the man probably do next?", ["Go for a walk", "Have a drink", "Check in to his room", "Change his reservation"], "I'd rather take a walk by the river first."]
    ]],
    [2, [["W", "Jin, the sales figures for the new headphones are lower than we hoped."], ["M", "I noticed that too. The reviews are good, so I think people just don't know about them."], ["W", "Maybe we should spend more on advertising."], ["M", "Our budget is tight this quarter. What about sending free samples to people who review products online? It costs much less."], ["W", "I like that. Can you make a list of reviewers by Wednesday?"]], [
      ["What are the speakers discussing?", ["Sales of a product", "Results of an interview", "Repairs to a machine", "A change in staff"], "The sales figures for the new headphones."],
      ["What does the man suggest?", ["Sending samples to reviewers", "Lowering the price", "Hiring a designer", "Closing a store"], "Sending free samples to people who review products online."],
      ["What does the woman ask the man to do?", ["Prepare a list", "Write a review", "Increase a budget", "Call a customer"], "Can you make a list of reviewers by Wednesday?"]
    ]],
    [2, [["M", "Hi, I bought this coffee maker here last week, and it's already leaking."], ["W", "I'm sorry about that. Do you have the receipt with you?"], ["M", "No, I threw it away. But I paid with my store card."], ["W", "That's fine. I can find the purchase with your card number. Would you like a refund or a new one?"], ["M", "A new one, please. I really like this model."]], [
      ["What is the man's problem?", ["A product is not working properly.", "He was charged twice.", "He lost his store card.", "An item is out of stock."], "It's already leaking: máy bị rò nước."],
      ["What did the man do with his receipt?", ["He threw it away.", "He left it at home.", "He gave it to a clerk.", "He photographed it."], "No, I threw it away."],
      ["What will the woman most likely do next?", ["Look up a purchase", "Give the man a refund", "Repair the machine", "Call the manufacturer"], "I can find the purchase with your card number. Anh ấy chọn máy mới, không lấy tiền lại."]
    ]],
    [3, [["W", "Good morning. Are you both here for the software workshop?"], ["M", "Yes, I'm Omar Said, and this is my colleague, Peter Lang."], ["N", "Hi. We registered online last week, but we never got a confirmation e-mail."], ["W", "Let me see. Mr. Said, you're on my list, but I don't see Mr. Lang."], ["N", "That's strange. I have a payment receipt on my phone."], ["W", "That's all I need. I'll print a name tag for you, and you can both go in. The workshop is in room four."]], [
      ["What event are the men attending?", ["A software workshop", "A job fair", "A company dinner", "A product launch"], "Are you both here for the software workshop?"],
      ["What problem does the woman find?", ["A name is missing from a list.", "A room is too small.", "A payment was refused.", "An event was canceled."], "I don't see Mr. Lang: tên không có trong danh sách."],
      ["What will the woman do for Mr. Lang?", ["Print a name tag", "Return his money", "Send him an e-mail", "Show him to another building"], "I'll print a name tag for you."]
    ]],
    [3, [["M", "Elena, are you driving to the regional meeting in Portview tomorrow?"], ["W", "I was going to, but my car is in the repair shop until Friday. I'm looking at train times now."], ["M", "I'm driving, and I have plenty of room."], ["W", "Really? That would save me a lot of time. What time are you leaving?"], ["M", "Around seven. The meeting is at nine thirty, but there's usually heavy traffic near the bridge."], ["W", "Great. I'll bring the coffee."]], [
      ["What will the speakers do tomorrow?", ["Attend a meeting", "Repair a car", "Visit a bridge", "Take a train"], "The regional meeting in Portview tomorrow."],
      ["What does the man imply when he says, \"I have plenty of room\"?", ["The woman can ride with him.", "His office is large.", "He booked a big hotel room.", "He can store some boxes."], "Cô ấy không có xe, anh ấy lái xe và còn chỗ: ý mời đi cùng."],
      ["Why does the man want to leave early?", ["There may be heavy traffic.", "He has to buy coffee.", "The meeting time was changed.", "He needs to stop at a repair shop."], "There's usually heavy traffic near the bridge."]
    ]],
    [3, [["W", "Thanks for coming in, Mr. Adeyemi. I see that you've worked at a newspaper for six years."], ["M", "That's right. I started as a photographer, and now I manage the photo department."], ["W", "Our magazine is much smaller. Why do you want to join us?"], ["M", "I love nature photography, and your magazine is famous for it. At the newspaper I spend most of my time in meetings."], ["W", "I understand. Well, this job involves a lot of travel. Would that be a problem?"], ["M", "Not at all. I'd welcome it."]], [
      ["What is the purpose of the conversation?", ["To interview a job applicant", "To plan a vacation", "To buy a photograph", "To discuss a news story"], "Why do you want to join us?, this job involves ...: phỏng vấn xin việc."],
      ["What does the man say about his current job?", ["He spends a lot of time in meetings.", "It pays very well.", "He travels every week.", "It is close to his home."], "At the newspaper I spend most of my time in meetings."],
      ["What does the woman say the job requires?", ["Frequent travel", "A new camera", "Weekend work", "A second language"], "This job involves a lot of travel."]
    ]],
    [3, [["M", "Hi, Grace. I just got an e-mail from Dalton Foods. They want to double their order of paper boxes."], ["W", "That's wonderful, but can we do it? Our machines are already running all day."], ["M", "We could add a night shift for a few weeks."], ["W", "That means hiring temporary workers. When do they need the boxes?"], ["M", "By the end of October."], ["W", "Then we have six weeks. Let me work out the cost of extra staff, and we'll decide tomorrow."]], [
      ["What does the man say about Dalton Foods?", ["It wants to order more boxes.", "It is unhappy with a product.", "It will close in October.", "It has hired new workers."], "They want to double their order of paper boxes."],
      ["What is the woman concerned about?", ["The ability to produce enough", "The quality of the paper", "A late payment", "A broken machine"], "Can we do it? Our machines are already running all day: lo không đủ năng lực sản xuất."],
      ["What will the woman do next?", ["Calculate some costs", "Visit a client", "Order new machines", "Interview workers"], "Let me work out the cost of extra staff: tính chi phí."]
    ]],
    [3, [["W", "Welcome to Harbor Tours. How can I help you?"], ["M", "We'd like to take the island cruise this afternoon. There are four of us, two adults and two children."], ["W", "The two o'clock cruise is full, I'm afraid. There are seats at four, and that one includes dinner. It's forty dollars for adults, and children are half price."], ["M", "Four is fine. Is there somewhere to park?"], ["W", "Yes, behind this building. Just show your cruise ticket, and parking is free."]], [
      ["What is mentioned about the two o'clock cruise?", ["No seats are available.", "It includes dinner.", "It has been canceled.", "It is only for adults."], "The two o'clock cruise is full."],
      ["How much is a ticket for a child?", ["$20", "$40", "$10", "$80"], "Người lớn 40 đô, trẻ em nửa giá (half price): 20 đô."],
      ["How can the man park for free?", ["By showing a ticket", "By arriving early", "By calling an office", "By paying in cash"], "Just show your cruise ticket, and parking is free."]
    ]]
  ];
  p3.forEach(([d, lines, q], i) => T.p3.push({ id: 'p3-' + (14 + i), d, lines, qs: qs(q) }));

  const p4 = [
    [1, "Thông báo ở nhà ga", "W", "Attention, passengers waiting for the ten fifteen express to Milton. This train will now depart from platform six, not platform two. The train is on time and will begin boarding in five minutes. Passengers with bicycles should use the last car. Please have your tickets ready. We apologize for the change.", [
      ["What has been changed?", ["The platform", "The departure time", "The destination", "The ticket price"], "Will now depart from platform six, not platform two. Giờ tàu không đổi (on time)."],
      ["What should passengers with bicycles do?", ["Use the last car", "Buy an extra ticket", "Wait for the next train", "Go to platform two"], "Passengers with bicycles should use the last car."],
      ["What are listeners asked to prepare?", ["Their tickets", "Their luggage", "Some cash", "A map"], "Please have your tickets ready."]
    ]],
    [1, "Tin nhắn thoại", "M", "Hello, Ms. Lindgren. This is Paulo from Corner Street Bookshop. The book you ordered, A History of Bridges, came in this morning. We'll keep it at the front counter for you for seven days. We're open until eight on weekdays, but we close at five on Saturdays. If you can't come this week, please call us, and we can mail it to you. Thank you.", [
      ["Why is the speaker calling?", ["A book has arrived.", "A payment is late.", "A store is moving.", "An order was canceled."], "The book you ordered came in this morning."],
      ["What time does the shop close on Saturdays?", ["At 5:00", "At 7:00", "At 8:00", "At 9:00"], "We close at five on Saturdays. Eight là giờ đóng cửa ngày thường."],
      ["Why should the listener call the shop?", ["To have an item mailed", "To order another book", "To change a payment method", "To ask for directions"], "If you can't come this week, please call us, and we can mail it to you."]
    ]],
    [2, "Hướng dẫn cho nhân viên mới", "W", "Good morning, and welcome to your first day at Halden Pharmaceuticals. My name is Rita, and I work in Human Resources. First, we'll take photos for your security badges. You need a badge to enter every building, so please carry it at all times. After that, Mr. Osei will show you around the laboratories. At noon we'll have lunch together in the cafeteria. The company is paying today, so enjoy!", [
      ["Who most likely are the listeners?", ["New employees", "Tour guides", "Hospital patients", "Security guards"], "Welcome to your first day at Halden Pharmaceuticals: nhân viên mới."],
      ["What will the listeners do first?", ["Have their photos taken", "Visit the laboratories", "Eat lunch", "Sign a contract"], "First, we'll take photos for your security badges."],
      ["What does the speaker say about lunch?", ["It is free today.", "It starts at one o'clock.", "It will be served in the lab.", "It must be ordered in advance."], "The company is paying today: công ty trả tiền."]
    ]],
    [2, "Quảng cáo trên radio", "M", "Is your office computer slow? Do you lose time every day waiting for files to open? Call Swift Tech! Our experts come to your office, find the problem, and fix it the same day. Unlike other companies, we never charge for the first visit. And this month only, new customers get twenty percent off all repairs. Visit our Web site to read what our customers say, and book your visit today.", [
      ["What kind of business is being advertised?", ["A computer repair service", "An office cleaning company", "A furniture store", "A delivery service"], "Sửa máy tính tại văn phòng: find the problem, and fix it."],
      ["What makes the business different from others?", ["The first visit is free.", "It is open at night.", "It sells used computers.", "It has many offices."], "Unlike other companies, we never charge for the first visit."],
      ["What can listeners find on the Web site?", ["Customer reviews", "A free program", "A price list", "Job openings"], "Visit our Web site to read what our customers say: đánh giá của khách hàng."]
    ]],
    [2, "Phát biểu trong cuộc họp", "W", "Let's start with some good news. Last month our restaurant served more customers than ever before. However, several people wrote online that they waited too long for a table. So, starting next week, we're going to accept reservations by phone and on our Web site. Until now, as you know, we've only taken walk-in customers. Diego will show you how the new booking system works. It's very simple. Diego, go ahead.", [
      ["Where do the listeners most likely work?", ["At a restaurant", "At a hotel", "At a phone company", "At a supermarket"], "Our restaurant served more customers than ever before."],
      ["What did some customers complain about?", ["Long waiting times", "High prices", "Cold food", "Rude service"], "They waited too long for a table."],
      ["What will happen next?", ["A system will be explained.", "Customers will be seated.", "A Web site will be closed.", "New staff will be introduced."], "Diego will show you how the new booking system works."]
    ]],
    [2, "Bản tin địa phương", "M", "In local news, the city council voted last night to build a new public swimming pool in Easton Park. Construction will begin in April and should be finished by next summer. The project will cost four million dollars. Some residents were worried about losing green space, so the city has promised to plant two hundred trees around the pool. Anyone who wants to see the design can visit city hall this week. Stay tuned for the weather.", [
      ["What will be built in Easton Park?", ["A swimming pool", "A city hall", "A parking lot", "A playground"], "To build a new public swimming pool in Easton Park."],
      ["Why were some residents worried?", ["They might lose green space.", "Taxes might increase.", "The park might be noisy.", "The work might take too long."], "Some residents were worried about losing green space."],
      ["What can listeners do this week?", ["Look at a design", "Vote on a plan", "Plant some trees", "Swim for free"], "Anyone who wants to see the design can visit city hall this week."]
    ]],
    [2, "Hướng dẫn tham quan", "W", "Hello, everyone. I'm Nadia, your guide at the Oldfield Castle. The castle was built five hundred years ago by a rich merchant. Today we'll visit the kitchen, the great hall, and the gardens. Please note that the tower is closed for repairs, so we can't go up there. You may take pictures anywhere, but please don't use a flash in the great hall, because the paintings are very old. All right, follow me to the kitchen.", [
      ["Who most likely is the speaker?", ["A tour guide", "A painter", "A cook", "A repair worker"], "I'm Nadia, your guide at the Oldfield Castle."],
      ["What does the speaker say about the tower?", ["It cannot be visited today.", "It has old paintings.", "It is the oldest part.", "It has a good view."], "The tower is closed for repairs."],
      ["What are listeners asked not to do in the great hall?", ["Use a flash", "Touch the walls", "Eat or drink", "Speak loudly"], "Please don't use a flash in the great hall. Chụp ảnh thì vẫn được."]
    ]],
    [3, "Tin nhắn thoại", "M", "Hi, Karen, it's Victor. I'm at the convention center, setting up for tomorrow's presentation. The projector works, and the microphones are fine. But I just opened the box of brochures, and, well, they have last year's prices. I know you're near the office. There should be a box of the new ones under my desk. The building here closes at seven, and it's five thirty now. Call me when you get this. Thanks.", [
      ["What is the speaker preparing for?", ["A presentation", "A renovation", "A concert", "A job interview"], "Setting up for tomorrow's presentation."],
      ["What is the problem?", ["Some brochures are out of date.", "A projector is broken.", "A microphone is missing.", "A building is locked."], "They have last year's prices: tờ giới thiệu in giá năm ngoái."],
      ["Why does the speaker say, \"I know you're near the office\"?", ["To ask the listener to bring something", "To invite the listener to dinner", "To explain why he is late", "To correct a mistake about an address"], "Ngay sau đó anh ấy nói hộp mới ở dưới bàn: ý nhờ mang đến."]
    ]],
    [3, "Phát biểu trong cuộc họp", "W", "Thank you all for joining this call. As you know, we're planning to move our warehouse from Fenton to Brookside. The new building is twice as big, and it's right next to the highway, so our trucks will save about forty minutes a day. The move will take place over the last weekend in June, when we have the fewest orders. I need two people from each team to help on that weekend. You'll be paid extra, of course. Please send me the names by Friday.", [
      ["What is the talk mainly about?", ["Moving a warehouse", "Buying new trucks", "Building a highway", "Hiring a manager"], "We're planning to move our warehouse from Fenton to Brookside."],
      ["What advantage of the new location is mentioned?", ["It is close to a highway.", "It has a lower rent.", "It is near the city center.", "It has a cafeteria."], "It's right next to the highway."],
      ["What should the listeners send by Friday?", ["Names of employees", "Lists of orders", "Copies of a contract", "Delivery addresses"], "I need two people from each team ... send me the names by Friday."]
    ]],
    [3, "Giới thiệu diễn giả", "M", "Good evening, and welcome to the annual dinner of the Small Business Association. Our guest speaker tonight is Ms. Amara Cole. Ten years ago, Ms. Cole began selling handmade soap at a weekend market. Today her company sells its products in thirty countries. She has also written a best-selling book, and I'm happy to say that every guest will receive a copy tonight. You'll find it on your table after dessert. Now, please welcome Ms. Cole.", [
      ["What is the purpose of the speech?", ["To introduce a speaker", "To open a market", "To advertise soap", "To present sales results"], "Our guest speaker tonight is Ms. Amara Cole ... please welcome Ms. Cole."],
      ["What is mentioned about Ms. Cole's company?", ["It sells products in many countries.", "It was started last year.", "It publishes books.", "It organizes dinners."], "Today her company sells its products in thirty countries."],
      ["What will each guest receive?", ["A book", "A bar of soap", "A membership card", "A photograph"], "Every guest will receive a copy: một bản của cuốn sách."]
    ]]
  ];
  p4.forEach(([d, kind, v, t, q], i) => T.p4.push({ id: 'p4-' + (11 + i), d, kind, lines: [[v, t]], qs: qs(q) }));
})(window.TOEIC);

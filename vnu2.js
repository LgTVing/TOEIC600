/* VNU-TEST: đề nghe bậc 3 và bậc 4, bài học bậc 4, phần nói. Nội dung tự soạn theo dạng đề minh họa của ĐHNN.
 * Part 15 đến 18 trong app là bài nghe: 15 đoạn ngắn, 16 hội thoại ngắn, 17 đúng hay sai, 18 đoạn dài nhiều lựa chọn.
 * Mỗi bài cách nhau một dòng trống: dòng "?" là câu hỏi, dòng "W:" hoặc "M:" là lời thoại. Đáp án đúng viết đầu tiên, app tự xáo.
 * Audio voice/<mã bài>.mp3 tạo bằng tools/kokoro/vnu.py. Bậc 3 đọc hai lần, bậc 4 đọc một lần, như đề thật. */
(function (T) {
  const V = T.vnu; Object.assign(V, { p15: [], p16: [], p17: [], p18: [], speak: [] });
  const talk = (part, pre, titles, text) => text.trim().split(/\n\s*\n/).map((b, i) => {
    const ls = b.split('\n').map(l => l.trim()), lines = ls.filter(l => l[0] !== '?').map(l => [l[0], l.slice(3)]);
    const qs = ls.filter(l => l[0] === '?').map(l => l.slice(2).split(' | ')).map(f => part === 17 ? { q: f[1], o: ['True', 'False'], a: f[0] === 'T' ? 0 : 1, e: f[2], keep: true } : { q: f[0], o: f.slice(1, -1), a: 0, e: f[f.length - 1] });
    const it = { id: pre + (i + 1), mp3: pre + (i + 1), title: titles[i] || (part === 16 ? 'Hội thoại ngắn' : 'Đoạn ngắn'), lines, bank: true };
    V['p' + part].push(part > 16 ? { ...it, qs } : { ...it, ...qs[0] });
    return it.id;
  });
  const test = (id, lv, name, items) => V.tests.push({ id, lv, sk: 'L', name, mins: lv === 4 ? 35 : 30, items });

  /* ---------- bậc 3, đề nghe 1 ---------- */
  test('l31', 3, 'Đề nghe 1', [...talk(15, 'vl31a', [], `
? Which platform will the train to Hai Phong leave from? | Platform 4 | Platform 2 | Platform 7 | Now leave from platform 4. Platform 2 là chỗ cũ, còn 7 nằm trong giờ tàu chạy 7.15.
M: Attention, please. The 7.15 train to Hai Phong will now leave from platform 4, not platform 2. Passengers who are waiting on platform 2 should move to the new platform now. We are sorry for the change.

? What should Mark bring on Saturday? | Some drinks | A cake | A camera | Could you bring some drinks. Bánh do Anna làm, còn máy ảnh thì anh trai cô ấy đã có.
W: Hi Mark, it's Anna. I'm calling about the picnic on Saturday. I'm making a chocolate cake, and my brother has a good camera, so we'll have nice photos. Could you bring some drinks? Water and orange juice will be fine. See you at ten!

? What will the weather be like tomorrow afternoon? | Windy | Rainy | Sunny | In the afternoon ... strong winds. Mưa vào buổi sáng, nắng phải chờ tới Chủ nhật.
W: Here is the weather for tomorrow. You will need an umbrella in the morning, because it will rain until about eleven. In the afternoon the rain will stop, but there will be strong winds, so be careful on the road. The sun will come back on Sunday.

? What can customers get at half price today? | Shoes | Coats | Bags | All shoes are half price today. Áo khoác chỉ giảm 10%, túi thì ngày mai mới giảm.
M: Good afternoon, shoppers. Welcome to Star Clothing. For today only, all our shoes are half price. That's right, half price! We also have ten percent off winter coats on the second floor. And come back tomorrow, when our new bags will be on sale.

? Where will the group meet after the tour? | At the gift shop | At the main gate | At the café | Meet in front of the gift shop. Cổng chính đang đóng, quán cà phê chỉ là nơi có thể ghé.
W: Welcome to the City Museum. You have ninety minutes to look around. You can take photos, but please don't touch anything. If you are hungry, there is a small café on the first floor. We will meet at twelve o'clock in front of the gift shop, because the main gate is closed today.

? How much does a ticket cost for a student? | 30,000 dong | 50,000 dong | 80,000 dong | Students pay only thirty thousand. Người lớn 80.000, mua trên mạng 50.000.
M: The Spring Music Show is this Friday at the Youth Theatre. Tickets are eighty thousand dong at the door, or fifty thousand if you buy them online. If you are a student, you pay only thirty thousand, but remember to bring your student card. Doors open at seven.

? Why is the library closing early today? | There is a staff meeting. | The lights are not working. | It is a public holiday. | We have a staff meeting. Đèn đã sửa hôm qua, ngày lễ là thứ Hai tới.
W: May I have your attention, please? The library will close at four o'clock today, two hours earlier than usual, because we have a staff meeting. The lights on the third floor were repaired yesterday, so you can use that area again. We will also be closed next Monday for the public holiday.`),
  ...talk(16, 'vl31b', [], `
? How will the man go to work tomorrow? | By bus | By car | By motorbike | I'll take the bus. Ô tô đang sửa, xe máy thì vợ anh dùng.
W: Is your car still at the garage?
M: Yes, it won't be ready until Thursday.
W: So will you go to work by motorbike tomorrow?
M: No, my wife needs it. I'll take the bus. It stops near my office.

? What time does the film start? | 8.15 | 7.30 | 8.00 | Starts at a quarter past eight. 7.30 là giờ gặp nhau, 8.00 là giờ Tom tưởng nhầm.
M: The film starts at eight, doesn't it?
W: Actually, it starts at a quarter past eight.
M: Good. Then let's meet at half past seven and have a drink first.
W: Great. See you there.

? What did the woman buy for her father? | A book | A shirt | A watch | So I got him a book. Áo thì ông đã nhiều, đồng hồ thì quá đắt.
M: Did you find a birthday present for your dad?
W: Yes, finally. I wanted to get him a watch, but they were too expensive.
M: What about a shirt?
W: He has so many shirts already. He loves history, so I got him a book about Hue.

? Why was the girl late for class? | She got up late. | Her bike broke down. | She missed the bus. | I didn't hear my alarm. Thầy hỏi xe đạp có hỏng không, em nói không.
M: You're twenty minutes late, Linda. Did your bike break down again?
W: No, my bike is fine now. I'm sorry, sir. I didn't hear my alarm, so I woke up at eight.
M: Well, please go to bed earlier tonight.

? What does the woman want to eat? | Fish | Chicken | Vegetable soup | I'll have the fish. Gà đã hết, súp là món người đàn ông chọn.
M: Are you ready to order? I'm going to have the vegetable soup.
W: I'd like the chicken, please.
M: The menu says there's no chicken today.
W: Oh, really? Then I'll have the fish.

? Where are the woman's keys? | In her coat | On the desk | In the car | They're in my coat. Bàn và xe là hai chỗ đã tìm mà không thấy.
W: I can't find my keys. I looked on my desk, but they aren't there.
M: Maybe you left them in the car.
W: No, I've checked. Oh, wait. Here they are. They're in my coat.
M: That's lucky. We need to leave now.

? What will they do this weekend? | Visit a friend | Go to the beach | Stay at home | Let's go and see Peter in hospital. Đi biển bị bỏ vì trời mưa, ở nhà thì cô ấy thấy chán.
M: It's going to rain all weekend, so we can't go to the beach.
W: That's a pity. I don't want to stay at home for two days.
M: Well, Peter is in hospital. Let's go and see him.
W: Good idea. He'll be happy to see us.`),
  ...talk(17, 'vl31c', ['Đăng ký câu lạc bộ thể thao', 'Chuyến đi của lớp'], `
? F | The man has played tennis for many years. | I've never played before: anh chưa chơi bao giờ.
? T | The class takes place in the evening. | Tuesdays and Thursdays from six to half past seven, tức là buổi tối.
? F | The man needs to buy a racket before the first class. | You can borrow one from us: mượn được, không cần mua.
W: Green Park Sports Club. How can I help you?
M: Hello. I'd like to join a tennis class, please.
W: Certainly. Have you played tennis before?
M: No, I've never played before. I play football with my friends, but tennis is new for me.
W: That's no problem. We have a class for beginners on Tuesdays and Thursdays, from six to half past seven in the evening.
M: That's perfect, because I finish work at five. How much is it?
W: It's six hundred thousand dong a month.
M: OK. And do I need to buy a racket?
W: Not at the beginning. You can borrow one from us. Just wear sports shoes and bring some water.
M: Great. Can I start next week?
W: Yes, of course. What's your name, please?

? T | The students will travel to the farm by coach. | The coach will leave the school: cả lớp đi bằng xe khách.
? F | Students must pay for their lunch at the farm. | The price includes lunch: bữa trưa đã nằm trong tiền chuyến đi.
? T | Parents need to sign a form before the trip. | Ask your parents to sign the form and bring it back by Wednesday.
M: Good morning, everyone. I'd like to tell you about our class trip next Friday. We are going to visit Sunny Farm, about forty kilometres from here. The coach will leave the school at half past seven, so please don't be late. When we arrive, a farmer will show us the animals, and after that you can help to pick some fruit. We'll have lunch at the farm at twelve. You don't need to bring any money for food, because the price of the trip includes lunch. Please wear old clothes and strong shoes, because the farm can be very dirty. We'll be back at school at about four o'clock. One more thing. I'm giving you a form today. Ask your parents to sign it, and bring it back to me by Wednesday. If I don't have the form, you can't come with us. Any questions?`)]);

  /* ---------- bậc 3, đề nghe 2 ---------- */
  test('l32', 3, 'Đề nghe 2', [...talk(15, 'vl32a', [], `
? What time will the plane to Da Nang leave? | 10.40 | 9.40 | 9.10 | The new time is ten forty. 9.40 là giờ cũ.
W: Good morning, passengers. Flight 215 to Da Nang, which was going to leave at nine forty, will be one hour late because of bad weather. The new time is ten forty. Please stay near gate nine and listen for more information.

? What is the message about? | A change of appointment | A lost phone | A new address | We need to change your appointment to Thursday. Địa chỉ phòng khám vẫn như cũ.
W: Hello, this is Smile Dental with a message for Mr. Long. I'm afraid Doctor Mai is ill, so we need to change your appointment from Tuesday to Thursday at the same time. We're at the same address, 12 Lake Street. Please phone us if Thursday is not good for you.

? Which animal will visitors see first? | Birds | Elephants | Monkeys | We'll begin with the birds. Voi xem sau đó, khỉ xem sau bữa trưa.
M: Hello everyone, and welcome to River Zoo. I'm Ben, your guide. The elephants are having a bath at the moment, so we'll begin with the birds and see the elephants after that. In the afternoon, when you have finished lunch, we'll visit the monkeys. Please stay with the group.

? What does the speaker ask people to do? | Turn off their phones | Take off their hats | Leave the room | Please turn off your phones. Đồ uống mới là thứ phải để bên ngoài, người nghe vẫn ở trong phòng.
M: Good evening, and thank you for coming. The show will begin in five minutes. Before we start, please turn off your phones. You can wear your hats and coats if you are cold, but please leave your drinks outside. You can leave the room for a short time at the break. Enjoy the show!

? How many days a week is the swimming pool open? | Six | Five | Seven | Every day except Monday: bảy ngày trừ một còn sáu.
W: Thank you for calling Blue Water Swimming Pool. We are open every day except Monday, from six in the morning to eight in the evening. A ticket is forty thousand dong, and children under five can swim for free. For information about swimming classes, please press two.

? What is new at the restaurant this month? | The breakfast menu | The cook | The garden | For the first time you can have breakfast with us. Khu vườn và đầu bếp đều đã có từ trước.
M: Are you looking for somewhere nice to eat? Come to Lotus Restaurant! You can sit in our beautiful garden and enjoy the food of our cook, Mrs. Nga, who has worked with us for ten years. And this month, for the first time, you can have breakfast with us. Try our new breakfast menu from six thirty every morning.

? What does the teacher want students to do for homework? | Write about their family | Learn new words | Read a story | Write a paragraph about your family. Truyện đọc ở lớp vào lần tới, từ vựng thì đã học hôm nay.
W: OK, class, that's all for today. You learned twenty new words this morning, and you did very well. For your homework, please write a paragraph about your family. Don't write more than one page. Bring it on Monday, and then we'll read a short story together in class.`),
  ...talk(16, 'vl32b', [], `
? How much will the woman pay? | 90,000 dong | 100,000 dong | 45,000 dong | Two for ninety thousand. Một chiếc giá 50.000, hai chiếc đáng lẽ 100.000.
W: How much are these cups?
M: They're fifty thousand each, but you can have two for ninety thousand.
W: OK, I'll take two, please.
M: Here you are.

? What is the man's job? | He is a driver. | He is a teacher. | He is a cook. | Now I drive a taxi. Dạy học là việc cũ, nấu ăn chỉ là sở thích.
W: Are you still teaching at the high school?
M: No, I left last year. Now I drive a taxi.
W: Really? Do you like it?
M: Yes, I meet lots of people. And I have more time for cooking, which I love.

? When is the woman's exam? | On Friday | On Wednesday | On Monday | They've moved it to Friday. Thứ Tư là ngày cũ.
M: Good luck with your exam on Wednesday!
W: Thanks, but it isn't on Wednesday now. They've moved it to Friday.
M: So you have two more days to study.
W: Yes, and on Monday I can finally rest.

? What did the man like about the hotel? | The view | The food | The room | We could see the sea ... I loved that. Đồ ăn không ngon, phòng thì nhỏ.
W: How was your hotel in Nha Trang?
M: Well, the food wasn't very good, and our room was quite small.
W: Oh dear.
M: But we could see the sea from the window. I loved that.

? What does the woman need to do now? | Call her mother | Clean the kitchen | Go to the market | I have to phone my mum now. Bếp đã dọn rồi, đi chợ thì để người đàn ông đi.
M: Shall we go to the market now?
W: Can you go without me? I've just cleaned the kitchen, and I have to phone my mum now. It's her birthday.
M: No problem. What do we need?
W: Some eggs and tomatoes, please.

? How does the man feel about his new flat? | It is too noisy. | It is too expensive. | It is too far from work. | There's a lot of noise. Giá thì rẻ, chỗ làm chỉ cách năm phút.
W: How's your new flat, David? Is it far from your office?
M: No, only five minutes on foot, and it's cheap too.
W: It sounds perfect.
M: Not really. It's next to a big road, and there's so much noise at night that I can't sleep.

? What are they going to buy? | A table | A lamp | Some chairs | Let's get the table. Đèn đã có một cái, ghế thì tháng sau.
M: This lamp is lovely. Shall we buy it?
W: We have a lamp already. What we really need is a table for the kitchen.
M: You're right. That brown one looks nice. And the chairs?
W: Let's get the table today, and we can buy the chairs next month.`),
  ...talk(17, 'vl32c', ['Tìm phòng trọ', 'Thư viện của trường'], `
? T | The room is on the second floor. | It's on the second floor: tầng được nói rõ trong hội thoại.
? F | The rent includes electricity. | Water and Internet are included, but you pay for electricity: tiền điện phải trả riêng.
? F | The man will see the room today. | Today is not possible ... Tomorrow at five: hẹn ngày mai.
W: Hello?
M: Good morning. I'm calling about the room for rent. Is it still available?
W: Yes, it is. Are you a student?
M: Yes, I study at the university. Can you tell me about the room, please?
W: Sure. It's on the second floor. It's not very big, but it has a bed, a desk and its own bathroom. There's also a kitchen that you can share with two other students.
M: That sounds good. How much is the rent?
W: Two million dong a month. Water and Internet are included, but you pay for electricity.
M: I see. Could I come and look at it this afternoon?
W: I'm sorry, today is not possible because I'm working until late. How about tomorrow at five?
M: Tomorrow at five is fine. Thank you very much.
W: You're welcome. See you then.

? F | Students can borrow ten books at the same time. | Up to five books: tối đa năm cuốn. Mười là số máy tính.
? T | Students must not eat in the library. | Food is not allowed: chỉ được mang nước.
? T | It is possible to use the library on Saturday mornings. | On Saturdays we close at noon: buổi sáng thứ Bảy vẫn mở.
W: Good morning, and welcome to the university library. My name is Helen, and I'd like to tell you a few things before you start your course. First, you need your student card to enter. You can borrow up to five books at the same time, and you can keep them for two weeks. If you bring them back late, you'll have to pay a little money for each day. On the ground floor, there are ten computers that you can use for free. The second floor is for quiet study, so please don't talk there. If you want to work with friends, use one of the group rooms on the third floor. You can bring a bottle of water, but food is not allowed anywhere in the library. We're open from seven in the morning until nine in the evening from Monday to Friday. On Saturdays we close at noon, and we don't open on Sundays. If you need any help, just ask me or one of my colleagues.`)]);

  /* ---------- bậc 4, đề nghe 1 ---------- */
  test('l41', 4, 'Đề nghe 1', [...talk(15, 'vl41a', [], `
? How long will the journey take in total? | Two and a half hours | Two hours | One and a half hours | Three hours | Two hours cộng thêm half an hour vì đường đang sửa.
M: Good morning, everyone, this is your driver speaking. The trip to Ha Long normally takes two hours, but part of the road is being repaired, so please allow an extra half an hour today. We'll have a short break after about ninety minutes.

? Why is the woman calling? | To complain about a delivery | To order a sofa | To cancel an order | To change her address | The one your men brought is grey instead of blue: giao sai màu. Cô vẫn muốn mua, không hủy đơn.
W: Hello, this is Karen Hill, order number 418. I ordered a blue sofa from you last month, and it arrived this morning, but the one your men brought is grey. I still want the sofa, of course, but in the colour I paid for. Could somebody ring me back as soon as possible?

? What does the man think of his new manager? | She listens to people. | She is too strict. | She is very funny. | She is often late. | She actually asks for our opinions and uses them. Nghiêm khắc là tin đồn, vui tính là người quản lý cũ.
W: So, what's your new manager like? I heard she was rather strict.
M: That's what everybody told me, but I don't agree. She's not as funny as Mr. Brown was, but she actually asks for our opinions, and she uses them.

? How much will the man save if he buys the annual ticket? | $60 | $240 | $300 | $25 | Vé tháng 25 đô nhân 12 là 300 đô, vé năm 240 đô, vậy tiết kiệm 60 đô.
M: How much is a gym ticket, please?
W: It's twenty-five dollars a month. That's three hundred dollars a year. But if you buy an annual ticket now, it's only two hundred and forty.
M: Great. I'll take the annual one.

? What does the speaker recommend for people who cannot sleep? | Reading a book in bed | Drinking warm milk | Doing exercise late | Listening to music on the phone | A few pages of a real book. Sữa ấm thì ít bằng chứng, tập muộn làm khó ngủ hơn.
W: If you find it difficult to fall asleep, you've probably been told to drink warm milk. In fact, there's little evidence that it works. And although exercise is good for you, doing it late in the evening can keep you awake. What I tell my patients is simple. Put your phone in another room, and read a few pages of a real book in bed.

? What will the students do next? | Work in pairs | Watch a video | Hand in their essays | Read a text | Before we watch it, talk to the person next to you. Video xem sau, bài luận nộp thứ Sáu.
M: Right, I've got a short video about the Vikings for you today. Before we watch it, I'd like you to talk to the person next to you and write down three things you already know about them. You have five minutes. Oh, and remember that your essays are due on Friday.

? Where does this conversation take place? | At a hotel | At an airport | At a restaurant | At a friend's house | Check in, room, key: ở khách sạn. Chuyến bay và bữa tối chỉ được nhắc tới.
W: Good evening. I'd like to check in, please. The name's Walker.
M: Welcome, Ms. Walker. We expected you at six.
W: I know, my flight was delayed. Is it still possible to get dinner?
M: I'm afraid the kitchen has just closed, but we can bring some sandwiches to your room. Here's your key.`),
  ...talk(17, 'vl41b', ['Tour đi bộ phố cổ', 'Trồng rau trong thành phố', 'Phỏng vấn về làm việc tại nhà'], `
? F | The tour finishes at the place where it starts. | Bắt đầu ở Opera House, kết thúc ở chợ, nên là hai nơi khác nhau.
? T | People can try some food without paying extra. | A free taste of three traditional cakes, included in the price.
? F | The tour is cancelled when it rains. | We walk in all kinds of weather: mưa vẫn đi, còn được mượn áo mưa.
W: Good morning, and welcome to our Old Quarter walking tour. My name's Lan, and I'll be with you for the next three hours. We're standing in front of the Opera House, which was completed in 1911. From here we'll walk through some of the oldest streets, where families have made silver, paper and silk for hundreds of years. Halfway through the tour, we'll stop at a small family bakery. There you'll get a free taste of three traditional cakes. It's already included in the price, so please keep your money in your pocket. We'll finish at the night market, and many of our guests like to stay there and do some shopping. If you need to come back here, it's about fifteen minutes on foot, or you can take a taxi. I can see some dark clouds, but don't worry. We walk in all kinds of weather, and I've got raincoats for everybody. Now, please stay close to me when we cross the road.

? T | The number of people growing vegetables on roofs has increased. | Five years ago it was unusual, today there are more than two thousand.
? F | Growing vegetables on a roof requires a lot of money. | All you need is some old boxes, soil and seeds ... less than a meal in a restaurant.
? T | The speaker says the gardens bring people closer together. | Neighbours who had never spoken now share vegetables and advice.
M: When we think of farms, we usually imagine wide fields in the countryside. But in our city, some of the most interesting farms are on top of buildings. Five years ago, it was quite unusual to see vegetables on a roof. Today there are more than two thousand roof gardens, and the number is still going up. People often tell me that they would like to start one, but they're afraid it will be expensive. The truth is that all you need is some old boxes, some soil and a few seeds. You'll probably spend less than you would on a meal in a restaurant. The vegetables are fresh, and the plants keep the building cooler in summer. However, for me, the biggest surprise is what happens between people. In my own building, neighbours who had never spoken to each other now share vegetables and give each other advice. So, if you have a roof, or even a small balcony, why not give it a try?

? F | Maria works at home every day of the week. | Three days at home, two in the office.
? T | Maria thinks she gets more work done at home. | I finish more in a morning at home than in a whole day at the office.
? F | Maria's biggest problem at home is noise. | It isn't the noise, it's knowing when to stop: khó nhất là biết lúc nào nên dừng việc.
M: Today I'm talking to Maria, who designs websites for a large company. Maria, you work from home, don't you?
W: Most of the time, yes. I'm at home three days a week, and I go to the office on Mondays and Thursdays for meetings.
M: Some people say that nobody really works when they're at home. What would you say to them?
W: I'd say the opposite is true for me. At the office, somebody stops at my desk every ten minutes. Honestly, I finish more in a morning at home than in a whole day at the office.
M: So is there anything you find difficult?
W: Oh, yes. People expect me to say the noise, because I've got two small children. But they're at school, so it isn't the noise. The hardest thing is knowing when to stop. My computer is always there, and in the first year I often answered emails at eleven at night.
M: And how did you solve that?
W: I made a rule. At six o'clock I turn off the computer, close the door, and go for a walk. That walk tells my brain that the working day is over.
M: That's a great idea. Thank you, Maria.`),
  ...talk(18, 'vl41c', ['Chọn khóa học mùa hè', 'Đi chợ đồ cũ', 'Bài nói về trí nhớ'], `
? Why does the woman decide not to take the cooking course? | The time does not suit her. | It costs too much. | She already cooks well. | It is already full. | It's on Wednesday evenings, and that's when I look after my nephew: trùng giờ.
? What does the man say about the photography course? | People learn by taking pictures outside. | You must buy an expensive camera. | It lasts for the whole summer. | The teacher spoke for most of the time. | They go out every week and take pictures. Chỉ cần điện thoại, và khóa học kéo dài bốn tuần.
? What will the woman probably do next? | Fill in a form online | Phone the college | Visit the man's teacher | Send a letter | It's all online ... I'll do it as soon as I get home. Người đàn ông nói gọi điện thì không ai nghe máy.
W: I'd like to learn something new this summer. The college has sent me a list of courses.
M: Good for you! What about cooking? You've always said you wanted to be a better cook.
W: That was my first choice, and it's really cheap. The trouble is that it's on Wednesday evenings, and that's when I look after my nephew.
M: That's a pity. Well, I did the photography course last year, and I loved it.
W: Really? But I haven't got a good camera, and I can't afford one.
M: You don't need one. Most of us used our phones. And you don't sit in a classroom and listen to the teacher. They go out every week and take pictures in the park, at the market, wherever.
W: That sounds like fun. How long is it?
M: Only four weeks, so you'll still have time for a holiday.
W: OK, you've persuaded me. Should I ring the college?
M: Don't bother, nobody ever answers. It's all online. There's a form on their website.
W: Right. I'll do it as soon as I get home.

? What do we learn about the first market that the man organised? | Few people came because of the weather. | It took place in a school. | It made a lot of money. | It was closed by the town. | It poured with rain and we had about thirty visitors.
? According to the man, why do most people come to the market now? | To meet other people | To find cheap clothes | To earn some money | To drink good coffee | What they really come for is the company, tức là để gặp gỡ. Đồ rẻ là điều mọi người tưởng.
? What does the man plan to do next year? | Teach people to repair things | Move to a bigger place | Open the market every day | Stop organising the market | We're going to offer repair lessons. Có người đề nghị chuyển chỗ lớn hơn nhưng ông từ chối.
W: With me today is Oliver Grant, who started the Sunday second-hand market in our town. Oliver, how did it all begin?
M: Well, six years ago I was moving house, and I had boxes full of things I didn't need. I thought other people must have the same problem, so I asked the town for permission to use the car park behind the station.
W: And was the first market a success?
M: Not at all! It poured with rain, and we had about thirty visitors. I nearly gave up. But the next month the sun came out, and three hundred people came.
W: And now it's more than a thousand. Is it because everything is so cheap?
M: That's what everybody thinks. Of course, people are pleased when they find a nice jacket for two dollars. But when I ask them, they say that what they really come for is the company. They have a coffee, they see old friends, and they make new ones.
W: Do you have any plans for the future?
M: Somebody offered us a much bigger place outside the town, but I said no, because people couldn't walk there. What we are going to do next year is offer repair lessons, so that people can fix an old lamp or a bicycle instead of throwing it away.

? What did the speaker find difficult when she was a student? | Remembering what she had read | Finding enough time to study | Understanding her teachers | Choosing what to study | I read the same page five times, and the next day it was gone.
? What does the speaker say is the best way to remember information? | Testing yourself without looking at your notes | Reading your notes many times | Using coloured pens | Studying for ten hours a day | Close the book and try to say what you remember. Đọc lại nhiều lần và tô màu chỉ tạo cảm giác là đã thuộc.
? Why does the speaker mention a path in a forest? | To explain how using a memory makes it stronger | To describe a place where she studies | To recommend walking before an exam | To show how easy it is to get lost | Càng đi nhiều, con đường càng rõ. Trí nhớ cũng vậy, càng gợi lại càng chắc.
W: When I was at university, I believed that I had a terrible memory. I had plenty of time, and my teachers explained everything clearly. But I would read the same page five times, and the next day it was gone. It was only years later, when I started to study the brain, that I understood my mistake. Like most students, I read my notes again and again, and I marked the important lines in yellow and pink. That feels like learning, because the words look familiar. But looking familiar is not the same as being remembered. So what should you do? Close the book. Take an empty piece of paper, and try to write down or say everything you can remember. It will feel hard, and you will make mistakes, but that is exactly why it works. Think of a path in a forest. If nobody walks on it, the grass grows back, and soon you can't see it any more. But each time you walk along it, the path becomes clearer. A memory is just the same. Every time you bring it back, you make it easier to find the next time. So don't spend ten hours reading. Spend five hours reading and five hours asking yourself questions.`)]);

  /* ---------- bài học bậc 4 ---------- */
  const L = (id, name, points, course) => { T.tactics.push({ id, part: 0, name, points, vnu: true, lv: 4 }); T.course[id] = course; };
  L('n7', 'VNU Bậc 4: khác bậc 3 ở đâu', [
    'Đọc <b>30 câu trong 45 phút</b>, không còn phần biển báo, có 4 lựa chọn.',
    'Nghe 25 câu và chỉ nghe <b>một lần</b>.',
    'Viết 2 bài trong 50 phút, bài sau là bài luận từ <b>180 từ</b>.'
  ], `
> Biết cấu trúc bốn bài thi bậc 4 và chia giờ hợp lý.
# Bài đọc: 30 câu, 45 phút
| Phần | Nội dung | Số câu | Nên dùng |
| 1 | điền từ, 4 lựa chọn | 10 | 9 phút |
| 2 | đúng hay sai | 7 | 8 phút |
| 3 | đọc hiểu | 5 | 10 phút |
| 4 | đọc hiểu bài dài hơn | 8 | 15 phút |
Còn khoảng 3 phút để tô phiếu và xem lại.
# Bài nghe: 25 câu, khoảng 30 phút
| Phần | Nội dung | Số câu |
| 1 | đoạn ngắn, 4 lựa chọn | 7 |
| 2 | ba đoạn dài, đúng hay sai | 9 |
| 3 | ba đoạn dài, 4 lựa chọn | 9 |
Mỗi đoạn chỉ nghe *một lần*, nên phải đọc câu hỏi trước và chọn ngay. Cuối giờ có 6 phút chép sang phiếu.
# Ba dạng câu hỏi khó thêm
- Hỏi *vì sao tác giả nhắc đến* một ví dụ. Đọc câu ngay trước ví dụ, đó là ý được minh họa.
- Hỏi *this, it, they* chỉ gì. Thay thử từng đáp án vào câu.
- Hỏi *ý chính*. Loại đáp án chỉ đúng với một đoạn.
+ Bài đọc bậc 4 trừ điểm vì thiếu giờ nhiều hơn vì khó. Câu nào quá một phút rưỡi thì chọn tạm rồi đi tiếp.
%%
# Khi chỉ nghe một lần
- Gạch chân từ khóa của cả ba câu trước khi audio chạy. Câu hỏi đi theo *thứ tự* của bài.
- Nghe thấy một đáp án được nhắc đến chưa chắc là đúng. Chờ tới but, actually, in fact.
- Lỡ một câu thì bỏ qua ngay để không mất câu sau.
# Từ khác nhau, nghĩa giống nhau
| Trong bài | Trong đáp án |
| punctual | always on time |
| can't afford it | it is too expensive for her |
| we nearly gave up | they almost stopped |
? Bậc 4 được nghe mấy lần? :: Một lần. Bậc 3 mới được nghe hai lần.
? Bài đọc bậc 4 có biển báo không? :: Không. Bài bắt đầu bằng phần điền từ 10 câu.
? Câu hỏi "Why does the author mention X" thì đọc ở đâu? :: Câu ngay trước X, vì X là ví dụ cho ý đó.`);
  L('n8', 'VNU Bậc 4: viết biểu đồ, thư và bài luận', [
    'Bài 1 chọn một trong hai: <b>biểu đồ</b> hoặc <b>thư</b>, từ 100 từ, khoảng 20 phút.',
    'Bài 2 là <b>bài luận</b> nêu ý kiến, từ 180 từ, khoảng 30 phút.',
    'Biểu đồ phải có câu <b>nhận xét chung</b> và có so sánh.'
  ], `
> Có khung cho ba dạng bài và biết chọn đề ở bài 1.
# Bài 1, dạng biểu đồ
| Phần | Câu mẫu |
| Mở | The bar chart shows the number of ... in ... |
| Nhận xét chung | Overall, ... had the highest number of ... |
| So sánh | ... had 25 women, five times as many as men. |
| Đối lập | In contrast, there were only ... |
- Đừng liệt kê từng con số. Nhóm các mục giống nhau rồi so sánh.
- Năm trong biểu đồ là 2016 thì dùng *quá khứ đơn*.
# Bài 1, dạng thư khiếu nại
- Dear Sir or Madam, rồi nêu lý do viết: I am writing to complain about ...
- Mỗi gợi ý trong đề là một đoạn: vấn đề, ảnh hưởng, giải pháp.
- Kết: I look forward to hearing from you. Rồi tới Yours faithfully,
Đề dặn không ghi tên mình, nên dừng ở Yours faithfully.
# Bài 2, bài luận bốn đoạn
| Đoạn | Việc cần làm | Số câu |
| 1 | viết lại đề bằng lời khác, nêu ý kiến | 2 |
| 2 | lý do thứ nhất, giải thích, ví dụ | 4 đến 5 |
| 3 | lý do thứ hai hoặc ý kiến ngược lại rồi phản bác | 4 đến 5 |
| 4 | tóm lại và nhắc lại ý kiến | 2 |
+ Bí ý ở biểu đồ thì chọn thư, vì ba gợi ý đã cho sẵn dàn bài.
%%
# Nói về số liệu
= The Sales Department had *three times as many* men *as* women. :: Phòng Kinh doanh có số nam gấp ba lần số nữ.
= Finance was the *smallest* department, *with only* eight members of staff. :: Tài chính là phòng nhỏ nhất, chỉ có tám người.
# Nêu ý kiến có hai mặt
= *Although* strict rules can look professional, *I believe that* comfort is more important. :: Tuy quy định chặt trông chuyên nghiệp, tôi tin sự thoải mái quan trọng hơn.
# Lỗi hay mắc
x The number of male is more than female. :: There were more men than women. :: Male, female ở đây là tính từ. Viết men, women cho gọn.
x I am agree with this opinion. :: I agree with this opinion. :: Agree là động từ, không đi với am.
x In my opinion, I think that uniforms are useful. :: In my opinion, uniforms are useful. :: In my opinion và I think cùng nghĩa, chỉ dùng một.
? Câu Overall dùng để làm gì? :: Nêu nhận xét chung nổi bật nhất của biểu đồ, chưa cần số liệu chi tiết.
? Sửa: "I am writing for complain about the noise." :: I am writing to complain about the noise.`);
  L('n9', 'VNU Bậc 4: nói ba phần', [
    'Bài nói khoảng <b>10 phút</b>, gồm ba phần.',
    'Phần 3 chọn 1 trong 2 chủ đề, nêu <b>đồng ý hay không</b> và vì sao.',
    'Hai câu hỏi thêm ở phần 3 thường nêu <b>mặt ngược lại</b> của vấn đề.'
  ], `
> Biết từng phần cần nói gì và có khung cho phần thảo luận.
# Ba phần
| Phần | Việc cần làm | Thời gian |
| 1 | trả lời câu hỏi về bản thân và đời sống | khoảng 2 phút |
| 2 | nói theo thẻ gợi ý | khoảng 3 phút |
| 3 | thảo luận một chủ đề và trả lời câu hỏi thêm | khoảng 5 phút |
# Khung cho phần 3
- Ý kiến: Personally, I agree that ... / I only partly agree that ...
- Lý do 1: The main reason is that ... For example, ...
- Lý do 2: Another point is that ...
- Nhượng bộ: Of course, some people say that ... However, ...
- Kết: That's why I believe ...
# Khi giám khảo đưa ý kiến ngược
= That's a good point. I agree that technology connects people, *but* a video call can't replace a real meeting. :: Ý đó hay. Tôi đồng ý công nghệ kết nối mọi người, nhưng gọi video không thay được gặp mặt.
= It depends on the person. *If* a student has a clear plan, a year off can be useful. :: Còn tùy người. Nếu có kế hoạch rõ, một năm nghỉ có thể có ích.
+ Đừng đổi ý kiến giữa chừng. Công nhận ý ngược lại một câu rồi quay về lý do của mình.
%%
# Kéo dài câu trả lời phần 1
Trả lời + lý do + ví dụ hoặc so sánh, khoảng 3 đến 4 câu.
= I'm not very good at taking photos. My hands move too much, so my pictures are often unclear. My sister usually takes photos when we travel. :: Tôi chụp ảnh không giỏi. Tay tôi hay rung nên ảnh thường mờ. Khi đi chơi, chị tôi thường là người chụp.
# Câu giờ tự nhiên
= That's an interesting question. I've never thought about it before. :: Câu hỏi hay quá. Tôi chưa từng nghĩ về điều đó.
? Phần 3 có cần đồng ý với chủ đề không? :: Không. Đồng ý, phản đối hay đồng ý một phần đều được, miễn là có lý do và ví dụ.
? Nói lại cho lịch sự: "You are wrong." :: I see your point, but I don't completely agree.`);

  /* ---------- phần nói. qs: câu hỏi, cue và pts: thẻ gợi ý, more: câu hỏi thêm, a: bài mẫu, s: số phút nói ---------- */
  V.speak.push(
    { id: 's3a', lv: 3, name: 'Phần 2: Một chuyến đi', s: 2, cue: 'Describe a trip that you enjoyed.', pts: ['where you went', 'who you went with', 'why you enjoyed it'],
      more: ['Do you often travel? Why or why not?', 'Is it better to travel alone or with friends?'],
      a: "I'd like to talk about a trip to Ninh Binh that I took last summer. I went there with three friends from my class. We travelled by train, and it took about two hours. On the first day, we took a small boat on the river and saw beautiful mountains and caves. In the evening, we tried goat meat, which is a famous dish there. I enjoyed the trip because the place was peaceful and the air was clean. It was also the first time I had travelled without my parents, so I felt very proud. I hope we can go back there one day." },
    { id: 's3b', lv: 3, name: 'Phần 2: Người đã giúp bạn', s: 2, cue: 'Describe a person who helped you.', pts: ['who the person is', 'how he or she helped you', 'how you felt'],
      more: ['Do you like helping other people?', 'How can students help their local community?'],
      a: "I'd like to talk about my neighbour, Mrs. Hoa. She is about sixty years old, and she used to be a teacher. When I was in grade nine, I was very bad at English, and I was afraid of the exam. Mrs. Hoa invited me to her house every Tuesday evening. She explained the grammar slowly and gave me short stories to read. After three months, my English was much better, and I passed the exam. I felt very happy and grateful, because she didn't take any money. Now I still visit her and bring her some fruit." },
    { id: 's4a', lv: 4, name: 'Phần 2: Một quyết định quan trọng', s: 3, cue: 'Describe an important decision you made.', pts: ['what the decision was', 'why it was difficult', 'how you felt about it later'],
      more: ['Do you usually ask others for advice before you decide something?', 'Should parents make decisions for their children?'],
      a: "I'd like to talk about my decision to study in Hanoi instead of my hometown. I made it three years ago, when I finished high school. It was difficult for two reasons. First, my parents wanted me to stay at home, because the local college was cheaper and they could take care of me. Second, I had never lived alone before, so I was quite nervous. However, the course I wanted was only available in Hanoi. I talked to my teacher, and she advised me to think about where I wanted to be in ten years. In the end, I chose Hanoi. The first few months were hard, and I often felt lonely. But looking back, I'm glad I made that decision. I've become more independent, I've made some great friends, and I've even learned to cook. If I had stayed at home, I wouldn't have had these experiences." },
    { id: 's4b', lv: 4, name: 'Phần 3: Học trực tuyến', s: 3, cue: 'Online learning will replace traditional classrooms in the future. Do you agree or disagree? Why (not)?', pts: ['your opinion', 'two reasons with examples', 'the other side of the question'],
      more: ['Online courses are cheaper and more convenient. What do you think about this opinion?', 'Students learn better when they are with their classmates. What do you think about this opinion?'],
      a: "Personally, I don't think that online learning will completely replace traditional classrooms. The main reason is that students need contact with other people. At school, they learn how to work in a team, solve arguments and make friends, and these things are hard to learn through a screen. Another point is that many students can't concentrate at home. When I studied online, for example, I often looked at my phone during the lesson, and nobody noticed. Of course, some people say that online courses are cheaper and more convenient, and I agree with that. They are a great choice for people who work or who live far from a school. However, I think the best solution is to combine both. Students can watch the lecture at home and then discuss it in class. That's why I believe classrooms will change, but they won't disappear." }
  );

  /* ---------- PET for Schools 1 (Cambridge): chỉ có số trang và đáp án để chấm. Đề và audio mở từ tệp trên máy người học, app không kèm sách. ---------- */
  const P = (k, name, page, opts, n0, key) => ({ k, name, page, opts, n0, key: key.split(' ') });
  const R = [['Biển báo, tin nhắn', 'ABC', 1], ['Ghép người với bài phù hợp', 'ABCDEFGH', 6], ['Đúng (A) hay sai (B)', 'AB', 11], ['Đọc hiểu', 'ABCD', 21], ['Điền từ', 'ABCD', 26]];
  const H = [['Chọn hình', 'ABC', 1], ['Nghe phỏng vấn', 'ABC', 8], ['Nghe điền từ', '', 14], ['Đúng (A) hay sai (B)', 'AB', 20]];
  const pet = (pr, r, pl, l) => R.map(([n, o, q], i) => P('R' + (i + 1), n, pr[i], o, q, r[i])).concat(H.map(([n, o, q], i) => P('L' + (i + 1), n, pl[i], o, q, l[i])));
  V.pet = [
    pet([13, 15, 17, 19, 21], ['C B B B A', 'E C B D H', 'A B B B A A A B B A', 'C D A B C', 'B D C A D B C B A C'], [25, 28, 30, 31], ['C B A B C A C', 'B C B A A C', 'nature wildlife forest 12/twelve fire birdhouse/bird_house', 'A B B A B B']),
    pet([33, 35, 37, 39, 41], ['C B B A A', 'D H C G E', 'B A B B B A A A A B', 'D C A B C', 'D C A B C C D B B A'], [45, 48, 50, 51], ['B C A C B B C', 'A C B C A B', 'march england father money trainer apples', 'A B A A B A']),
    pet([53, 55, 57, 59, 61], ['A C C B A', 'F D A H B', 'A B A B A A A B B A', 'C A B C D', 'B D C B A D D A C B'], [65, 68, 70, 71], ['A C C B C A B', 'B C A B C A', 'rope 20/twenty tall band rabbit ice_cream/ice-cream/icecream', 'B B B A B A']),
    pet([73, 75, 77, 79, 81], ['B C C C A', 'E B F H A', 'B A B A B B B A B A', 'B A C B D', 'B C C A B A C A D B'], [93, 96, 98, 99], ['B A A B C C A', 'A C A B A C', 'tiger change trains 2000/2,000/two_thousand library website', 'A A B B A B'])
  ];
})(window.TOEIC);

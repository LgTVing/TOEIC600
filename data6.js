/* Bổ sung các dạng câu của đề thật: câu kết hợp bảng (Part 3, 4), câu ngụ ý, tìm từ đồng nghĩa, chọn vị trí chèn câu (Part 7).
   Câu thay thế có mã riêng (id) để không lẫn với kết quả đã làm của câu cũ. */
(T => {
  const get = (p, id) => T[p].find(x => x.id === id);
  const Q = (id, q, o, e, more) => ({ id, q, o, a: 0, e, ...more });

  /* Câu kết hợp bảng: g = tên bảng, h = tiêu đề cột, r = các hàng. at = câu bị thay. */
  const graph = (id, at, title, h, r, q, o, e) => {
    const it = get(id.slice(0, 2), id);
    it.g = { title, h, r };
    it.qs[at] = Q(id + '-g', 'Look at the graphic. ' + q, o, e, { gfx: true });
  };
  graph('p3-2', 1, 'Bella Cucina: Private Rooms', ['Room', 'Guests', 'Extra fee'],
    [['Rose Room', '2-4', '$15'], ['Olive Room', '5-8', '$25'], ['Garden Room', '9-15', '$40'], ['Terrace Room', '16-30', '$70']],
    'Which room will the woman most likely use?', ['Olive Room', 'Rose Room', 'Garden Room', 'Terrace Room'],
    'Cô ấy đặt chỗ cho 6 người (a table for six) và chọn phòng riêng. Trong bảng, phòng cho 5 đến 8 khách là Olive Room.');
  graph('p3-5', 0, 'Moving Schedule', ['Team', 'New floor'],
    [['Accounting', '2nd floor'], ['Legal', '3rd floor'], ['Design', '5th floor'], ['Sales', '6th floor']],
    'Which team do the speakers most likely work on?', ['Design', 'Accounting', 'Legal', 'Sales'],
    'Our team is moving to the fifth floor. Trong bảng, đội chuyển lên tầng 5 là Design.');
  graph('p3-11', 1, 'Lotus Hotel: Ballrooms', ['Ballroom', 'Maximum guests'],
    [['Jasmine', '80'], ['Orchid', '120'], ['Pearl', '200'], ['Grand', '350']],
    'Which ballroom will the speakers most likely book?', ['Pearl', 'Jasmine', 'Orchid', 'Grand'],
    'A ballroom that holds two hundred people. Trong bảng, phòng chứa 200 khách là Pearl.');
  graph('p3-19', 1, 'Room Rates (per night)', ['Room type', 'Price'],
    [['Single', '$80'], ['Double', '$110'], ['Family', '$150'], ['Suite', '$210']],
    'How much will the man pay per night?', ['$80', '$110', '$150', '$210'],
    'Lễ tân thấy đặt phòng của anh ấy là a single room. Trong bảng, phòng Single giá $80 một đêm.');
  graph('p3-22', 2, 'Software Workshops', ['Room', 'Topic'],
    [['Room 1', 'Web design'], ['Room 2', 'Online safety'], ['Room 3', 'Data tables'], ['Room 4', 'Video editing']],
    'What topic will the men learn about?', ['Video editing', 'Web design', 'Online safety', 'Data tables'],
    'The workshop is in room four. Trong bảng, phòng 4 học Video editing.');
  graph('p3-26', 0, 'Harbor Tours: Island Cruises', ['Departure', 'Boat'],
    [['10:00 A.M.', 'Sea Star'], ['12:00 noon', 'Blue Whale'], ['2:00 P.M.', 'Morning Light'], ['4:00 P.M.', 'Ocean Queen']],
    'Which boat will the man most likely take?', ['Ocean Queen', 'Morning Light', 'Blue Whale', 'Sea Star'],
    'Chuyến 2 giờ đã hết chỗ, anh ấy đồng ý chuyến 4 giờ (Four is fine). Trong bảng, tàu 4 giờ là Ocean Queen.');
  graph('p4-7', 0, 'City Road Repairs', ['Location', 'Expected to finish'],
    [['Airport Road', 'May 6'], ['Harbor Bridge', 'May 12'], ['Mill Street', 'May 20'], ['Park Avenue', 'May 31']],
    'When will the road repairs mentioned by the speaker most likely finish?', ['On May 12', 'On May 6', 'On May 20', 'On May 31'],
    'Người nói nhắc tới việc sửa đường ở Harbor Bridge. Trong bảng, Harbor Bridge xong ngày 12/5.');
  graph('p4-9', 1, 'Green Bowl: Delivery Fees', ['Area', 'Fee'],
    [['Phu Nhuan', '$1'], ['Binh Thanh', '$2'], ['Thu Duc', '$3'], ['Nha Be', '$4']],
    'What is the delivery fee for the new delivery area?', ['$3', '$1', '$2', '$4'],
    'We now deliver to the Thu Duc area, too: khu vực mới là Thu Duc. Trong bảng, phí giao tới đó là $3.');
  graph('p4-12', 1, 'Corner Street Bookshop: Customer Orders', ['Title', 'Price'],
    [['Cooking for Two', '$18'], ['The Quiet River', '$22'], ['A History of Bridges', '$28'], ['Modern Gardens', '$35']],
    'How much does the listener\'s book cost?', ['$28', '$18', '$22', '$35'],
    'The book you ordered, A History of Bridges. Trong bảng, cuốn này giá $28.');
  graph('p4-19', 1, 'Orders per Weekend in June', ['Weekend', 'Orders'],
    [['June 6-7', '410'], ['June 13-14', '385'], ['June 20-21', '360'], ['June 27-28', '190']],
    'When will the move take place?', ['On June 27-28', 'On June 6-7', 'On June 13-14', 'On June 20-21'],
    'Over the last weekend in June, when we have the fewest orders: cuối tuần cuối tháng, ít đơn nhất, là 27-28/6.');

  /* Câu ngụ ý cho Đề 2 */
  get('p4', 'p4-13').qs[2] = Q('p4-13-m', 'What does the speaker imply when she says, "The company is paying today"?',
    ['Lunch will be free for the listeners.', 'The listeners will receive their salary.', 'The cafeteria has raised its prices.', 'The listeners should keep their receipts.'],
    'Câu này nói ngay sau việc ăn trưa cùng nhau ở căng tin: công ty trả tiền bữa trưa, người nghe không phải trả.');
  get('p4', 'p4-15').qs[2] = Q('p4-15-m', 'Why does the speaker say, "It\'s very simple"?',
    ['To reassure the listeners about a new system', 'To complain about a Web site', 'To explain why a meeting will be short', 'To describe a restaurant menu'],
    'It chỉ hệ thống đặt bàn mới mà Diego sắp hướng dẫn. Người nói trấn an rằng hệ thống này dễ dùng.');

  /* Part 7: đề thật có 10 đoạn đơn, mỗi đoạn 2 đến 4 câu, tổng 29 câu */
  const p7 = id => get('p7', id);
  const drop = (id, i) => p7(id).qs.splice(i, 1);
  /* marks: 4 vị trí, mỗi vị trí nằm ngay sau đoạn chữ này */
  const insert = (id, marks, sentence, ans, e) => {
    const it = p7(id);
    marks.forEach((m, i) => {
      if (it.passages[0].split(m).length !== 2) throw Error(id + ' vị trí ' + (i + 1));
      it.passages[0] = it.passages[0].replace(m, () => m + ' [' + (i + 1) + ']');
    });
    it.qs.push({ id: id + '-s', q: 'In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong?\n"' + sentence + '"', o: ['[1]', '[2]', '[3]', '[4]'], a: ans - 1, e, keep: true, ins: true });
  };
  insert('p7-7', ['opens the gate automatically.', 'accepted after March 9.', 'show your employee ID.', 'receive a one-day pass.'],
    'Without it, the staff there cannot give you a card.', 3,
    'It thay cho employee ID, there là quầy lễ tân, nên câu này đứng ngay sau You will need to show your employee ID.');
  insert('p7-10', ['Le Loi Street last Saturday.', 'near the train station.', 'the Central Highlands.', 'in supermarkets next year.'],
    'Every morning, commuters stood in a long line beside it.', 2,
    'It là xe đẩy nhỏ (a small cart) gần ga tàu, và commuters là khách đi tàu. Câu sau đó, khách xin có chỗ ngồi, cũng nối tiếp ý này.');
  insert('p7-21', ['sixty employees will attend.', 'time for questions afterward.', 'walk from our office.', 'print copies for everyone?'],
    'There is also a restaurant on the ground floor if you arrive late.', 3,
    'Câu này tả thêm về khách sạn (nhà hàng ở tầng trệt), nên đứng ngay sau phần nói về Regent Hotel.');
  insert('p7-22', ['there are no plastic bags.', 'a film about the ocean.', 'cotton one for two dollars.', 'cleans local beaches.'],
    'She had watched it at school the week before.', 2,
    'She là con gái của ông Tully, it là bộ phim về đại dương, nên câu này đứng ngay sau câu nhắc tới cả hai.');

  const w7 = p7('p7-7').qs.find(q => /closest in meaning/.test(q.q));
  w7.q = w7.q.replace(/ in paragraph 1, line 3,/, ' in paragraph 1');
  p7('p7-8').qs.push(Q('p7-8-w', 'The word "limited" in paragraph 2 is closest in meaning to', ['restricted', 'finished', 'reduced', 'simple'],
    'Limited to twelve students: giới hạn ở 12 học viên, gần nghĩa nhất với restricted.'));
  p7('p7-25').qs.push(Q('p7-25-w', 'The word "just" in paragraph 1 is closest in meaning to', ['only', 'fairly', 'recently', 'exactly'],
    'At just 1.1 kilograms: chỉ nặng 1,1 kg, nhấn mạnh là nhẹ, nên just gần nghĩa với only.'));
  p7('p7-23').qs[0] = Q('p7-23-w', 'The word "run" in paragraph 2 is closest in meaning to', ['continue', 'hurry', 'manage', 'compete'],
    'All classes run for eight weeks: lớp học kéo dài 8 tuần, nên run gần nghĩa với continue.');
  drop('p7-1', 2); drop('p7-3', 2); drop('p7-9', 0);
  drop('p7-17', 2); drop('p7-18', 0); drop('p7-20', 0);

  /* Đoạn chat thứ hai cho Đề 2 */
  T.p7.push({ id: 'p7-32', d: 2, title: 'Tin nhắn trao đổi', passages: ["Kenji Arai [2:14 P.M.]: Hi, both. Our guests from Norvik are arriving at the airport at 4:30 today. Is the company van ready?\nPaula Reyes [2:16 P.M.]: I'm afraid it's still at the garage. The mechanic said it needs new tires.\nKenji Arai [2:17 P.M.]: Oh, no. There are six of them, and they'll have a lot of luggage.\nTom Becker [2:19 P.M.]: I could rent a van. There's a rental office on Cole Street.\nPaula Reyes [2:20 P.M.]: That office closes at 3:00 on Fridays.\nTom Becker [2:21 P.M.]: I'm on my way. I'll call you when I have the keys.\nKenji Arai [2:22 P.M.]: Thanks, Tom. Paula, could you print a sign with the guests' company name? Tom can hold it up at the airport.\nPaula Reyes [2:23 P.M.]: Sure. I'll do that now and leave it at the front desk."], qs: [
    { q: 'What problem do the writers discuss?', o: ['A vehicle is not available.', 'A flight has been delayed.', 'Some luggage has been lost.', 'A hotel is fully booked.'], a: 0, e: "It's still at the garage: xe van của công ty đang sửa, chưa dùng được." },
    { q: 'At 2:20 P.M., what does Ms. Reyes most likely mean when she writes, "That office closes at 3:00 on Fridays"?', o: ['Mr. Becker should hurry.', 'Mr. Becker should go on another day.', 'The guests should arrive earlier.', 'The company van will be ready soon.'], a: 0, e: 'Lúc đó đã 2:20 mà văn phòng đóng cửa lúc 3:00, nên anh Becker phải đi ngay. Anh ấy đáp I\'m on my way.' },
    { q: 'What will Ms. Reyes most likely do next?', o: ['Print a sign', 'Call a mechanic', 'Drive to the airport', 'Meet the guests in the lobby'], a: 0, e: "Could you print a sign ...? Sure. I'll do that now." }
  ] });

  /* Hai đề cố định theo đúng cấu trúc đề thật. Bài có bảng nằm cuối Part 3 và Part 4, đoạn đơn xếp từ ít câu đến nhiều câu. */
  const range = (p, a, b) => Array.from({ length: b - a + 1 }, (_, i) => 'p' + p + '-' + (a + i));
  const talks = (p, a, b) => { const l = range(p, a, b); return l.filter(id => !get('p' + p, id).g).concat(l.filter(id => get('p' + p, id).g)); };
  const singles = l => l.slice().sort((x, y) => p7(x).qs.length - p7(y).qs.length);
  T.exams = {
    1: [].concat(range(1, 9, 14), range(2, 1, 25), talks(3, 1, 13), talks(4, 1, 10), range(5, 1, 30), range(6, 1, 4), singles(range(7, 1, 4).concat(range(7, 6, 11))), range(7, 12, 16)),
    2: [].concat(range(1, 15, 20), range(2, 26, 50), talks(3, 14, 26), talks(4, 11, 20), range(5, 46, 75), range(6, 5, 8), singles(range(7, 17, 23).concat('p7-25', 'p7-26', 'p7-32')), range(7, 27, 31))
  };
})(window.TOEIC);

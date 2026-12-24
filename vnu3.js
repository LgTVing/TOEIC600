/* Kiến thức bổ sung cho phần VNU: từ vựng và bài học. Từ được chọn vì có trong đề minh họa và sách luyện mà app chưa có;
 * nghĩa, câu ví dụ, cách giải thích đều tự soạn. Mỗi dòng: từ|loại|nghĩa|ví dụ. Nạp sau vnu2.js. */
(function (T) {
  const V = T.vnu, add = (name, lv, s) => V.topics.push([name, s, lv]);
  add('Con người và cảm xúc', 3, `
relative|n|họ hàng, người thân|We visit our relatives at Tet.
neighbour|n|hàng xóm|Our neighbour looks after the cat when we are away.
neighbourhood|n|khu dân cư, khu phố|There are two parks in my neighbourhood.
confident|adj|tự tin|She feels confident when she speaks English.
nervous|adj|lo lắng, hồi hộp|I was nervous before the speaking test.
proud|adj|tự hào|My parents were proud of my results.
lonely|adj|cô đơn|He felt lonely when he moved to the city.
frightened|adj|sợ hãi|The child was frightened of the big dog.
disappointed|adj|thất vọng|We were disappointed because the show was cancelled.
embarrassed|adj|ngượng, xấu hổ|I was embarrassed when I forgot her name.
surprised|adj|ngạc nhiên|They were surprised to see snow in April.
bored|adj|thấy chán|The students got bored during the long talk.
exciting|adj|thú vị, gây hào hứng|It was the most exciting game of the year.
honesty|n|sự trung thực|Honesty is important between friends.
trust|v|tin tưởng|You can trust her with your secret.
marriage|n|hôn nhân|Their marriage has lasted for fifty years.
wedding|n|đám cưới|More than a hundred guests came to the wedding.
couple|n|cặp đôi, vợ chồng|The young couple bought a small flat.
gift|n|món quà|She made the gift herself.
elderly|adj|cao tuổi|The bus has special seats for elderly people.
society|n|xã hội|Teachers play an important role in society.
lend|v|cho mượn|Can you lend me your dictionary?
miss|v|lỡ, bỏ lỡ; nhớ|If you miss this bus, the next one is at nine.
catch|v|bắt kịp, bắt được|We ran to catch the last train.
share|v|chia sẻ, dùng chung|I share a room with my brother.`);
  add('Thiên nhiên, du lịch và đời sống', 3, `
nature|n|thiên nhiên|He takes photos of nature.
wild|adj|hoang dã|You should not feed wild animals.
species|n|loài|This species lives only on one island.
forest|n|rừng|They walked through the forest for three hours.
coast|n|bờ biển, vùng ven biển|The road follows the coast.
island|n|hòn đảo|You can reach the island by boat.
farm|n|nông trại|My uncle grows rice on his farm.
climate|n|khí hậu|The climate here is warm and wet.
temperature|n|nhiệt độ|The temperature will fall to ten degrees tonight.
storm|n|cơn bão|The storm damaged many houses.
flood|n|lũ lụt|The flood closed the road for two days.
rubbish|n|rác|Please put your rubbish in the bin.
litter|n|rác vứt bừa bãi|Drivers must not drop litter on the road.
culture|n|văn hóa|Food is a big part of our culture.
festival|n|lễ hội|The village holds a festival every spring.
traditional|adj|truyền thống|They wore traditional clothes.
modern|adj|hiện đại|The museum is in a modern building.
ancient|adj|cổ, cổ xưa|Many tourists visit the ancient town.
history|n|lịch sử|She is interested in the history of the city.
souvenir|n|quà lưu niệm|I bought a small souvenir for my sister.
coach|n|xe khách; huấn luyện viên|The coach leaves for Hue at seven.
membership|n|tư cách thành viên, thẻ hội viên|Club membership costs ten dollars a month.
injury|n|chấn thương|He could not play because of a knee injury.
pain|n|cơn đau|I have a pain in my back.
cough|n|cơn ho|Drink warm water if you have a cough.
disease|n|bệnh|Clean water helps prevent disease.
peaceful|adj|yên bình|The lake is peaceful in the early morning.
dirty|adj|bẩn|Leave your dirty shoes outside.
subject|n|môn học; chủ đề|History is my favourite subject.
pass|v|đỗ, vượt qua|She passed the exam at the first attempt.
fail|v|trượt, thất bại|If you fail, you can take the test again.`);
  add('Môi trường và nông nghiệp (bậc 4)', 4, `
biodiversity|n|đa dạng sinh học|The forest is famous for its biodiversity.
ecosystem|n|hệ sinh thái|Plastic waste harms the ocean ecosystem.
extinction|n|sự tuyệt chủng|Many birds are in danger of extinction.
irrigation|n|việc tưới tiêu|Good irrigation helps farmers in dry areas.
fertilizer|n|phân bón|Too much fertilizer can pollute rivers.
pesticide|n|thuốc trừ sâu|The farm grows vegetables without pesticides.
livelihood|n|kế sinh nhai|Fishing is their main livelihood.
decline|v|suy giảm|The number of small farms has declined.
shrink|v|co lại, thu hẹp|The lake is shrinking every year.
disaster|n|thảm họa|The government helped families after the disaster.
destroy|v|phá hủy|The fire destroyed twenty houses.
fossil|n|hóa thạch|Burning fossil fuels makes the air dirty.
minority|n|thiểu số|Only a minority of farmers use this method.
proportion|n|tỷ lệ, phần|A large proportion of the land is used for rice.
poverty|n|sự nghèo khó|Education can help people escape poverty.
charity|n|hội từ thiện, việc từ thiện|The money goes to a local charity.
vulnerable|adj|dễ bị tổn thương|Children are vulnerable to air pollution.
tackle|v|giải quyết, xử lý|The city is trying to tackle traffic jams.`);
  add('Khoa học, sức khỏe và công nghệ (bậc 4)', 4, `
telescope|n|kính thiên văn|You can see the moon clearly through this telescope.
distant|adj|xa xôi|The light comes from a distant star.
orbit|v|quay quanh theo quỹ đạo|The moon orbits the Earth.
astronaut|n|phi hành gia|The astronaut spent six months in space.
magnify|v|phóng to|This glass magnifies small letters.
eliminate|v|loại bỏ|The new design eliminates the problem.
technique|n|kỹ thuật, phương pháp|She learned a new technique for remembering words.
antibiotic|n|thuốc kháng sinh|Antibiotics do not work against a cold.
symptom|n|triệu chứng|A high fever is a common symptom of flu.
obesity|n|bệnh béo phì|Sugary drinks are a cause of obesity.
muscle|n|cơ bắp|Swimming uses almost every muscle.
emotion|n|cảm xúc|Music can change our emotions.
identity|n|bản sắc; danh tính|Language is part of our identity.
interact|v|tương tác|Children learn when they interact with others.
peer|n|bạn đồng trang lứa|Teenagers often listen to their peers.
bilingual|adj|song ngữ|She works at a bilingual school.
motivation|n|động lực|Clear goals increase your motivation.
independent|adj|độc lập, tự lập|Living alone made him more independent.`);
  add('Thái độ và từ nối trong bài luận (bậc 4)', 4, `
whereas|conj|trong khi, còn|He likes the city, whereas she prefers the country.
furthermore|adv|hơn nữa|The room is small. Furthermore, it is noisy.
nevertheless|adv|tuy nhiên, dù vậy|It was raining. Nevertheless, the match continued.
consequently|adv|do đó|The road was closed. Consequently, we arrived late.
discourage|v|làm nản lòng, ngăn cản|High prices discourage people from buying new cars.
inspire|v|truyền cảm hứng|Her story inspired many students.
supportive|adj|ủng hộ, hay giúp đỡ|My teachers were very supportive.
critical|adj|phê phán; rất quan trọng|The writer is critical of the new law.
neutral|adj|trung lập|The report is neutral and gives both sides.
indifferent|adj|thờ ơ|Some people are indifferent to politics.
sceptical|adj|hoài nghi|Many readers were sceptical about the claim.
concerned|adj|lo ngại|Parents are concerned about online safety.
pessimistic|adj|bi quan|He is pessimistic about the future of the shop.
amazed|adj|rất ngạc nhiên|We were amazed by the size of the cave.
tone|n|giọng điệu|The tone of the letter is friendly.
prompt|v|thúc đẩy, khiến cho|The accident prompted the city to repair the bridge.`);
  const L = (id, name, points, course) => { T.tactics.push({ id, part: 0, name, points, vnu: true }); T.course[id] = course; };
  L('n10', 'VNU Nghe: những kiểu bẫy trong đề minh họa', [
    'Đáp án sai thường <b>có được nhắc đến</b> trong bài. Nghe thấy chưa phải là đúng.',
    'Có số cũ và số mới thì chọn <b>số mới</b>, sau not, instead of, but.',
    'Có câu phải <b>tính</b>: cộng phút, trừ giảm giá, thêm một ngày.'
  ], `
> Nhận ra sáu kiểu bẫy hay gặp để không chọn đáp án chỉ vì nghe thấy nó.
# Sáu kiểu bẫy
| Kiểu | Dấu hiệu | Cách xử lý |
| Thông tin cũ và mới | instead of, not, now, last week | lấy thông tin mới |
| Đổi ý ở câu cuối | but, actually, I'd rather | chờ hết đoạn |
| Phải tính | 20% off, one day after, quarter to | ghi số ra nháp |
| Số của việc khác | tổng tiền, giờ của nơi khác | ghi số kèm việc |
| Việc của người khác | mine, yours, group two | ghi tên kèm việc |
| Đúng từ, sai ý | must, only, before | nghe cả câu |
# Thông tin cũ và mới
= The meeting is on the 5th, *not* the 15th as I said before. :: Cuộc họp vào ngày 5, không phải ngày 15 như tôi nói trước đó. :: Đáp án là ngày 5.
= *Instead of* four people, each team will have six. :: Thay vì bốn người, mỗi đội sẽ có sáu. :: Ngay sau instead of là thông tin đã bỏ.
# Phải tính
= The jacket was $50, but I got 10% off. :: Áo giá 50 đô nhưng tôi được giảm 10%. :: Trả 45 đô. Con số này không có trong bài.
= The old course ends on May 9th. Yours starts one day after that. :: Khóa cũ kết thúc ngày 9 tháng 5. Khóa của bạn bắt đầu sau đó một ngày. :: Ngày 10 tháng 5.
# Giờ đọc theo kiểu Anh
| Nghe thấy | Nghĩa |
| quarter to eight | 7.45 |
| quarter past eight | 8.15 |
| half past eight | 8.30 |
| ten to nine | 8.50 |
# Cặp từ thay thế nên thuộc
| Trong bài | Trong đáp án |
| costumes, what she was wearing | outfits |
| smart | bright |
| lazy | inactive |
| removed | taken away |
| next station | coming stop |
| the same goals | sharing aims |
| huge repercussions | badly affected |
+ Nghe thấy cả ba đáp án thì đáp án đúng thường nằm sau but hoặc ở câu cuối.
%%
# not until nghĩa là đến lúc đó mới
= The library will *not* close *until* 9 p.m. :: Đến 9 giờ tối thư viện mới đóng cửa. :: Hỏi mấy giờ đóng thì trả lời 9 giờ.
= We did*n't* land *until* ten. :: Đến mười giờ chúng tôi mới hạ cánh.
# I'd rather và I'd rather you
- *I'd rather + V*: tôi thích làm gì hơn. I'd rather *stay* at home.
- *I'd rather you + V2*: tôi muốn bạn làm gì hơn. I'd rather you *took* the bus.
Câu sau dùng V2 nhưng nói về hiện tại, không phải quá khứ.
# yes and no
Hỏi "Is it a gift?" mà trả lời *yes and no* thì chưa xong, phần giải thích đứng ngay sau đó.
# Thứ tự trong quy trình
Đề đúng sai hay đảo hai bước. Ghi số 1, 2, 3 cho từng bước khi nghe first, then, after that.
# Phân số nghe gần giống nhau
*one-fifth* là 1/5, *one-fiftieth* là 1/50. Cũng vậy với *thirteen* và *thirty*: số có -teen nhấn ở cuối.
? The ticket was $40, but I got half off. Trả bao nhiêu? :: 20 đô.
? "I can't leave until seven." Mấy giờ người này về? :: Bảy giờ mới về được.
? "Quarter to six" là mấy giờ? :: 5 giờ 45.
? "I'd rather you called tomorrow" nói về hôm qua hay ngày mai? :: Ngày mai. V2 ở đây chỉ là cách nói mong muốn.`);

  L('n11', 'VNU Viết: mười lỗi câu dễ mất điểm', [
    'Thử <b>bỏ bớt một người</b> để biết dùng I hay me.',
    'Kể chuyện thì giữ <b>một thì</b>, chỉ đổi khi thời gian thật sự đổi.',
    'Các phần nối bằng and, or phải <b>cùng dạng</b>.'
  ], `
> Tự soát được mười lỗi câu hay gặp trong bài viết thư, đoạn văn và bài luận.
# 1. I hay me khi có hai người
Bỏ người kia đi rồi đọc lại. Câu còn đúng thì dùng dạng đó.
x My brother and me went to the beach. :: My brother and I went to the beach. :: Bỏ my brother: I went, không nói me went.
x She invited Lan and I to dinner. :: She invited Lan and me to dinner. :: Bỏ Lan: she invited me.
# 2. Đổi thì khi không cần
x Last summer we stayed in Da Lat and visit the market. :: Last summer we stayed in Da Lat and visited the market. :: Hai việc cùng xảy ra hè năm ngoái.
= I *love* the bag that my aunt *gave* me. :: Tôi thích chiếc túi cô tôi tặng. :: Đổi thì ở đây đúng, vì thích là bây giờ còn tặng là lúc trước.
# 3. Dạng từ sau and, or
x I like swimming, reading and to cook. :: I like swimming, reading and cooking. :: Ba việc cùng dạng V-ing.
# 4. Thừa giới từ
x Where are you going to? :: Where are you going? :: Where đã có nghĩa là tới đâu.
x We discussed about the plan. :: We discussed the plan. :: Discuss đi thẳng với danh từ.
# 5. Thiếu giới từ
x She is interested and good at music. :: She is interested in and good at music. :: Hai tính từ cần hai giới từ khác nhau, phải viết đủ.
# 6. The reason is because
x The reason I was late is because I missed the bus. :: The reason I was late is that I missed the bus. :: Reason đã có nghĩa vì sao. Gọn hơn: I was late because I missed the bus.
# 7. Lie và lay
| Nghĩa | Nguyên mẫu | V2 | V3 |
| nằm | lie | lay | lain |
| đặt, để | lay | laid | laid |
x I laid on the sofa all afternoon. :: I lay on the sofa all afternoon. :: Nằm thì V2 là lay, không có tân ngữ.
# 8. Feel bad, do well
x I felt badly about the mistake. :: I felt bad about the mistake. :: Sau feel chỉ cảm xúc là tính từ.
x She did good in the exam. :: She did well in the exam. :: Bổ nghĩa cho did là trạng từ.
# 9. Từ viết gần giống nhau
| Dễ nhầm | Phân biệt |
| their, there, they're | của họ, ở đó, they are |
| who's, whose | who is, của ai |
| maybe, may be | có lẽ, có thể là |
| past, passed | quá khứ, đã đi qua |
| a lot | luôn viết tách, không viết alot |
| all right | cách viết an toàn trong bài thi, không viết alright |
# 10. Bị động không rõ ai làm
x It was decided that the trip was cancelled. :: Our teacher cancelled the trip. :: Biết ai làm thì viết chủ động, câu ngắn và rõ hơn.
+ Còn 3 phút cuối, soát theo thứ tự: thì của động từ, số ít số nhiều, rồi mới tới giới từ.
%%
# Khi nào bị động lại hay hơn
Không biết ai làm hoặc người làm không quan trọng: *The bridge was built in 1902.* Dạng này rất hợp khi tả biểu đồ và quy trình.
# different from và than
= My new school is different *from* my old one. :: Trường mới khác trường cũ. :: Viết different from là an toàn nhất.
= I write better *than* I did last year. :: Tôi viết tốt hơn năm ngoái. :: So sánh hơn thì dùng than.
# whom trong thư trang trọng
Mở đầu thư chưa biết tên người nhận: *To whom it may concern*. Trong câu hỏi thường ngày, *Who did you speak to?* là bình thường.
# Hiện tại đơn cho lịch cố định
= The train *leaves* at six tomorrow. :: Tàu chạy lúc sáu giờ ngày mai. :: Lịch tàu xe dùng hiện tại đơn dù nói về tương lai.
? Chọn: This gift is for you and ___. (I, me) :: Me. Bỏ you and: for me.
? Sửa: He enjoys football, chess and to travel. :: He enjoys football, chess and travelling.
? Chọn: Yesterday I ___ on the beach for an hour. (lay, laid) :: Lay, V2 của lie.
? Sửa: Maybe your right. :: Maybe you're right. Your là của bạn, you're là you are.`);
})(window.TOEIC);

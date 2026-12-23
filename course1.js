/* Giáo trình tự soạn, phần 1: bài ngữ pháp g1 đến g19.
 * Mỗi bài viết bằng ký hiệu đầu dòng, app.js đọc và dựng thành trang:
 *   >  mục tiêu của bài            #  tên mục              -  gạch đầu dòng
 *   |  hàng của bảng (hàng đầu là tiêu đề, ngăn ô bằng |)
 *   =  câu ví dụ :: nghĩa :: vì sao                        +  mẹo làm bài
 *   x  câu sai :: câu đúng :: vì sao                       ?  câu tự hỏi :: lời giải
 *   %% từ đây trở xuống là phần "Trường hợp đặc biệt"      *chữ đậm*
 * Dòng không có ký hiệu là đoạn văn. */
(function (T) {
  const C = T.course = T.course || {};

  C.g1 = `
> Nhìn vị trí chỗ trống là biết cần danh từ, động từ, tính từ hay trạng từ, không cần dịch cả câu.
# Từ loại là gì
Mỗi từ trong câu giữ một vai trò, giống như mỗi người trong công ty giữ một chức vụ. Bốn vai trò hay thi nhất là danh từ, động từ, tính từ và trạng từ.
| Từ loại | Việc của nó | Ví dụ |
| Danh từ (n) | Gọi tên người, vật, việc | decision, manager, office |
| Động từ (v) | Nói hành động hoặc trạng thái | decide, manage, open |
| Tính từ (adj) | Tả danh từ | decisive, spacious, new |
| Trạng từ (adv) | Tả động từ, tính từ hoặc cả câu | decisively, very, recently |
# Khung câu cơ bản
Hầu hết câu tiếng Anh có khung: *chủ ngữ + động từ + tân ngữ*. Chủ ngữ và tân ngữ là danh từ (hoặc đại từ). Tính từ bám vào danh từ, trạng từ bám vào động từ.
= The new manager quickly approved the request. :: Người quản lý mới nhanh chóng duyệt yêu cầu. :: new tả manager, quickly tả approved.
# Chỗ của danh từ
- Sau *a, an, the, this, my, your, its*: the *construction*.
- Sau tính từ: a good *decision*.
- Sau giới từ (of, for, with, in...): for *approval*.
- Đầu câu, trước động từ, để làm chủ ngữ: *Attendance* is required.
= The construction of the factory took two years. :: Việc xây nhà máy mất hai năm. :: Sau The và trước of là chỗ của danh từ.
# Chỗ của tính từ
- Ngay trước danh từ: a *reliable* employee.
- Sau be, become, seem, remain, look, feel: The room is *spacious*.
= The instructions seem clear. :: Phần hướng dẫn có vẻ rõ ràng. :: Sau seem dùng tính từ clear, không dùng clearly.
# Chỗ của trạng từ
- Trước hoặc sau động từ thường: *carefully* read, read *carefully*.
- Giữa trợ động từ và động từ chính: has *recently* opened, will *soon* arrive.
- Trước tính từ hoặc trạng từ khác: *extremely* busy.
- Đầu câu, có dấu phẩy: *Unfortunately*, the flight is full.
# Chỗ của động từ
- Sau chủ ngữ, chia theo thì và theo chủ ngữ.
- Sau will, can, should, must và sau Please: dùng *động từ nguyên mẫu*.
= Please sign the form before you leave. :: Vui lòng ký vào mẫu đơn trước khi rời đi. :: Sau Please là động từ nguyên mẫu.
+ Làm theo ba bước: nhìn từ ngay trước chỗ trống, nhìn từ ngay sau chỗ trống, rồi chọn đuôi từ hợp vị trí. Thử bỏ từ ở chỗ trống đi: nếu câu vẫn đủ khung thì chỗ đó thường là trạng từ.
%%
# Chỗ trống giữa the và một danh từ
Thấy *the ___ report* thì nghĩ tới tính từ trước. Nhưng thấy *the ___ of*, *the ___ is* thì chỗ trống chính là danh từ.
x the reliable of the machine :: the reliability of the machine :: Sau chỗ trống là of, không có danh từ nào để tính từ tả.
# Tính từ và trạng từ đứng liền nhau trước danh từ
Trong *a ___ designed office*, chỗ trống không tả office mà tả designed, nên cần trạng từ: a *carefully* designed office.
= It is a conveniently located hotel. :: Đó là một khách sạn có vị trí thuận tiện. :: conveniently tả located.
# Một từ có thể có hai vai trò
- *work, order, report, increase, request, plan* vừa là danh từ vừa là động từ.
- *early, fast, hard, daily, weekly* vừa là tính từ vừa là trạng từ.
Với các từ này, chỉ vị trí trong câu mới cho biết nó đang giữ vai trò nào.
# Sau động từ có khi là tính từ
Mẫu *make / keep / find + tân ngữ + tính từ*: The app makes ordering *easy*. Ở đây easy tả ordering nên không dùng easily.
x Please keep the area cleanly. :: Please keep the area clean. :: clean tả the area, không tả hành động keep.
? The ___ of the new branch will create fifty jobs. (open / opening / openly) :: opening. Đứng sau The, trước of nên cần danh từ.
? All staff must work ___ to meet the deadline. (efficient / efficiently / efficiency) :: efficiently. Từ này tả động từ work nên là trạng từ.
? The new software is very ___. (help / helpful / helpfully) :: helpful. Sau is very cần tính từ.
`;

  C.g2 = `
> Phân biệt việc lặp lại đều đặn (hiện tại đơn) với việc đang diễn ra hoặc tạm thời (hiện tại tiếp diễn).
# Hiện tại đơn: thói quen, lịch, sự thật
Dùng cho việc lặp lại, việc luôn đúng, giờ giấc cố định.
| Chủ ngữ | Khẳng định | Phủ định | Câu hỏi |
| I, you, we, they, số nhiều | work | do not work | Do they work? |
| he, she, it, số ít | works | does not work | Does she work? |
= The store opens at 9 A.M. every day. :: Cửa hàng mở lúc 9 giờ sáng mỗi ngày. :: Việc lặp lại; store số ít nên có -s.
= Our department handles all customer complaints. :: Phòng chúng tôi xử lý mọi khiếu nại của khách. :: Nhiệm vụ thường xuyên.
Dấu hiệu: *every day, usually, often, always, sometimes, rarely, on Mondays, once a week*.
# Cách thêm -s, -es
- Thường: thêm -s: open, opens.
- Tận cùng là s, x, ch, sh, o: thêm -es: *finishes, goes*.
- Phụ âm + y: đổi thành -ies: carry, *carries*. Nguyên âm + y thì chỉ thêm -s: *pays*.
- Đặc biệt: have thành *has*, be thành *am, is, are*.
# Hiện tại tiếp diễn: đang diễn ra
Công thức: *am / is / are + V-ing*. Dùng cho việc đang xảy ra lúc nói, hoặc việc tạm thời trong giai đoạn này.
= Ms. Hall is meeting a client right now. :: Lúc này cô Hall đang gặp khách. :: right now báo việc đang diễn ra.
= We are renovating the lobby this month. :: Tháng này chúng tôi đang sửa sảnh. :: Việc tạm thời, sẽ kết thúc.
Dấu hiệu: *now, right now, currently, at the moment, this week, at present*.
# So sánh hai thì
| | Hiện tại đơn | Hiện tại tiếp diễn |
| Ý chính | Bình thường là vậy | Lúc này đang vậy |
| Ví dụ | He works in Hanoi. (nơi làm cố định) | He is working in Hanoi this week. (tạm thời) |
+ Gạch chân từ chỉ thời gian trước. Có every, usually thì chọn hiện tại đơn; có now, currently thì chọn tiếp diễn.
%%
# Động từ chỉ trạng thái không dùng -ing
Các từ chỉ suy nghĩ, sở hữu, cảm xúc thường không chia tiếp diễn: *know, need, want, believe, own, belong, include, contain, seem, prefer*.
x The price is including breakfast. :: The price includes breakfast. :: include là trạng thái, dù đang nói về lúc này.
# Lịch trình tương lai vẫn dùng hiện tại đơn
Giờ tàu, giờ bay, giờ họp cố định dùng hiện tại đơn dù chưa xảy ra.
= The train leaves at 6:15 tomorrow morning. :: Tàu chạy lúc 6 giờ 15 sáng mai. :: Lịch cố định.
# Tiếp diễn nói về kế hoạch đã hẹn
= We are meeting the investors on Friday. :: Thứ Sáu chúng tôi gặp nhà đầu tư. :: Cuộc hẹn đã sắp xếp.
# Danh từ tập thể
*The team, the company, the staff* trong đề TOEIC: company và team đi với động từ số ít. The company *employs* 200 people.
# Một động từ, hai nghĩa: lúc là trạng thái, lúc là hành động
| Động từ | Trạng thái (không -ing) | Hành động (được -ing) |
| have | We have two printers. (sở hữu) | We are having lunch. (đang ăn) |
| think | I think it is fine. (cho rằng) | I am thinking about the offer. (đang cân nhắc) |
| see | I see the problem. (hiểu) | She is seeing a client. (đang gặp) |
| look | The plan looks good. (trông có vẻ) | He is looking at the chart. (đang nhìn) |
x We are having a new branch in Osaka. :: We have a new branch in Osaka. :: Nghĩa sở hữu nên không dùng -ing.
? Mr. Diaz usually ___ the reports on Friday. (reviews / is reviewing) :: reviews. usually báo thói quen.
? The technicians ___ the printer at the moment. (repair / are repairing) :: are repairing. at the moment báo việc đang diễn ra.
? This package ___ two free tickets. (includes / is including) :: includes. Đây là động từ trạng thái.
? Ms. Ito ___ lunch with a supplier right now. (has / is having) :: is having. have lunch là hành động, lại có right now.
`;

  C.g3 = `
> Biết khi nào việc đã khép lại (quá khứ đơn) và khi nào việc còn nối tới hiện tại (hiện tại hoàn thành).
# Quá khứ đơn: đã xong, có thời điểm rõ
Công thức: *V-ed* hoặc cột 2 của động từ bất quy tắc. Phủ định: *did not + V*. Câu hỏi: *Did + chủ ngữ + V*.
= They signed the contract two days ago. :: Họ đã ký hợp đồng hai ngày trước. :: two days ago là mốc đã qua.
Dấu hiệu: *yesterday, last week, ago, in 2020, when I was...*
# Hiện tại hoàn thành: còn dính tới hiện tại
Công thức: *have / has + V3*. Có ba trường hợp chính.
- Việc bắt đầu trong quá khứ và *vẫn kéo dài*: She *has worked* here for five years.
- Việc đã xong nhưng *kết quả còn thấy bây giờ*: The printer *has broken*, so we cannot print.
- Kinh nghiệm, *không nói thời điểm*: He *has visited* our plant twice.
Dấu hiệu: *since, for, already, yet, just, recently, so far, over the past year*.
# since và for
| Từ | Đi với | Ví dụ |
| since | mốc bắt đầu | since 2019, since Monday, since she joined |
| for | khoảng thời gian | for ten years, for two weeks |
# Hình dung bằng đường thời gian
Quá khứ đơn là một chấm nằm hẳn phía sau. Hiện tại hoàn thành là một đường kéo từ phía sau tới tận bây giờ.
= I lived in Hue for two years. :: Tôi từng sống ở Huế hai năm. :: Giờ không còn sống ở đó.
= I have lived in Hue for two years. :: Tôi sống ở Huế được hai năm rồi. :: Giờ vẫn đang sống.
# Động từ bất quy tắc hay gặp trong đề
| Nguyên mẫu | Quá khứ | V3 |
| begin | began | begun |
| choose | chose | chosen |
| give | gave | given |
| grow | grew | grown |
| hold | held | held |
| send | sent | sent |
| take | took | taken |
| write | wrote | written |
# Động từ không đổi dạng và ba cột khác nhau
| Nguyên mẫu | Quá khứ | V3 |
| put, cut, cost, set, let | giữ nguyên | giữ nguyên |
| go | went | gone |
| rise | rose | risen |
| know | knew | known |
| speak | spoke | spoken |
| pay | paid | paid |
| lead | led | led |
| lose | lost | lost |
Cột 2 đứng một mình, còn cột 3 phải có trợ động từ đi trước (have, has, had, be).
x The team has went to the site. :: The team has gone to the site. :: Sau has là cột 3.
x They cutted the budget last year. :: They cut the budget last year. :: cut là động từ bất quy tắc, không thêm -ed.
+ Có mốc thời gian đã khép lại thì loại ngay have/has. Có since hoặc over the past... thì loại ngay quá khứ đơn ở mệnh đề chính.
%%
# Mệnh đề sau since dùng quá khứ đơn
= Sales have doubled since Ms. Ito became manager. :: Doanh số tăng gấp đôi từ khi cô Ito làm quản lý. :: Vế chính hoàn thành, vế since quá khứ đơn.
# recently đi được với cả hai thì
The office *recently moved* và The office *has recently moved* đều đúng. Khi gặp recently, hãy nhìn dạng động từ có trong đáp án.
# for không phải lúc nào cũng là hoàn thành
x He has worked there for three years, but he left in 2021. :: He worked there for three years, but he left in 2021. :: Việc đã chấm dứt nên dùng quá khứ đơn.
# in the past và over the past
*in the past* (hồi trước) đi với quá khứ đơn. *over / in the past five years* (trong 5 năm qua, tính tới nay) đi với hiện tại hoàn thành.
# Hoàn thành tiếp diễn: have / has been + V-ing
Nhấn mạnh việc *kéo dài liên tục* và thường còn đang làm. Hoàn thành thường thì nhấn mạnh *kết quả hoặc số lượng*.
= We have been testing the app since Monday. :: Chúng tôi thử ứng dụng liên tục từ thứ Hai. :: Việc vẫn đang tiếp tục.
= We have tested twelve apps since Monday. :: Từ thứ Hai chúng tôi đã thử mười hai ứng dụng. :: Có số lượng kết quả nên không dùng been testing.
? The firm ___ three offices since January. (opened / has opened) :: has opened. since January kéo tới hiện tại.
? We ___ the invoice last Tuesday. (sent / have sent) :: sent. last Tuesday là mốc đã khép lại.
? Prices have risen ___ the beginning of the year. (since / for) :: since. Đây là mốc bắt đầu.
? The crew has ___ the wrong address twice. (wrote / written) :: written. Sau has là cột 3.
`;

  C.g4 = `
> Nói về tương lai đúng cách và tránh bẫy will nằm sau if, when, as soon as.
# Các cách nói tương lai
| Cách nói | Dùng khi | Ví dụ |
| will + V | dự đoán, hứa, quyết định ngay lúc nói | The bank will close early tomorrow. |
| be going to + V | kế hoạch đã định, có dấu hiệu rõ | We are going to hire two designers. |
| am / is / are + V-ing | lịch hẹn đã sắp xếp | I am seeing the dentist at three. |
| hiện tại đơn | giờ giấc cố định | The flight departs at noon. |
Dấu hiệu: *tomorrow, next week, soon, shortly, in two days, by the end of the week*.
= The results will be announced next Monday. :: Kết quả sẽ được công bố thứ Hai tới. :: Kết quả được công bố nên là will be + V3.
# Câu điều kiện loại 1
Nói điều có thể xảy ra thật. Công thức: *If + hiện tại đơn, will / can / may + V*, hoặc câu mệnh lệnh.
= If the shipment arrives late, we will call you. :: Nếu hàng tới muộn, chúng tôi sẽ gọi cho bạn. :: Vế if dùng arrives.
= If you have any questions, please call the front desk. :: Nếu có thắc mắc, vui lòng gọi quầy lễ tân. :: Vế chính là câu mệnh lệnh.
Đổi chỗ hai vế được. Vế if đứng sau thì bỏ dấu phẩy: We will call you if the shipment arrives late.
# Mệnh đề thời gian cũng vậy
Sau *when, as soon as, before, after, until, once, by the time*, tuy nói chuyện tương lai nhưng dùng hiện tại đơn.
= I will send the file as soon as it is ready. :: Tôi sẽ gửi tệp ngay khi xong. :: Không viết will be ready.
+ Tìm từ nối trước. Chỗ trống nằm cùng vế với if, when, as soon as thì loại mọi đáp án có will. Chỗ trống nằm ở vế còn lại thì chọn will hoặc mệnh lệnh.
%%
# if nghĩa là "có hay không" thì được dùng will
= I wonder if the meeting will start on time. :: Tôi không biết cuộc họp có bắt đầu đúng giờ không. :: if này bằng whether, không phải điều kiện.
# when trong câu hỏi gián tiếp
= Please tell us when you will arrive. :: Hãy cho chúng tôi biết khi nào bạn tới. :: when là câu hỏi, không phải "khi", nên có will.
# unless đã có nghĩa phủ định
unless = if ... not. Đừng thêm not lần nữa.
x Unless you don't pay today, the order will be canceled. :: Unless you pay today, the order will be canceled. :: Trừ khi trả hôm nay, đơn sẽ bị hủy.
# Hiện tại hoàn thành trong vế thời gian
Muốn nhấn mạnh việc phải xong trước: Call me when you *have finished* the draft. Vẫn không có will.
? If it ___ tomorrow, the picnic will be moved indoors. (rains / will rain) :: rains. Vế if không dùng will.
? We will begin once everyone ___ seated. (is / will be) :: is. once là từ chỉ thời gian.
? Do you know if Mr. Kim ___ the seminar next week? (attends / will attend) :: will attend. if ở đây nghĩa là "có ... không".
`;

  C.g5 = `
> Chọn đúng at, on, in, by, until và các giới từ chỉ chỗ thường gặp nhất trong đề.
# at, on, in theo thời gian
Quy tắc: từ nhỏ tới lớn là *at → on → in*.
| Giới từ | Dùng với | Ví dụ |
| at | giờ, thời điểm | at 10 A.M., at noon, at the end of the month |
| on | ngày, thứ | on Monday, on May 5, on the first day |
| in | tháng, mùa, năm, buổi | in July, in 2025, in the morning |
= The workshop starts at 9 A.M. on Tuesday. :: Hội thảo bắt đầu lúc 9 giờ sáng thứ Ba. :: Giờ dùng at, thứ dùng on.
# at, on, in theo nơi chốn
| Giới từ | Hình dung | Ví dụ |
| at | một điểm, một địa chỉ | at the front desk, at the airport, at 25 Pine Street |
| on | nằm trên bề mặt, tầng, con đường | on the desk, on the third floor, on Main Street |
| in | bên trong một khoảng | in the drawer, in the lobby, in Canada |
# by và until
- *by* = chậm nhất là, việc làm *một lần* trước hạn: submit *by* Friday.
- *until* = kéo dài liên tục tới lúc đó: open *until* 9 P.M.
= Please return the form by Friday. :: Hãy nộp lại đơn chậm nhất là thứ Sáu. :: return là việc làm một lần.
= The exhibit will remain open until Friday. :: Triển lãm mở tới hết thứ Sáu. :: remain là việc kéo dài.
# for, since, during
- *for* + độ dài: for ten years. *since* + mốc: since 2019. *during* + danh từ: during the meeting.
# Vị trí tương quan
*next to / beside* (cạnh), *between A and B* (giữa hai), *across from* (đối diện), *behind* (sau), *in front of* (trước), *near* (gần), *along* (dọc theo).
+ Câu có by hay until, hãy thử dịch "làm xong trước" và "kéo dài tới". Động từ submit, finish, arrive, return hợp với by; stay, remain, wait, last hợp với until.
%%
# Ngày cụ thể thắng buổi
Bình thường là in the morning, nhưng khi có ngày cụ thể thì dùng on: *on Monday morning*, *on the evening of May 3*. Riêng *at night*.
# Không dùng giới từ trước last, next, this, every
x We met on last Monday. :: We met last Monday. :: last, next, this, every tự làm trạng ngữ, không cần giới từ.
# in còn nghĩa "sau bao lâu nữa"
= The bus will leave in ten minutes. :: Xe chạy sau 10 phút nữa. :: Khác với within ten minutes: trong vòng 10 phút.
# during không đi với câu đủ chủ ngữ, động từ
x during I was away :: while I was away :: Sau during là danh từ; sau while là mệnh đề.
# until có not
*not ... until* nghĩa là mãi tới lúc đó mới: The store will *not* open *until* noon.
? The meeting will be held ___ June 12. (in / on / at) :: on. Có ngày cụ thể.
? All reports must be finished ___ noon. (by / until) :: by. Việc hoàn thành một lần trước hạn.
? Guests may stay ___ 11 P.M. (by / until) :: until. stay kéo dài.
`;

  C.g6 = `
> Chọn đúng dạng đại từ bằng cách nhìn chỗ trống làm chủ ngữ, tân ngữ hay đứng trước danh từ.
# Bảng cần thuộc
| Chủ ngữ | Tân ngữ | Tính từ sở hữu | Đại từ sở hữu | Phản thân |
| I | me | my | mine | myself |
| you | you | your | yours | yourself / yourselves |
| he | him | his | his | himself |
| she | her | her | hers | herself |
| it | it | its | (ít dùng) | itself |
| we | us | our | ours | ourselves |
| they | them | their | theirs | themselves |
# Chủ ngữ và tân ngữ
- Trước động từ là chủ ngữ: *She* called.
- Sau động từ hoặc giới từ là tân ngữ: called *her*, for *them*.
= Please give the key to her. :: Hãy đưa chìa khóa cho cô ấy. :: Sau giới từ to dùng tân ngữ.
# Sở hữu
- Có danh từ phía sau: tính từ sở hữu: *their* desks.
- Không có danh từ phía sau: đại từ sở hữu: These desks are *theirs*.
= My laptop is slow, so I borrowed hers. :: Máy tôi chậm nên tôi mượn máy của cô ấy. :: hers = her laptop.
# Phản thân
- Người làm và người nhận là một: He introduced *himself*.
- Nhấn mạnh tự làm, bỏ đi câu vẫn đủ: The CEO *herself* answered the call.
- *by + phản thân* = một mình: She prepared the report *by herself*.
+ Nhìn ngay sau chỗ trống. Có danh từ thì chọn my, their, his. Có động từ thì chọn he, they. Câu đã đủ chủ ngữ, tân ngữ thì chọn phản thân.
%%
# on one's own và by oneself
Hai cụm cùng nghĩa "tự mình" nhưng khác dạng: *on their own* và *by themselves*.
x She finished the project on herself. :: She finished the project on her own. :: Sau on là tính từ sở hữu + own.
# its và it's
*its* = của nó. *it's* = it is. The company changed *its* logo.
# Tính từ xen giữa vẫn là sở hữu
Trong *___ new office*, danh từ là office, đứng sau tính từ new. Vẫn chọn their, không chọn them.
# a friend of mine
Mẫu *a / some + danh từ + of + đại từ sở hữu*: a colleague of *mine*, some clients of *ours*.
# those who
*those who + động từ số nhiều* = những người mà: *Those who* register early get a discount. Không dùng them who.
# Hai người nối bằng and
Che người kia đi rồi đọc lại, bạn sẽ thấy ngay dạng đúng.
x Mr. Sato and me will lead the tour. :: Mr. Sato and I will lead the tour. :: Che Mr. Sato: phải là I will lead.
x Please send copies to Ms. Roy and I. :: Please send copies to Ms. Roy and me. :: Che Ms. Roy: phải là send copies to me. Tương tự: between you and *me*.
# Đọc giống nhau nhưng khác loại từ
| Sở hữu | Viết tắt | Từ khác |
| your (của bạn) | you're = you are | |
| their (của họ) | they're = they are | there (ở đó) |
| whose (của ai) | who's = who is / who has | |
| its (của nó) | it's = it is / it has | |
Cách thử: đọc tách ra thành are hoặc is. Nghe vô nghĩa thì chọn dạng sở hữu.
# Sau than: I hay me
*than I am* là cách viết đầy đủ. Văn trang trọng dùng *than I*, còn khi nói người ta hay dùng *than me*. Viết hẳn động từ ra thì luôn đúng: She has more experience than I *do*.
# This is she
Khi nghe điện thoại, câu "May I speak to Ms. Lin?" có thể được đáp *This is she* hoặc *Speaking*, nghĩa là "tôi nghe đây". Câu này có thể gặp trong phần nghe.
? Mr. Park will present the plan ___. (he / him / himself) :: himself. Câu đã đủ chủ ngữ và tân ngữ.
? Employees must wear ___ badges at all times. (they / their / theirs) :: their. Phía sau có danh từ badges.
? Your proposal is more detailed than ___. (our / ours / us) :: ours. Không có danh từ phía sau, ours = our proposal.
? The invoice was sent to Mr. Cho and ___. (I / me) :: me. Che Mr. Cho: sent to me.
`;

  C.g7 = `
> Nhận ra câu bị động và chia đúng be + V3 theo từng thì.
# Chủ động và bị động
Chủ động: chủ ngữ *làm* hành động. Bị động: chủ ngữ *nhận* hành động.
= The technician installed the software. :: Kỹ thuật viên đã cài phần mềm. :: Chủ động: technician làm việc cài.
= The software was installed by the technician. :: Phần mềm đã được kỹ thuật viên cài. :: Bị động: software được cài.
Trong công việc, người ta hay dùng bị động vì việc quan trọng hơn người làm, nên phần by... thường bị bỏ.
# Công thức: be + V3
be đổi theo thì, V3 giữ nguyên.
| Thì | Bị động | Ví dụ |
| Hiện tại đơn | am / is / are + V3 | Rooms are cleaned daily. |
| Quá khứ đơn | was / were + V3 | The order was shipped yesterday. |
| Tương lai | will be + V3 | The winner will be announced. |
| Hiện tại hoàn thành | has / have been + V3 | The road has been repaired. |
| Đang diễn ra | is / are being + V3 | The lobby is being painted. |
| Khuyết thiếu | must / can / should be + V3 | Forms must be signed. |
# Cách nhận ra trong đề
- Chủ ngữ là vật không tự làm được: report, package, meeting, form.
- Sau chỗ trống *không có tân ngữ*, thường là giới từ (by, in, to, at) hoặc trạng từ, hoặc hết câu.
= Applications are reviewed by two managers. :: Đơn được hai quản lý xem xét. :: Sau chỗ trống là by, không có tân ngữ.
# Thêm hai dạng bị động
| Thì | Bị động | Ví dụ |
| Quá khứ tiếp diễn | was / were being + V3 | The hall was being cleaned when we arrived. |
| be going to | is / are going to be + V3 | The old sign is going to be replaced. |
# Đổi chủ động sang bị động từng bước
- Đưa tân ngữ lên làm chủ ngữ mới.
- Giữ nguyên thì cũ, nhưng chuyển thì đó sang *be*.
- Đổi động từ chính thành V3. Người làm đứng sau by, hoặc bỏ đi nếu không quan trọng.
= The manager is checking the invoices. :: Quản lý đang kiểm tra hóa đơn. :: Chủ động, hiện tại tiếp diễn.
= The invoices are being checked. :: Hóa đơn đang được kiểm tra. :: is checking thành are being checked; invoices số nhiều nên đổi is thành are.
+ Hỏi "chủ ngữ có tự làm việc này không?". Không thì chọn bị động. Sau đó nhìn dấu hiệu thời gian để chọn be.
%%
# Động từ không có bị động
Nội động từ không có tân ngữ nên không có dạng bị động: *happen, occur, arrive, rise, fall, remain, exist, take place, expire, last*.
x The accident was happened at noon. :: The accident happened at noon. :: happen không có tân ngữ.
x The event will be taken place in May. :: The event will take place in May. :: take place đã nghĩa là "diễn ra". Muốn bị động thì dùng will be held.
# Bị động mà vẫn có danh từ phía sau
give, offer, send, award có hai tân ngữ. Chuyển người lên làm chủ ngữ thì vật vẫn ở lại phía sau.
= Ms. Lee was given a bonus. :: Cô Lee được thưởng. :: Có a bonus phía sau nhưng vẫn là bị động.
# Vật nhưng dùng chủ động
Một số động từ dùng chủ động dù chủ ngữ là vật: The door *opens* at 8. The product *sells* well. The sign *reads* "Closed".
# need + V-ing mang nghĩa bị động
The copier *needs repairing* = The copier *needs to be repaired*.
? The new policy ___ last month. (introduced / was introduced) :: was introduced. Chính sách được đưa ra, sau chỗ trống không có tân ngữ.
? The conference ___ place in Seoul. (took / was taken) :: took. take place không dùng bị động.
? All visitors must ___ at the gate. (register / be registered) :: register. Khách tự đăng ký, đây là chủ động.
? The parking lot is going to ___ next month. (expand / be expanded) :: be expanded. Bãi xe được mở rộng.
`;

  C.g8 = `
> Phân biệt liên từ (đi với câu), giới từ (đi với danh từ) và trạng từ nối (đứng giữa hai câu).
# Ba nhóm từ nối
| Nhóm | Theo sau là | Từ hay thi |
| Liên từ | chủ ngữ + động từ | although, because, while, unless, since, once |
| Giới từ | danh từ hoặc V-ing | despite, because of, due to, during, without |
| Trạng từ nối | dấu phẩy, rồi câu mới | however, therefore, in addition, otherwise |
# Cùng nghĩa, khác nhóm
| Nghĩa | Liên từ + câu | Giới từ + danh từ | Trạng từ nối |
| mặc dù, tuy | although, even though, though | despite, in spite of | however, nevertheless |
| bởi vì | because, since, as | because of, due to, owing to | therefore (vì vậy) |
| trong khi | while | during | meanwhile |
| trước / sau | before, after | before, after, prior to, following | then, afterward |
= Although it rained, the show continued. :: Dù trời mưa, buổi diễn vẫn tiếp tục. :: it rained có chủ ngữ và động từ.
= Despite the rain, the show continued. :: Bất chấp cơn mưa, buổi diễn vẫn tiếp tục. :: the rain là cụm danh từ.
= It rained. However, the show continued. :: Trời mưa. Tuy vậy, buổi diễn vẫn tiếp tục. :: Nối hai câu riêng.
# Liên từ nối ngang hàng
*and* (và), *but / yet* (nhưng), *or* (hoặc), *so* (nên). Hai bên phải cùng loại: quickly *and* accurately.
# Liên từ đi theo cặp
both ... and, either ... or, neither ... nor, not only ... but also.
+ Che chỗ trống lại và nhìn phần ngay sau nó. Có động từ đã chia thì chọn liên từ. Chỉ có cụm danh từ thì chọn giới từ. Có dấu phẩy ngay sau thì chọn trạng từ nối.
%%
# Từ vừa là liên từ vừa là giới từ
*before, after, since, until, as* đi được với cả câu lẫn danh từ: after the meeting, after the meeting ended.
# the fact that biến giới từ thành đi được với câu
= Despite the fact that sales fell, profits rose. :: Mặc dù doanh số giảm, lợi nhuận vẫn tăng. :: Sau despite là danh từ the fact.
# Cụm danh từ dài dễ nhầm với câu
x Although the heavy traffic on the bridge, we arrived early. :: Despite the heavy traffic on the bridge, we arrived early. :: Cụm này dài nhưng không có động từ.
# Đừng dùng hai từ nối cho một cặp câu
x Although it was late, but he kept working. :: Although it was late, he kept working. :: Tiếng Việt nói "tuy... nhưng", tiếng Anh chỉ dùng một.
# since có hai nghĩa
*since* = từ khi, và *since* = bởi vì. Since the office is closed today, please call tomorrow.
? ___ the high cost, the plan was approved. (Although / Despite) :: Despite. the high cost là cụm danh từ.
? ___ the printer is broken, we cannot print the forms. (Because / Because of) :: Because. Phía sau có động từ is.
? The store was busy. ___, we waited only five minutes. (However / Although) :: However. Có dấu chấm trước và dấu phẩy sau.
`;

  C.g9 = `
> Chọn who, which, that, whose, whom bằng cách nhìn từ đứng trước và phần đứng sau.
# Mệnh đề quan hệ để làm gì
Nó là một câu nhỏ gắn sau danh từ để nói rõ danh từ đó là ai, cái nào.
= The woman who called you is my manager. :: Người phụ nữ gọi cho bạn là quản lý của tôi. :: who called you nói rõ là người phụ nữ nào.
# Bảng chọn
| Từ | Thay cho | Phía sau là | Ví dụ |
| who | người | động từ | the clerk who helped me |
| whom | người | chủ ngữ + động từ | the clerk whom I met |
| which | vật | động từ, hoặc chủ ngữ + động từ | the room which is free |
| that | người hoặc vật | như who, which | the report that arrived |
| whose | sở hữu | danh từ | a firm whose staff are friendly |
# Hai bước chọn
- Bước 1: nhìn danh từ đứng trước. Người thì who, vật thì which, that dùng cho cả hai.
- Bước 2: nhìn phía sau. Có *danh từ trơ trọi* (không có the, a) rồi tới động từ thì chọn whose.
= A company whose products sell well can expand. :: Công ty có sản phẩm bán chạy thì có thể mở rộng. :: products là của company.
# Động từ chia theo danh từ đứng trước
= Employees who work late receive extra pay. :: Nhân viên làm muộn được trả thêm. :: Employees số nhiều nên là work.
= The employee who works late receives extra pay. :: Nhân viên làm muộn được trả thêm. :: employee số ít nên là works.
# where và when
- *where* thay cho nơi chốn, phía sau là câu đủ: the hotel *where* we stayed.
- *when* thay cho thời gian: the day *when* the store opened.
+ Sau chỗ trống là động từ thì loại whose và whom. Sau chỗ trống là câu đã đủ chủ ngữ và tân ngữ thì nghĩ tới where, when.
%%
# that không đứng sau dấu phẩy
x Our Paris office, that opened in May, is hiring. :: Our Paris office, which opened in May, is hiring. :: Có dấu phẩy thì chỉ dùng who, which.
# that không đứng sau giới từ
*the team with whom I work*, *the room in which we met*. Sau giới từ chỉ dùng whom cho người và which cho vật.
# where và which dễ nhầm
x the hotel where has a pool :: the hotel which has a pool :: Phía sau thiếu chủ ngữ nên cần which. Câu đủ ý mới dùng where.
# Bỏ được đại từ khi nó là tân ngữ
The laptop *(that) I bought* is light. Vì vậy trong đề, danh từ đi liền chủ ngữ + động từ không phải lỗi.
# which thay cho cả vế trước
= Sales doubled, which surprised everyone. :: Doanh số tăng gấp đôi, điều đó làm ai cũng bất ngờ. :: which thay cho cả câu Sales doubled.
? The consultant ___ led the training was excellent. (who / whose / which) :: who. Người, phía sau là động từ led.
? Customers ___ orders are delayed will get a refund. (who / whose / whom) :: whose. orders là của khách.
? The building in ___ we work is new. (that / which / where) :: which. Sau giới từ in, thay cho vật.
`;

  C.g10 = `
> Nắm hai dạng so sánh cơ bản và biết động từ nào đi với to V, động từ nào đi với V-ing.
# So sánh hơn
| Loại từ | Công thức | Ví dụ |
| Tính từ ngắn (1 âm tiết, hoặc 2 âm tiết đuôi -y) | -er + than | cheaper than, busier than |
| Tính từ dài | more + adj + than | more expensive than |
| Trạng từ đuôi -ly | more + adv + than | more quickly than |
= This model is cheaper than that one. :: Mẫu này rẻ hơn mẫu kia. :: cheap là tính từ ngắn.
# So sánh nhất
Công thức: *the + -est* hoặc *the most + adj*. Thường có phạm vi đi kèm: in the city, of all, that I have seen.
= It is the most popular restaurant in the area. :: Đó là nhà hàng được ưa thích nhất khu này. :: Có the và in the area.
# Cách viết đuôi
- Tận cùng e: thêm -r, -st: large, larger, largest.
- Phụ âm + y: đổi thành i: easy, easier, easiest.
- Một nguyên âm + một phụ âm: gấp đôi phụ âm: big, bigger, biggest.
# Động từ đi với V-ing
*consider, enjoy, avoid, finish, suggest, recommend* + V-ing.
= We are considering moving to a larger office. :: Chúng tôi đang cân nhắc chuyển sang văn phòng lớn hơn. :: Sau consider là moving.
# Động từ đi với to V
*decide, plan, want, agree, hope, need, expect* + to V. Dạng bị động cũng vậy: be *required to*, be *expected to*.
= They decided to extend the deadline. :: Họ quyết định gia hạn. :: Sau decide là to extend.
Danh sách đầy đủ hơn có ở bài "Động từ đi với to V hay V-ing".
+ Thấy than thì tìm -er hoặc more. Thấy the ở trước và in / of ở sau thì tìm -est hoặc most.
%%
# Không dùng hai dấu so sánh cùng lúc
x more cheaper than :: cheaper than :: Chỉ dùng -er hoặc more, không dùng cả hai.
# Bất quy tắc
good, *better*, *best*; bad, *worse*, *worst*; many/much, *more*, *most*; little, *less*, *least*.
# So sánh hai thứ vẫn có thể có the
= Of the two offers, this is the better one. :: Trong hai lời đề nghị, cái này tốt hơn. :: of the two + the + so sánh hơn.
# Chọn tính từ hay trạng từ để so sánh
x The new printer works more quiet than the old one. :: The new printer works more quietly than the old one. :: Từ này tả động từ works.
# stop, remember, forget đổi nghĩa
*stop smoking* = bỏ thuốc; *stop to smoke* = dừng lại để hút. *remember to call* = nhớ phải gọi; *remember calling* = nhớ là đã gọi.
? This route is ___ than the highway. (short / shorter / shortest) :: shorter. Có than.
? Please avoid ___ large files by e-mail. (to send / sending) :: sending. Sau avoid là V-ing.
? It was the ___ successful product of the year. (more / most) :: most. Có the và of the year.
`;

  C.g11 = `
> Biết danh từ nào đếm được, danh từ nào không, và chọn đúng much, many, few, little, each, all.
# Hai loại danh từ
- *Đếm được*: có số ít, số nhiều. a report, two reports.
- *Không đếm được*: không có số nhiều, không đi với a/an. equipment, information.
| Không đếm được (hay bẫy) | Đếm được gần nghĩa |
| equipment (thiết bị) | machine, device, tool |
| furniture (đồ gỗ) | chair, desk |
| information (thông tin) | detail, fact |
| advice (lời khuyên) | suggestion, tip |
| luggage, baggage (hành lý) | suitcase, bag |
| merchandise (hàng hóa) | product, item |
| work (công việc) | job, task |
| machinery (máy móc) | machine |
# Danh từ đếm được số ít cần từ đứng trước
Không viết I wrote report. Phải là *a report, the report, my report, this report*.
# Lượng từ đi với loại nào
| Lượng từ | Danh từ theo sau |
| many, several, a few, few, a number of | đếm được, số nhiều |
| much, a little, little, an amount of | không đếm được |
| each, every, another | đếm được, số ít |
| all, most, some, a lot of, plenty of | số nhiều hoặc không đếm được |
| no, any | cả ba |
= Every employee has a locker. :: Mỗi nhân viên có một tủ đồ. :: every + số ít.
= We received several complaints this week. :: Tuần này chúng tôi nhận vài khiếu nại. :: several + số nhiều.
# Viết danh từ số nhiều cho đúng
| Tận cùng | Cách đổi | Ví dụ |
| phần lớn | thêm -s | reports, invoices |
| s, ss, x, ch, sh | thêm -es | boxes, branches, dishes |
| phụ âm + y | đổi thành -ies | company, companies |
| nguyên âm + y | thêm -s | delays, surveys |
| một số từ đuôi f, fe | đổi thành -ves | shelf, shelves |
| đuôi o | -s hoặc -es, phải nhớ | photos, videos; tomatoes |
+ Nhìn đuôi danh từ sau chỗ trống trước. Có -s thì loại much, little, each, every. Không có -s thì loại many, few, several.
%%
# few và a few, little và a little
Có *a* mang nghĩa "có một ít, đủ dùng". Không có *a* mang nghĩa "gần như không có".
= Few people attended, so the event was canceled. :: Rất ít người tới nên sự kiện bị hủy. :: Nghĩa tiêu cực nên không có a.
= We still have a little time. :: Chúng ta vẫn còn chút thời gian. :: Nghĩa tích cực.
# Đếm danh từ không đếm được
Mượn một từ đơn vị: *a piece of* advice, two *pieces of* equipment, *an item of* furniture.
# Lượng từ + of the
*most employees* (nói chung) và *most of the employees* (nhóm cụ thể). Không viết most of employees.
x Most of employees work from home. :: Most of the employees work from home. :: Có of thì phải có the, my, these.
# each of và one of
*each of the + số nhiều + động từ số ít*: Each of the rooms *has* a phone.
# Từ có hai nghĩa
*time* (thời gian) không đếm được, *times* (lần) đếm được. *room* (chỗ trống) không đếm được, *a room* (căn phòng) đếm được. *business* (việc kinh doanh) và *a business* (một doanh nghiệp).
# Số nhiều bất quy tắc
| Số ít | Số nhiều | Số ít | Số nhiều |
| person | people | man, woman | men, women |
| child | children | foot, tooth | feet, teeth |
| analysis | analyses | criterion | criteria |
Giữ nguyên cả hai dạng: *aircraft, series, means, species*. Với các từ này phải nhìn a, this, these hoặc động từ mới biết số ít hay nhiều.
x Three person applied for the job. :: Three people applied for the job. :: people đã là số nhiều, không thêm -s.
# fewer và less
*fewer* đi với đếm được số nhiều, *less* đi với không đếm được.
= We had fewer orders but less paperwork this month. :: Tháng này ít đơn hơn nhưng cũng ít giấy tờ hơn. :: orders đếm được, paperwork không đếm được.
Với khoảng tiền, thời gian, khoảng cách thì dùng less than: *less than* two hours.
# Cùng một từ, lúc đếm được lúc không
| Từ | Không đếm được | Đếm được |
| coffee | cà phê nói chung | a coffee: một ly cà phê |
| experience | kinh nghiệm làm việc | an experience: một trải nghiệm |
| paper | giấy | a paper: một bài báo, bài nghiên cứu |
? We ordered some new ___. (equipment / equipments) :: equipment. Không đếm được nên không có -s.
? ___ applicants had experience, so we extended the deadline. (Few / A few) :: Few. Gần như không ai có kinh nghiệm nên mới gia hạn.
? ___ of the rooms has a balcony. (All / Each) :: Each. Động từ has số ít.
? The new process requires ___ steps than before. (less / fewer) :: fewer. steps đếm được, số nhiều.
? Several ___ from the local school visited the plant. (child / children) :: children. several đi với số nhiều.
`;

  C.g12 = `
> Tìm đúng chủ ngữ chính để chia động từ số ít hay số nhiều.
# Quy tắc gốc
Chủ ngữ số ít đi với động từ có -s: The printer *works*. Chủ ngữ số nhiều đi với động từ không -s: The printers *work*. Chú ý ngược nhau: danh từ có -s thì động từ thường không có -s.
# Bỏ phần chen giữa
Đề hay chen một cụm dài giữa chủ ngữ và động từ để đánh lừa. Hãy gạch bỏ cụm bắt đầu bằng *of, in, for, with, on* và mệnh đề who, which.
= The list of approved suppliers is on the Web site. :: Danh sách nhà cung cấp được duyệt nằm trên trang web. :: Chủ ngữ chính là list, không phải suppliers.
= The employees who work in the main office are invited. :: Các nhân viên làm ở trụ sở chính được mời. :: Chủ ngữ chính là employees.
# Luôn dùng động từ số ít
- *each, every, everyone, someone, nobody, everything*.
- V-ing làm chủ ngữ: *Reducing* costs *is* our goal.
- Danh từ không đếm được: The equipment *needs* repair.
- Số tiền, khoảng thời gian, khoảng cách coi là một khối: Two hours *is* enough.
# Theo danh từ gần nhất
*either A or B, neither A nor B, not only A but also B*: chia theo B.
= Neither the manager nor the assistants are available. :: Cả quản lý lẫn trợ lý đều không rảnh. :: B là assistants, số nhiều.
# the number of và a number of
| Cụm | Nghĩa | Động từ |
| the number of + số nhiều | số lượng | số ít: The number of orders is rising. |
| a number of + số nhiều | nhiều | số nhiều: A number of orders are late. |
+ Khoanh động từ, rồi hỏi "ai hoặc cái gì làm việc này?". Trả lời xong mới nhìn danh từ có -s hay không.
%%
# There is, There are
Chủ ngữ thật nằm phía sau: There *are* several options. There *is* a problem.
# A together with B
*together with, along with, as well as, in addition to* không làm chủ ngữ thành số nhiều.
x The director, along with two assistants, are visiting. :: The director, along with two assistants, is visiting. :: Chủ ngữ chỉ là The director.
Riêng *A and B* là số nhiều: The director and her assistant *are* visiting.
# Tên trông như số nhiều
*news, economics, headquarters (số ít hoặc số nhiều đều gặp)*, tên công ty như Harris Foods: The news *is* good. Harris Foods *is* hiring.
# most, some, all, half of the ...
Chia theo danh từ sau of: Most of the *work is* done. Most of the *rooms are* full.
# Sau who, which, that
Chia theo danh từ đứng trước: the machine that *makes*..., the machines that *make*...
? The quality of our products ___ improved. (has / have) :: has. Chủ ngữ là quality.
? A number of guests ___ already arrived. (has / have) :: have. a number of nghĩa là nhiều.
? Training new employees ___ time. (take / takes) :: takes. V-ing làm chủ ngữ là số ít.
`;

  C.g13 = `
> Dùng đúng can, must, should, may và phân biệt cấm với không cần.
# Ba quy tắc về dạng
- Sau động từ khuyết thiếu luôn là *động từ nguyên mẫu*, không to, không -s, không -ing.
- Không đổi theo chủ ngữ: he *can*, không viết he cans.
- Phủ định thêm not: *cannot, should not, must not*.
= Visitors must wear a badge. :: Khách phải đeo thẻ. :: must + wear.
# Bảng nghĩa
| Từ | Nghĩa | Ví dụ |
| can, be able to | có thể, có khả năng | We can ship today. |
| could | đã có thể; lời nhờ lịch sự | Could you send the file? |
| may, might | có lẽ; được phép (may) | It may rain. |
| must, have to | phải, bắt buộc | You must sign here. |
| should, ought to | nên | You should book early. |
| would | sẽ (giả định); lời mời lịch sự | Would you like some coffee? |
# Bị động với khuyết thiếu
Công thức: *khuyết thiếu + be + V3*.
= The form must be submitted by Friday. :: Đơn phải được nộp trước thứ Sáu. :: Đơn được nộp, nên có be.
# must not và do not have to
| Cụm | Nghĩa |
| must not | cấm, không được làm |
| do not have to, need not | không cần, làm hay không tùy bạn |
= You must not park here. :: Bạn không được đỗ xe ở đây. :: Cấm.
= You do not have to pay now. :: Bạn chưa cần trả tiền bây giờ. :: Không bắt buộc.
+ Thấy khuyết thiếu ngay trước chỗ trống thì loại mọi đáp án có -s, -ed, -ing, to. Chỉ còn V nguyên mẫu và be + V3; xét chủ động hay bị động là xong.
%%
# Trạng từ chen giữa không đổi quy tắc
x You should carefully reading the contract. :: You should carefully read the contract. :: carefully chen vào nhưng động từ vẫn theo should.
# must còn nghĩa suy đoán
= Mr. Oh is not at his desk. He must be in a meeting. :: Anh Oh không ở bàn. Chắc là đang họp. :: Đoán gần như chắc chắn.
# Nói về quá khứ: khuyết thiếu + have + V3
- *should have + V3*: đáng lẽ nên làm mà không làm. We *should have booked* earlier.
- *must have + V3*: chắc hẳn đã. She *must have left* early.
- *could have + V3*: đã có thể mà không làm.
# have to chia theo chủ ngữ và thì
He *has to* leave. They *had to* wait. We *will have to* cancel. Còn must không có dạng quá khứ, dùng had to thay.
# Lời đề nghị trong Part 2
*Could you, Would you mind + V-ing, Can I, Shall we* là lời nhờ hoặc rủ, không hỏi khả năng. Would you mind + V-ing: trả lời "Not at all" nghĩa là đồng ý giúp.
# do, does, did cũng kéo theo nguyên mẫu
Trong phủ định, câu hỏi và khi nhấn mạnh, động từ sau do luôn ở dạng gốc.
x The package did not arrived. :: The package did not arrive. :: did đã mang thì quá khứ.
= We do offer free delivery. :: Chúng tôi có giao hàng miễn phí thật mà. :: do nhấn mạnh offer.
? The package should ___ tomorrow. (arrive / arrives / be arrived) :: arrive. Nguyên mẫu, và arrive không có bị động.
? Your ID card must ___ at all times. (display / be displayed) :: be displayed. Thẻ được đeo.
? Parking is free, so you ___ buy a ticket. (must not / do not have to) :: do not have to. Miễn phí nên không cần, chứ không phải cấm.
`;

  C.g14 = `
> Sắp xếp đúng thứ tự trước sau bằng had + V3 và will have + V3.
# Quá khứ hoàn thành: quá khứ của quá khứ
Có hai việc đều đã qua. Việc xảy ra *trước* dùng *had + V3*, việc xảy ra *sau* dùng quá khứ đơn.
= The train had left when we arrived. :: Khi chúng tôi tới thì tàu đã chạy rồi. :: Tàu chạy trước, chúng tôi tới sau.
= She had finished the report before the meeting began. :: Cô ấy viết xong báo cáo trước khi cuộc họp bắt đầu. :: Viết xong trước.
Dấu hiệu: *by the time + quá khứ đơn, before, after, already, when* đi cùng một mốc quá khứ.
# Tương lai hoàn thành: xong trước một mốc sắp tới
Công thức: *will have + V3*. Đứng ở mốc tương lai nhìn lại thì việc đã xong.
= By next Friday, we will have finished the project. :: Tới thứ Sáu tuần sau, chúng tôi sẽ làm xong dự án. :: Mốc là next Friday.
Dấu hiệu: *by + mốc tương lai, by the time + hiện tại đơn, by the end of next month*.
# by the time: nhìn thì của vế sau
| Vế by the time | Vế chính |
| quá khứ đơn: By the time he arrived, | had + V3: the store had closed. |
| hiện tại đơn: By the time he arrives, | will have + V3: the store will have closed. |
+ Thấy by the time là câu dễ ăn điểm: chỉ cần nhìn động từ của vế kia. Quá khứ đơn thì chọn had + V3, hiện tại đơn thì chọn will have + V3.
%%
# Có before, after thì được dùng quá khứ đơn
before và after đã cho biết thứ tự nên quá khứ đơn vẫn đúng: She *checked* the data before she *sent* the report. Nếu đáp án chỉ có một trong hai dạng, đừng loại nó.
# Không dùng had + V3 khi chỉ có một việc
x We had visited the factory yesterday. :: We visited the factory yesterday. :: Không có việc thứ hai để so trước sau.
# since và for lùi về quá khứ
= He had worked there for ten years when he retired. :: Khi về hưu, ông ấy đã làm ở đó mười năm. :: Kéo dài tới một mốc quá khứ, không tới hiện tại.
# by + mốc quá khứ
By 2020, the company *had opened* fifty stores. Mốc đã qua nên không dùng will have.
# Cùng một câu, đổi thì là đổi thứ tự
= The staff cleaned the lobby when the guests arrived. :: Khách tới thì nhân viên mới dọn sảnh. :: Khách tới trước, dọn sau.
= The staff had cleaned the lobby when the guests arrived. :: Lúc khách tới, nhân viên đã dọn xong sảnh. :: Dọn trước, khách tới sau.
? By the time the guests arrived, the staff ___ the tables. (set / had set / will have set) :: had set. Vế kia là quá khứ đơn arrived.
? By December, Ms. Cho ___ here for twenty years. (has worked / will have worked) :: will have worked. Mốc tương lai December.
? The parts ___ before the technician came. (had arrived / have arrived) :: had arrived. Hàng tới trước, thợ tới sau.
`;

  C.g15 = `
> Nói điều trái thực tế đúng mẫu và nhận ra câu đảo ngữ không có if.
# Ba loại điều kiện
| Loại | Vế if | Vế chính | Ý nghĩa |
| 1 | hiện tại đơn | will / can + V | có thể xảy ra |
| 2 | quá khứ đơn (be dùng were) | would / could + V | trái với hiện tại |
| 3 | had + V3 | would / could have + V3 | trái với quá khứ |
# Loại 2: tưởng tượng về hiện tại
= If we had more staff, we would open on Sundays. :: Nếu có thêm người, chúng tôi đã mở cả Chủ nhật. :: Sự thật: hiện không đủ người.
= If I were you, I would accept the offer. :: Nếu là bạn, tôi sẽ nhận lời. :: be dùng were cho mọi chủ ngữ.
Động từ ở dạng quá khứ nhưng nghĩa là hiện tại. Quá khứ ở đây chỉ để báo "không có thật".
# Loại 3: tiếc về quá khứ
= If he had called, I would have helped him. :: Nếu anh ấy gọi thì tôi đã giúp. :: Sự thật: anh ấy đã không gọi.
# Đảo ngữ: bỏ if, đưa trợ động từ lên đầu
| Có if | Đảo ngữ |
| If you should need help, | Should you need help, |
| If I were in charge, | Were I in charge, |
| If we had known, | Had we known, |
= Should you have any questions, please contact us. :: Nếu có thắc mắc, xin hãy liên hệ. :: Rất hay gặp cuối thư. Động từ have giữ nguyên mẫu.
+ Nhìn vế không có chỗ trống. Có would + V thì vế if là quá khứ đơn. Có would have + V3 thì vế if là had + V3. Có will hoặc please thì vế if là hiện tại đơn hoặc Should.
%%
# would không nằm trong vế if
x If I would have time, I would join you. :: If I had time, I would join you. :: would chỉ ở vế chính.
# Từ thay cho if
- *unless* = nếu không. *provided (that), as long as* = miễn là. *in case* = phòng khi. *otherwise* = nếu không thì.
- *in case of* + danh từ, *in the event of* + danh từ: In case of fire, use the stairs.
= You may borrow the van as long as you return it by five. :: Bạn mượn xe được, miễn là trả trước 5 giờ. :: Theo sau là câu.
# Loại trộn
Việc quá khứ, hậu quả hiện tại: If we *had signed* the contract, we *would be* busy now.
# wish cũng lùi một thì
I wish I *had* more time (hiện tại). I wish I *had known* (quá khứ).
# Loại 0: sự thật luôn đúng
If you *press* this button, the machine *stops*. Cả hai vế dùng hiện tại đơn.
? If the tickets were cheaper, more people ___. (will come / would come) :: would come. were báo loại 2.
? ___ we known about the delay, we would have left later. (If / Had / Should) :: Had. known là V3, vế sau would have + V3.
? ___ you require assistance, press the call button. (Should / Had / Were) :: Should. require là nguyên mẫu, vế sau là mệnh lệnh.
`;

  C.g16 = `
> Chọn V-ing hay V3 khi từ đó đứng cạnh danh từ và làm việc như tính từ.
# Phân từ là gì
Phân từ là dạng của động từ dùng để *tả danh từ*. Có hai dạng:
| Dạng | Ý nghĩa | Ví dụ |
| V-ing | danh từ *tự làm*, hoặc *gây ra* | a growing company: công ty đang lớn lên |
| V3 (V-ed) | danh từ *được / bị làm*, hoặc *cảm thấy* | a signed contract: hợp đồng đã được ký |
# Tả cảm xúc
Vật gây cảm xúc dùng *-ing*, người có cảm xúc dùng *-ed*.
= The presentation was interesting. :: Bài thuyết trình thú vị. :: Bài thuyết trình gây hứng thú.
= The clients were interested in the plan. :: Khách hàng quan tâm tới kế hoạch. :: Khách là người cảm thấy.
Các cặp hay thi: exciting / excited, confusing / confused, satisfying / satisfied, disappointing / disappointed, surprising / surprised.
# Đứng sau danh từ
Đây là mệnh đề quan hệ đã rút gọn.
= The man standing by the door is our guide. :: Người đứng cạnh cửa là hướng dẫn viên. :: Người đó tự đứng nên là standing.
= The report written by Ms. Lee is excellent. :: Báo cáo do cô Lee viết rất tốt. :: Báo cáo được viết nên là written.
# Cụm cố định nên thuộc
| V3 + danh từ | V-ing + danh từ |
| attached file (tệp đính kèm) | leading company (công ty hàng đầu) |
| detailed plan (kế hoạch chi tiết) | existing customers (khách hiện có) |
| limited time (thời gian có hạn) | growing demand (nhu cầu tăng) |
| experienced staff (nhân viên có kinh nghiệm) | remaining work (việc còn lại) |
| qualified applicant (ứng viên đủ điều kiện) | rising costs (chi phí tăng) |
| designated area (khu vực chỉ định) | promising results (kết quả hứa hẹn) |
+ Đặt câu hỏi: "danh từ này tự làm hay được làm?". Tự làm thì V-ing, được làm thì V3.
%%
# Người vẫn có thể đi với -ing
an *interesting* speaker (diễn giả thú vị, gây hứng thú cho người khác) khác an *interested* customer (khách đang quan tâm). Hãy hỏi người đó gây ra hay cảm thấy.
# Nội động từ không có V3 bị động
x the remained work :: the remaining work :: remain không có tân ngữ nên không thể "được còn lại".
Tương tự: *rising* prices, *existing* rules, *lasting* effects.
# Có tân ngữ phía sau thì nghiêng về V-ing
Employees *wearing* safety helmets. Sau chỗ trống có danh từ safety helmets làm tân ngữ nên không chọn worn.
# Ngoại lệ trông lạ
*experienced, qualified, dedicated, skilled* dùng V3 cho người dù nghĩa tiếng Việt là chủ động.
? We are looking for ___ technicians. (experiencing / experienced) :: experienced. Cụm cố định, nghĩa là có kinh nghiệm.
? The results of the survey were ___. (surprising / surprised) :: surprising. Kết quả gây bất ngờ.
? Please read the instructions ___ on page 2. (listing / listed) :: listed. Hướng dẫn được liệt kê.
`;

  C.g17 = `
> Biết khi nào cần a, an, the và khi nào để trống.
# Ý tưởng chung
- *a / an*: một cái bất kỳ, người nghe chưa biết cái nào.
- *the*: cái cụ thể, cả hai bên đều biết.
- *không có gì*: nói chung chung, với danh từ số nhiều hoặc không đếm được.
= I bought a printer. The printer is very fast. :: Tôi mua một máy in. Cái máy đó rất nhanh. :: Lần đầu dùng a, nhắc lại dùng the.
# a hay an: nghe âm, đừng nhìn chữ
| an + âm nguyên âm | a + âm phụ âm |
| an hour, an honest answer (h câm) | a house, a hotel |
| an MBA, an X-ray (đọc là em, eks) | a university, a uniform (đọc là ju) |
| an office, an invoice | a one-day trip, a European firm |
# Khi nào dùng the
- Vật duy nhất: *the* CEO, *the* sun, *the* Internet.
- Có phần nói rõ phía sau: *the* report on your desk.
- So sánh nhất, số thứ tự, only, same: *the* best, *the* second floor, *the* only option, *the* same day.
= The manager of this branch is on vacation. :: Quản lý chi nhánh này đang nghỉ phép. :: of this branch cho biết là người nào.
# Khi nào để trống
- Số nhiều nói chung: *Customers* like fast service.
- Không đếm được nói chung: *Water* is free.
- Tên riêng, bữa ăn, môn học: in Japan, at lunch, study economics.
# Từ hạn định chỉ dùng một
Đã có *my, his, this, each, every, some, any, no* thì không thêm a, an, the.
x the our new office :: our new office :: Chỉ giữ một từ hạn định.
+ Danh từ sau chỗ trống là đếm được số ít thì chắc chắn phải có từ đứng trước. Đó là cách loại đáp án nhanh nhất.
%%
# Tên nước và tên nơi có the
the United States, the United Kingdom, the Philippines, the Netherlands. Tên khách sạn, sông, bảo tàng cũng thường có the: the Grand Hotel.
# Cụm cố định không có the
*by bus, by e-mail, at work, at night, on time, in advance, on foot, in person*.
# a mang nghĩa "mỗi"
twice *a* week (mỗi tuần hai lần), $20 *an* hour (20 đô mỗi giờ).
# such và so
*such a* good idea (such + a + tính từ + danh từ) và *so* good (so + tính từ).
# this, that, these, those
*this, that* + số ít; *these, those* + số nhiều. *that / those* còn thay cho danh từ đã nhắc: Our prices are lower than *those* of our competitors.
# a hay an tính theo từ đứng ngay sau
Có tính từ chen vào thì nghe âm của tính từ, không nghe danh từ: *an* old uniform, *a* useful item, *a* new office.
# Ngôn ngữ, môn thể thao, bữa ăn thường không có mạo từ
speak *Korean*, play *tennis*, have *lunch*. Nhưng thêm language thì có the: *the* Korean language.
# Gọi món thì đếm được
*coffee* nói chung không có a, nhưng *a coffee* = một ly cà phê.
? The seminar lasts ___ hour. (a / an / the) :: an. hour bắt đầu bằng âm nguyên âm vì h câm.
? She is ___ only person with a key. (a / an / the) :: the. only đi với the.
? The weather here is better than ___ of the north. (that / those) :: that. weather không đếm được nên dùng that.
? He submitted ___ updated résumé. (a / an) :: an. Từ ngay sau là updated, bắt đầu bằng âm nguyên âm.
`;

  C.g18 = `
> Dùng bị động ở các thì phức tạp và các cụm be + V3 + to V hay thi.
# Bị động ở thì phức tạp
Quy tắc: chia *be* theo thì cần dùng, rồi thêm V3.
| Muốn nói | Dạng | Ví dụ |
| đang được làm | is / are being + V3 | The road is being repaired. |
| đã được làm (nối tới nay) | has / have been + V3 | The room has been booked. |
| đã được làm trước đó | had been + V3 | The seats had been taken. |
| sẽ được làm | will be + V3 | You will be notified. |
| sẽ xong trước mốc | will have been + V3 | It will have been completed by May. |
= The elevator is being repaired now. :: Thang máy đang được sửa. :: being báo đang diễn ra.
# be + V3 + to V
| Cụm | Nghĩa |
| be required to | bị yêu cầu, phải |
| be expected to | được trông đợi, dự kiến |
| be asked to | được đề nghị |
| be allowed / permitted to | được phép |
| be scheduled to | được lên lịch |
| be invited to | được mời |
| be encouraged to | được khuyến khích |
| be advised to | được khuyên |
= Employees are required to attend the training. :: Nhân viên phải dự buổi đào tạo. :: Sau required là to attend.
# Giới từ không phải by
*satisfied with, pleased with, interested in, involved in, located in, known for, equipped with, based on, related to, covered with, concerned about*.
= The rooms are equipped with projectors. :: Các phòng có trang bị máy chiếu. :: equipped luôn đi với with.
+ Thấy is ___ now hoặc currently mà chủ ngữ là vật thì chọn being + V3. Thấy has ___ mà chủ ngữ là vật thì chọn been + V3.
%%
# Ba cụm used to
| Cụm | Nghĩa | Ví dụ |
| used to + V | đã từng, nay không còn | He used to work here. |
| be used to + V-ing / danh từ | quen với | She is used to working late. |
| be used to + V | được dùng để | This tool is used to cut glass. |
x I am used to work at night. :: I am used to working at night. :: "Quen với" thì sau to là V-ing.
# be known for, as, to
known *for* its food (nổi tiếng vì), known *as* a leader (được biết là), known *to* the public (được ai biết).
# It is said that
= It is expected that prices will rise. :: Người ta dự đoán giá sẽ tăng. :: Cách khác: Prices are expected to rise.
# Bị động của cụm động từ giữ nguyên giới từ
The event was *called off*. The matter will be *dealt with* soon. Đừng bỏ off, with.
# be committed to, be dedicated to
Trông giống be + V3 + to V nhưng to ở đây là giới từ, sau nó là V-ing: We are committed to *providing* good service.
? The conference room is ___ cleaned at the moment. (been / being) :: being. Đang được dọn.
? Guests are not ___ to smoke in the building. (allowed / allowing) :: allowed. Khách được phép hay không.
? Our firm is dedicated to ___ local artists. (support / supporting) :: supporting. to là giới từ.
`;

  C.g19 = `
> Thuộc theo cụm: tính từ nào, động từ nào đi với giới từ nào.
# Vì sao phải học theo cụm
Giới từ sau tính từ và động từ phần lớn không suy ra từ nghĩa tiếng Việt. Cách chắc nhất là nhớ cả cụm như một từ, kèm một câu ví dụ.
# Tính từ + giới từ
| Giới từ | Cụm |
| for | responsible for (chịu trách nhiệm), eligible for (đủ điều kiện), famous for, suitable for, ready for |
| with | familiar with (quen thuộc), satisfied with, popular with, compatible with (tương thích) |
| to | similar to (giống), related to, equal to, accessible to, subject to (có thể bị) |
| of | aware of (biết), capable of (có khả năng), full of, proud of |
| in | interested in, experienced in, involved in |
| from | different from, absent from |
= Ms. Vega is responsible for hiring new staff. :: Cô Vega phụ trách tuyển nhân viên mới. :: Sau for là V-ing.
# Động từ + giới từ
| Giới từ | Cụm |
| for | apply for (xin việc), register for, pay for, look for, wait for, ask for |
| on | depend on, rely on, focus on, concentrate on, comment on |
| in | participate in, specialize in, result in (dẫn tới), invest in, enroll in |
| with | comply with (tuân thủ), agree with, deal with, cooperate with |
| to | respond to, belong to, contribute to, refer to, listen to |
| of | consist of (gồm), dispose of (vứt bỏ), approve of |
| from | benefit from, suffer from, recover from |
# Động từ + tân ngữ + giới từ
- *provide* someone *with* something, *supply* A *with* B.
- *replace* A *with* B, *compare* A *with / to* B.
- *remind / inform / notify* someone *of* something.
- *prevent* someone *from* V-ing, *thank* someone *for* V-ing.
= The hotel provides guests with free breakfast. :: Khách sạn phục vụ khách bữa sáng miễn phí. :: provide người with vật.
+ Chỗ trống là giới từ thì đọc từ đứng trước nó trước tiên. Chỉ khi không thấy cụm nào quen mới xét nghĩa phần sau.
%%
# Cùng một từ, khác giới từ, khác nghĩa
| Cụm | Nghĩa |
| result in / result from | dẫn tới / là do |
| apply for / apply to | xin (việc) / gửi tới (công ty), áp dụng cho |
| look for / look after / look into | tìm / chăm sóc / xem xét |
| agree with / agree to / agree on | đồng ý với ai / chấp nhận đề nghị / thống nhất về |
| concerned about / concerned with | lo lắng / có liên quan tới |
# Động từ không cần giới từ
x We discussed about the budget. :: We discussed the budget. :: discuss đi thẳng với tân ngữ.
Tương tự: *contact* us, *enter* the room, *attend* the meeting, *reach* the office, *answer* the question, *approach* the desk, *access* the file.
# Danh từ của chúng thì lại có giới từ
have a discussion *about*, in contact *with*, access *to* the file, an answer *to*, a demand *for*, an increase *in*.
= There was an increase in sales. :: Doanh số có tăng. :: Danh từ increase đi với in; tăng bao nhiêu thì dùng of.
# provide có hai mẫu
provide *guests with* meals = provide *meals for / to* guests.
# Cụm động từ (phrasal verb): nghĩa mới, không đoán từng chữ
| Cụm | Nghĩa | Cụm | Nghĩa |
| carry out | tiến hành | set up | thiết lập, lắp đặt |
| fill out | điền (đơn) | turn down | từ chối |
| hand in | nộp | call off | hủy |
| put off | hoãn | take over | tiếp quản |
| bring up | nêu ra | run out of | hết (hàng, đồ) |
| sign up for | đăng ký | brush up on | ôn lại |
# Cụm không có tân ngữ
*break down* (hỏng), *show up* (có mặt), *check in* (làm thủ tục nhận phòng), *take off* (cất cánh), *slow down* (chậm lại): The copier *broke down* again. Các cụm này không có bị động.
# Tách được hay không
Nhiều cụm có tân ngữ thì *tách được*: fill out the form = fill the form out. Tân ngữ là đại từ thì *bắt buộc* đứng giữa.
x Please fill out it today. :: Please fill it out today. :: Đại từ it phải nằm giữa.
Một số cụm *không tách*: look into it, run out of paper, sign up for it, deal with it. Hãy nhớ kèm ví dụ.
# Hai từ cần hai giới từ khác nhau thì phải giữ đủ
x She is interested and responsible for training. :: She is interested in and responsible for training. :: interested đi với in, không dùng chung for được.
# Cùng một giới từ thì nói một lần là đủ
= The trainer asked us to read the guide, watch the video, and take the test. :: Người hướng dẫn bảo chúng tôi đọc tài liệu, xem video và làm bài kiểm tra. :: Chỉ cần một to cho cả ba động từ; ba vế cùng dạng.
# Thừa giới từ
x The box fell off of the shelf. :: The box fell off the shelf. :: off là đủ.
? The new cable is not compatible ___ older models. (to / with / for) :: with. Cụm compatible with.
? The delay resulted ___ bad weather. (in / from) :: from. Thời tiết là nguyên nhân.
? Please contact ___ if you need help. (us / to us / with us) :: us. contact không cần giới từ.
? The offer was too low, so we turned ___. (down it / it down) :: it down. Đại từ đứng giữa cụm động từ.
`;
})(window.TOEIC);

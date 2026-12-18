const shuffle = (a) => {
  for (let i = a.length - 1; i; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const tab = (rows) =>
  "<table>" +
  rows
    .map(
      (row, i) =>
        "<tr>" +
        row
          .split("|")
          .map((c) => (i ? "<td>" + c + "</td>" : "<th>" + c + "</th>"))
          .join("") +
        "</tr>",
    )
    .join("") +
  "</table>";
const raw = [
  "The board decided to *postpone* the vote.|delay;cancel;conduct;announce|Dời sang thời điểm sau, chưa hủy.",
  "The company will *retain* its current staff.|keep;recruit;train;replace|Nhân viên hiện tại tiếp tục ở lại.",
  "The instructions must be *concise*.|brief;precise;formal;complete|Ngắn gọn khác với chính xác (precise).",
  "Our team needs a *reliable* supplier.|dependable;inexpensive;local;flexible|Có thể tin cậy được.",
  "The committee reached a *unanimous* decision.|agreed by everyone;made in secret;agreed by most;made quickly|Tất cả cùng đồng ý, không chỉ đa số.",
  "The new controls will *mitigate* the risk.|reduce;measure;eliminate;transfer|Làm nhẹ rủi ro, không nhất thiết loại bỏ.",
  "The estimate is *tentative*.|provisional;inaccurate;detailed;final|Tạm thời, còn có thể sửa.",
  "Please *verify* the figures before publication.|check;publish;revise;collect|Kiểm tra tính đúng đắn, chưa chắc cần sửa.",
  "The lease will *expire* in June.|end;renew;begin;change|Hết hiệu lực vào tháng Sáu.",
  "The analyst found a *discrepancy* between the reports.|mismatch;connection;summary;prediction|Hai bản báo cáo có điểm không khớp.",
  "The new procedure is *mandatory*.|required;recommended;routine;temporary|Bắt buộc, mạnh hơn mức khuyến nghị.",
  "The two departments will *consolidate* their records into one database.|combine;delete;inspect;classify|Cụm “into one database” cho thấy dữ liệu được gộp lại.",
  "The director was *reluctant* to sign.|hesitant;eager;unable;unauthorized|Ngần ngại về ý muốn, không nói đến quyền hạn.",
  "The change had a *negligible* impact.|insignificant;harmful;unexpected;lasting|Ảnh hưởng nhỏ đến mức có thể bỏ qua.",
  "The policy aims to *curb* unnecessary travel.|limit;fund;document;predict|Kiềm chế hoặc hạn chế số chuyến đi.",
  "#",
  "Demand remained *stable* throughout June.|volatile;constant;steady;predictable|Biến động trái với ổn định.",
  "This offer is *temporary*.|permanent;limited;brief;recent|Tồn tại lâu dài trái với tạm thời.",
  "The new route is *efficient*.|wasteful;direct;economical;rapid|Lãng phí nguồn lực trái với sử dụng hiệu quả.",
  "The meeting is *optional*.|compulsory;informal;flexible;private|Bắt buộc trái với tự chọn.",
  "The report describes a *decline* in sales.|rise;loss;drop;pause|Doanh số tăng là chiều ngược với giảm.",
  "The firm plans to *expand* its network.|shrink;upgrade;extend;maintain|Thu hẹp trái với mở rộng.",
  "The evidence is *ambiguous*.|unambiguous;uncertain;complex;incomplete|Nghĩa rõ ràng, chỉ có một cách hiểu.",
  "The schedule is *rigid*.|flexible;strict;fixed;detailed|Linh hoạt trái với cứng nhắc.",
  "The audit revealed a *surplus*.|deficit;balance;profit;reserve|Thiếu hụt trái với dư thừa.",
  "The factory uses *scarce* materials.|abundant;rare;costly;imported|Dồi dào đối lập với khan hiếm.",
  "The report is *impartial*.|biased;fair;neutral;accurate|Thiên vị trái với công tâm.",
  "Management chose to *disclose* the findings.|conceal;explain;verify;discuss|Che giấu trái với tiết lộ.",
  "The board will *endorse* the proposal.|oppose;review;promote;revise|Phản đối trái với ủng hộ.",
  "The agreement is *binding*.|nonbinding;written;mutual;confidential|Không có tính ràng buộc trái với bắt buộc thực hiện.",
  "The effects proved *reversible*.|irreversible;predictable;temporary;gradual|Không thể đảo ngược trái với có thể hoàn tác.",
  "#",
  "Author : Novel :: Composer : ?|Symphony;Orchestra;Piano;Audience|Người sáng tạo và tác phẩm họ viết.",
  "Thermometer : Temperature :: Scale : ?|Weight;Height;Time;Speed|Dụng cụ và đại lượng nó đo.",
  "Chapter : Book :: Scene : ?|Play;Actor;Stage;Audience|Một phần cấu thành tác phẩm lớn hơn.",
  "Sapling : Tree :: Foal : ?|Horse;Calf;Lamb;Puppy|Cây non phát triển thành cây, ngựa con lớn thành ngựa trưởng thành.",
  "Glove : Hand :: Sock : ?|Foot;Shoe;Finger;Cotton|Đồ vật và bộ phận cơ thể được bao bọc.",
  "Editor : Manuscript :: Mechanic : ?|Engine;Garage;Wrench;Fuel|Người chuyên môn và đối tượng họ chỉnh sửa.",
  "Whisper : Shout :: Stroll : ?|Sprint;Wander;Pause;Step|Từ hành động nhẹ sang hành động mạnh hoặc nhanh.",
  "Blueprint : Building :: Recipe : ?|Dish;Chef;Kitchen;Ingredient|Bản hướng dẫn và sản phẩm tạo ra.",
  "Lock : Key :: Account : ?|Password;Inbox;Website;Screen|Vật cần mở và phương tiện dùng để mở quyền truy cập.",
  "Compass : Direction :: Clock : ?|Time;Distance;Alarm;Hand|Mỗi dụng cụ cung cấp một loại thông tin.",
  "Transparent : Opaque :: Expand : ?|Contract;Enlarge;Grow;Extend|Hai từ trong mỗi cặp trái nghĩa.",
  "Drought : Water :: Famine : ?|Food;Rain;Heat;Soil|Tình trạng và nguồn tài nguyên bị thiếu.",
  "Prologue : Beginning :: Epilogue : ?|End;Plot;Character;Middle|Vị trí của phần dẫn nhập và phần kết.",
  "Skepticism : Doubt :: Optimism : ?|Hope;Certainty;Proof;Regret|Thái độ và cảm xúc đặc trưng. Lạc quan không hàm ý chắc chắn.",
  "Orchard : Trees :: Fleet : ?|Ships;Sailors;Waves;Ports|Một tập hợp và các thành phần cùng loại của nó.",
  "#",
  "The plan is expensive. ___, it will save money over time.|However;Therefore;Similarly;For example|Chi phí trước mắt tương phản với tiết kiệm dài hạn.",
  "Please submit the form ___ Friday at the latest.|by;since;during;while|“By” nêu hạn cuối, có bao gồm thời điểm đó.",
  "The shop closed early ___ the power failed.|because;despite;during;due to|Mất điện là nguyên nhân đóng cửa.",
  "___ the delay, the goods arrived before noon.|Despite;Although;Because;Unless|Sau chỗ trống là cụm danh từ, cần giới từ chỉ nhượng bộ.",
  "You cannot enter ___ you have a valid pass.|unless;because;whereas;despite|“Unless” nghĩa là nếu không có, diễn đạt điều kiện cần.",
  "Revenue rose, ___ profit fell as costs increased.|whereas;therefore;because;so|Hai chỉ số biến động trái chiều.",
  "The manager asked us to ___ the two offers before choosing one.|compare;ignore;withdraw;accept|Cần đối chiếu hai phương án trước khi chọn.",
  "The delivery was late. ___, the customer cancelled the order.|Consequently;Nevertheless;In contrast;Likewise|Việc hủy đơn là hệ quả của giao trễ.",
  "The trial will continue ___ the results remain positive.|as long as;in spite of;due to;regardless|“As long as” đặt điều kiện tiếp tục thử nghiệm.",
  "No decision will be made ___ the review is complete.|until;despite;during;whereas|“Not until” xác định mốc sớm nhất có thể xảy ra.",
  "The memo was revised to remove wording that readers might ___.|misinterpret;approve;request;remember|Loại bỏ cách diễn đạt có thể gây hiểu sai.",
  "The proposal is feasible in theory but difficult to ___ in practice.|implement;postpone;describe;imagine|Đối lập lý thuyết với thực thi.",
  "The report covers all branches ___ the two that opened yesterday.|except;unless;although;whereas|Ngoại trừ hai chi nhánh vừa mở.",
  "The pilot was extended to determine ___ the results could be replicated.|whether;despite;unless;whereas|Cần xác định liệu kết quả có lặp lại được hay không.",
  "The team installed a backup system ___ a failure would not interrupt service.|so that;even though;whereas;now that|Mệnh đề sau nói mục đích của việc lắp hệ thống dự phòng.",
  "#",
  "Only managers may approve refunds.|Anyone approving refunds must be a manager.;All managers approve refunds.;Managers cannot approve refunds.;Anyone may approve refunds.|“Only” giới hạn người có quyền, không buộc họ thực hiện.",
  "The office is closed on Fridays.|The office does not open on Fridays.;It opens only on Fridays.;It closes early on Fridays.;It is closed every weekday.|Đóng cửa cả ngày khác đóng sớm.",
  "At least three references are required.|Three or more are needed.;Exactly three are needed.;Up to three are needed.;More than three are needed.|“At least” bao gồm cả mốc 3 và các số lớn hơn.",
  "Not all applicants were interviewed.|At least one applicant was not interviewed.;No applicant was interviewed.;All applicants were interviewed.;Exactly one applicant was interviewed.|Phủ định “tất cả” chỉ cần một ngoại lệ.",
  "The offer is valid through Monday.|Monday is included in the offer period.;It ends before Monday.;It starts after Monday.;It lasts only on Monday.|“Through” tính cả ngày được nêu.",
  "Employees may work remotely twice a week.|Two remote days a week are permitted.;Two remote days are required.;Remote work is prohibited.;Every day must be remote.|“May” cho phép, không bắt buộc.",
  "The launch was brought forward by a week.|It was moved one week earlier.;It was delayed one week.;It lasted one week.;It was cancelled.|“Bring forward” là đưa lịch lên sớm hơn.",
  "Fewer than ten seats remain.|At most nine seats remain.;Ten or fewer seats remain.;Exactly ten seats remain.;At least nine seats remain.|Số ghế là số nguyên. Dưới 10 nghĩa là tối đa 9.",
  "The contract renews unless either party cancels.|It renews if neither party cancels.;Both parties must cancel to stop it.;It never renews.;Cancellation triggers renewal.|Không bên nào hủy là điều kiện để hợp đồng tiếp tục.",
  "No later than noon, send the file.|Send it by noon.;Send it after noon.;Send it exactly at noon.;Send it before noon only.|Đúng 12 giờ vẫn trong hạn.",
  "All but two orders were shipped.|Exactly two orders were not shipped.;Only two were shipped.;No orders were shipped.;All orders were shipped.|“All but two” loại đúng hai đơn khỏi nhóm đã gửi.",
  "Approval is necessary but not sufficient for payment.|Approval alone does not guarantee payment.;Approval guarantees payment.;Payment needs no approval.;Payment prevents approval.|Điều kiện cần vẫn chưa đủ để bảo đảm kết quả.",
  "The rate has doubled since May.|It is now twice the May rate.;It rose by two points.;It rose by 200%.;It fell by half.|Gấp đôi là tăng 100%, không phải 200%.",
  "The committee stopped short of rejecting the plan.|It did not actually reject the plan.;It formally rejected the plan.;It unanimously approved the plan.;It withdrew the plan.|“Stop short of” nghĩa là chưa đi đến hành động đó.",
  "Neither proposal was ruled out.|Both proposals remained possible.;Both were rejected.;One was rejected.;Both were accepted.|Chưa loại bỏ phương án nào không đồng nghĩa đã chấp nhận.",
  "#",
  "The library opens at nine on weekdays and at ten on Saturdays. It is closed on Sundays.|The library opens earlier on weekdays than on Saturdays.|T|Chín giờ sớm hơn mười giờ.",
  "Every order placed before noon was dispatched that day. Leo placed his order at 11 am.|Leo's order was dispatched the same day.|T|11 giờ nằm trước mốc 12 giờ, quy tắc áp dụng cho mọi đơn.",
  "The company hired ten analysts in May. Six joined the retail team.|The remaining four joined the finance team.|C|Không có thông tin về bộ phận của bốn người còn lại.",
  "The trial covered only urban clinics. No rural clinic participated.|Some rural clinics took part in the trial.|F|Đoạn văn loại trừ toàn bộ phòng khám nông thôn.",
  "At the end of last year, the northern office had more staff than the southern office. Both offices increased their headcounts this year. The southern office filled more vacancies than the northern office, but the annual report gives neither the original staffing gap nor the number of departures.|The northern office still has more staff.|C|Chưa biết mỗi bên tăng bao nhiêu nhân viên.",
  "The store refunded every defective item returned within 30 days. A customer returned a defective lamp after 12 days.|The customer did not receive a refund for the lamp.|F|Đèn lỗi được trả đúng hạn nên thuộc nhóm đã được hoàn tiền.",
  "A survey was sent to 800 clients. Of the 200 who replied, 150 preferred email.|Most respondents preferred email.|T|Mẫu số là 200 người phản hồi. 150 lớn hơn một nửa.",
  "A supplier reduced its prices in June. Sales increased in July, when a new advertising campaign also began. The supplier tracked total units sold but did not ask customers why they bought the products. No comparison was made with stores that kept the original prices.|The price reduction caused the increase in sales.|C|Trình tự thời gian không chứng minh quan hệ nhân quả.",
  "All five finalists received certificates. Two of them also received travel grants.|Every finalist received a travel grant.|F|Chỉ hai trong năm người nhận khoản hỗ trợ.",
  "A pilot ran from March through May. Staff training took place in February. Feedback was collected after the pilot ended.|Training took place before the pilot began.|T|Tháng Hai trước tháng Ba.",
  "A new policy allows staff to request up to three remote days each week. Each request needs a supervisor’s approval. HR publishes the number of requests received each month but does not report which requests were approved or how many days staff actually worked from home.|Every employee works remotely three days a week.|C|Quyền đề nghị không cho biết số ngày làm việc thực tế.",
  "The museum admitted only members on opening night. Kai attended opening night as a visitor.|Kai was a member.|T|Mọi khách được vào trong đêm khai mạc đều là thành viên.",
  "The first batch contained 30 units. All passed inspection except three, which were sent for repairs.|Exactly 28 units passed the initial inspection.|F|30 trừ 3 bằng 27, không phải 28.",
  "Both trains arrived late. The express was due at 08:00 and the local at 08:20. No actual arrival times were recorded.|The express arrived before the local.|C|Giờ dự kiến không xác định thứ tự đến khi cả hai đều trễ.",
  "No branch that missed its target received a bonus. The west branch received a bonus, although its sales fell compared with last year.|The west branch missed its target.|F|Nhận thưởng loại trừ khả năng trượt chỉ tiêu. Doanh số năm trước không phải chỉ tiêu năm nay.",
  "#",
  "The morning shift starts at 7. The afternoon shift starts six hours later. Both shifts start on the same day.|When does the afternoon shift begin?|1 pm;11 am;Noon;2 pm|7 giờ sáng cộng 6 giờ là 13 giờ.",
  "Mila submitted her application before Ben. Ben submitted before Jia. Each person applied once.|Who submitted last?|Jia;Ben;Mila;Cannot tell|Thứ tự là Mila, Ben, Jia.",
  "The branch added a second service desk in May. Average waiting time fell, but customer numbers also dropped. No further analysis was done.|Which conclusion is supported?|Waiting time decreased.;The new desk caused the decrease.;Staff worked longer.;Sales increased.|Đoạn văn xác nhận thời gian giảm, chưa tách được nguyên nhân.",
  "A firm operates two warehouses. The east warehouse stores only food. The two warehouses are East and West. A shipment of chairs is stored at one of the warehouses.|Where are the chairs stored?|West;East;Both warehouses;Neither warehouse|Ghế không phải thực phẩm nên nằm ở kho còn lại.",
  "The first bus leaves at 6 am. The next two leave at 20-minute intervals. The service then stops for repairs.|When does the third bus leave?|6:40 am;6:20 am;7:00 am;7:20 am|Từ chuyến đầu đến chuyến thứ ba có hai khoảng 20 phút.",
  "Of 60 volunteers, 35 speak French and 40 speak English. Everyone speaks at least one of these languages.|How many speak both languages?|15;20;25;35|Tổng 75 lượt đếm trùng 15 người so với 60 người thực.",
  "After the new app launched, support calls fell but chat requests rose. The company did not publish the size of either change.|What can be concluded about total calls plus chats?|The direction is unknown.;The total rose.;The total fell.;The total stayed constant.|Một kênh tăng, một kênh giảm và không có độ lớn từng thay đổi.",
  "The report ranks three stores by sales, with no ties. Oak ranks above Pine but below Elm.|Which store ranks second?|Oak;Pine;Elm;Cannot tell|Thứ tự từ cao xuống thấp là Elm, Oak, Pine.",
  "A courier delivered four parcels. The blue parcel arrived before the red one. The red arrived before both the yellow and green parcels.|Which parcel arrived first?|Blue;Green;Yellow;Red|Xanh dương trước đỏ, đỏ trước hai kiện còn lại.",
  "A research team invited customers who had renewed their subscriptions to discuss a new design. Participation was voluntary. Most interviewees praised the design, although some found the menus confusing. Customers who cancelled were not interviewed, and the team did not ask why anyone renewed.|Which statement is justified?|Most interviewees liked the design.;Most former customers liked it.;The design caused renewals.;All customers were interviewed.|Kết luận chỉ áp dụng với người được hỏi, không thể mở rộng ra toàn bộ khách hàng.",
  "A department moved part of its printing budget to training. It also secured extra funding for research, increasing its total annual budget. The amount allocated to travel remained at $20,000. The finance team has not yet reported actual spending.|What happened to travel as a share of the total budget?|It fell.;It rose.;It stayed constant.;It doubled.|Tử số không đổi, mẫu số tăng nên tỉ trọng giảm.",
  "A factory introduced training and new machinery in the same week. Output rose the next month. No comparison group was used.|What cannot be isolated from this information?|The effect of training alone;Whether output rose;When output rose;Whether machinery changed|Hai thay đổi cùng diễn ra, chưa tách được tác động riêng.",
  "All customers received an email. Only customers with overdue bills received a second reminder. Noor received the second reminder.|What follows about Noor?|Her bill was overdue.;She paid on time.;She ignored both emails.;Her account was closed.|Chỉ nhóm quá hạn nhận lời nhắc thứ hai.",
  "Every product on the clearance shelf is discounted. Some discounted products are also available online. Nothing else is known about online stock.|Which statement must be true?|All clearance items are discounted.;All discounts are online.;No clearance items are online.;Some clearance items are online.|Nhóm giảm giá trực tuyến có thể nằm ngoài kệ thanh lý.",
  "Three applicants scored above 90. Everyone who scored above 90 was invited to interview. The company may also invite other applicants.|Which is the strongest guaranteed conclusion?|At least three were invited.;Exactly three were invited.;Only high scorers were invited.;Everyone was invited.|Có ba lời mời chắc chắn, vẫn có thể có thêm.",
  "#",
  "If a device overheats, it shuts down. Device K overheated.|What follows?|K shut down.;K remained on.;K was repaired.;K caused a power cut.|Điều kiện đã xảy ra nên hệ quả bắt buộc xảy ra.",
  "Only staff with badges may enter the archive. Leo has no badge.|What follows?|Leo may not enter.;Leo may enter.;Leo is not an employee.;The archive is closed.|Không có thẻ thì thiếu điều kiện cần để vào.",
  "If a file is encrypted, it requires a password. This file requires no password.|What follows?|It is not encrypted.;It is encrypted.;It is corrupt.;It is empty.|Nếu có mã hóa thì buộc có mật khẩu. Không cần mật khẩu nên không mã hóa.",
  "If it rains, the match is cancelled. The match was cancelled.|Did it rain?|It cannot be determined.;Yes, necessarily.;No, necessarily.;Rain was impossible.|Trận đấu còn có thể bị hủy vì lý do khác.",
  "A guest may enter if and only if both an invitation and ID are presented. Ria presents both.|What follows?|Ria may enter.;Ria needs a sponsor.;Ria cannot enter.;ID alone is sufficient.|“If and only if” cho biết đủ hai giấy tờ là điều kiện đủ và cần.",
  "If a report is late, the editor is notified. If notified, the editor logs the incident. The report was late.|What must happen?|The editor logs the incident.;The report is rejected.;The editor resigns.;The report is rewritten.|Nối chuỗi trễ hạn → thông báo → ghi nhận.",
  "A permit requires training. Training requires registration. Sol has a valid permit.|What must Sol have done?|Registered;Taught a class;Paid a fee;Applied twice|Có giấy phép kéo theo đã đào tạo, mà đào tạo cần đăng ký.",
  "A discount applies only if the order exceeds $100. The order is exactly $100.|What follows?|The discount does not apply.;The discount applies.;The discount doubles.;The price is unknown.|“Exceeds” yêu cầu lớn hơn hẳn, không gồm 100.",
  "Orders ship today if stock is available and payment has cleared. Stock is available, but payment is pending. No other shipping rules are stated.|What follows about shipping today?|It cannot be determined.;It is guaranteed.;It is impossible.;It requires a refund.|Quy tắc chỉ cho điều kiện đủ. Không thỏa chưa đủ để kết luận chắc chắn không giao.",
  "If the alarm works and smoke is present, a siren sounds. Smoke is present but no siren sounds.|What must be true?|The alarm does not work.;There is no smoke.;The siren sounded.;The building is empty.|Đã có khói nhưng không có hệ quả, nên điều kiện còn lại phải sai.",
  "Either the red or blue team leads, but not both. The blue team does not lead.|Which conclusion follows?|Red leads.;Both lead.;Neither leads.;Blue leads.|Chỉ một trong hai đội dẫn đầu và xanh đã bị loại.",
  "A request is approved unless it lacks a signature. Request X is signed.|What follows?|X is approved.;X is rejected.;X is unsigned.;X needs two signatures.|Khi không rơi vào ngoại lệ thiếu chữ ký, yêu cầu được duyệt.",
  "If the server fails, both portals close. Portal A is open.|What is certain?|The server has not failed.;Both portals are open.;Portal B is closed.;A failure just occurred.|Một cổng còn mở loại trừ khả năng máy chủ đã hỏng theo quy tắc.",
  "If a contract is renewed, the fee rises. If the fee rises, the client is notified. The client was not notified.|What follows?|The contract was not renewed.;The fee rose.;The contract was renewed.;The client cancelled.|Không có thông báo nên phí không tăng và hợp đồng không được gia hạn.",
  "Access requires either a pass or an escort, and everyone must also present ID. Sam has ID and no pass. Sam is authorized to enter.|What must Sam have?|An escort;A pass;A second ID;A booking|Sam đủ điều kiện nhưng thiếu thẻ nên phải có người đi kèm.",
  "#",
  "All robins are birds. All birds in this park are tagged. Pip is a robin in this park.|What must be true?|Pip is tagged.;All birds are robins.;Pip is not a bird.;All robins live here.|Pip thuộc nhóm chim trong công viên nên có thẻ.",
  "No interns are managers. Tia is an intern.|What must be true?|Tia is not a manager.;Tia is a manager.;Tia is unpaid.;Tia manages interns.|Hai nhóm không giao nhau.",
  "Some designers are writers. All writers are readers.|What follows?|Some designers are readers.;All readers are writers.;All designers are writers.;No designer reads.|Những nhà thiết kế đồng thời là người viết đều thuộc nhóm người đọc.",
  "All red envelopes are sealed. Some sealed envelopes are blue.|Which statement is guaranteed?|Some blue envelopes are sealed.;Some red envelopes are blue.;All sealed envelopes are red.;No blue envelope is sealed.|Có phong bì vừa xanh vừa niêm phong nên đảo thứ tự hai thuộc tính được.",
  "No electric bikes use petrol. Some rental bikes are electric.|What follows?|Some rental bikes do not use petrol.;No rentals use petrol.;All rentals are electric.;All bikes use petrol.|Ít nhất nhóm xe điện cho thuê không dùng xăng.",
  "All members hold cards. Lin holds a card.|What can be inferred about Lin's membership?|It is uncertain.;Lin must be a member.;Lin cannot be a member.;Lin is the only member.|Có thẻ là điều kiện cần, chưa chắc là điều kiện đủ.",
  "Some artists are pilots. No pilots are divers.|What follows?|Some artists are not divers.;No artists are divers.;All artists are pilots.;Some pilots are divers.|Những nghệ sĩ là phi công chắc chắn không lặn. Chưa biết các nghệ sĩ khác.",
  "All editors are trained. No trained person is exempt from review.|Which is impossible?|An exempt editor;A trained editor;A trained non-editor;An exempt non-editor|Biên tập viên thuộc nhóm đã đào tạo, nhóm này không được miễn.",
  "Every oak in the garden is tall. No tall tree in the garden is newly planted.|What follows?|No garden oak is newly planted.;All tall trees are oaks.;Every oak is new.;No garden tree is tall.|Hai điều kiện nối qua thuộc tính cao.",
  "Some analysts code. Some analysts teach. No further facts are available.|Must any analyst both code and teach?|Not necessarily.;Yes, all analysts do.;Yes, at least one must.;No, it is impossible.|Hai nhóm con có thể giao nhau hoặc tách rời.",
  "All approved vendors are insured. Some insured vendors are not local.|Which claim is NOT guaranteed?|Some approved vendors are not local.;Every approved vendor is insured.;Some vendors are insured.;Some vendors are not local.|Nhà cung cấp ngoài địa phương có bảo hiểm chưa chắc đã được duyệt.",
  "Every team has at least one mentor. No mentor is a trainee. Team Z exists.|What must Team Z have?|At least one non-trainee;Only mentors;At least one trainee;No mentors|Người hướng dẫn bắt buộc có mặt và không phải học viên.",
  "No signed form is incomplete. All archived forms are signed. Form P is incomplete.|What follows?|P is not archived.;P is signed.;P is archived.;P has been approved.|Lưu trữ kéo theo đã ký và đầy đủ. P không đầy đủ nên không được lưu.",
  "Most of the 20 delegates speak Spanish. Most of the same 20 speak French.|What is the minimum number speaking both?|2;0;1;10|Mỗi nhóm tối thiểu 11 người. Có ít nhất 11 + 11 − 20 = 2 người trùng.",
  "Every box has at least one label. All labels on fragile boxes are red. Box X has a blue label that is not red.|What follows?|X is not fragile.;X has no red label.;X is fragile.;X has only one label.|Chỉ cần một nhãn không đỏ để loại trường hợp hộp dễ vỡ.",
  "#",
  "Reverse the letters of each word without changing word order.|How should RED MAP be written?|DER PAM;PAM DER;MAP RED;RED PAM|Đảo riêng RED thành DER và MAP thành PAM.",
  "Move the first letter to the end. Keep all other letters in order.|What does TRAIN become?|RAINT;NTRAI;NIART;TARIN|Chuyển T ra cuối, giữ nguyên RAIN.",
  "Sort these words alphabetically from A to Z. Coast, Coal, Coach, Coarse.|Which comes third?|Coarse;Coach;Coal;Coast|So chữ sau “Coa” theo c, l, r, s.",
  "Replace each vowel with X, then reverse the result. The vowels are A, E, I, O and U.|What is the result for NOTE?|XTXN;NXTX;ETON;XTNX|NOTE thành NXTX. Đảo lại được XTXN.",
  "Read the first letter of each word, then arrange those letters alphabetically.|What code comes from “Small Teams Build Apps”?|ABST;STBA;ABTS;BSTA|Chữ đầu là S, T, B, A. Sắp xếp được ABST.",
  "Process urgent requests before routine ones. Within each group, process earlier arrivals first. A is routine at 8, B urgent at 10, C urgent at 9.|Which is processed second?|B;A;C;Cannot tell|Nhóm khẩn theo giờ là C rồi B, sau đó mới đến A.",
  "For a three-digit code, swap the first and last digits, then subtract one from the middle digit.|What does 583 become?|375;385;573;357|Đổi thành 385, sau đó giảm 8 xuống 7.",
  "Assign A = 1, B = 2 and so on. Add the letter values.|What is the value of CAB?|6;5;7;312|C = 3, A = 1, B = 2. Cộng lại được 6.",
  "Remove letters in even positions, counting from 1. Then reverse the remaining letters.|What does MARKET become?|ERM;ERA;MRE;TKA|Giữ M, R, E rồi đảo thành ERM.",
  "If a word starts with a vowel, add Z at the front. Otherwise add Z at the end. Then remove the last letter.|What does OPEN become?|ZOPE;OPEN;ZOPEN;OPEZ|OPEN bắt đầu bằng O nên thêm Z ở đầu, sau đó bỏ N.",
  "Orders over $500 go to a supervisor. Of the rest, international orders go to team A and domestic orders go to team B.|Where should an international order of exactly $500 go?|Team A;Team B;Supervisor;Both teams|Đúng 500 không vượt ngưỡng nên xét tiếp loại quốc tế.",
  "Place J before K, L immediately after K, and M before J. Use each letter once.|Which order follows all rules?|MJKL;MJLK;JMLK;MKLJ|M trước J, J trước cụm KL nên chỉ có MJKL.",
  "In a code, each letter moves forward two places in the alphabet, wrapping after Z. Then the first and last encoded letters swap.|What does YAP become?|RCA;ACR;QBZ;CRA|Y thành A, A thành C, P thành R. Đảo hai đầu thành RCA.",
  "Keep words with exactly four letters, then select the last remaining word in the original order.|Which word is selected from “Each new idea might help us”?|help;idea;Each;might|Ba từ đủ bốn chữ là Each, idea, help. Chọn từ cuối cùng.",
  "A ticket is escalated only when it is both urgent and unresolved. Escalate every ticket meeting both criteria except duplicates. A is urgent and resolved, B is urgent and unresolved but duplicated, C is urgent and unresolved with no duplicate.|Which ticket should be escalated?|C;B;A;B and C|Loại A vì đã xử lý, B vì trùng. Chỉ còn C.",
].join("\n");
const types = [
  "Tất cả",
  "Đồng nghĩa",
  "Trái nghĩa",
  "Phép tương tự",
  "Điền từ",
  "Diễn đạt tương đương",
  "Đúng, sai, chưa rõ",
  "Đọc hiểu",
  "Điều kiện",
  "Suy luận logic",
  "Làm theo chỉ dẫn",
];
const levels = ["", "Cơ bản", "Vừa", "Khó"];
const tips = [
  "",
  "Thay từng từ vào câu. Từ nào giữ nguyên ý của người viết?",
  "Tìm trục đối lập của từ in đậm, rồi loại các từ gần nghĩa.",
  "Đọc cặp đầu như một câu ngắn rồi áp dụng cùng quan hệ, đúng thứ tự, cho cặp sau.",
  "Kiểm tra cả ngữ pháp lẫn quan hệ giữa hai vế, chẳng hạn tương phản hoặc nguyên nhân.",
  "Giữ nguyên giới hạn, thời điểm và mức độ chắc chắn. Phân biệt được phép với bắt buộc.",
  "Chỉ dùng đoạn văn. Chọn False khi có bằng chứng ngược lại, Cannot Say khi cả hai khả năng đều còn mở.",
  "Tìm câu chứa bằng chứng. Kiểm tra xem đáp án có thêm nguyên nhân hay mở rộng sang nhóm khác không.",
  "Nếu A thì B không có nghĩa nếu B thì A. Với “only if”, vế sau là điều kiện cần.",
  "Vẽ các nhóm như những vòng tròn. Kiểm tra từng từ all, some, no và tìm phản ví dụ.",
  "Viết kết quả sau mỗi thao tác. Giữ nguyên thứ tự và nhớ kiểm tra ngoại lệ.",
];
const prompts = [
  "",
  "Which word or phrase is closest in meaning to the highlighted word?",
  "Which word is opposite in meaning to the highlighted word?",
  "Which word completes the analogy?",
  "Which option best completes the sentence?",
  "Which sentence best preserves the original meaning?",
];
const tf = ["True", "False", "Cannot Say"];
const standard = raw
  .trim()
  .split(/\r?\n#\r?\n/)
  .flatMap((block, k) =>
    block.split(/\r?\n/).map((line, j) => {
      let t = k + 1,
        [text, ...rest] = line.split("|"),
        e = rest.pop(),
        q = prompts[t] || rest.shift(),
        options = rest[0],
        o = t === 6 ? tf : options.split(";"),
        a = t === 6 ? tf["TFC".indexOf(options)] : o[0];
      let passage = text
        .replace(/\*([^*]+)\*/g, "<mark>$1</mark>")
        .replace("___", '<span class="blank">_____</span>');
      let v =
        '<div class="reading ' +
        (t === 3 ? "analogy" : "") +
        '"><div class="kicker">' +
        (t === 3 ? "ANALOGY" : t <= 5 ? "SENTENCE" : t === 10 ? "INSTRUCTIONS" : "PASSAGE") +
        "</div>" +
        passage +
        "</div>";
      if (t === 6) q = "Statement: " + q;
      let h = tips[t];
      if (t === 6) h += " Xác định chính xác đối tượng và thời điểm của nhận định.";
      return { id: k * 15 + j, t, q, v, o, a, h, e, level: j < 5 ? 1 : j < 10 ? 2 : 3 };
    }),
  );
function mixed(offset) {
  let out = [];
  for (let t = 0; t < 10; t++) {
    let i = (offset + 2 * t) % 5;
    out.push(standard[15 * t + i + 5 * ((t + offset) % 3)]);
    if ((t + offset) % 2 === 0) out.push(standard[15 * t + i + 5 * ((t + offset + 1) % 3)]);
  }
  return out;
}
const sets = Array.from({ length: 5 }, (_, i) => mixed(i));

const advanced = [
 {
  "q": "If the student scores 100 marks and fails by 20 marks, what is the total number of marks for the test?",
  "v": "To pass a test, a student must score 50% of the total marks.",
  "o": [
   "120",
   "200",
   "240",
   "260"
  ],
  "a": "240",
  "e": "Thiếu 20 điểm nên điểm đậu là 100 + 20 = 120. Đây là 50% tổng điểm, vậy tổng điểm là 120 ÷ 0,5 = 240.",
  "g": 0,
  "t": 1,
  "id": 200,
  "level": 3
 },
 {
  "q": "How many cookies are still left to be baked?",
  "v": "Person 1 baked a batch of cookies for a school fundraiser. After baking 1/10th of the required number of cookies, Person 1 had to leave for a family event. Person 1’s friend Alex stepped in and baked 25% of the remaining cookies.",
  "o": [
   "1/4th of the required number of cookies",
   "3/20th of the required number of cookies",
   "13/20th of the required number of cookies",
   "27/40th of the required number of cookies"
  ],
  "a": "27/40th of the required number of cookies",
  "e": "Sau lượt đầu còn 9/10. Alex làm 25% phần còn lại, nên còn 75% × 9/10 = 27/40 số bánh ban đầu.",
  "g": 0,
  "t": 1,
  "id": 201,
  "level": 3
 },
 {
  "q": "Which statement is correct?",
  "v": "Suppose a student still needs to complete 7/9th of 75% of their work.",
  "o": [
   "Less than 50% of the work is pending.",
   "Less than 75% of the work is pending.",
   "More than 50% of the work is done.",
   "More than 75% of the work is done."
  ],
  "a": "Less than 75% of the work is pending.",
  "e": "Phần chưa làm là 7/9 × 75% = 58,33%, thấp hơn 75%. Phần đã làm chỉ chiếm 41,67%.",
  "g": 0,
  "t": 1,
  "id": 202,
  "level": 3
 },
 {
  "q": "What are the next two numbers in the following series?",
  "v": "<div class=\"seq\"><b class=\"\">5</b><b class=\"\">12</b><b class=\"\">26</b><b class=\"\">54</b><b class=\"miss\">?</b><b class=\"miss\">?</b></div>",
  "o": [
   "108, 216",
   "108, 222",
   "110, 216",
   "110, 222"
  ],
  "a": "110, 222",
  "e": "Nhân 2 rồi cộng 2 ở mỗi bước. Sau 54 là 54 × 2 + 2 = 110 rồi 110 × 2 + 2 = 222.",
  "g": 2,
  "t": 3,
  "id": 203,
  "level": 3
 },
 {
  "q": "What is the wrong number in the following series?",
  "v": "<div class=\"seq\"><b class=\"\">8</b><b class=\"\">27</b><b class=\"\">64</b><b class=\"\">125</b><b class=\"\">216</b><b class=\"\">243</b></div>",
  "o": [
   "27",
   "125",
   "216",
   "243"
  ],
  "a": "243",
  "e": "Các số đầu là lập phương liên tiếp từ 2³ đến 6³. Số tiếp theo phải là 7³ = 343, nên số sai cần chọn là 243.",
  "g": 2,
  "t": 3,
  "id": 204,
  "level": 3
 },
 {
  "q": "What is the missing number in the following sequence?",
  "v": "<div class=\"seq\"><b class=\"\">240</b><b class=\"\">240</b><b class=\"\">120</b><b class=\"miss\">?</b><b class=\"\">10</b><b class=\"\">2</b></div>",
  "o": [
   "30",
   "40",
   "50",
   "60"
  ],
  "a": "40",
  "e": "Chia lần lượt cho 1, 2, 3, 4, 5. Ô trống là 120 ÷ 3 = 40. Kiểm tra lại bằng 40 ÷ 4 = 10 và 10 ÷ 5 = 2.",
  "g": 2,
  "t": 3,
  "id": 205,
  "level": 3
 },
 {
  "q": "What is the profit or loss to the trader if he sells all the shares at today’s prices (assuming no fees or commission)?",
  "v": "The following table shows the stock prices for four companies.<div class=\"chart\"><table><tr><th>Stock</th><th>Today’s Price ($)</th><th>Yesterday’s Price ($)</th><th>Highest 1-year Price ($)</th><th>Lowest 1-year Price ($)</th></tr><tr><td>A</td><td>12</td><td>9</td><td>22</td><td>5</td></tr><tr><td>B</td><td>250</td><td>225</td><td>308</td><td>175</td></tr><tr><td>C</td><td>100</td><td>90</td><td>174</td><td>56</td></tr><tr><td>D</td><td>80</td><td>65</td><td>98</td><td>56</td></tr></table></div>An investor bought 100 shares of Stock A at the Lowest 1-year price.",
  "o": [
   "$700",
   "$800",
   "$900",
   "$1,000"
  ],
  "a": "$700",
  "e": "Cổ phiếu A có giá mua $5 và giá bán $12. Mỗi cổ phiếu lãi $7, nên 100 cổ phiếu lãi $700.",
  "g": 3,
  "t": 9,
  "id": 206,
  "level": 3
 },
 {
  "q": "What is the overall difference in points between the highest and lowest scoring students?",
  "v": "The data shown below summarizes the test results of a group of students, labelled A–G.<div class=\"chart\"><table><tr><th>Student</th><th>Physics</th><th>Chemistry</th><th>Math</th></tr><tr><td>A</td><td>85</td><td>80</td><td>75</td></tr><tr><td>B</td><td>80</td><td>85</td><td>95</td></tr><tr><td>C</td><td>90</td><td>90</td><td>90</td></tr><tr><td>D</td><td>75</td><td>70</td><td>65</td></tr><tr><td>E</td><td>60</td><td>65</td><td>85</td></tr><tr><td>F</td><td>80</td><td>75</td><td>95</td></tr><tr><td>G</td><td>65</td><td>70</td><td>75</td></tr></table></div>",
  "o": [
   "45 points",
   "51 points",
   "60 points",
   "75 points"
  ],
  "a": "60 points",
  "e": "Tổng điểm từ A đến G lần lượt là 240, 260, 270, 210, 210, 250, 210. Cao nhất là C với 270, thấp nhất là D, E và G với 210. Chênh lệch 60 điểm.",
  "g": 5,
  "t": 4,
  "id": 207,
  "level": 3
 },
 {
  "q": "Out of the following, who paid the lowest tax as a percentage of salary?",
  "v": "The table below shows the breakdown of salary and tax paid for all employees over 2019–2020.<div class=\"chart\"><table><tr><th>Employee</th><th>Salary 2019</th><th>Salary 2020</th><th>Tax 2019</th><th>Tax 2020</th></tr><tr><td>A</td><td>$1,120</td><td>$2,800</td><td>$5.60</td><td>$7.00</td></tr><tr><td>B</td><td>$2,000</td><td>$3,600</td><td>$5.00</td><td>$4.50</td></tr><tr><td>C</td><td>$2,500</td><td>$4,200</td><td>$6.25</td><td>$6.00</td></tr><tr><td>D</td><td>$3,500</td><td>$5,000</td><td>$7.00</td><td>$10.00</td></tr><tr><td>E</td><td>$5,200</td><td>$6,000</td><td>$6.25</td><td>$15.00</td></tr></table></div>",
  "o": [
   "Employee A in 2019",
   "Employee D in 2019",
   "Employee B in 2020",
   "Employee E in 2020"
  ],
  "a": "Employee B in 2020",
  "e": "Chỉ so sánh bốn lựa chọn. Lấy thuế chia lương cùng năm, ta có 0,5%, 0,2%, 0,125% và 0,25%. Thấp nhất là B năm 2020 với 4,50 ÷ 3.600 = 0,125%.",
  "g": 5,
  "t": 4,
  "id": 208,
  "level": 3
 },
 {
  "q": "What is the estimated new Sales figure for “Restaurants” in 2023?",
  "v": "The following pie chart shows the annual distribution of Sales by Company A in the year 2022.<div class=\"chart\"><svg viewBox=\"0 0 640 320\" text-anchor=\"middle\" fill=\"#192946\" font-size=\"14\"><path stroke=\"white\" stroke-width=\"2\" fill=\"#254e86\" d=\"M320 143 L320 19 A124 124 0 0 1 407.6812408671319 55.318759132868095 Z\"/><text fill=\"white\" font-weight=\"600\" x=\"352.52809175103266\" y=\"69.47023973654063\">$15,000</text><path stroke=\"white\" stroke-width=\"2\" fill=\"#d28429\" d=\"M320 143 L407.6812408671319 55.318759132868095 A124 124 0 0 1 382.00000000000006 250.38715006927038 Z\"/><text fill=\"white\" font-weight=\"600\" x=\"404.2728132167739\" y=\"159.09472633870436\">$35,000</text><path stroke=\"white\" stroke-width=\"2\" fill=\"#068879\" d=\"M320 143 L382.00000000000006 250.38715006927038 A124 124 0 0 1 196 143.00000000000006 Z\"/><text fill=\"white\" font-weight=\"600\" x=\"277.50000000000006\" y=\"221.61215932167732\">$40,000</text><path stroke=\"white\" stroke-width=\"2\" fill=\"#b53f60\" d=\"M320 143 L196 143.00000000000006 A124 124 0 0 1 212.61284993072957 81.00000000000009 Z\"/><text fill=\"white\" font-weight=\"600\" x=\"237.8963047654292\" y=\"126.00038116628576\">$10,000</text><path stroke=\"white\" stroke-width=\"2\" fill=\"#6353c9\" d=\"M320 143 L212.61284993072957 81.00000000000009 A124 124 0 0 1 319.9999999999999 19 Z\"/><text fill=\"white\" font-weight=\"600\" x=\"277.4999999999999\" y=\"74.38784067832277\">$20,000</text><g transform=\"translate(80 300)\"><text>Cinemas</text><circle cx=\"-40\" cy=\"-5\" r=\"6\" fill=\"#254e86\"/></g><g transform=\"translate(200 300)\"><text>Restaurants</text><circle cx=\"-56\" cy=\"-5\" r=\"6\" fill=\"#d28429\"/></g><g transform=\"translate(320 300)\"><text>Pubs</text><circle cx=\"-28\" cy=\"-5\" r=\"6\" fill=\"#068879\"/></g><g transform=\"translate(440 300)\"><text>Café</text><circle cx=\"-28\" cy=\"-5\" r=\"6\" fill=\"#b53f60\"/></g><g transform=\"translate(560 300)\"><text>Salons</text><circle cx=\"-36\" cy=\"-5\" r=\"6\" fill=\"#6353c9\"/></g></svg></div>Company A plans to increase its sales in the “Restaurants” category by 20% in 2023.",
  "o": [
   "$30,000",
   "$38,000",
   "$42,000",
   "$55,000"
  ],
  "a": "$42,000",
  "e": "Restaurants đạt $35.000. Tăng thêm 20% tương ứng $7.000, đưa doanh số lên $42.000.",
  "g": 4,
  "t": 5,
  "id": 209,
  "level": 3
 },
 {
  "q": "What percentage of age groups has more than a 2:1 female to male ratio?",
  "v": "The figure below depicts the customer analysis based on gender and age groups for a company.<div class=\"chart\"><svg viewBox=\"0 0 640 280\" text-anchor=\"middle\" fill=\"#192946\" font-size=\"14\"><text x=\"47\" y=\"229\">18–24</text><rect x=\"18\" y=\"183.9\" width=\"26\" height=\"23.099999999999998\" rx=\"3\" fill=\"#254e86\"/><text font-size=\"13\" x=\"31\" y=\"175.9\">14%</text><rect x=\"50\" y=\"65.1\" width=\"26\" height=\"141.9\" rx=\"3\" fill=\"#d28429\"/><text font-size=\"13\" x=\"63\" y=\"57.099999999999994\">86%</text><text x=\"125\" y=\"229\">25–29</text><rect x=\"96\" y=\"177.3\" width=\"26\" height=\"29.7\" rx=\"3\" fill=\"#254e86\"/><text font-size=\"13\" x=\"109\" y=\"169.3\">18%</text><rect x=\"128\" y=\"71.70000000000002\" width=\"26\" height=\"135.29999999999998\" rx=\"3\" fill=\"#d28429\"/><text font-size=\"13\" x=\"141\" y=\"63.70000000000002\">82%</text><text x=\"203\" y=\"229\">30–34</text><rect x=\"174\" y=\"86.55000000000001\" width=\"26\" height=\"120.44999999999999\" rx=\"3\" fill=\"#254e86\"/><text font-size=\"13\" x=\"187\" y=\"78.55000000000001\">73%</text><rect x=\"206\" y=\"162.45\" width=\"26\" height=\"44.55\" rx=\"3\" fill=\"#d28429\"/><text font-size=\"13\" x=\"219\" y=\"154.45\">27%</text><text x=\"281\" y=\"229\">35–39</text><rect x=\"252\" y=\"126.15\" width=\"26\" height=\"80.85\" rx=\"3\" fill=\"#254e86\"/><text font-size=\"13\" x=\"265\" y=\"118.15\">49%</text><rect x=\"284\" y=\"122.85000000000001\" width=\"26\" height=\"84.14999999999999\" rx=\"3\" fill=\"#d28429\"/><text font-size=\"13\" x=\"297\" y=\"114.85000000000001\">51%</text><text x=\"359\" y=\"229\">40–44</text><rect x=\"330\" y=\"152.55\" width=\"26\" height=\"54.449999999999996\" rx=\"3\" fill=\"#254e86\"/><text font-size=\"13\" x=\"343\" y=\"144.55\">33%</text><rect x=\"362\" y=\"96.45\" width=\"26\" height=\"110.55\" rx=\"3\" fill=\"#d28429\"/><text font-size=\"13\" x=\"375\" y=\"88.45\">67%</text><text x=\"437\" y=\"229\">45–49</text><rect x=\"408\" y=\"42\" width=\"26\" height=\"165\" rx=\"3\" fill=\"#254e86\"/><text font-size=\"13\" x=\"421\" y=\"34\">100%</text><rect x=\"440\" y=\"207\" width=\"26\" height=\"0\" rx=\"3\" fill=\"#d28429\"/><text font-size=\"13\" x=\"453\" y=\"199\">0%</text><text x=\"515\" y=\"229\">50–54</text><rect x=\"486\" y=\"42\" width=\"26\" height=\"165\" rx=\"3\" fill=\"#254e86\"/><text font-size=\"13\" x=\"499\" y=\"34\">100%</text><rect x=\"518\" y=\"207\" width=\"26\" height=\"0\" rx=\"3\" fill=\"#d28429\"/><text font-size=\"13\" x=\"531\" y=\"199\">0%</text><text x=\"593\" y=\"229\">54–59</text><rect x=\"564\" y=\"42\" width=\"26\" height=\"165\" rx=\"3\" fill=\"#254e86\"/><text font-size=\"13\" x=\"577\" y=\"34\">100%</text><rect x=\"596\" y=\"207\" width=\"26\" height=\"0\" rx=\"3\" fill=\"#d28429\"/><text font-size=\"13\" x=\"609\" y=\"199\">0%</text><g transform=\"translate(266 262)\"><text>Male</text><circle cx=\"-28\" cy=\"-5\" r=\"6\" fill=\"#254e86\"/></g><g transform=\"translate(374 262)\"><text>Female</text><circle cx=\"-36\" cy=\"-5\" r=\"6\" fill=\"#d28429\"/></g></svg></div>",
  "o": [
   "12.5%",
   "37.5%",
   "50%",
   "62.5%"
  ],
  "a": "37.5%",
  "e": "Dùng tỷ lệ hiển thị, so sánh nữ > 2 × nam. Ba nhóm thỏa mãn là 18–24, 25–29 và 40–44. Nhóm 40–44 có 67% > 2 × 33%. Vậy 3/8 = 37,5%.",
  "g": 4,
  "t": 5,
  "id": 210,
  "level": 3
 },
 {
  "q": "What is the total dividend amount in Year 1 for Company Y?",
  "v": "The dividend per share of three companies is as follows.<div class=\"chart\"><svg viewBox=\"0 0 640 315\" text-anchor=\"middle\" fill=\"#192946\" font-size=\"14\"><polygon fill=\"#254e86\" points=\"50,245 50,220 320,195 590,170 590,245\"/><polygon fill=\"#d28429\" points=\"50,220 50,170 320,95 590,107.5 590,170 320,195\"/><polygon fill=\"#068879\" points=\"50,170 50,145 320,45 590,45 590,107.5 320,95\"/><text x=\"27\" y=\"250\">0</text><text x=\"27\" y=\"175\">3</text><text x=\"27\" y=\"100\">6</text><text x=\"27\" y=\"25\">9</text><text x=\"85\" y=\"268\">Year 1</text><text fill=\"white\" x=\"85\" y=\"237.5\">$1.0</text><text fill=\"white\" x=\"85\" y=\"200\">$2.0</text><text fill=\"white\" x=\"85\" y=\"162.5\">$1.0</text><text x=\"320\" y=\"268\">Year 2</text><text fill=\"white\" x=\"320\" y=\"225\">$2.0</text><text fill=\"white\" x=\"320\" y=\"150\">$4.0</text><text fill=\"white\" x=\"320\" y=\"75\">$2.0</text><text x=\"555\" y=\"268\">Year 3</text><text fill=\"white\" x=\"555\" y=\"212.5\">$3.0</text><text fill=\"white\" x=\"555\" y=\"143.75\">$2.5</text><text fill=\"white\" x=\"555\" y=\"81.25\">$2.5</text><g transform=\"translate(230 298)\"><text>X</text><circle cx=\"-16\" cy=\"-5\" r=\"6\" fill=\"#254e86\"/></g><g transform=\"translate(320 298)\"><text>Y</text><circle cx=\"-16\" cy=\"-5\" r=\"6\" fill=\"#d28429\"/></g><g transform=\"translate(410 298)\"><text>Z</text><circle cx=\"-16\" cy=\"-5\" r=\"6\" fill=\"#068879\"/></g></svg></div>The number of shares in Company Y was 10,000.",
  "o": [
   "10,000",
   "15,000",
   "20,000",
   "25,000"
  ],
  "a": "20,000",
  "e": "Đọc riêng dải Y ở năm 1. Cổ tức là $2 mỗi cổ phiếu, nên tổng cổ tức là 10.000 × $2 = $20.000.",
  "g": 3,
  "t": 9,
  "id": 211,
  "level": 3
 },
 {
  "q": "What should have been the Dividend per Shareholder in 2017, assuming the number of shareholders has remained unchanged during the period 2017–2020?",
  "v": "The table below shows a company’s Manufacturing Cost, Overhead, Total Sales, Profit, and Dividend per Shareholder over 4 years. Assume the relationships among Manufacturing Cost, Overhead, Total Sales, Profit, and Dividend per Shareholder remain the same over the years.<div class=\"chart\"><table><tr><th>Year</th><th>Manufacturing cost</th><th>Overhead</th><th>Total sales</th><th>Profit</th><th>Dividend / shareholder</th></tr><tr><td>2017</td><td>$10,000</td><td>$3,000</td><td>$20,000</td><td>$7,000</td><td>?</td></tr><tr><td>2018</td><td>$15,000</td><td>$4,500</td><td>$35,000</td><td>$15,500</td><td>$44.29</td></tr><tr><td>2019</td><td>$5,000</td><td>$1,500</td><td>$15,000</td><td>$8,500</td><td>$24.29</td></tr><tr><td>2020</td><td>$25,000</td><td>$7,500</td><td>$50,000</td><td>$17,500</td><td>$50.00</td></tr></table></div>",
  "o": [
   "$17.45",
   "$19.50",
   "$20.00",
   "$25.00"
  ],
  "a": "$20.00",
  "e": "Dùng năm 2020 để tránh sai số làm tròn. Lợi nhuận 2017 bằng 7.000 ÷ 17.500 = 40% năm 2020. Cổ tức mỗi người cũng bằng 40% × $50 = $20.",
  "g": 3,
  "t": 9,
  "id": 212,
  "level": 3
 },
 {
  "q": "An investor buys 550 shares at $11, then sells them for $14 each. A 2% fee applies to both transactions. What is the net gain?",
  "v": "",
  "o": [
   "$1375",
   "$1650",
   "$1496",
   "$1617"
  ],
  "a": "$1375",
  "g": 3,
  "t": 9,
  "e": "Chênh lệch giá tạo $1650. Tổng phí mua và bán là 2% × 550 × (11 + 14) = $275.",
  "id": 213,
  "level": 3
 },
 {
  "q": "In how many days can 10 people make 10 units of the product if each of them works 10 hours per day?",
  "v": "Fifteen people working 5 hours per day can make 30 units of a product in 10 days. Assume that all other factors remain constant, and people of the same efficiency are used to make the same products.",
  "o": [
   "2.5 days",
   "7.5 days",
   "12 days",
   "26 days"
  ],
  "a": "2.5 days",
  "e": "30 sản phẩm cần 15 × 5 × 10 = 750 giờ công. 10 sản phẩm cần 250 giờ công. Mỗi ngày nhóm mới làm 100 giờ công, nên cần 250 ÷ 100 = 2,5 ngày.",
  "g": 1,
  "t": 8,
  "id": 214,
  "level": 3
 },
 {
  "q": "A $2200 order receives a 5% trade discount. A 10% service fee applies to the discounted price. What is the final invoice?",
  "v": "",
  "o": [
   "$2299.00",
   "$2310.00",
   "$2090.00",
   "$2420.00"
  ],
  "a": "$2299.00",
  "g": 0,
  "t": 1,
  "e": "Sau giảm còn $2090. Nhân tiếp 1,10 để được $2299.00.",
  "id": 215,
  "level": 3
 },
 {
  "q": "The last assessment counts twice as much as either of the others. What is the difference between the highest and lowest weighted averages?",
  "v": "<div class=\"scrollData\"><table><tr><th>Team</th><th>First</th><th>Second</th><th>Last</th></tr><tr><td>A</td><td>61</td><td>61</td><td>50</td></tr><tr><td>B</td><td>50</td><td>50</td><td>72</td></tr><tr><td>C</td><td>61</td><td>50</td><td>61</td></tr></table></div>",
  "o": [
   "5.5",
   "11",
   "22",
   "2.75"
  ],
  "a": "5.5",
  "g": 5,
  "t": 4,
  "e": "Điểm trung bình có trọng số của A, B, C lần lượt là 55.5, 61, 58.25. Lấy cao nhất trừ thấp nhất.",
  "id": 216,
  "level": 3
 },
 {
  "q": "What percentage of age-groups has more male customers than female customers?",
  "v": "The figure below depicts a company’s customer analysis based on gender and age group.<div class=\"chart\"><svg viewBox=\"0 0 640 280\" text-anchor=\"middle\" fill=\"#192946\" font-size=\"14\"><text x=\"47\" y=\"229\">18–24</text><rect x=\"18\" y=\"183.9\" width=\"26\" height=\"23.099999999999998\" rx=\"3\" fill=\"#254e86\"/><text font-size=\"13\" x=\"31\" y=\"175.9\">14%</text><rect x=\"50\" y=\"65.1\" width=\"26\" height=\"141.9\" rx=\"3\" fill=\"#d28429\"/><text font-size=\"13\" x=\"63\" y=\"57.099999999999994\">86%</text><text x=\"125\" y=\"229\">25–29</text><rect x=\"96\" y=\"177.3\" width=\"26\" height=\"29.7\" rx=\"3\" fill=\"#254e86\"/><text font-size=\"13\" x=\"109\" y=\"169.3\">18%</text><rect x=\"128\" y=\"71.70000000000002\" width=\"26\" height=\"135.29999999999998\" rx=\"3\" fill=\"#d28429\"/><text font-size=\"13\" x=\"141\" y=\"63.70000000000002\">82%</text><text x=\"203\" y=\"229\">30–34</text><rect x=\"174\" y=\"86.55000000000001\" width=\"26\" height=\"120.44999999999999\" rx=\"3\" fill=\"#254e86\"/><text font-size=\"13\" x=\"187\" y=\"78.55000000000001\">73%</text><rect x=\"206\" y=\"162.45\" width=\"26\" height=\"44.55\" rx=\"3\" fill=\"#d28429\"/><text font-size=\"13\" x=\"219\" y=\"154.45\">27%</text><text x=\"281\" y=\"229\">35–39</text><rect x=\"252\" y=\"126.15\" width=\"26\" height=\"80.85\" rx=\"3\" fill=\"#254e86\"/><text font-size=\"13\" x=\"265\" y=\"118.15\">49%</text><rect x=\"284\" y=\"122.85000000000001\" width=\"26\" height=\"84.14999999999999\" rx=\"3\" fill=\"#d28429\"/><text font-size=\"13\" x=\"297\" y=\"114.85000000000001\">51%</text><text x=\"359\" y=\"229\">40–44</text><rect x=\"330\" y=\"152.55\" width=\"26\" height=\"54.449999999999996\" rx=\"3\" fill=\"#254e86\"/><text font-size=\"13\" x=\"343\" y=\"144.55\">33%</text><rect x=\"362\" y=\"96.45\" width=\"26\" height=\"110.55\" rx=\"3\" fill=\"#d28429\"/><text font-size=\"13\" x=\"375\" y=\"88.45\">67%</text><text x=\"437\" y=\"229\">45–49</text><rect x=\"408\" y=\"42\" width=\"26\" height=\"165\" rx=\"3\" fill=\"#254e86\"/><text font-size=\"13\" x=\"421\" y=\"34\">100%</text><rect x=\"440\" y=\"207\" width=\"26\" height=\"0\" rx=\"3\" fill=\"#d28429\"/><text font-size=\"13\" x=\"453\" y=\"199\">0%</text><text x=\"515\" y=\"229\">50–54</text><rect x=\"486\" y=\"42\" width=\"26\" height=\"165\" rx=\"3\" fill=\"#254e86\"/><text font-size=\"13\" x=\"499\" y=\"34\">100%</text><rect x=\"518\" y=\"207\" width=\"26\" height=\"0\" rx=\"3\" fill=\"#d28429\"/><text font-size=\"13\" x=\"531\" y=\"199\">0%</text><text x=\"593\" y=\"229\">54–59</text><rect x=\"564\" y=\"42\" width=\"26\" height=\"165\" rx=\"3\" fill=\"#254e86\"/><text font-size=\"13\" x=\"577\" y=\"34\">100%</text><rect x=\"596\" y=\"207\" width=\"26\" height=\"0\" rx=\"3\" fill=\"#d28429\"/><text font-size=\"13\" x=\"609\" y=\"199\">0%</text><g transform=\"translate(266 262)\"><text>Male</text><circle cx=\"-28\" cy=\"-5\" r=\"6\" fill=\"#254e86\"/></g><g transform=\"translate(374 262)\"><text>Female</text><circle cx=\"-36\" cy=\"-5\" r=\"6\" fill=\"#d28429\"/></g></svg></div>",
  "o": [
   "37.5%",
   "40%",
   "50%",
   "62.5%"
  ],
  "a": "50%",
  "e": "Có 4 nhóm nam trên 50%, gồm 30–34 và ba nhóm cuối. Tỉ lệ nhóm thỏa điều kiện là 4 ÷ 8 = 50%.",
  "g": 4,
  "t": 5,
  "id": 217,
  "level": 3
 },
 {
  "q": "The chart shows monthly costs in thousands of dollars. If April costs drop by 15% in May, how far below March will May be, in thousands?",
  "v": "<div class=\"vBars\"><div>Jan<i style=\"width:54%\"></i>198</div><div>Feb<i style=\"width:39%\"></i>143</div><div>Mar<i style=\"width:60%\"></i>220</div><div>Apr<i style=\"width:60%\"></i>220</div></div>",
  "o": [
   "33",
   "55",
   "22",
   "44"
  ],
  "a": "33",
  "g": 4,
  "t": 5,
  "e": "Tháng 5 là 220 × 85% = 187 nghìn. Tháng 3 là 220, chênh 33 nghìn.",
  "id": 218,
  "level": 3
 },
 {
  "q": "What is the next number in the following sequence?",
  "v": "<div class=\"seq\"><b class=\"\">25</b><b class=\"\">49</b><b class=\"\">97</b><b class=\"miss\">?</b></div>",
  "o": [
   "124",
   "139",
   "171",
   "193"
  ],
  "a": "193",
  "e": "Mỗi số bằng số trước nhân 2 rồi trừ 1. Ta có 25 × 2 − 1 = 49, 49 × 2 − 1 = 97 và 97 × 2 − 1 = 193.",
  "g": 2,
  "t": 3,
  "id": 219,
  "level": 3
 },
 {
  "q": "Which value replaces the question mark?",
  "v": "<div class=\"series\">11 · 33 · 13 · 35 · 15 · ? · 17 · 39</div>",
  "o": [
   "37",
   "35",
   "39",
   "41"
  ],
  "a": "37",
  "g": 2,
  "t": 3,
  "e": "Dãy lẻ tăng 2 mỗi lần. Dãy chẵn đi từ 33 đến 35, rồi tăng thêm 2 và 2. Số cần điền là 37.",
  "id": 220,
  "level": 3
 },
 {
  "q": "Two scanners take 33 and 66 minutes respectively to process a batch alone. They work together for 11 minutes. How many more minutes does the faster scanner need to finish alone?",
  "v": "",
  "o": [
   "16.5",
   "11",
   "22",
   "33"
  ],
  "a": "16.5",
  "g": 1,
  "t": 8,
  "e": "Tổng tốc độ bằng 1/22 lô/phút. Hai máy xử lý nửa lô trong 11 phút. Máy nhanh cần thêm 16.5 phút.",
  "id": 221,
  "level": 3
 },
 {
  "q": "The table shows output and rejected units for three sites. Site A had 11 more accepted units than were needed. How many accepted units did the other sites produce together?",
  "v": "<div class=\"scrollData\"><table><tr><th>Site</th><th>Output</th><th>Rejected</th></tr><tr><td>A</td><td>990</td><td>22</td></tr><tr><td>B</td><td>770</td><td>11</td></tr><tr><td>C</td><td>550</td><td>22</td></tr></table></div>",
  "o": [
   "1287",
   "1320",
   "1243",
   "1276"
  ],
  "a": "1287",
  "g": 5,
  "t": 4,
  "e": "B và C đạt (770 − 11) + (550 − 22) = 1287. Phần dư của A không liên quan.",
  "id": 222,
  "level": 3
 },
 {
  "q": "After 5% of a shipment was inspected, a second team checked 40% of the remaining items. How many of 5500 items are still unchecked?",
  "v": "",
  "o": [
   "3135",
   "1045",
   "2090",
   "5225"
  ],
  "a": "3135",
  "g": 0,
  "t": 1,
  "e": "Còn 95% sau lượt đầu. Giữ lại 60% phần đó, được 3135 món.",
  "id": 223,
  "level": 3
 },
 {
  "q": "After 10% of a shipment was inspected, a second team checked 40% of the remaining items. How many of 6000 items are still unchecked?",
  "v": "",
  "o": [
   "3240",
   "1080",
   "2160",
   "5400"
  ],
  "a": "3240",
  "g": 0,
  "t": 1,
  "e": "Còn 90% sau lượt đầu. Giữ lại 60% phần đó, được 3240 món.",
  "id": 224,
  "level": 3
 },
 {
  "q": "How much must Team A improve its last score to tie Team B if the last assessment carries three times the weight of each earlier one? Round to two decimals.",
  "v": "<div class=\"scrollData\"><table><tr><th>Team</th><th>First</th><th>Second</th><th>Last</th></tr><tr><td>A</td><td>62</td><td>62</td><td>50</td></tr><tr><td>B</td><td>50</td><td>50</td><td>74</td></tr><tr><td>C</td><td>62</td><td>50</td><td>62</td></tr></table></div>",
  "o": [
   "16.00",
   "12.00",
   "24.00",
   "8.00"
  ],
  "a": "16.00",
  "g": 5,
  "t": 4,
  "e": "So sánh tổng có trọng số trước khi chia. B hơn A đúng 48 điểm. Mỗi điểm tăng ở bài cuối bù được 3 điểm, nên cần tăng 48 ÷ 3.",
  "id": 225,
  "level": 3
 },
 {
  "q": "A driver covers the first 36 km at 12 km/h and the next 36 km at 36 km/h. Including a 30-minute stop, what is the average speed in km/h?",
  "v": "",
  "o": [
   "16.00",
   "24.00",
   "18.00",
   "15.00"
  ],
  "a": "16.00",
  "g": 1,
  "t": 8,
  "e": "Thời gian di chuyển là 3 + 1 giờ. Tính cả nghỉ, lấy 72 km chia cho 4,5 giờ rồi làm tròn hai chữ số.",
  "id": 226,
  "level": 3
 },
 {
  "q": "An event has fixed costs of $1440. Tickets sell for $18. The booking platform keeps $2 per ticket and supplies cost $4 per guest. How many tickets must be sold to make a profit of at least $289?",
  "v": "",
  "o": [
   "145",
   "144",
   "120",
   "168"
  ],
  "a": "145",
  "g": 3,
  "t": 9,
  "e": "Mỗi vé đóng góp $12. Lấy (1440 + 289) ÷ 12 rồi làm tròn lên đến vé nguyên, được 145.",
  "id": 227,
  "level": 3
 },
 {
  "q": "Two scanners take 36 and 72 minutes respectively to process a batch alone. They work together for 12 minutes. How many more minutes does the faster scanner need to finish alone?",
  "v": "",
  "o": [
   "18",
   "12",
   "24",
   "36"
  ],
  "a": "18",
  "g": 1,
  "t": 8,
  "e": "Tổng tốc độ bằng 1/24 lô/phút. Hai máy xử lý nửa lô trong 12 phút. Máy nhanh cần thêm 18 phút.",
  "id": 228,
  "level": 3
 },
 {
  "q": "The bars show monthly sign-ups. What percentage increase from March to April would have been needed to reach a four-month average of 132 sign-ups?",
  "v": "<div class=\"vBars\"><div>Jan<i style=\"width:34.285714285714285%\"></i>96</div><div>Feb<i style=\"width:47.142857142857146%\"></i>132</div><div>Mar<i style=\"width:42.857142857142854%\"></i>120</div><div>Apr<i style=\"width:60%\"></i>168</div></div>",
  "o": [
   "50%",
   "40%",
   "25%",
   "60%"
  ],
  "a": "50%",
  "g": 4,
  "t": 5,
  "e": "Cần tổng 528 người. Ba tháng đầu có 348 người nên tháng 4 cần 180, cao hơn tháng 3 đúng 50%.",
  "id": 229,
  "level": 3
 },
 {
  "q": "The ratio of adults to children in a hall is 3:5. After 24 adults arrive and 12 children leave, the ratio becomes 5:4. How many people were there initially?",
  "v": "",
  "o": [
   "96",
   "108",
   "84",
   "120"
  ],
  "a": "96",
  "g": 0,
  "t": 1,
  "e": "Gọi mỗi phần ban đầu là a. Ta có 4(3a + 24) = 5(5a − 12), suy ra a = 12. Tổng ban đầu bằng 8a.",
  "id": 230,
  "level": 3
 },
 {
  "q": "The chart shows monthly costs in thousands of dollars. If April costs drop by 15% in May, how far below March will May be, in thousands?",
  "v": "<div class=\"vBars\"><div>Jan<i style=\"width:54%\"></i>216</div><div>Feb<i style=\"width:39%\"></i>156</div><div>Mar<i style=\"width:60%\"></i>240</div><div>Apr<i style=\"width:60%\"></i>240</div></div>",
  "o": [
   "36",
   "60",
   "24",
   "48"
  ],
  "a": "36",
  "g": 4,
  "t": 5,
  "e": "Tháng 5 là 240 × 85% = 204 nghìn. Tháng 3 là 240, chênh 36 nghìn.",
  "id": 231,
  "level": 3
 },
 {
  "q": "Which number is incorrect in this sequence?",
  "v": "<div class=\"series\">12 · 13 · 15 · 18 · 22 · 27 · 33 · 40 · 43 · 57 · 67</div>",
  "o": [
   "43",
   "22",
   "33",
   "67"
  ],
  "a": "43",
  "g": 2,
  "t": 3,
  "e": "Các số hạng tăng lần lượt 1, 2, 3, 4, 5… Vị trí thứ 9 phải bằng 12+36 = 48.",
  "id": 232,
  "level": 3
 },
 {
  "q": "Which pair completes the sequence?",
  "v": "<div class=\"series\">12, 47, 186, 741, ?, ?</div>",
  "o": [
   "2960, 11835",
   "2959, 11831",
   "2961, 11839",
   "2960, 11836"
  ],
  "a": "2960, 11835",
  "g": 2,
  "t": 3,
  "e": "Nhân số trước với 4 rồi trừ lần lượt 1, 2, 3, 4, 5. Hai số còn thiếu là 2960 và 11835.",
  "id": 233,
  "level": 3
 },
 {
  "q": "The table shows output and rejected units for three sites. Site A had 12 more accepted units than were needed. How many accepted units did the other sites produce together?",
  "v": "<div class=\"scrollData\"><table><tr><th>Site</th><th>Output</th><th>Rejected</th></tr><tr><td>A</td><td>1080</td><td>24</td></tr><tr><td>B</td><td>840</td><td>12</td></tr><tr><td>C</td><td>600</td><td>24</td></tr></table></div>",
  "o": [
   "1404",
   "1440",
   "1356",
   "1392"
  ],
  "a": "1404",
  "g": 5,
  "t": 4,
  "e": "B và C đạt (840 − 12) + (600 − 24) = 1404. Phần dư của A không liên quan.",
  "id": 234,
  "level": 3
 },
 {
  "q": "East refunds each return in full. If costs are 75% of net sales, what is its profit?",
  "v": "<div class=\"scrollData\"><table><tr><th>Unit</th><th>Orders</th><th>Returns</th><th>Unit price</th></tr><tr><td>East</td><td>1200</td><td>48</td><td>$4</td></tr><tr><td>West</td><td>1080</td><td>36</td><td>$5</td></tr><tr><td>South</td><td>1020</td><td>84</td><td>$6</td></tr></table></div>",
  "o": [
   "1152",
   "1200",
   "3456",
   "4608"
  ],
  "a": "1152",
  "g": 3,
  "t": 9,
  "e": "Bán ròng 1152 đơn × $4 = $4608. Lợi nhuận còn 25% doanh thu ròng.",
  "id": 235,
  "level": 3
 },
 {
  "q": "An investor buys 650 shares at $13, then sells them for $18 each. A 2% fee applies to both transactions. What is the net gain?",
  "v": "",
  "o": [
   "$2847",
   "$3250",
   "$3016",
   "$3185"
  ],
  "a": "$2847",
  "g": 3,
  "t": 9,
  "e": "Chênh lệch giá tạo $3250. Tổng phí mua và bán là 2% × 650 × (13 + 18) = $403.",
  "id": 236,
  "level": 3
 },
 {
  "q": "If all returns are refunded, how much more net revenue does West earn than East?",
  "v": "<div class=\"scrollData\"><table><tr><th>Unit</th><th>Orders</th><th>Returns</th><th>Unit price</th></tr><tr><td>East</td><td>1300</td><td>52</td><td>$5</td></tr><tr><td>West</td><td>1170</td><td>39</td><td>$6</td></tr><tr><td>South</td><td>1105</td><td>91</td><td>$7</td></tr></table></div>",
  "o": [
   "$546",
   "$572",
   "$1131",
   "$1248"
  ],
  "a": "$546",
  "g": 3,
  "t": 9,
  "e": "West bán ròng 1131 đơn, East 1248 đơn. Chênh lệch doanh thu bằng 1131 × 6 − 1248 × 5.",
  "id": 237,
  "level": 3
 },
 {
  "q": "A crew of 13 packs 312 boxes in 6 hours. With productivity per worker 25% higher, how long will 11 workers need to pack 550 boxes?",
  "v": "",
  "o": [
   "10 hours",
   "12.5 hours",
   "15 hours",
   "8 hours"
  ],
  "a": "10 hours",
  "g": 1,
  "t": 8,
  "e": "Mỗi người đóng 4 hộp/giờ, tăng 25% thành 5. Lấy 550 chia cho 55 hộp/giờ.",
  "id": 238,
  "level": 3
 },
 {
  "q": "A price was raised by 25% and then reduced by 15%. The resulting price is $1105. What was the original price?",
  "v": "",
  "o": [
   "$1040",
   "$1300",
   "$975",
   "$1625"
  ],
  "a": "$1040",
  "g": 0,
  "t": 1,
  "e": "Chia giá cuối cho 85% được $1300. Chia tiếp cho 1,25 thu được $1040.",
  "id": 239,
  "level": 3
 },
 {
  "q": "A pump fills a tank in 26 minutes. An open drain empties it in 78 minutes. Starting half full with both running, how many minutes until the tank is full?",
  "v": "",
  "o": [
   "19.5",
   "39",
   "13",
   "26"
  ],
  "a": "19.5",
  "g": 1,
  "t": 8,
  "e": "Mỗi phút tăng 1/26 − 1/78 = 1/39 bể. Còn nửa bể nên cần 19.5 phút.",
  "id": 240,
  "level": 3
 },
 {
  "q": "A quality target allows no more than 2% rejects per site. Keeping total output fixed, how many rejected units at site C must be repaired to meet the target?",
  "v": "<div class=\"scrollData\"><table><tr><th>Site</th><th>Output</th><th>Rejected</th></tr><tr><td>A</td><td>1170</td><td>26</td></tr><tr><td>B</td><td>910</td><td>13</td></tr><tr><td>C</td><td>650</td><td>26</td></tr></table></div>",
  "o": [
   "13",
   "26",
   "39",
   "52"
  ],
  "a": "13",
  "g": 5,
  "t": 4,
  "e": "C được phép có 2% × 650 = 13 sản phẩm lỗi. Trong 26 sản phẩm lỗi hiện tại phải sửa ít nhất 13.",
  "id": 241,
  "level": 3
 },
 {
  "q": "Which pair of numbers completes the pattern?",
  "v": "<div class=\"series\">5 · 13 · 10 · 26 · 15 · ? · 20 · ?</div>",
  "o": [
   "52, 104",
   "78, 130",
   "52, 91",
   "39, 104"
  ],
  "a": "52, 104",
  "g": 2,
  "t": 3,
  "e": "Các vị trí lẻ tăng đều 5 đơn vị. Các vị trí chẵn lần lượt là 13, 26, 52, 104, mỗi lần gấp đôi.",
  "id": 242,
  "level": 3
 },
 {
  "q": "Which value replaces the question mark?",
  "v": "<div class=\"series\">13 · 65 · 15 · 67 · 17 · ? · 19 · 71</div>",
  "o": [
   "69",
   "67",
   "71",
   "73"
  ],
  "a": "69",
  "g": 2,
  "t": 3,
  "e": "Dãy lẻ tăng 2 mỗi lần. Dãy chẵn đi từ 65 đến 67, rồi tăng thêm 2 và 2. Số cần điền là 69.",
  "id": 243,
  "level": 3
 },
 {
  "q": "A $2600 order receives a 15% trade discount. A 10% service fee applies to the discounted price. What is the final invoice?",
  "v": "",
  "o": [
   "$2431.00",
   "$2470.00",
   "$2210.00",
   "$2860.00"
  ],
  "a": "$2431.00",
  "g": 0,
  "t": 1,
  "e": "Sau giảm còn $2210. Nhân tiếp 1,10 để được $2431.00.",
  "id": 244,
  "level": 3
 },
 {
  "q": "The last assessment counts twice as much as either of the others. What is the difference between the highest and lowest weighted averages?",
  "v": "<div class=\"scrollData\"><table><tr><th>Team</th><th>First</th><th>Second</th><th>Last</th></tr><tr><td>A</td><td>63</td><td>63</td><td>50</td></tr><tr><td>B</td><td>50</td><td>50</td><td>76</td></tr><tr><td>C</td><td>63</td><td>50</td><td>63</td></tr></table></div>",
  "o": [
   "6.5",
   "13",
   "26",
   "3.25"
  ],
  "a": "6.5",
  "g": 5,
  "t": 4,
  "e": "Điểm trung bình có trọng số của A, B, C lần lượt là 56.5, 63, 59.75. Lấy cao nhất trừ thấp nhất.",
  "id": 245,
  "level": 3
 },
 {
  "q": "The chart shows new subscribers. How many more signed up in the last two months combined than in the first two?",
  "v": "<div class=\"vBars\"><div>Jan<i style=\"width:34.285714285714285%\"></i>104</div><div>Feb<i style=\"width:47.142857142857146%\"></i>143</div><div>Mar<i style=\"width:42.857142857142854%\"></i>130</div><div>Apr<i style=\"width:60%\"></i>182</div></div>",
  "o": [
   "65",
   "39",
   "78",
   "91"
  ],
  "a": "65",
  "g": 4,
  "t": 5,
  "e": "Hai tháng cuối có 312 người, hai tháng đầu 247. Hiệu bằng 65.",
  "id": 246,
  "level": 3
 },
 {
  "q": "The chart shows monthly expenses in thousands. Management aims for a five-month average of 221 thousand. What must May expenses be, in thousands?",
  "v": "<div class=\"vBars\"><div>Jan<i style=\"width:54%\"></i>234</div><div>Feb<i style=\"width:39%\"></i>169</div><div>Mar<i style=\"width:60%\"></i>260</div><div>Apr<i style=\"width:60%\"></i>260</div></div>",
  "o": [
   "182",
   "221",
   "208",
   "195"
  ],
  "a": "182",
  "g": 4,
  "t": 5,
  "e": "Tổng ngân sách là 5 × 221 = 1105. Bốn tháng đầu đã chi 923, nên còn 182.",
  "id": 247,
  "level": 3
 },
 {
  "q": "East refunds each return in full. If costs are 75% of net sales, what is its profit?",
  "v": "<div class=\"scrollData\"><table><tr><th>Unit</th><th>Orders</th><th>Returns</th><th>Unit price</th></tr><tr><td>East</td><td>1400</td><td>56</td><td>$2</td></tr><tr><td>West</td><td>1260</td><td>42</td><td>$3</td></tr><tr><td>South</td><td>1190</td><td>98</td><td>$4</td></tr></table></div>",
  "o": [
   "672",
   "700",
   "2016",
   "2688"
  ],
  "a": "672",
  "g": 3,
  "t": 9,
  "e": "Bán ròng 1344 đơn × $2 = $2688. Lợi nhuận còn 25% doanh thu ròng.",
  "id": 248,
  "level": 3
 },
 {
  "q": "Two scanners take 42 and 84 minutes respectively to process a batch alone. They work together for 14 minutes. How many more minutes does the faster scanner need to finish alone?",
  "v": "",
  "o": [
   "21",
   "14",
   "28",
   "42"
  ],
  "a": "21",
  "g": 1,
  "t": 8,
  "e": "Tổng tốc độ bằng 1/28 lô/phút. Hai máy xử lý nửa lô trong 14 phút. Máy nhanh cần thêm 21 phút.",
  "id": 249,
  "level": 3
 },
 {
  "q": "The chart shows monthly costs in thousands of dollars. If April costs drop by 15% in May, how far below March will May be, in thousands?",
  "v": "<div class=\"vBars\"><div>Jan<i style=\"width:54%\"></i>252</div><div>Feb<i style=\"width:39%\"></i>182</div><div>Mar<i style=\"width:60%\"></i>280</div><div>Apr<i style=\"width:60%\"></i>280</div></div>",
  "o": [
   "42",
   "70",
   "28",
   "56"
  ],
  "a": "42",
  "g": 4,
  "t": 5,
  "e": "Tháng 5 là 280 × 85% = 238 nghìn. Tháng 3 là 280, chênh 42 nghìn.",
  "id": 250,
  "level": 3
 },
 {
  "q": "An event has fixed costs of $1680. Tickets sell for $16. The booking platform keeps $2 per ticket and supplies cost $2 per guest. How many tickets must be sold to make a profit of at least $337?",
  "v": "",
  "o": [
   "169",
   "168",
   "140",
   "196"
  ],
  "a": "169",
  "g": 3,
  "t": 9,
  "e": "Mỗi vé đóng góp $12. Lấy (1680 + 337) ÷ 12 rồi làm tròn lên đến vé nguyên, được 169.",
  "id": 251,
  "level": 3
 },
 {
  "q": "How much must Team A improve its last score to tie Team B if the last assessment carries three times the weight of each earlier one? Round to two decimals.",
  "v": "<div class=\"scrollData\"><table><tr><th>Team</th><th>First</th><th>Second</th><th>Last</th></tr><tr><td>A</td><td>64</td><td>64</td><td>50</td></tr><tr><td>B</td><td>50</td><td>50</td><td>78</td></tr><tr><td>C</td><td>64</td><td>50</td><td>64</td></tr></table></div>",
  "o": [
   "18.67",
   "14.00",
   "28.00",
   "9.33"
  ],
  "a": "18.67",
  "g": 5,
  "t": 4,
  "e": "So sánh tổng có trọng số trước khi chia. B hơn A đúng 56 điểm. Mỗi điểm tăng ở bài cuối bù được 3 điểm, nên cần tăng 56 ÷ 3.",
  "id": 252,
  "level": 3
 },
 {
  "q": "The bars show monthly sign-ups. What percentage increase from March to April would have been needed to reach a four-month average of 154 sign-ups?",
  "v": "<div class=\"vBars\"><div>Jan<i style=\"width:34.285714285714285%\"></i>112</div><div>Feb<i style=\"width:47.142857142857146%\"></i>154</div><div>Mar<i style=\"width:42.857142857142854%\"></i>140</div><div>Apr<i style=\"width:60%\"></i>196</div></div>",
  "o": [
   "50%",
   "40%",
   "25%",
   "60%"
  ],
  "a": "50%",
  "g": 4,
  "t": 5,
  "e": "Cần tổng 616 người. Ba tháng đầu có 406 người nên tháng 4 cần 210, cao hơn tháng 3 đúng 50%.",
  "id": 253,
  "level": 3
 },
 {
  "q": "A driver covers the first 42 km at 14 km/h and the next 42 km at 42 km/h. Including a 30-minute stop, what is the average speed in km/h?",
  "v": "",
  "o": [
   "18.67",
   "28.00",
   "21.00",
   "17.50"
  ],
  "a": "18.67",
  "g": 1,
  "t": 8,
  "e": "Thời gian di chuyển là 3 + 1 giờ. Tính cả nghỉ, lấy 84 km chia cho 4,5 giờ rồi làm tròn hai chữ số.",
  "id": 254,
  "level": 3
 },
 {
  "q": "Which number is incorrect in this sequence?",
  "v": "<div class=\"series\">14 · 15 · 17 · 20 · 24 · 29 · 35 · 42 · 45 · 59 · 69</div>",
  "o": [
   "45",
   "24",
   "35",
   "69"
  ],
  "a": "45",
  "g": 2,
  "t": 3,
  "e": "Các số hạng tăng lần lượt 1, 2, 3, 4, 5… Vị trí thứ 9 phải bằng 14+36 = 50.",
  "id": 255,
  "level": 3
 },
 {
  "q": "The ratio of adults to children in a hall is 3:5. After 28 adults arrive and 14 children leave, the ratio becomes 5:4. How many people were there initially?",
  "v": "",
  "o": [
   "112",
   "126",
   "98",
   "140"
  ],
  "a": "112",
  "g": 0,
  "t": 1,
  "e": "Gọi mỗi phần ban đầu là a. Ta có 4(3a + 28) = 5(5a − 14), suy ra a = 14. Tổng ban đầu bằng 8a.",
  "id": 256,
  "level": 3
 },
 {
  "q": "After 20% of a shipment was inspected, a second team checked 40% of the remaining items. How many of 7000 items are still unchecked?",
  "v": "",
  "o": [
   "3360",
   "1120",
   "2240",
   "5600"
  ],
  "a": "3360",
  "g": 0,
  "t": 1,
  "e": "Còn 80% sau lượt đầu. Giữ lại 60% phần đó, được 3360 món.",
  "id": 257,
  "level": 3
 },
 {
  "q": "The table shows output and rejected units for three sites. Site A had 14 more accepted units than were needed. How many accepted units did the other sites produce together?",
  "v": "<div class=\"scrollData\"><table><tr><th>Site</th><th>Output</th><th>Rejected</th></tr><tr><td>A</td><td>1260</td><td>28</td></tr><tr><td>B</td><td>980</td><td>14</td></tr><tr><td>C</td><td>700</td><td>28</td></tr></table></div>",
  "o": [
   "1638",
   "1680",
   "1582",
   "1624"
  ],
  "a": "1638",
  "g": 5,
  "t": 4,
  "e": "B và C đạt (980 − 14) + (700 − 28) = 1638. Phần dư của A không liên quan.",
  "id": 258,
  "level": 3
 },
 {
  "q": "Which pair completes the sequence?",
  "v": "<div class=\"series\">14, 27, 52, 101, ?, ?</div>",
  "o": [
   "198, 391",
   "197, 389",
   "199, 393",
   "198, 392"
  ],
  "a": "198, 391",
  "g": 2,
  "t": 3,
  "e": "Nhân số trước với 2 rồi trừ lần lượt 1, 2, 3, 4, 5. Hai số còn thiếu là 198 và 391.",
  "id": 259,
  "level": 3
 },
 {
  "q": "A crew of 15 packs 360 boxes in 6 hours. With productivity per worker 25% higher, how long will 13 workers need to pack 390 boxes?",
  "v": "",
  "o": [
   "6 hours",
   "7.5 hours",
   "9 hours",
   "4.800000000000001 hours"
  ],
  "a": "6 hours",
  "g": 1,
  "t": 8,
  "e": "Mỗi người đóng 4 hộp/giờ, tăng 25% thành 5. Lấy 390 chia cho 65 hộp/giờ.",
  "id": 260,
  "level": 3
 },
 {
  "q": "The chart shows new subscribers. How many more signed up in the last two months combined than in the first two?",
  "v": "<div class=\"vBars\"><div>Jan<i style=\"width:34.285714285714285%\"></i>120</div><div>Feb<i style=\"width:47.142857142857146%\"></i>165</div><div>Mar<i style=\"width:42.857142857142854%\"></i>150</div><div>Apr<i style=\"width:60%\"></i>210</div></div>",
  "o": [
   "75",
   "45",
   "90",
   "105"
  ],
  "a": "75",
  "g": 4,
  "t": 5,
  "e": "Hai tháng cuối có 360 người, hai tháng đầu 285. Hiệu bằng 75.",
  "id": 261,
  "level": 3
 },
 {
  "q": "A pump fills a tank in 30 minutes. An open drain empties it in 90 minutes. Starting half full with both running, how many minutes until the tank is full?",
  "v": "",
  "o": [
   "22.5",
   "45",
   "15",
   "30"
  ],
  "a": "22.5",
  "g": 1,
  "t": 8,
  "e": "Mỗi phút tăng 1/30 − 1/90 = 1/45 bể. Còn nửa bể nên cần 22.5 phút.",
  "id": 262,
  "level": 3
 },
 {
  "q": "Which pair of numbers completes the pattern?",
  "v": "<div class=\"series\">3 · 15 · 6 · 30 · 9 · ? · 12 · ?</div>",
  "o": [
   "60, 120",
   "90, 150",
   "60, 105",
   "45, 120"
  ],
  "a": "60, 120",
  "g": 2,
  "t": 3,
  "e": "Các vị trí lẻ tăng đều 3 đơn vị. Các vị trí chẵn lần lượt là 15, 30, 60, 120, mỗi lần gấp đôi.",
  "id": 263,
  "level": 3
 },
 {
  "q": "If all returns are refunded, how much more net revenue does West earn than East?",
  "v": "<div class=\"scrollData\"><table><tr><th>Unit</th><th>Orders</th><th>Returns</th><th>Unit price</th></tr><tr><td>East</td><td>1500</td><td>60</td><td>$3</td></tr><tr><td>West</td><td>1350</td><td>45</td><td>$4</td></tr><tr><td>South</td><td>1275</td><td>105</td><td>$5</td></tr></table></div>",
  "o": [
   "$900",
   "$960",
   "$1305",
   "$1440"
  ],
  "a": "$900",
  "g": 3,
  "t": 9,
  "e": "West bán ròng 1305 đơn, East 1440 đơn. Chênh lệch doanh thu bằng 1305 × 4 − 1440 × 3.",
  "id": 264,
  "level": 3
 },
 {
  "q": "The last assessment counts twice as much as either of the others. What is the difference between the highest and lowest weighted averages?",
  "v": "<div class=\"scrollData\"><table><tr><th>Team</th><th>First</th><th>Second</th><th>Last</th></tr><tr><td>A</td><td>65</td><td>65</td><td>50</td></tr><tr><td>B</td><td>50</td><td>50</td><td>80</td></tr><tr><td>C</td><td>65</td><td>50</td><td>65</td></tr></table></div>",
  "o": [
   "7.5",
   "15",
   "30",
   "3.75"
  ],
  "a": "7.5",
  "g": 5,
  "t": 4,
  "e": "Điểm trung bình có trọng số của A, B, C lần lượt là 57.5, 65, 61.25. Lấy cao nhất trừ thấp nhất.",
  "id": 265,
  "level": 3
 },
 {
  "q": "An investor buys 750 shares at $15, then sells them for $18 each. A 2% fee applies to both transactions. What is the net gain?",
  "v": "",
  "o": [
   "$1755",
   "$2250",
   "$1980",
   "$2205"
  ],
  "a": "$1755",
  "g": 3,
  "t": 9,
  "e": "Chênh lệch giá tạo $2250. Tổng phí mua và bán là 2% × 750 × (15 + 18) = $495.",
  "id": 266,
  "level": 3
 },
 {
  "q": "The chart shows monthly expenses in thousands. Management aims for a five-month average of 255 thousand. What must May expenses be, in thousands?",
  "v": "<div class=\"vBars\"><div>Jan<i style=\"width:54%\"></i>270</div><div>Feb<i style=\"width:39%\"></i>195</div><div>Mar<i style=\"width:60%\"></i>300</div><div>Apr<i style=\"width:60%\"></i>300</div></div>",
  "o": [
   "210",
   "255",
   "240",
   "225"
  ],
  "a": "210",
  "g": 4,
  "t": 5,
  "e": "Tổng ngân sách là 5 × 255 = 1275. Bốn tháng đầu đã chi 1065, nên còn 210.",
  "id": 267,
  "level": 3
 },
 {
  "q": "A $3000 order receives a 25% trade discount. A 10% service fee applies to the discounted price. What is the final invoice?",
  "v": "",
  "o": [
   "$2475.00",
   "$2550.00",
   "$2250.00",
   "$3300.00"
  ],
  "a": "$2475.00",
  "g": 0,
  "t": 1,
  "e": "Sau giảm còn $2250. Nhân tiếp 1,10 để được $2475.00.",
  "id": 268,
  "level": 3
 },
 {
  "q": "Which value replaces the question mark?",
  "v": "<div class=\"series\">15 · 45 · 17 · 47 · 19 · ? · 21 · 51</div>",
  "o": [
   "49",
   "47",
   "51",
   "53"
  ],
  "a": "49",
  "g": 2,
  "t": 3,
  "e": "Dãy lẻ tăng 2 mỗi lần. Dãy chẵn đi từ 45 đến 47, rồi tăng thêm 2 và 2. Số cần điền là 49.",
  "id": 269,
  "level": 3
 },
 {
  "q": "A quality target allows no more than 2% rejects per site. Keeping total output fixed, how many rejected units at site C must be repaired to meet the target?",
  "v": "<div class=\"scrollData\"><table><tr><th>Site</th><th>Output</th><th>Rejected</th></tr><tr><td>A</td><td>1350</td><td>30</td></tr><tr><td>B</td><td>1050</td><td>15</td></tr><tr><td>C</td><td>750</td><td>30</td></tr></table></div>",
  "o": [
   "15",
   "30",
   "45",
   "60"
  ],
  "a": "15",
  "g": 5,
  "t": 4,
  "e": "C được phép có 2% × 750 = 15 sản phẩm lỗi. Trong 30 sản phẩm lỗi hiện tại phải sửa ít nhất 15.",
  "id": 270,
  "level": 3
 },
 {
  "q": "A price was raised by 25% and then reduced by 25%. The resulting price is $1125. What was the original price?",
  "v": "",
  "o": [
   "$1200",
   "$1500",
   "$1125",
   "$1875"
  ],
  "a": "$1200",
  "g": 0,
  "t": 1,
  "e": "Chia giá cuối cho 75% được $1500. Chia tiếp cho 1,25 thu được $1200.",
  "id": 271,
  "level": 3
 },
 {
  "q": "Which pair completes the sequence?",
  "v": "<div class=\"series\">16, 63, 250, 997, ?, ?</div>",
  "o": [
   "3984, 15931",
   "3983, 15927",
   "3985, 15935",
   "3984, 15932"
  ],
  "a": "3984, 15931",
  "g": 2,
  "t": 3,
  "e": "Nhân số trước với 4 rồi trừ lần lượt 1, 2, 3, 4, 5. Hai số còn thiếu là 3984 và 15931.",
  "id": 272,
  "level": 3
 },
 {
  "q": "How much must Team A improve its last score to tie Team B if the last assessment carries three times the weight of each earlier one? Round to two decimals.",
  "v": "<div class=\"scrollData\"><table><tr><th>Team</th><th>First</th><th>Second</th><th>Last</th></tr><tr><td>A</td><td>66</td><td>66</td><td>50</td></tr><tr><td>B</td><td>50</td><td>50</td><td>82</td></tr><tr><td>C</td><td>66</td><td>50</td><td>66</td></tr></table></div>",
  "o": [
   "21.33",
   "16.00",
   "32.00",
   "10.67"
  ],
  "a": "21.33",
  "g": 5,
  "t": 4,
  "e": "So sánh tổng có trọng số trước khi chia. B hơn A đúng 64 điểm. Mỗi điểm tăng ở bài cuối bù được 3 điểm, nên cần tăng 64 ÷ 3.",
  "id": 273,
  "level": 3
 },
 {
  "q": "Which number is incorrect in this sequence?",
  "v": "<div class=\"series\">16 · 17 · 19 · 22 · 26 · 31 · 37 · 44 · 47 · 61 · 71</div>",
  "o": [
   "47",
   "26",
   "37",
   "71"
  ],
  "a": "47",
  "g": 2,
  "t": 3,
  "e": "Các số hạng tăng lần lượt 1, 2, 3, 4, 5… Vị trí thứ 9 phải bằng 16+36 = 52.",
  "id": 274,
  "level": 3
 },
 {
  "q": "An event has fixed costs of $1920. Tickets sell for $18. The booking platform keeps $2 per ticket and supplies cost $4 per guest. How many tickets must be sold to make a profit of at least $385?",
  "v": "",
  "o": [
   "193",
   "192",
   "160",
   "224"
  ],
  "a": "193",
  "g": 3,
  "t": 9,
  "e": "Mỗi vé đóng góp $12. Lấy (1920 + 385) ÷ 12 rồi làm tròn lên đến vé nguyên, được 193.",
  "id": 275,
  "level": 3
 },
 {
  "q": "A driver covers the first 48 km at 16 km/h and the next 48 km at 48 km/h. Including a 30-minute stop, what is the average speed in km/h?",
  "v": "",
  "o": [
   "21.33",
   "32.00",
   "24.00",
   "20.00"
  ],
  "a": "21.33",
  "g": 1,
  "t": 8,
  "e": "Thời gian di chuyển là 3 + 1 giờ. Tính cả nghỉ, lấy 96 km chia cho 4,5 giờ rồi làm tròn hai chữ số.",
  "id": 276,
  "level": 3
 },
 {
  "q": "The bars show monthly sign-ups. What percentage increase from March to April would have been needed to reach a four-month average of 176 sign-ups?",
  "v": "<div class=\"vBars\"><div>Jan<i style=\"width:34.285714285714285%\"></i>128</div><div>Feb<i style=\"width:47.142857142857146%\"></i>176</div><div>Mar<i style=\"width:42.857142857142854%\"></i>160</div><div>Apr<i style=\"width:60%\"></i>224</div></div>",
  "o": [
   "50%",
   "40%",
   "25%",
   "60%"
  ],
  "a": "50%",
  "g": 4,
  "t": 5,
  "e": "Cần tổng 704 người. Ba tháng đầu có 464 người nên tháng 4 cần 240, cao hơn tháng 3 đúng 50%.",
  "id": 277,
  "level": 3
 },
 {
  "q": "The chart shows monthly costs in thousands of dollars. If April costs drop by 15% in May, how far below March will May be, in thousands?",
  "v": "<div class=\"vBars\"><div>Jan<i style=\"width:54%\"></i>288</div><div>Feb<i style=\"width:39%\"></i>208</div><div>Mar<i style=\"width:60%\"></i>320</div><div>Apr<i style=\"width:60%\"></i>320</div></div>",
  "o": [
   "48",
   "80",
   "32",
   "64"
  ],
  "a": "48",
  "g": 4,
  "t": 5,
  "e": "Tháng 5 là 320 × 85% = 272 nghìn. Tháng 3 là 320, chênh 48 nghìn.",
  "id": 278,
  "level": 3
 },
 {
  "q": "The ratio of adults to children in a hall is 3:5. After 32 adults arrive and 16 children leave, the ratio becomes 5:4. How many people were there initially?",
  "v": "",
  "o": [
   "128",
   "144",
   "112",
   "160"
  ],
  "a": "128",
  "g": 0,
  "t": 1,
  "e": "Gọi mỗi phần ban đầu là a. Ta có 4(3a + 32) = 5(5a − 16), suy ra a = 16. Tổng ban đầu bằng 8a.",
  "id": 279,
  "level": 3
 },
 {
  "q": "After 30% of a shipment was inspected, a second team checked 40% of the remaining items. How many of 8000 items are still unchecked?",
  "v": "",
  "o": [
   "3360",
   "1120",
   "2240",
   "5600"
  ],
  "a": "3360",
  "g": 0,
  "t": 1,
  "e": "Còn 70% sau lượt đầu. Giữ lại 60% phần đó, được 3360 món.",
  "id": 280,
  "level": 3
 },
 {
  "q": "The table shows output and rejected units for three sites. Site A had 16 more accepted units than were needed. How many accepted units did the other sites produce together?",
  "v": "<div class=\"scrollData\"><table><tr><th>Site</th><th>Output</th><th>Rejected</th></tr><tr><td>A</td><td>1440</td><td>32</td></tr><tr><td>B</td><td>1120</td><td>16</td></tr><tr><td>C</td><td>800</td><td>32</td></tr></table></div>",
  "o": [
   "1872",
   "1920",
   "1808",
   "1856"
  ],
  "a": "1872",
  "g": 5,
  "t": 4,
  "e": "B và C đạt (1120 − 16) + (800 − 32) = 1872. Phần dư của A không liên quan.",
  "id": 281,
  "level": 3
 },
 {
  "q": "Two scanners take 48 and 96 minutes respectively to process a batch alone. They work together for 16 minutes. How many more minutes does the faster scanner need to finish alone?",
  "v": "",
  "o": [
   "24",
   "16",
   "32",
   "48"
  ],
  "a": "24",
  "g": 1,
  "t": 8,
  "e": "Tổng tốc độ bằng 1/32 lô/phút. Hai máy xử lý nửa lô trong 16 phút. Máy nhanh cần thêm 24 phút.",
  "id": 282,
  "level": 3
 },
 {
  "q": "East refunds each return in full. If costs are 75% of net sales, what is its profit?",
  "v": "<div class=\"scrollData\"><table><tr><th>Unit</th><th>Orders</th><th>Returns</th><th>Unit price</th></tr><tr><td>East</td><td>1600</td><td>64</td><td>$4</td></tr><tr><td>West</td><td>1440</td><td>48</td><td>$5</td></tr><tr><td>South</td><td>1360</td><td>112</td><td>$6</td></tr></table></div>",
  "o": [
   "1536",
   "1600",
   "4608",
   "6144"
  ],
  "a": "1536",
  "g": 3,
  "t": 9,
  "e": "Bán ròng 1536 đơn × $4 = $6144. Lợi nhuận còn 25% doanh thu ròng.",
  "id": 283,
  "level": 3
 },
 {
  "q": "If all returns are refunded, how much more net revenue does West earn than East?",
  "v": "<div class=\"scrollData\"><table><tr><th>Unit</th><th>Orders</th><th>Returns</th><th>Unit price</th></tr><tr><td>East</td><td>1700</td><td>68</td><td>$5</td></tr><tr><td>West</td><td>1530</td><td>51</td><td>$6</td></tr><tr><td>South</td><td>1445</td><td>119</td><td>$7</td></tr></table></div>",
  "o": [
   "$714",
   "$748",
   "$1479",
   "$1632"
  ],
  "a": "$714",
  "g": 3,
  "t": 9,
  "e": "West bán ròng 1479 đơn, East 1632 đơn. Chênh lệch doanh thu bằng 1479 × 6 − 1632 × 5.",
  "id": 284,
  "level": 3
 },
 {
  "q": "A pump fills a tank in 34 minutes. An open drain empties it in 102 minutes. Starting half full with both running, how many minutes until the tank is full?",
  "v": "",
  "o": [
   "25.5",
   "51",
   "17",
   "34"
  ],
  "a": "25.5",
  "g": 1,
  "t": 8,
  "e": "Mỗi phút tăng 1/34 − 1/102 = 1/51 bể. Còn nửa bể nên cần 25.5 phút.",
  "id": 285,
  "level": 3
 },
 {
  "q": "Which pair of numbers completes the pattern?",
  "v": "<div class=\"series\">5 · 17 · 10 · 34 · 15 · ? · 20 · ?</div>",
  "o": [
   "68, 136",
   "102, 170",
   "68, 119",
   "51, 136"
  ],
  "a": "68, 136",
  "g": 2,
  "t": 3,
  "e": "Các vị trí lẻ tăng đều 5 đơn vị. Các vị trí chẵn lần lượt là 17, 34, 68, 136, mỗi lần gấp đôi.",
  "id": 286,
  "level": 3
 },
 {
  "q": "A quality target allows no more than 2% rejects per site. Keeping total output fixed, how many rejected units at site C must be repaired to meet the target?",
  "v": "<div class=\"scrollData\"><table><tr><th>Site</th><th>Output</th><th>Rejected</th></tr><tr><td>A</td><td>1530</td><td>34</td></tr><tr><td>B</td><td>1190</td><td>17</td></tr><tr><td>C</td><td>850</td><td>34</td></tr></table></div>",
  "o": [
   "17",
   "34",
   "51",
   "68"
  ],
  "a": "17",
  "g": 5,
  "t": 4,
  "e": "C được phép có 2% × 850 = 17 sản phẩm lỗi. Trong 34 sản phẩm lỗi hiện tại phải sửa ít nhất 17.",
  "id": 287,
  "level": 3
 },
 {
  "q": "An investor buys 850 shares at $17, then sells them for $22 each. A 2% fee applies to both transactions. What is the net gain?",
  "v": "",
  "o": [
   "$3587",
   "$4250",
   "$3876",
   "$4165"
  ],
  "a": "$3587",
  "g": 3,
  "t": 9,
  "e": "Chênh lệch giá tạo $4250. Tổng phí mua và bán là 2% × 850 × (17 + 22) = $663.",
  "id": 288,
  "level": 3
 },
 {
  "q": "A crew of 17 packs 408 boxes in 6 hours. With productivity per worker 25% higher, how long will 15 workers need to pack 750 boxes?",
  "v": "",
  "o": [
   "10 hours",
   "12.5 hours",
   "15 hours",
   "8 hours"
  ],
  "a": "10 hours",
  "g": 1,
  "t": 8,
  "e": "Mỗi người đóng 4 hộp/giờ, tăng 25% thành 5. Lấy 750 chia cho 75 hộp/giờ.",
  "id": 289,
  "level": 3
 },
 {
  "q": "The last assessment counts twice as much as either of the others. What is the difference between the highest and lowest weighted averages?",
  "v": "<div class=\"scrollData\"><table><tr><th>Team</th><th>First</th><th>Second</th><th>Last</th></tr><tr><td>A</td><td>67</td><td>67</td><td>50</td></tr><tr><td>B</td><td>50</td><td>50</td><td>84</td></tr><tr><td>C</td><td>67</td><td>50</td><td>67</td></tr></table></div>",
  "o": [
   "8.5",
   "17",
   "34",
   "4.25"
  ],
  "a": "8.5",
  "g": 5,
  "t": 4,
  "e": "Điểm trung bình có trọng số của A, B, C lần lượt là 58.5, 67, 62.75. Lấy cao nhất trừ thấp nhất.",
  "id": 290,
  "level": 3
 },
 {
  "q": "A $3400 order receives a 35% trade discount. A 10% service fee applies to the discounted price. What is the final invoice?",
  "v": "",
  "o": [
   "$2431.00",
   "$2550.00",
   "$2210.00",
   "$3740.00"
  ],
  "a": "$2431.00",
  "g": 0,
  "t": 1,
  "e": "Sau giảm còn $2210. Nhân tiếp 1,10 để được $2431.00.",
  "id": 291,
  "level": 3
 },
 {
  "q": "A price was raised by 25% and then reduced by 35%. The resulting price is $1105. What was the original price?",
  "v": "",
  "o": [
   "$1360",
   "$1700",
   "$1275",
   "$2125"
  ],
  "a": "$1360",
  "g": 0,
  "t": 1,
  "e": "Chia giá cuối cho 65% được $1700. Chia tiếp cho 1,25 thu được $1360.",
  "id": 292,
  "level": 3
 },
 {
  "q": "Which value replaces the question mark?",
  "v": "<div class=\"series\">17 · 85 · 19 · 87 · 21 · ? · 23 · 91</div>",
  "o": [
   "89",
   "87",
   "91",
   "93"
  ],
  "a": "89",
  "g": 2,
  "t": 3,
  "e": "Dãy lẻ tăng 2 mỗi lần. Dãy chẵn đi từ 85 đến 87, rồi tăng thêm 2 và 2. Số cần điền là 89.",
  "id": 293,
  "level": 3
 },
 {
  "q": "The chart shows new subscribers. How many more signed up in the last two months combined than in the first two?",
  "v": "<div class=\"vBars\"><div>Jan<i style=\"width:34.285714285714285%\"></i>136</div><div>Feb<i style=\"width:47.142857142857146%\"></i>187</div><div>Mar<i style=\"width:42.857142857142854%\"></i>170</div><div>Apr<i style=\"width:60%\"></i>238</div></div>",
  "o": [
   "85",
   "51",
   "102",
   "119"
  ],
  "a": "85",
  "g": 4,
  "t": 5,
  "e": "Hai tháng cuối có 408 người, hai tháng đầu 323. Hiệu bằng 85.",
  "id": 294,
  "level": 3
 },
 {
  "q": "The chart shows monthly expenses in thousands. Management aims for a five-month average of 289 thousand. What must May expenses be, in thousands?",
  "v": "<div class=\"vBars\"><div>Jan<i style=\"width:54%\"></i>306</div><div>Feb<i style=\"width:39%\"></i>221</div><div>Mar<i style=\"width:60%\"></i>340</div><div>Apr<i style=\"width:60%\"></i>340</div></div>",
  "o": [
   "238",
   "289",
   "272",
   "255"
  ],
  "a": "238",
  "g": 4,
  "t": 5,
  "e": "Tổng ngân sách là 5 × 289 = 1445. Bốn tháng đầu đã chi 1207, nên còn 238.",
  "id": 295,
  "level": 3
 },
 {
  "q": "East refunds each return in full. If costs are 75% of net sales, what is its profit?",
  "v": "<div class=\"scrollData\"><table><tr><th>Unit</th><th>Orders</th><th>Returns</th><th>Unit price</th></tr><tr><td>East</td><td>1800</td><td>72</td><td>$2</td></tr><tr><td>West</td><td>1620</td><td>54</td><td>$3</td></tr><tr><td>South</td><td>1530</td><td>126</td><td>$4</td></tr></table></div>",
  "o": [
   "864",
   "900",
   "2592",
   "3456"
  ],
  "a": "864",
  "g": 3,
  "t": 9,
  "e": "Bán ròng 1728 đơn × $2 = $3456. Lợi nhuận còn 25% doanh thu ròng.",
  "id": 296,
  "level": 3
 },
 {
  "q": "The table shows output and rejected units for three sites. Site A had 18 more accepted units than were needed. How many accepted units did the other sites produce together?",
  "v": "<div class=\"scrollData\"><table><tr><th>Site</th><th>Output</th><th>Rejected</th></tr><tr><td>A</td><td>1620</td><td>36</td></tr><tr><td>B</td><td>1260</td><td>18</td></tr><tr><td>C</td><td>900</td><td>36</td></tr></table></div>",
  "o": [
   "2106",
   "2160",
   "2034",
   "2088"
  ],
  "a": "2106",
  "g": 5,
  "t": 4,
  "e": "B và C đạt (1260 − 18) + (900 − 36) = 2106. Phần dư của A không liên quan.",
  "id": 297,
  "level": 3
 },
 {
  "q": "An event has fixed costs of $2160. Tickets sell for $16. The booking platform keeps $2 per ticket and supplies cost $2 per guest. How many tickets must be sold to make a profit of at least $433?",
  "v": "",
  "o": [
   "217",
   "216",
   "180",
   "252"
  ],
  "a": "217",
  "g": 3,
  "t": 9,
  "e": "Mỗi vé đóng góp $12. Lấy (2160 + 433) ÷ 12 rồi làm tròn lên đến vé nguyên, được 217.",
  "id": 298,
  "level": 3
 },
 {
  "q": "Two scanners take 54 and 108 minutes respectively to process a batch alone. They work together for 18 minutes. How many more minutes does the faster scanner need to finish alone?",
  "v": "",
  "o": [
   "27",
   "18",
   "36",
   "54"
  ],
  "a": "27",
  "g": 1,
  "t": 8,
  "e": "Tổng tốc độ bằng 1/36 lô/phút. Hai máy xử lý nửa lô trong 18 phút. Máy nhanh cần thêm 27 phút.",
  "id": 299,
  "level": 3
 },
 {
  "q": "The bars show monthly sign-ups. What percentage increase from March to April would have been needed to reach a four-month average of 198 sign-ups?",
  "v": "<div class=\"vBars\"><div>Jan<i style=\"width:34.285714285714285%\"></i>144</div><div>Feb<i style=\"width:47.142857142857146%\"></i>198</div><div>Mar<i style=\"width:42.857142857142854%\"></i>180</div><div>Apr<i style=\"width:60%\"></i>252</div></div>",
  "o": [
   "50%",
   "40%",
   "25%",
   "60%"
  ],
  "a": "50%",
  "g": 4,
  "t": 5,
  "e": "Cần tổng 792 người. Ba tháng đầu có 522 người nên tháng 4 cần 270, cao hơn tháng 3 đúng 50%.",
  "id": 300,
  "level": 3
 },
 {
  "q": "A driver covers the first 54 km at 18 km/h and the next 54 km at 54 km/h. Including a 30-minute stop, what is the average speed in km/h?",
  "v": "",
  "o": [
   "24.00",
   "36.00",
   "27.00",
   "22.50"
  ],
  "a": "24.00",
  "g": 1,
  "t": 8,
  "e": "Thời gian di chuyển là 3 + 1 giờ. Tính cả nghỉ, lấy 108 km chia cho 4,5 giờ rồi làm tròn hai chữ số.",
  "id": 301,
  "level": 3
 },
 {
  "q": "Which number is incorrect in this sequence?",
  "v": "<div class=\"series\">18 · 19 · 21 · 24 · 28 · 33 · 39 · 46 · 49 · 63 · 73</div>",
  "o": [
   "49",
   "28",
   "39",
   "73"
  ],
  "a": "49",
  "g": 2,
  "t": 3,
  "e": "Các số hạng tăng lần lượt 1, 2, 3, 4, 5… Vị trí thứ 9 phải bằng 18+36 = 54.",
  "id": 302,
  "level": 3
 },
 {
  "q": "The ratio of adults to children in a hall is 3:5. After 36 adults arrive and 18 children leave, the ratio becomes 5:4. How many people were there initially?",
  "v": "",
  "o": [
   "144",
   "162",
   "126",
   "180"
  ],
  "a": "144",
  "g": 0,
  "t": 1,
  "e": "Gọi mỗi phần ban đầu là a. Ta có 4(3a + 36) = 5(5a − 18), suy ra a = 18. Tổng ban đầu bằng 8a.",
  "id": 303,
  "level": 3
 },
 {
  "q": "After 40% of a shipment was inspected, a second team checked 40% of the remaining items. How many of 9000 items are still unchecked?",
  "v": "",
  "o": [
   "3240",
   "1080",
   "2160",
   "5400"
  ],
  "a": "3240",
  "g": 0,
  "t": 1,
  "e": "Còn 60% sau lượt đầu. Giữ lại 60% phần đó, được 3240 món.",
  "id": 304,
  "level": 3
 },
 {
  "q": "The chart shows monthly costs in thousands of dollars. If April costs drop by 15% in May, how far below March will May be, in thousands?",
  "v": "<div class=\"vBars\"><div>Jan<i style=\"width:54%\"></i>324</div><div>Feb<i style=\"width:39%\"></i>234</div><div>Mar<i style=\"width:60%\"></i>360</div><div>Apr<i style=\"width:60%\"></i>360</div></div>",
  "o": [
   "54",
   "90",
   "36",
   "72"
  ],
  "a": "54",
  "g": 4,
  "t": 5,
  "e": "Tháng 5 là 360 × 85% = 306 nghìn. Tháng 3 là 360, chênh 54 nghìn.",
  "id": 305,
  "level": 3
 },
 {
  "q": "How much must Team A improve its last score to tie Team B if the last assessment carries three times the weight of each earlier one? Round to two decimals.",
  "v": "<div class=\"scrollData\"><table><tr><th>Team</th><th>First</th><th>Second</th><th>Last</th></tr><tr><td>A</td><td>68</td><td>68</td><td>50</td></tr><tr><td>B</td><td>50</td><td>50</td><td>86</td></tr><tr><td>C</td><td>68</td><td>50</td><td>68</td></tr></table></div>",
  "o": [
   "24.00",
   "18.00",
   "36.00",
   "12.00"
  ],
  "a": "24.00",
  "g": 5,
  "t": 4,
  "e": "So sánh tổng có trọng số trước khi chia. B hơn A đúng 72 điểm. Mỗi điểm tăng ở bài cuối bù được 3 điểm, nên cần tăng 72 ÷ 3.",
  "id": 306,
  "level": 3
 },
 {
  "q": "Which pair completes the sequence?",
  "v": "<div class=\"series\">18, 35, 68, 133, ?, ?</div>",
  "o": [
   "262, 519",
   "261, 517",
   "263, 521",
   "262, 520"
  ],
  "a": "262, 519",
  "g": 2,
  "t": 3,
  "e": "Nhân số trước với 2 rồi trừ lần lượt 1, 2, 3, 4, 5. Hai số còn thiếu là 262 và 519.",
  "id": 307,
  "level": 3
 },
 {
  "q": "An investor buys 950 shares at $19, then sells them for $22 each. A 2% fee applies to both transactions. What is the net gain?",
  "v": "",
  "o": [
   "$2071",
   "$2850",
   "$2432",
   "$2793"
  ],
  "a": "$2071",
  "g": 3,
  "t": 9,
  "e": "Chênh lệch giá tạo $2850. Tổng phí mua và bán là 2% × 950 × (19 + 22) = $779.",
  "id": 308,
  "level": 3
 },
 {
  "q": "The chart shows new subscribers. How many more signed up in the last two months combined than in the first two?",
  "v": "<div class=\"vBars\"><div>Jan<i style=\"width:34.285714285714285%\"></i>152</div><div>Feb<i style=\"width:47.142857142857146%\"></i>209</div><div>Mar<i style=\"width:42.857142857142854%\"></i>190</div><div>Apr<i style=\"width:60%\"></i>266</div></div>",
  "o": [
   "95",
   "57",
   "114",
   "133"
  ],
  "a": "95",
  "g": 4,
  "t": 5,
  "e": "Hai tháng cuối có 456 người, hai tháng đầu 361. Hiệu bằng 95.",
  "id": 309,
  "level": 3
 },
 {
  "q": "Which pair of numbers completes the pattern?",
  "v": "<div class=\"series\">3 · 19 · 6 · 38 · 9 · ? · 12 · ?</div>",
  "o": [
   "76, 152",
   "114, 190",
   "76, 133",
   "57, 152"
  ],
  "a": "76, 152",
  "g": 2,
  "t": 3,
  "e": "Các vị trí lẻ tăng đều 3 đơn vị. Các vị trí chẵn lần lượt là 19, 38, 76, 152, mỗi lần gấp đôi.",
  "id": 310,
  "level": 3
 },
 {
  "q": "The last assessment counts twice as much as either of the others. What is the difference between the highest and lowest weighted averages?",
  "v": "<div class=\"scrollData\"><table><tr><th>Team</th><th>First</th><th>Second</th><th>Last</th></tr><tr><td>A</td><td>69</td><td>69</td><td>50</td></tr><tr><td>B</td><td>50</td><td>50</td><td>88</td></tr><tr><td>C</td><td>69</td><td>50</td><td>69</td></tr></table></div>",
  "o": [
   "9.5",
   "19",
   "38",
   "4.75"
  ],
  "a": "9.5",
  "g": 5,
  "t": 4,
  "e": "Điểm trung bình có trọng số của A, B, C lần lượt là 59.5, 69, 64.25. Lấy cao nhất trừ thấp nhất.",
  "id": 311,
  "level": 3
 },
 {
  "q": "Which value replaces the question mark?",
  "v": "<div class=\"series\">19 · 57 · 21 · 59 · 23 · ? · 25 · 63</div>",
  "o": [
   "61",
   "59",
   "63",
   "65"
  ],
  "a": "61",
  "g": 2,
  "t": 3,
  "e": "Dãy lẻ tăng 2 mỗi lần. Dãy chẵn đi từ 57 đến 59, rồi tăng thêm 2 và 2. Số cần điền là 61.",
  "id": 312,
  "level": 3
 },
 {
  "q": "If all returns are refunded, how much more net revenue does West earn than East?",
  "v": "<div class=\"scrollData\"><table><tr><th>Unit</th><th>Orders</th><th>Returns</th><th>Unit price</th></tr><tr><td>East</td><td>1900</td><td>76</td><td>$3</td></tr><tr><td>West</td><td>1710</td><td>57</td><td>$4</td></tr><tr><td>South</td><td>1615</td><td>133</td><td>$5</td></tr></table></div>",
  "o": [
   "$1140",
   "$1216",
   "$1653",
   "$1824"
  ],
  "a": "$1140",
  "g": 3,
  "t": 9,
  "e": "West bán ròng 1653 đơn, East 1824 đơn. Chênh lệch doanh thu bằng 1653 × 4 − 1824 × 3.",
  "id": 313,
  "level": 3
 },
 {
  "q": "A pump fills a tank in 38 minutes. An open drain empties it in 114 minutes. Starting half full with both running, how many minutes until the tank is full?",
  "v": "",
  "o": [
   "28.5",
   "57",
   "19",
   "38"
  ],
  "a": "28.5",
  "g": 1,
  "t": 8,
  "e": "Mỗi phút tăng 1/38 − 1/114 = 1/57 bể. Còn nửa bể nên cần 28.5 phút.",
  "id": 314,
  "level": 3
 },
 {
  "q": "A quality target allows no more than 2% rejects per site. Keeping total output fixed, how many rejected units at site C must be repaired to meet the target?",
  "v": "<div class=\"scrollData\"><table><tr><th>Site</th><th>Output</th><th>Rejected</th></tr><tr><td>A</td><td>1710</td><td>38</td></tr><tr><td>B</td><td>1330</td><td>19</td></tr><tr><td>C</td><td>950</td><td>38</td></tr></table></div>",
  "o": [
   "19",
   "38",
   "57",
   "76"
  ],
  "a": "19",
  "g": 5,
  "t": 4,
  "e": "C được phép có 2% × 950 = 19 sản phẩm lỗi. Trong 38 sản phẩm lỗi hiện tại phải sửa ít nhất 19.",
  "id": 315,
  "level": 3
 },
 {
  "q": "The chart shows monthly expenses in thousands. Management aims for a five-month average of 323 thousand. What must May expenses be, in thousands?",
  "v": "<div class=\"vBars\"><div>Jan<i style=\"width:54%\"></i>342</div><div>Feb<i style=\"width:39%\"></i>247</div><div>Mar<i style=\"width:60%\"></i>380</div><div>Apr<i style=\"width:60%\"></i>380</div></div>",
  "o": [
   "266",
   "323",
   "304",
   "285"
  ],
  "a": "266",
  "g": 4,
  "t": 5,
  "e": "Tổng ngân sách là 5 × 323 = 1615. Bốn tháng đầu đã chi 1349, nên còn 266.",
  "id": 316,
  "level": 3
 },
 {
  "q": "A crew of 19 packs 456 boxes in 6 hours. With productivity per worker 25% higher, how long will 17 workers need to pack 510 boxes?",
  "v": "",
  "o": [
   "6 hours",
   "7.5 hours",
   "9 hours",
   "4.800000000000001 hours"
  ],
  "a": "6 hours",
  "g": 1,
  "t": 8,
  "e": "Mỗi người đóng 4 hộp/giờ, tăng 25% thành 5. Lấy 510 chia cho 85 hộp/giờ.",
  "id": 317,
  "level": 3
 },
 {
  "q": "A $3800 order receives a 45% trade discount. A 10% service fee applies to the discounted price. What is the final invoice?",
  "v": "",
  "o": [
   "$2299.00",
   "$2470.00",
   "$2090.00",
   "$4180.00"
  ],
  "a": "$2299.00",
  "g": 0,
  "t": 1,
  "e": "Sau giảm còn $2090. Nhân tiếp 1,10 để được $2299.00.",
  "id": 318,
  "level": 3
 },
 {
  "q": "A price was raised by 25% and then reduced by 45%. The resulting price is $1045. What was the original price?",
  "v": "",
  "o": [
   "$1520",
   "$1900",
   "$1425",
   "$2375"
  ],
  "a": "$1520",
  "g": 0,
  "t": 1,
  "e": "Chia giá cuối cho 55% được $1900. Chia tiếp cho 1,25 thu được $1520.",
  "id": 319,
  "level": 3
 }
];

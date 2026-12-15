// DAILY ENGLISH ACADEMY - học liệu giao tiếp tiếng Anh hằng ngày
// IPA: American English (General American).

// ---------------------------------------------------------------- cấu hình ứng dụng (thương hiệu, bối cảnh cho AI)
export const APP = {
  name: 'DAILY ENGLISH ACADEMY',
  logo: 'DEA',
  slogan: 'Listen. Speak. Practice. Improve.',
  storagePrefix: 'dea',
  exportName: 'daily-english-progress',
  audience: 'Vietnamese learners practising everyday spoken English (greetings, small talk, shopping, food, directions, phone calls, health, travel, making plans, opinions)',
  curriculumTitle: 'Everyday English – 10 Module',
  vocabTitle: 'Everyday Vocabulary',
  roleplayTitle: 'Daily Roleplay',
  roleplayDesc: 'AI đóng vai người bán hàng, phục vụ, lễ tân, tài xế, bác sĩ, hàng xóm, bạn bè…',
  coreWrong: 'Yesterday I go to the market and buy two apple.',
  typeExample: 'Ví dụ: Yesterday I go to the market',
  grammarExamples: ['Yesterday I go to the market and buy two apple.', 'She go to work by bus every day.', 'I have 3 brother.', 'Can you discuss about this with me?'],
  ttsTest: 'Nice to meet you. How are you today?',
  professionalRule: 'ADVANCED mode: natural fast-paced conversation. Ask follow-up questions that make the learner explain reasons, compare, give opinions and examples.',
  pronTips: [
    '<b>Âm cuối</b>: không bỏ âm cuối /s/, /t/, /d/, /k/ – ví dụ <i>apples</i> /ˈæpəlz/, <i>bought</i> /bɔːt/, <i>asked</i> /æskt/.',
    '<b>Đuôi -ed</b>: <i>worked</i> /wɜːrkt/, <i>played</i> /pleɪd/, <i>wanted</i> /ˈwɑːntɪd/.',
    '<b>/θ/ và /ð/</b>: <i>thank, three, this, the</i> – đặt đầu lưỡi giữa hai răng.',
    '<b>Trọng âm</b>: <i>delicious</i> /dɪˈlɪʃəs/ nhấn âm 2; <i>vegetable</i> /ˈvedʒtəbl/ nhấn âm 1.',
  ],
};

const V = (t, ipa, vi, ex, exVi) => ({ t, ipa, vi, ex, exVi });
const S = (en, ipa, vi, note) => ({ en, ipa, vi, note });

export const MODULES = [
  {
    id: 'm1', no: 1, title: 'Greetings & Introductions', vi: 'Chào hỏi & Giới thiệu', level: 'beginner',
    goal: 'Chào hỏi, giới thiệu bản thân, hỏi thăm và đáp lại tự nhiên.',
    vocab: [
      V('introduce', 'ˌɪntrəˈduːs', 'Giới thiệu', 'Let me introduce myself.', 'Để tôi tự giới thiệu.'),
      V('nice to meet you', 'naɪs tə miːt ju', 'Rất vui được gặp bạn', 'Nice to meet you, Anna.', 'Rất vui được gặp bạn, Anna.'),
      V('pleasure', 'ˈpleʒər', 'Niềm vinh hạnh, niềm vui', 'It is a pleasure to meet you.', 'Rất hân hạnh được gặp bạn.'),
      V('neighbor', 'ˈneɪbər', 'Hàng xóm', 'My neighbor is very friendly.', 'Hàng xóm của tôi rất thân thiện.'),
      V('colleague', 'ˈkɑːliːɡ', 'Đồng nghiệp', 'This is my colleague, Minh.', 'Đây là đồng nghiệp của tôi, Minh.'),
      V('hometown', 'ˈhoʊmtaʊn', 'Quê hương', 'My hometown is near the sea.', 'Quê tôi ở gần biển.'),
      V('nickname', 'ˈnɪkneɪm', 'Biệt danh, tên gọi thân mật', 'My friends call me by my nickname.', 'Bạn bè gọi tôi bằng biệt danh.'),
      V('how are you', 'haʊ ɑːr ju', 'Bạn khỏe không', 'Hi Tom, how are you?', 'Chào Tom, bạn khỏe không?'),
    ],
    sentences: [
      S('Nice to meet you. My name is Lan.', 'naɪs tə miːt ju maɪ neɪm ɪz lɑːn', 'Rất vui được gặp bạn. Tôi tên là Lan.', 'Giới thiệu tên: "My name is…" hoặc "I\'m…".'),
      S('Where are you from?', 'wer ɑːr ju frʌm', 'Bạn đến từ đâu?', 'Câu hỏi quê quán. Trả lời: "I\'m from…".'),
      S("I'm from Vietnam.", 'aɪm frʌm ˌviːetˈnɑːm', 'Tôi đến từ Việt Nam.', '"I\'m" = "I am".'),
      S("I'm fine, thank you. And you?", 'aɪm faɪn θæŋk ju ənd ju', 'Tôi khỏe, cảm ơn. Còn bạn?', 'Đáp lại "How are you?" và hỏi lại.'),
    ],
  },
  {
    id: 'm2', no: 2, title: 'Small Talk & Weather', vi: 'Nói chuyện phiếm & Thời tiết', level: 'beginner',
    goal: 'Bắt chuyện nhẹ nhàng về thời tiết, cuối tuần, sở thích.',
    vocab: [
      V('weather', 'ˈweðər', 'Thời tiết', 'The weather is nice today.', 'Hôm nay thời tiết đẹp.'),
      V('sunny', 'ˈsʌni', 'Nắng', 'It is sunny and warm.', 'Trời nắng và ấm.'),
      V('rainy', 'ˈreɪni', 'Mưa', 'It was rainy all week.', 'Cả tuần trời mưa.'),
      V('weekend', 'ˈwiːkend', 'Cuối tuần', 'What did you do last weekend?', 'Cuối tuần trước bạn làm gì?'),
      V('hobby', 'ˈhɑːbi', 'Sở thích', 'My hobby is cooking.', 'Sở thích của tôi là nấu ăn.'),
      V('favorite', 'ˈfeɪvərɪt', 'Yêu thích nhất', 'What is your favorite food?', 'Món ăn yêu thích của bạn là gì?'),
      V('free time', 'friː taɪm', 'Thời gian rảnh', 'I play badminton in my free time.', 'Tôi chơi cầu lông lúc rảnh.'),
      V('by the way', 'baɪ ðə weɪ', 'Nhân tiện', 'By the way, do you like music?', 'Nhân tiện, bạn có thích nhạc không?'),
    ],
    sentences: [
      S("It's really hot today, isn't it?", 'ɪts ˈrɪəli hɑːt təˈdeɪ ˈɪzənt ɪt', 'Hôm nay nóng thật nhỉ?', 'Câu hỏi đuôi "isn\'t it?" để bắt chuyện.'),
      S('What do you usually do on weekends?', 'wʌt də ju ˈjuːʒuəli duː ɑːn ˈwiːkendz', 'Cuối tuần bạn thường làm gì?', '"usually" đứng trước động từ chính.'),
      S('I like reading books in my free time.', 'aɪ laɪk ˈriːdɪŋ bʊks ɪn maɪ friː taɪm', 'Tôi thích đọc sách lúc rảnh.', '"like + V-ing".'),
      S("It looks like it's going to rain.", 'ɪt lʊks laɪk ɪts ˈɡoʊɪŋ tə reɪn', 'Có vẻ trời sắp mưa.', '"be going to" – dự đoán dựa trên dấu hiệu.'),
    ],
  },
  {
    id: 'm3', no: 3, title: 'Shopping', vi: 'Mua sắm', level: 'beginner',
    goal: 'Hỏi giá, hỏi size, thử đồ, trả giá và thanh toán.',
    vocab: [
      V('price', 'praɪs', 'Giá', 'The price is too high.', 'Giá cao quá.'),
      V('cheap', 'tʃiːp', 'Rẻ', 'This bag is cheap.', 'Cái túi này rẻ.'),
      V('expensive', 'ɪkˈspensɪv', 'Đắt', 'That phone is very expensive.', 'Cái điện thoại đó rất đắt.'),
      V('size', 'saɪz', 'Kích cỡ', 'What size do you wear?', 'Bạn mặc cỡ nào?'),
      V('discount', 'ˈdɪskaʊnt', 'Giảm giá', 'Is there a discount today?', 'Hôm nay có giảm giá không?'),
      V('cash', 'kæʃ', 'Tiền mặt', 'I will pay in cash.', 'Tôi sẽ trả tiền mặt.'),
      V('receipt', 'rɪˈsiːt', 'Hóa đơn, biên lai', 'Can I have the receipt, please?', 'Cho tôi xin hóa đơn.'),
      V('try on', 'traɪ ɑːn', 'Mặc thử', 'You can try on these shoes.', 'Bạn có thể đi thử đôi giày này.'),
    ],
    sentences: [
      S('How much is this shirt?', 'haʊ mʌtʃ ɪz ðɪs ʃɜːrt', 'Cái áo này bao nhiêu tiền?', '"How much is…?" (số ít) / "How much are…?" (số nhiều).'),
      S('Can I try it on?', 'kən aɪ traɪ ɪt ɑːn', 'Tôi mặc thử được không?', '"try it on" – "it" đứng giữa.'),
      S('Do you have it in a smaller size?', 'də ju hæv ɪt ɪn ə ˈsmɔːlər saɪz', 'Có cỡ nhỏ hơn không?', 'So sánh hơn: small → smaller.'),
      S('Can I pay by card?', 'kən aɪ peɪ baɪ kɑːrd', 'Tôi trả bằng thẻ được không?', '"pay by card" / "pay in cash".'),
    ],
  },
  {
    id: 'm4', no: 4, title: 'Food & Restaurants', vi: 'Ăn uống & Nhà hàng', level: 'beginner',
    goal: 'Gọi món, hỏi về món ăn, yêu cầu và thanh toán ở nhà hàng, quán cà phê.',
    vocab: [
      V('menu', 'ˈmenjuː', 'Thực đơn', 'Can I see the menu?', 'Cho tôi xem thực đơn.'),
      V('order', 'ˈɔːrdər', 'Gọi món; đơn gọi món', 'Are you ready to order?', 'Bạn sẵn sàng gọi món chưa?'),
      V('delicious', 'dɪˈlɪʃəs', 'Ngon', 'This soup is delicious.', 'Món súp này ngon.'),
      V('spicy', 'ˈspaɪsi', 'Cay', 'I don\'t like spicy food.', 'Tôi không thích đồ cay.'),
      V('bill', 'bɪl', 'Hóa đơn tính tiền', 'Can we have the bill?', 'Cho chúng tôi tính tiền.'),
      V('waiter', 'ˈweɪtər', 'Người phục vụ (nam)', 'The waiter is very polite.', 'Anh phục vụ rất lịch sự.'),
      V('vegetarian', 'ˌvedʒəˈteriən', 'Ăn chay', 'Do you have vegetarian dishes?', 'Có món chay không?'),
      V('takeaway', 'ˈteɪkəweɪ', 'Mang đi', 'One coffee to take away, please.', 'Một cà phê mang đi.'),
    ],
    sentences: [
      S('Could I see the menu, please?', 'kʊd aɪ siː ðə ˈmenjuː pliːz', 'Cho tôi xem thực đơn được không?', '"Could I…, please?" – yêu cầu lịch sự.'),
      S("I'd like a bowl of pho, please.", 'aɪd laɪk ə boʊl əv fʌ pliːz', 'Cho tôi một tô phở.', '"I\'d like" = "I would like" – gọi món lịch sự.'),
      S('Is this dish very spicy?', 'ɪz ðɪs dɪʃ ˈveri ˈspaɪsi', 'Món này có cay lắm không?', 'Hỏi về món ăn trước khi gọi.'),
      S('Can we have the bill, please?', 'kən wi hæv ðə bɪl pliːz', 'Cho chúng tôi tính tiền.', 'Người Mỹ cũng nói "the check".'),
    ],
  },
  {
    id: 'm5', no: 5, title: 'Directions & Transport', vi: 'Hỏi đường & Phương tiện', level: 'intermediate',
    goal: 'Hỏi và chỉ đường, đi taxi, xe buýt, tàu.',
    vocab: [
      V('straight', 'streɪt', 'Thẳng', 'Go straight for two blocks.', 'Đi thẳng qua hai dãy nhà.'),
      V('turn left', 'tɜːrn left', 'Rẽ trái', 'Turn left at the bank.', 'Rẽ trái ở ngân hàng.'),
      V('corner', 'ˈkɔːrnər', 'Góc đường', 'The café is on the corner.', 'Quán cà phê ở góc đường.'),
      V('traffic light', 'ˈtræfɪk laɪt', 'Đèn giao thông', 'Stop at the traffic light.', 'Dừng ở đèn giao thông.'),
      V('bus stop', 'bʌs stɑːp', 'Trạm xe buýt', 'The bus stop is across the street.', 'Trạm xe buýt ở bên kia đường.'),
      V('taxi', 'ˈtæksi', 'Xe taxi', 'Let\'s take a taxi.', 'Đi taxi nhé.'),
      V('far', 'fɑːr', 'Xa', 'Is the hotel far?', 'Khách sạn có xa không?'),
      V('nearby', 'ˌnɪrˈbaɪ', 'Gần đây', 'Is there an ATM nearby?', 'Gần đây có cây ATM không?'),
    ],
    sentences: [
      S('Excuse me, how do I get to the train station?', 'ɪkˈskjuːz mi haʊ də aɪ ɡet tə ðə treɪn ˈsteɪʃn', 'Xin lỗi, đến ga tàu đi đường nào?', '"How do I get to…?" – hỏi đường.'),
      S('Go straight and turn left at the traffic light.', 'ɡoʊ streɪt ənd tɜːrn left æt ðə ˈtræfɪk laɪt', 'Đi thẳng rồi rẽ trái ở đèn giao thông.', 'Câu mệnh lệnh dùng động từ nguyên mẫu.'),
      S('Is it far from here?', 'ɪz ɪt fɑːr frəm hɪr', 'Có xa đây không?', '"far from" – xa cái gì.'),
      S('Which bus goes to the airport?', 'wɪtʃ bʌs ɡoʊz tə ði ˈerpɔːrt', 'Xe buýt nào đi sân bay?', '"bus" số ít → "goes".'),
    ],
  },
  {
    id: 'm6', no: 6, title: 'Phone Calls & Messages', vi: 'Gọi điện & Nhắn tin', level: 'intermediate',
    goal: 'Nghe gọi điện, để lại lời nhắn, đặt lịch hẹn qua điện thoại.',
    vocab: [
      V('call back', 'kɔːl bæk', 'Gọi lại', 'Please call me back later.', 'Vui lòng gọi lại cho tôi sau.'),
      V('hold on', 'hoʊld ɑːn', 'Chờ máy', 'Hold on, please.', 'Vui lòng chờ máy.'),
      V('message', 'ˈmesɪdʒ', 'Lời nhắn, tin nhắn', 'I got your message.', 'Tôi nhận được tin nhắn của bạn.'),
      V('available', 'əˈveɪləbl', 'Rảnh, có thể nghe máy', 'Is she available now?', 'Bây giờ cô ấy có rảnh không?'),
      V('busy', 'ˈbɪzi', 'Bận', 'Sorry, I am busy right now.', 'Xin lỗi, giờ tôi đang bận.'),
      V('appointment', 'əˈpɔɪntmənt', 'Cuộc hẹn', 'I have an appointment at 3 p.m.', 'Tôi có hẹn lúc 3 giờ chiều.'),
      V('speak up', 'spiːk ʌp', 'Nói to hơn', 'Could you speak up, please?', 'Bạn nói to hơn được không?'),
      V('wrong number', 'rɔːŋ ˈnʌmbər', 'Nhầm số', 'Sorry, you have the wrong number.', 'Xin lỗi, bạn gọi nhầm số rồi.'),
    ],
    sentences: [
      S('Hello, may I speak to Mr. Nam, please?', 'həˈloʊ meɪ aɪ spiːk tə ˈmɪstər nɑːm pliːz', 'Alô, cho tôi gặp anh Nam được không?', '"May I speak to…?" – lịch sự khi gọi điện.'),
      S('Hold on a moment, please.', 'hoʊld ɑːn ə ˈmoʊmənt pliːz', 'Vui lòng chờ một chút.', 'Dùng khi chuyển máy hoặc cần thời gian.'),
      S('Can I leave a message?', 'kən aɪ liːv ə ˈmesɪdʒ', 'Tôi để lại lời nhắn được không?', '"leave a message" – để lại lời nhắn.'),
      S("I'll call you back later.", 'aɪl kɔːl ju bæk ˈleɪtər', 'Tôi sẽ gọi lại cho bạn sau.', '"I\'ll" = "I will".'),
    ],
  },
  {
    id: 'm7', no: 7, title: 'Health & Feelings', vi: 'Sức khỏe & Cảm xúc', level: 'intermediate',
    goal: 'Mô tả triệu chứng, đi khám, mua thuốc, nói về cảm xúc.',
    vocab: [
      V('headache', 'ˈhedeɪk', 'Đau đầu', 'I have a terrible headache.', 'Tôi bị đau đầu dữ dội.'),
      V('fever', 'ˈfiːvər', 'Sốt', 'The child has a high fever.', 'Đứa trẻ bị sốt cao.'),
      V('cough', 'kɔːf', 'Ho', 'I have had a cough for three days.', 'Tôi bị ho ba ngày rồi.'),
      V('medicine', 'ˈmedɪsn', 'Thuốc', 'Take the medicine after meals.', 'Uống thuốc sau bữa ăn.'),
      V('pharmacy', 'ˈfɑːrməsi', 'Nhà thuốc', 'Is there a pharmacy nearby?', 'Gần đây có nhà thuốc không?'),
      V('tired', 'ˈtaɪərd', 'Mệt', 'I feel tired today.', 'Hôm nay tôi thấy mệt.'),
      V('worried', 'ˈwɜːrid', 'Lo lắng', 'She is worried about the exam.', 'Cô ấy lo lắng về kỳ thi.'),
      V('feel better', 'fiːl ˈbetər', 'Thấy khỏe hơn', 'I feel better now.', 'Giờ tôi thấy khỏe hơn rồi.'),
    ],
    sentences: [
      S('I have a headache and a fever.', 'aɪ hæv ə ˈhedeɪk ənd ə ˈfiːvər', 'Tôi bị đau đầu và sốt.', '"have a + bệnh" – mô tả triệu chứng.'),
      S('How long have you felt like this?', 'haʊ lɔːŋ hæv ju felt laɪk ðɪs', 'Bạn bị như vậy bao lâu rồi?', 'Hiện tại hoàn thành với "How long".'),
      S('Take this medicine twice a day.', 'teɪk ðɪs ˈmedɪsn twaɪs ə deɪ', 'Uống thuốc này hai lần một ngày.', '"twice a day" = hai lần mỗi ngày.'),
      S('I hope you feel better soon.', 'aɪ hoʊp ju fiːl ˈbetər suːn', 'Chúc bạn mau khỏe.', 'Lời chúc khi người khác bị ốm.'),
    ],
  },
  {
    id: 'm8', no: 8, title: 'Travel & Hotel', vi: 'Du lịch & Khách sạn', level: 'intermediate',
    goal: 'Đặt phòng, nhận phòng, hỏi dịch vụ, làm thủ tục sân bay.',
    vocab: [
      V('reservation', 'ˌrezərˈveɪʃn', 'Sự đặt chỗ', 'I made a reservation online.', 'Tôi đã đặt chỗ trên mạng.'),
      V('check in', 'tʃek ɪn', 'Nhận phòng; làm thủ tục', 'What time can I check in?', 'Mấy giờ tôi nhận phòng được?'),
      V('passport', 'ˈpæspɔːrt', 'Hộ chiếu', 'May I see your passport?', 'Cho tôi xem hộ chiếu.'),
      V('luggage', 'ˈlʌɡɪdʒ', 'Hành lý', 'My luggage is too heavy.', 'Hành lý của tôi nặng quá.'),
      V('single room', 'ˈsɪŋɡl ruːm', 'Phòng đơn', 'I booked a single room.', 'Tôi đã đặt một phòng đơn.'),
      V('breakfast', 'ˈbrekfəst', 'Bữa sáng', 'Breakfast is included.', 'Đã bao gồm bữa sáng.'),
      V('boarding pass', 'ˈbɔːrdɪŋ pæs', 'Thẻ lên máy bay', 'Here is your boarding pass.', 'Đây là thẻ lên máy bay của bạn.'),
      V('sightseeing', 'ˈsaɪtsiːɪŋ', 'Tham quan', 'We went sightseeing in Hoi An.', 'Chúng tôi đi tham quan Hội An.'),
    ],
    sentences: [
      S('I have a reservation under the name Tran.', 'aɪ hæv ə ˌrezərˈveɪʃn ˈʌndər ðə neɪm træn', 'Tôi có đặt phòng dưới tên Trần.', '"under the name…" – đặt dưới tên ai.'),
      S('What time is breakfast served?', 'wʌt taɪm ɪz ˈbrekfəst sɜːrvd', 'Bữa sáng phục vụ lúc mấy giờ?', 'Câu bị động: "is served".'),
      S('Could you call a taxi for me?', 'kʊd ju kɔːl ə ˈtæksi fər mi', 'Bạn gọi giúp tôi một chiếc taxi được không?', '"Could you…?" – nhờ lịch sự.'),
      S('Where can I leave my luggage?', 'wer kən aɪ liːv maɪ ˈlʌɡɪdʒ', 'Tôi có thể gửi hành lý ở đâu?', '"luggage" là danh từ không đếm được (không thêm "s").'),
    ],
  },
  {
    id: 'm9', no: 9, title: 'Making Plans & Invitations', vi: 'Hẹn hò, Lên kế hoạch & Mời', level: 'advanced',
    goal: 'Mời, nhận lời, từ chối khéo, đổi lịch, thống nhất kế hoạch.',
    vocab: [
      V('invite', 'ɪnˈvaɪt', 'Mời', 'I want to invite you to my party.', 'Tôi muốn mời bạn đến bữa tiệc.'),
      V('free', 'friː', 'Rảnh', 'Are you free tomorrow?', 'Mai bạn rảnh không?'),
      V('join', 'dʒɔɪn', 'Tham gia', 'Would you like to join us?', 'Bạn có muốn tham gia cùng chúng tôi không?'),
      V('cancel', 'ˈkænsl', 'Hủy', 'I have to cancel our meeting.', 'Tôi phải hủy cuộc hẹn.'),
      V('postpone', 'poʊstˈpoʊn', 'Hoãn lại', 'Can we postpone it to next week?', 'Mình hoãn sang tuần sau được không?'),
      V('make it', 'meɪk ɪt', 'Đến được, sắp xếp được', 'Sorry, I can\'t make it tonight.', 'Xin lỗi, tối nay tôi không đến được.'),
      V('sounds good', 'saʊndz ɡʊd', 'Nghe hay đấy, được đấy', 'Dinner at seven? Sounds good.', 'Ăn tối lúc bảy giờ hả? Được đấy.'),
      V('look forward to', 'lʊk ˈfɔːrwərd tuː', 'Mong chờ', 'I look forward to seeing you.', 'Tôi mong được gặp bạn.'),
    ],
    sentences: [
      S('Are you free this Saturday evening?', 'ɑːr ju friː ðɪs ˈsætərdeɪ ˈiːvnɪŋ', 'Tối thứ Bảy này bạn rảnh không?', 'Hỏi lịch trước khi mời.'),
      S('Would you like to join us for dinner?', 'wʊd ju laɪk tə dʒɔɪn ʌs fər ˈdɪnər', 'Bạn có muốn ăn tối cùng chúng tôi không?', '"Would you like to + V?" – lời mời lịch sự.'),
      S("Sorry, I can't make it. How about Sunday?", 'ˈsɑːri aɪ kænt meɪk ɪt haʊ əˈbaʊt ˈsʌndeɪ', 'Xin lỗi, tôi không đi được. Chủ nhật thì sao?', 'Từ chối khéo và đề xuất thời gian khác.'),
      S('I look forward to seeing you.', 'aɪ lʊk ˈfɔːrwərd tə ˈsiːɪŋ ju', 'Tôi mong được gặp bạn.', '"look forward to + V-ing" (không dùng "to see").'),
    ],
  },
  {
    id: 'm10', no: 10, title: 'Opinions & Problem Solving', vi: 'Nêu ý kiến & Giải quyết vấn đề', level: 'advanced',
    goal: 'Đồng ý, phản đối lịch sự, khiếu nại, xin lỗi và đề xuất giải pháp.',
    vocab: [
      V('opinion', 'əˈpɪnjən', 'Ý kiến', 'What is your opinion?', 'Ý kiến của bạn là gì?'),
      V('agree', 'əˈɡriː', 'Đồng ý', 'I agree with you.', 'Tôi đồng ý với bạn.'),
      V('disagree', 'ˌdɪsəˈɡriː', 'Không đồng ý', 'I\'m afraid I disagree.', 'E rằng tôi không đồng ý.'),
      V('suggest', 'səˈdʒest', 'Đề xuất, gợi ý', 'I suggest taking the train.', 'Tôi đề xuất đi tàu.'),
      V('complain', 'kəmˈpleɪn', 'Phàn nàn, khiếu nại', 'I want to complain about the noise.', 'Tôi muốn phàn nàn về tiếng ồn.'),
      V('refund', 'ˈriːfʌnd', 'Hoàn tiền', 'Can I get a refund?', 'Tôi được hoàn tiền không?'),
      V('apologize', 'əˈpɑːlədʒaɪz', 'Xin lỗi', 'We apologize for the delay.', 'Chúng tôi xin lỗi vì sự chậm trễ.'),
      V('solution', 'səˈluːʃn', 'Giải pháp', 'Let\'s find a solution together.', 'Cùng tìm giải pháp nhé.'),
    ],
    sentences: [
      S('In my opinion, this is a good idea.', 'ɪn maɪ əˈpɪnjən ðɪs ɪz ə ɡʊd aɪˈdiːə', 'Theo tôi, đây là ý hay.', 'Mở đầu khi nêu ý kiến.'),
      S("I see your point, but I don't agree.", 'aɪ siː jʊr pɔɪnt bət aɪ doʊnt əˈɡriː', 'Tôi hiểu ý bạn, nhưng tôi không đồng ý.', 'Phản đối lịch sự: ghi nhận trước, phản đối sau.'),
      S("I'd like to return this and get a refund.", 'aɪd laɪk tə rɪˈtɜːrn ðɪs ənd ɡet ə ˈriːfʌnd', 'Tôi muốn trả lại món này và lấy lại tiền.', 'Dùng khi đổi trả hàng.'),
      S("I'm sorry for the trouble. Let me fix it.", 'aɪm ˈsɑːri fər ðə ˈtrʌbl let mi fɪks ɪt', 'Xin lỗi vì sự phiền toái. Để tôi xử lý.', '"sorry for + danh từ/V-ing".'),
    ],
  },
];

// ---------------------------------------------------------------- Listening lessons
const L = (s, en, vi) => ({ s, en, vi });
export const LISTENING = [
  {
    id: 'l-b1', level: 'beginner', title: 'At the coffee shop', vi: 'Ở quán cà phê', rate: 0.85,
    speakers: { A: 'Barista', B: 'Mai (customer)' },
    lines: [
      L('A', 'Hi! What can I get for you?', 'Chào chị! Chị dùng gì ạ?'),
      L('B', 'Hi. Can I have an iced coffee with milk, please?', 'Chào em. Cho chị một cà phê sữa đá nhé.'),
      L('A', 'Sure. Small or large?', 'Dạ. Ly nhỏ hay lớn ạ?'),
      L('B', 'Large, please. And one banana cake.', 'Ly lớn nhé. Và một bánh chuối.'),
      L('A', 'For here or to go?', 'Chị dùng ở đây hay mang đi?'),
      L('B', 'To go, please. How much is it?', 'Mang đi nhé. Bao nhiêu tiền vậy?'),
      L('A', 'That is sixty-five thousand dong.', 'Tổng cộng sáu mươi lăm nghìn đồng ạ.'),
    ],
    mcq: [
      { q: 'What drink does Mai order?', opts: ['Hot tea', 'Iced coffee with milk', 'Orange juice'], a: 1 },
      { q: 'What size does she want?', opts: ['Small', 'Medium', 'Large'], a: 2 },
      { q: 'Is she staying in the shop?', opts: ['Yes, for here', 'No, to go', 'She does not say'], a: 1 },
    ],
    blanks: [{ line: 1, word: 'milk' }, { line: 4, word: 'here' }],
    dictation: 5,
    summary: 'Mai orders a large iced coffee with milk and a banana cake to go. It costs sixty-five thousand dong.',
  },
  {
    id: 'l-b2', level: 'beginner', title: 'Meeting a new neighbor', vi: 'Gặp hàng xóm mới', rate: 0.85,
    speakers: { A: 'Tom', B: 'Hoa' },
    lines: [
      L('A', 'Hi, I just moved in next door. I\'m Tom.', 'Chào chị, tôi mới chuyển đến nhà bên cạnh. Tôi là Tom.'),
      L('B', 'Welcome! I\'m Hoa. Nice to meet you.', 'Chào mừng anh! Tôi là Hoa. Rất vui được gặp anh.'),
      L('A', 'Nice to meet you too. Have you lived here long?', 'Tôi cũng rất vui. Chị sống ở đây lâu chưa?'),
      L('B', 'About five years. It\'s a quiet street.', 'Khoảng năm năm rồi. Con phố này yên tĩnh lắm.'),
      L('A', 'Is there a supermarket nearby?', 'Gần đây có siêu thị không chị?'),
      L('B', 'Yes, there is one at the end of the street.', 'Có, có một cái ở cuối phố.'),
    ],
    mcq: [
      { q: 'Who is new in the street?', opts: ['Hoa', 'Tom', 'Both of them'], a: 1 },
      { q: 'How long has Hoa lived there?', opts: ['About five years', 'About one year', 'Ten years'], a: 0 },
      { q: 'Where is the supermarket?', opts: ['Next door', 'At the end of the street', 'Far away'], a: 1 },
    ],
    blanks: [{ line: 3, word: 'quiet' }, { line: 4, word: 'supermarket' }],
    dictation: 2,
    summary: 'Tom has just moved in next door and meets Hoa, who has lived there for about five years. She tells him there is a supermarket at the end of the street.',
  },
  {
    id: 'l-i1', level: 'intermediate', title: 'Asking for directions', vi: 'Hỏi đường', rate: 1,
    speakers: { A: 'Tourist', B: 'Local' },
    lines: [
      L('A', 'Excuse me, could you tell me how to get to the night market?', 'Xin lỗi, chỉ giúp tôi đường đến chợ đêm được không?'),
      L('B', 'Sure. Go straight down this street for about five minutes.', 'Được. Đi thẳng đường này khoảng năm phút.'),
      L('B', 'Then turn right at the second traffic light.', 'Sau đó rẽ phải ở đèn giao thông thứ hai.'),
      L('A', 'Turn right at the second traffic light. Got it.', 'Rẽ phải ở đèn thứ hai. Tôi hiểu rồi.'),
      L('B', 'The market is on your left, opposite a big hotel.', 'Chợ nằm bên tay trái, đối diện một khách sạn lớn.'),
      L('A', 'Is it too far to walk?', 'Đi bộ có xa quá không?'),
      L('B', 'Not at all. It takes about fifteen minutes on foot.', 'Không đâu. Đi bộ khoảng mười lăm phút.'),
    ],
    mcq: [
      { q: 'Where does the tourist want to go?', opts: ['The night market', 'The train station', 'A hotel'], a: 0 },
      { q: 'Where should he turn right?', opts: ['At the first traffic light', 'At the second traffic light', 'At the hotel'], a: 1 },
      { q: 'How long does it take on foot?', opts: ['Five minutes', 'Fifteen minutes', 'Fifty minutes'], a: 1 },
    ],
    blanks: [{ line: 2, word: 'right' }, { line: 4, word: 'opposite' }],
    dictation: 4,
    summary: 'The tourist asks how to get to the night market. He should go straight, turn right at the second traffic light, and the market is on the left opposite a big hotel. It is about fifteen minutes on foot.',
  },
  {
    id: 'l-i2', level: 'intermediate', title: 'At the pharmacy', vi: 'Ở nhà thuốc', rate: 1,
    speakers: { A: 'Pharmacist', B: 'Nam' },
    lines: [
      L('A', 'Good afternoon. How can I help you?', 'Chào anh. Tôi giúp gì được ạ?'),
      L('B', 'I have a sore throat and a bad cough.', 'Tôi bị đau họng và ho nhiều.'),
      L('A', 'How long have you had these symptoms?', 'Anh bị các triệu chứng này bao lâu rồi?'),
      L('B', 'Since Monday. I also feel a bit tired.', 'Từ thứ Hai. Tôi cũng thấy hơi mệt.'),
      L('A', 'Do you have a fever or any allergies?', 'Anh có sốt hay dị ứng gì không?'),
      L('B', 'No fever, and no allergies.', 'Không sốt, cũng không dị ứng.'),
      L('A', 'Then take this cough syrup three times a day. If you don\'t feel better in three days, please see a doctor.', 'Vậy anh uống siro ho này ba lần một ngày. Nếu ba ngày không đỡ, anh nên đi khám bác sĩ.'),
    ],
    mcq: [
      { q: 'What are Nam\'s symptoms?', opts: ['Headache and fever', 'Sore throat and cough', 'Stomachache'], a: 1 },
      { q: 'Since when has he been sick?', opts: ['Since Monday', 'Since yesterday', 'For two weeks'], a: 0 },
      { q: 'When should he see a doctor?', opts: ['Today', 'If he isn\'t better in three days', 'Never'], a: 1 },
    ],
    blanks: [{ line: 1, word: 'throat' }, { line: 6, word: 'syrup' }],
    dictation: 3,
    summary: 'Nam has had a sore throat, a bad cough and some tiredness since Monday, but no fever or allergies. The pharmacist gives him cough syrup three times a day and tells him to see a doctor if he does not feel better in three days.',
  },
  {
    id: 'l-a1', level: 'advanced', title: 'A problem at hotel check-in', vi: 'Sự cố khi nhận phòng khách sạn', rate: 1,
    speakers: { A: 'Receptionist', B: 'Linh (guest)' },
    lines: [
      L('B', 'Hi, I\'d like to check in. I have a reservation under the name Linh Nguyen.', 'Chào bạn, tôi muốn nhận phòng. Tôi đặt dưới tên Nguyễn Linh.'),
      L('A', 'Let me check. I\'m sorry, I can only see a single room, not a double room.', 'Để tôi kiểm tra. Xin lỗi chị, tôi chỉ thấy một phòng đơn, không phải phòng đôi.'),
      L('B', 'That\'s strange. I booked a double room online, and I have the confirmation email.', 'Lạ thật. Tôi đã đặt phòng đôi trên mạng và có email xác nhận.'),
      L('A', 'I apologize for the mistake. Unfortunately, all double rooms are full tonight.', 'Tôi xin lỗi vì sự nhầm lẫn. Rất tiếc tối nay phòng đôi đã hết.'),
      L('B', 'So what can you offer me?', 'Vậy bạn có thể giải quyết thế nào?'),
      L('A', 'We can upgrade you to a suite at no extra cost, and breakfast is included.', 'Chúng tôi có thể nâng cấp lên phòng suite không tính thêm phí, đã bao gồm bữa sáng.'),
      L('B', 'That sounds fair. Thank you for solving it so quickly.', 'Như vậy là hợp lý. Cảm ơn bạn đã giải quyết nhanh.'),
    ],
    mcq: [
      { q: 'What did Linh book?', opts: ['A single room', 'A double room', 'A suite'], a: 1 },
      { q: 'Why can\'t she get a double room?', opts: ['They are all full tonight', 'She did not pay', 'The hotel is closed'], a: 0 },
      { q: 'What does the hotel offer?', opts: ['A refund', 'A free upgrade to a suite', 'A cheaper room'], a: 1 },
    ],
    blanks: [{ line: 2, word: 'confirmation' }, { line: 5, word: 'upgrade' }],
    dictation: 3,
    summary: 'Linh booked a double room online, but the hotel only has a single room under her name, and all double rooms are full. The receptionist apologizes and upgrades her to a suite at no extra cost with breakfast included.',
  },
  {
    id: 'l-a2', level: 'advanced', title: 'Planning a weekend trip', vi: 'Lên kế hoạch đi chơi cuối tuần', rate: 1.05,
    speakers: { A: 'Duc', B: 'Vy' },
    lines: [
      L('A', 'Vy, are you free this weekend? I\'m thinking of a short trip to Da Lat.', 'Vy ơi, cuối tuần này rảnh không? Mình đang tính đi Đà Lạt ngắn ngày.'),
      L('B', 'I\'d love to, but I think the bus takes too long. Why don\'t we fly?', 'Mình rất muốn, nhưng mình nghĩ đi xe khách lâu quá. Sao không đi máy bay?'),
      L('A', 'Flying is faster, but the tickets are quite expensive on weekends.', 'Đi máy bay nhanh hơn, nhưng vé cuối tuần khá đắt.'),
      L('B', 'That\'s true. What about taking the night bus? Then we don\'t waste a day.', 'Đúng vậy. Hay đi xe giường nằm buổi tối? Như vậy không mất ngày nào.'),
      L('A', 'Good idea. We can sleep on the bus and arrive early in the morning.', 'Ý hay đấy. Mình ngủ trên xe và đến nơi sáng sớm.'),
      L('B', 'Great. I\'ll check the bus times, and you can look for a homestay.', 'Tuyệt. Mình xem giờ xe, còn cậu tìm homestay nhé.'),
    ],
    mcq: [
      { q: 'Where do they want to go?', opts: ['Da Lat', 'Da Nang', 'Ha Long'], a: 0 },
      { q: 'Why don\'t they fly?', opts: ['Flying is slow', 'Tickets are expensive on weekends', 'There are no flights'], a: 1 },
      { q: 'What will Vy do?', opts: ['Book a homestay', 'Check the bus times', 'Buy plane tickets'], a: 1 },
    ],
    blanks: [{ line: 2, word: 'expensive' }, { line: 3, word: 'waste' }],
    dictation: 4,
    summary: 'Duc and Vy plan a weekend trip to Da Lat. Flying is expensive and the day bus is slow, so they decide to take the night bus. Vy will check the bus times and Duc will look for a homestay.',
  },
];

// ---------------------------------------------------------------- Roleplay (30 tình huống)
const R = (id, group, title, vi, level, context, aiRole, userRole, goal, questions, phrases) =>
  ({ id, group, title, vi, level, context, aiRole, userRole, goal, questions, phrases });

export const ROLEPLAY_GROUPS = {
  social: 'Social Life – Gặp gỡ & xã giao',
  service: 'Shopping & Services – Mua sắm & dịch vụ',
  travel: 'Travel & Getting Around – Du lịch & đi lại',
  life: 'Health & Daily Life – Sức khỏe & đời sống',
};

export const ROLEPLAYS = [
  // --- Social
  R('r01', 'social', 'Introducing yourself at a party', 'Tự giới thiệu ở bữa tiệc', 'beginner',
    'Bạn đến dự tiệc sinh nhật của một người bạn và gặp người lạ.', 'A friendly guest at the party', 'Bạn',
    'Chào hỏi, giới thiệu tên, công việc, quê quán.',
    ['Hi there! I don\'t think we\'ve met. What\'s your name?', 'Nice to meet you! How do you know the host?', 'What do you do?', 'Where are you from originally?'],
    ['Hi, my name is…', 'I\'m a friend of…', 'I work as…']),
  R('r02', 'social', 'Small talk with a neighbor', 'Nói chuyện phiếm với hàng xóm', 'beginner',
    'Bạn gặp hàng xóm ở thang máy buổi sáng.', 'Your neighbor, chatty and kind', 'Bạn',
    'Chào hỏi, nói về thời tiết và kế hoạch trong ngày.',
    ['Good morning! Lovely weather today, isn\'t it?', 'Are you going to work?', 'Do you have any plans for the weekend?', 'Have a nice day!'],
    ['Good morning!', 'Yes, it\'s…', 'I\'m going to…']),
  R('r03', 'social', 'Making a new friend', 'Kết bạn mới', 'beginner',
    'Bạn tham gia một câu lạc bộ tiếng Anh và nói chuyện với thành viên mới.', 'A new club member', 'Bạn',
    'Hỏi han sở thích, tìm điểm chung.',
    ['Hi! Is this your first time at the club?', 'Why do you want to learn English?', 'What do you like to do in your free time?', 'Would you like to practise together sometime?'],
    ['Yes, it\'s my first time.', 'I want to learn English because…', 'I like…']),
  R('r04', 'social', 'Inviting a friend to dinner', 'Mời bạn đi ăn tối', 'intermediate',
    'Bạn muốn mời một người bạn đi ăn tối cuối tuần này.', 'Your friend, a bit busy', 'Bạn',
    'Mời, thống nhất ngày giờ, địa điểm.',
    ['Hey! What\'s up?', 'Dinner sounds nice. When were you thinking?', 'Hmm, I\'m busy that evening. Is another day possible?', 'Where shall we meet?'],
    ['Would you like to have dinner…?', 'How about…?', 'Let\'s meet at…']),
  R('r05', 'social', 'Declining an invitation politely', 'Từ chối lời mời khéo léo', 'intermediate',
    'Một đồng nghiệp mời bạn đi hát karaoke tối nay nhưng bạn bận.', 'A colleague who really wants you to come', 'Bạn',
    'Từ chối lịch sự, giải thích lý do, đề xuất dịp khác.',
    ['We\'re going to karaoke tonight. Do you want to come?', 'Oh no! Why not?', 'Are you sure? It will be really fun.', 'Okay. Maybe next time then?'],
    ['Thanks for inviting me, but…', 'I\'m afraid I can\'t…', 'Maybe next time!']),
  R('r06', 'social', 'Catching up with an old friend', 'Gặp lại bạn cũ', 'intermediate',
    'Bạn tình cờ gặp lại một người bạn cũ sau nhiều năm.', 'An old school friend', 'Bạn',
    'Hỏi thăm, kể về cuộc sống hiện tại.',
    ['Wow, is that you? Long time no see!', 'What have you been doing all these years?', 'Are you married? Do you have kids?', 'We should keep in touch. What\'s your number?'],
    ['It\'s been ages!', 'These days I…', 'Let\'s keep in touch.']),
  R('r07', 'social', 'Talking about your family', 'Nói về gia đình', 'beginner',
    'Một người bạn nước ngoài hỏi về gia đình bạn.', 'A curious foreign friend', 'Bạn',
    'Giới thiệu các thành viên gia đình, công việc, sở thích.',
    ['How big is your family?', 'Do you have any brothers or sisters?', 'What do your parents do?', 'Do you live with your family?'],
    ['There are … people in my family.', 'I have…', 'My father is a…']),
  R('r08', 'social', 'Giving your opinion about a movie', 'Nêu ý kiến về một bộ phim', 'advanced',
    'Bạn và một người bạn vừa xem xong một bộ phim.', 'A friend who has a different opinion', 'Bạn',
    'Nêu ý kiến, giải thích lý do, đồng ý / phản đối lịch sự.',
    ['So, what did you think of the movie?', 'Really? I thought the ending was boring. Why did you like it?', 'Who was your favorite character?', 'Would you recommend it to other people?'],
    ['In my opinion…', 'I see your point, but…', 'I would recommend it because…']),
  // --- Shopping & services
  R('r09', 'service', 'Buying clothes', 'Mua quần áo', 'beginner',
    'Bạn đang ở một cửa hàng quần áo và muốn mua một chiếc áo.', 'A shop assistant', 'Khách hàng',
    'Hỏi size, màu, thử đồ, hỏi giá.',
    ['Hello! Can I help you?', 'What size are you?', 'Would you like to try it on?', 'How would you like to pay?'],
    ['I\'m looking for…', 'Do you have it in…?', 'How much is it?']),
  R('r10', 'service', 'Ordering food at a restaurant', 'Gọi món ở nhà hàng', 'beginner',
    'Bạn đi ăn ở một nhà hàng có thực đơn tiếng Anh.', 'A waiter', 'Khách hàng',
    'Gọi món, hỏi về món ăn, gọi đồ uống.',
    ['Good evening. Are you ready to order?', 'Would you like a starter?', 'How would you like your steak?', 'Anything to drink?'],
    ['I\'d like…', 'What do you recommend?', 'Can I have…?']),
  R('r11', 'service', 'Ordering coffee', 'Gọi cà phê', 'beginner',
    'Bạn mua cà phê ở một quán đông khách.', 'A barista', 'Khách hàng',
    'Gọi đồ uống, chọn size, mang đi hay uống tại chỗ.',
    ['Hi! What can I get for you?', 'Hot or iced?', 'For here or to go?', 'Can I have your name for the order?'],
    ['Can I have…?', 'Iced, please.', 'To go, please.']),
  R('r12', 'service', 'Returning a faulty product', 'Đổi trả sản phẩm lỗi', 'advanced',
    'Chiếc tai nghe bạn mua hôm qua bị hỏng một bên.', 'A customer service staff member following store policy', 'Khách hàng',
    'Giải thích vấn đề, yêu cầu đổi hoặc hoàn tiền.',
    ['Hello, how can I help you today?', 'I see. Do you have the receipt?', 'We can repair it, but it takes two weeks. Is that okay?', 'Would you prefer an exchange or a refund?'],
    ['I bought this… but…', 'I\'d like to exchange it.', 'Could I get a refund?']),
  R('r13', 'service', 'Complaining about a wrong order', 'Phàn nàn vì giao sai món', 'advanced',
    'Bạn gọi món giao tận nơi nhưng nhận sai món.', 'A delivery app support agent', 'Khách hàng',
    'Mô tả vấn đề rõ ràng, lịch sự, đề nghị giải pháp.',
    ['Hello, thank you for contacting support. What\'s the problem?', 'I\'m sorry. What did you order, and what did you receive?', 'Would you like a new order or a refund?', 'Is there anything else I can help you with?'],
    ['I ordered… but I received…', 'I\'d prefer…', 'Thank you for your help.']),
  R('r14', 'service', 'Booking a table by phone', 'Đặt bàn qua điện thoại', 'intermediate',
    'Bạn gọi điện đặt bàn cho 4 người vào tối thứ Sáu.', 'A restaurant receptionist', 'Khách hàng',
    'Đặt bàn: số người, ngày giờ, tên, yêu cầu đặc biệt.',
    ['Good afternoon, Saigon Kitchen. How can I help you?', 'For how many people?', 'What time would you like?', 'Can I have your name and phone number?'],
    ['I\'d like to book a table for…', 'At seven o\'clock, please.', 'My name is…']),
  R('r15', 'service', 'At the supermarket checkout', 'Thanh toán ở siêu thị', 'beginner',
    'Bạn thanh toán ở quầy thu ngân siêu thị.', 'A cashier', 'Khách hàng',
    'Trả lời câu hỏi của thu ngân, thanh toán.',
    ['Hello! Did you find everything you needed?', 'Do you need a bag?', 'Do you have a member card?', 'Cash or card?'],
    ['Yes, thank you.', 'No, I don\'t need a bag.', 'By card, please.']),
  R('r16', 'service', 'Getting a haircut', 'Đi cắt tóc', 'intermediate',
    'Bạn đi cắt tóc và cần mô tả kiểu tóc mình muốn.', 'A hairdresser', 'Khách hàng',
    'Mô tả kiểu tóc, độ dài, yêu cầu thêm.',
    ['Hi! What would you like today?', 'How short do you want it?', 'Do you want me to wash it first?', 'How does it look?'],
    ['Just a trim, please.', 'Not too short.', 'It looks great, thanks!']),
  // --- Travel
  R('r17', 'travel', 'Asking for directions', 'Hỏi đường', 'beginner',
    'Bạn đang du lịch và muốn đến bảo tàng thành phố.', 'A helpful local', 'Khách du lịch',
    'Hỏi đường, xác nhận lại chỉ dẫn, hỏi khoảng cách.',
    ['Hi, do you need help?', 'Where do you want to go?', 'Do you want to walk or take a bus?', 'Do you understand the way?'],
    ['Excuse me, how do I get to…?', 'Is it far?', 'So I turn left at…?']),
  R('r18', 'travel', 'Taking a taxi', 'Đi taxi', 'beginner',
    'Bạn bắt taxi từ sân bay về khách sạn.', 'A taxi driver', 'Hành khách',
    'Nói điểm đến, hỏi giá và thời gian.',
    ['Good morning! Where to?', 'Do you have the address?', 'It takes about thirty minutes. Is that okay?', 'Here we are. Do you need a receipt?'],
    ['Please take me to…', 'How long does it take?', 'Keep the change.']),
  R('r19', 'travel', 'Checking in at a hotel', 'Nhận phòng khách sạn', 'intermediate',
    'Bạn đến khách sạn để nhận phòng đã đặt.', 'A hotel receptionist', 'Khách',
    'Nhận phòng, hỏi giờ ăn sáng, wifi, giờ trả phòng.',
    ['Good evening! Welcome. Do you have a reservation?', 'May I see your passport, please?', 'Would you like breakfast in the morning?', 'Is there anything else you need?'],
    ['I have a reservation under…', 'What time is breakfast?', 'What\'s the wifi password?']),
  R('r20', 'travel', 'At the airport check-in', 'Làm thủ tục ở sân bay', 'intermediate',
    'Bạn làm thủ tục cho chuyến bay đi Singapore.', 'An airline check-in staff', 'Hành khách',
    'Đưa giấy tờ, ký gửi hành lý, chọn chỗ ngồi.',
    ['Good morning. Where are you flying today?', 'How many bags are you checking in?', 'Would you like a window or an aisle seat?', 'Boarding starts at 9:15 at gate 12. Any questions?'],
    ['I\'m flying to…', 'Just one bag.', 'A window seat, please.']),
  R('r21', 'travel', 'Buying a train ticket', 'Mua vé tàu', 'intermediate',
    'Bạn mua vé tàu đi Nha Trang ở quầy vé.', 'A ticket seller', 'Hành khách',
    'Hỏi giờ tàu, loại ghế, giá vé.',
    ['Hello. Where would you like to go?', 'One way or return?', 'Seat or sleeper?', 'The train leaves at 8 p.m. Is that okay?'],
    ['A ticket to…, please.', 'One way, please.', 'How much is a sleeper?']),
  R('r22', 'travel', 'A problem with your hotel room', 'Phòng khách sạn có vấn đề', 'advanced',
    'Máy lạnh trong phòng khách sạn không hoạt động và phòng rất ồn.', 'A hotel manager', 'Khách',
    'Phàn nàn lịch sự, yêu cầu sửa hoặc đổi phòng.',
    ['Good evening. I heard there is a problem with your room?', 'I\'m very sorry. When did you notice it?', 'Our technician can come in one hour, or we can move you. Which do you prefer?', 'Is there anything else we can do?'],
    ['The air conditioner isn\'t working.', 'Could I change rooms?', 'I\'d appreciate it.']),
  R('r23', 'travel', 'Asking a local for recommendations', 'Hỏi người địa phương gợi ý chỗ chơi', 'intermediate',
    'Bạn hỏi nhân viên khách sạn nên đi đâu, ăn gì ở thành phố.', 'A friendly local', 'Khách du lịch',
    'Hỏi gợi ý, giải thích sở thích của mình.',
    ['Hi! Is this your first time here?', 'What kind of places do you like?', 'Do you like trying local food?', 'How many days are you staying?'],
    ['What do you recommend?', 'I\'m interested in…', 'Is it worth visiting?']),
  // --- Health & daily life
  R('r24', 'life', 'At the doctor\'s', 'Đi khám bác sĩ', 'intermediate',
    'Bạn bị đau họng và sốt nhẹ, đi khám ở phòng khám.', 'A doctor', 'Bệnh nhân',
    'Mô tả triệu chứng, trả lời câu hỏi, hiểu lời dặn.',
    ['Hello, please sit down. What seems to be the problem?', 'How long have you had these symptoms?', 'Are you taking any medicine now?', 'Do you have any questions?'],
    ['I have a…', 'It started… days ago.', 'How often should I take it?']),
  R('r25', 'life', 'At the pharmacy', 'Mua thuốc', 'beginner',
    'Bạn bị đau đầu và đến nhà thuốc.', 'A pharmacist', 'Khách hàng',
    'Mô tả triệu chứng, hỏi cách dùng thuốc.',
    ['Hello. What can I do for you?', 'How long have you had a headache?', 'Do you have any allergies?', 'Take one tablet after meals. Is that clear?'],
    ['I have a headache.', 'Since yesterday.', 'How many times a day?']),
  R('r26', 'life', 'Calling to make an appointment', 'Gọi điện đặt lịch hẹn', 'intermediate',
    'Bạn gọi điện đặt lịch khám răng.', 'A dental clinic receptionist', 'Khách hàng',
    'Đặt lịch, chọn ngày giờ, xác nhận thông tin.',
    ['Smile Dental Clinic, good morning.', 'What is the reason for your visit?', 'We have Tuesday at 10 a.m. or Thursday at 3 p.m. Which is better?', 'Can I have your full name and phone number?'],
    ['I\'d like to make an appointment.', 'Thursday is better for me.', 'My name is…']),
  R('r27', 'life', 'Talking to a landlord about a repair', 'Báo chủ nhà sửa chữa', 'advanced',
    'Vòi nước trong căn hộ bạn thuê bị rò rỉ ba ngày nay.', 'Your landlord, a little slow to act', 'Người thuê nhà',
    'Mô tả sự cố, yêu cầu sửa sớm, thống nhất thời gian.',
    ['Hello? Is something wrong with the apartment?', 'Hmm, is it really serious?', 'I can send someone next week. Is that okay?', 'Okay. When will you be at home?'],
    ['The tap has been leaking for…', 'It\'s getting worse.', 'Could someone come by…?']),
  R('r28', 'life', 'Chatting with a coworker at lunch', 'Nói chuyện với đồng nghiệp giờ ăn trưa', 'intermediate',
    'Giờ nghỉ trưa, bạn ngồi ăn cùng một đồng nghiệp mới.', 'A friendly new coworker', 'Bạn',
    'Nói chuyện tự nhiên về món ăn, công việc, cuối tuần.',
    ['Is this seat free?', 'What are you having? It looks good.', 'How long have you worked here?', 'Any plans for the weekend?'],
    ['Sure, go ahead.', 'I\'m having…', 'I\'ve worked here for…']),
  R('r29', 'life', 'Making weekend plans', 'Lên kế hoạch cuối tuần', 'intermediate',
    'Bạn và một người bạn bàn xem cuối tuần làm gì.', 'A friend with different ideas', 'Bạn',
    'Đưa ra gợi ý, so sánh lựa chọn, thống nhất kế hoạch.',
    ['What should we do this weekend?', 'Hmm, I\'m not sure. Why do you want to do that?', 'What if it rains?', 'Okay, so what time and where?'],
    ['Why don\'t we…?', 'How about…?', 'Let\'s meet at…']),
  R('r30', 'life', 'Talking about your daily routine', 'Nói về thói quen hằng ngày', 'beginner',
    'Một người bạn hỏi về một ngày bình thường của bạn.', 'A curious friend', 'Bạn',
    'Kể lịch sinh hoạt một ngày bằng thì hiện tại đơn.',
    ['What time do you usually get up?', 'What do you do in the morning?', 'How do you go to work?', 'What do you do in the evening?'],
    ['I usually get up at…', 'Then I…', 'In the evening, I…']),
];

// ---------------------------------------------------------------- Conversation
export const CONVERSATION_MODES = {
  beginner: { label: 'Beginner Conversation', vi: 'AI nói chậm, câu ngắn, từ vựng đơn giản', rate: 0.8 },
  normal: { label: 'Normal Conversation', vi: 'Tốc độ bình thường, chủ đề đời sống', rate: 1 },
  professional: { label: 'Advanced Conversation', vi: 'Hội thoại tự nhiên, AI hỏi sâu, yêu cầu giải thích và nêu ý kiến', rate: 1 },
};

export const CONVERSATION_TOPICS = [
  { id: 'about', mode: 'beginner', title: 'About you', vi: 'Về bản thân bạn',
    questions: ['Hello! What\'s your name?', 'Where are you from?', 'What do you do?', 'Do you have any brothers or sisters?', 'What do you like doing?'] },
  { id: 'routine', mode: 'beginner', title: 'Your daily routine', vi: 'Thói quen hằng ngày',
    questions: ['What time do you get up?', 'What do you eat for breakfast?', 'How do you go to work or school?', 'What do you do after work?', 'What time do you go to bed?'] },
  { id: 'food', mode: 'beginner', title: 'Food you like', vi: 'Món ăn bạn thích',
    questions: ['What is your favorite food?', 'Can you cook?', 'Do you like spicy food?', 'Where do you usually eat lunch?', 'What is a famous dish in your hometown?'] },
  { id: 'weekend', mode: 'normal', title: 'Weekends', vi: 'Cuối tuần',
    questions: ['What did you do last weekend?', 'Who did you spend it with?', 'What is your ideal weekend?', 'Do you prefer staying home or going out?', 'What are your plans for next weekend?'] },
  { id: 'hobbies', mode: 'normal', title: 'Hobbies', vi: 'Sở thích',
    questions: ['What do you do in your free time?', 'How did you start this hobby?', 'How often do you do it?', 'Is there a new hobby you want to try?', 'Why do you think hobbies are important?'] },
  { id: 'travel', mode: 'normal', title: 'Travel', vi: 'Du lịch',
    questions: ['Where did you go on your last trip?', 'What did you like most about it?', 'Do you prefer the beach or the mountains?', 'Where would you like to go next?', 'Do you like travelling alone or with friends?'] },
  { id: 'shopping', mode: 'normal', title: 'Shopping', vi: 'Mua sắm',
    questions: ['Do you like shopping?', 'Do you prefer shopping online or in stores?', 'What was the last thing you bought?', 'Do you compare prices before buying?', 'Have you ever returned something you bought?'] },
  { id: 'city', mode: 'professional', title: 'City life vs. countryside', vi: 'Thành phố hay nông thôn',
    questions: ['Do you prefer living in the city or the countryside? Why?', 'What are the biggest problems in your city?', 'How could your city be a better place to live?', 'Would you move to another country to live?', 'Where do you see yourself living in ten years?'] },
  { id: 'technology', mode: 'professional', title: 'Technology in daily life', vi: 'Công nghệ trong đời sống',
    questions: ['How much time do you spend on your phone every day?', 'Do you think social media makes people happier?', 'What app could you not live without? Why?', 'Should children have smartphones? Why or why not?', 'How will technology change our lives in the future?'] },
];

// ---------------------------------------------------------------- Daily practice topics
export const DAILY_TOPICS = [
  { title: 'Introduce yourself', vi: 'Giới thiệu bản thân', questions: ['Please introduce yourself.', 'What do you do every day?', 'What are you good at?'] },
  { title: 'Describe your morning', vi: 'Kể về buổi sáng của bạn', questions: ['What did you do this morning?', 'What did you have for breakfast?', 'How did you feel?'] },
  { title: 'Talk about your weekend', vi: 'Kể về cuối tuần', questions: ['What did you do last weekend?', 'What was the best part?', 'What will you do next weekend?'] },
  { title: 'Your favorite place', vi: 'Nơi bạn thích nhất', questions: ['What is your favorite place in your city?', 'Why do you like it?', 'Who do you go there with?'] },
  { title: 'Ordering food', vi: 'Gọi món', questions: ['Imagine you are in a restaurant. What would you like to order?', 'What would you like to drink?', 'How would you ask for the bill?'] },
  { title: 'Describe your family', vi: 'Mô tả gia đình', questions: ['How many people are there in your family?', 'Who are you closest to?', 'What do you usually do together?'] },
  { title: 'A trip you remember', vi: 'Một chuyến đi đáng nhớ', questions: ['Tell me about a trip you remember.', 'What happened there?', 'Would you go back? Why?'] },
  { title: 'Your health habits', vi: 'Thói quen sức khỏe', questions: ['What do you do to stay healthy?', 'How often do you exercise?', 'What healthy habit do you want to start?'] },
  { title: 'Making plans with a friend', vi: 'Hẹn bạn đi chơi', questions: ['Invite me to do something this weekend.', 'Where and when shall we meet?', 'What if it rains?'] },
  { title: 'Give your opinion', vi: 'Nêu ý kiến', questions: ['Is it better to live alone or with family? Why?', 'Can you give an example?', 'What do other people think about this?'] },
];

// ---------------------------------------------------------------- Placement / exit test
export const TEST_BANK = [
  { q: 'Choose the correct sentence.', opts: ['Yesterday I go to the market.', 'Yesterday I went to the market.', 'Yesterday I going to the market.'], a: 1 },
  { q: 'Choose the correct sentence.', opts: ['She go to work by bus.', 'She goes to work by bus.', 'She going to work by bus.'], a: 1 },
  { q: '"Nice to ___ you."', opts: ['meet', 'meeting', 'met'], a: 0 },
  { q: '"Delicious" means…', opts: ['Ngon', 'Đắt', 'Cay'], a: 0 },
  { q: '"How ___ is this shirt?"', opts: ['many', 'much', 'long'], a: 1 },
  { q: '"I\'m afraid I can\'t make it" means…', opts: ['Tôi sợ quá', 'Tôi e là không đến được', 'Tôi làm được'], a: 1 },
  { q: '"I look forward to ___ you."', opts: ['see', 'seeing', 'saw'], a: 1 },
  { q: 'Choose the most polite request.', opts: ['Give me the menu.', 'Could I see the menu, please?', 'Menu!'], a: 1 },
  { q: 'Choose the correct sentence.', opts: ['I have three brother.', 'I have three brothers.', 'I has three brothers.'], a: 1 },
  { q: '"Luggage" is…', opts: ['Hành lý', 'Hộ chiếu', 'Vé máy bay'], a: 0 },
  { q: 'Choose the correct question.', opts: ['Where you are from?', 'Where are you from?', 'Where do you from?'], a: 1 },
  { q: '"Turn left ___ the traffic light."', opts: ['at', 'on', 'in'], a: 0 },
  { q: '"I have a headache" means…', opts: ['Tôi bị đau đầu', 'Tôi bị sốt', 'Tôi bị ho'], a: 0 },
  { q: 'Choose the correct sentence.', opts: ['Can you discuss about this?', 'Can you discuss this?', 'Can you discussing this?'], a: 1 },
  { q: '"Hold on, please" means…', opts: ['Vui lòng chờ máy', 'Vui lòng ngồi xuống', 'Vui lòng nói to'], a: 0 },
  { q: '"Would you like to join us?" is…', opts: ['A complaint', 'An invitation', 'An apology'], a: 1 },
];

// ---------------------------------------------------------------- 90-day path
export const PHASES = [
  { from: 1, to: 30, level: 'beginner', name: 'BEGINNER', focus: ['Phát âm', 'Chào hỏi & giới thiệu', 'Nghe câu ngắn', 'Mua sắm & gọi món', 'Nói câu đơn giản'], modules: ['m1', 'm2', 'm3', 'm4'] },
  { from: 31, to: 60, level: 'intermediate', name: 'INTERMEDIATE', focus: ['Hỏi đường', 'Gọi điện', 'Đi khám & mua thuốc', 'Du lịch & khách sạn', 'Kể chuyện ở quá khứ'], modules: ['m5', 'm6', 'm7', 'm8'] },
  { from: 61, to: 90, level: 'advanced', name: 'ADVANCED', focus: ['Mời & từ chối khéo', 'Nêu ý kiến', 'Phàn nàn & giải quyết vấn đề', 'Hội thoại tự nhiên', 'Kể chuyện dài'], modules: ['m9', 'm10', 'm6'] },
];

export function dayPlan(day) {
  const ph = PHASES.find(p => day >= p.from && day <= p.to) || PHASES[0];
  const idx = day - ph.from;
  const span = ph.to - ph.from + 1;
  const moduleId = ph.modules[Math.min(ph.modules.length - 1, Math.floor(idx / Math.ceil(span / ph.modules.length)))];
  const lessons = LISTENING.filter(l => l.level === ph.level);
  const roles = ROLEPLAYS.filter(r => r.level === ph.level);
  const topics = CONVERSATION_TOPICS.filter(t => t.mode === (ph.level === 'beginner' ? 'beginner' : ph.level === 'intermediate' ? 'normal' : 'professional'));
  return {
    day, phase: ph, moduleId,
    focus: ph.focus[idx % ph.focus.length],
    listeningId: lessons[idx % lessons.length].id,
    roleplayId: roles[idx % roles.length].id,
    topicId: topics[idx % topics.length].id,
    daily: DAILY_TOPICS[(day - 1) % DAILY_TOPICS.length],
    test: day === 1 ? 'placement' : day === 90 ? 'exit' : null,
  };
}

// ---------------------------------------------------------------- helpers
export const ALL_VOCAB = MODULES.flatMap(m => m.vocab.map(v => ({ ...v, moduleId: m.id })));
export const ALL_SENTENCES = MODULES.flatMap(m => m.sentences.map(s => ({ ...s, moduleId: m.id })));

export const WORD_IPA = (() => {
  const map = {};
  for (const v of ALL_VOCAB) {
    const words = v.t.toLowerCase().split(/\s+/);
    const ipas = v.ipa.split(/\s+/);
    if (words.length === ipas.length) words.forEach((w, i) => { if (!map[w]) map[w] = ipas[i]; });
  }
  for (const s of ALL_SENTENCES) {
    const words = s.en.toLowerCase().replace(/[^a-z0-9'\s-]/g, '').split(/\s+/);
    const ipas = s.ipa.split(/\s+/);
    if (words.length === ipas.length) words.forEach((w, i) => { if (!map[w]) map[w] = ipas[i]; });
  }
  return map;
})();

export const CORE_DEMO = {
  en: 'Yesterday I went to the market and bought two apples.',
  ipa: 'ˈjestərdeɪ aɪ went tə ðə ˈmɑːrkɪt ənd bɔːt tuː ˈæpəlz',
  vi: 'Hôm qua tôi đi chợ và mua hai quả táo.',
  note: '"Yesterday" → thì quá khứ: go → went, buy → bought. "two apples" cần "s" vì số nhiều.',
};

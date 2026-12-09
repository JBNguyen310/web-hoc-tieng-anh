// ============================================================
// data.js — KHO TỪ VỰNG
// Muốn thêm từ mới? Chỉ cần thêm một dòng { en, ipa, vi, ex, exVi }
// vào chủ đề bạn muốn. Muốn thêm chủ đề? Sao chép cả một khối { id, name, words }.
//   en   = từ tiếng Anh
//   ipa  = phiên âm
//   vi   = nghĩa tiếng Việt
//   ex   = câu ví dụ tiếng Anh
//   exVi = nghĩa của câu ví dụ
// ============================================================

const TOPICS = [
  {
    id: "greetings", name: "Chào hỏi", words: [
      { en: "hello", ipa: "/həˈloʊ/", vi: "xin chào", ex: "Hello, my name is Lan.", exVi: "Xin chào, tên tôi là Lan." },
      { en: "goodbye", ipa: "/ɡʊdˈbaɪ/", vi: "tạm biệt", ex: "Goodbye, see you tomorrow.", exVi: "Tạm biệt, hẹn gặp lại ngày mai." },
      { en: "thank you", ipa: "/ˈθæŋk juː/", vi: "cảm ơn", ex: "Thank you for your help.", exVi: "Cảm ơn bạn đã giúp đỡ." },
      { en: "please", ipa: "/pliːz/", vi: "làm ơn", ex: "Please sit down.", exVi: "Mời bạn ngồi xuống." },
      { en: "sorry", ipa: "/ˈsɑːri/", vi: "xin lỗi", ex: "Sorry, I am late.", exVi: "Xin lỗi, tôi đến muộn." },
      { en: "welcome", ipa: "/ˈwelkəm/", vi: "chào mừng", ex: "Welcome to my house.", exVi: "Chào mừng đến nhà tôi." },
      { en: "morning", ipa: "/ˈmɔːrnɪŋ/", vi: "buổi sáng", ex: "Good morning, teacher.", exVi: "Chào buổi sáng, thưa thầy/cô." },
      { en: "friend", ipa: "/frend/", vi: "bạn bè", ex: "She is my best friend.", exVi: "Cô ấy là bạn thân nhất của tôi." }
    ]
  },
  {
    id: "family", name: "Gia đình", words: [
      { en: "mother", ipa: "/ˈmʌðər/", vi: "mẹ", ex: "My mother is a nurse.", exVi: "Mẹ tôi là y tá." },
      { en: "father", ipa: "/ˈfɑːðər/", vi: "bố", ex: "My father cooks dinner.", exVi: "Bố tôi nấu bữa tối." },
      { en: "sister", ipa: "/ˈsɪstər/", vi: "chị / em gái", ex: "I have one sister.", exVi: "Tôi có một chị gái." },
      { en: "brother", ipa: "/ˈbrʌðər/", vi: "anh / em trai", ex: "My brother plays football.", exVi: "Anh trai tôi chơi bóng đá." },
      { en: "grandmother", ipa: "/ˈɡrænmʌðər/", vi: "bà", ex: "My grandmother tells stories.", exVi: "Bà tôi kể chuyện." },
      { en: "baby", ipa: "/ˈbeɪbi/", vi: "em bé", ex: "The baby is sleeping.", exVi: "Em bé đang ngủ." },
      { en: "family", ipa: "/ˈfæməli/", vi: "gia đình", ex: "I love my family.", exVi: "Tôi yêu gia đình tôi." },
      { en: "son", ipa: "/sʌn/", vi: "con trai", ex: "Their son is five years old.", exVi: "Con trai họ năm tuổi." }
    ]
  },
  {
    id: "food", name: "Đồ ăn", words: [
      { en: "rice", ipa: "/raɪs/", vi: "cơm, gạo", ex: "We eat rice every day.", exVi: "Chúng tôi ăn cơm mỗi ngày." },
      { en: "water", ipa: "/ˈwɔːtər/", vi: "nước", ex: "Can I have some water?", exVi: "Cho tôi xin chút nước được không?" },
      { en: "bread", ipa: "/bred/", vi: "bánh mì", ex: "I eat bread for breakfast.", exVi: "Tôi ăn bánh mì vào bữa sáng." },
      { en: "apple", ipa: "/ˈæpl/", vi: "quả táo", ex: "This apple is sweet.", exVi: "Quả táo này ngọt." },
      { en: "egg", ipa: "/eɡ/", vi: "quả trứng", ex: "She cooks two eggs.", exVi: "Cô ấy nấu hai quả trứng." },
      { en: "chicken", ipa: "/ˈtʃɪkɪn/", vi: "thịt gà, con gà", ex: "I like chicken soup.", exVi: "Tôi thích súp gà." },
      { en: "fish", ipa: "/fɪʃ/", vi: "cá", ex: "The fish is fresh.", exVi: "Con cá còn tươi." },
      { en: "milk", ipa: "/mɪlk/", vi: "sữa", ex: "Children drink milk.", exVi: "Trẻ em uống sữa." }
    ]
  },
  {
    id: "colors", name: "Màu sắc", words: [
      { en: "red", ipa: "/red/", vi: "màu đỏ", ex: "The apple is red.", exVi: "Quả táo màu đỏ." },
      { en: "blue", ipa: "/bluː/", vi: "màu xanh dương", ex: "The sky is blue.", exVi: "Bầu trời màu xanh." },
      { en: "green", ipa: "/ɡriːn/", vi: "màu xanh lá", ex: "The leaves are green.", exVi: "Những chiếc lá màu xanh." },
      { en: "yellow", ipa: "/ˈjeloʊ/", vi: "màu vàng", ex: "I have a yellow bag.", exVi: "Tôi có một cái túi màu vàng." },
      { en: "black", ipa: "/blæk/", vi: "màu đen", ex: "My cat is black.", exVi: "Con mèo của tôi màu đen." },
      { en: "white", ipa: "/waɪt/", vi: "màu trắng", ex: "Snow is white.", exVi: "Tuyết màu trắng." },
      { en: "orange", ipa: "/ˈɔːrɪndʒ/", vi: "màu cam, quả cam", ex: "She wears an orange hat.", exVi: "Cô ấy đội một chiếc mũ màu cam." },
      { en: "pink", ipa: "/pɪŋk/", vi: "màu hồng", ex: "The flowers are pink.", exVi: "Những bông hoa màu hồng." }
    ]
  },
  {
    id: "animals", name: "Động vật", words: [
      { en: "dog", ipa: "/dɔːɡ/", vi: "con chó", ex: "The dog runs fast.", exVi: "Con chó chạy nhanh." },
      { en: "cat", ipa: "/kæt/", vi: "con mèo", ex: "The cat is on the bed.", exVi: "Con mèo ở trên giường." },
      { en: "bird", ipa: "/bɜːrd/", vi: "con chim", ex: "A bird is singing.", exVi: "Một con chim đang hót." },
      { en: "horse", ipa: "/hɔːrs/", vi: "con ngựa", ex: "He rides a horse.", exVi: "Anh ấy cưỡi ngựa." },
      { en: "cow", ipa: "/kaʊ/", vi: "con bò", ex: "The cow gives milk.", exVi: "Con bò cho sữa." },
      { en: "duck", ipa: "/dʌk/", vi: "con vịt", ex: "Ducks swim in the pond.", exVi: "Vịt bơi trong ao." },
      { en: "elephant", ipa: "/ˈelɪfənt/", vi: "con voi", ex: "The elephant is very big.", exVi: "Con voi rất to." },
      { en: "monkey", ipa: "/ˈmʌŋki/", vi: "con khỉ", ex: "The monkey eats a banana.", exVi: "Con khỉ ăn một quả chuối." }
    ]
  },
  {
    id: "verbs", name: "Hoạt động", words: [
      { en: "eat", ipa: "/iːt/", vi: "ăn", ex: "We eat lunch at noon.", exVi: "Chúng tôi ăn trưa lúc giữa trưa." },
      { en: "drink", ipa: "/drɪŋk/", vi: "uống", ex: "I drink tea.", exVi: "Tôi uống trà." },
      { en: "sleep", ipa: "/sliːp/", vi: "ngủ", ex: "I sleep at ten o'clock.", exVi: "Tôi ngủ lúc mười giờ." },
      { en: "go", ipa: "/ɡoʊ/", vi: "đi", ex: "I go to school.", exVi: "Tôi đi học." },
      { en: "read", ipa: "/riːd/", vi: "đọc", ex: "She reads a book.", exVi: "Cô ấy đọc một cuốn sách." },
      { en: "write", ipa: "/raɪt/", vi: "viết", ex: "Write your name here.", exVi: "Hãy viết tên bạn ở đây." },
      { en: "speak", ipa: "/spiːk/", vi: "nói", ex: "Do you speak English?", exVi: "Bạn có nói tiếng Anh không?" },
      { en: "listen", ipa: "/ˈlɪsn/", vi: "nghe", ex: "Listen to the teacher.", exVi: "Hãy nghe thầy cô giảng." }
    ]
  }
];

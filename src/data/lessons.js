// ============================================================
// NỘI DUNG 30 NGÀY — viết tĩnh để không tốn API khi đọc bài
// type: 'lesson' | 'checkpoint' | 'graduation'
// concepts: mã khái niệm, dùng cho hàng đợi ôn tập có trọng số
// ============================================================

export const LESSONS = [
  // ---------------- TUẦN 1: LÀM QUEN ----------------
  {
    day: 1, week: 1, type: 'lesson',
    title: 'Chào Claude', subtitle: 'Cuộc trò chuyện đầu tiên',
    concepts: ['chat-basic'],
    terms: [
      { en: 'AI Assistant', vi: 'trợ lý trí tuệ nhân tạo' },
      { en: 'Chat', vi: 'trò chuyện, hội thoại' },
    ],
    theory: [
      { h: 'Claude là gì?', p: 'Claude là một trợ lý AI (AI Assistant – trợ lý trí tuệ nhân tạo) do công ty Anthropic tạo ra. Bạn trò chuyện với Claude bằng ngôn ngữ tự nhiên — gõ tiếng Việt bình thường như nhắn tin với một người bạn hiểu biết.' },
      { h: 'Claude làm được gì?', p: 'Trả lời câu hỏi, giải thích khái niệm, viết và sửa văn bản, dịch thuật, lên kế hoạch, phân tích tài liệu, viết code... Điều quan trọng nhất hôm nay: đừng ngại — không có câu hỏi nào là "ngớ ngẩn".' },
      { h: 'Nguyên tắc ngày 1', p: 'Hỏi như hỏi một người thật. Viết đủ ý, đủ câu. Nếu câu trả lời chưa đúng ý, cứ nói lại — Claude không phật lòng.' },
    ],
    exercise: {
      task: 'Mở Claude (claude.ai) và hỏi 3 câu về 3 chủ đề khác nhau trong đời sống của bạn (ví dụ: nấu ăn, sức khỏe, công việc). Sau đó quay lại đây, dán câu hỏi bạn thấy Claude trả lời hay nhất và mô tả ngắn vì sao bạn thấy hay.',
      hint: 'Chọn câu hỏi thật sự có ích cho bạn hôm nay, đừng hỏi cho có.',
    },
    quickCheck: [
      'Bằng lời của bạn: Claude là gì và khác gì so với công cụ tìm kiếm Google?',
      'Kể một việc trong cuộc sống của bạn mà bạn nghĩ Claude giúp được.',
    ],
  },
  {
    day: 2, week: 1, type: 'lesson',
    title: 'Prompt là gì?', subtitle: 'Câu lệnh — cách bạn "đặt hàng" AI',
    concepts: ['prompt'],
    terms: [
      { en: 'Prompt', vi: 'câu lệnh / lời nhắc — nội dung bạn gửi cho AI' },
      { en: 'Output', vi: 'kết quả đầu ra — câu trả lời của AI' },
    ],
    theory: [
      { h: 'Prompt = bản đặt hàng', p: 'Prompt (câu lệnh) là toàn bộ những gì bạn gõ gửi cho Claude. Prompt giống như tờ phiếu đặt món: ghi càng rõ, món ra càng đúng ý. "Cho tôi món gì đó" sẽ ra món ngẫu nhiên; "cho tôi phở bò tái, ít hành, thêm chanh" sẽ ra đúng thứ bạn muốn.' },
      { h: 'Prompt tốt có gì?', p: 'Ba thành phần cơ bản: (1) Việc cần làm — viết, tóm tắt, giải thích, so sánh...; (2) Chi tiết cụ thể — về cái gì, cho ai, dài bao nhiêu; (3) Kết quả mong muốn — dạng danh sách, bảng, hay đoạn văn.' },
      { h: 'So sánh nhanh', p: 'Prompt yếu: "viết về du lịch". Prompt tốt: "Viết đoạn giới thiệu 150 chữ về du lịch Đà Lạt cho gia đình có con nhỏ, giọng thân thiện, nhấn mạnh hoạt động ngoài trời."' },
    ],
    exercise: {
      task: 'Viết 1 prompt yếu (cố tình mơ hồ) và 1 prompt tốt cho cùng một nhu cầu thật của bạn. Dán cả hai vào đây.',
      hint: 'Prompt tốt cần đủ: việc cần làm + chi tiết + kết quả mong muốn.',
    },
    quickCheck: [
      'Prompt là gì? Giải thích bằng một phép so sánh đời thường của riêng bạn.',
      'Ba thành phần của một prompt tốt là gì?',
    ],
  },
  {
    day: 3, week: 1, type: 'lesson',
    title: 'Context — Ngữ cảnh', subtitle: 'AI chỉ biết những gì bạn kể',
    concepts: ['context'],
    terms: [
      { en: 'Context', vi: 'ngữ cảnh — thông tin nền bạn cung cấp' },
      { en: 'Conversation history', vi: 'lịch sử hội thoại — các tin nhắn trước đó trong cùng cuộc trò chuyện' },
    ],
    theory: [
      { h: 'Claude không đọc được suy nghĩ', p: 'Claude không biết bạn là ai, làm nghề gì, đang gặp chuyện gì — trừ khi bạn kể. Context (ngữ cảnh) là phần thông tin nền giúp câu trả lời khớp với hoàn cảnh của bạn.' },
      { h: 'Ví dụ về sức mạnh của ngữ cảnh', p: 'Hỏi "nên ăn gì tối nay?" — câu trả lời chung chung. Hỏi "Tôi bị tiểu đường nhẹ, nhà có sẵn trứng, cà chua, đậu hũ, cần bữa tối nấu dưới 20 phút" — câu trả lời dùng được ngay.' },
      { h: 'Trong cùng một cuộc trò chuyện', p: 'Claude nhớ các tin nhắn trước đó trong cùng cuộc hội thoại (conversation history), nên bạn không cần lặp lại. Nhưng mở cuộc trò chuyện mới thì phải cung cấp lại ngữ cảnh.' },
    ],
    exercise: {
      task: 'Lấy một vấn đề thật của bạn. Viết 2 prompt: một không có ngữ cảnh, một có 3–4 chi tiết ngữ cảnh (hoàn cảnh, ràng buộc, mong muốn). Thử cả hai với Claude và dán prompt có ngữ cảnh + nhận xét khác biệt.',
      hint: 'Ngữ cảnh hữu ích: bạn là ai, tình huống gì, giới hạn gì (thời gian/tiền/sức khỏe), muốn đạt gì.',
    },
    quickCheck: [
      'Vì sao cùng một câu hỏi nhưng thêm ngữ cảnh lại cho câu trả lời tốt hơn?',
      'Claude có nhớ những gì bạn nói ở cuộc trò chuyện HÔM QUA (cuộc khác) không? Vì sao?',
    ],
  },
  {
    day: 4, week: 1, type: 'lesson',
    title: 'Hallucination — Ảo giác', subtitle: 'Khi AI bịa mà nói như thật',
    concepts: ['hallucination'],
    terms: [
      { en: 'Hallucination', vi: 'ảo giác thông tin — AI tạo ra thông tin sai nhưng trình bày rất tự tin' },
      { en: 'Fact-check', vi: 'kiểm chứng thông tin' },
    ],
    theory: [
      { h: 'AI có thể bịa', p: 'Claude tạo câu trả lời bằng cách dự đoán ngôn ngữ, không phải tra một cuốn bách khoa hoàn hảo. Đôi khi nó tạo ra thông tin sai — tên sách không tồn tại, số liệu không chính xác, sự kiện nhầm năm — và nói với giọng rất chắc chắn. Đó gọi là hallucination (ảo giác thông tin).' },
      { h: 'Khi nào dễ gặp?', p: 'Câu hỏi về số liệu cụ thể, sự kiện mới, thông tin về người ít nổi tiếng, trích dẫn nguyên văn, luật và quy định địa phương. Với việc sáng tạo (viết, brainstorm) thì ít nguy hiểm hơn vì không có "đúng/sai".' },
      { h: 'Quy tắc vàng', p: 'Thông tin quan trọng (sức khỏe, tiền bạc, pháp lý) → luôn kiểm chứng (fact-check) từ nguồn chính thức. Bạn cũng có thể hỏi thẳng: "Bạn có chắc không? Điều nào trong câu trả lời bạn không chắc chắn?"' },
    ],
    exercise: {
      task: 'Hỏi Claude một câu về lĩnh vực BẠN rất rành (nghề của bạn, quê bạn, món bạn nấu giỏi). Soi kỹ câu trả lời: có điểm nào sai hoặc "hơi lệch" không? Dán phát hiện của bạn vào đây (kể cả khi không tìm thấy lỗi).',
      hint: 'Người rành lĩnh vực mới phát hiện được lỗi tinh vi — đó là lý do chọn lĩnh vực bạn giỏi. Tìm được lỗi thật sẽ mở huy hiệu 🔍 Mắt Tinh.',
    },
    quickCheck: [
      'Hallucination là gì? Cho một ví dụ tình huống nguy hiểm nếu tin ngay.',
      'Nêu 2 cách giảm rủi ro khi dùng thông tin từ AI.',
    ],
  },
  {
    day: 5, week: 1, type: 'lesson',
    title: 'Hỏi rõ ràng', subtitle: 'Cụ thể hoá — kỹ năng số 1',
    concepts: ['specificity'],
    terms: [
      { en: 'Specific', vi: 'cụ thể, rõ ràng' },
      { en: 'Constraint', vi: 'ràng buộc — giới hạn bạn đặt ra (độ dài, giọng văn, đối tượng...)' },
    ],
    theory: [
      { h: 'Mơ hồ vào, mơ hồ ra', p: 'Chất lượng câu trả lời tỉ lệ thuận với độ rõ của câu hỏi. Thay vì sửa câu trả lời 5 lần, hãy đầu tư 1 phút viết câu hỏi rõ ngay từ đầu.' },
      { h: 'Công thức 5 chữ R-Õ', p: '(1) Rõ việc: động từ cụ thể — "so sánh", "liệt kê", "viết lại ngắn hơn". (2) Rõ đối tượng: cho ai đọc/dùng. (3) Rõ khối lượng: bao nhiêu chữ, bao nhiêu mục. (4) Rõ giọng: trang trọng hay thân mật. (5) Rõ ràng buộc (constraint): điều phải có / phải tránh.' },
      { h: 'Mẹo thực chiến', p: 'Kết thúc prompt bằng: "Nếu thiếu thông tin gì để làm tốt, hãy hỏi tôi trước khi làm." — Claude sẽ hỏi lại thay vì đoán bừa.' },
    ],
    exercise: {
      task: 'Chọn 1 việc bạn định nhờ Claude tuần này. Viết prompt áp dụng đủ 5 chữ RÕ, dán vào đây.',
      hint: 'Đếm lại: đủ 5 yếu tố chưa? Thiếu cái nào bổ sung cái đó.',
    },
    quickCheck: [
      'Kể lại 5 yếu tố "RÕ" theo trí nhớ của bạn (không cần đúng thứ tự).',
      'Câu "thần chú" nào giúp Claude hỏi lại thay vì đoán bừa?',
    ],
  },
  {
    day: 6, week: 1, type: 'lesson',
    title: 'Hội thoại nhiều lượt', subtitle: 'Đừng bỏ cuộc sau câu trả lời đầu',
    concepts: ['multi-turn'],
    terms: [
      { en: 'Follow-up', vi: 'câu hỏi nối tiếp' },
      { en: 'Refine', vi: 'tinh chỉnh — yêu cầu sửa dần cho đúng ý' },
    ],
    theory: [
      { h: 'Trò chuyện, không phải máy bán hàng', p: 'Nhiều người mới hỏi 1 câu, thấy chưa ưng liền bỏ đi. Sai lầm! Sức mạnh thật của Claude nằm ở lượt 2, 3, 4: "ngắn hơn nữa", "đổi giọng thân mật hơn", "cho ví dụ ở Việt Nam", "giải thích như cho người 60 tuổi".' },
      { h: 'Các câu nối tiếp (follow-up) hữu ích', p: '"Giải thích đơn giản hơn" · "Cho 3 phương án khác nhau" · "Ưu nhược điểm của từng phương án?" · "Đóng vai người phản biện, chỉ ra điểm yếu của kế hoạch này" · "Tóm tắt lại thành 5 gạch đầu dòng".' },
      { h: 'Khi nào mở cuộc trò chuyện mới?', p: 'Đổi hẳn chủ đề → mở cuộc mới cho sạch ngữ cảnh. Vẫn cùng một việc → tiếp tục cuộc cũ để tận dụng những gì Claude đã biết.' },
    ],
    exercise: {
      task: 'Nhờ Claude làm 1 việc, sau đó tinh chỉnh (refine) ít nhất 3 lượt cho đến khi thật ưng ý. Dán chuỗi các câu tinh chỉnh bạn đã dùng và kết quả cuối.',
      hint: 'Mỗi lượt chỉ chỉnh 1 thứ: độ dài, giọng, ví dụ, cấu trúc...',
    },
    quickCheck: [
      'Vì sao không nên dừng lại sau câu trả lời đầu tiên?',
      'Khi nào nên mở cuộc trò chuyện mới thay vì hỏi tiếp?',
    ],
  },
  {
    day: 7, week: 1, type: 'checkpoint',
    title: 'Checkpoint Tuần 1', subtitle: 'Kiểm tra tổng hợp: nền tảng',
    concepts: ['prompt', 'context', 'hallucination', 'specificity', 'multi-turn'],
    terms: [{ en: 'Checkpoint', vi: 'điểm kiểm tra — bài tổng hợp cuối tuần' }],
    theory: [
      { h: 'Cách làm bài', p: 'Bài này gộp mọi kỹ năng tuần 1. Làm chậm, làm thật. Kết quả chấm theo 3 mức: 🔴 Chưa đạt (học ngày bổ trợ trước khi sang tuần 2) · 🟡 Đạt (đi tiếp, khái niệm yếu sẽ được ôn lại) · 🟢 Thành thạo (mở bài thử thách nâng cao).' },
    ],
    checkpoint: {
      task: 'Tình huống: bạn muốn nhờ Claude lên thực đơn 3 ngày cho gia đình. Hãy viết vào ô dưới: (1) Một prompt hoàn chỉnh có đủ ngữ cảnh + 5 yếu tố RÕ. (2) Hai câu follow-up bạn sẽ dùng để tinh chỉnh. (3) Một điểm trong kết quả mà bạn sẽ kiểm chứng lại vì rủi ro hallucination, và kiểm chứng ở đâu.',
      rubric: 'Đủ ngữ cảnh cụ thể (ai ăn, ràng buộc gì); đủ 5 RÕ; follow-up có mục đích rõ; nhận diện đúng chỗ cần fact-check và nguồn kiểm chứng hợp lý.',
    },
  },

  // ---------------- TUẦN 2: KỸ NĂNG CỐT LÕI ----------------
  {
    day: 8, week: 2, type: 'lesson',
    title: 'Giao vai trò', subtitle: 'Role prompting — "Bạn là chuyên gia..."',
    concepts: ['role'],
    terms: [
      { en: 'Role prompting', vi: 'kỹ thuật giao vai trò cho AI' },
      { en: 'Persona', vi: 'nhân vật / hình mẫu mà AI nhập vai' },
    ],
    theory: [
      { h: 'Vai trò định hướng câu trả lời', p: 'Mở đầu prompt bằng "Bạn là..." giúp Claude chọn đúng góc nhìn, thuật ngữ và độ sâu. "Bạn là huấn luyện viên dinh dưỡng cho người bận rộn" cho câu trả lời khác hẳn "Bạn là bác sĩ nội tiết".' },
      { h: 'Công thức', p: 'Bạn là [vai trò] có kinh nghiệm về [lĩnh vực]. Đối tượng của bạn là [ai]. Phong cách trả lời: [giọng, độ dài]. Sau đó mới đến yêu cầu.' },
      { h: 'Lưu ý', p: 'Giao vai không biến Claude thành chuyên gia thật — thông tin quan trọng vẫn cần kiểm chứng. Vai trò chỉ giúp câu trả lời đúng "kênh" hơn.' },
    ],
    exercise: {
      task: 'Cùng 1 câu hỏi của bạn, thử với 2 vai trò khác nhau. Dán 2 prompt và nhận xét: kết quả khác nhau thế nào?',
      hint: 'Ví dụ: hỏi về tập thể dục với vai "HLV cá nhân" và vai "bác sĩ phục hồi chức năng".',
    },
    quickCheck: [
      'Role prompting là gì và giúp ích thế nào?',
      'Giao vai trò "chuyên gia" cho AI có nghĩa là tin tưởng tuyệt đối được không? Vì sao?',
    ],
  },
  {
    day: 9, week: 2, type: 'lesson',
    title: 'Định dạng đầu ra', subtitle: 'Bảng, danh sách, hay đoạn văn — bạn quyết',
    concepts: ['format'],
    terms: [
      { en: 'Output format', vi: 'định dạng đầu ra' },
      { en: 'Template', vi: 'khuôn mẫu' },
    ],
    theory: [
      { h: 'Nói rõ hình hài kết quả', p: 'Claude có thể trả lời dạng bảng so sánh, danh sách đánh số, các bước 1-2-3, email hoàn chỉnh, hay JSON cho lập trình. Không nói → Claude tự chọn, có thể không hợp mục đích của bạn.' },
      { h: 'Các câu điều khiển định dạng', p: '"Trình bày dạng bảng có 3 cột: tiêu chí, phương án A, phương án B" · "Trả lời đúng 5 gạch đầu dòng, mỗi dòng dưới 15 chữ" · "Viết theo khuôn: Vấn đề → Nguyên nhân → Giải pháp".' },
      { h: 'Mẹo mạnh: đưa khuôn mẫu (template)', p: 'Dán sẵn khung trống và yêu cầu "điền theo đúng khung này". Claude bám khuôn rất tốt — hữu ích khi bạn cần kết quả đồng nhất nhiều lần.' },
    ],
    exercise: {
      task: 'Yêu cầu Claude trả lời cùng 1 nội dung theo 2 định dạng khác nhau (ví dụ: bảng và các bước). Dán prompt bạn dùng và cho biết định dạng nào hợp việc của bạn hơn, vì sao.',
      hint: 'Chọn nội dung bạn thật sự cần dùng, ví dụ so sánh 2 gói cước, 2 trường học, 2 lịch tập.',
    },
    quickCheck: [
      'Vì sao nên chỉ định định dạng đầu ra thay vì để AI tự chọn?',
      'Mẹo "đưa khuôn mẫu" hoạt động thế nào?',
    ],
  },
  {
    day: 10, week: 2, type: 'lesson',
    title: 'Few-shot — Cho ví dụ mẫu', subtitle: 'Một ví dụ hơn ngàn lời mô tả',
    concepts: ['few-shot'],
    terms: [
      { en: 'Few-shot', vi: 'kỹ thuật đưa vài ví dụ mẫu để AI bắt chước' },
      { en: 'Zero-shot', vi: 'không đưa ví dụ nào, chỉ mô tả yêu cầu' },
    ],
    theory: [
      { h: 'Khó tả thì cho xem', p: 'Có những thứ khó mô tả bằng lời: giọng văn của bạn, kiểu đặt tiêu đề bạn thích, cách viết tin nhắn cho khách. Thay vì tả, hãy dán 2–3 ví dụ mẫu và nói: "Viết theo phong cách các ví dụ này."' },
      { h: 'Cấu trúc few-shot', p: 'Ví dụ 1: [đầu vào] → [đầu ra mẫu]. Ví dụ 2: [đầu vào] → [đầu ra mẫu]. Bây giờ làm tương tự với: [đầu vào mới].' },
      { h: 'Khi nào dùng?', p: 'Việc lặp lại nhiều lần cần kết quả đồng đều (viết mô tả sản phẩm, trả lời khách, đặt tên file), hoặc khi bạn muốn giữ "chất giọng" riêng của mình.' },
    ],
    exercise: {
      task: 'Lấy 2 tin nhắn/email bạn từng viết mà bạn thấy "đúng chất mình". Dùng chúng làm ví dụ few-shot để Claude viết 1 tin mới cùng phong cách. Dán prompt và kết quả.',
      hint: 'Xoá thông tin riêng tư (tên, số điện thoại) trước khi dán ví dụ.',
    },
    quickCheck: [
      'Few-shot khác zero-shot thế nào? Khi nào few-shot vượt trội?',
      'Vì sao nên xoá thông tin riêng tư khỏi ví dụ mẫu?',
    ],
  },
  {
    day: 11, week: 2, type: 'lesson',
    title: 'Chia nhỏ việc lớn', subtitle: 'Đừng nhờ cả núi trong một câu',
    concepts: ['decompose'],
    terms: [
      { en: 'Task decomposition', vi: 'chia nhỏ tác vụ' },
      { en: 'Step-by-step', vi: 'từng bước một' },
    ],
    theory: [
      { h: 'Việc to → kết quả nông', p: '"Lập kế hoạch kinh doanh cho tôi" là việc quá lớn — kết quả sẽ chung chung. Chia thành chuỗi việc nhỏ, mỗi lượt một việc, kết quả sâu hơn hẳn.' },
      { h: 'Ví dụ chuỗi', p: 'Lượt 1: "Liệt kê 5 câu hỏi quan trọng nhất cần trả lời trước khi mở quán cà phê nhỏ." Lượt 2: "Đi sâu câu hỏi số 2, phân tích cho khu dân cư đông trẻ em." Lượt 3: "Từ phân tích trên, lập bảng chi phí khởi đầu."' },
      { h: 'Mẹo: nhờ Claude tự chia', p: 'Không biết chia thế nào? Hỏi: "Tôi muốn đạt [mục tiêu]. Hãy chia thành các bước nhỏ, rồi chúng ta làm từng bước một." Claude sẽ dẫn bạn đi.' },
    ],
    exercise: {
      task: 'Chọn 1 mục tiêu lớn của bạn. Nhờ Claude chia thành các bước, rồi thực hiện sâu ít nhất 2 bước đầu. Dán chuỗi hội thoại tóm tắt.',
      hint: 'Mục tiêu thật: học kỹ năng mới, sửa thói quen, dự án phụ...',
    },
    quickCheck: [
      'Vì sao chia nhỏ tác vụ cho kết quả tốt hơn một prompt khổng lồ?',
      'Câu "thần chú" nào để Claude tự đề xuất cách chia bước?',
    ],
  },
  {
    day: 12, week: 2, type: 'lesson',
    title: 'Ràng buộc & tiêu chí', subtitle: 'Nói rõ điều PHẢI có và PHẢI tránh',
    concepts: ['constraints'],
    terms: [
      { en: 'Constraint', vi: 'ràng buộc' },
      { en: 'Criteria', vi: 'tiêu chí đánh giá' },
    ],
    theory: [
      { h: 'Ràng buộc là hàng rào', p: 'Ràng buộc (constraint) giúp kết quả nằm đúng vùng bạn cần: "dưới 200 chữ", "không dùng từ chuyên môn", "ngân sách tối đa 5 triệu", "chỉ dùng nguyên liệu chay", "tránh nhắc đến đối thủ".' },
      { h: 'Tiêu chí là thước đo', p: 'Cho Claude biết bạn đánh giá kết quả thế nào: "Ưu tiên: an toàn > tiết kiệm > nhanh". Khi có xung đột, Claude biết chọn theo hướng nào.' },
      { h: 'Yêu cầu tự kiểm', p: 'Câu mạnh cuối prompt: "Trước khi trả lời, tự kiểm tra kết quả có vi phạm ràng buộc nào không; nếu có, sửa rồi mới gửi."' },
    ],
    exercise: {
      task: 'Viết 1 prompt cho việc thật của bạn với ít nhất 3 ràng buộc + 1 thứ tự ưu tiên tiêu chí. Dán prompt và kết quả.',
      hint: 'Ràng buộc hay quên: độ dài, ngân sách, thời gian, điều cấm kỵ.',
    },
    quickCheck: [
      'Ràng buộc và tiêu chí khác nhau chỗ nào?',
      'Vì sao nêu thứ tự ưu tiên (ví dụ an toàn > tiết kiệm) lại quan trọng?',
    ],
  },
  {
    day: 13, week: 2, type: 'lesson',
    title: 'Lặp & tinh chỉnh', subtitle: 'Quy trình nháp → chê → sửa',
    concepts: ['iterate'],
    terms: [
      { en: 'Iterate', vi: 'lặp — làm nhiều vòng để cải thiện dần' },
      { en: 'Draft', vi: 'bản nháp' },
      { en: 'Feedback', vi: 'phản hồi, nhận xét' },
    ],
    theory: [
      { h: 'Bản đầu là bản nháp', p: 'Chuyên gia dùng AI không mong bản đầu hoàn hảo. Quy trình chuẩn: xin bản nháp (draft) → nhận xét cụ thể → xin bản mới → lặp đến khi đạt. Thường 2–4 vòng là đẹp.' },
      { h: 'Chê sao cho hiệu quả', p: 'Chê chung chung ("chưa hay") → sửa mù. Chê cụ thể ("đoạn 2 dài dòng, ví dụ chưa gần gũi với người Việt, thay bằng ví dụ về chợ truyền thống") → sửa trúng.' },
      { h: 'Nhờ Claude tự phản biện', p: 'Mẹo hay: "Hãy tự chấm bản này theo 3 tiêu chí X, Y, Z rồi tự đề xuất bản cải thiện." Claude phản biện chính mình khá tốt.' },
    ],
    exercise: {
      task: 'Xin Claude 1 bản nháp cho việc của bạn, chê cụ thể 2 điểm, xin bản 2, rồi nhờ Claude tự chấm và tự cải thiện thành bản 3. Dán tóm tắt 3 vòng.',
      hint: 'Ghi lại: bản 3 hơn bản 1 ở điểm nào?',
    },
    quickCheck: [
      'Mô tả quy trình nháp → chê → sửa bằng lời của bạn.',
      'Thế nào là một lời chê "hiệu quả"?',
    ],
  },
  {
    day: 14, week: 2, type: 'checkpoint',
    title: 'Checkpoint Tuần 2', subtitle: 'Kiểm tra tổng hợp: kỹ thuật prompt',
    concepts: ['role', 'format', 'few-shot', 'decompose', 'constraints', 'iterate'],
    terms: [{ en: 'Prompt engineering', vi: 'thiết kế câu lệnh — nghệ thuật viết prompt hiệu quả' }],
    theory: [
      { h: 'Cách làm bài', p: 'Bài tổng hợp 6 kỹ thuật tuần 2. Đây là tuần quan trọng nhất của cả khoá — làm kỹ.' },
    ],
    checkpoint: {
      task: 'Viết 1 prompt "cao cấp" cho một việc thật của bạn, áp dụng ít nhất 4 trong 6 kỹ thuật: giao vai trò, chỉ định định dạng, ví dụ few-shot, chia bước, ràng buộc + tiêu chí, yêu cầu tự kiểm. Dán prompt vào ô và ghi chú kỹ thuật nào nằm ở đâu.',
      rubric: 'Nhận diện đúng và dùng đúng ≥4 kỹ thuật; các kỹ thuật phối hợp tự nhiên, không gượng ép; prompt dùng được ngay trong thực tế.',
    },
  },

  // ---------------- TUẦN 3: ỨNG DỤNG THỰC TẾ ----------------
  {
    day: 15, week: 3, type: 'lesson',
    title: 'Artifacts', subtitle: 'Sản phẩm thật: tài liệu, bảng, trang web mini',
    concepts: ['artifacts'],
    terms: [
      { en: 'Artifact', vi: 'sản phẩm tạo trực tiếp — tài liệu/bảng/ứng dụng nhỏ hiện ở khung riêng' },
    ],
    theory: [
      { h: 'Không chỉ là chữ', p: 'Khi bạn nhờ Claude tạo tài liệu dài, bảng tính, sơ đồ hay trang web nhỏ, kết quả xuất hiện trong khung riêng gọi là Artifact — có thể xem, sửa tiếp, tải về.' },
      { h: 'Thử ngay', p: 'Các prompt kích hoạt artifact: "Tạo cho tôi bản kế hoạch tuần dạng tài liệu" · "Làm một trang web đơn giản giới thiệu quán ăn của tôi" · "Tạo thẻ ghi nhớ (flashcard) ôn từ vựng tương tác".' },
      { h: 'Sửa tiếp trên artifact', p: 'Artifact sửa được qua hội thoại: "đổi màu nền", "thêm mục thứ 4", "làm chữ to hơn cho người lớn tuổi". Đây là cách "làm sản phẩm" mà không cần biết code.' },
    ],
    exercise: {
      task: 'Nhờ Claude tạo 1 artifact hữu ích cho bạn (bảng theo dõi thói quen, trang giới thiệu, thẻ học...). Tinh chỉnh ít nhất 2 lần. Mô tả artifact và các lần chỉnh vào ô. Hoàn thành sẽ mở huy hiệu 🛠️ Thợ Xây.',
      hint: 'Chọn thứ bạn sẽ dùng thật trong tuần này.',
    },
    quickCheck: [
      'Artifact là gì, khác gì câu trả lời chữ thông thường?',
      'Kể 2 loại artifact bạn nghĩ hữu ích cho cuộc sống/công việc của bạn.',
    ],
  },
  {
    day: 16, week: 3, type: 'lesson',
    title: 'Phân tích file', subtitle: 'Tải tài liệu lên và khai thác',
    concepts: ['files'],
    terms: [
      { en: 'Upload', vi: 'tải tệp lên' },
      { en: 'Extract', vi: 'trích xuất thông tin' },
    ],
    theory: [
      { h: 'Đưa tài liệu cho Claude đọc', p: 'Bạn có thể tải (upload) PDF, ảnh, bảng tính, văn bản... và hỏi trực tiếp: "tóm tắt hợp đồng này", "hoá đơn này có khoản nào bất thường?", "bảng điểm này con tôi yếu môn gì?".' },
      { h: 'Prompt hiệu quả với file', p: 'Nói rõ bạn cần gì từ file: "Đọc file đính kèm. Trích xuất (extract) các mốc thời hạn thanh toán thành bảng: nội dung, số tiền, hạn chót." Cụ thể như prompt thường.' },
      { h: 'Lưu ý riêng tư', p: 'Che/xoá thông tin nhạy cảm không cần thiết (số CCCD, số tài khoản) trước khi tải lên. Chỉ chia sẻ đủ để làm việc.' },
    ],
    exercise: {
      task: 'Tải 1 tài liệu thật (đã che thông tin nhạy cảm) lên Claude và yêu cầu 2 việc: tóm tắt + trích xuất có cấu trúc. Dán prompt bạn dùng và nhận xét kết quả.',
      hint: 'Gợi ý file: hoá đơn điện, thời khoá biểu của con, tài liệu công việc không mật.',
    },
    quickCheck: [
      'Nêu quy trình an toàn khi đưa tài liệu cá nhân cho AI phân tích.',
      'Cho ví dụ một yêu cầu "trích xuất có cấu trúc" từ file.',
    ],
  },
  {
    day: 17, week: 3, type: 'lesson',
    title: 'Tìm kiếm web', subtitle: 'Khi cần thông tin mới nhất',
    concepts: ['web-search'],
    terms: [
      { en: 'Web search', vi: 'tìm kiếm web' },
      { en: 'Source', vi: 'nguồn tin' },
      { en: 'Knowledge cutoff', vi: 'mốc kiến thức — thời điểm dữ liệu huấn luyện dừng lại' },
    ],
    theory: [
      { h: 'Kiến thức của AI có mốc dừng', p: 'Claude được huấn luyện đến một thời điểm (knowledge cutoff — mốc kiến thức). Tin tức, giá cả, quy định mới sau mốc đó Claude không tự biết — cần bật tìm kiếm web để Claude tra cứu.' },
      { h: 'Khi nào cần web search?', p: 'Giá hiện tại, thời sự, quy định mới, thông tin về sự kiện gần đây, "hiện nay ai là...". Khi Claude trả lời kèm nguồn (source), bạn có thể bấm vào kiểm tra.' },
      { h: 'Vẫn giữ thói quen kiểm chứng', p: 'Kết quả tìm kiếm cũng có thể từ nguồn kém chất lượng. Ưu tiên nguồn chính thức: báo lớn, trang chính phủ, trang chủ doanh nghiệp.' },
    ],
    exercise: {
      task: 'Hỏi Claude 1 câu cần thông tin mới (giá, quy định, sự kiện gần đây) và quan sát phần nguồn trích dẫn. Bấm kiểm tra ít nhất 1 nguồn. Ghi lại: nguồn có đáng tin không, vì sao?',
      hint: 'Ví dụ: học phí trường X năm nay, quy định mới về giấy tờ Y.',
    },
    quickCheck: [
      'Knowledge cutoff là gì và vì sao nó khiến ta cần web search?',
      'Nêu 2 dấu hiệu một nguồn tin đáng tin cậy.',
    ],
  },
  {
    day: 18, week: 3, type: 'lesson',
    title: 'Projects', subtitle: 'Không gian làm việc có trí nhớ riêng',
    concepts: ['projects'],
    terms: [
      { en: 'Project', vi: 'dự án — không gian gom các cuộc trò chuyện cùng chủ đề' },
      { en: 'Project knowledge', vi: 'kho kiến thức dự án — tài liệu nạp sẵn cho mọi cuộc trò chuyện trong dự án' },
      { en: 'Custom instructions', vi: 'chỉ dẫn tuỳ chỉnh — quy tắc áp dụng cho cả dự án' },
    ],
    theory: [
      { h: 'Hết cảnh lặp lại ngữ cảnh', p: 'Project (dự án) gom các cuộc trò chuyện cùng chủ đề vào một chỗ. Bạn nạp tài liệu nền vào kho kiến thức dự án (project knowledge) một lần — mọi cuộc trò chuyện trong đó đều tự biết.' },
      { h: 'Chỉ dẫn tuỳ chỉnh', p: 'Mỗi project có ô chỉ dẫn (custom instructions): "Luôn trả lời tiếng Việt, giọng thân thiện, tôi là chủ quán cà phê nhỏ ở Cần Thơ..." — viết một lần, áp dụng mãi.' },
      { h: 'Gợi ý project đầu tiên', p: 'Project "Gia đình" (thực đơn, lịch học của con), project "Công việc" (tài liệu nghề), project "Học Claude" (chính khoá này!).' },
    ],
    exercise: {
      task: 'Tạo 1 project thật với: tên rõ ràng + chỉ dẫn tuỳ chỉnh ít nhất 3 dòng + 1 tài liệu nền (nếu có). Thử 1 câu hỏi trong project và ghi nhận sự khác biệt so với chat thường.',
      hint: 'Chỉ dẫn nên gồm: bạn là ai, muốn giọng thế nào, quy tắc trình bày.',
    },
    quickCheck: [
      'Project giải quyết bất tiện gì của chat thường?',
      'Chỉ dẫn tuỳ chỉnh của project nên chứa những gì?',
    ],
  },
  {
    day: 19, week: 3, type: 'lesson',
    title: 'Thực chiến: văn bản', subtitle: 'Email, tin nhắn, đơn từ',
    concepts: ['writing-tasks'],
    terms: [
      { en: 'Tone', vi: 'giọng văn' },
      { en: 'Proofread', vi: 'soát lỗi văn bản' },
    ],
    theory: [
      { h: 'Việc dùng hằng ngày nhiều nhất', p: 'Soạn email khó viết (từ chối khéo, đòi nợ lịch sự, xin lỗi khách), viết đơn từ đúng thể thức, soát lỗi (proofread) văn bản quan trọng, dịch và "làm mềm" giọng văn.' },
      { h: 'Khuôn prompt văn bản', p: 'Bối cảnh: [chuyện gì xảy ra]. Người nhận: [ai, quan hệ thế nào]. Mục tiêu: [muốn đạt gì]. Giọng (tone): [trang trọng/thân mật/kiên quyết nhưng lịch sự]. Độ dài: [bao nhiêu]. Điều tránh: [không đổ lỗi, không hứa X...].' },
      { h: 'Luôn là bạn quyết cuối', p: 'AI viết nháp, bạn duyệt. Đọc to lên trước khi gửi — chỗ nào "không giống mình" thì sửa hoặc nhờ chỉnh giọng.' },
    ],
    exercise: {
      task: 'Chọn 1 văn bản khó viết bạn đang nợ (email, tin nhắn, đơn). Dùng khuôn prompt trên để tạo, tinh chỉnh đến khi gửi được. Dán prompt cuối cùng và cảm nhận.',
      hint: 'Càng thật càng tốt — bài này nên tạo ra giá trị thật ngay hôm nay.',
    },
    quickCheck: [
      'Kể lại các thành phần của khuôn prompt soạn văn bản.',
      'Vì sao vẫn phải tự đọc duyệt trước khi gửi?',
    ],
  },
  {
    day: 20, week: 3, type: 'lesson',
    title: 'Thực chiến: phân tích & kế hoạch', subtitle: 'Chi tiêu, lịch trình, quyết định',
    concepts: ['analysis-tasks'],
    terms: [
      { en: 'Pros & cons', vi: 'ưu điểm & nhược điểm' },
      { en: 'Trade-off', vi: 'đánh đổi — được cái này mất cái kia' },
    ],
    theory: [
      { h: 'AI làm "quân sư" ra quyết định', p: 'Đưa dữ liệu (bảng chi tiêu, các lựa chọn đang cân nhắc) và nhờ: phân tích ưu nhược (pros & cons), chỉ ra đánh đổi (trade-off), đặt câu hỏi bạn chưa nghĩ tới.' },
      { h: 'Khuôn phân tích quyết định', p: '"Tôi đang cân nhắc giữa [A] và [B]. Bối cảnh: [...]. Tiêu chí ưu tiên: [...]. Hãy: (1) lập bảng so sánh, (2) chỉ ra 3 rủi ro tôi có thể bỏ sót, (3) đặt cho tôi 3 câu hỏi trước khi quyết."' },
      { h: 'AI gợi ý, bạn quyết định', p: 'Với chuyện tiền bạc, pháp lý, sức khoẻ: dùng AI để hiểu rõ vấn đề và chuẩn bị câu hỏi — quyết định cuối và tư vấn chuyên sâu vẫn thuộc về chuyên gia thật và chính bạn.' },
    ],
    exercise: {
      task: 'Áp dụng khuôn phân tích cho 1 quyết định thật bạn đang cân nhắc. Dán prompt và cho biết: Claude có chỉ ra rủi ro/câu hỏi nào bạn chưa từng nghĩ tới không?',
      hint: 'Quyết định vừa tầm: mua đồ, chọn khoá học, sắp xếp lịch — không cần chuyện hệ trọng.',
    },
    quickCheck: [
      'Trade-off nghĩa là gì? Cho ví dụ từ chính quyết định của bạn.',
      'Ranh giới giữa "AI gợi ý" và "bạn quyết định" nằm ở đâu?',
    ],
  },
  {
    day: 21, week: 3, type: 'checkpoint',
    title: 'Checkpoint Tuần 3', subtitle: 'Kiểm tra tổng hợp: công cụ & ứng dụng',
    concepts: ['artifacts', 'files', 'web-search', 'projects', 'writing-tasks', 'analysis-tasks'],
    terms: [],
    theory: [
      { h: 'Cách làm bài', p: 'Tuần 3 là tuần "dùng thật". Bài kiểm tra yêu cầu bạn thiết kế giải pháp trọn gói cho một tình huống.' },
    ],
    checkpoint: {
      task: 'Tình huống: bạn muốn dùng Claude hỗ trợ một mảng cụ thể trong cuộc sống của bạn (tự chọn: quản lý gia đình / công việc / học tập...). Trình bày: (1) Bạn sẽ tạo Project với chỉ dẫn tuỳ chỉnh gì (viết nguyên văn ≥3 dòng). (2) Nạp tài liệu nền nào. (3) Hai việc lặp lại hằng tuần sẽ nhờ Claude, việc nào cần web search, việc nào nên ra artifact. (4) Một quy tắc riêng tư bạn tự đặt cho mình.',
      rubric: 'Chỉ dẫn tuỳ chỉnh cụ thể, dùng được ngay; phân biệt đúng lúc nào cần web search / artifact; có ý thức riêng tư rõ ràng; giải pháp khớp hoàn cảnh thật.',
    },
  },

  // ---------------- TUẦN 4: NÂNG CAO + ĐẢO VAI ----------------
  {
    day: 22, week: 4, type: 'lesson',
    title: 'Workflow nhiều bước', subtitle: 'Xâu chuỗi thành quy trình',
    concepts: ['workflow'],
    terms: [
      { en: 'Workflow', vi: 'quy trình làm việc — chuỗi bước lặp lại được' },
      { en: 'Checklist', vi: 'danh sách kiểm tra' },
    ],
    theory: [
      { h: 'Từ việc lẻ thành quy trình', p: 'Workflow (quy trình) là chuỗi bước cố định bạn lặp lại mỗi lần: ví dụ quy trình "viết bài đăng bán hàng" = thu thập ý → nháp → tự phản biện → chỉnh giọng → soát lỗi → xuất bản. Mỗi bước có prompt riêng, lưu lại dùng mãi.' },
      { h: 'Xây workflow của bạn', p: 'Chọn việc lặp lại hằng tuần → liệt kê các bước → viết prompt chuẩn cho từng bước → chạy thử → chỉnh → lưu vào project. Lần sau chỉ việc dán prompt theo thứ tự.' },
      { h: 'Checklist chất lượng', p: 'Bước cuối mọi workflow nên là checklist (danh sách kiểm tra): "Kiểm tra kết quả theo các mục: [1] đúng độ dài, [2] không lỗi chính tả, [3] có kêu gọi hành động... Báo cáo từng mục đạt/không."' },
    ],
    exercise: {
      task: 'Thiết kế workflow 4–6 bước cho một việc lặp lại của bạn, viết prompt cho từng bước, chạy thử trọn 1 vòng. Dán workflow (tên bước + prompt) vào ô.',
      hint: 'Việc gợi ý: viết nội dung tuần, soạn báo giá, chuẩn bị họp, ôn bài cho con.',
    },
    quickCheck: [
      'Workflow khác gì việc hỏi lẻ từng câu?',
      'Vì sao bước cuối nên là checklist?',
    ],
  },
  {
    day: 23, week: 4, type: 'lesson',
    title: 'System Prompt', subtitle: 'Viết "hiến pháp" cho trợ lý riêng',
    concepts: ['system-prompt'],
    terms: [
      { en: 'System prompt', vi: 'chỉ dẫn hệ thống — quy tắc nền định hình mọi câu trả lời' },
      { en: 'Guardrail', vi: 'rào chắn — giới hạn an toàn bạn đặt ra' },
    ],
    theory: [
      { h: 'Chỉ dẫn hệ thống là gì?', p: 'System prompt (chỉ dẫn hệ thống) là bộ quy tắc nền — như "hiến pháp" — áp dụng cho mọi câu trả lời. Trong claude.ai, nó chính là ô chỉ dẫn tuỳ chỉnh của Project mà bạn đã gặp ở ngày 18, nay ta viết bài bản hơn.' },
      { h: 'Cấu trúc 5 phần', p: '(1) Vai trò: "Bạn là trợ lý riêng của tôi về [lĩnh vực]". (2) Về tôi: nghề, hoàn cảnh, mục tiêu. (3) Phong cách: ngôn ngữ, giọng, độ dài mặc định. (4) Quy tắc luôn làm: hỏi lại khi thiếu thông tin, đưa ví dụ Việt Nam... (5) Rào chắn (guardrail): điều không bao giờ làm — không khuyên đầu tư cụ thể, không quyết thay tôi...' },
      { h: 'Thử nghiệm và tinh chỉnh', p: 'Viết xong, thử 5 câu hỏi quen thuộc. Chỗ nào trả lời "lệch chất" → quay lại sửa chỉ dẫn. System prompt tốt là kết quả của vài vòng lặp.' },
    ],
    exercise: {
      task: 'Viết system prompt hoàn chỉnh đủ 5 phần cho một trợ lý riêng của bạn, đưa vào Project, thử 3 câu và tinh chỉnh 1 vòng. Dán bản cuối vào ô.',
      hint: 'Rào chắn ví dụ: "Thông tin sức khoẻ chỉ mang tính tham khảo, luôn nhắc tôi hỏi bác sĩ."',
    },
    quickCheck: [
      'System prompt khác prompt thường thế nào?',
      'Kể 5 phần của một system prompt tốt.',
    ],
  },
  {
    day: 24, week: 4, type: 'lesson',
    title: 'Khung 5 hộp', subtitle: 'Vào – Làm – Cất – Khoe – Gửi',
    concepts: ['five-box'],
    terms: [
      { en: 'Input', vi: 'đầu vào (Vào)' },
      { en: 'Process', vi: 'xử lý (Làm)' },
      { en: 'Store', vi: 'lưu trữ (Cất)' },
      { en: 'Display', vi: 'hiển thị (Khoe)' },
      { en: 'Send', vi: 'gửi đi (Gửi)' },
    ],
    theory: [
      { h: 'Nhìn mọi hệ thống qua 5 hộp', p: 'Mọi ứng dụng/quy trình đều có 5 hộp: VÀO (dữ liệu từ đâu tới) → LÀM (xử lý gì) → CẤT (lưu ở đâu) → KHOE (hiển thị thế nào) → GỬI (chuyển kết quả đi đâu). Nắm khung này, bạn mô tả được ý tưởng ứng dụng cho AI xây mà không cần biết lập trình.' },
      { h: 'Ví dụ áp vào việc hằng ngày', p: 'Quy trình "báo cáo chi tiêu tháng": VÀO = ảnh hoá đơn; LÀM = Claude trích xuất, phân loại, tính tổng; CẤT = bảng tính; KHOE = biểu đồ theo nhóm; GỬI = tóm tắt gửi cho vợ/chồng.' },
      { h: 'Dùng khung để ra lệnh cho AI', p: 'Mô tả ý tưởng theo 5 hộp chính là bản thiết kế: "Tôi muốn app có VÀO là..., LÀM là..., CẤT là..." — Claude hiểu ngay và xây đúng.' },
    ],
    exercise: {
      task: 'Chọn 1 ý tưởng ứng dụng hoặc quy trình của bạn, mô tả trọn theo 5 hộp. Sau đó dán mô tả cho Claude và nhờ nhận xét thiết kế. Ghi kết quả vào ô.',
      hint: 'Mỗi hộp 1–2 câu là đủ. Rõ ràng hơn là dài dòng.',
    },
    quickCheck: [
      'Kể tên và giải thích 5 hộp bằng lời của bạn.',
      'Áp 5 hộp vào một việc bạn làm hằng tuần (bất kỳ).',
    ],
  },
  {
    day: 25, week: 4, type: 'lesson',
    title: 'Kiểm chứng & riêng tư', subtitle: 'Dùng AI có trách nhiệm',
    concepts: ['verify-ethics'],
    terms: [
      { en: 'Privacy', vi: 'quyền riêng tư' },
      { en: 'Sensitive data', vi: 'dữ liệu nhạy cảm' },
      { en: 'Bias', vi: 'thiên kiến — xu hướng lệch trong dữ liệu/câu trả lời' },
    ],
    theory: [
      { h: 'Ba nguyên tắc an toàn', p: '(1) Kiểm chứng: thông tin quan trọng luôn đối chiếu nguồn chính thức. (2) Riêng tư (privacy): không đưa dữ liệu nhạy cảm (sensitive data) không cần thiết — số giấy tờ, mật khẩu, bí mật người khác. (3) Minh bạch: văn bản quan trọng có AI hỗ trợ, nên tự duyệt kỹ và chịu trách nhiệm như chính mình viết.' },
      { h: 'Thiên kiến (bias)', p: 'AI học từ dữ liệu con người nên có thể mang thiên kiến — ví dụ mặc định giám đốc là nam, hay ưu tiên góc nhìn phương Tây. Gặp câu trả lời "lệch", bạn có quyền yêu cầu: "cho góc nhìn khác", "xét trong bối cảnh Việt Nam".' },
      { h: 'AI là trợ lý, bạn là chủ', p: 'Quy tắc chốt của cả khoá: AI đề xuất — bạn thẩm định — bạn quyết định. Người dùng giỏi không phải người tin AI nhất, mà là người biết lúc nào nên nghi ngờ.' },
    ],
    exercise: {
      task: 'Tự viết "bộ 5 quy tắc dùng AI" của riêng bạn (mỗi quy tắc 1 câu), dựa trên trải nghiệm 25 ngày qua. Dán vào ô.',
      hint: 'Quy tắc tốt là quy tắc bạn thật sự sẽ theo — đừng viết khẩu hiệu.',
    },
    quickCheck: [
      'Kể 3 loại dữ liệu bạn sẽ không bao giờ đưa cho AI.',
      'Bias là gì? Bạn xử lý thế nào khi gặp câu trả lời thiên kiến?',
    ],
  },
  {
    day: 26, week: 4, type: 'lesson',
    title: 'Dự án mini: thiết kế', subtitle: 'Lên kế hoạch dự án tốt nghiệp',
    concepts: ['mini-project'],
    terms: [
      { en: 'Scope', vi: 'phạm vi — ranh giới việc sẽ làm và không làm' },
      { en: 'Deliverable', vi: 'sản phẩm bàn giao — kết quả cuối cùng cầm nắm được' },
    ],
    theory: [
      { h: 'Dự án tốt nghiệp của bạn', p: 'Hai ngày tới bạn làm 1 dự án nhỏ dùng Claude từ A đến Z, tự chọn đề. Hôm nay: thiết kế. Ngày mai: thực hiện. Gợi ý đề: bộ tài liệu hướng dẫn cho gia đình, kế hoạch 1 tháng cho mục tiêu cá nhân, artifact công cụ nhỏ, quy trình tự động cho công việc.' },
      { h: 'Bản thiết kế 1 trang', p: 'Gồm: Mục tiêu (1 câu) · Sản phẩm bàn giao (deliverable) là gì · Phạm vi (scope): làm gì / KHÔNG làm gì · 5 hộp Vào-Làm-Cất-Khoe-Gửi · Các kỹ thuật sẽ dùng (chọn từ 25 ngày đã học) · Tiêu chí "thế nào là xong".' },
      { h: 'Nhờ Claude phản biện thiết kế', p: 'Dán bản thiết kế và hỏi: "Đóng vai người phản biện khó tính: điểm yếu, rủi ro, phần nào nên thu hẹp phạm vi?" — sửa trước khi bắt tay làm.' },
    ],
    exercise: {
      task: 'Viết bản thiết kế 1 trang cho dự án mini của bạn theo khung trên, đã qua 1 vòng phản biện của Claude. Dán bản cuối vào ô.',
      hint: 'Phạm vi nhỏ mà xong > tham vọng mà dở dang. Dự án 1–2 giờ là đẹp.',
    },
    quickCheck: [
      'Scope là gì và vì sao phần "KHÔNG làm gì" quan trọng?',
      'Deliverable của dự án bạn là gì? Mô tả trong 1 câu.',
    ],
  },
  {
    day: 27, week: 4, type: 'lesson',
    title: 'Dự án mini: thực hiện', subtitle: 'Bắt tay làm thật',
    concepts: ['mini-project'],
    terms: [
      { en: 'Execute', vi: 'thực thi' },
      { en: 'Review', vi: 'rà soát' },
    ],
    theory: [
      { h: 'Chạy theo thiết kế', p: 'Bám bản thiết kế hôm qua, thực hiện từng bước. Gặp vướng: mô tả vướng mắc cho Claude và nhờ gỡ — đó cũng là kỹ năng.' },
      { h: 'Nhật ký 3 dòng', p: 'Sau mỗi phiên làm, ghi 3 dòng: làm được gì / vướng gì / bước tiếp theo. Thói quen nhỏ này giúp dự án không "trôi".' },
      { h: 'Rà soát trước khi nộp', p: 'Xong sản phẩm, chạy vòng rà soát (review): đối chiếu tiêu chí "thế nào là xong" trong thiết kế, nhờ Claude tự chấm lần cuối theo checklist.' },
    ],
    exercise: {
      task: 'Hoàn thành dự án mini. Dán vào ô: (1) mô tả sản phẩm cuối, (2) nhật ký 3 dòng của bạn, (3) một điều bạn sẽ làm khác nếu làm lại.',
      hint: 'Chưa xong hẳn cũng không sao — mô tả trung thực trạng thái và kế hoạch hoàn thiện.',
    },
    quickCheck: [
      'Trong dự án, kỹ thuật nào từ 25 ngày qua tỏ ra hữu ích nhất? Vì sao?',
      'Vòng review cuối gồm những gì?',
    ],
  },
  {
    day: 28, week: 4, type: 'checkpoint',
    title: 'Checkpoint Tuần 4', subtitle: 'Kiểm tra tổng hợp: làm chủ hệ thống',
    concepts: ['workflow', 'system-prompt', 'five-box', 'verify-ethics', 'mini-project'],
    terms: [],
    theory: [
      { h: 'Cách làm bài', p: 'Checkpoint cuối trước tốt nghiệp — tập trung vào tư duy hệ thống và trách nhiệm.' },
    ],
    checkpoint: {
      task: 'Dựa trên dự án mini vừa làm: (1) Vẽ lại dự án theo 5 hộp Vào-Làm-Cất-Khoe-Gửi (mô tả chữ). (2) Viết system prompt 5 phần cho trợ lý chuyên phục vụ dự án này. (3) Chỉ ra 2 điểm trong dự án có rủi ro (hallucination/riêng tư/thiên kiến) và cách bạn phòng ngừa.',
      rubric: 'Ánh xạ 5 hộp chính xác; system prompt đủ 5 phần và khớp dự án; nhận diện rủi ro thật và biện pháp cụ thể, không chung chung.',
    },
  },
  {
    day: 29, week: 4, type: 'lesson',
    title: 'Đảo vai: bạn dạy Claude', subtitle: 'Dạy lại là học sâu nhất',
    concepts: ['teach-back'],
    terms: [
      { en: 'Protégé effect', vi: 'hiệu ứng người dạy — dạy lại giúp chính mình hiểu sâu hơn' },
      { en: 'Teach-back', vi: 'dạy ngược — người học giảng lại kiến thức' },
    ],
    theory: [
      { h: 'Hiệu ứng người dạy', p: 'Nghiên cứu giáo dục cho thấy: cách học sâu nhất là dạy lại cho người khác (protégé effect). Hôm nay Claude sẽ đóng vai "người mới hoàn toàn" — còn bạn là thầy.' },
      { h: 'Kịch bản đảo vai', p: 'Dán cho Claude: "Hãy đóng vai người chưa từng dùng AI, tò mò nhưng hay hiểu nhầm. Tôi sẽ dạy bạn cách dùng Claude. Hãy đặt câu hỏi ngây ngô, thỉnh thoảng hiểu sai để tôi phải giải thích lại, và cuối buổi tóm tắt những gì học được từ tôi."' },
      { h: 'Dạy gì?', p: 'Chọn 3 chủ đề bạn tự tin nhất trong 28 ngày qua. Chỗ nào bạn giảng thấy "bí" — đó chính là lỗ hổng cần ôn của bạn.',},
    ],
    exercise: {
      task: 'Thực hiện buổi đảo vai ít nhất 10 lượt hội thoại. Dán vào ô: 3 chủ đề bạn dạy, 1 câu hỏi "ngây ngô" khó trả lời nhất, và lỗ hổng bạn tự phát hiện. Hoàn thành mở huy hiệu 🔄 Người Dạy.',
      hint: 'Dạy bằng ví dụ đời thường của chính bạn — không đọc lại lý thuyết.',
    },
    quickCheck: [
      'Protégé effect là gì? Bạn có cảm nhận được nó hôm nay không?',
      'Lỗ hổng kiến thức nào bạn phát hiện khi dạy? Kế hoạch vá?',
    ],
  },
  {
    day: 30, week: 4, type: 'graduation',
    title: 'Tốt nghiệp 🎓', subtitle: 'Nhìn lại và bước tiếp',
    concepts: [],
    terms: [],
    theory: [
      { h: 'Bạn đã đi được bao xa', p: 'Ngày 1 bạn học cách chào Claude. Hôm nay bạn viết được system prompt, xây workflow, thiết kế hệ thống theo 5 hộp và hoàn thành một dự án thật. Đó là hành trình đáng nể.' },
      { h: 'Bài tốt nghiệp', p: 'Viết "Tuyên ngôn sử dụng AI" của bạn: (1) 3 việc bạn sẽ dùng Claude hằng tuần từ nay. (2) 3 quy tắc an toàn bạn cam kết. (3) 1 kỹ năng muốn đào sâu tháng tới. (4) Lời khuyên 3 câu cho một người bạn sắp bắt đầu học.' },
      { h: 'Con đường tiếp theo', p: 'Gợi ý nâng cao: học sâu về xây app với AI (chính app này là ví dụ!), tự động hoá với API, hoặc quay lại làm "người hướng dẫn" cho người thân — vì bạn đã có huy hiệu Người Dạy rồi.' },
    ],
    checkpoint: {
      task: 'Dán "Tuyên ngôn sử dụng AI" đủ 4 phần vào ô để nhận huy hiệu 🏆 Tốt Nghiệp.',
      rubric: 'Đủ 4 phần; nội dung cụ thể gắn với trải nghiệm cá nhân 30 ngày, không sáo rỗng.',
    },
  },
];

export const WEEK_INFO = {
  1: { name: 'Làm quen', color: 'w1', desc: 'Chat cơ bản, prompt, ngữ cảnh, ảo giác thông tin' },
  2: { name: 'Kỹ năng cốt lõi', color: 'w2', desc: 'Prompt engineering: vai trò, định dạng, few-shot, chia bước' },
  3: { name: 'Ứng dụng thực tế', color: 'w3', desc: 'Artifacts, file, web search, Projects, thực chiến' },
  4: { name: 'Nâng cao & đảo vai', color: 'w4', desc: 'Workflow, system prompt, 5 hộp, dự án mini, dạy ngược' },
};

export function getLesson(day) {
  return LESSONS.find((l) => l.day === day);
}

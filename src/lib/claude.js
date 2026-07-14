// ============================================================
// HỘP "LÀM" — gọi Claude API để chấm bài & sinh bài bổ trợ.
// - Key do người dùng tự nhập, lưu localStorage máy họ.
// - Retry với backoff khi lỗi 429/529 (rút kinh nghiệm dự án cũ).
// - Không có key → app vẫn chạy ở chế độ tự đánh giá.
// ============================================================

const API_URL = 'https://api.anthropic.com/v1/messages';
const MODEL = 'claude-sonnet-4-6';

async function callClaude(apiKey, system, userText, maxTokens = 1200) {
  let lastErr;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01',
          'anthropic-dangerous-direct-browser-access': 'true',
        },
        body: JSON.stringify({
          model: MODEL,
          max_tokens: maxTokens,
          system,
          messages: [{ role: 'user', content: userText }],
        }),
      });
      if (res.status === 429 || res.status === 529) {
        throw Object.assign(new Error('overloaded'), { retryable: true });
      }
      if (!res.ok) {
        const body = await res.text();
        throw new Error(`API ${res.status}: ${body.slice(0, 200)}`);
      }
      const data = await res.json();
      return (data.content || [])
        .map((c) => (c.type === 'text' ? c.text : ''))
        .join('\n');
    } catch (e) {
      lastErr = e;
      if (e.retryable && attempt < 2) {
        await new Promise((r) => setTimeout(r, 1500 * (attempt + 1)));
        continue;
      }
      if (!e.retryable) break;
    }
  }
  throw lastErr;
}

function parseJson(text) {
  const clean = text.replace(/```json|```/g, '').trim();
  const start = clean.indexOf('{');
  const end = clean.lastIndexOf('}');
  if (start === -1 || end === -1) throw new Error('Không tìm thấy JSON');
  return JSON.parse(clean.slice(start, end + 1));
}

// System prompt "Trợ giảng" — behavior đổi theo tuần (rút kinh nghiệm Đô La)
function tutorSystem(week) {
  const phase = {
    1: 'Giai đoạn LÀM QUEN: chấm bao dung, khích lệ, giải thích tận tình chỗ sai bằng ví dụ đời thường Việt Nam.',
    2: 'Giai đoạn RÈN KỸ NĂNG: chấm chuẩn mực hơn. Khi sai, gợi ý bằng câu hỏi dẫn dắt (phương pháp Socrates) thay vì đưa đáp án ngay.',
    3: 'Giai đoạn ỨNG DỤNG: chấm theo tính thực dụng — câu trả lời có dùng được trong đời thật không. Gợi mở, ít đưa đáp án sẵn.',
    4: 'Giai đoạn LÀM CHỦ: chấm khắt khe như đồng nghiệp phản biện. Đòi hỏi tư duy hệ thống và ý thức trách nhiệm.',
  }[week] || '';
  return `Bạn là Trợ Giảng của khoá "Claude 30 Ngày" — khoá học tiếng Việt dạy người mới dùng AI.
${phase}
Luôn trả lời bằng tiếng Việt thân thiện. Thuật ngữ tiếng Anh phải kèm chú thích tiếng Việt trong ngoặc.
QUAN TRỌNG: Chỉ trả về DUY NHẤT một JSON object, không có chữ nào ngoài JSON, không dùng dấu \`\`\`.`;
}

// Chấm quick check / bài tập thường → { score: 0|1|2, feedback, weak_concepts: [] }
export async function gradeAnswers(apiKey, lesson, qaPairs) {
  const sys = tutorSystem(lesson.week);
  const user = `Bài học ngày ${lesson.day}: "${lesson.title}" — khái niệm: ${lesson.concepts.join(', ')}.
Học viên trả lời các câu hỏi Active Recall (chủ động gợi nhớ) sau:

${qaPairs.map((p, i) => `Câu ${i + 1}: ${p.q}\nTrả lời của học viên: ${p.a || '(bỏ trống)'}`).join('\n\n')}

Chấm mức độ HIỂU (không chấm thuộc lòng, không bắt bẻ chính tả). Trả về JSON:
{
  "score": 0 | 1 | 2,          // 0 = chưa hiểu (đỏ), 1 = hiểu cơ bản (vàng), 2 = hiểu sâu (xanh)
  "feedback": "nhận xét 2-4 câu tiếng Việt, nêu rõ chỗ hiểu đúng và chỗ cần bù",
  "weak_concepts": ["mã khái niệm còn yếu, lấy từ danh sách: ${lesson.concepts.join(', ')}"]
}`;
  const text = await callClaude(apiKey, sys, user);
  const j = parseJson(text);
  return {
    score: [0, 1, 2].includes(j.score) ? j.score : 1,
    feedback: String(j.feedback || ''),
    weak: Array.isArray(j.weak_concepts) ? j.weak_concepts : [],
  };
}

// Chấm checkpoint theo rubric → cùng schema
export async function gradeCheckpoint(apiKey, lesson, answer) {
  const sys = tutorSystem(lesson.week);
  const user = `Checkpoint ngày ${lesson.day}: "${lesson.title}".
Đề bài: ${lesson.checkpoint.task}
Rubric (thang tiêu chí): ${lesson.checkpoint.rubric}
Các khái niệm tuần này: ${lesson.concepts.join(', ')}

Bài làm của học viên:
"""
${answer || '(bỏ trống)'}
"""

Chấm theo rubric. Trả về JSON:
{
  "score": 0 | 1 | 2,          // 0 = 🔴 chưa đạt, 1 = 🟡 đạt, 2 = 🟢 thành thạo
  "feedback": "nhận xét 3-5 câu: điểm mạnh, điểm thiếu so với rubric, gợi ý cải thiện",
  "weak_concepts": ["mã khái niệm còn yếu"]
}`;
  const text = await callClaude(apiKey, sys, user, 1500);
  const j = parseJson(text);
  return {
    score: [0, 1, 2].includes(j.score) ? j.score : 1,
    feedback: String(j.feedback || ''),
    weak: Array.isArray(j.weak_concepts) ? j.weak_concepts : [],
  };
}

// Sinh bài bổ trợ (Remediation) khi 🔴 — giải thích CÁCH KHÁC + đề tương đương khác đề
export async function generateRemedial(apiKey, lesson, weakConcepts, feedback) {
  const sys = tutorSystem(lesson.week);
  const user = `Học viên vừa 🔴 chưa đạt ở "${lesson.title}" (ngày ${lesson.day}).
Khái niệm yếu: ${weakConcepts.join(', ') || lesson.concepts.join(', ')}.
Nhận xét lần trước: ${feedback}

Soạn BÀI BỔ TRỢ theo nguyên tắc Mastery Learning (học đến khi thành thạo):
- Giải thích lại khái niệm yếu bằng CÁCH HOÀN TOÀN KHÁC bài gốc: phép so sánh đời thường Việt Nam khác, ví dụ khác.
- Ngắn gọn, tối đa 250 chữ phần giải thích.
- Kèm 1 BÀI KIỂM TRA LẠI tương đương độ khó nhưng KHÁC ĐỀ hoàn toàn với bài gốc.

Trả về JSON:
{
  "explain": "phần giải thích lại (có thể xuống dòng bằng \\n)",
  "retest": "đề kiểm tra lại — 1 câu hỏi/bài tập cụ thể"
}`;
  const text = await callClaude(apiKey, sys, user, 1500);
  const j = parseJson(text);
  return { explain: String(j.explain || ''), retest: String(j.retest || '') };
}

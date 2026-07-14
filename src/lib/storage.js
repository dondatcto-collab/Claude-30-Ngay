// ============================================================
// LƯU TRỮ (hộp CẤT) — localStorage có validate + tự phục hồi
// Rút kinh nghiệm từ Family AI Learning Lab: mọi lần đọc đều
// merge với DEFAULT_STATE để không bao giờ vỡ vì thiếu field.
// ============================================================

const KEY = 'claude30_state_v1';

export const DEFAULT_STATE = {
  version: 1,
  userName: '',
  apiKey: '',            // API key của người dùng, chỉ nằm ở máy họ
  completedDays: [],     // các ngày đã hoàn thành
  answers: {},           // { [day]: { exercise, quickCheck: [], checkpoint } }
  grades: {},            // { [day]: { score, feedback, weak } } — score: 0 đỏ / 1 vàng / 2 xanh
  checkpointScores: {},  // { '7': 0|1|2 ... }
  remedial: {},          // { [day]: { content, passed } } — bài bổ trợ khi 🔴
  weakConcepts: [],      // hàng đợi ôn có trọng số: [{ concept, weight }]
  badges: [],
  streak: 0,
  bestStreak: 0,
  lastActiveDate: null,  // 'YYYY-MM-DD'
  freezesLeft: 2,
  freezeMonth: null,     // tháng cấp freeze gần nhất, để reset mỗi tháng
  flags: { nightOwl: false, earlyBird: false, freezeComeback: false, usedFreeze: false },
};

function isValid(s) {
  return (
    s && typeof s === 'object' &&
    Array.isArray(s.completedDays) &&
    typeof s.answers === 'object' &&
    typeof s.grades === 'object'
  );
}

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...structuredClone(DEFAULT_STATE) };
    const parsed = JSON.parse(raw);
    if (!isValid(parsed)) throw new Error('invalid shape');
    // merge với default để field mới không bao giờ undefined
    return {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      flags: { ...DEFAULT_STATE.flags, ...(parsed.flags || {}) },
    };
  } catch (e) {
    console.warn('State hỏng, sao lưu và khởi tạo lại:', e);
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) localStorage.setItem(KEY + '_backup_' + Date.now(), raw);
    } catch (_) { /* bỏ qua */ }
    return { ...structuredClone(DEFAULT_STATE) };
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch (e) {
    console.error('Không lưu được tiến độ:', e);
  }
}

export function todayStr(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

// Cập nhật streak khi hoàn thành hoạt động hôm nay.
// Trả về state mới (immutable) — tránh stale closure khi dùng trong React.
export function touchStreak(prev) {
  const s = structuredClone(prev);
  const today = todayStr();
  const monthKey = today.slice(0, 7);

  // cấp lại 2 freeze mỗi tháng
  if (s.freezeMonth !== monthKey) {
    s.freezeMonth = monthKey;
    s.freezesLeft = 2;
  }

  if (s.lastActiveDate === today) return s; // hôm nay đã tính rồi

  if (!s.lastActiveDate) {
    s.streak = 1;
  } else {
    const gap = Math.round(
      (new Date(today) - new Date(s.lastActiveDate)) / 86400000
    );
    if (gap === 1) {
      s.streak += 1;
      if (s.flags.usedFreeze) {
        s.flags.freezeComeback = true; // đã dùng freeze và quay lại ngay hôm sau
        s.flags.usedFreeze = false;
      }
    } else if (gap === 2 && s.freezesLeft > 0) {
      // lỡ đúng 1 ngày → tự động dùng Streak Freeze
      s.freezesLeft -= 1;
      s.flags.usedFreeze = true;
      s.streak += 1;
    } else if (gap > 1) {
      s.streak = 1; // đứt chuỗi
      s.flags.usedFreeze = false;
    }
  }
  s.lastActiveDate = today;
  s.bestStreak = Math.max(s.bestStreak, s.streak);

  const hour = new Date().getHours();
  if (hour >= 22) s.flags.nightOwl = true;
  if (hour < 6) s.flags.earlyBird = true;
  return s;
}

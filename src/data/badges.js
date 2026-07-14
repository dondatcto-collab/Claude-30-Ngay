// ============================================================
// HỆ HUY HIỆU — progress (tiến độ), skill (kỹ năng), hidden (ẩn)
// check(state) trả về true nếu đủ điều kiện mở
// ============================================================

export const BADGES = [
  // --- Tiến độ ---
  {
    id: 'seed', icon: '🌱', name: 'Khởi Đầu', kind: 'progress',
    desc: 'Hoàn thành ngày học đầu tiên',
    check: (s) => s.completedDays.includes(1),
  },
  {
    id: 'streak7', icon: '🔥', name: 'Chuỗi 7 Ngày', kind: 'progress',
    desc: 'Học 7 ngày liên tục không đứt chuỗi',
    check: (s) => s.bestStreak >= 7,
  },
  {
    id: 'halfway', icon: '⚡', name: 'Nửa Chặng', kind: 'progress',
    desc: 'Hoàn thành ngày 15',
    check: (s) => s.completedDays.includes(15),
  },
  {
    id: 'grad', icon: '🏆', name: 'Tốt Nghiệp', kind: 'progress',
    desc: 'Hoàn thành trọn 30 ngày',
    check: (s) => s.completedDays.length >= 30,
  },
  // --- Kỹ năng ---
  {
    id: 'asker', icon: '💬', name: 'Hỏi Chuẩn', kind: 'skill',
    desc: 'Đạt 🟢 Thành thạo ở Checkpoint Tuần 2 (prompt engineering)',
    check: (s) => s.checkpointScores['14'] === 2,
  },
  {
    id: 'sharp-eye', icon: '🔍', name: 'Mắt Tinh', kind: 'skill',
    desc: 'Hoàn thành bài phát hiện hallucination (ngày 4)',
    check: (s) => s.completedDays.includes(4),
  },
  {
    id: 'builder', icon: '🛠️', name: 'Thợ Xây', kind: 'skill',
    desc: 'Tạo artifact đầu tiên (ngày 15)',
    check: (s) => s.completedDays.includes(15),
  },
  {
    id: 'teacher', icon: '🔄', name: 'Người Dạy', kind: 'skill',
    desc: 'Hoàn thành ngày đảo vai — dạy lại Claude (ngày 29)',
    check: (s) => s.completedDays.includes(29),
  },
  {
    id: 'perfect-week', icon: '💎', name: 'Tuần Hoàn Hảo', kind: 'skill',
    desc: 'Đạt 🟢 Thành thạo ở bất kỳ checkpoint nào',
    check: (s) => Object.values(s.checkpointScores).includes(2),
  },
  // --- Ẩn (không hiển thị trước khi mở) ---
  {
    id: 'owl', icon: '🦉', name: 'Cú Đêm Chăm Chỉ', kind: 'hidden',
    desc: 'Hoàn thành một bài học sau 22 giờ đêm',
    check: (s) => s.flags.nightOwl,
  },
  {
    id: 'early-bird', icon: '🌅', name: 'Chim Sớm', kind: 'hidden',
    desc: 'Hoàn thành một bài học trước 6 giờ sáng',
    check: (s) => s.flags.earlyBird,
  },
  {
    id: 'comeback', icon: '🧊', name: 'Băng Cứu Chuỗi', kind: 'hidden',
    desc: 'Dùng Streak Freeze và quay lại học ngay hôm sau',
    check: (s) => s.flags.freezeComeback,
  },
];

export function evaluateBadges(state) {
  const newly = [];
  for (const b of BADGES) {
    if (!state.badges.includes(b.id) && b.check(state)) {
      newly.push(b.id);
    }
  }
  return newly;
}

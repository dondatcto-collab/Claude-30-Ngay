import { LESSONS, WEEK_INFO } from '../data/lessons.js';

// Ngày n mở khi ngày n-1 đã hoàn thành (Mastery Learning).
// Riêng ngày sau checkpoint: checkpoint phải có điểm ≥ 🟡,
// hoặc đã vượt qua bài bổ trợ.
export function isUnlocked(state, day) {
  if (day === 1) return true;
  const prevDone = state.completedDays.includes(day - 1);
  if (!prevDone) return false;
  const prev = LESSONS.find((l) => l.day === day - 1);
  if (prev && prev.type === 'checkpoint') {
    const score = state.checkpointScores[String(day - 1)];
    if (score === 0) {
      return Boolean(state.remedial[String(day - 1)]?.passed);
    }
  }
  return true;
}

export default function Home({ state, openDay }) {
  const doneCount = state.completedDays.length;
  const currentDay =
    LESSONS.find((l) => !state.completedDays.includes(l.day) && isUnlocked(state, l.day))?.day ?? 30;

  const weeks = [1, 2, 3, 4];

  return (
    <main>
      <section className="hero">
        <h1>Học Claude từng ngày một</h1>
        <p>
          Mỗi ngày một tờ lịch: 20–25 phút, một khái niệm, một bài thực hành thật.
          Học đến đâu chắc đến đó — chưa đạt thì bổ trợ, không bỏ ai lại phía sau.
        </p>
        <div className="progressbar" aria-label={`Tiến độ ${doneCount}/30 ngày`}>
          <div style={{ width: `${(doneCount / 30) * 100}%` }} />
        </div>
        <small style={{ color: 'var(--ink-soft)' }}>{doneCount}/30 ngày hoàn thành</small>
      </section>

      {weeks.map((w) => (
        <section className="week-block" key={w}>
          <div className="week-head">
            <h2>Tuần {w} — {WEEK_INFO[w].name}</h2>
            <span>{WEEK_INFO[w].desc}</span>
          </div>
          <div className="day-grid">
            {LESSONS.filter((l) => l.week === w).map((l) => {
              const unlocked = isUnlocked(state, l.day);
              const done = state.completedDays.includes(l.day);
              const cls = [
                'sheet',
                l.type !== 'lesson' ? 'checkpoint' : '',
                done ? 'done' : '',
                !unlocked ? 'locked' : '',
                l.day === currentDay && !done ? 'current' : '',
              ].join(' ');
              return (
                <button
                  key={l.day}
                  className={cls}
                  disabled={!unlocked}
                  onClick={() => openDay(l.day)}
                  aria-label={`Ngày ${l.day}: ${l.title}${done ? ' (đã xong)' : unlocked ? '' : ' (chưa mở)'}`}
                  style={{ border: undefined }}
                >
                  <span className="d-label">
                    {l.type === 'checkpoint' ? 'Kiểm tra' : l.type === 'graduation' ? 'Tốt nghiệp' : 'Ngày'}
                  </span>
                  <span className="d-num">{l.day}</span>
                  <span className="d-title">{l.title}</span>
                  <span className="d-mark">{done ? '✓' : !unlocked ? '🔒' : ''}</span>
                </button>
              );
            })}
          </div>
        </section>
      ))}
    </main>
  );
}

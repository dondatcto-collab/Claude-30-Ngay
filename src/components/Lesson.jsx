import { useState } from 'react';
import { getLesson, LESSONS } from '../data/lessons.js';
import { gradeAnswers, gradeCheckpoint, generateRemedial } from '../lib/claude.js';

const SCORE_LABEL = {
  0: '🔴 Chưa đạt',
  1: '🟡 Đạt',
  2: '🟢 Thành thạo',
};

// Cộng khái niệm yếu vào hàng đợi ôn có trọng số
function addWeak(list, weak) {
  const next = [...list];
  for (const c of weak) {
    const found = next.find((x) => x.concept === c);
    if (found) found.weight += 1;
    else next.push({ concept: c, weight: 1 });
  }
  return next;
}

export default function Lesson({ day, state, update, goHome, openDay }) {
  const lesson = getLesson(day);
  const saved = state.answers[day] || {};
  const [exercise, setExercise] = useState(saved.exercise || '');
  const [qc, setQc] = useState(saved.quickCheck || (lesson.quickCheck || []).map(() => ''));
  const [cp, setCp] = useState(saved.checkpoint || '');
  const [retest, setRetest] = useState(saved.retest || '');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const grade = state.grades[day];
  const remedial = state.remedial[String(day)];
  const done = state.completedDays.includes(day);
  const hasKey = Boolean(state.apiKey);
  const isCp = lesson.type === 'checkpoint' || lesson.type === 'graduation';
  const nextDay = day < 30 ? day + 1 : null;
  const weakList = state.weakConcepts.filter((w) => w.weight > 0);

  const persistAnswers = (patch) =>
    update((s) => {
      s.answers[day] = { ...(s.answers[day] || {}), exercise, quickCheck: qc, checkpoint: cp, retest, ...patch };
      return s;
    });

  const markDone = (s) => {
    if (!s.completedDays.includes(day)) s.completedDays.push(day);
    return s;
  };

  // ---- Chấm check nhanh (bài thường) ----
  const submitQuickCheck = async () => {
    setError('');
    persistAnswers({});
    if (!hasKey) return; // chế độ tự đánh giá hiển thị riêng
    setBusy(true);
    try {
      const pairs = lesson.quickCheck.map((q, i) => ({ q, a: qc[i] }));
      if (exercise.trim()) pairs.push({ q: `Bài thực hành: ${lesson.exercise.task}`, a: exercise });
      const result = await gradeAnswers(state.apiKey, lesson, pairs);
      update((s) => {
        s.grades[day] = result;
        s.weakConcepts = addWeak(s.weakConcepts, result.weak);
        if (result.score >= 1) markDone(s);
        return s;
      });
    } catch (e) {
      setError(`Không chấm được bài: ${e.message}. Kiểm tra API key trong Cài đặt, hoặc dùng nút tự đánh giá bên dưới.`);
    } finally {
      setBusy(false);
    }
  };

  // ---- Tự đánh giá (không có API key) ----
  const selfAssess = (ok) => {
    persistAnswers({});
    update((s) => {
      s.grades[day] = {
        score: ok ? 1 : 0,
        feedback: ok
          ? 'Bạn tự đánh giá đã hiểu bài. Hãy trung thực với chính mình — đó là tinh thần Mastery Learning.'
          : 'Bạn tự đánh giá cần ôn lại. Đọc lại phần lý thuyết bằng góc nhìn khác: thử tự lấy một ví dụ đời thường của riêng bạn cho từng mục, rồi làm lại bài.',
        weak: ok ? [] : lesson.concepts,
      };
      s.weakConcepts = addWeak(s.weakConcepts, ok ? [] : lesson.concepts);
      if (ok) markDone(s);
      return s;
    });
  };

  // ---- Chấm checkpoint ----
  const submitCheckpoint = async () => {
    setError('');
    persistAnswers({});
    if (!hasKey) return;
    setBusy(true);
    try {
      const result = await gradeCheckpoint(state.apiKey, lesson, cp);
      update((s) => {
        s.grades[day] = result;
        s.checkpointScores[String(day)] = result.score;
        s.weakConcepts = addWeak(s.weakConcepts, result.weak);
        markDone(s); // checkpoint tính hoàn thành; 🔴 vẫn phải qua bổ trợ mới mở ngày sau
        return s;
      });
      if (result.score === 0) {
        const rem = await generateRemedial(state.apiKey, lesson, result.weak, result.feedback);
        update((s) => {
          s.remedial[String(day)] = { ...rem, passed: false };
          return s;
        });
      }
    } catch (e) {
      setError(`Không chấm được bài: ${e.message}. Kiểm tra API key trong Cài đặt, hoặc dùng nút tự đánh giá bên dưới.`);
    } finally {
      setBusy(false);
    }
  };

  const selfAssessCheckpoint = (score) => {
    persistAnswers({});
    update((s) => {
      s.grades[day] = {
        score,
        feedback: 'Kết quả do bạn tự đánh giá (chưa có API key). Đối chiếu kỹ bài làm với rubric phía trên trước khi chọn.',
        weak: score === 0 ? lesson.concepts : [],
      };
      s.checkpointScores[String(day)] = score;
      s.weakConcepts = addWeak(s.weakConcepts, score === 0 ? lesson.concepts : []);
      markDone(s);
      if (score === 0) {
        s.remedial[String(day)] = {
          explain:
            'Chế độ tự học không có API: hãy đọc lại các bài trong tuần, tự lấy ví dụ mới cho từng khái niệm, rồi làm lại đề bằng một tình huống KHÁC với lần trước.',
          retest: 'Làm lại đề checkpoint với một tình huống hoàn toàn khác lần trước, tự đối chiếu rubric.',
          passed: false,
        };
      }
      return s;
    });
  };

  // ---- Kiểm tra lại sau bổ trợ ----
  const submitRetest = async () => {
    setError('');
    persistAnswers({});
    if (!hasKey) {
      update((s) => {
        if (s.remedial[String(day)]) s.remedial[String(day)].passed = true;
        return s;
      });
      return;
    }
    setBusy(true);
    try {
      const result = await gradeAnswers(state.apiKey, lesson, [
        { q: remedial.retest, a: retest },
      ]);
      update((s) => {
        if (result.score >= 1) {
          s.remedial[String(day)].passed = true;
          s.checkpointScores[String(day)] = Math.max(s.checkpointScores[String(day)] ?? 0, 1);
        }
        s.grades[day] = { ...result, feedback: `(Kiểm tra lại) ${result.feedback}` };
        return s;
      });
    } catch (e) {
      setError(`Lỗi khi chấm: ${e.message}`);
    } finally {
      setBusy(false);
    }
  };

  return (
    <main>
      <div className="lesson-head">
        <button className="crumb" onClick={goHome}>← Lộ trình</button>
        <div className="kicker">
          Tuần {lesson.week} · {lesson.type === 'checkpoint' ? 'Checkpoint (điểm kiểm tra)' : lesson.type === 'graduation' ? 'Tốt nghiệp' : `Ngày ${lesson.day}`}
        </div>
        <h1>{lesson.title}</h1>
        <div className="sub">{lesson.subtitle}</div>
      </div>

      {weakList.length > 0 && lesson.type === 'lesson' && (
        <div className="panel" style={{ borderColor: 'var(--gold)' }}>
          <h3>🔁 Ôn nhanh trước khi học</h3>
          <p style={{ fontSize: '0.9rem' }}>
            Khái niệm hệ thống ghi nhận bạn còn yếu:{' '}
            <strong>{weakList.map((w) => w.concept).join(', ')}</strong>. Dành 2 phút tự giải thích
            lại từng khái niệm bằng lời của bạn trước khi vào bài mới (spaced repetition — lặp lại ngắt quãng).
          </p>
        </div>
      )}

      {lesson.terms.length > 0 && (
        <div className="panel terms">
          <h3>📖 Thuật ngữ hôm nay</h3>
          <dl>
            {lesson.terms.map((t) => (
              <div key={t.en}>
                <dt>{t.en}</dt>
                <dd>{t.vi}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}

      <div className="panel">
        <h3>📚 Bài học</h3>
        {lesson.theory.map((sec) => (
          <div key={sec.h}>
            <h4>{sec.h}</h4>
            <p>{sec.p}</p>
          </div>
        ))}
      </div>

      {!isCp && (
        <>
          <div className="panel exercise">
            <h3>✍️ Thực hành</h3>
            <p>{lesson.exercise.task}</p>
            <p className="hint">💡 {lesson.exercise.hint}</p>
            <textarea
              value={exercise}
              onChange={(e) => setExercise(e.target.value)}
              placeholder="Dán kết quả thực hành của bạn vào đây..."
              aria-label="Bài thực hành"
            />
          </div>

          <div className="panel">
            <h3>⚡ Check nhanh (Active Recall — chủ động gợi nhớ)</h3>
            {lesson.quickCheck.map((q, i) => (
              <div className="q-item" key={i}>
                <div className="q">{i + 1}. {q}</div>
                <textarea
                  value={qc[i]}
                  onChange={(e) => setQc(qc.map((v, j) => (j === i ? e.target.value : v)))}
                  style={{ minHeight: 70 }}
                  placeholder="Trả lời bằng lời của bạn, không cần dài..."
                  aria-label={`Câu ${i + 1}`}
                />
              </div>
            ))}
            {hasKey ? (
              <button className="btn" onClick={submitQuickCheck} disabled={busy}>
                {busy ? 'Trợ giảng đang chấm...' : 'Nộp cho Trợ giảng chấm'}
              </button>
            ) : (
              <div>
                <p className="hint">
                  Chưa có API key (Cài đặt) — dùng chế độ tự đánh giá. Trả lời xong hãy trung thực chọn:
                </p>
                <button className="btn success" onClick={() => selfAssess(true)}>Tôi đã hiểu bài</button>{' '}
                <button className="btn secondary" onClick={() => selfAssess(false)}>Tôi cần ôn lại</button>
              </div>
            )}
          </div>
        </>
      )}

      {isCp && (
        <div className="panel exercise">
          <h3>{lesson.type === 'graduation' ? '🎓 Bài tốt nghiệp' : '📝 Đề kiểm tra'}</h3>
          <p>{lesson.checkpoint.task}</p>
          <p className="hint">Rubric (thang tiêu chí): {lesson.checkpoint.rubric}</p>
          <textarea
            value={cp}
            onChange={(e) => setCp(e.target.value)}
            style={{ minHeight: 180 }}
            placeholder="Bài làm của bạn..."
            aria-label="Bài kiểm tra"
          />
          {hasKey ? (
            <button className="btn" onClick={submitCheckpoint} disabled={busy}>
              {busy ? 'Trợ giảng đang chấm...' : 'Nộp bài kiểm tra'}
            </button>
          ) : (
            <div>
              <p className="hint">Chưa có API key — tự đối chiếu rubric rồi chọn trung thực:</p>
              <button className="btn danger" onClick={() => selfAssessCheckpoint(0)}>🔴 Chưa đạt</button>{' '}
              <button className="btn" onClick={() => selfAssessCheckpoint(1)}>🟡 Đạt</button>{' '}
              <button className="btn success" onClick={() => selfAssessCheckpoint(2)}>🟢 Thành thạo</button>
            </div>
          )}
        </div>
      )}

      {error && <div className="grade g0">{error}</div>}

      {grade && (
        <div className={`grade g${grade.score}`} role="status">
          <div className="g-label">{SCORE_LABEL[grade.score]}</div>
          <p>{grade.feedback}</p>
        </div>
      )}

      {remedial && !remedial.passed && (
        <div className="remedial">
          <h3>🩹 Bài bổ trợ (Remediation — vòng bổ trợ)</h3>
          <p style={{ whiteSpace: 'pre-wrap' }}>{remedial.explain}</p>
          <div className="retest">📌 Kiểm tra lại: {remedial.retest}</div>
          <textarea
            value={retest}
            onChange={(e) => setRetest(e.target.value)}
            placeholder="Bài làm lần kiểm tra lại..."
            aria-label="Kiểm tra lại"
          />
          <button className="btn" onClick={submitRetest} disabled={busy}>
            {busy ? 'Đang chấm...' : hasKey ? 'Nộp bài kiểm tra lại' : 'Tôi đã ôn xong và làm lại đạt'}
          </button>
        </div>
      )}

      {remedial?.passed && (
        <div className="grade g1">
          <div className="g-label">✅ Đã vượt qua vòng bổ trợ</div>
          <p>Chậm mà chắc hơn nhanh mà hổng. Ngày tiếp theo đã mở.</p>
        </div>
      )}

      {done && nextDay && (
        <button className="btn success" onClick={() => openDay(nextDay)}>
          Sang ngày {nextDay} →
        </button>
      )}
      {done && !nextDay && (
        <div className="grade g2">
          <div className="g-label">🏆 Chúc mừng tốt nghiệp!</div>
          <p>Bạn đã hoàn thành trọn 30 ngày. Ghé tủ huy hiệu để ngắm thành quả.</p>
        </div>
      )}
    </main>
  );
}

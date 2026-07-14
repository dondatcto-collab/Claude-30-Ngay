import { useEffect, useRef, useState } from 'react';
import { loadState, saveState, touchStreak } from './lib/storage.js';
import { evaluateBadges, BADGES } from './data/badges.js';
import Home from './components/Home.jsx';
import Lesson from './components/Lesson.jsx';
import Badges from './components/Badges.jsx';
import Settings from './components/Settings.jsx';

export default function App() {
  const [state, setState] = useState(loadState);
  const [view, setView] = useState({ screen: 'home', day: null });
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);

  // Lưu mỗi khi state đổi (hộp CẤT)
  useEffect(() => { saveState(state); }, [state]);

  // Luôn dùng functional update (prev => ...) — tránh lỗi stale closure
  // từng gặp ở Family AI Learning Lab.
  const update = (fn) => {
    setState((prev) => {
      let next = fn(structuredClone(prev));
      // sau mọi thay đổi: cập nhật streak + xét huy hiệu mới
      next = touchStreak(next);
      const newly = evaluateBadges(next);
      if (newly.length > 0) {
        next.badges = [...next.badges, ...newly];
        const names = newly
          .map((id) => {
            const b = BADGES.find((x) => x.id === id);
            return b ? `${b.icon} ${b.name}` : '';
          })
          .join(' · ');
        showToast(`Huy hiệu mới: ${names}`);
      }
      return next;
    });
  };

  const showToast = (msg) => {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 4200);
  };

  const openDay = (day) => setView({ screen: 'lesson', day });
  const goHome = () => setView({ screen: 'home', day: null });

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          Claude <span className="num">30</span> Ngày
        </div>
        <div className="topbar-right">
          <div className="streak-pill" title={`Kỷ lục: ${state.bestStreak} ngày`}>
            🔥 {state.streak}
            <span className="freeze-note">🧊×{state.freezesLeft}</span>
          </div>
          <nav className="nav" aria-label="Điều hướng">
            <button className={view.screen === 'home' ? 'active' : ''} onClick={goHome}>
              Lộ trình
            </button>
            <button
              className={view.screen === 'badges' ? 'active' : ''}
              onClick={() => setView({ screen: 'badges', day: null })}
            >
              Huy hiệu
            </button>
            <button
              className={view.screen === 'settings' ? 'active' : ''}
              onClick={() => setView({ screen: 'settings', day: null })}
            >
              Cài đặt
            </button>
          </nav>
        </div>
      </header>

      {view.screen === 'home' && <Home state={state} openDay={openDay} />}
      {view.screen === 'lesson' && (
        <Lesson
          key={view.day}
          day={view.day}
          state={state}
          update={update}
          goHome={goHome}
          openDay={openDay}
        />
      )}
      {view.screen === 'badges' && <Badges state={state} />}
      {view.screen === 'settings' && <Settings state={state} update={update} />}

      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  );
}

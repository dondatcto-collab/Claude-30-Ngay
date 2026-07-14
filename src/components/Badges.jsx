import { BADGES } from '../data/badges.js';

export default function Badges({ state }) {
  const owned = new Set(state.badges);
  const progress = BADGES.filter((b) => b.kind === 'progress');
  const skill = BADGES.filter((b) => b.kind === 'skill');
  const hiddenOwned = BADGES.filter((b) => b.kind === 'hidden' && owned.has(b.id));
  const hiddenTotal = BADGES.filter((b) => b.kind === 'hidden').length;

  const Card = ({ b }) => {
    const has = owned.has(b.id);
    return (
      <div className={`badge-card ${has ? 'gold' : 'locked'}`}>
        <div className="b-icon">{has ? b.icon : '❔'}</div>
        <div className="b-name">{b.name}</div>
        <div className="b-desc">{b.desc}</div>
      </div>
    );
  };

  return (
    <main>
      <div className="lesson-head">
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800 }}>Tủ huy hiệu</h1>
        <div className="sub">Đã mở {owned.size}/{BADGES.length} huy hiệu</div>
      </div>

      <div className="section-label">Tiến độ</div>
      <div className="badge-grid">{progress.map((b) => <Card b={b} key={b.id} />)}</div>

      <div className="section-label">Kỹ năng</div>
      <div className="badge-grid">{skill.map((b) => <Card b={b} key={b.id} />)}</div>

      <div className="section-label">Huy hiệu ẩn ({hiddenOwned.length}/{hiddenTotal} đã phát hiện)</div>
      {hiddenOwned.length > 0 ? (
        <div className="badge-grid">{hiddenOwned.map((b) => <Card b={b} key={b.id} />)}</div>
      ) : (
        <p style={{ color: 'var(--ink-soft)', fontSize: '0.9rem' }}>
          Có những huy hiệu bí mật đang chờ... chúng xuất hiện khi bạn học theo cách bất ngờ nào đó. 🤫
        </p>
      )}
    </main>
  );
}

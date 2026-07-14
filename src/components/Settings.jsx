import { useState } from 'react';

export default function Settings({ state, update }) {
  const [key, setKey] = useState(state.apiKey);
  const [name, setName] = useState(state.userName);
  const [savedMsg, setSavedMsg] = useState('');

  const save = () => {
    update((s) => {
      s.apiKey = key.trim();
      s.userName = name.trim();
      return s;
    });
    setSavedMsg('Đã lưu ✓');
    setTimeout(() => setSavedMsg(''), 2500);
  };

  const resetAll = () => {
    if (confirm('Xoá toàn bộ tiến độ, huy hiệu và bài làm? Hành động này không hoàn tác được.')) {
      localStorage.removeItem('claude30_state_v1');
      location.reload();
    }
  };

  return (
    <main className="settings">
      <div className="lesson-head">
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800 }}>Cài đặt</h1>
      </div>

      <div className="panel">
        <h3>👤 Tên của bạn</h3>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Tên hiển thị" />
      </div>

      <div className="panel">
        <h3>🔑 Anthropic API Key (khoá API)</h3>
        <p style={{ fontSize: '0.9rem' }}>
          Có key: Trợ giảng AI chấm bài, nhận xét và soạn bài bổ trợ tự động.
          Không có key: app vẫn dùng được đầy đủ ở chế độ tự đánh giá.
        </p>
        <input
          type="password"
          value={key}
          onChange={(e) => setKey(e.target.value)}
          placeholder="sk-ant-..."
          autoComplete="off"
        />
        <p className="note">
          Lấy key tại console.anthropic.com → API Keys. Key chỉ lưu trong trình duyệt trên máy bạn
          (localStorage), không gửi đi đâu ngoài api.anthropic.com khi chấm bài.
        </p>
        <div className="warn">
          ⚠️ An toàn key: không dán key vào máy công cộng; nếu lộ key hãy vào console thu hồi (revoke)
          ngay. Nên đặt giới hạn chi tiêu (spending limit) trong console — mỗi lần chấm bài tốn
          khoảng vài trăm đồng.
        </div>
        <button className="btn" onClick={save}>Lưu cài đặt</button> {savedMsg}
      </div>

      <div className="panel" style={{ borderColor: 'var(--red)' }}>
        <h3 style={{ color: 'var(--red)' }}>🗑️ Vùng nguy hiểm</h3>
        <p style={{ fontSize: '0.9rem' }}>Xoá toàn bộ dữ liệu học và bắt đầu lại từ ngày 1.</p>
        <button className="btn danger" onClick={resetAll}>Xoá toàn bộ tiến độ</button>
      </div>
    </main>
  );
}

# 📅 Claude 30 Ngày — Hướng dẫn cài đặt & sử dụng

Ứng dụng học Claude trong 30 ngày cho người mới, xây theo khung **Vào–Làm–Cất–Khoe–Gửi** và phương pháp **Mastery Learning** (học đến khi thành thạo mới đi tiếp).

---

## Phần 1 — Cài đặt

### Yêu cầu

- **Node.js** (phần mềm chạy JavaScript) bản 18 trở lên — tải tại https://nodejs.org
- Kiểm tra: mở Terminal / CMD, gõ `node -v` → thấy số phiên bản là được.

### Chạy trên máy (3 lệnh)

```bash
cd claude-30-ngay      # vào thư mục dự án
npm install            # cài thư viện (chỉ lần đầu, ~1 phút)
npm run dev            # chạy app
```

Mở trình duyệt vào địa chỉ hiện ra (thường là `http://localhost:5173`). Xong.

### Đưa lên GitHub Pages (tuỳ chọn — để dùng trên điện thoại)

1. Tạo repo mới trên GitHub, đẩy code lên:
   ```bash
   git init && git add . && git commit -m "Claude 30 Ngay"
   git remote add origin https://github.com/<tên-bạn>/<tên-repo>.git
   git push -u origin main
   ```
2. Deploy một lệnh:
   ```bash
   npm run deploy
   ```
3. Vào repo → **Settings → Pages** → chọn nhánh `gh-pages` → lưu. Vài phút sau app có địa chỉ
   `https://<tên-bạn>.github.io/<tên-repo>/` — mở được trên điện thoại, thêm vào màn hình chính dùng như app.

> `vite.config.js` đã đặt `base: './'` nên deploy repo tên gì cũng chạy, không cần sửa.

---

## Phần 2 — Thiết lập Trợ giảng AI (khuyến nghị)

App có 2 chế độ:

| | Không có API key | Có API key |
|---|---|---|
| Đọc bài, làm bài, huy hiệu, streak | ✅ | ✅ |
| Chấm bài | Tự đánh giá (trung thực!) | 🤖 Trợ giảng AI chấm theo rubric |
| Bài bổ trợ khi 🔴 | Hướng dẫn tĩnh | 🤖 AI soạn cách giải thích khác + đề mới |

**Lấy API key (khoá API):**

1. Vào https://console.anthropic.com → đăng ký → mục **API Keys** → tạo key mới (bắt đầu bằng `sk-ant-...`).
2. Trong app: **Cài đặt → dán key → Lưu**.

**An toàn key — đọc kỹ:**

- Key chỉ lưu trong trình duyệt máy bạn (localStorage), chỉ gửi tới `api.anthropic.com` khi chấm bài.
- **Không** dùng key trên máy công cộng. Lộ key → vào console **revoke** (thu hồi) ngay.
- Vào console đặt **spending limit** (giới hạn chi tiêu), ví dụ $5/tháng — mỗi lần chấm bài chỉ tốn vài trăm đồng, học trọn khoá thường dưới $2.
- Nếu deploy public lên GitHub Pages: **không sao** — key không nằm trong code, mỗi người dùng tự nhập key của họ. Tuyệt đối không hard-code key vào file rồi push lên GitHub (bài học xương máu từ dự án policy-radar 😄).

---

## Phần 3 — Cách học tối ưu

### Nhịp học

- **20–25 phút/ngày, cùng một khung giờ** (neo vào thói quen sẵn có: sau cà phê sáng / trước ngủ — nguyên lý BJ Fogg).
- Cuối tuần bận? Chỉ cần vào làm **check nhanh 10 phút** để giữ chuỗi 🔥.
- Lỡ 1 ngày: app **tự dùng Streak Freeze** 🧊 (2 lượt/tháng) — chuỗi không đứt. Lỡ nhiều ngày thì chuỗi về 1, không sao, học tiếp.

### Quy trình mỗi ngày (đúng thứ tự)

1. Đọc **Thuật ngữ** → **Bài học** (5–7 phút).
2. Làm **Thực hành** với Claude thật ở claude.ai — đây là phần quan trọng nhất, đừng bỏ.
3. Dán kết quả + trả lời **Check nhanh** bằng lời của bạn (đo hiểu, không đo thuộc).
4. Nộp cho Trợ giảng chấm → đọc kỹ nhận xét.

### Ngày Checkpoint (7, 14, 21, 28) và vòng bổ trợ

- 🔴 **Chưa đạt** → ngày kế tiếp bị khoá; làm **bài bổ trợ** (giải thích cách khác + đề mới) → đạt mới mở tiếp. Lộ trình co giãn 30–34 ngày là bình thường — *chậm mà chắc hơn nhanh mà hổng*.
- 🟡 **Đạt** → đi tiếp; khái niệm yếu tự động vào mục **"Ôn nhanh"** đầu các bài sau (spaced repetition — lặp lại ngắt quãng).
- 🟢 **Thành thạo** → mở huy hiệu kỹ năng tương ứng.

### Huy hiệu

- **Tiến độ**: 🌱 → 🔥 → ⚡ → 🏆.
- **Kỹ năng**: 💬 Hỏi Chuẩn, 🔍 Mắt Tinh, 🛠️ Thợ Xây, 🔄 Người Dạy, 💎 Tuần Hoàn Hảo.
- **Ẩn**: có vài huy hiệu bí mật — tự khám phá 🤫.

### Mẹo cuối

- Trả lời check nhanh **bằng lời của mình**, đừng chép lại bài — Trợ giảng chấm mức hiểu, chép lại sẽ bị nhận ra.
- Bài thực hành luôn chọn **việc thật** trong đời bạn — giá trị kép: vừa học vừa xong việc.
- Dữ liệu nằm 100% trên máy (localStorage). Đổi máy = mất tiến độ, nên học trên 1 thiết bị chính. Xoá làm lại: Cài đặt → Vùng nguy hiểm.

---

## Cấu trúc dự án (cho ai muốn vọc)

```
claude-30-ngay/
├── index.html              # khung trang + font tiếng Việt
├── vite.config.js          # base './' cho GitHub Pages
└── src/
    ├── App.jsx             # điều phối state, streak, huy hiệu, toast
    ├── styles.css          # thiết kế "lịch bloc"
    ├── data/
    │   ├── lessons.js      # 📚 toàn bộ nội dung 30 ngày (tĩnh — sửa thoải mái)
    │   └── badges.js       # định nghĩa huy hiệu + điều kiện mở
    ├── lib/
    │   ├── storage.js      # hộp CẤT: localStorage có validate, streak, freeze
    │   └── claude.js       # hộp LÀM: chấm bài, bài bổ trợ, retry khi quá tải
    └── components/
        ├── Home.jsx        # hộp KHOE: lộ trình lịch bloc + khoá/mở ngày
        ├── Lesson.jsx      # bài học + check nhanh + checkpoint + vòng bổ trợ
        ├── Badges.jsx      # tủ huy hiệu
        └── Settings.jsx    # API key + xoá dữ liệu
```

Muốn sửa nội dung bài học? Chỉ cần mở `src/data/lessons.js` — mọi chữ đều ở đó, không cần đụng logic.

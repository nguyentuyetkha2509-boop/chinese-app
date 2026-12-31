# PandaChinese (chinese-app)

App học tiếng Trung HSK1-6 cho người Việt, chạy như web app PWA. Chủ dự án là người Việt làm nghề môi giới bất động sản, nhưng không muốn app tập trung quá vào nghề: nội dung mới mặc định là đời sống hằng ngày, bất động sản chỉ là phần tùy chọn nằm ở mục riêng. Luôn trao đổi bằng tiếng Việt, chỉ dùng tiếng Anh cho tên riêng và thuật ngữ kỹ thuật.

## Công nghệ và lệnh

React 18, Vite, Tailwind, react-router-dom (HashRouter), hanzi-writer, Firebase (đăng nhập và bảng xếp hạng), vite-plugin-pwa.

```bash
npm install
npm run dev        # chạy thử
npm run lint       # phải sạch trước khi commit
npm run build      # phải build được trước khi commit
```

Không có bộ test tự động. Mỗi thay đổi nên chạy lint và build, và với dữ liệu thì viết script kiểm tra tạm rồi xóa.

## Triển khai

- Nhánh chính là `main`. Mỗi lần có commit vào `main`, GitHub Actions tự build và đưa lên GitHub Pages.
- Đường dẫn gốc là `/chinese-app/`. Vì dùng HashRouter nên địa chỉ trang có dạng `/chinese-app/#/chu-de`.
- Chủ dự án thường yêu cầu đẩy thẳng lên `main`. Vẫn nên nói rõ trong câu trả lời là đã đẩy lên `main`.

## Cấu trúc chính

- `src/App.jsx` khai báo toàn bộ đường dẫn tiếng Việt như `/chu-de`, `/truyen`, `/ghep-cap`.
- Trang chủ (`HomePage.jsx`) giữ gọn: không lặp lại 4 mục đã có ở thanh dưới, tính năng mới thêm vào đúng nhóm trong `EXTRA_GROUPS` (Nghe nói, Đọc viết, Trò chơi).
- Hình trong `src/assets/` do chủ dự án tự làm rất công phu: không xóa, không nén, không thay bằng hình khác; bỏ một ô có hình thì phải chắc hình đó vẫn hiện ở nơi khác.
- `src/pages/` mỗi trang một file. `src/components/` là thành phần dùng chung.
- `src/lib/` là logic dùng chung: `quiz.js`, `sfx.js`, `tts.js`, `storage.js`, `gamification.js`, `srs.js`.
- Đồng bộ giữa các máy: `src/store/FirebaseSyncContext.jsx`, `src/lib/firebaseSync.js`, luật gộp ở `src/lib/mergeProgress.js` (gộp hai chiều, không ghi đè; thêm khoá mới thì thêm vào `SYNCED_KEYS` trong `storage.js` và luật gộp nếu không phải danh sách). Lưu lên Firestore thành một chuỗi JSON vì Firestore từ chối mảng lồng mảng. Không bao giờ khóa đồng bộ mà không báo: `SyncNotice.jsx`.
- `src/store/ProgressContext.jsx` giữ tiến độ học và hàm `addXp`.
- `src/data/` là dữ liệu nội dung.

## Sổ tay từng mảng

Chi tiết từng mảng nằm ở `docs/so-tay/`. **Trước khi sửa mảng nào thì đọc sổ tay của mảng đó**, không cần đọc các sổ còn lại. Giao việc cho trợ lý thì ghi rõ đường dẫn sổ tay cần đọc. Làm xong mà cách làm hoặc số liệu thay đổi thì cập nhật sổ tay đó, không viết chi tiết vào file này.

| Mảng | Sổ tay |
|---|---|
| Từ vựng HSK1-9, ngữ pháp, chủ đề, số và tiền, Sơ đồ chữ, Sắp xếp câu, Nghe chép | `docs/so-tay/tu-vung-ngu-phap.md` |
| Trang Bài học, bài học kiểu chơi, phiên học hôm nay, thẻ ôn, XP và cấp độ | `docs/so-tay/bai-hoc.md` |
| Phim bộ, Phim truyện, Học rảnh tay, giọng nhân vật thu sẵn | `docs/so-tay/phim-va-giong.md` |
| Hội thoại, truyện, thư, Hành trình | `docs/so-tay/hoi-thoai-truyen.md` |
| Nuôi gấu trúc và mọi trò chơi, phim, nhạc của gấu | `docs/so-tay/gau-truc.md` |
| Thi thử HSK | `docs/so-tay/thi-thu.md` |

Luật chung cho mọi nội dung:

- Không đổi mã từ, `key` hay tên khoá lưu trữ đã có, vì tiến độ học lưu theo chúng.
- Lời thoại có giọng thu sẵn (phim, rạp phim gấu trúc, Học rảnh tay, hội thoại, truyện, thư): thêm hay sửa câu thì chạy lại `scripts/voices/make.py`.
- Nội dung do AI soạn cần rà dần, thuật ngữ bất động sản cần người biết nghề đọc lại.

## Quy ước

- **Màn hình không kèm chữ hướng dẫn, giới thiệu:** chủ dự án thấy không cần thiết. Tên nút phải tự đủ nghĩa; chỉ hiện chữ giải thích khi có lỗi hoặc người học phải làm gì đó thì mới dùng tiếp được.
- **Chuẩn nội dung là HSK 3.0 (2021), cấp 1-6 và bậc cao 7-9.** Từ nay mọi nội dung mới hoặc chỉnh sửa (từ vựng, bài học, ngữ pháp, nhãn cấp của truyện, hội thoại, thư, chủ đề) đều phải theo chuẩn mới này, không dùng lại số liệu hay cách xếp cấp của HSK 2.0 cũ (150/300/600/1200/2500/5000 từ). Khi cần xác định cấp của một từ hay điểm ngữ pháp thì tra theo HSK 3.0.
- Phiên âm ghi có dấu thanh, viết liền theo từ. Thanh nhẹ để không dấu. Biến điệu 一 và 不 ghi theo cách đọc thực tế, ví dụ `yí gè`, `bú kèqi`.
- Nghĩa tiếng Việt ngắn gọn, ghi Hán Việt khi có ích. Thuật ngữ bất động sản cần chính xác, nên nhờ người biết nghề đọc lại.
- Bảng `src/data/charPinyin.js` là phiên âm mặc định của từng chữ, dùng để đối chiếu tự động. Chữ đa âm sẽ báo lệch giả, cần tự rà.
- Bình luận trong mã viết tiếng Việt không dấu, giải thích lý do chứ không mô tả lại mã.
- Commit viết tiếng Việt có dấu, nêu rõ thay đổi và lý do.
- Thêm trò chơi hay tính năng mới thì làm theo mẫu có sẵn: `RadicalGamePage.jsx` và `MemoryMatchPage.jsx` cho trò chơi, gắn XP qua `XP_REWARDS` trong `gamification.js`, trả lời đúng/sai luôn dùng `playCorrect()`/`playWrong()` trong `sfx.js` (không tự lấy tiếng khác, không đổi cao độ), hết bài chưa đạt dùng `playTryAgain()`, đăng ký đường dẫn trong `App.jsx`, thêm thẻ vào nhóm hợp trong `HomePage.jsx`.

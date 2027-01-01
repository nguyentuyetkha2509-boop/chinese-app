# Sổ tay: bài học, ôn tập, tiến độ

Từ vựng của bài lấy từ `tu-vung-ngu-phap.md`.

- Trang Bài học (`/bai-hoc`) có 3 tag lưu trong địa chỉ `?muc=`: HSK 1-6 (mặc định), `so-tien`, `bo-thu`. Bộ thủ không còn ô riêng ở trang chủ.
- **Tiến độ bài học:** lưu ở khoá `completedUnitsV3` (xem `src/lib/unitProgress.js`), lần đầu được suy từ SRS: bài coi là đã học khi mọi từ của bài đã có trong SRS.
- **Bài học kiểu chơi:** `src/lib/lessonGame.js` chia bài thành chặng tối đa 5 từ và xếp lượt chơi (gặp 2-3 từ, hỏi ngay, nối cặp, hỏi lại; câu sai quay lại sau vài lượt), giao diện ở `StagePlayer.jsx`. Chặng đã xong lưu ở khoá `lessonStages`, từ của chặng vào SRS ngay, xong chặng cuối thì bài mới vào `completedUnitsV3`.
- **Phiên học hôm nay:** `src/lib/sessionPlan.js`, xong phiên khi ôn đủ mục tiêu ngày (`getReviewProgress` trong `srs.js`: bằng số thẻ đến hạn, tối thiểu 10, tối đa 30, chốt ở thẻ đầu tiên trong ngày) hoặc hết thẻ đến hạn, và chơi xong một chặng. Ngữ pháp, viết chữ là phần thêm (`optional`), không chặn việc xong phiên, xong rồi thì ẩn khỏi trang. Ngữ pháp gợi ý luôn là điểm chưa học (`getNextGrammar` trong `curriculum.js`). Mục tiêu ngày 60 XP. Cấp độ (`getLevelInfo`): cấp 1 cần 100 XP, mỗi cấp sau cần thêm 5 XP.
- **Thẻ hai chiều:** từ đã nhớ được vài lần thì cứ cách một lần lại hỏi ngược (nhìn nghĩa, tự nói tiếng Trung), xem `isReverseCard`. Thẻ bấm "Quên rồi" quay lại một lần ngay trong lượt.

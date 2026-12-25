# PandaChinese (chinese-app)

App học tiếng Trung HSK1-6 cho người Việt, chạy như web app PWA. Chủ dự án là người Việt làm nghề môi giới bất động sản, nên nội dung bất động sản là ưu tiên riêng. Luôn trao đổi bằng tiếng Việt, chỉ dùng tiếng Anh cho tên riêng và thuật ngữ kỹ thuật.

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
- Trang Bài học (`/bai-hoc`) có 3 tag lưu trong địa chỉ `?muc=`: HSK 1-6 (mặc định), `so-tien`, `bo-thu`. Bộ thủ không còn ô riêng ở trang chủ.
- `src/pages/` mỗi trang một file. `src/components/` là thành phần dùng chung.
- `src/lib/` là logic dùng chung: `quiz.js`, `sfx.js`, `tts.js`, `storage.js`, `gamification.js`, `srs.js`.
- `src/store/ProgressContext.jsx` giữ tiến độ học và hàm `addXp`.
- `src/data/` là dữ liệu nội dung.

## Dữ liệu nội dung

- **Từ vựng HSK1-6:** theo chuẩn HSK 3.0 (2021), `hsk1.js` đến `hsk6.js` gom lại trong `levels.js` cùng `hsk7.js` thành `ALL_WORDS` (10.969 từ, trong đó HSK1-6 là 5.363). Danh sách từ lấy từ complete-hsk-vocabulary (MIT); từ trùng chữ Hán với bộ HSK 2.0 cũ giữ nguyên mã (id 1-9500), từ mới có mã từ 100001. Bài học dựng từ `lessonPlans*.js` theo mã từ. Đừng thêm từ vào đây nếu chỉ cần từ cho chủ đề.
- **HSK7-9:** chuẩn HSK 3.0 gộp 7-9 thành một bảng từ vựng, app giữ một cấp `hsk7` nhãn "HSK7-9" (`hsk7.js`, `lessonPlans7.js`, 5.606 từ, 376 bài xếp theo loại từ, mã từ mới từ 110001). Từ trùng chữ Hán với HSK 2.0 cũ giữ mã cũ và đã bỏ khỏi `legacyWords.js`. Truyện 6 bài ở `stories7.js`, hội thoại 6 bài (3 về bất động sản, có khai báo `level: 'HSK7-9'`) cuối `dialogues.js`, thư 3 bài cuối `letters.js`. Thuật ngữ trong 3 hội thoại bất động sản cần người biết nghề đọc lại. Ngữ pháp 40 điểm ở `grammar7.js` (14 điểm "mở rộng" chuyển từ HSK6, khóa giữ nguyên, cùng 26 điểm mới). Nghĩa tiếng Việt do AI soạn từ nghĩa tiếng Anh nên cần rà dần.
- **Từ HSK cũ không còn:** `legacyWords.js` giữ 501 từ của HSK 2.0 không có trong HSK 3.0, chỉ dùng để Học theo chủ đề tra nghĩa và ước lượng cấp độ, không phải bài học hay flashcard.
- **Ngữ pháp:** `grammar.js` (HSK1 và gộp `GRAMMAR_POINTS`) cùng `grammar2.js` đến `grammar6.js`, 158 điểm xếp theo cấp theo đại cương ngữ pháp HSK 3.0 (HSK1-6: 118 điểm, HSK7-9: 40 điểm trong `grammar7.js`). Mỗi điểm có đúng 3 ví dụ và 3 câu hỏi, đáp án đầu tiên là đáp án đúng. Khoá (`key`) giữ ổn định vì tiến độ lưu theo khoá.
- **Tiến độ bài học:** lưu ở khoá `completedUnitsV3` (xem `src/lib/unitProgress.js`), lần đầu được suy từ SRS: bài coi là đã học khi mọi từ của bài đã có trong SRS.
- **Bài học kiểu chơi:** `src/lib/lessonGame.js` chia bài thành chặng tối đa 5 từ và xếp lượt chơi (gặp 2-3 từ, hỏi ngay, nối cặp, hỏi lại; câu sai quay lại sau vài lượt), giao diện ở `StagePlayer.jsx`. Chặng đã xong lưu ở khoá `lessonStages`, từ của chặng vào SRS ngay, xong chặng cuối thì bài mới vào `completedUnitsV3`.
- **Phiên học hôm nay:** `src/lib/sessionPlan.js`, xong phiên khi ôn đủ mục tiêu ngày (`getReviewProgress` trong `srs.js`: bằng số thẻ đến hạn, tối thiểu 10, tối đa 30, chốt ở thẻ đầu tiên trong ngày) hoặc hết thẻ đến hạn, và chơi xong một chặng. Ngữ pháp, viết chữ là phần thêm (`optional`), không chặn việc xong phiên. Mục tiêu ngày 60 XP. Cấp độ (`getLevelInfo`): cấp 1 cần 100 XP, mỗi cấp sau cần thêm 5 XP.
- **Thẻ hai chiều:** từ đã nhớ được vài lần thì cứ cách một lần lại hỏi ngược (nhìn nghĩa, tự nói tiếng Trung), xem `isReverseCard`. Thẻ bấm "Quên rồi" quay lại một lần ngay trong lượt.
- **Hội thoại:** `dialogues.js` gộp `dialoguesBroker.js` (12 bài nghề môi giới HSK2-5, có hai vai `roles`), chia hai nhóm `DIALOGUE_GROUPS`. Đóng vai ở `DialogueRoleplay.jsx`: máy nói lời người kia, người học nhìn nghĩa tiếng Việt rồi tự nói; tiến độ ở khoá `spokenDialogues`, có đồng bộ.
- **Nuôi gấu trúc (`/nuoi-gau-truc`):** trang gấu chỉ để chăm gấu, mọi trò chơi nằm trong Khu vui chơi `PandaPark.jsx` (thêm trò thì thêm vào `places` trong `PandaPage.jsx` và hình ở `src/components/map/parkArt.jsx`, đừng thêm nút vào trang gấu); nội dung ở `src/data/pet.js`, luật ở `src/lib/pet.js` (hàm thuần), gấu vẽ bằng SVG ở `PandaPet.jsx`, cảnh nền `PetScene.jsx`, tủ đồ 8 ngăn `PetCloset.jsx` (`SLOTS`; dữ liệu `src/data/wardrobe*.js`, hình `src/components/petArt/`, tra theo `key`; chạm để mặc thử, mua là nút riêng), trường học `PandaSchool.jsx` (bài đọc theo 4 lớp HSK1-4 ở `src/data/school.js` gộp `schoolA.js`, `schoolB.js`, tiến độ ở `pet.school`; bài đọc chỉ hiện chữ Hán, chạm câu mới hiện phiên âm; đọc to cho gấu nghe `PandaListen.jsx`, tiến độ `pet.aloud`, micro ở `src/lib/mic.js`, so giọng theo phiên âm ở `src/lib/speechMatch.js`, không bao giờ vừa nhận giọng vừa thu âm cùng lúc), các trò chơi khai báo ở `GAMES` (3 trò luyện đọc có cờ `school`: `PandaFindGame.jsx`, `PandaTidyGame.jsx`, `PandaTruthGame.jsx`, khung chung `ReadingGameShell.jsx`, sinh đề ở `src/lib/readingGames.js`; `PandaCatchGame.jsx` Hứng trúc, `PandaHideGame.jsx` Trốn tìm, `PandaDanceGame.jsx` Nhảy theo gấu, màn kết thúc chung `PetGameOver.jsx`), mỗi trò có mức lá tối đa mỗi ngày nhưng chơi không giới hạn, thám tử gấu `PandaDetective.jsx` (30 vụ án tự soạn chia 5 mùa `SEASONS` ở `src/data/cases.js` gộp `casesA.js` đến `casesD.js`: tìm manh mối, vạch lời nói dối, phá án; luật soạn ghi đầu file, tiến độ `pet.cases`, vụ dở lưu ở khoá `caseDraft` không đồng bộ), ba trò lớn giữ tiến trình riêng khai báo ở `BIG_GAMES`, lưu qua `saveBigGame`: Trùm nhà đất `PandaTycoon.jsx` (`src/lib/tycoon.js` sinh đơn khách, luôn đúng một tin khớp; `src/data/tycoon.js`; tiến trình `pet.tycoon`) và Chữ thần `PandaMagic.jsx` (nhận dạng chữ viết tay `src/lib/magicWrite.js`, luật phản ứng `src/lib/magic.js`, nét chữ `src/data/magicStrokes.js`; tiến trình `pet.magic`) và Gấu mở tiệm `PandaShop.jsx` (`src/lib/shop.js`, `src/data/shop.js`, hình `src/components/shop/Storefront.jsx`: 5 chặng từ quầy nhỏ đến đại siêu thị, vốn đầu 30 tệ, nhập hàng giá sỉ theo thùng rồi bán lẻ (`stock`), tự chọn đầu tư kệ hàng hoặc công trình `BUILDS`, mua đủ 3 kệ thì lên chặng; tiếng xu `playCoins` mỗi lần thu tiền; tên hàng ẩn dần khi đã bán đúng 2 lần; tiến trình `pet.shop`); trò Ghép chữ `PandaMergeGame.jsx` (`src/lib/mergeGame.js`, `src/data/mergeChars.js`), bữa ăn kéo món vào miệng `PandaMeal.jsx`, phiêu lưu `PandaAdventure.jsx` (nội dung `src/data/adventures.js` gộp `adventuresA.js` đến `adventuresG.js`, 62 nơi từ HSK1 đến HSK5, nhóm E là nghề môi giới bất động sản, Thành Đô luôn ở cuối; mỗi chuyến 5 cảnh, mỗi cảnh 3 lựa chọn và lựa chọn đầu tiên là đúng; mỗi ngày mở một chuyến mới; bản đồ vẽ `TripMap.jsx`, hình học đường đi `src/lib/tripMap.js`, địa danh vẽ tay `src/components/map/landmarks.jsx` tra theo `key`, nơi mới chưa có hình thì hiện emoji), màn tắm 3 bước `PandaBath.jsx` (vùng cơ thể tính ở `petBath.js`, tỉ lệ thân dùng chung với hình vẽ ở `petShape.js`). Lá trúc suy từ XP kể từ ngày nhận nuôi (5 XP = 1 lá) chứ không lưu số dư. Mỗi mốc XP trong ngày (`DAILY_MILESTONES`: 60, 150, 300, 500) tặng một hộp quà, mốc 150 mở thêm một nơi phiêu lưu. Gấu không bao giờ chết. Lưu ở khoá `pandaPet`, có đồng bộ.
- **Truyện dài:** `stories.js` gộp `storiesMore.js` (HSK1-5), `stories6.js` (HSK6) và `stories7.js` (HSK7-9, 6 truyện thành ngữ lịch sử, nhãn cấp `HSK7-9`). Mỗi câu gồm chữ Hán, pinyin, nghĩa tiếng Việt. Bài đọc hiểu cuối truyện có đúng 3 đáp án, đáp án đầu tiên trong danh sách là đáp án đúng và sẽ được xáo khi hiển thị.
- **Chủ đề:** `topics.js` gộp danh sách gốc với `topicsMore.js`. Chủ đề chỉ liệt kê chữ Hán. Từ có trong HSK thì dùng lại, từ chưa có thì lấy từ `topicWords.js` (mã bắt đầu từ 900001, không thuộc HSK nên không ảnh hưởng bài học hay flashcard). Mỗi chủ đề có số từ tùy ý, bài kiểm tra lấy ngẫu nhiên tối đa 20 từ. Trường tùy chọn: `group` (job, life, realestate), `level`, `tag`. Trang danh sách lọc theo nhóm, không có nút "Tất cả" và không đánh số thứ tự.
- **Số và tiền:** `numberLessons.js` gồm 8 bài (số 0-10, 11-99, trăm/nghìn/vạn/triệu/tỷ, tiền tệ, diện tích, giá nhà, điện thoại/ngày giờ, thứ tự/phần trăm). Mã từ bắt đầu từ 910001, không thuộc HSK. Trang học dùng chung `TopicDetailPage.jsx` với prop `kind="number"`, đường dẫn `/so-va-tien/:topicKey`, tiến độ lưu chung `completedTopics`. Lưu ý 1 tỷ = 十亿 (亿 là 100 triệu). Thuật ngữ bất động sản trong bài 5 và 6 cần người biết nghề đọc lại.
- **Hành trình (`/hanh-trinh`):** bản đồ "Một ngày làm môi giới ở Thượng Hải" ở `src/data/journey.js`, 5 ga, mỗi ga chỉ trỏ tới chủ đề, bài số và tiền, hội thoại có sẵn (không soạn nội dung mới). Ga xong khi xong mọi nhiệm vụ, ga sau mở khi ga trước xong. Nhập vai AI dùng `/tro-chuyen-ai?vai=<khoá ga>` (nói 3 lượt nhận sao, không bắt buộc). Sticker và sao lưu ở khoá `journeyProgress` (`src/lib/journey.js`), có đồng bộ.
- **Sơ đồ chữ (`/so-do-chu`):** một chữ ở giữa, tối đa 10 từ ghép xung quanh và 2 câu ví dụ, theo kiểu sách luyện nhớ từ vựng. `src/data/charWebs.js` chỉ soạn chữ trung tâm, âm Hán Việt, nghĩa, nhóm (`realestate`, `common`) và danh sách `prefer` (từ muốn đặt lên trước). Từ ghép, pinyin, nghĩa và ví dụ lấy tự động từ kho HSK và `topicWords.js` (`src/lib/charWeb.js`). Chữ có cách đọc chính khác chữ đơn trong kho (như 地) thì ghi `pinyin`.
- **Thi thử HSK (`/thi-thu`):** `src/data/exams.js` gộp các đề trong `src/data/exams/` (HSK1-3 mỗi cấp hai đề `hsk1a`, `hsk1b`..., HSK4 một đề `hsk4a.js`: 40, 60, 70, 70 câu theo cấu trúc HSK 3.0, số câu và thời gian đã đối chiếu với đề mẫu chính thức tải từ chinesetest.cn; riêng lời bài nghe HSK4 phần 2 chia 10 hội thoại dài và 4 đoạn mỗi đoạn 2 câu là suy ra, chưa đối chiếu). Chữ Hán trong đề viết cách nhau theo từ để `src/lib/exam.js` tự tra phiên âm; tên riêng và từ ghép không có trong kho thì thêm vào `EXAM_WORDS`. Từ dùng không vượt cấp của đề. Bài làm dở lưu ở khoá `examDraft` (không đồng bộ), kết quả ở `examResults` (có đồng bộ). Phần viết là viết tay (`ExamWrite.jsx`): chữ theo phiên âm do máy chấm (`src/lib/examWrite.js`, nét mẫu `src/data/exams/writeStrokes.js`, thêm đề mới phải thêm nét của chữ mới), câu tự đặt thì người học so câu mẫu rồi tự chấm (1, 0.5, 0). Đoạn văn HSK4 (`ExamEssay.jsx`) gõ bằng bàn phím, tự chấm, có khóa DeepSeek thì nhờ AI chấm được.
- **Bất động sản:** 7 chủ đề có khóa bắt đầu bằng `realestate-`, nhãn hiển thị là "BĐS", nằm ở nhóm Bất động sản.

## Quy ước

- **Chuẩn nội dung là HSK 3.0 (2021), cấp 1-6 và bậc cao 7-9.** Từ nay mọi nội dung mới hoặc chỉnh sửa (từ vựng, bài học, ngữ pháp, nhãn cấp của truyện, hội thoại, thư, chủ đề) đều phải theo chuẩn mới này, không dùng lại số liệu hay cách xếp cấp của HSK 2.0 cũ (150/300/600/1200/2500/5000 từ). Khi cần xác định cấp của một từ hay điểm ngữ pháp thì tra theo HSK 3.0.
- Phiên âm ghi có dấu thanh, viết liền theo từ. Thanh nhẹ để không dấu. Biến điệu 一 và 不 ghi theo cách đọc thực tế, ví dụ `yí gè`, `bú kèqi`.
- Nghĩa tiếng Việt ngắn gọn, ghi Hán Việt khi có ích. Thuật ngữ bất động sản cần chính xác, nên nhờ người biết nghề đọc lại.
- Bảng `src/data/charPinyin.js` là phiên âm mặc định của từng chữ, dùng để đối chiếu tự động. Chữ đa âm sẽ báo lệch giả, cần tự rà.
- Bình luận trong mã viết tiếng Việt không dấu, giải thích lý do chứ không mô tả lại mã.
- Commit viết tiếng Việt có dấu, nêu rõ thay đổi và lý do.
- Thêm trò chơi hay tính năng mới thì làm theo mẫu có sẵn: `RadicalGamePage.jsx` và `MemoryMatchPage.jsx` cho trò chơi, gắn XP qua `XP_REWARDS` trong `gamification.js`, đăng ký đường dẫn trong `App.jsx`, thêm thẻ vào `HomePage.jsx`.

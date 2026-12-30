// De thi thu theo cau truc HSK 3.0, noi dung tu soan. So cau, thoi gian, dang cau tung phan da doi chieu voi de mau
// chinh thuc (chinesetest.cn). same: nhom cau thu hai cua cung mot phan.
// - Chu Han viet CACH NHAU THEO TU de tu tra phien am (src/lib/exam.js), luc hien va doc se bo dau cach.
// - say: loi doc cua bai nghe (chi hien khi xem lai); text: de in san; q: cau hoi. Hoi thoai: '男： .../女： ...'.
// - choice: dap an DAU TIEN la dung, duoc xao khi hien. pool: moi cau mot dap an a, them extra la dap an thua.
// - write: viet tay chu a theo phien am py, chu can co net mau trong exams/writeStrokes.js.
// - sentence: nhin hinh pic, viet cau co tu word; a la cac cau mau, nguoi hoc tu cham.
// - essay: viet doan van, go bang ban phim (min chu), a la cac doan cua bai mau, nguoi hoc tu cham.
// - kind 'para' (HSK5): sap xep doan, moi cau la mot vi tri, a la doan van; items ghi theo dung thu tu.
// - HSK5-6 co nhieu cau chung mot doan: dung group() va cloze() trong exams/kit.js, dich ca doan o textVi, giai thich tung cau o vi.
// - Chu doc khac kho tu hoac khong co trong kho: ghi cach doc ngay sau chu, vi du 只|zhī.
// - Tu dung khong vuot cap cua de, tru ten rieng va vai tu ghi trong EXAM_WORDS.
import { HSK1_A } from './exams/hsk1a'
import { HSK1_B } from './exams/hsk1b'
import { HSK2_A } from './exams/hsk2a'
import { HSK2_B } from './exams/hsk2b'
import { HSK3_A } from './exams/hsk3a'
import { HSK3_B } from './exams/hsk3b'
import { HSK4_A } from './exams/hsk4a'
import { HSK4_B } from './exams/hsk4b'
import { HSK5_A } from './exams/hsk5a'
import { HSK6_A } from './exams/hsk6a'

export const EXAMS = [HSK1_A, HSK1_B, HSK2_A, HSK2_B, HSK3_A, HSK3_B, HSK4_A, HSK4_B, HSK5_A, HSK6_A]
export const getExam = (key) => EXAMS.find((e) => e.key === key)

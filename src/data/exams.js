// De thi thu theo cau truc HSK 3.0 (dung tu 12/2026), noi dung tu soan.
// - Chu Han viet CACH NHAU THEO TU de tu tra phien am (src/lib/exam.js), luc hien va doc se bo dau cach.
// - say: loi doc cua bai nghe (chi hien khi xem lai); text: de in san; q: cau hoi. Hoi thoai: '男： .../女： ...'.
// - choice: dap an DAU TIEN la dung, duoc xao khi hien. pool: moi cau mot dap an a, them extra la dap an thua.
// - Tu dung khong vuot cap cua de, tru ten rieng va vai tu ghi trong EXAM_WORDS.
import { HSK1_A } from './exams/hsk1a'
import { HSK2_A } from './exams/hsk2a'
import { HSK3_A } from './exams/hsk3a'

export const EXAMS = [HSK1_A, HSK2_A, HSK3_A]
export const getExam = (key) => EXAMS.find((e) => e.key === key)

// Do dung chung de soan de HSK5-6, noi mot doan van hay mot bai nghe co nhieu cau hoi.
// textVi: ban dich ca doan, de rieng khoi vi (giai thich cua tung cau) nen luc xem lai khong phai lap doan van.
const MARKS = '①②③④⑤'

// Mot doan (say hoac text) va cac cau hoi ve doan do
export const group = (base, questions) => questions.map((q) => ({ ...base, ...q }))

// Doan van khuyet: cho trong ghi {dap an dung} ngay trong bai. Moi cho trong thanh mot cau hoi,
// cac cho con lai hien so thu tu. a chi dung cho dang pool, dang choice thi lay dap an dung lam o[0].
export function cloze(source, textVi, items) {
  const parts = source.split(/\{([^}]*)\}/)
  const answers = parts.filter((_, i) => i % 2)
  const done = parts.join('')
  return items.map(({ wrong, vi }, n) => ({
    text: parts.map((p, i) => (i % 2 ? ((i - 1) / 2 === n ? '___' : MARKS[(i - 1) / 2]) : p)).join(''),
    done, textVi, vi, mark: MARKS[n],
    ...(wrong ? { o: [answers[n], ...wrong] } : { a: answers[n] })
  }))
}

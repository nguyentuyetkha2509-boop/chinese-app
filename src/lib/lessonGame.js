// Bai hoc kieu choi: gap 2-3 tu roi tra loi ngay, thay cho viec cuon het danh sach
// roi moi kiem tra. Nhac lai som va hoi lai cau sai giup nho hon chi doc.
//
// File nay chi co ham thuan (khong React) de kiem tra duoc bang script.
import { buildQuiz, shuffle } from './quiz'

// Bai co tu 1 den 15 tu. Chia thanh chang toi da 5 tu de moi lan ngoi vao deu ngan va
// co diem dung; hoc xong chang nao thi tu chang do vao lich on ngay.
export const MAX_STAGE_WORDS = 5
const GROUP_SIZE = 3
const RETRY_GAP = 2

// Lan dau gap thi hoi de nhan ra tu, cuoi chang moi hoi nguoc (nghia -> chu) va nghe.
const EASY_TYPES = ['meaning', 'truefalse', 'listen']
const HARD_TYPES = ['hanzi', 'listen']

function splitEvenly(items, maxSize) {
  const parts = Math.ceil(items.length / maxSize)
  const result = []
  let start = 0
  for (let i = 0; i < parts; i++) {
    const size = Math.ceil((items.length - start) / (parts - i))
    result.push(items.slice(start, start + size))
    start += size
  }
  return result
}

export function splitStages(words) {
  return splitEvenly(words, MAX_STAGE_WORDS)
}

function quizStep(word, pool, types, extra) {
  return { kind: 'quiz', question: buildQuiz([word], pool, types)[0], ...extra }
}

// Hai tu cung nghia dung canh nhau thi ghep dung van bi tinh sai, nen chi giu mot.
function matchWords(words) {
  const seen = new Set()
  return words.filter((w) => !seen.has(w.meaning) && seen.add(w.meaning))
}

export function buildStageSteps(words, pool) {
  const steps = []
  for (const group of splitEvenly(words, GROUP_SIZE)) {
    for (const word of group) steps.push({ kind: 'intro', word })
    for (const word of shuffle(group)) steps.push(quizStep(word, pool, EASY_TYPES, { first: true }))
  }
  const pairs = matchWords(words)
  if (pairs.length >= 3) steps.push({ kind: 'match', words: pairs })
  for (const word of shuffle(words)) steps.push(quizStep(word, pool, HARD_TYPES, { first: true }))
  return steps.map((s, i) => ({ ...s, id: `s${i}` }))
}

// Cau sai quay lai sau vai luot, khong hoi lai ngay vi luc do chi la nhin lai dap an.
// first: false de cau hoi lai khong lam thay doi so sao va khong duoc cong XP.
export function insertRetry(steps, index, pool) {
  const step = steps[index]
  const retry = { ...quizStep(step.question.word, pool, EASY_TYPES, { first: false }), id: `${step.id}r` }
  const at = Math.min(index + 1 + RETRY_GAP, steps.length)
  return [...steps.slice(0, at), retry, ...steps.slice(at)]
}

export function starsForAccuracy(correct, total) {
  if (!total) return 3
  const ratio = correct / total
  if (ratio >= 0.9) return 3
  return ratio >= 0.7 ? 2 : 1
}

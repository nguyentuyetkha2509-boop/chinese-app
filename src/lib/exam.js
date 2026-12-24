// Logic cua de thi thu: tra phien am, dung de, cham diem. Du lieu o src/data/exams.js.
import { ALL_WORDS } from '../data/levels'
import { writtenRight } from './examWrite'

// Ten rieng, tu ghep don gian va so khong co muc rieng trong kho tu, hoac chu da am can doc dung cho nay.
const EXAM_WORDS = {
  王: 'Wáng', 李: 'Lǐ', 小月: 'Xiǎoyuè', 小明: 'Xiǎomíng', 小李: 'Xiǎo Lǐ', 小王: 'Xiǎo Wáng', 小张: 'Xiǎo Zhāng', 上海: 'Shànghǎi',
  那个: 'nàge', 这个: 'zhège', 每天: 'měi tiān', 很多: 'hěn duō', 点儿: 'diǎnr', 去过: 'qùguo', 你好: 'nǐ hǎo', 牛肉: 'niúròu',
  火车站: 'huǒchēzhàn', 上去: 'shàngqu', 学会: 'xuéhuì', 另: 'lìng', 熊猫: 'xióngmāo', 一下: 'yíxià', 第一: 'dì-yī', 第三: 'dì-sān',
  重: 'zhòng', 一百: 'yìbǎi', 星期五: 'xīngqīwǔ', 星期六: 'xīngqīliù'
}
const DIGITS = { 一: 'yī', 二: 'èr', 三: 'sān', 四: 'sì', 五: 'wǔ', 六: 'liù', 七: 'qī', 八: 'bā', 九: 'jiǔ', 十: 'shí', 百: 'bǎi', 千: 'qiān' }

const byHanzi = new Map()
for (const w of ALL_WORDS) if (!byHanzi.has(w.hanzi)) byHanzi.set(w.hanzi, w.pinyin)

const isNumber = (t) => t.length > 1 && [...t].every((c) => DIGITS[c])
const lookup = (t) => EXAM_WORDS[t] ?? (isNumber(t) ? [...t].map((c) => DIGITS[c]).join('') : byHanzi.get(t) ?? DIGITS[t] ?? null)
const FOURTH = /^[^āáǎēéěīíǐōóǒūúǔǖǘǚ]*[àèìòùǜ]/

// Bien dieu cua 一 va 不 theo am dau cua tu dung sau
function sandhi(token, prev, next) {
  const after = next ? lookup(next) : null
  if (token === '不') return after && FOURTH.test(after) ? 'bú' : 'bù'
  if (prev && prev === next) return 'yi'
  if (!after || prev === '月' || next === '月') return 'yī'
  return FOURTH.test(after) ? 'yí' : 'yì'
}

// Chu da am doc theo cho dung: 一只狗 la zhī, 跑得快 la de nhung 得了第三名 la dé
function reading(token, prev, next) {
  if (token === '一' || token === '不') return sandhi(token, prev, next)
  if (token === '只' && prev === '一') return 'zhī'
  if (token === '得') return next === '了' ? 'dé' : 'de'
  return lookup(token)
}

const HAN = /[一-鿿]/

// Chuoi viet cach nhau theo tu -> [{ t, p }], p la phien am (null voi dau cau, cho trong)
export function tokens(text) {
  const list = text.split(/\s+/).filter(Boolean)
  return list.map((t, i) => ({
    t,
    p: HAN.test(t) ? reading(t, list[i - 1], list[i + 1]) : null
  }))
}

export const plain = (text) => text.replace(/\s+/g, '')

// 'A/B' hoi thoai -> [{ who, text }]
export const speakers = (text) =>
  text.split('/').map((part) => {
    const m = part.match(/^([男女])：\s*(.*)$/)
    return m ? { who: m[1], text: m[2] } : { who: null, text: part }
  })

// Cac cau de doc: giong nam tram, giong nu cao de phan biet hai nguoi du may chi co mot giong
const PITCH = { 男: 0.7, 女: 1.2 }
export function audioLines(item) {
  const lines = speakers(item.say).map((s) => ({ hanzi: plain(s.text), pitch: PITCH[s.who] ?? 1 }))
  if (item.q) lines.push({ hanzi: plain(item.q), pitch: 1 })
  return lines
}

// Xao co hat giong, de mo lai bai do van thay dung thu tu dap an cu
function seeded(seed) {
  let s = seed % 2147483647 || 1
  return () => (s = (s * 48271) % 2147483647) / 2147483647
}
function shuffleWith(list, rnd) {
  const a = [...list]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// Trai phang de thanh cac cau. options: [{ id, value }], id dung la `right`.
export function buildPaper(exam, seed) {
  const rnd = seeded(seed)
  let no = 0
  return exam.sections.map((section) => ({
    ...section,
    // same: nhom cau thu hai cua cung mot phan, giu so phan nhu de that
    partNos: section.parts.map((_, i) => section.parts.slice(0, i + 1).filter((p) => !p.same).length),
    questions: section.parts.flatMap((part, partIndex) => {
      const pool = part.type === 'pool' ? shuffleWith([...part.items.map((it) => it.a), ...(part.extra ? [part.extra] : [])].map((value, id) => ({ id, value })), rnd) : null
      return part.items.map((item, i) => {
        no += 1
        const options = pool ?? (part.type === 'choice' ? shuffleWith(item.o.map((value, id) => ({ id, value })), rnd) : [])
        return { ...item, no, part, partIndex, options, right: pool ? i : 0 }
      })
    })
  }))
}

export const isHand = (question) => question.part.type === 'write' || question.part.type === 'sentence'
// Bai viet tay: { chars: [cac net cua tung chu], checked, self }. Ban nhap cu co the con kieu khac nen loc.
export const inkOf = (answer) => (Array.isArray(answer?.chars) ? answer.chars : [])

export const isAnswered = (question, answer) => (isHand(question) ? inkOf(answer).some((c) => c.length > 0) : typeof answer === 'number')

// Cau tu dat thi may khong cham duoc nen nguoi hoc tu so voi cau mau; chu viet tay may cham, cham oan thi sua duoc.
export const needsSelf = (question, answer) => question.part.type === 'sentence' && isAnswered(question, answer) && answer.self === undefined

// Diem cua mot cau: 0, 0.5 hoac 1
export function pointsOf(question, answer) {
  if (!isAnswered(question, answer)) return 0
  if (!isHand(question)) return answer === question.right ? 1 : 0
  if (answer.self !== undefined) return answer.self
  return question.part.type === 'write' && writtenRight(answer.chars[0], question.a) ? 1 : 0
}
export const isRight = (question, answer) => pointsOf(question, answer) === 1

export const PASS_RATE = 0.6

// Moi phan toi da 100 diem nhu de that, dat khi tong tu 60%
export function gradePaper(paper, answers) {
  const sections = paper.map((s) => {
    const correct = s.questions.reduce((n, q) => n + pointsOf(q, answers[q.no]), 0)
    return { key: s.key, name: s.name, hanzi: s.hanzi, correct, total: s.questions.length, score: Math.round((correct / s.questions.length) * 100) }
  })
  const score = sections.reduce((n, s) => n + s.score, 0)
  const max = sections.length * 100
  return { sections, score, max, passed: score >= max * PASS_RATE }
}

export const countQuestions = (exam) => exam.sections.reduce((n, s) => n + s.parts.reduce((k, p) => k + p.items.length, 0), 0)
export const totalMinutes = (exam) => exam.sections.reduce((n, s) => n + s.minutes, 0)

// Kich ban doc cho phan Hoc ranh tay: nguoi hoc dang rua chen, khong nhin man hinh.
// Moi muc: { id, title, view, steps }. Buoc:
//   { vi } hoac { zh, rate }: doc len; { wait }: im lang (ms); show: tu buoc nay hien tieng Trung;
//   view: doi noi dung hien tren man hinh.
import { STORIES } from '../data/stories'
import { DIALOGUE_GROUPS } from '../data/dialogues'
import { EPISODES, LADDERS } from '../data/listening'
import { parseLevelRank } from './contentLevel'
import { shuffle } from './quiz'

const SET = 5
const MIN_LEARNED = 10
const GRAMMAR = /^(trợ|lượng|phó|giới|hư|liên|thán) từ|^(tiền|hậu) tố/i
const HAN = /\p{Script=Han}/u

// Nghia viet de nhin, doc len nguyen van thi vap: bo ngoac, chu Han, chi giu 2 nghia dau.
export function sayMeaning(meaning) {
  const outside = meaning.replace(/\([^)]*\)|（[^）]*）|\[[^\]]*\]/g, ' ')
  // Tu chi co chu thich trong ngoac thi doc chinh chu thich do
  const inside = meaning.replace(/\s*[(（[]/g, ', ').replace(/[)）\]]/g, ' ')
  // Nghia qua ngan ("khong", "tro tu") thi nghe khong biet la tu nao, phai doc ca chu thich
  const vague = outside.trim().length <= 8 || GRAMMAR.test(outside.trim())
  const text = vague && !/[;/]/.test(outside) ? inside : outside
  return text
    .split(/[;；/]|, /)
    .map((part) => [...part].filter((c) => !HAN.test(c)).join('').replace(/…|\.\.\.|\+|~|"|“|”/g, ' ').replace(/\s+/g, ' ').trim())
    .filter((part) => /\p{L}/u.test(part))
    .slice(0, 2)
    .join(', ')
}

// Tu can on nhat len truoc: hay quen, roi den han, roi con moi. Tu da nho lau xep cuoi.
export function pickWords(allWords, srsState, now = Date.now()) {
  const learned = allWords.filter((w) => srsState[w.id])
  if (learned.length < MIN_LEARNED) return allWords.slice(0, 30)
  const weight = ({ id }) => {
    const { lapses = 0, due, interval = 0 } = srsState[id]
    return Math.min(lapses, 4) * 2 + (due <= now ? 3 : 0) - Math.min(interval, 60) / 15
  }
  return shuffle(learned).sort((a, b) => weight(b) - weight(a))
}

function wordItem(word, { quick, gap, vietnamese }) {
  const say = Math.round(gap * 1000 + word.hanzi.length * 300)
  const { example } = word
  const ask = vietnamese
    ? [{ vi: sayMeaning(word.meaning) }, { wait: say }, { zh: word.hanzi, rate: 0.7, show: true }]
    : // May khong co giong Viet thi dao lai: nghe tieng Trung roi tu nho nghia
      [{ zh: word.hanzi, rate: 0.7, show: true }, { wait: say }]
  return {
    id: `${word.id}${quick ? 'q' : ''}`,
    word,
    title: quick ? 'Nhắc lại' : 'Ôn từ',
    view: { hanzi: word.hanzi, pinyin: word.pinyin, meaning: word.meaning },
    steps: [
      ...ask,
      // Khoang trong de nhai theo
      { wait: 1200 },
      { zh: word.hanzi, rate: 0.85 },
      ...(!quick && example
        ? [{ wait: 1200 }, { zh: example.hanzi, rate: 0.7, view: example }, ...(vietnamese ? [{ wait: 400 }, { vi: example.meaning }] : []), { wait: 600 }, { zh: example.hanzi, rate: 0.85 }]
        : []),
      { wait: 1500 }
    ]
  }
}

// Hoc 5 tu day du roi hoi nhanh lai dung 5 tu do theo thu tu khac: vua nghe xong phai tu nho lai thi moi vao.
// Het danh sach thi quay vong, nen luon du de chay toi het gio.
export function* wordQueue(words, options) {
  for (;;) {
    for (let i = 0; i < words.length; i += SET) {
      const set = words.slice(i, i + SET)
      for (const w of set) yield wordItem(w, options)
      for (const w of shuffle(set)) yield wordItem(w, { ...options, quick: true })
    }
  }
}

// Truyen va hoi thoai doi thuong cua mot cap, chia thanh tung phan. Khong lay nhom moi gioi.
export function storyParts(rank) {
  const stories = STORIES.filter((s) => parseLevelRank(s.level) === rank).flatMap((s) =>
    s.chapters.map((c, i) => ({ key: `${s.key}#${i}`, icon: s.icon, name: s.title, part: c.title, lines: c.lines }))
  )
  const talks = DIALOGUE_GROUPS.filter((g) => g.key !== 'realestate')
    .flatMap((g) => g.items)
    .filter((d) => parseLevelRank(d.level) === rank)
    .map((d) => ({ key: d.key, icon: d.icon, name: d.title, part: 'Hội thoại', lines: d.lines }))
  return [...stories, ...talks]
}

// Moi phan: tung cau doc cham, nghia, doc lai; xong nghe lien mach ca phan khong kem nghia.
export function* storyQueue(parts, startKey, { vietnamese }) {
  let at = Math.max(0, parts.findIndex((p) => p.key === startKey))
  for (;;) {
    const part = parts[at]
    const pitch = (line) => (line.speaker === 'B' ? 0.85 : line.speaker ? 1.15 : 1)
    const title = `${part.icon} ${part.name} · ${part.part}`
    yield {
      id: part.key,
      part,
      title,
      view: { hanzi: part.icon, meaning: `${part.name} · ${part.part}`, big: true },
      steps: [
        ...(vietnamese ? [{ vi: `${part.name}. ${part.part}`, show: true }] : [{ zh: '我们开始吧。', show: true }]),
        { wait: 700 },
        ...part.lines.flatMap((line) => [
          { zh: line.hanzi, rate: 0.65, pitch: pitch(line), view: line },
          { wait: 500 },
          ...(vietnamese ? [{ vi: line.meaning }, { wait: 400 }] : []),
          { zh: line.hanzi, rate: 0.85, pitch: pitch(line) },
          { wait: 1500 }
        ]),
        ...(vietnamese ? [{ vi: 'Nghe lại cả đoạn nhé.' }] : []),
        { wait: 500 },
        ...part.lines.flatMap((line) => [{ zh: line.hanzi, rate: 0.85, pitch: pitch(line), view: line }, { wait: 350 }]),
        { wait: 2000 }
      ]
    }
    at = (at + 1) % parts.length
  }
}

export const ladderParts = (level) => LADDERS.filter((x) => x.level === level)
export const radioParts = (level) => EPISODES.filter((x) => x.level === level)

// Di het danh sach tu bai dang nghe do, het thi quay vong
function* rounds(parts, startKey, build) {
  let at = Math.max(0, parts.findIndex((p) => p.key === startKey))
  for (;;) {
    yield { id: parts[at].key, part: parts[at], title: `${parts[at].icon} ${parts[at].title}`, ...build(parts[at]) }
    at = (at + 1) % parts.length
  }
}

// hide: con giau tieng Trung de nguoi hoc tu noi
const askLine = (line, gap, vietnamese) => [
  ...(vietnamese
    ? [{ vi: line.meaning, view: line, hide: true }, { wait: gap * 1000 + line.hanzi.length * 250 }]
    : []),
  { zh: line.hanzi, rate: 0.65, view: line, show: true },
  { wait: 1000 + line.hanzi.length * 200 },
  { zh: line.hanzi, rate: 0.85 },
  { wait: 1200 + line.hanzi.length * 200 }
]

// Ghep cau: lan dau di tung bac, xong hoi lai cau dai nhat
export const ladderQueue = (parts, startKey, { gap, vietnamese }) =>
  rounds(parts, startKey, ({ lines }) => ({
    view: lines[0],
    steps: [...lines, lines[lines.length - 1]].flatMap((line) => askLine(line, gap, vietnamese))
  }))

// Dai gau truc: nghe ca chuyen de doan y, nghe tung cau kem nghia, nghe lai, roi tra loi mieng mot cau hoi
export const radioQueue = (parts, startKey, { gap, vietnamese }) =>
  rounds(parts, startKey, ({ icon, title, lines, ask, answer }) => {
    const pitch = (line) => (line.speaker === 'B' ? 0.8 : 1.2)
    const through = (rate) => lines.flatMap((line) => [{ zh: line.hanzi, rate, pitch: pitch(line), view: line, show: true }, { wait: 450 }])
    const tell = (vi) => (vietnamese ? [{ vi }, { wait: 500 }] : [{ wait: 900 }])
    return {
      view: { hanzi: icon, meaning: title, big: true },
      steps: [
        ...(vietnamese ? [{ vi: `${title}${/[?!]$/.test(title) ? '' : '.'} Nghe thử một lượt nhé.`, show: true }] : [{ zh: '我们开始吧。', show: true }]),
        { wait: 600 },
        ...through(0.75),
        ...tell('Giờ nghe từng câu.'),
        ...lines.flatMap((line) => [
          { zh: line.hanzi, rate: 0.65, pitch: pitch(line), view: line },
          { wait: 400 },
          ...(vietnamese ? [{ vi: line.meaning }, { wait: 400 }] : []),
          { zh: line.hanzi, rate: 0.85, pitch: pitch(line) },
          { wait: 1000 + line.hanzi.length * 200 }
        ]),
        ...tell('Nghe lại cả chuyện.'),
        ...through(0.85),
        ...tell('Câu hỏi. Bạn trả lời bằng tiếng Trung nhé.'),
        { zh: ask.hanzi, rate: 0.7, view: ask },
        { wait: 800 },
        { zh: ask.hanzi, rate: 0.7 },
        { wait: gap * 1000 + 2500 },
        { zh: answer.hanzi, rate: 0.7, view: answer },
        ...(vietnamese ? [{ wait: 300 }, { vi: answer.meaning }] : []),
        { wait: 600 },
        { zh: answer.hanzi, rate: 0.85 },
        { wait: 2000 }
      ]
    }
  })

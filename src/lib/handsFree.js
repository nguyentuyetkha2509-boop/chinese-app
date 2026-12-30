// Kich ban doc cho phan Hoc ranh tay: nguoi hoc dang rua chen, khong nhin man hinh.
// Moi muc: { id, title, view, steps }. Buoc:
//   { vi } hoac { zh, rate }: doc len (voice: giong da thu san); { wait }: im lang (ms); show: tu buoc nay hien tieng Trung;
//   view: doi noi dung hien tren man hinh.
import { STORIES } from '../data/stories'
import { DIALOGUE_GROUPS } from '../data/dialogues'
import { EPISODES, LADDERS } from '../data/listening'
import { shotLine, TALES } from '../data/tales'
import { dialogueVoice, NARRATOR, radioVoice } from '../data/voiceCast'
import { parseLevelRank } from './contentLevel'

// Truyen va hoi thoai doi thuong cua mot cap, chia thanh tung phan. Khong lay nhom moi gioi.
export function storyParts(rank) {
  const stories = STORIES.filter((s) => parseLevelRank(s.level) === rank).flatMap((s) =>
    s.chapters.map((c, i) => ({ key: `${s.key}#${i}`, icon: s.icon, name: s.title, part: c.title, lines: c.lines.map((l) => ({ ...l, voice: NARRATOR })) }))
  )
  const talks = DIALOGUE_GROUPS.filter((g) => g.key !== 'realestate')
    .flatMap((g) => g.items)
    .filter((d) => parseLevelRank(d.level) === rank)
    .map((d) => ({ key: d.key, icon: d.icon, name: d.title, part: 'Hội thoại', lines: d.lines.map((l) => ({ ...l, voice: dialogueVoice(d, l.speaker) })) }))
  return [...stories, ...talks]
}

// Moi tap phim la mot phan, bat dau tu phim da chon roi sang phim ke tiep
export function taleParts(rank) {
  const from = rank - 1
  return [...TALES.slice(from), ...TALES.slice(0, from)].flatMap((tale) =>
    tale.episodes.map((e, i) => ({
      key: `${tale.key}#${i}`,
      icon: '🎬',
      name: tale.title[2],
      part: `Tập ${i + 1}: ${e.title[2]}`,
      lines: e.shots.map((shot) => {
        // Tho tieng Viet: doc mot lan o luot dau
        if (shot.verse) return { meaning: shot.verse.join(' ') }
        const [voice, hanzi, pinyin] = shotLine(tale, shot)
        return { voice, hanzi, pinyin, meaning: shot.poem ? shot.poem.meaning : shot.line[2] }
      })
    }))
  )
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
        ...part.lines.flatMap((line) => !line.hanzi ? (vietnamese ? [{ vi: line.meaning, view: { hanzi: part.icon, meaning: line.meaning, big: true } }, { wait: 800 }] : []) : [
          { zh: line.hanzi, voice: line.voice, rate: 0.65, pitch: pitch(line), view: line },
          { wait: 500 },
          ...(vietnamese ? [{ vi: line.meaning }, { wait: 400 }] : []),
          { zh: line.hanzi, voice: line.voice, rate: 0.85, pitch: pitch(line) },
          { wait: 1500 }
        ]),
        ...(vietnamese ? [{ vi: 'Nghe lại cả đoạn nhé.' }] : []),
        { wait: 500 },
        ...part.lines.filter((l) => l.hanzi).flatMap((line) => [{ zh: line.hanzi, voice: line.voice, rate: 0.85, pitch: pitch(line), view: line }, { wait: 350 }]),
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
  { zh: line.hanzi, voice: NARRATOR, rate: 0.65, view: line, show: true },
  { wait: 1000 + line.hanzi.length * 200 },
  { zh: line.hanzi, voice: NARRATOR, rate: 0.85 },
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
  rounds(parts, startKey, ({ key, icon, title, lines, ask, answer }) => {
    // pitch chi dung khi khong co ban thu
    const by = (line) => ({ voice: radioVoice(key, line.speaker), pitch: line.speaker === 'B' ? 0.8 : 1.2 })
    const through = (rate) => lines.flatMap((line) => [{ zh: line.hanzi, rate, ...by(line), view: line, show: true }, { wait: 450 }])
    const tell = (vi) => (vietnamese ? [{ vi }, { wait: 500 }] : [{ wait: 900 }])
    return {
      view: { hanzi: icon, meaning: title, big: true },
      steps: [
        ...(vietnamese ? [{ vi: `${title}${/[?!]$/.test(title) ? '' : '.'} Nghe thử một lượt nhé.`, show: true }] : [{ zh: '我们开始吧。', show: true }]),
        { wait: 600 },
        ...through(0.75),
        ...tell('Giờ nghe từng câu.'),
        ...lines.flatMap((line) => [
          { zh: line.hanzi, rate: 0.65, ...by(line), view: line },
          { wait: 400 },
          ...(vietnamese ? [{ vi: line.meaning }, { wait: 400 }] : []),
          { zh: line.hanzi, rate: 0.85, ...by(line) },
          { wait: 1000 + line.hanzi.length * 200 }
        ]),
        ...tell('Nghe lại cả chuyện.'),
        ...through(0.85),
        ...tell('Câu hỏi. Bạn trả lời bằng tiếng Trung nhé.'),
        { zh: ask.hanzi, voice: NARRATOR, rate: 0.7, view: ask },
        { wait: 800 },
        { zh: ask.hanzi, voice: NARRATOR, rate: 0.7 },
        { wait: gap * 1000 + 2500 },
        { zh: answer.hanzi, voice: NARRATOR, rate: 0.7, view: answer },
        ...(vietnamese ? [{ wait: 300 }, { vi: answer.meaning }] : []),
        { wait: 600 },
        { zh: answer.hanzi, voice: NARRATOR, rate: 0.85 },
        { wait: 2000 }
      ]
    }
  })

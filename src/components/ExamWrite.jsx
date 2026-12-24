import { useState } from 'react'
import { modelStrokes } from '../lib/examWrite'
import { inkOf } from '../lib/exam'
import { playFlip } from '../lib/sfx'
import MagicPad, { Ink } from './magic/MagicPad'

const MAX_CHARS = 20
// Lam tron cho ban nhap nhe, van du min de nhan dang
const round = (strokes) => strokes.map((s) => s.map(([x, y]) => [Math.round(x), Math.round(y)]))

function Tile({ ink, on, label, onClick, big = false }) {
  const Tag = onClick ? 'button' : 'span'
  return (
    <Tag onClick={onClick} aria-label={label} className={`block shrink-0 rounded-lg border-2 bg-white text-gray-900 ${big ? 'h-20 w-20' : 'h-11 w-11'} ${on ? 'border-brand-600' : 'border-gray-300'}`}>
      <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true"><Ink strokes={ink} width={7} /></svg>
    </Tag>
  )
}

// Khung viet tay: mot chu (theo phien am) hoac ca cau, moi o mot chu nhu giay thi.
export default function ExamWrite({ question, answer, onAnswer }) {
  const sentence = question.part.type === 'sentence'
  const chars = answer?.chars ?? [[]]
  const [at, setAt] = useState(chars.length - 1)
  const here = Math.min(at, chars.length - 1)
  const ink = chars[here]
  const put = (strokes) => onAnswer({ chars: chars.map((c, i) => (i === here ? round(strokes) : c)) })

  function next() {
    playFlip()
    if (here < chars.length - 1) return setAt(here + 1)
    onAnswer({ chars: [...chars, []] })
    setAt(chars.length)
  }
  function clear() {
    playFlip()
    // O dang trong thi bo han o do, de xoa duoc chu viet thua
    if (!ink.length && chars.length > 1) {
      onAnswer({ chars: chars.filter((_, i) => i !== here) })
      setAt(Math.max(0, here - 1))
    } else put([])
  }

  const small = 'min-h-[48px] flex-1 rounded-xl bg-white text-base text-gray-800 shadow-sm disabled:opacity-40'
  return (
    <div className="mt-3">
      {sentence && (
        <div className="mb-2 flex gap-1.5 overflow-x-auto pb-1" role="group" aria-label="Các chữ đã viết">
          {chars.map((c, i) => <Tile key={i} ink={c} on={i === here} label={`Chữ thứ ${i + 1}`} onClick={() => setAt(i)} />)}
        </div>
      )}
      <div className="relative mx-auto aspect-square w-[min(66vw,250px)] [@media(max-height:620px)]:w-[200px]">
        <MagicPad key={here} strokes={ink} onChange={put} />
        {!ink.length && <p className="pointer-events-none absolute inset-x-0 bottom-3 text-center text-sm text-gray-600">✍️ Viết {sentence ? `chữ thứ ${here + 1}` : 'chữ'} vào đây</p>}
      </div>
      <div className="mt-2 flex gap-2">
        <button onClick={() => { playFlip(); put(ink.slice(0, -1)) }} disabled={!ink.length} className={small}>↶ Bỏ nét</button>
        <button onClick={clear} disabled={!ink.length && chars.length < 2} className={small}>{!ink.length && chars.length > 1 ? 'Bỏ ô này' : 'Xóa chữ'}</button>
        {sentence && <button onClick={next} disabled={!ink.length || (here === chars.length - 1 && chars.length >= MAX_CHARS)} className="min-h-[48px] flex-[1.3] rounded-xl bg-sky-600 text-base text-white shadow-sm disabled:opacity-40">Chữ tiếp →</button>}
      </div>
      {sentence && <p className="mt-2 text-sm text-gray-600">Mỗi ô một chữ, không cần viết dấu câu. Chạm vào ô để viết lại chữ đó.</p>}
    </div>
  )
}

// Xem lai bai viet: chu cua ban canh chu mau
export function WrittenReview({ question, answer }) {
  const chars = inkOf(answer).filter((c) => c.length)
  if (question.part.type === 'sentence') {
    return (
      <div className="mt-3">
        <p className="text-sm text-gray-700">Câu của bạn</p>
        <div className="mt-1 flex flex-wrap gap-1.5">{chars.length ? chars.map((c, i) => <Tile key={i} ink={c} />) : <span className="text-base text-gray-700">Chưa viết</span>}</div>
      </div>
    )
  }
  return (
    <div className="mt-3 flex gap-4">
      <div><p className="mb-1 text-sm text-gray-700">Bạn viết</p><Tile ink={chars[0] ?? []} big /></div>
      <div><p className="mb-1 text-sm text-gray-700">Chữ mẫu</p><Tile ink={modelStrokes(question.a)} big /></div>
    </div>
  )
}

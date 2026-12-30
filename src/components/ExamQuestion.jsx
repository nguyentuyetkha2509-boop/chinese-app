import { isHand, LETTERS, plain, speakers } from '../lib/exam'
import ExamEssay from './ExamEssay'
import ExamWrite, { WrittenReview } from './ExamWrite'
import Zh from './Zh'

export function Lines({ text, pinyin, blank, blankPinyin, className = 'text-xl' }) {
  return speakers(text).map((s, i) => (
    <p key={i} className={`${className} text-gray-900`}>
      {s.who && <span className="mr-1 text-base text-candy-700">{s.who}:</span>}
      <Zh text={s.text} pinyin={pinyin} blank={blank} blankPinyin={blankPinyin} />
    </p>
  ))
}

// Mau cua mot lua chon: dang lam thi chi to o da chon, da cham thi hien dung sai
function tone({ picked, right, shown }) {
  if (shown && right) return 'border-teal-600 bg-teal-100'
  if (shown && picked) return 'border-red-500 bg-red-50'
  if (picked) return 'border-brand-600 bg-brand-100'
  return 'border-gray-200 bg-white'
}

// Thu tu cac doan dang xep, o cua cau nay duoc to dam
function OrderRow({ row, stick }) {
  return (
    <div className={`flex items-center justify-center gap-1 rounded-2xl bg-white py-2 shadow-sm ${stick ? 'sticky top-0 z-[1]' : ''}`}>
      {row.map((r, i) => (
        <span key={r.no} className="flex items-center gap-1">
          {i > 0 && <span className="text-sm text-gray-500" aria-hidden="true">→</span>}
          <span aria-label={`Đoạn ${i + 1}${r.letter ? `: ${r.letter}` : ''}`} className={`flex h-9 w-8 items-center justify-center rounded-lg border-2 text-lg ${r.here ? 'border-brand-600 bg-brand-100 text-brand-800' : 'border-gray-300 text-gray-800'}`}>{r.letter || (r.here ? '?' : '')}</span>
        </span>
      ))}
    </div>
  )
}

// Mot cau hoi. shown: da cham (hien dap an). used: cac dap an da chon o cau khac trong cung nhom.
// row: thu tu dang xep cua bai sap xep doan. brief: doan van da hien o cau ngay truoc nen khong lap lai.
export default function ExamQuestion({ question, answer, shown = false, pinyin, used = [], row, brief = false, onAnswer }) {
  const { part, right } = question
  const kind = part.kind
  // Xem lai bai sap xep doan thi chi hien doan da chon va doan dung, neu khong moi cau lai lap ca bai
  const options = kind === 'para' && shown ? question.options.filter((o) => o.id === right || o.id === answer) : question.options
  const wide = kind === 'text' || kind === 'para'
  const chosen = options.find((o) => o.id === answer)
  const blank = question.text?.includes('___') && chosen ? plain(chosen.value) : null
  const grid = kind === 'pic' ? 'grid grid-cols-3 gap-2.5' : kind === 'char' ? 'grid grid-cols-3 gap-2.5' : 'space-y-2'
  return (
    <div>
      {question.pic && (
        <div className="flex items-center justify-center gap-4 rounded-2xl bg-sky-100 py-4">
          <span className="text-6xl">{question.pic}</span>
          <span className="rounded-xl bg-white px-3 py-1 text-2xl text-brand-800"><Zh text={question.word} /></span>
        </div>
      )}
      {question.glyph && (
        <div className="rounded-2xl bg-white py-5 text-center shadow-sm">
          <p className="text-lg text-brand-600">{question.py}</p>
          <p className="text-4xl text-gray-900" lang="zh-CN">{question.glyph.replace('□', chosen?.value ?? '□')} → {shown ? question.full : '?'}</p>
        </div>
      )}
      {row && <OrderRow row={row} stick={!shown} />}
      {question.pics && (
        <div className="mb-3 grid grid-cols-2 gap-2" role="img" aria-label="Bốn bức tranh theo thứ tự">
          {question.pics.map((p, i) => (
            <div key={p} className="relative flex h-24 items-center justify-center whitespace-nowrap rounded-2xl bg-sky-100 pt-3 text-3xl"><span className="absolute left-2 top-1 text-sm text-gray-700">{i + 1}</span>{p}</div>
          ))}
        </div>
      )}
      {brief && question.mark && <p className="text-lg text-brand-800">{question.mark}</p>}
      {question.text && !brief && (
        <div className="rounded-2xl bg-white p-4 shadow-sm">
          <Lines text={question.text} pinyin={pinyin} blank={blank} blankPinyin={question.py} />
        </div>
      )}
      {question.q && question.text && <p className="mt-3 text-lg text-gray-900">★ <Zh text={question.q} pinyin={pinyin} /></p>}

      {part.type === 'essay' ? (
        <ExamEssay question={question} answer={answer} shown={shown} onAnswer={onAnswer} />
      ) : isHand(question) ? (
        shown ? <WrittenReview question={question} answer={answer} /> : <ExamWrite question={question} answer={answer} onAnswer={onAnswer} />
      ) : (
        <div className={`mt-4 ${grid}`} role="group" aria-label="Các lựa chọn">
          {options.map((o) => {
            const letter = LETTERS[question.options.indexOf(o)]
            const picked = answer === o.id
            const style = tone({ picked, right: o.id === right, shown })
            const dim = !shown && !picked && used.includes(o.id) ? 'opacity-45' : ''
            return (
              <button
                key={o.id}
                disabled={shown}
                onClick={() => onAnswer(o.id)}
                aria-pressed={picked}
                aria-label={`${letter}. ${plain(o.value)}${shown && o.id === right ? ', đáp án đúng' : ''}`}
                className={`relative w-full rounded-2xl border-2 shadow-sm transition active:scale-[0.98] ${style} ${dim} ${
                  kind === 'para' ? 'flex gap-3 px-3 py-2 text-left text-lg' : kind === 'text' ? 'flex min-h-[52px] items-center gap-3 px-3 py-1.5 text-left text-xl' : 'flex h-[88px] items-center justify-center'
                }`}
              >
                <span className={wide ? 'shrink-0 text-base text-gray-600' : 'absolute left-2 top-1 text-sm text-gray-600'}>{letter}</span>
                {kind === 'pic' ? (
                  <span className={/^(.+?)\1+$/u.test(o.value) ? 'text-3xl' : 'text-5xl'}>{o.value}</span>
                ) : kind === 'char' ? (
                  <span className="text-4xl text-gray-900" lang="zh-CN">{o.value}</span>
                ) : (
                  <Zh text={o.value} pinyin={pinyin} className="text-gray-900" />
                )}
                {shown && o.id === right && <span className={wide ? 'ml-auto text-teal-700' : 'absolute right-2 top-1 text-teal-700'}>✓</span>}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

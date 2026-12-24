import { isRight, speakers } from '../lib/exam'
import Zh from './Zh'

const LETTERS = 'ABCDEF'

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

function OrderAnswer({ question, answer = [], shown, onAnswer }) {
  const rest = question.options.filter((o) => !answer.includes(o.id))
  const ok = shown && isRight(question, answer)
  const box = shown ? (ok ? 'border-teal-600 bg-teal-100' : 'border-red-500 bg-red-50') : 'border-dashed border-brand-300 bg-white'
  const tile = 'min-h-[48px] rounded-xl border-2 px-3 py-1.5 text-xl text-gray-900 shadow-sm transition active:scale-95'
  return (
    <>
      <div className={`mt-3 flex min-h-[72px] flex-wrap items-center gap-2 rounded-2xl border-2 p-2.5 ${box}`} aria-label="Câu của bạn">
        {answer.length === 0 && <span className="px-1 text-sm text-gray-600">Chạm các mảnh bên dưới theo thứ tự. Chạm lại để bỏ ra.</span>}
        {answer.map((id) => (
          <button key={id} disabled={shown} onClick={() => onAnswer(answer.filter((x) => x !== id))} className={`${tile} border-brand-500 bg-brand-50`}><Zh text={question.a[id]} /></button>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {rest.map((o) => (
          <button key={o.id} disabled={shown} onClick={() => onAnswer([...answer, o.id])} className={`${tile} border-gray-200 bg-white`}><Zh text={o.value} /></button>
        ))}
      </div>
    </>
  )
}

// Mot cau hoi. shown: da cham (hien dap an). used: cac dap an da chon o cau khac trong cung nhom.
export default function ExamQuestion({ question, answer, shown = false, pinyin, used = [], onAnswer }) {
  const { part, options, right } = question
  const kind = part.kind
  const chosen = options.find((o) => o.id === answer)
  const blank = question.text?.includes('___') && chosen ? chosen.value.replace(/\s+/g, '') : null
  const grid = kind === 'pic' ? 'grid grid-cols-3 gap-2.5' : kind === 'char' ? 'grid grid-cols-3 gap-2.5' : 'space-y-2'
  return (
    <div>
      {question.pic && (
        <div className="flex items-center justify-center gap-4 rounded-2xl bg-sky-100 py-4">
          <span className="text-6xl">{question.pic}</span>
          <span className="rounded-xl bg-white px-3 py-1 text-2xl text-brand-800"><Zh text={question.word} pinyin /></span>
        </div>
      )}
      {question.glyph && (
        <div className="rounded-2xl bg-white py-5 text-center shadow-sm">
          <p className="text-lg text-brand-600">{question.py}</p>
          <p className="text-4xl text-gray-900" lang="zh-CN">{question.glyph.replace('□', chosen?.value ?? '□')} = {shown ? question.full : '?'}</p>
        </div>
      )}
      {question.text && (
        <div className="rounded-2xl bg-white p-4 shadow-sm">
          <Lines text={question.text} pinyin={pinyin} blank={blank} blankPinyin={question.py} />
        </div>
      )}
      {question.q && question.text && <p className="mt-3 text-lg text-gray-900">★ <Zh text={question.q} pinyin={pinyin} /></p>}

      {part.type === 'order' ? (
        <OrderAnswer question={question} answer={answer} shown={shown} onAnswer={onAnswer} />
      ) : (
        <div className={`mt-4 ${grid}`} role="group" aria-label="Các lựa chọn">
          {options.map((o, i) => {
            const picked = answer === o.id
            const style = tone({ picked, right: o.id === right, shown })
            const dim = !shown && !picked && used.includes(o.id) ? 'opacity-45' : ''
            return (
              <button
                key={o.id}
                disabled={shown}
                onClick={() => onAnswer(o.id)}
                aria-pressed={picked}
                aria-label={`${LETTERS[i]}. ${o.value.replace(/\s+/g, '')}${shown && o.id === right ? ', đáp án đúng' : ''}`}
                className={`relative w-full rounded-2xl border-2 shadow-sm transition active:scale-[0.98] ${style} ${dim} ${
                  kind === 'text' ? 'flex min-h-[52px] items-center gap-3 px-3 py-1.5 text-left text-xl' : 'flex h-[88px] items-center justify-center'
                }`}
              >
                <span className={kind === 'text' ? 'shrink-0 text-base text-gray-600' : 'absolute left-2 top-1 text-sm text-gray-600'}>{LETTERS[i]}</span>
                {kind === 'pic' ? (
                  <span className={o.value.includes('📕📕') ? 'text-3xl' : 'text-5xl'}>{o.value}</span>
                ) : kind === 'char' ? (
                  <span className="text-4xl text-gray-900" lang="zh-CN">{o.value}</span>
                ) : (
                  <Zh text={o.value} pinyin={pinyin} className="text-gray-900" />
                )}
                {shown && o.id === right && <span className={kind === 'text' ? 'ml-auto text-teal-700' : 'absolute right-2 top-1 text-teal-700'}>✓</span>}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

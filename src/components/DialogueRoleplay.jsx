import { useCallback, useEffect, useState } from 'react'
import { SpeechRecognitionCtor, useListener } from '../lib/mic'
import { matchSpeech } from '../lib/speechMatch'
import { playCelebrate, playCorrect, playFlip, playWrong } from '../lib/sfx'
import { stopSpeaking } from '../lib/tts'
import { speakLine } from '../lib/voiceLine'
import { dialogueVoice } from '../data/voiceCast'
import CelebrationBadge from './CelebrationBadge'

const PASS = 60
const MARK_STYLE = { ok: 'text-teal-700', tone: 'rounded bg-gold-200 text-sun-700', miss: 'rounded bg-red-100 text-red-600', skip: 'text-gray-500' }
const FAIL_TEXT = {
  unavailable: 'Máy này chưa chấm được giọng nói. Bạn cứ nói to rồi mở đáp án để tự so nhé.',
  denied: 'Chưa dùng được micro. Hãy cho phép micro trong cài đặt trình duyệt, hoặc nói to rồi tự so.',
  network: 'Chấm giọng cần có mạng. Bạn cứ nói to rồi mở đáp án để tự so nhé.'
}

// May doc loi cua nguoi kia, nguoi hoc nhin y tieng Viet roi tu noi cau cua minh. Co y khong hien
// chu Han truoc: thay chu thi thanh doc to, khong con la tu noi.
export default function DialogueRoleplay({ dialogue, role, onDone, onExit }) {
  const { lines, roles } = dialogue
  const [index, setIndex] = useState(0)
  const [shown, setShown] = useState(false)
  const [hint, setHint] = useState(false)
  const [heard, setHeard] = useState(null)
  const [error, setError] = useState(SpeechRecognitionCtor ? '' : FAIL_TEXT.unavailable)
  const [scores, setScores] = useState({}) // so cau -> 'self' (tu noi khong nho) | 'peek' (phai xem dap an)
  const [finished, setFinished] = useState(false)

  const line = lines[index]
  const mine = line.speaker === role
  const voice = dialogueVoice(dialogue, line.speaker)
  const partner = role === 'A' ? 'B' : 'A'
  const myTurns = lines.filter((l) => l.speaker === role).length

  // iPhone chi cho phat tieng ngay sau cu cham, nen luot dau co the im: van con nut nghe lai
  useEffect(() => {
    if (!finished && !mine) speakLine(voice, line.hanzi)
    return () => stopSpeaking()
  }, [finished, mine, line, voice])

  const listener = useListener({
    onHeard(text, options) {
      if (!text.trim()) {
        setError('Chưa nghe thấy gì, bạn nói lại gần micro nhé.')
        return
      }
      const best = [text, ...options].map((t) => matchSpeech(line.hanzi, t)).sort((a, b) => b.score - a.score)[0]
      setHeard(best)
      if (best.score < PASS) {
        playWrong()
        return
      }
      setScores((s) => ({ ...s, [index]: s[index] ?? (shown ? 'peek' : 'self') }))
      setShown(true)
      playCorrect()
    },
    onFail: (kind) => setError(FAIL_TEXT[kind])
  })

  const reveal = useCallback(() => {
    playFlip()
    setShown(true)
    speakLine(voice, line.hanzi)
  }, [line, voice])

  function selfGrade(kind) {
    next({ ...scores, [index]: kind })
  }

  function next(nextScores = scores) {
    stopSpeaking()
    setScores(nextScores)
    if (index + 1 >= lines.length) {
      setFinished(true)
      playCelebrate()
      onDone()
      return
    }
    setIndex(index + 1)
    setShown(false)
    setHint(false)
    setHeard(null)
    setError((e) => (e === FAIL_TEXT.unavailable ? e : ''))
  }

  if (finished) {
    const alone = Object.values(scores).filter((s) => s === 'self').length
    return (
      <div className="rounded-2xl bg-white p-6 text-center shadow-sm">
        <CelebrationBadge />
        <p className="mt-2 text-xl text-brand-800">Bạn vừa nói xong cả đoạn!</p>
        <p className="mt-1 text-3xl text-teal-700">
          {alone}/{myTurns} câu tự nói được
        </p>
        <p className="mt-2 text-sm text-gray-600">
          {alone === myTurns ? 'Rất tốt! Thử đổi sang vai kia xem sao.' : 'Mai đóng vai lại đoạn này, bạn sẽ tự nói được nhiều câu hơn.'}
        </p>
        <button onClick={onExit} className="mt-4 w-full rounded-xl bg-brand-700 py-3 text-base text-white">
          Xong
        </button>
      </div>
    )
  }

  const passed = heard && heard.score >= PASS
  return (
    <div>
      <div className="mb-3 flex items-center justify-between text-sm text-gray-600">
        <span>Bạn là: {roles?.[role] ?? `Vai ${role}`}</span>
        <span>
          Câu {index + 1}/{lines.length}
        </span>
        <button onClick={onExit} className="px-2 py-2 text-brand-700">
          Thoát
        </button>
      </div>

      {index > 0 && (
        <p className="mb-3 rounded-xl bg-gray-100 px-3 py-2 text-sm text-gray-600">{lines[index - 1].hanzi}</p>
      )}

      {mine ? (
        <div className="rounded-2xl bg-white p-5 text-center shadow-sm">
          <p className="text-xs text-gray-500">Đến lượt bạn, hãy nói bằng tiếng Trung:</p>
          <p className="mt-2 text-lg text-gray-800">{line.meaning}</p>

          {hint && !shown && !heard && <p className="mt-3 text-base text-brand-600">Mở đầu: {line.hanzi.slice(0, 3)}…</p>}
          {(shown || heard) && (
            <div className="mt-4 border-t border-gray-100 pt-3">
              {(shown || passed) ? (
                <>
                  <p className="text-xl leading-relaxed text-gray-800">
                    {heard ? heard.chars.map((c, i) => <span key={i} className={MARK_STYLE[c.mark]}>{c.char}</span>) : line.hanzi}
                  </p>
                  <p className="text-sm text-brand-600">{line.pinyin}</p>
                </>
              ) : (
                <p className="text-sm text-gray-600">Máy chưa nghe ra câu này. Nói lại, hoặc xem đáp án nhé.</p>
              )}
              {heard && <p className="mt-1 text-sm text-gray-600">Máy nghe rõ {heard.score}%</p>}
            </div>
          )}

          {listener.interim && <p className="mt-2 text-base text-gray-500">{listener.interim}</p>}
          {error && <p role="alert" className="mt-3 rounded-xl bg-sun-100 p-3 text-sm text-sun-700">{error}</p>}

          {SpeechRecognitionCtor && (
            <button
              onClick={() => {
                setError('')
                if (listener.listening) listener.stop()
                else {
                  setHeard(null)
                  listener.start()
                }
              }}
              aria-label={listener.listening ? 'Dừng, tôi nói xong rồi' : 'Bấm để nói'}
              className={`mx-auto mt-4 flex h-20 w-20 items-center justify-center rounded-full text-4xl text-white shadow-lg ${listener.listening ? 'bg-red-500' : 'bg-brand-700'}`}
            >
              {listener.listening ? '⏹' : '🎤'}
            </button>
          )}

          {index in scores ? (
            <button onClick={() => next()} className="mt-4 w-full rounded-xl bg-brand-700 py-3 text-base text-white">
              Tiếp →
            </button>
          ) : shown ? (
            <div className="mt-4 grid grid-cols-2 gap-2">
              <button onClick={() => selfGrade('peek')} className="rounded-xl bg-sun-100 py-3 text-base text-sun-700">
                Chưa nói được
              </button>
              <button onClick={() => selfGrade('self')} className="rounded-xl bg-teal-600 py-3 text-base text-white">
                Tôi nói đúng
              </button>
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-2 gap-2">
              <button onClick={() => setHint(true)} disabled={hint || listener.listening} className="rounded-xl bg-gray-100 py-3 text-base text-gray-700 disabled:opacity-40">
                Gợi ý
              </button>
              <button onClick={reveal} disabled={listener.listening} className="rounded-xl bg-gray-100 py-3 text-base text-gray-700 disabled:opacity-40">
                Xem đáp án
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-2xl bg-white p-5 text-center shadow-sm">
          <p className="text-xs text-gray-500">{roles?.[partner] ?? `Vai ${partner}`} nói:</p>
          {shown ? (
            <>
              <p className="mt-2 text-xl text-gray-800">{line.hanzi}</p>
              <p className="text-sm text-brand-600">{line.pinyin}</p>
              <p className="mt-1 text-sm text-gray-600">{line.meaning}</p>
            </>
          ) : (
            <p className="mt-2 text-base text-gray-700">Nghe xem họ nói gì 👂</p>
          )}
          <div className="mt-4 grid grid-cols-2 gap-2">
            <button onClick={() => speakLine(voice, line.hanzi, { rate: 0.75 })} className="rounded-xl bg-gray-100 py-3 text-base text-gray-700">
              🔊 Nghe lại
            </button>
            <button onClick={() => setShown(true)} disabled={shown} className="rounded-xl bg-gray-100 py-3 text-base text-gray-700 disabled:opacity-40">
              Xem chữ
            </button>
          </div>
          <button onClick={() => next()} className="mt-3 w-full rounded-xl bg-brand-700 py-3 text-base text-white">
            {index + 1 < lines.length ? 'Đến lượt tôi →' : 'Xong'}
          </button>
        </div>
      )}
    </div>
  )
}

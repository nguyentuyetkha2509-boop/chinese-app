import { useEffect, useRef, useState } from 'react'
import { SpeechRecognitionCtor, useListener, useRecorder } from '../lib/mic'
import { matchSpeech } from '../lib/speechMatch'
import { playCelebrate, playCorrect, playPop, playWrong } from '../lib/sfx'
import { speakChinese, stopSpeaking } from '../lib/tts'
import PandaPet from './PandaPet'
import PetScene from './PetScene'

const PASS = 60
const GREAT = 85
// Doc it nhat ngan nay cau thi moi tinh la da doc bai
const MIN_READ = 3

const SAY = {
  ready: { hanzi: '读给我听吧！', pinyin: 'Dú gěi wǒ tīng ba!', meaning: 'Đọc cho mình nghe đi!' },
  listen: { hanzi: '我在听呢。', pinyin: 'Wǒ zài tīng ne.', meaning: 'Mình đang nghe đây.' },
  great: { hanzi: '你读得真好听！', pinyin: 'Nǐ dú de zhēn hǎotīng!', meaning: 'Bạn đọc hay quá!' },
  good: { hanzi: '我听懂了！', pinyin: 'Wǒ tīngdǒng le!', meaning: 'Mình nghe hiểu rồi!' },
  again: { hanzi: '再读一遍，好吗？', pinyin: 'Zài dú yí biàn, hǎo ma?', meaning: 'Đọc lại lần nữa nhé?' },
  silent: { hanzi: '我没听见。', pinyin: 'Wǒ méi tīngjiàn.', meaning: 'Mình không nghe thấy gì.' },
  recorded: { hanzi: '我们一起听听！', pinyin: 'Wǒmen yìqǐ tīngting!', meaning: 'Mình cùng nghe lại nhé!' }
}
const MARK_STYLE = { ok: 'text-teal-700', tone: 'rounded bg-gold-200 text-sun-700', miss: 'rounded bg-red-100 text-red-600', skip: 'text-gray-500' }
const FAIL_TEXT = {
  unavailable: 'Máy này chưa chấm được giọng đọc, bạn thu âm rồi tự nghe lại nhé.',
  denied: 'Chưa dùng được micro. Hãy cho phép micro trong cài đặt trình duyệt rồi thử lại.',
  network: 'Chấm giọng cần có mạng. Khi mất mạng, bạn vẫn thu âm và nghe lại được.'
}

// Doc to tung cau cua bai. Hai cach tach rieng vi khong the vua cham vua thu cung luc (xem mic.js):
// 'check' may nghe roi to mau tung chu, 'record' thu lai de tu so voi giong mau.
export default function PandaListen({ lesson, stage, worn, onDone, onExit }) {
  const [index, setIndex] = useState(0)
  const [mode, setMode] = useState(SpeechRecognitionCtor ? 'check' : 'record')
  const [say, setSay] = useState('ready')
  const [heard, setHeard] = useState(null) // { score, chars, text } cua cau dang doc
  const [help, setHelp] = useState(false)
  const [error, setError] = useState(SpeechRecognitionCtor ? '' : FAIL_TEXT.unavailable)
  const [scores, setScores] = useState({}) // so cau -> diem cao nhat, null la thu am tu nghe
  const [result, setResult] = useState(null)
  const audio = useRef(null)
  const [hanzi, pinyin, meaning] = lesson.lines[index]

  const listener = useListener({
    onHeard(text, options) {
      if (!text.trim()) {
        setSay('silent')
        return
      }
      const best = [text, ...options].map((t) => ({ ...matchSpeech(hanzi, t), text: t })).sort((a, b) => b.score - a.score)[0]
      setHeard(best)
      if (best.score < PASS) {
        setSay('again')
        setHelp(true)
        playWrong()
        return
      }
      setScores((s) => ({ ...s, [index]: Math.max(s[index] ?? 0, best.score) }))
      setSay(best.score >= GREAT ? 'great' : 'good')
      playCorrect(index + 1)
    },
    onFail(kind) {
      setError(FAIL_TEXT[kind])
      setSay('ready')
      // Khong duoc cap micro thi thu am cung hong, giu nguyen che do de nguoi dung sua quyen
      if (kind !== 'denied') setMode('record')
    }
  })
  const recorder = useRecorder({
    onError(text) {
      setError(text)
      setSay('ready')
    },
    onDone() {
      setScores((s) => ({ ...s, [index]: s[index] ?? null }))
      setSay('recorded')
    }
  })
  useEffect(
    () => () => {
      stopSpeaking()
      audio.current?.pause()
    },
    []
  )

  const recording = recorder.status === 'recording'
  const live = listener.listening || recording
  const busy = live || recorder.status === 'requesting'
  const readCount = Object.keys(scores).length

  function hush() {
    stopSpeaking()
    audio.current?.pause()
  }

  function pressMic() {
    if (listener.listening) return listener.stop()
    if (recording) return recorder.stop()
    if (busy) return undefined
    hush()
    setError('')
    setHeard(null)
    setSay('listen')
    if (mode === 'check') listener.start()
    else recorder.start()
    return undefined
  }

  function playMine() {
    hush()
    audio.current.currentTime = 0
    audio.current.play().catch(() => setError('Không phát được đoạn vừa thu, bạn thử thu lại nhé.'))
  }

  function playSample(rate) {
    hush()
    speakChinese(hanzi, { rate })
  }

  function switchMode() {
    hush()
    playPop()
    setMode(mode === 'check' ? 'record' : 'check')
    setHeard(null)
    setError('')
    setSay('ready')
  }

  function next() {
    hush()
    if (index + 1 < lesson.lines.length) {
      setIndex(index + 1)
      setHeard(null)
      setHelp(false)
      setError('')
      setSay('ready')
      recorder.clear()
      return
    }
    const graded = Object.values(scores).filter((s) => s !== null)
    const average = graded.length ? Math.round(graded.reduce((a, b) => a + b, 0) / graded.length) : null
    const enough = readCount >= MIN_READ
    setResult({ average, enough, ...(enough ? onDone(lesson.key, average ?? 0) : {}) })
    if (enough) playCelebrate()
  }

  if (result) {
    return (
      <div className="flex-1 overflow-y-auto px-4 pb-8 text-center">
        <div className="pet-jump mt-4">
          <PandaPet mood={result.enough ? 'love' : 'happy'} stage={stage} worn={worn} className="mx-auto h-[min(13rem,30vh)]" />
        </div>
        <p className="mt-2 text-xl text-brand-800">Bạn đã đọc to {readCount}/{lesson.lines.length} câu</p>
        {result.average !== null && <p className="mt-1 text-3xl text-teal-700">Gấu nghe rõ {result.average}%</p>}
        <p className="mt-3 rounded-2xl bg-white p-4 text-base text-gray-700 shadow-sm">
          {result.enough
            ? 'Đọc to mỗi ngày một bài, miệng sẽ quen dần với tiếng Trung.'
            : `Đọc từ ${MIN_READ} câu trở lên thì được tính là xong bài nhé.`}
        </p>
        {result.first && <p className="mt-3 text-base text-teal-700">Mang về {result.leaves} lá trúc 🎋 và {result.xp} XP</p>}
        <button onClick={onExit} className="mt-4 w-full rounded-2xl bg-brand-700 py-3 text-lg text-white">
          Xong
        </button>
      </div>
    )
  }

  const speech = SAY[say]
  const mood = say === 'great' || say === 'good' ? 'love' : say === 'again' || say === 'silent' ? 'sad' : 'happy'

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex items-center gap-2 px-4 pb-1">
        <button onClick={onExit} aria-label="Thoát đọc to" className="-ml-2 flex h-11 w-11 items-center justify-center rounded-full text-2xl text-gray-600">
          ✕
        </button>
        <div className="flex flex-1 justify-center gap-2" aria-label={`Câu ${index + 1} trên ${lesson.lines.length}`}>
          {lesson.lines.map((l, i) => (
            <span key={l[0]} className={`h-3 w-8 rounded-full ${i in scores ? 'bg-teal-500' : i === index ? 'bg-brand-500' : 'bg-gray-200'}`} />
          ))}
        </div>
        <span className="w-9" />
      </div>

      <div className="relative h-[min(15rem,27vh)] [@media(max-height:620px)]:h-[19vh] shrink-0 overflow-hidden">
        <PetScene room="classroom" />
        <button onClick={() => speakChinese(speech.hanzi)} disabled={busy} className="absolute left-3 top-2 z-10 max-w-[48%] rounded-2xl bg-white/95 px-3 py-1.5 text-center shadow-md" aria-live="polite">
          <span className="block text-base leading-tight text-gray-800">{speech.hanzi}</span>
          <span className="block text-xs leading-tight text-brand-600">{speech.pinyin}</span>
          <span className="block text-xs leading-tight text-gray-600 [@media(max-height:620px)]:hidden">{speech.meaning}</span>
        </button>
        <div className="absolute bottom-1 right-[6%] h-[88%]">
          <div key={say} className={`h-full ${mood === 'love' ? 'pet-jump' : mood === 'sad' ? 'pet-wiggle' : ''}`}>
            <PandaPet mood={mood} stage={stage} worn={worn} look={live ? { x: 0, y: 1 } : undefined} className="h-full" />
          </div>
        </div>
        {live && <span className="pet-bubble absolute bottom-3 left-[16%] text-5xl" aria-hidden="true">👂</span>}
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-3 [@media(max-height:620px)]:py-2">
        <div className="rounded-2xl bg-white p-4 text-center shadow-sm [@media(max-height:620px)]:p-2">
          <p className="text-2xl leading-relaxed text-gray-800 [@media(max-height:620px)]:text-xl [@media(max-height:620px)]:leading-snug">
            {heard ? heard.chars.map((c, i) => <span key={i} className={MARK_STYLE[c.mark]}>{c.char}</span>) : hanzi}
          </p>
          {help ? (
            <>
              <p className="mt-1 text-base leading-snug text-brand-600">{pinyin}</p>
              <p className="text-sm text-gray-600">{meaning}</p>
            </>
          ) : (
            <button onClick={() => setHelp(true)} className="mt-1 px-3 py-1 text-sm text-brand-600">Xem phiên âm</button>
          )}
          {heard && (
            <p className="mt-2 border-t border-gray-100 pt-2 text-sm text-gray-600">
              Gấu nghe rõ {heard.score}%
              {heard.chars.some((c) => c.mark === 'tone') && ' · vàng: xem lại thanh điệu'}
              {heard.chars.some((c) => c.mark === 'miss') && ' · đỏ: gấu chưa nghe ra'}
            </p>
          )}
        </div>
        {listener.interim && <p className="mt-2 text-center text-base text-gray-500">{listener.interim}</p>}
        {error && <p role="alert" className="mt-2 rounded-2xl bg-sun-100 p-3 text-center text-sm text-sun-700">{error}</p>}
        {mode === 'record' && recorder.url && !busy && (
          <button onClick={playMine} className="mt-2 w-full rounded-2xl bg-teal-100 py-3 text-base text-teal-700">
            ▶️ Nghe giọng của bạn
          </button>
        )}
        <audio ref={audio} src={recorder.url ?? undefined} className="hidden" />
      </div>

      <div className="shrink-0 bg-canvas px-4 pb-[calc(12px_+_env(safe-area-inset-bottom))] pt-2 shadow-[0_-4px_12px_rgba(0,0,0,0.06)]">
        <div className="grid grid-cols-3 items-center gap-2">
          <div className="grid gap-2">
            <button onClick={() => playSample(0.85)} disabled={busy} className="rounded-2xl bg-white py-2.5 text-sm text-brand-700 shadow-sm disabled:opacity-40">🔊 Mẫu</button>
            <button onClick={() => playSample(0.55)} disabled={busy} className="rounded-2xl bg-white py-2.5 text-sm text-brand-700 shadow-sm disabled:opacity-40">🐢 Chậm</button>
          </div>
          <button
            onClick={pressMic}
            aria-label={live ? 'Dừng, tôi đọc xong rồi' : 'Bấm để đọc cho gấu nghe'}
            className={`mx-auto flex h-20 w-20 items-center justify-center rounded-full text-4xl text-white shadow-lg transition active:scale-95 ${live ? 'pet-bubble bg-red-500' : 'bg-brand-700'}`}
          >
            {live ? '⏹' : '🎤'}
          </button>
          <button
            onClick={next}
            disabled={busy}
            className={`rounded-2xl py-5 text-base disabled:opacity-40 ${index in scores ? 'bg-brand-700 text-white' : 'bg-white text-gray-600 shadow-sm'}`}
          >
            {index + 1 < lesson.lines.length ? (index in scores ? 'Tiếp →' : 'Bỏ qua') : 'Xong'}
          </button>
        </div>
        <p className="mt-1.5 text-center text-xs text-gray-600 [@media(max-height:620px)]:hidden">
          {live ? 'Đọc xong thì bấm nút đỏ' : mode === 'check' ? 'Bấm micro rồi đọc, gấu sẽ chấm' : 'Bấm micro rồi đọc, xong nghe lại'}
        </p>
        {SpeechRecognitionCtor && (
          <button onClick={switchMode} disabled={busy} className="block w-full py-1.5 text-center text-sm text-brand-700 disabled:opacity-40">
            {mode === 'check' ? '🎙️ Đổi sang thu âm, nghe lại' : '🐼 Đổi sang gấu chấm'}
          </button>
        )}
      </div>
    </div>
  )
}

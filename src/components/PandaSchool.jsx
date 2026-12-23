import { useEffect, useMemo, useRef, useState } from 'react'
import { GAMES } from '../data/pet'
import { GRADES } from '../data/school'
import { shuffle } from '../lib/quiz'
import { playCelebrate, playCorrect, playPop, playWrong } from '../lib/sfx'
import { loadJSON, saveJSON } from '../lib/storage'
import { speakChinese, stopSpeaking } from '../lib/tts'
import PandaListen from './PandaListen'
import PandaPet from './PandaPet'
import PetScene from './PetScene'

const GRADE_KEY = 'schoolGrade'
const QUESTIONS = 3
const flowersText = (n) => '🌺'.repeat(n) + '🤍'.repeat(QUESTIONS - n)

const KIND_STYLE = {
  story: 'bg-white',
  notice: 'border-2 border-dashed border-sun-400 bg-sun-100',
  chat: 'bg-teal-100'
}

function Classroom({ stage, worn, mood, trick, speech, onSpeech, compact }) {
  return (
    <div className={`relative shrink-0 overflow-hidden ${compact ? 'h-[min(9rem,20vh)]' : 'h-[min(13rem,28vh)]'}`}>
      <PetScene room="classroom" />
      <div className="absolute bottom-1 left-[6%] h-[82%]">
        <div key={trick} className={`h-full ${trick ? 'pet-jump' : ''}`}>
          <PandaPet mood={mood} stage={stage} worn={worn} look={{ x: 1, y: -0.3 }} className="h-full" />
        </div>
      </div>
      <span className="absolute bottom-2 right-[7%] text-6xl [@media(max-height:620px)]:text-5xl" aria-hidden="true">🦉</span>
      <button onClick={onSpeech} className={`absolute top-2 rounded-2xl bg-white/95 px-2 py-1.5 text-center shadow-md ${compact ? 'left-[35%] right-[25%]' : 'right-3 max-w-[58%]'}`} aria-live="polite">
        <span className="block text-base leading-tight text-gray-800">{speech.hanzi}</span>
        <span className="block text-xs leading-tight text-brand-600">{speech.pinyin}</span>
        <span className={`block text-xs leading-tight text-gray-600 ${compact ? '[@media(max-height:620px)]:hidden' : ''}`}>{speech.meaning}</span>
      </button>
    </div>
  )
}

const TEACHER = {
  hello: { hanzi: '同学们好！', pinyin: 'Tóngxuémen hǎo!', meaning: 'Chào các em!' },
  read: { hanzi: '我们来读课文吧。', pinyin: 'Wǒmen lái dú kèwén ba.', meaning: 'Mình đọc bài nào.' },
  ask: { hanzi: '老师问你一个问题。', pinyin: 'Lǎoshī wèn nǐ yí gè wèntí.', meaning: 'Cô hỏi em một câu nhé.' },
  right: { hanzi: '读得真好！', pinyin: 'Dú de zhēn hǎo!', meaning: 'Em đọc giỏi lắm!' },
  wrong: { hanzi: '再读一遍这句话。', pinyin: 'Zài dú yí biàn zhè jù huà.', meaning: 'Em đọc lại câu này nhé.' }
}

// Bai doc mac dinh chi co chu Han. Cham mot cau moi hien phien am va nghia cua dung cau do,
// de nguoi hoc thu doc truoc roi moi nho tro giup.
function Lesson({ lesson, stage, worn, onFinish, onAloud, onExit }) {
  const [question, setQuestion] = useState(-1) // -1 la dang doc bai
  const [open, setOpen] = useState([]) // dong dang mo tro giup
  const [peeked, setPeeked] = useState([]) // dong da tung can tro giup
  const [tried, setTried] = useState([])
  const [won, setWon] = useState(false)
  const [askHelp, setAskHelp] = useState(false)
  const [flowers, setFlowers] = useState(0)
  const [result, setResult] = useState(null)
  const clueRef = useRef(null)
  const order = useMemo(() => shuffle([0, 1, 2]), [question]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => stopSpeaking, [])

  const quiz = lesson.quiz[question]
  const clue = quiz && (tried.length > 0 || won) ? quiz[3] : null
  useEffect(() => {
    if (clue !== null) clueRef.current?.scrollIntoView({ block: 'start', behavior: 'smooth' })
  }, [clue])

  function touchLine(i) {
    speakChinese(lesson.lines[i][0])
    setOpen(open.includes(i) ? open.filter((x) => x !== i) : [...open, i])
    if (question === -1 && !peeked.includes(i)) setPeeked([...peeked, i])
  }

  function goTo(next) {
    stopSpeaking()
    playPop()
    setQuestion(next)
    setOpen([])
    setTried([])
    setWon(false)
    setAskHelp(false)
  }

  function choose(i) {
    if (won || tried.includes(i)) return
    if (i !== 0) {
      playWrong()
      setTried([...tried, i])
      setAskHelp(true)
      return
    }
    setWon(true)
    if (tried.length === 0) setFlowers(flowers + 1)
    playCorrect(question + 1)
    speakChinese(quiz[4][0])
  }

  function next() {
    if (question + 1 < lesson.quiz.length) {
      goTo(question + 1)
      return
    }
    stopSpeaking()
    setResult(onFinish(lesson.key, flowers))
    playCelebrate()
  }

  if (result) {
    const alone = lesson.lines.length - peeked.length
    return (
      <div className="flex-1 overflow-y-auto px-4 pb-8 text-center">
        <div className="pet-jump mt-4">
          <PandaPet mood="love" stage={stage} worn={worn} className="mx-auto h-[min(13rem,30vh)]" />
        </div>
        <p className="mt-2 text-xl text-brand-800">Tan học rồi!</p>
        <p className="mt-1 text-4xl" aria-label={`${flowers} trên ${QUESTIONS} bông hoa`}>{flowersText(flowers)}</p>
        <div className="mt-3 rounded-2xl bg-white p-4 text-base text-gray-700 shadow-sm">
          <p>Bạn tự đọc được {alone}/{lesson.lines.length} câu mà không cần xem phiên âm.</p>
          <p className="mt-1 text-sm text-gray-600">{alone === lesson.lines.length ? 'Giỏi quá! Thử bài khó hơn xem sao.' : 'Hôm sau đọc lại bài này, bạn sẽ thấy dễ hơn nhiều.'}</p>
        </div>
        {result.first && <p className="mt-3 text-base text-teal-700">Mang về {result.leaves} lá trúc 🎋 và {result.xp} XP</p>}
        <button onClick={onAloud} className="mt-4 w-full rounded-2xl bg-sky-500 py-3 text-lg text-white">
          🎤 Đọc to cho gấu nghe
        </button>
        <button onClick={onExit} className="mt-2 w-full rounded-2xl bg-brand-700 py-3 text-lg text-white">
          Về lớp học
        </button>
      </div>
    )
  }

  const speech = question === -1 ? TEACHER.read : won ? TEACHER.right : tried.length ? TEACHER.wrong : TEACHER.ask

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex items-center gap-2 px-4 pb-1">
        <button onClick={onExit} aria-label="Thoát bài học" className="-ml-2 flex h-11 w-11 items-center justify-center rounded-full text-2xl text-gray-600">
          ✕
        </button>
        <p className="min-w-0 flex-1 truncate text-center text-base text-brand-800">{lesson.meaning}</p>
        <span className="text-sm" aria-label={`${flowers} bông hoa`}>🌺 {flowers}</span>
      </div>
      {/* May thap: luc tra loi nhuong cho cho bai doc, vi phai nhin bai moi tim duoc cau */}
      <div className={question === -1 ? '' : '[@media(max-height:620px)]:hidden'}>
        <Classroom compact stage={stage} worn={worn} mood={won ? 'love' : 'happy'} trick={won ? question + 1 : 0} speech={speech} onSpeech={() => speakChinese(speech.hanzi)} />
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-3">
        <article className={`rounded-2xl p-3 shadow-sm ${KIND_STYLE[lesson.kind]}`}>
          <h2 className="text-center text-xl text-gray-800">{lesson.emoji} {lesson.hanzi}</h2>
          {lesson.lines.map(([hanzi, pinyin, meaning], i) => (
            <button
              key={hanzi}
              ref={i === clue ? clueRef : undefined}
              onClick={() => touchLine(i)}
              className={`mt-1 block w-full rounded-xl px-2 py-1 text-left ${i === clue ? 'bg-gold-200' : ''}`}
            >
              <span className="block text-xl leading-relaxed text-gray-800">{hanzi}</span>
              {(open.includes(i) || i === clue) && (
                <>
                  <span className="block text-sm text-brand-600">{pinyin}</span>
                  <span className="block text-sm text-gray-600">{meaning}</span>
                </>
              )}
            </button>
          ))}
        </article>
        {question === -1 && <p className="mt-2 text-center text-sm text-gray-600">Tự đọc trước nhé. Câu nào khó thì chạm vào để nghe và xem nghĩa.</p>}
      </div>

      <div className="shrink-0 space-y-2 bg-canvas px-4 pb-[calc(12px_+_env(safe-area-inset-bottom))] pt-2 shadow-[0_-4px_12px_rgba(0,0,0,0.06)]">
        {quiz ? (
          <>
            <button onClick={() => { speakChinese(quiz[0]); setAskHelp(true) }} className="block w-full text-center">
              <span className="block text-xs text-gray-500">Câu {question + 1}/{lesson.quiz.length}</span>
              <span className="block text-lg leading-tight text-gray-800">{quiz[0]}</span>
              {askHelp && <span className="block text-xs text-brand-600">{quiz[1]} <span className="text-gray-600">{quiz[2]}</span></span>}
            </button>
            {won ? (
              <>
                <p className="rounded-2xl bg-teal-100 p-2.5 text-center text-lg text-teal-700">✅ {quiz[4][0]}</p>
                <button onClick={next} className="w-full rounded-2xl bg-brand-700 py-3 text-lg text-white">
                  {question + 1 < lesson.quiz.length ? 'Câu tiếp theo →' : 'Tan học 🔔'}
                </button>
              </>
            ) : (
              order.map((i) => (
                <button
                  key={i}
                  onClick={() => choose(i)}
                  disabled={tried.includes(i)}
                  className={`block w-full rounded-2xl border-2 px-4 py-2 text-left text-lg leading-tight [@media(max-height:620px)]:py-1.5 ${
                    tried.includes(i) ? 'border-red-200 bg-red-50 text-gray-400 line-through' : 'border-brand-200 bg-white text-gray-800'
                  }`}
                >
                  {quiz[4][i]}
                </button>
              ))
            )}
          </>
        ) : (
          <div className="flex gap-2">
            <button onClick={() => speakChinese(lesson.lines.map((l) => l[0]).join(''))} aria-label="Nghe cả bài" className="shrink-0 rounded-2xl bg-white px-4 py-3 text-base text-brand-700 shadow-sm">
              🔊
            </button>
            <button onClick={onAloud} aria-label="Đọc to cho gấu nghe" className="shrink-0 rounded-2xl bg-sky-500 px-4 py-3 text-base text-white">
              🎤 Đọc to
            </button>
            <button onClick={() => goTo(0)} className="min-w-0 flex-1 whitespace-nowrap rounded-2xl bg-brand-700 py-3 text-base text-white">
              Đọc xong
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

function SchoolYard({ pet, stage, worn, notice, onPick, onGame, onExit }) {
  const [gradeKey, setGradeKey] = useState(() => loadJSON(GRADE_KEY, 1))
  const grade = GRADES.find((g) => g.key === gradeKey) ?? GRADES[0]
  const school = pet.school ?? {}
  const done = grade.lessons.filter((l) => school[l.key] !== undefined)
  const flowers = done.reduce((sum, l) => sum + school[l.key], 0)
  const next = grade.lessons.find((l) => school[l.key] === undefined)

  function pickGrade(key) {
    playPop()
    setGradeKey(key)
    saveJSON(GRADE_KEY, key)
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex items-center gap-2 px-4 pb-1">
        <button onClick={onExit} aria-label="Rời trường" className="-ml-2 flex h-11 w-11 items-center justify-center rounded-full text-2xl text-gray-600">
          ✕
        </button>
        <h2 className="min-w-0 flex-1 truncate text-lg text-brand-800">{pet.name} đi học</h2>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto pb-8">
        <Classroom stage={stage} worn={worn} mood="happy" speech={TEACHER.hello} onSpeech={() => speakChinese(TEACHER.hello.hanzi)} />

        <div className="grid grid-cols-4 gap-2 px-4 pt-3" role="group" aria-label="Chọn lớp">
          {GRADES.map((g) => (
            <button
              key={g.key}
              onClick={() => pickGrade(g.key)}
              aria-pressed={g === grade}
              className={`rounded-2xl py-2 text-center ${g === grade ? 'bg-brand-700 text-white' : 'bg-white text-gray-700'}`}
            >
              <span className="block text-base leading-tight">{g.label}</span>
              <span className="block text-xs opacity-80">{g.level}</span>
            </button>
          ))}
        </div>

        <p className="px-4 pt-3 text-sm text-gray-600">
          {next
            ? `${grade.hanzi} ${grade.pinyin} · đã học ${done.length}/${grade.lessons.length} bài, được ${flowers} 🌺`
            : `📜 Đã tốt nghiệp ${grade.label.toLowerCase()} với ${flowers}/${grade.lessons.length * QUESTIONS} 🌺`}
        </p>
        <ul className="space-y-2 px-4 pt-2">
          {grade.lessons.map((l) => (
            <li key={l.key}>
              <button
                onClick={() => onPick(l)}
                className={`flex w-full items-center gap-3 rounded-2xl p-3 text-left shadow-sm ${l === next ? 'bg-brand-700 text-white' : 'bg-white text-gray-800'}`}
              >
                <span className="text-3xl">{l.emoji}</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-lg leading-tight">{l.hanzi}</span>
                  <span className="block text-sm opacity-80">{l.meaning}</span>
                </span>
                <span className="shrink-0 text-sm">{school[l.key] !== undefined ? flowersText(school[l.key]) : l === next ? 'Vào học →' : ''}
                  {pet.aloud?.[l.key] !== undefined && <span className="block text-right">🎤 {pet.aloud[l.key] ? `${pet.aloud[l.key]}%` : '✓'}</span>}
                </span>
              </button>
            </li>
          ))}
        </ul>

        <h3 className="px-4 pt-5 text-lg text-brand-800">🔔 Giờ ra chơi</h3>
        {notice && <p role="status" className="mx-4 mt-2 rounded-2xl bg-sun-100 p-3 text-center text-sm text-sun-700">{notice}</p>}
        <ul className="space-y-2 px-4 pt-2">
          {GAMES.filter((g) => g.school).map((g) => (
            <li key={g.key}>
              <button onClick={() => onGame(g.key)} className="flex w-full items-center gap-3 rounded-2xl bg-white p-3 text-left text-gray-800 shadow-sm">
                <span className="text-3xl">{g.emoji}</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-lg leading-tight">{g.hanzi} <span className="text-sm text-brand-600">{g.pinyin}</span></span>
                  <span className="block text-sm text-gray-600">{g.meaning} · {g.about}</span>
                </span>
                {pet.best?.[g.key] ? <span className="shrink-0 text-sm text-teal-700">🏆 {pet.best[g.key]}</span> : null}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default function PandaSchool({ pet, stage, worn, notice, onFinish, onAloud, onGame, onExit }) {
  const [lesson, setLesson] = useState(null)
  const [aloud, setAloud] = useState(false)
  // Da tra loi cau hoi roi thi ve lop, chua thi quay lai bai de lam not
  function leaveAloud() {
    setAloud(false)
    if (pet.school?.[lesson.key] !== undefined) setLesson(null)
  }

  // Den truong thi deo cap, tru khi nguoi choi da tu chon mon deo lung khac
  const dressed = { ...worn, back: worn.back || 'schoolbag' }
  return (
    <div
      className="fixed inset-0 z-40 mx-auto flex max-w-md flex-col overflow-hidden bg-canvas pt-[calc(max(env(safe-area-inset-top),20px)_+_8px)]"
      role="dialog"
      aria-modal="true"
      aria-label="Gấu đi học"
    >
      {lesson && aloud ? (
        <PandaListen lesson={lesson} stage={stage} worn={dressed} onDone={onAloud} onExit={leaveAloud} />
      ) : lesson ? (
        <Lesson lesson={lesson} stage={stage} worn={dressed} onFinish={onFinish} onAloud={() => setAloud(true)} onExit={() => setLesson(null)} />
      ) : (
        <SchoolYard pet={pet} stage={stage} worn={dressed} notice={notice} onPick={setLesson} onGame={onGame} onExit={onExit} />
      )}
    </div>
  )
}

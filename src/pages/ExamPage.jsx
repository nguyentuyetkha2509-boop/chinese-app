import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import BackButton from '../components/BackButton'
import ExamQuestion, { Lines } from '../components/ExamQuestion'
import Zh from '../components/Zh'
import { getExam } from '../data/exams'
import { audioLines, buildPaper, countQuestions, gradePaper, isAnswered, isHand, isRight, isSelfGraded, needsSelf, orderRow, pointsOf, samePassage, totalMinutes } from '../lib/exam'
import { XP_REWARDS } from '../lib/gamification'
import { playCelebrate, playPop, playWrong, playCorrect } from '../lib/sfx'
import { loadJSON, saveJSON } from '../lib/storage'
import { todayKey } from '../lib/date'
import { subscribeTtsFailure } from '../lib/tts'
import { useSequencePlayer } from '../lib/useSequencePlayer'
import { useProgress } from '../store/ProgressContext'

const DRAFT = 'examDraft'
const RESULTS = 'examResults'
const EXAM_PLAYS = 2
const LEARN = { listen: ['/nghe-chep-chinh-ta', 'Nghe chép chính tả'], read: ['/truyen', 'Đọc truyện'], write: ['/viet-chu', 'Luyện viết chữ'] }
const clock = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

function writeNote(exam) {
  const types = exam.sections.flatMap((s) => s.parts.map((p) => p.type))
  return [
    types.includes('write') && ' Phần Viết: chữ theo phiên âm bạn viết tay, máy chấm.',
    types.includes('sentence') && ' Câu tự đặt thì viết tay rồi so với câu mẫu để tự chấm.',
    types.includes('essay') && ' Đoạn văn thì gõ bằng bàn phím tiếng Trung.'
  ].filter(Boolean).join('')
}

export default function ExamPage() {
  const { examKey } = useParams()
  return <ExamInner key={examKey} exam={getExam(examKey)} />
}

function ExamInner({ exam }) {
  const { addXp } = useProgress()
  const [run, setRun] = useState(null) // { mode, seed, section, index, left, answers, plays }
  const [done, setDone] = useState(null) // { paper, answers, grade, xp, mode }
  const [draft, setDraft] = useState(() => loadJSON(DRAFT, null))

  if (!exam) {
    return (
      <div className="px-4 pt-6">
        <p>Không tìm thấy đề thi.</p>
        <Link to="/thi-thu" className="text-brand-600">Quay lại danh sách đề</Link>
      </div>
    )
  }

  function start(mode) {
    playPop()
    setDone(null)
    setRun({ examKey: exam.key, mode, seed: Date.now(), section: 0, index: 0, left: exam.sections[0].minutes * 60, answers: {}, plays: {} })
  }

  // Ghi ket qua. old la ket qua truoc luot nay: tu cham lai cau viet thi tinh lai tu do, khong cong don.
  function record(state, paper, old, paid) {
    const grade = gradePaper(paper, state.answers)
    const answered = paper.flatMap((s) => s.questions).filter((q) => isAnswered(q, state.answers[q.no])).length
    // Nop giay trang thi khong co XP; moi loai thuong chi nhan mot lan
    const firstDone = !old.done && answered * 2 >= countQuestions(exam)
    const firstPass = state.mode === 'exam' && grade.passed && !old.passed
    const xp = Math.max(paid, (firstDone ? XP_REWARDS.examDone : 0) + (firstPass ? XP_REWARDS.examPassed : 0))
    const next = { ...old, done: Boolean(old.done || firstDone) }
    // Che do luyen xem duoc dap an nen khong tinh vao diem cao nhat
    if (state.mode === 'exam') Object.assign(next, { best: Math.max(old.best ?? 0, grade.score), passed: Boolean(old.passed || grade.passed || paid >= XP_REWARDS.examPassed), last: grade.score, date: todayKey() })
    saveJSON(RESULTS, { ...loadJSON(RESULTS, {}), [exam.key]: next })
    if (xp > paid) addXp(xp - paid)
    if (grade.passed && !(done?.grade.passed)) playCelebrate()
    setDone({ paper, answers: state.answers, grade, xp, mode: state.mode, old })
  }

  function finish(state, paper) {
    saveJSON(DRAFT, null)
    setDraft(null)
    setRun(null)
    record(state, paper, loadJSON(RESULTS, {})[exam.key] ?? {}, 0)
    window.scrollTo(0, 0)
  }

  function selfGrade(no, self) {
    record({ mode: done.mode, answers: { ...done.answers, [no]: { ...done.answers[no], self } } }, done.paper, done.old, done.xp)
  }

  if (run) return <ExamRunner exam={exam} initial={run} onFinish={finish} onExit={() => { setDraft(loadJSON(DRAFT, null)); setRun(null) }} />
  if (done) return <ExamResult exam={exam} result={done} onSelf={selfGrade} onAgain={() => { setDone(null); window.scrollTo(0, 0) }} />

  const mine = draft?.examKey === exam.key ? draft : null
  return (
    <div className="px-4 pt-6">
      <div className="mb-3 flex items-center gap-2">
        <BackButton />
        <h1 className="text-2xl text-brand-800">HSK{exam.hsk} · {exam.title}</h1>
      </div>
      <div className="rounded-2xl bg-white p-4 shadow-sm">
        <p className="text-lg text-gray-900">{countQuestions(exam)} câu, {totalMinutes(exam)} phút</p>
        <ul className="mt-2 space-y-1.5">
          {exam.sections.map((s) => (
            <li key={s.key} className="flex justify-between text-base text-gray-700">
              <span>{s.name} <span lang="zh-CN">{s.hanzi}</span></span>
              <span>{s.parts.reduce((n, p) => n + p.items.length, 0)} câu · {s.minutes} phút · 100 điểm</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 border-t border-gray-100 pt-3 text-sm text-gray-600">Đạt khi được từ {exam.sections.length * 60}/{exam.sections.length * 100} điểm. Nên đeo tai nghe khi làm phần nghe.</p>
      </div>

      {mine && (
        <button onClick={() => { playPop(); setRun(mine) }} className="mt-3 w-full rounded-2xl bg-sun-600 p-4 text-left text-white shadow-sm">
          <span className="block text-lg">Làm tiếp bài đang dở →</span>
          <span className="block text-sm">Đã trả lời {Object.keys(mine.answers).length}/{countQuestions(exam)} câu</span>
        </button>
      )}
      {draft && !mine && <p className="mt-3 rounded-2xl bg-sun-100 p-3 text-sm text-sun-700">Bạn đang làm dở một đề khác. Bắt đầu đề này thì bài dở đó sẽ mất.</p>}
      <button onClick={() => start('exam')} className="mt-3 w-full rounded-2xl bg-brand-700 p-4 text-left text-white shadow-sm">
        <span className="block text-lg">Thi như thật</span>
        <span className="block text-sm">Tính giờ, mỗi bài nghe {EXAM_PLAYS} lượt, nộp bài mới biết điểm</span>
      </button>
      <button onClick={() => start('practice')} className="mt-3 w-full rounded-2xl border-2 border-brand-300 bg-white p-4 text-left text-brand-800 shadow-sm">
        <span className="block text-lg">Luyện từng câu</span>
        <span className="block text-sm text-gray-700">Không tính giờ, nghe thoải mái, xem giải thích ngay sau mỗi câu</span>
      </button>
      <p className="mt-4 text-sm text-gray-600">
        Đề do app tự soạn, không phải đề chính thức.{writeNote(exam)}
        {exam.hsk >= 3 && ' Phần thi Nói tổ chức riêng nên không có ở đây.'}
      </p>
    </div>
  )
}

function ExamRunner({ exam, initial, onFinish, onExit }) {
  const [state, setState] = useState(initial)
  const [ask, setAsk] = useState(null) // section | exit
  const paper = useMemo(() => buildPaper(exam, initial.seed), [exam, initial.seed])
  const practice = state.mode === 'practice'
  const section = paper[state.section]
  const question = section.questions[state.index]
  const answer = state.answers[question.no]
  const last = state.section === paper.length - 1
  const atEnd = state.index === section.questions.length - 1
  // Viet tay thi phai bam Kiem tra moi cham, vi chu dang viet do chua phai cau tra loi
  const settled = (q) => isAnswered(q, state.answers[q.no]) && (!practice || !isHand(q) || state.answers[q.no].checked)
  const shown = practice && settled(question)
  const part = section.parts[question.partIndex]
  const siblings = section.questions.filter((q) => q.partIndex === question.partIndex && q.no !== question.no)
  const used = part.type === 'pool' ? siblings.map((q) => state.answers[q.no]).filter((x) => x !== undefined) : []
  const blankCount = section.questions.filter((q) => !isAnswered(q, state.answers[q.no])).length
  const box = useRef(null)
  const current = useRef(null)

  const lines = useMemo(() => (question.say ? audioLines(question) : null), [question])
  const { playingAll, playAll, stop } = useSequencePlayer({ lines })
  // May khong co giong tieng Trung thi hien loi, neu khong ca phan nghe thanh vo ich
  const [mute, setMute] = useState(false)
  useEffect(() => subscribeTtsFailure(() => setMute(true)), [])
  // Bai nghe chung cho nhieu cau thi luot nghe tinh theo bai, rieng cau hoi nghe lai bao nhieu cung duoc
  const shared = Boolean(question.say && question.textVi)
  const playKey = shared ? question.lead : question.no
  const playsLeft = practice ? Infinity : EXAM_PLAYS - (state.plays[playKey] ?? 0)

  useEffect(() => saveJSON(DRAFT, state), [state])
  const before = useRef(null)
  useEffect(() => {
    // Sang cau khac cua cung doan van thi dung yen, khoi phai keo lai qua ca doan
    if (!samePassage(before.current, question)) box.current?.scrollTo(0, 0)
    before.current = question
    current.current?.scrollIntoView({ block: 'nearest', inline: 'center' })
  }, [question])

  // Dem giay con lai thay vi moc gio, nen roi app giua chung thi dong ho cung dung
  useEffect(() => {
    if (practice) return undefined
    const t = setInterval(() => setState((s) => ({ ...s, left: Math.max(0, s.left - 1) })), 1000)
    return () => clearInterval(t)
  }, [practice])

  function nextSection() {
    stop()
    setAsk(null)
    if (last) return onFinish(state, paper)
    setState((s) => ({ ...s, section: s.section + 1, index: 0, left: paper[s.section + 1].minutes * 60 }))
  }
  const timeUp = useRef(nextSection)
  timeUp.current = nextSection
  const out = !practice && state.left === 0
  useEffect(() => { if (out) timeUp.current() }, [out])

  function go(index) {
    stop()
    setState((s) => ({ ...s, index }))
  }

  function choose(value) {
    setState((s) => ({ ...s, answers: { ...s.answers, [question.no]: value } }))
    if (isHand(question)) return
    if (!practice) return playPop()
    if (isRight(question, value)) playCorrect()
    else playWrong()
  }

  function check() {
    const value = { ...answer, checked: true }
    setState((s) => ({ ...s, answers: { ...s.answers, [question.no]: value } }))
    if (isSelfGraded(question)) playPop()
    else if (isRight(question, value)) playCorrect()
    else playWrong()
  }
  const selfGrade = (no, self) => setState((s) => ({ ...s, answers: { ...s.answers, [no]: { ...s.answers[no], self } } }))

  function listen() {
    if (playingAll || playsLeft <= 0) return
    if (!practice) setState((s) => ({ ...s, plays: { ...s.plays, [playKey]: (s.plays[playKey] ?? 0) + 1 } }))
    playAll(0)
  }

  const forward = () => (atEnd ? (blankCount && !practice ? setAsk('section') : nextSection()) : go(state.index + 1))
  return (
    <div className="fixed inset-0 z-40 mx-auto flex max-w-md flex-col bg-canvas pt-[calc(max(env(safe-area-inset-top),20px)_+_4px)]" role="dialog" aria-modal="true" aria-label={`Bài thi HSK${exam.hsk}`}>
      <div className="flex shrink-0 items-center gap-2 px-4 pb-2">
        <button onClick={() => { stop(); setAsk('exit') }} aria-label="Tạm dừng, thoát bài thi" className="-ml-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-2xl text-gray-600">✕</button>
        <p className="min-w-0 flex-1 truncate text-base text-brand-800">{section.name} · {state.index + 1}/{section.questions.length}</p>
        <span className={`shrink-0 rounded-full px-3 py-1.5 text-base ${!practice && state.left <= 60 ? 'bg-red-100 text-red-700' : 'bg-brand-100 text-brand-800'}`}>{practice ? 'Luyện' : `⏱ ${clock(state.left)}`}</span>
      </div>
      <div className="flex shrink-0 gap-1.5 overflow-x-auto px-4 pb-2 pt-1" role="group" aria-label="Các câu trong phần này">
        {section.questions.map((q, i) => {
          const has = settled(q)
          const color = practice && has ? (needsSelf(q, state.answers[q.no]) ? 'bg-sun-600 text-white' : pointsOf(q, state.answers[q.no]) > 0 ? 'bg-teal-600 text-white' : 'bg-red-600 text-white') : has ? 'bg-brand-600 text-white' : 'bg-white text-gray-700'
          return (
            <button key={q.no} ref={i === state.index ? current : null} onClick={() => go(i)} aria-label={`Câu ${q.no}${has ? ', đã trả lời' : ''}`} aria-current={i === state.index} className={`h-9 w-9 shrink-0 rounded-lg text-sm ${color} ${i === state.index ? 'ring-2 ring-sun-500 ring-offset-1' : ''}`}>{q.no}</button>
          )
        })}
      </div>

      <div ref={box} className="min-h-0 flex-1 overflow-y-auto px-4 pb-4">
        <p className="mb-3 rounded-xl bg-brand-100 px-3 py-2 text-sm text-brand-800">Phần {section.partNos[question.partIndex]}. {part.guide}</p>
        {question.say && (
          <div className="flex flex-col items-center">
            <button onClick={listen} disabled={playingAll || playsLeft <= 0} className="flex min-h-[64px] w-full items-center justify-center gap-2 rounded-2xl bg-sky-600 px-4 text-lg text-white shadow-md transition active:scale-[0.98] disabled:bg-gray-500">
              {playingAll ? '🔊 Đang đọc...' : playsLeft <= 0 ? 'Đã hết lượt nghe' : `🔊 Nghe${practice ? '' : ` (còn ${playsLeft} lượt)`}`}
            </button>
            {shared && <button onClick={() => !playingAll && playAll(lines.length - 1)} disabled={playingAll} className="mt-2 min-h-[48px] w-full rounded-2xl bg-white text-base text-sky-700 shadow-sm disabled:opacity-40">🔊 Nghe câu hỏi</button>}
            {mute && !shown && <div className="mt-2 w-full rounded-2xl bg-sun-100 p-3 text-sm text-sun-700">Máy chưa đọc được tiếng Trung nên hiện lời để bạn vẫn làm được bài:<Lines text={question.say} pinyin={exam.pinyin} className="text-lg" />{question.q && <p className="text-lg text-gray-900">问：<Zh text={question.q} pinyin={exam.pinyin} /></p>}</div>}
          </div>
        )}
        <div className={question.say ? 'mt-1' : ''}>
          <ExamQuestion key={question.no} question={question} answer={answer} shown={shown} pinyin={exam.pinyin} used={used} row={orderRow(section.questions, state.answers, question)} onAnswer={choose} />
        </div>
        {practice && !shown && isHand(question) && <button onClick={check} disabled={!isAnswered(question, answer)} className="mt-3 min-h-[50px] w-full rounded-2xl bg-teal-700 text-base text-white disabled:opacity-40">Kiểm tra</button>}
        {shown && <Explain question={question} answer={answer} pinyin={exam.pinyin} onSelf={selfGrade} />}
      </div>

      <div className="flex shrink-0 gap-2 border-t border-gray-200 bg-white px-4 pb-[calc(12px_+_env(safe-area-inset-bottom))] pt-3">
        <button onClick={() => go(state.index - 1)} disabled={state.index === 0} className="min-h-[50px] flex-1 rounded-2xl bg-gray-100 text-base text-gray-800 disabled:opacity-40">← Câu trước</button>
        <button onClick={forward} className="min-h-[50px] flex-[1.4] rounded-2xl bg-brand-700 text-base text-white">{!atEnd ? 'Câu sau →' : last ? (practice ? 'Xem kết quả' : 'Nộp bài') : `Sang phần ${paper[state.section + 1].name} →`}</button>
      </div>

      {ask && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/50 px-6">
          <div className="animate-pop-in w-full rounded-3xl bg-white p-5 text-center" role="alertdialog" aria-label="Xác nhận">
            <p className="text-lg text-gray-900">{ask === 'exit' ? 'Tạm dừng bài thi?' : `Còn ${blankCount} câu chưa trả lời`}</p>
            <p className="mt-1 text-base text-gray-600">{ask === 'exit' ? 'Bài làm được giữ lại, đồng hồ dừng. Bạn quay lại làm tiếp lúc nào cũng được.' : last ? 'Nộp bài rồi thì không sửa được nữa.' : 'Sang phần sau rồi thì không quay lại phần này được.'}</p>
            <button onClick={() => setAsk(null)} className="mt-4 min-h-[50px] w-full rounded-2xl bg-brand-700 text-base text-white">Làm tiếp</button>
            <button onClick={ask === 'exit' ? onExit : nextSection} className="mt-2 min-h-[50px] w-full rounded-2xl bg-gray-100 text-base text-gray-800">{ask === 'exit' ? 'Thoát' : last ? 'Nộp luôn' : 'Sang phần sau'}</button>
          </div>
        </div>
      )}
    </div>
  )
}

const SENTENCE_MARKS = [[1, 'Đúng hết'], [0.5, 'Sai chút'], [0, 'Chưa được']]
const ESSAY_MARKS = [[1, 'Tốt'], [0.5, 'Tạm được'], [0, 'Chưa được']]

// quiet: doan van da hien phien am o cho khac nen khong lap lai. brief: ca ban dich cung da co o cau truoc.
function Explain({ question, answer, pinyin, quiet = false, brief = false, onSelf }) {
  const points = pointsOf(question, answer)
  const pending = needsSelf(question, answer)
  const { type } = question.part
  const self = isSelfGraded(question)
  const title = !isAnswered(question, answer) ? 'Chưa trả lời' : pending ? `So với ${type === 'essay' ? 'bài' : 'câu'} mẫu rồi tự chấm nhé` : points === 1 ? 'Đúng rồi! 🎉' : points > 0 ? 'Đúng một nửa' : 'Chưa đúng'
  const good = !pending && points > 0
  return (
    <div className={`animate-pop-in mt-4 rounded-2xl p-4 ${good ? 'bg-teal-100' : 'bg-gold-100'}`} role="status">
      <p className={`text-base ${good ? 'text-teal-700' : 'text-gold-700'}`}>{title}</p>
      {question.textVi && <p className="mt-1 text-base text-gray-800">{question.vi}</p>}
      {question.say && <div className="mt-1">{!brief && <Lines text={question.say} pinyin className="text-lg" />}{question.q && <p className="text-lg text-gray-900">问：<Zh text={question.q} pinyin /></p>}</div>}
      {question.part.kind === 'para' && <p className="mt-1 text-lg text-gray-900"><Zh text={question.a} pinyin /></p>}
      {question.textVi && question.text && !quiet && !brief && <div className="mt-1"><Lines text={question.done ?? question.text} pinyin className="text-lg" /></div>}
      {question.text && !question.textVi && (!pinyin || question.text.includes('___')) && <div className="mt-1"><Lines text={question.text} pinyin blank={question.text.includes('___') ? (question.o?.[0] ?? question.a) : null} blankPinyin={question.py} className="text-lg" /></div>}
      {self && <div className="mt-1 text-lg text-gray-900"><p className="text-sm text-gray-700">{type === 'essay' ? 'Bài mẫu, bài của bạn khác vẫn có thể hay:' : 'Câu mẫu, câu của bạn khác vẫn có thể đúng:'}</p>{question.a.map((s) => <p key={s}><Zh text={s} pinyin /></p>)}</div>}
      {(!question.textVi || !brief) && <p className="mt-1 text-base text-gray-800">{question.textVi ?? question.vi}</p>}
      {self && isAnswered(question, answer) && (
        <div className="mt-3">
          <p className="text-sm text-gray-800">{type === 'essay' ? `Có đủ ${question.part.min} chữ, đúng đề, câu rõ ý không?` : 'Có dùng từ đã cho, đủ ý và viết đúng chữ không?'}</p>
          <div className="mt-1.5 flex gap-2">
            {(type === 'essay' ? ESSAY_MARKS : SENTENCE_MARKS).map(([v, label]) => (
              <button key={v} onClick={() => { playPop(); onSelf(question.no, v) }} aria-pressed={answer.self === v} className={`min-h-[46px] flex-1 rounded-xl text-base ${answer.self === v ? 'bg-brand-700 text-white' : 'bg-white text-gray-800'}`}>{label}</button>
            ))}
          </div>
        </div>
      )}
      {type === 'write' && isAnswered(question, answer) && (points === 0 || answer.self === 1) && (
        <button onClick={() => { playPop(); onSelf(question.no, answer.self === 1 ? undefined : 1) }} className="mt-3 min-h-[44px] w-full rounded-xl bg-white text-base text-gray-800">{answer.self === 1 ? 'Bỏ tính đúng' : 'Mình viết đúng mà, tính đúng cho mình'}</button>
      )}
    </div>
  )
}

function ExamResult({ exam, result, onSelf, onAgain }) {
  const { paper, answers, grade, xp, mode } = result
  const [filter, setFilter] = useState('wrong')
  const questions = paper.flatMap((s) => s.questions.map((q) => ({ ...q, section: s.name })))
  const waiting = questions.filter((q) => needsSelf(q, answers[q.no]))
  const wrong = questions.filter((q) => !isRight(q, answers[q.no]))
  // Danh sach cau sai chot luc mo trang, neu khong vua tu cham xong thi cau do bien mat ngay duoi tay
  const [frozen] = useState(() => new Set(wrong.map((q) => q.no)))
  const list = filter === 'wrong' ? questions.filter((q) => frozen.has(q.no)) : questions
  const weakest = [...grade.sections].sort((a, b) => a.score - b.score)[0]
  return (
    <div className="px-4 pt-6">
      <div className={`rounded-3xl p-6 text-center text-white shadow-lg ${grade.passed ? 'bg-gradient-to-br from-brand-600 to-teal-600' : 'bg-gradient-to-br from-brand-600 to-sky-600'}`}>
        <p className="text-base">HSK{exam.hsk} · {exam.title}{mode === 'practice' ? ' · Luyện từng câu' : ''}</p>
        <p className="mt-1 text-5xl">{grade.score}<span className="text-2xl">/{grade.max}</span></p>
        <p className="mt-2 text-xl">{grade.passed ? '🎉 Đủ điểm đạt!' : `Còn ${Math.ceil(grade.max * 0.6) - grade.score} điểm nữa là đạt`}</p>
        {waiting.length > 0 && <p className="mt-1 text-base">Chưa tính {waiting.length} câu tự viết</p>}
        {xp > 0 && <p className="mt-1 text-base">+{xp} XP</p>}
      </div>
      <div className="mt-3 space-y-3 rounded-2xl bg-white p-4 shadow-sm">
        {grade.sections.map((s) => (
          <div key={s.key}>
            <p className="flex justify-between text-base text-gray-800"><span>{s.name}</span><span>{s.correct}/{s.total} câu · {s.score} điểm</span></p>
            <div className="mt-1 h-3 overflow-hidden rounded-full bg-gray-100"><div className={`h-full rounded-full ${s.score >= 60 ? 'bg-teal-600' : 'bg-sun-500'}`} style={{ width: `${s.score}%` }} /></div>
          </div>
        ))}
      </div>
      {waiting.length > 0 && (
        <button onClick={() => { setFilter('all'); setTimeout(() => document.getElementById(`cau-${waiting[0].no}`)?.scrollIntoView({ block: 'start' }), 60) }} className="mt-3 w-full rounded-2xl bg-sun-600 p-4 text-left text-base text-white">Còn {waiting.length} câu bạn tự viết chưa có điểm. Chấm luôn trước khi rời trang nhé →</button>
      )}
      {waiting.length === 0 && weakest.score < 100 && (
        <Link to={LEARN[weakest.key][0]} className="mt-3 block rounded-2xl bg-sun-100 p-4 text-base text-sun-700">Phần {weakest.name} đang thấp nhất. Luyện thêm ở {LEARN[weakest.key][1]} →</Link>
      )}

      <div className="mt-5 flex gap-2">
        {[['wrong', `Câu sai (${wrong.length})`], ['all', `Tất cả (${questions.length})`]].map(([k, label]) => (
          <button key={k} onClick={() => setFilter(k)} aria-pressed={filter === k} className={`min-h-[44px] rounded-full px-4 text-base ${filter === k ? 'bg-brand-700 text-white' : 'bg-white text-gray-800'}`}>{label}</button>
        ))}
      </div>
      {list.length === 0 && <p className="mt-4 rounded-2xl bg-teal-100 p-4 text-center text-lg text-teal-700">Không sai câu nào, giỏi quá! 🐼</p>}
      <div className="mt-3 space-y-5">
        {list.map((q, i) => {
          const brief = samePassage(list[i - 1], q)
          // Doan van dai: xem lai thi hien phien am ngay tren doan van thay vi in hai lan
          const inline = Boolean(q.textVi && q.text && !q.done)
          return (
          <section key={q.no} id={`cau-${q.no}`} className="scroll-mt-4 rounded-2xl border border-gray-200 bg-white p-3">
            <p className="mb-2 text-base text-brand-800">Câu {q.no} · {q.section}</p>
            <ExamQuestion question={q} answer={answers[q.no]} shown pinyin={exam.pinyin || inline} brief={brief && Boolean(q.textVi)} row={orderRow(questions.filter((x) => x.section === q.section), answers, q)} onAnswer={() => {}} />
            <Explain question={q} answer={answers[q.no]} pinyin={exam.pinyin} quiet={inline} brief={brief} onSelf={onSelf} />
          </section>
          )
        })}
      </div>
      <div className="mt-5 flex gap-2">
        <button onClick={onAgain} className="min-h-[50px] flex-1 rounded-2xl bg-brand-700 text-base text-white">Làm lại đề này</button>
        <Link to="/thi-thu" className="flex min-h-[50px] flex-1 items-center justify-center rounded-2xl bg-white text-base text-brand-800 shadow-sm">Đề khác</Link>
      </div>
    </div>
  )
}

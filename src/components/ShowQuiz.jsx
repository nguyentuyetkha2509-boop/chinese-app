import { useEffect, useMemo, useRef, useState } from 'react'
import { shuffle } from '../lib/quiz'
import { ANSWER_MS, playCorrect, playWrong } from '../lib/sfx'
import { speakChinese, stopSpeaking } from '../lib/tts'

// Cau hoi sau phim va sau bai hat. questions: [{ q: [han, pinyin, nghia], options: [[han, pinyin, nghia]], after }]
// Dap an dau tien la dung. after: cau day du hien ra sau khi chon (bai dien tu).
// Nghia chi hien khi nguoi hoc tu bam hoac da tra loi xong.
export default function ShowQuiz({ questions, onDone }) {
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState(null)
  const [help, setHelp] = useState(false)
  const [correct, setCorrect] = useState(0)
  const later = useRef(null)
  useEffect(() => () => { clearTimeout(later.current); stopSpeaking() }, [])
  const { q, options, after } = questions[index]
  const shown = useMemo(() => shuffle(options), [options])
  const right = options[0]

  function choose(option) {
    if (picked) return
    setPicked(option)
    if (option === right) {
      playCorrect()
      setCorrect((c) => c + 1)
    } else playWrong()
    later.current = setTimeout(() => speakChinese((after ?? right)[0]), ANSWER_MS)
  }

  function next() {
    clearTimeout(later.current)
    if (index + 1 === questions.length) return onDone(correct)
    setPicked(null)
    setHelp(false)
    setIndex(index + 1)
  }

  const open = help || picked
  const top = picked && after ? after : q
  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-y-auto rounded-t-3xl bg-canvas px-4 pb-[calc(20px_+_env(safe-area-inset-bottom))] pt-4">
      <p className="text-center text-sm text-gray-600">Câu {index + 1}/{questions.length}</p>
      <button onClick={() => speakChinese(top[0].replace(/＿+/g, '，'))} className="mt-2 rounded-2xl bg-white p-4 text-center shadow-sm">
        <span className="block text-2xl leading-snug text-gray-900" lang="zh-CN">{top[0]}</span>
        {open && top[1] && <span className="mt-1 block text-sm text-brand-700">{top[1]}</span>}
        {open && <span className="block text-sm text-gray-600">{top[2]}</span>}
      </button>
      {!open && <button onClick={() => setHelp(true)} className="mx-auto mt-2 rounded-full bg-brand-100 px-4 py-2 text-sm text-brand-700">Xem gợi ý</button>}
      <div className="mt-3 space-y-2">
        {shown.map((o) => {
          const state = !picked ? 'border-transparent bg-white' : o === right ? 'border-teal-600 bg-teal-100' : o === picked ? 'border-red-500 bg-red-100' : 'border-transparent bg-white opacity-60'
          return (
            <button key={o[0]} onClick={() => choose(o)} className={`block w-full rounded-2xl border-2 px-4 py-3 text-center shadow-sm ${state}`}>
              <span className="block text-xl leading-snug text-gray-900" lang="zh-CN">{o[0]}</span>
              {open && o[1] && <span className="block text-sm text-brand-700">{o[1]}</span>}
              {picked && o[2] && <span className="block text-sm text-gray-600">{o[2]}</span>}
            </button>
          )
        })}
      </div>
      {picked && <button onClick={next} className="mt-4 w-full shrink-0 rounded-2xl bg-brand-700 py-3 text-lg text-white">{index + 1 === questions.length ? 'Xong' : 'Câu tiếp'}</button>}
    </div>
  )
}

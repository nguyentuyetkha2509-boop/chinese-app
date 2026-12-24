import { Link } from 'react-router-dom'
import BackButton from '../components/BackButton'
import { EXAMS } from '../data/exams'
import { accentFor } from '../lib/colors'
import { countQuestions, totalMinutes } from '../lib/exam'
import { loadJSON } from '../lib/storage'
import { useScrollRestoration } from '../lib/useScrollRestoration'

export default function ExamsPage() {
  useScrollRestoration('exams')
  const results = loadJSON('examResults', {})
  const draft = loadJSON('examDraft', null)
  return (
    <div className="px-4 pt-6">
      <div className="mb-1 flex items-center gap-2">
        <BackButton />
        <h1 className="text-2xl text-brand-800">Thi thử HSK</h1>
      </div>
      <p className="mb-4 text-sm text-gray-600">Đề tự soạn, dựng theo cấu trúc HSK 3.0 mới. Làm xong app chấm điểm và giải thích từng câu.</p>
      <div className="space-y-3">
        {EXAMS.map((e, i) => {
          const r = results[e.key]
          const accent = accentFor(i)
          return (
            <Link key={e.key} to={`/thi-thu/${e.key}`} className={`animate-card-in flex items-center gap-3 rounded-2xl border-l-4 bg-white p-4 shadow-sm ${accent.leftBorder}`} style={{ animationDelay: `${i * 40}ms` }}>
              <div className="min-w-0 flex-1">
                <p className="text-lg text-gray-900">HSK{e.hsk} · {e.title}</p>
                <p className="text-sm text-gray-600">{countQuestions(e)} câu · {totalMinutes(e)} phút · {e.sections.map((s) => s.name).join(', ')}</p>
                {draft?.examKey === e.key && <p className="mt-0.5 text-sm text-sun-700">Đang làm dở, bấm để làm tiếp</p>}
              </div>
              {r?.best !== undefined && (
                <div className={`shrink-0 rounded-xl px-3 py-1.5 text-center ${r.passed ? 'bg-teal-100 text-teal-700' : 'bg-gold-100 text-gold-700'}`}>
                  <p className="text-lg leading-tight">{r.best}/{e.sections.length * 100}</p>
                  <p className="text-xs">{r.passed ? 'Đã đạt' : 'Cao nhất'}</p>
                </div>
              )}
            </Link>
          )
        })}
      </div>
    </div>
  )
}

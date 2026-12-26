import { Link, useSearchParams } from 'react-router-dom'
import BackButton from '../components/BackButton'
import { DIALOGUE_GROUPS } from '../data/dialogues'
import { isTalkReady } from '../lib/talkPath'
import { useProgress } from '../store/ProgressContext'
import { accentFor } from '../lib/colors'
import { ArrowRightIcon, CheckIcon } from '../components/Icons'
import { useScrollRestoration } from '../lib/useScrollRestoration'

export default function DialoguesPage() {
  useScrollRestoration('dialogues')
  const { completedDialogues, spokenDialogues, completedUnits } = useProgress()
  const [params, setParams] = useSearchParams()
  const group = DIALOGUE_GROUPS.find((g) => g.key === params.get('muc')) ?? DIALOGUE_GROUPS[0]
  const { items } = group
  // Muc theo bai la de tap noi nen tinh theo so doan da dong vai; hai muc kia tinh theo da nghe.
  const isPath = group.key === 'path'
  const finished = isPath ? spokenDialogues : completedDialogues
  const doneCount = items.filter((d) => finished.includes(d.key)).length
  // Trong tung nhom bai da xep tu de den kho, danh dau "Tiep theo" de biet dang nghe den dau.
  const nextKey = items.find((d) => !finished.includes(d.key) && (!isPath || isTalkReady(d, completedUnits)))?.key

  return (
    <div className="px-4 pt-6">
      <div className="mb-1 flex items-center gap-2">
        <BackButton />
        <h1 className="text-2xl text-brand-800">Hội thoại</h1>
      </div>
      <p className="mb-4 text-sm text-gray-500">
        {isPath
          ? `Học tới bài nào, tập nói đoạn đó: chỉ dùng từ bạn đã học. Đã nói ${doneCount}/${items.length}.`
          : `Xem tiếng Trung được dùng thế nào trong tình huống thật. Đã nghe ${doneCount}/${items.length}.`}
      </p>

      <div className="mb-4 grid grid-cols-2 gap-2">
        {DIALOGUE_GROUPS.map((g) => (
          <button
            key={g.key}
            onClick={() => setParams({ muc: g.key }, { replace: true })}
            aria-pressed={g === group}
            className={`rounded-xl py-2.5 text-sm ${g === group ? 'bg-brand-700 text-white' : 'bg-white text-gray-600 shadow-sm'}`}
          >
            {g.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3">
        {items.map((d, i) => {
          const accent = accentFor(i)
          const done = finished.includes(d.key)
          // Van bam vao duoc: chi nhac la chua hoc du tu, khong cam nguoi muon xem truoc
          const early = isPath && !isTalkReady(d, completedUnits)
          const isNext = !done && d.key === nextKey
          return (
            <Link
              key={d.key}
              to={`/hoi-thoai/${d.key}`}
              className={`animate-card-in relative rounded-2xl border bg-white p-4 shadow-sm ${
                isNext ? 'border-2 border-brand-500' : accent.border
              }`}
              style={{ animationDelay: `${i * 30}ms` }}
            >
              <span className="absolute left-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-gray-100 text-[10px] font-semibold text-gray-500">
                {i + 1}
              </span>
              {done && (
                <span className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-teal-500 text-white">
                  <CheckIcon width={16} height={16} />
                </span>
              )}
              <span className={`mt-4 block text-3xl ${early ? 'opacity-40' : ''}`}>{d.icon}</span>
              <p className={`mt-2 text-base ${early ? 'text-gray-500' : 'text-gray-800'}`}>{d.title}</p>
              <div className="flex items-center justify-between">
                <p className={`text-xs ${accent.text}`}>{early ? `Học xong Bài ${d.unit}` : `${d.unit ? `Bài ${d.unit}` : d.level} · ${d.lines.length} câu`}
                  {!isPath && spokenDialogues.includes(d.key) ? ' · 🎭 ✓' : ''}</p>
                {isNext && (
                  <span className="flex items-center gap-1 text-[10px] font-semibold text-brand-600">
                    <ArrowRightIcon width={18} height={18} /> Tiếp theo
                  </span>
                )}
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

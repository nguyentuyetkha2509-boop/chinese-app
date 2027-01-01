import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import BackButton from '../components/BackButton'
import { getLevel, ALL_WORDS } from '../data/levels'
import { useProgress } from '../store/ProgressContext'
import { playCelebrate } from '../lib/sfx'
import { speakChinese } from '../lib/tts'
import { XP_REWARDS } from '../lib/gamification'
import { getNextGrammar } from '../lib/curriculum'
import { splitStages, starsForAccuracy } from '../lib/lessonGame'
import CelebrationBadge from '../components/CelebrationBadge'
import { GrammarIcon } from '../components/Icons'
import SessionBar from '../components/SessionBar'
import SessionNextButton from '../components/SessionNextButton'
import StagePlayer from '../components/StagePlayer'
import WordCard from '../components/WordCard'
import { sessionTo, useSessionSteps } from '../lib/sessionPlan'

// React Router giu nguyen 1 instance component khi chi doi params (levelId/
// unitId) tren cung 1 route, khong tu remount - dieu huong thang tu bai nay sang
// bai khac se giu nguyen state cu cua bai truoc. Dat key theo levelId+unitId de
// React tu remount lai tu dau moi khi doi bai.
export default function LessonDetailPage() {
  const { levelId, unitId } = useParams()
  return <LessonDetailPageInner key={`${levelId}:${unitId}`} />
}

function LessonDetailPageInner() {
  const { levelId, unitId } = useParams()
  const level = getLevel(levelId)
  const unit = level?.units.find((u) => u.id === Number(unitId))
  const nextUnit = level?.units.find((u) => u.id === Number(unitId) + 1)
  const unitKey = `${levelId}:${unitId}`
  const { completedUnits, completedGrammar, lessonStages, markStageComplete, addXp } = useProgress()
  // Bai nay tuong ung buoc "Tu vung" cua phien. Duong dan da co san cap do/bai
  // nen khong phu thuoc vao bai khoa hom nay.
  const { active: inSession, steps } = useSessionSteps(unitKey)
  const stages = useMemo(() => (unit ? splitStages(unit.words) : []), [unit])
  const relatedGrammar = useMemo(
    () => (unit && level ? getNextGrammar(level, unit, completedGrammar) : null),
    [unit, level, completedGrammar]
  )

  // Bai da xong thi choi lai tu dau; bai dang do thi vao thang chang ke tiep.
  const [stageIndex, setStageIndex] = useState(() =>
    completedUnits.includes(unitKey) ? 0 : Math.min(lessonStages[unitKey]?.done ?? 0, Math.max(stages.length - 1, 0))
  )
  const [phase, setPhase] = useState('start') // start | play | done
  const [result, setResult] = useState(null)

  if (!level || !unit) {
    return (
      <div className="px-4 pt-6">
        <p>Không tìm thấy bài học.</p>
        <Link to="/bai-hoc" className="text-brand-600">
          Quay lại danh sách bài học
        </Link>
      </div>
    )
  }

  const pool = level.words.length > 4 ? level.words : ALL_WORDS
  const stageWords = stages[stageIndex]
  const hasNextStage = stageIndex + 1 < stages.length

  function finishStage(stats) {
    let bonus = XP_REWARDS.stageComplete
    if (!hasNextStage && !completedUnits.includes(unitKey)) bonus += XP_REWARDS.unitComplete
    addXp(bonus)
    markStageComplete(
      unitKey,
      stageIndex,
      stages.length,
      stageWords.map((w) => w.id)
    )
    setResult({ ...stats, xp: stats.xp + bonus, stars: starsForAccuracy(stats.correct, stats.total) })
    setPhase('done')
    window.scrollTo(0, 0)
    playCelebrate()
  }

  function playNextStage() {
    setStageIndex(stageIndex + 1)
    setPhase('play')
    window.scrollTo(0, 0)
  }

  return (
    <div className="px-4 pt-6">
      {/* An thanh phien khi dang choi: trong luot choi da co thanh tien do rieng */}
      {inSession && phase !== 'play' && <SessionBar steps={steps} currentKey="vocab" />}
      <div className="mb-4 flex items-center gap-2">
        <BackButton />
        <h1 className="text-xl text-brand-800">
          {level.label} · {unit.title}
        </h1>
      </div>

      {phase === 'start' && (
        <>
          <div className="rounded-3xl bg-gradient-to-br from-brand-500 via-candy-500 to-sky-500 p-5 text-center text-white shadow-lg">
            {stages.length > 1 && (
              <p className="text-sm text-white/90">
                Chặng {stageIndex + 1}/{stages.length}
              </p>
            )}
            <p className="mt-1 text-2xl">{stageWords.map((w) => w.hanzi).join(' · ')}</p>
            <p className="mt-2 text-sm text-white/90">{stageWords.length} từ mới, học đến đâu chơi đến đó</p>
            <button
              onClick={() => setPhase('play')}
              className="mt-4 w-full rounded-2xl bg-white py-3 text-lg text-brand-700 shadow-sm"
            >
              Bắt đầu chơi
            </button>
          </div>

          <p className="mb-2 mt-6 text-sm font-semibold text-gray-500">Tất cả {unit.words.length} từ của bài</p>
          {unit.intro && <p className="mb-3 text-sm text-gray-600">{unit.intro}</p>}
          <div className="space-y-2">
            {unit.words.map((word, i) => (
              <WordCard key={word.id} word={word} index={i} />
            ))}
          </div>

          {relatedGrammar && (
            // Giu co ?phien=1&bai=... khi dang trong phien de khong mat thanh tien trinh.
            <Link
              to={inSession ? sessionTo(`/ngu-phap/${relatedGrammar.key}`, unitKey) : `/ngu-phap/${relatedGrammar.key}`}
              className="mt-4 flex items-center gap-3 rounded-2xl bg-gold-100 p-3.5"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-gold-600">
                <GrammarIcon width={22} height={22} />
              </span>
              <div className="flex-1">
                <p className="text-xs text-gold-600">Ngữ pháp nên học</p>
                <p className="text-sm font-semibold text-gray-800">{relatedGrammar.title}</p>
              </div>
            </Link>
          )}
        </>
      )}

      {phase === 'play' && (
        <StagePlayer
          key={stageIndex}
          words={stageWords}
          pool={pool}
          addXp={addXp}
          onFinish={finishStage}
          onExit={() => setPhase('start')}
        />
      )}

      {phase === 'done' && result && (
        <>
          <div className="rounded-2xl bg-gradient-to-br from-brand-500 via-candy-500 to-sky-500 p-6 text-center text-white shadow-lg">
            <CelebrationBadge />
            <p className="text-4xl" role="img" aria-label={`${result.stars} trên 3 sao`}>
              {'⭐'.repeat(result.stars)}
            </p>
            <p className="mt-2 text-xl">
              {hasNextStage ? `Xong chặng ${stageIndex + 1}/${stages.length}!` : 'Xong cả bài!'}
            </p>
            <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
              <div className="rounded-lg bg-white/15 py-2">
                <p className="text-base">
                  {result.correct}/{result.total}
                </p>
                <p className="text-white/90">Đúng ngay</p>
              </div>
              <div className="rounded-lg bg-white/15 py-2">
                <p className="text-base">🔥 {result.bestCombo}</p>
                <p className="text-white/90">Liên tiếp</p>
              </div>
              <div className="rounded-lg bg-white/15 py-2">
                <p className="text-base">+{result.xp}</p>
                <p className="text-white/90">XP</p>
              </div>
            </div>

            {inSession && <SessionNextButton steps={steps} currentKey="vocab" variant="onGradient" />}
            {hasNextStage && (
              <button
                onClick={playNextStage}
                className={`mt-3 w-full rounded-xl py-3 text-base ${
                  inSession ? 'bg-white/20 text-white' : 'bg-white text-brand-700'
                }`}
              >
                Chơi tiếp chặng {stageIndex + 2} →
              </button>
            )}
            {!hasNextStage && !inSession && nextUnit && (
              <Link
                to={`/bai-hoc/${levelId}/${nextUnit.id}`}
                className="mt-4 block rounded-xl bg-white py-2.5 font-semibold text-brand-700"
              >
                Học tiếp {nextUnit.title} →
              </Link>
            )}

            <div className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-white/90">
              <Link to={`/phat-am/${levelId}/${unit.id}`} className="underline">
                Phát âm
              </Link>
              <Link to={`/viet-chu/${levelId}/${unit.id}`} className="underline">
                Viết chữ
              </Link>
              <Link to="/nuoi-gau-truc" className="underline">
                🎋 Thăm gấu trúc
              </Link>
              <Link to="/bai-hoc" className="underline">
                Danh sách bài
              </Link>
            </div>
          </div>

          {result.missed.length > 0 && (
            <section className="mt-4 rounded-2xl bg-white p-4 shadow-sm">
              <p className="mb-2 text-sm text-gray-500">Từ cần để ý thêm (chạm để nghe)</p>
              <div className="flex flex-wrap gap-2">
                {result.missed.map((w) => (
                  <button
                    key={w.id}
                    onClick={() => speakChinese(w.hanzi)}
                    className="rounded-xl bg-sun-100 px-3 py-2 text-left"
                  >
                    <span className="block text-lg text-gray-800">{w.hanzi}</span>
                    <span className="block text-xs text-gray-600">{w.meaning}</span>
                  </button>
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  )
}

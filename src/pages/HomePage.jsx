import { useState } from 'react'
import { Link } from 'react-router-dom'
import { LEVELS, ALL_WORDS } from '../data/levels'
import { useProgress } from '../store/ProgressContext'
import { useFirebaseAuth } from '../store/FirebaseSyncContext'
import { getCardStats } from '../lib/srs'
import {
  FireIcon,
  AiChatIcon,
  ArrowRightIcon,
  SpeedIcon,
  TopicIcon,
  ChatIcon,
  StoryIcon,
  GrammarIcon,
  ShuffleIcon,
  EarIcon,
  SettingsIcon,
  TrophyIcon,
  WritingCheckIcon,
  LetterIcon,
  MatchGameIcon
} from '../components/Icons'
import PandaHero from '../components/PandaHero'
import achievementPanda from '../assets/panda/achievement_panda.png'
import headerPanda from '../assets/icons-gemini/header_panda.webp'
import goalPanda from '../assets/panda/goal_panda.png'
import DailyMilestones from '../components/DailyMilestones'
import LevelCard from '../components/LevelCard'
import { DAILY_GOAL_XP, DAILY_MILESTONES } from '../lib/gamification'
import { getNextVocabCombo, getComboByUnitKey } from '../lib/curriculum'
import { BADGES, getEarnedBadgeIds } from '../lib/badges'
import { buildSessionSteps, getCurrentStep } from '../lib/sessionPlan'
import { todayKey } from '../lib/date'
import { useScrollRestoration } from '../lib/useScrollRestoration'
import HomePetCard from '../components/HomePetCard'
import HomeSeriesCard from '../components/series/HomeSeriesCard'
import CelebrationBadge from '../components/CelebrationBadge'

// Chua co anh bieu tuong rieng cho Hanh trinh va So do chu nen tam dung emoji,
// cung kich thuoc voi anh.
function emojiIcon(emoji) {
  return function EmojiIcon({ width = 28, className = '' }) {
    return (
      <span className={`inline-block leading-none ${className}`} style={{ fontSize: width * 0.9 }} aria-hidden="true">
        {emoji}
      </span>
    )
  }
}
const MapIcon = emojiIcon('🗺️')
const BrainIcon = emojiIcon('🧠')
const ExamIcon = emojiIcon('💯')
const HeadphoneIcon = emojiIcon('🎧')

// Bai hoc, On tap, Phat am, Viet chu KHONG dat o day vi da luon co o thanh duoi (BottomNav).
// Moi nhom so the chan de khong hang nao bi le; hai the ke nhau khong trung tong mau.
const CORE_CARDS = [
  {
    to: '/ngu-phap',
    icon: GrammarIcon,
    title: 'Ngữ pháp',
    className: 'bg-gradient-to-br from-brand-600 to-sky-500'
  },
  {
    to: '/hanh-trinh',
    icon: MapIcon,
    title: 'Hành trình',
    className: 'bg-gradient-to-br from-sun-500 to-candy-500'
  },
  {
    to: '/chu-de',
    icon: TopicIcon,
    title: 'Học theo chủ đề',
    className: 'bg-gradient-to-br from-emerald-500 to-teal-600'
  },
  {
    to: '/thi-thu',
    icon: ExamIcon,
    title: 'Thi thử HSK',
    className: 'bg-gradient-to-br from-sky-600 to-brand-700'
  }
]

const EXTRA_GROUPS = [
  {
    title: 'Nghe nói',
    cards: [
      { to: '/hoi-thoai', icon: ChatIcon, title: 'Hội thoại', className: 'bg-gradient-to-br from-emerald-500 to-sky-600' },
      { to: '/tro-chuyen-ai', icon: AiChatIcon, title: 'Trò chuyện AI', className: 'bg-gradient-to-br from-brand-600 to-candy-500' },
      { to: '/nghe-chep-chinh-ta', icon: EarIcon, title: 'Nghe chép chính tả', className: 'bg-gradient-to-br from-teal-500 to-sky-600' },
      { to: '/ranh-tay', icon: HeadphoneIcon, title: 'Học rảnh tay', className: 'bg-gradient-to-br from-sun-500 to-candy-600' }
    ]
  },
  {
    title: 'Đọc viết',
    cards: [
      { to: '/truyen', icon: StoryIcon, title: 'Truyện dài', className: 'bg-gradient-to-br from-brand-600 to-sky-500' },
      { to: '/thu', icon: LetterIcon, title: 'Thư gửi chính mình', className: 'bg-gradient-to-br from-candy-500 to-brand-600' },
      { to: '/so-do-chu', icon: BrainIcon, title: 'Sơ đồ chữ', className: 'bg-gradient-to-br from-emerald-500 to-teal-600' },
      { to: '/cham-bai-viet', icon: WritingCheckIcon, title: 'Chấm bài viết AI', className: 'bg-gradient-to-br from-sun-500 to-candy-600' }
    ]
  },
  {
    title: 'Trò chơi',
    cards: [
      { to: '/ghep-cap', icon: MatchGameIcon, title: 'Ghép cặp', className: 'bg-gradient-to-br from-candy-500 to-sky-500' },
      { to: '/sap-xep-cau', icon: ShuffleIcon, title: 'Sắp xếp câu', className: 'bg-gradient-to-br from-emerald-500 to-teal-600' },
      { to: '/tro-choi', icon: SpeedIcon, title: 'Đua tốc độ', className: 'bg-gradient-to-br from-brand-500 to-sky-500' },
      { to: '/bang-xep-hang', icon: TrophyIcon, title: 'Bảng xếp hạng', className: 'bg-gradient-to-br from-gold-500 to-sun-500' }
    ]
  }
]

const BADGES_PER_ROW = 4

function HomeCard({ to, icon: Icon, title, className, subtitle }) {
  return (
    <Link to={to} className={`flex min-h-[7.5rem] flex-col rounded-2xl p-4 text-white shadow-sm ${className}`}>
      <Icon width={36} height={36} className="shrink-0" />
      <p className="mt-2 text-lg leading-snug">{title}</p>
      {subtitle && <p className="text-xs text-white/85">{subtitle}</p>}
    </Link>
  )
}

// The thap cho phan luyen them: hinh ben trai, ten ben phai, khong mo ta de trang ngan lai.
function CompactCard({ to, icon: Icon, title, className }) {
  return (
    <Link to={to} className={`flex min-h-[4.5rem] items-center gap-2.5 rounded-2xl p-3 text-white shadow-sm ${className}`}>
      <Icon width={40} height={40} className="shrink-0" />
      <p className="text-base leading-snug">{title}</p>
    </Link>
  )
}

function isLevelDone(levelId, completedUnits) {
  const level = LEVELS.find((l) => l.id === levelId)
  return level.units.every((u) => completedUnits.includes(`${levelId}:${u.id}`))
}

export default function HomePage() {
  useScrollRestoration('home')
  const { srsState, completedUnits, streak, toneStats, xp, dailyXp, writingPerfectCount, completedGrammar, writingStats, reviewsToday, lessonStages, dailyCombo } =
    useProgress()
  const { nickname } = useFirebaseAuth()
  const allIds = ALL_WORDS.map((w) => w.id)
  const stats = getCardStats(allIds, srsState)
  const toneAccuracy = toneStats.total ? Math.round((toneStats.correct / toneStats.total) * 100) : null
  const [allBadges, setAllBadges] = useState(false)
  // Tien do tinh theo cap dang hoc: so voi ca 10.969 tu thi thanh gan nhu khong nhuc nhich
  const level = LEVELS.find((l) => !isLevelDone(l.id, completedUnits)) ?? LEVELS[LEVELS.length - 1]
  const levelDone = level.units.filter((u) => completedUnits.includes(`${level.id}:${u.id}`)).length
  const unitsDone = completedUnits.length

  // Cung logic combo voi TodayPlanPage: neu hom nay da khoa 1 bai muc tieu thi
  // doc lai dung bai do, chua khoa thi xem truoc bai se duoc khoa (xem ghi chu
  // chi tiet trong TodayPlanPage.jsx va lib/curriculum.js).
  //
  // getNextVocabCombo chu khong phai ban cu getCurrentCombo: bai cu chi con sot
  // phan viet chu KHONG duoc lay lam bai cua hom nay, neu khong the xem truoc
  // o day se chi vao mot bai da hoc tu hom qua.
  const freshCombo = getNextVocabCombo(LEVELS, completedUnits, completedGrammar, writingStats)
  const freshUnitKey = freshCombo ? `${freshCombo.levelId}:${freshCombo.unit.id}` : null
  const lockedUnitKey = dailyCombo.date === todayKey() ? dailyCombo.unitKey : freshUnitKey
  const todayCombo = getComboByUnitKey(LEVELS, lockedUnitKey, completedUnits, completedGrammar, writingStats)
  const currentStep = getCurrentStep(buildSessionSteps({ srsState, reviewsToday, lessonStages, combo: todayCombo }))
  const todayPlanSubtitle = currentStep ? currentStep.title : 'Hoàn thành nhiệm vụ 🎉'

  const todayXp = dailyXp.date === todayKey() ? dailyXp.amount : 0
  const nextMilestone = DAILY_MILESTONES.find((m) => todayXp < m)
  const dailyGoalDone = todayXp >= DAILY_GOAL_XP

  const earnedBadgeIds = getEarnedBadgeIds({
    streak: streak.count,
    learned: stats.learned,
    total: stats.total,
    unitsDone,
    hsk1Done: isLevelDone('hsk1', completedUnits),
    hsk2Done: isLevelDone('hsk2', completedUnits),
    hsk3Done: isLevelDone('hsk3', completedUnits),
    hsk6Done: isLevelDone('hsk6', completedUnits),
    hsk7Done: isLevelDone('hsk7', completedUnits),
    writingPerfectCount,
    toneTotal: toneStats.total,
    toneAccuracy: toneAccuracy ?? 0
  })

  // Mac dinh chi bay huy hieu da dat va vai cai ke tiep cho day hang, cho nguoi hoc thay dich gan
  const earnedBadges = BADGES.filter((b) => earnedBadgeIds.has(b.id))
  const nextBadges = BADGES.filter((b) => !earnedBadgeIds.has(b.id))
  const fill = BADGES_PER_ROW - (earnedBadges.length % BADGES_PER_ROW)
  const shownBadges = allBadges ? BADGES : [...earnedBadges, ...nextBadges.slice(0, fill)]

  function cardSubtitle(to) {
    if (to === '/ngu-phap') return 'Mẫu câu theo từng cấp'
    if (to === '/hanh-trinh') return 'Du lịch 7 nơi ở Trung Quốc'
    if (to === '/chu-de') return 'Đồ ăn, gia đình, đời sống'
    if (to === '/thi-thu') return 'Chấm điểm, giải thích từng câu'
    return null
  }

  return (
    <div className="px-4 pt-6">
      <header className="mb-4 flex items-center justify-between gap-2">
        <div>
          <p className="text-base italic text-candy-600">Chào {nickname || 'bạn'} 👋</p>
          <h1 className="flex items-center gap-1.5 text-xl text-brand-800">
            <img src={headerPanda} alt="" width={34} height={34} className="inline-block" />
            PandaChinese
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-sun-100 px-3 py-1.5 text-sun-600">
            <FireIcon width={34} height={34} />
            <span className="text-sm">{streak.count} ngày</span>
          </div>
          <Link to="/cai-dat" className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-500">
            <SettingsIcon width={36} height={36} />
          </Link>
        </div>
      </header>

      <PandaHero />

      <Link
        to="/hoc-hom-nay"
        className="mt-4 flex items-center justify-between rounded-2xl bg-brand-700 p-4 text-white shadow-md"
      >
        <div>
          <p className="text-xs text-white/80">
            {unitsDone > 0 ? 'Phiên học hôm nay' : 'Bắt đầu phiên học'}
          </p>
          <p className="text-lg font-semibold">{todayPlanSubtitle}</p>
        </div>
        <ArrowRightIcon width={32} height={32} />
      </Link>

      <HomeSeriesCard />
      <HomePetCard />

      <p className="mb-2 mt-5 text-sm font-semibold text-gray-500">Học thêm mỗi ngày</p>
      <section className="mb-6 grid grid-cols-2 gap-3">
        {CORE_CARDS.map((card) => (
          <HomeCard key={card.to} {...card} subtitle={cardSubtitle(card.to)} />
        ))}
      </section>

      <section className={`mb-5 rounded-2xl p-4 shadow-sm ${dailyGoalDone ? 'bg-teal-100' : 'bg-white'}`}>
        <div className="flex items-center justify-between">
          <p className="flex items-center gap-2 text-sm font-semibold text-gray-700">
            {dailyGoalDone ? (
              <>
                <CelebrationBadge size={44} className="shrink-0" />
                Đã đạt mục tiêu hôm nay!
              </>
            ) : (
              <>
                <img src={goalPanda} alt="" width={44} height={44} className="shrink-0" />
                Mục tiêu hôm nay
              </>
            )}
          </p>
          <span className="shrink-0 whitespace-nowrap pl-2 text-xs text-gray-500">{todayXp} XP</span>
        </div>
        <DailyMilestones xp={todayXp} />
        <p className="mt-2 text-center text-xs text-gray-600">
          {nextMilestone ? `Còn ${nextMilestone - todayXp} XP nữa là có quà cho gấu` : 'Tuyệt vời, bạn đã đạt hết mốc quà hôm nay!'}
        </p>

        <LevelCard xp={xp} />

        <div className="mt-4 flex items-center justify-between text-xs text-gray-600">
          <span>
            {level.label}: {levelDone}/{level.units.length} bài · đã học {stats.learned} từ
          </span>
          <Link to="/lo-trinh" className="shrink-0 py-1 pl-2 font-semibold text-brand-600">
            Lộ trình →
          </Link>
        </div>
        <div className="mt-1 h-2 overflow-hidden rounded-full bg-gray-200">
          <div
            className="h-full rounded-full bg-gradient-to-r from-brand-500 to-candy-500"
            style={{ width: `${(levelDone / level.units.length) * 100}%` }}
          />
        </div>
      </section>

      <section className="mb-5 rounded-2xl bg-white p-4 shadow-sm">
        <div className="mb-3 flex items-center gap-2">
          <img src={achievementPanda} alt="" className="h-11 w-11 rounded-full object-cover" />
          <p className="flex-1 text-sm text-gray-500">
            Thành tích ({earnedBadgeIds.size}/{BADGES.length})
          </p>
          <button onClick={() => setAllBadges(!allBadges)} aria-expanded={allBadges} className="min-h-11 pl-3 text-xs font-semibold text-brand-600">
            {allBadges ? 'Thu gọn' : 'Xem tất cả'}
          </button>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {shownBadges.map((b) => {
            const earned = earnedBadgeIds.has(b.id)
            return (
              <div
                key={b.id}
                title={b.desc}
                className={`flex flex-col items-center rounded-xl p-2 text-center ${
                  earned ? 'animate-pop-in bg-gradient-to-br from-sun-100 to-candy-100' : 'bg-gray-100'
                }`}
              >
                <span className={`text-2xl ${earned ? '' : 'opacity-40 grayscale'}`}>{b.icon}</span>
                {/* Truoc day ca o bi opacity-50 va chu chi 10px, nen huy hieu CHUA
                    dat gan nhu khong doc duoc ten - nguoi hoc khong biet minh can
                    lam gi de mo khoa. Chi mo bieu tuong cho thay "chua dat" la du. */}
                <p className={`mt-1 text-xs leading-tight ${earned ? 'text-gray-700' : 'text-gray-600'}`}>
                  {b.title}
                </p>
              </div>
            )
          })}
        </div>
      </section>

      {EXTRA_GROUPS.map((g) => (
        <section key={g.title} className="mb-5">
          <p className="mb-2 text-sm font-semibold text-gray-500">{g.title}</p>
          <div className="grid grid-cols-2 gap-3">
            {g.cards.map((card) => (
              <CompactCard key={card.to} {...card} />
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}

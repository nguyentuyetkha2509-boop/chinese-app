import { DAILY_MILESTONES, TRIP_MILESTONE } from '../lib/gamification'

// Moi moc mot doan rong bang nhau: neu chia theo ti le XP thi doan dau (60) chi con mot mau ngan,
// nguoi moi hoc nhin vao se thay minh chua di duoc bao nhieu.
export default function DailyMilestones({ xp }) {
  return (
    <ol className="mt-3 flex gap-1.5">
      {DAILY_MILESTONES.map((goal, i) => {
        const from = DAILY_MILESTONES[i - 1] ?? 0
        const percent = Math.max(0, Math.min(100, ((xp - from) / (goal - from)) * 100))
        const done = xp >= goal
        return (
          <li key={goal} className="flex-1 text-center" aria-label={`Mốc ${goal} XP${done ? ', đã đạt' : ''}`}>
            <span className={`block h-7 text-xl leading-7 ${done ? '' : 'opacity-40 grayscale'}`} aria-hidden="true">
              🎁{goal === TRIP_MILESTONE && '🗺️'}
            </span>
            <span className="block h-2 overflow-hidden rounded-full bg-gray-200">
              <span
                className={`block h-full rounded-full ${done ? 'bg-teal-500' : 'bg-gradient-to-r from-sun-400 to-candy-500'}`}
                style={{ width: `${percent}%` }}
              />
            </span>
            <span className={`mt-1 block text-xs ${done ? 'text-teal-700' : 'text-gray-500'}`}>{goal}</span>
          </li>
        )
      })}
    </ol>
  )
}

import { useEffect } from 'react'
import { useProgress } from '../store/ProgressContext'
import { LEVELS } from '../data/levels'
import { getNextVocabCombo, getComboByUnitKey } from '../lib/curriculum'
import { buildSessionSteps, getCurrentStep } from '../lib/sessionPlan'
import { loadJSON, saveJSON } from '../lib/storage'
import { todayKey } from '../lib/date'

const CHECK_INTERVAL_MS = 60 * 1000

// Uu tien showNotification qua Service Worker (hoat dong on dinh hon tren
// Android/PWA da cai dat), roi moi fallback ve `new Notification()` cho may
// khong co Service Worker san sang.
async function fireNotification(title, options) {
  if ('serviceWorker' in navigator) {
    try {
      const reg = await navigator.serviceWorker.ready
      await reg.showNotification(title, options)
      return
    } catch {
      // Roi qua fallback ben duoi.
    }
  }
  try {
    // eslint-disable-next-line no-new
    new Notification(title, options)
  } catch {
    // Notification API co the bi chan tuy trinh duyet/context - bo qua im lang,
    // day chi la tinh nang phu, khong duoc lam vo app.
  }
}

// Component "vo hinh" (khong render gi) - chi chay ngam kiem tra moi phut xem
// da den gio nhac va nhiem vu hom nay (on tap + combo) da xong chua, giong
// het logic o TodayPlanPage/HomePage de khong bao giờ nhac nham khi da xong roi.
export default function DailyReminder() {
  const { srsState, completedUnits, completedGrammar, writingStats, reviewsToday, lessonStages, dailyCombo } = useProgress()

  useEffect(() => {
    function check() {
      if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return
      const settings = loadJSON('dailyReminder', { enabled: false, hour: 20, minute: 0 })
      if (!settings.enabled) return

      const today = todayKey()
      if (settings.lastNotifiedDate === today) return

      const now = new Date()
      const scheduled = new Date()
      scheduled.setHours(settings.hour, settings.minute, 0, 0)
      if (now < scheduled) return

      // getNextVocabCombo chu khong phai ban cu getCurrentCombo - xem ghi chu o
      // lib/curriculum.js: bai cu chi con sot phan viet chu khong duoc lay lam
      // bai cua hom nay.
      const freshCombo = getNextVocabCombo(LEVELS, completedUnits, completedGrammar, writingStats)
      const freshUnitKey = freshCombo ? `${freshCombo.levelId}:${freshCombo.unit.id}` : null
      const lockedUnitKey = dailyCombo.date === today ? dailyCombo.unitKey : freshUnitKey
      const combo = getComboByUnitKey(LEVELS, lockedUnitKey, completedUnits, completedGrammar, writingStats)
      const step = getCurrentStep(buildSessionSteps({ srsState, reviewsToday, lessonStages, combo }))

      if (!step) {
        // Da xong nhiem vu hom nay roi thi khong lam phien nua, nhung van
        // danh dau "da kiem tra hom nay" de khoi lap lai check moi phut.
        saveJSON('dailyReminder', { ...settings, lastNotifiedDate: today })
        return
      }

      const body = step.key === 'review' ? `${step.title}, vài phút là xong.` : `Chơi một chặng ngắn: ${combo.unit.title}.`

      fireNotification('Đến giờ học tiếng Trung rồi!', {
        body,
        icon: `${import.meta.env.BASE_URL}icon-192.png`,
        tag: 'panda-daily-reminder'
      })
      saveJSON('dailyReminder', { ...settings, lastNotifiedDate: today })
    }

    check()
    const id = setInterval(check, CHECK_INTERVAL_MS)
    return () => clearInterval(id)
  }, [srsState, completedUnits, completedGrammar, writingStats, reviewsToday, lessonStages, dailyCombo])

  return null
}

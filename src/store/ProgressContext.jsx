import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { loadJSON, saveJSON } from '../lib/storage'
import { ALL_WORDS } from '../data/levels'
import { isDue, loadSrsState, saveSrsState, nextSchedule, getCardStats, reviewGoalFor } from '../lib/srs'
import { COMPLETED_UNITS_KEY, loadCompletedUnits } from '../lib/unitProgress'
import { todayKey } from '../lib/date'
import { getLevelInfo } from '../lib/gamification'
import { playCelebrate } from '../lib/sfx'

const ProgressContext = createContext(null)

const DAY_MS = 24 * 60 * 60 * 1000

function loadStreak() {
  return loadJSON('streak', { count: 0, lastDay: null })
}

export function ProgressProvider({ children }) {
  const [srsState, setSrsState] = useState(() => loadSrsState())
  const [completedUnits, setCompletedUnits] = useState(() => loadCompletedUnits(srsState))
  const [streak, setStreak] = useState(() => loadStreak())
  const [toneStats, setToneStats] = useState(() => loadJSON('toneStats', { correct: 0, total: 0 }))
  const [toneStatsByLevel, setToneStatsByLevel] = useState(() => loadJSON('toneStatsByLevel', {}))
  const [writingStats, setWritingStats] = useState(() => loadJSON('writingStats', { practiced: [] }))
  const [writingPerfectCount, setWritingPerfectCount] = useState(() => loadJSON('writingPerfectCount', 0))
  const [completedGrammar, setCompletedGrammar] = useState(() => loadJSON('completedGrammar', []))
  const [completedDialogues, setCompletedDialogues] = useState(() => loadJSON('completedDialogues', []))
  const [spokenDialogues, setSpokenDialogues] = useState(() => loadJSON('spokenDialogues', []))
  const [completedStories, setCompletedStories] = useState(() => loadJSON('completedStories', []))
  const [completedLetters, setCompletedLetters] = useState(() => loadJSON('completedLetters', []))
  const [completedTopics, setCompletedTopics] = useState(() => loadJSON('completedTopics', []))
  const [xp, setXp] = useState(() => loadJSON('xp', 0))
  const [dailyXp, setDailyXp] = useState(() => loadJSON('dailyXp', { date: todayKey(), amount: 0 }))
  const [newWordsToday, setNewWordsToday] = useState(() => loadJSON('newWordsToday', { date: todayKey(), count: 0 }))
  const [reviewsToday, setReviewsToday] = useState(() => loadJSON('reviewsToday', { date: todayKey(), count: 0 }))
  // Bai dang hoc do: { 'hsk1:3': { done: so chang da xong, date: ngay xong chang gan nhat } }
  const [lessonStages, setLessonStages] = useState(() => loadJSON('lessonStages', {}))
  const [dailyCombo, setDailyCombo] = useState(() => loadJSON('dailyCombo', { date: null, unitKey: null }))

  useEffect(() => saveSrsState(srsState), [srsState])
  useEffect(() => saveJSON(COMPLETED_UNITS_KEY, completedUnits), [completedUnits])
  useEffect(() => saveJSON('streak', streak), [streak])
  useEffect(() => saveJSON('toneStats', toneStats), [toneStats])
  useEffect(() => saveJSON('toneStatsByLevel', toneStatsByLevel), [toneStatsByLevel])
  useEffect(() => saveJSON('writingStats', writingStats), [writingStats])
  useEffect(() => saveJSON('writingPerfectCount', writingPerfectCount), [writingPerfectCount])
  useEffect(() => saveJSON('completedGrammar', completedGrammar), [completedGrammar])
  useEffect(() => saveJSON('completedDialogues', completedDialogues), [completedDialogues])
  useEffect(() => saveJSON('spokenDialogues', spokenDialogues), [spokenDialogues])
  useEffect(() => saveJSON('completedStories', completedStories), [completedStories])
  useEffect(() => saveJSON('completedLetters', completedLetters), [completedLetters])
  useEffect(() => saveJSON('completedTopics', completedTopics), [completedTopics])
  useEffect(() => saveJSON('xp', xp), [xp])
  useEffect(() => saveJSON('dailyXp', dailyXp), [dailyXp])
  useEffect(() => saveJSON('newWordsToday', newWordsToday), [newWordsToday])
  useEffect(() => saveJSON('reviewsToday', reviewsToday), [reviewsToday])
  useEffect(() => saveJSON('lessonStages', lessonStages), [lessonStages])
  useEffect(() => saveJSON('dailyCombo', dailyCombo), [dailyCombo])

  function touchStreak() {
    setStreak((prev) => {
      const today = todayKey()
      if (prev.lastDay === today) return prev
      // Phai tinh "hom qua" bang CHINH ham todayKey, khong duoc tu tinh lai bang
      // toISOString: todayKey da theo gio dia phuong, con toISOString la gio UTC,
      // hai ben lech nhau moi khi gio UTC va gio dia phuong roi vao 2 ngay khac
      // nhau (o Viet Nam la tu 00:00 den 07:00 sang) => streak bi dem sai.
      const yesterday = todayKey(new Date(Date.now() - DAY_MS))
      const count = prev.lastDay === yesterday ? prev.count + 1 : 1
      return { count, lastDay: today }
    })
  }

  function rateCard(wordId, rating) {
    touchStreak()
    // Chi dem the that su den han, luyen them o muc Tu kho khong tinh vao phien.
    if (isDue(srsState[wordId])) {
      setReviewsToday((prev) => {
        const today = todayKey()
        if (prev.date === today && prev.count > 0) return { ...prev, count: prev.count + 1 }
        const { due } = getCardStats(ALL_WORDS.map((w) => w.id), srsState)
        return { date: today, count: 1, goal: reviewGoalFor(due) }
      })
    }
    setSrsState((prev) => ({
      ...prev,
      [wordId]: nextSchedule(prev[wordId], rating)
    }))
  }

  // Dua tu vao he thong on tap ngat quang ngay khi hoc xong bai, thay vi cho
  // den khi user tinh co gap tu do trong Flashcards - dam bao tu nao da hoc
  // cung se duoc len lich on lai (due sau 1 ngay), khong bi "mo coi" mai mai.
  function seedNewCards(wordIds) {
    setSrsState((prev) => {
      let changed = false
      const next = { ...prev }
      for (const id of wordIds) {
        if (!next[id]) {
          changed = true
          next[id] = { interval: 1, ease: 2.5, reps: 1, lapses: 0, due: Date.now() + DAY_MS, updatedAt: Date.now() }
        }
      }
      return changed ? next : prev
    })
  }

  // Xong mot chang cua bai. Tu cua chang vao lich on ngay chu khong cho het bai, vi mot
  // bai co the keo dai vai ngay. Xong chang cuoi thi bai moi tinh la da hoc.
  // Choi lai chang cu chi giu chuoi ngay, khong dem trung tu moi.
  function markStageComplete(unitKey, stageIndex, stageCount, wordIds) {
    touchStreak()
    if (completedUnits.includes(unitKey)) return
    if (stageIndex < (lessonStages[unitKey]?.done ?? 0)) return
    const today = todayKey()
    const done = stageIndex + 1
    setLessonStages((prev) => ({ ...prev, [unitKey]: { done, date: today } }))
    seedNewCards(wordIds)
    setNewWordsToday((prev) => ({
      date: today,
      count: (prev.date === today ? prev.count : 0) + wordIds.length
    }))
    if (done >= stageCount) setCompletedUnits((prev) => (prev.includes(unitKey) ? prev : [...prev, unitKey]))
  }

  function recordToneAnswer(levelId, correct) {
    setToneStats((prev) => ({
      correct: prev.correct + (correct ? 1 : 0),
      total: prev.total + 1
    }))
    setToneStatsByLevel((prev) => {
      const s = prev[levelId] || { correct: 0, total: 0 }
      return {
        ...prev,
        [levelId]: { correct: s.correct + (correct ? 1 : 0), total: s.total + 1 }
      }
    })
  }

  function markGrammarComplete(key) {
    touchStreak()
    setCompletedGrammar((prev) => (prev.includes(key) ? prev : [...prev, key]))
  }

  function markDialogueComplete(key) {
    touchStreak()
    setCompletedDialogues((prev) => (prev.includes(key) ? prev : [...prev, key]))
  }

  // Dong vai ca doan. Doc duoc ca doan thi cung tinh la da nghe.
  function markDialogueSpoken(key) {
    markDialogueComplete(key)
    setSpokenDialogues((prev) => (prev.includes(key) ? prev : [...prev, key]))
  }

  function markStoryComplete(key) {
    touchStreak()
    setCompletedStories((prev) => (prev.includes(key) ? prev : [...prev, key]))
  }

  function markLetterComplete(key) {
    touchStreak()
    setCompletedLetters((prev) => (prev.includes(key) ? prev : [...prev, key]))
  }

  function markTopicComplete(key) {
    touchStreak()
    setCompletedTopics((prev) => (prev.includes(key) ? prev : [...prev, key]))
  }

  function recordWritingPractice(wordId, perfect) {
    touchStreak()
    setWritingStats((prev) =>
      prev.practiced.includes(wordId) ? prev : { practiced: [...prev.practiced, wordId] }
    )
    if (perfect) setWritingPerfectCount((c) => c + 1)
  }

  // "Khoa" combo muc tieu cua 1 ngay - chi doi khi sang ngay moi, de combo dang
  // hien thi khong tu nhien nhay sang bai khac ngay khi vua lam xong bai hom
  // nay (xem ghi chu o getNextVocabCombo trong lib/curriculum.js).
  function lockDailyCombo(unitKey) {
    setDailyCombo((prev) => {
      const today = todayKey()
      return prev.date === today ? prev : { date: today, unitKey }
    })
  }

  function addXp(amount) {
    setXp((prev) => {
      const next = prev + amount
      if (getLevelInfo(next).level > getLevelInfo(prev).level) playCelebrate()
      return next
    })
    setDailyXp((prev) => {
      const today = todayKey()
      return prev.date === today ? { date: today, amount: prev.amount + amount } : { date: today, amount }
    })
  }

  // Chuoi luu trong state chi duoc cap nhat khi hoc (touchStreak), nen neu bo hoc
  // nhieu ngay thi count van la gia tri cu. Khi doc ra phai kiem tra lastDay:
  // chi con hieu luc neu la hom nay hoac hom qua, nguoc lai chuoi da dut = 0.
  const streakCount =
    streak.lastDay === todayKey() || streak.lastDay === todayKey(new Date(Date.now() - DAY_MS)) ? streak.count : 0
  const activeStreak = useMemo(() => ({ ...streak, count: streakCount }), [streak, streakCount])

  const value = useMemo(
    () => ({
      srsState,
      completedUnits,
      streak: activeStreak,
      toneStats,
      toneStatsByLevel,
      writingStats,
      writingPerfectCount,
      completedGrammar,
      completedDialogues,
      spokenDialogues,
      completedStories,
      completedLetters,
      completedTopics,
      xp,
      dailyXp,
      newWordsToday,
      reviewsToday,
      lessonStages,
      dailyCombo,
      rateCard,
      markStageComplete,
      recordToneAnswer,
      recordWritingPractice,
      markGrammarComplete,
      markDialogueComplete,
      markDialogueSpoken,
      markStoryComplete,
      markLetterComplete,
      markTopicComplete,
      lockDailyCombo,
      addXp
    }),
    // Danh sach phu thuoc co y KHONG liet ke cac ham mark*/rateCard/addXp...: chung
    // duoc tao lai moi lan render. Phan lon dung dang setX(prev => ...); con srsState,
    // completedUnits va lessonStages ma rateCard/markStageComplete doc thang thi deu co
    // trong danh sach nen khong bi doc gia tri cu. Them cac ham vao day chi lam useMemo
    // chay lai vo ich moi lan render.
    //
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      srsState,
      completedUnits,
      activeStreak,
      toneStats,
      toneStatsByLevel,
      writingStats,
      writingPerfectCount,
      completedGrammar,
      completedDialogues,
      spokenDialogues,
      completedStories,
      completedLetters,
      completedTopics,
      xp,
      dailyXp,
      newWordsToday,
      reviewsToday,
      lessonStages,
      dailyCombo
    ]
  )

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

export function useProgress() {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgress phai dung ben trong ProgressProvider')
  return ctx
}

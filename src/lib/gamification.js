// Cap do: cap 1 can 100 XP, moi cap sau can them 5 XP nua. Truoc day cap nao cung 100 XP nen
// nguoi hoc nhieu len 4 cap mot ngay, len cap khong con dang mung.
const BASE_XP = 100
const XP_STEP = 5

export function getLevelInfo(xp) {
  let level = 1
  let xpInLevel = Math.max(0, xp)
  let xpForNext = BASE_XP
  while (xpInLevel >= xpForNext) {
    xpInLevel -= xpForNext
    level += 1
    xpForNext += XP_STEP
  }
  return { level, xpInLevel, xpForNext }
}

// Cap theo cach tinh cu: de bao cho nguoi hoc biet vi sao so cap doi, va de ghi bang xep hang
// (firestore.rules con kiem tra theo cong thuc nay).
export const oldLevelOf = (xp) => Math.floor(xp / BASE_XP) + 1

// Dat vua bang mot phien ngan (mot chang tu moi, co hoac khong co the on). Truoc day
// la 150, tuc phai lam ca ngu phap va viet chu moi dat; phien nay hai phan do la tuy
// chon nen giu 150 thi xong phien van bi bao chua dat muc tieu.
export const DAILY_GOAL_XP = 60

// Moc thuong trong ngay: moc dau la muc tieu, cac moc sau de nguoi hoc nhieu van co cai de
// huong toi. Moi moc mot hop qua cho gau, moc TRIP_MILESTONE mo them mot noi phieu luu.
export const DAILY_MILESTONES = [DAILY_GOAL_XP, 150, 300, 500]
export const TRIP_MILESTONE = 150

export const XP_REWARDS = {
  quizCorrect: 5,
  unitComplete: 30,
  stageComplete: 15,
  flashcardReview: 3,
  toneCorrect: 3,
  writingPerfect: 10,
  writingDone: 5,
  storyQuizCorrect: 5,
  storyComplete: 15,
  readAloud: 15,
  songLearned: 10,
  listenMinute: 2,
  dialogueSpoken: 20,
  caseSolved: 20,
  caseStar: 5,
  episodeWatched: 20,
  episodeStar: 5,
  letterComplete: 15,
  grammarQuizCorrect: 5,
  grammarComplete: 10,
  dictationCorrect: 5,
  memoryMatchDone: 10,
  memoryMatchStar: 5,
  journeyStation: 30,
  examDone: 40,
  examPassed: 60
}

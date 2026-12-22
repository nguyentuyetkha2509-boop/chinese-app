// He thong XP/cap do don gian: 100 XP moi cap.
const XP_PER_LEVEL = 100

export function getLevelInfo(xp) {
  const level = Math.floor(xp / XP_PER_LEVEL) + 1
  const xpInLevel = xp % XP_PER_LEVEL
  return { level, xpInLevel, xpForNext: XP_PER_LEVEL }
}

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
  letterComplete: 15,
  grammarQuizCorrect: 5,
  grammarComplete: 10,
  dictationCorrect: 5,
  memoryMatchDone: 10,
  memoryMatchStar: 5,
  journeyStation: 30
}

const PREFIX = 'hoctiengtrung:'

export function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(PREFIX + key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

// Bat len khi vua nhap tien do gop va sap tai lai trang: state cu con trong bo nho khong
// duoc ghi de len so lieu moi trong khoang cho do.
let frozen = false
let onProgressSaved = null

// Goi lai moi khi mot khoa dong bo THAT SU doi. Nghe o day thi them tinh nang moi chi can
// them vao SYNCED_KEYS; truoc day phai liet ke tung state nen gau, thi thu, chu de bi sot.
export function setProgressListener(fn) {
  onProgressSaved = fn
}

export function saveJSON(key, value) {
  if (frozen && SYNCED_KEYS.includes(key)) return
  try {
    const raw = JSON.stringify(value)
    if (localStorage.getItem(PREFIX + key) === raw) return
    localStorage.setItem(PREFIX + key, raw)
    if (SYNCED_KEYS.includes(key)) onProgressSaved?.()
  } catch {
    // localStorage day hoac bi chan - bo qua, du lieu chi mat khi reload
  }
}

// Chi TIEN DO HOC moi duoc dong bo giua cac may. Cac cai dat mang tinh rieng
// tung may (gio nhac hoc, gioi han tu moi/ngay, diem game, co da xem huong dan
// chua...) KHONG nam trong danh sach nay - neu khong, bam "Tai ve tu dam may"
// se am tham ghi de cai dat cua may dang dung bang cai dat cua may kia.
export const SYNCED_KEYS = [
  'srs',
  'completedUnitsV3',
  'streak',
  'toneStats',
  'toneStatsByLevel',
  'writingStats',
  'writingPerfectCount',
  'completedGrammar',
  'completedDialogues',
  'spokenDialogues',
  'completedStories',
  'completedLetters',
  'completedTopics',
  'xp',
  'dailyXp',
  'newWordsToday',
  'reviewsToday',
  'lessonStages',
  'dailyCombo',
  'journeyProgress',
  'pandaPet',
  'examResults',
  'seriesProgress'
]

// Xuat tien do hoc de day len dam may. Chi gom SYNCED_KEYS.
export function exportProgressData() {
  const data = {}
  for (const key of SYNCED_KEYS) {
    const raw = localStorage.getItem(PREFIX + key)
    if (raw === null) continue
    try {
      data[key] = JSON.parse(raw)
    } catch {
      // Bo qua 1 khoa bi hong con hon lam hong ca lan day len dam may.
    }
  }
  return data
}

// Nhap tien do tu dam may, goi xong PHAI tai lai trang. Loc theo SYNCED_KEYS o CA HAI chieu: ban sao luu cu
// (lo chua ca cai dat) cung khong the ghi de nguoc lai cai dat cua may nay.
export function importProgressData(data) {
  if (!data || typeof data !== 'object') throw new Error('Dữ liệu sao lưu không hợp lệ')
  for (const [key, value] of Object.entries(data)) {
    if (!SYNCED_KEYS.includes(key)) continue
    localStorage.setItem(PREFIX + key, JSON.stringify(value))
  }
  frozen = true
}

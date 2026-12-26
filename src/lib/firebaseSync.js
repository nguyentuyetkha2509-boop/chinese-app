// Doc/ghi tien do hoc len Firestore, duoi document rieng cua tung nguoi dung
// (users/{uid}/progress/data) - khop voi Firestore Rules chi cho phep chinh
// chu uid do doc/ghi.
import { doc, getDoc, runTransaction, setDoc } from 'firebase/firestore'
import { db } from './firebase'
import { exportProgressData, importProgressData, loadJSON, saveJSON } from './storage'
import { mergeProgress, sameData } from './mergeProgress'
import { COMPLETED_UNITS_KEY, deriveCompletedUnits } from './unitProgress'

// Rieng tung may: tai khoan da dong bo va ban tren may chu ma may nay da co du.
const META_KEY = 'syncMeta'

function progressDocRef(uid) {
  return doc(db, 'users', uid, 'progress', 'data')
}

// Tien do luu thanh MOT chuoi JSON. Firestore tu choi mang long trong mang (vuon cua tro
// Chu than la nhu vay) nen ghi thang doi tuong thi ca lan sao luu bi hong.
// `data` chi con xp: ban app cu chua kip cap nhat nhin vao do de biet dam may da co du lieu
// ma khong ghi de.
function pack(data, updatedAt) {
  return { updatedAt, data: { xp: data.xp ?? 0 }, json: JSON.stringify(data) }
}

function unpack(snap) {
  const raw = snap.exists() ? snap.data() : null
  if (!raw) return null
  const data = raw.json ? JSON.parse(raw.json) : raw.data
  if (!hasProgress(data)) return null
  // Ban sao tu thoi giao trinh cu chua co khoa bai da hoc moi, phai suy ra tu SRS
  if (!data[COMPLETED_UNITS_KEY] && data.srs) data[COMPLETED_UNITS_KEY] = deriveCompletedUnits(data.srs)
  return { data, updatedAt: raw.updatedAt ?? 0 }
}

export function hasProgress(data) {
  if (!data) return false
  return (data.xp ?? 0) > 0 || (data[COMPLETED_UNITS_KEY]?.length ?? 0) > 0 || Object.keys(data.srs ?? {}).length > 0
}

const setMeta = (uid, at) => saveJSON(META_KEY, { uid, at })

// Gop ban tren may chu voi ban tren may nay roi ghi ket qua len.
// Tra ve { conflict } neu du lieu tren may thuoc tai khoan khac (dien thoai dung chung):
// khong duoc tron tien do cua hai nguoi, de nguoi dung tu chon.
// Tra ve { apply } neu may nay con thieu phan cua may khac: goi apply() roi tai lai trang.
export async function syncWithFirestore(uid) {
  const meta = loadJSON(META_KEY, null)
  const otherOwner = Boolean(meta?.uid && meta.uid !== uid)
  const local = exportProgressData()
  const result = await runTransaction(db, async (tx) => {
    const remote = unpack(await tx.get(progressDocRef(uid)))
    if (!remote && !hasProgress(local)) return { merged: local, at: 0 }
    if (remote && otherOwner && hasProgress(local)) return { conflict: { remoteUpdatedAt: remote.updatedAt } }
    // May chu khong doi ke tu lan truoc thi ban o may nay la ban moi nhat, khong can gop
    const upToDate = remote && !otherOwner && meta?.at === remote.updatedAt && hasProgress(local)
    const merged = remote && !upToDate ? mergeProgress(remote.data, local) : local
    if (remote && sameData(merged, remote.data)) return { merged, at: remote.updatedAt }
    const at = Math.max(Date.now(), (remote?.updatedAt ?? 0) + 1)
    tx.set(progressDocRef(uid), pack(merged, at))
    return { merged, at }
  })
  if (result.conflict) return result
  const { merged, at } = result
  if (sameData(merged, local)) {
    setMeta(uid, at)
    return { at }
  }
  // Chua nap ve thi KHONG ghi meta: lan sau con phai gop tiep, neu khong ban thieu o may nay
  // se de len ban du tren may chu.
  return {
    at,
    apply() {
      // Trong luc cho mang nguoi hoc co the da hoc them
      importProgressData(mergeProgress(merged, exportProgressData()))
      setMeta(uid, at)
    }
  }
}

export async function pushToFirestore(uid) {
  const at = Date.now()
  await setDoc(progressDocRef(uid), pack(exportProgressData(), at))
  setMeta(uid, at)
  return at
}

export async function pullFromFirestore(uid) {
  const remote = unpack(await getDoc(progressDocRef(uid)))
  if (!remote) return null
  importProgressData(remote.data)
  setMeta(uid, remote.updatedAt)
  return remote.updatedAt
}

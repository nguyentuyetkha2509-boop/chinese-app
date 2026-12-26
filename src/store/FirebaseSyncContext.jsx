import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { onAuthStateChanged, signInWithPopup, signOut as firebaseSignOut } from 'firebase/auth'
import { auth, googleProvider } from '../lib/firebase'
import { useProgress } from './ProgressContext'
import { pushToFirestore, pullFromFirestore, syncWithFirestore } from '../lib/firebaseSync'
import { setProgressListener } from '../lib/storage'
import { getMyEntry, setNickname as saveNickname, updateMyStats } from '../lib/leaderboard'
import { oldLevelOf } from '../lib/gamification'
import { friendlyError } from '../lib/friendlyError'

const FirebaseSyncContext = createContext(null)
// Context rieng, chi chua { user, authReady } - it doi hon nhieu so voi
// status/lastSyncedAt (doi lien tuc moi lan tu dong day len dam may). Tach
// rieng de App.jsx (bao ca cay component) chi re-render khi THAT SU dang
// nhap/dang xuat, khong bi keo theo moi lan status "syncing" <-> "synced"
// nhay - truoc day gay giat lien tuc moi thao tac SAU KHI da dang nhap
// Google (vi luc do auto-push chay 4s/lan lam status doi suot).
const FirebaseAuthContext = createContext(null)

const AUTO_PUSH_DELAY_MS = 4000
// Vua mo app thi tai lai trang ngay de hien tien do moi; qua luc do nguoi hoc co the dang do bai.
const FRESH_MS = 10000
const RESUME_GAP_MS = 20000
// Trang khong co viec gi do dang, tai lai khong lam mat gi
const RELOAD_PATHS = ['/', '/cai-dat']
export const ADMIN_EMAIL = 'nguyentuyetkha2509@gmail.com'

export function FirebaseSyncProvider({ children }) {
  const progress = useProgress()
  const [user, setUser] = useState(null)
  const [authReady, setAuthReady] = useState(false)
  const [status, setStatus] = useState('idle') // idle | syncing | synced | error
  const [error, setError] = useState(null)
  const [lastSyncedAt, setLastSyncedAt] = useState(null)
  const [needsNickname, setNeedsNickname] = useState(false)
  const [nickname, setNicknameState] = useState(null)
  // Du lieu tren may thuoc tai khoan khac: { remoteUpdatedAt }, cho nguoi dung chon ban nao
  const [conflict, setConflict] = useState(null)
  const sync = useRef({ uid: null, running: null, dirty: false, pending: null, freshUntil: 0, last: 0, timer: null }).current

  useEffect(() => onAuthStateChanged(auth, (u) => {
    setUser(u)
    setAuthReady(true)
  }), [])

  // Nap phan cua may khac ve roi tai lai trang, de moi state doc lai so moi
  const applyPending = useCallback(() => {
    if (!sync.pending) return
    sync.pending()
    sync.pending = null
    window.location.reload()
  }, [sync])

  // Mot luot dong bo: gop hai chieu, khong ghi de. Luot dang chay thi dung chung.
  const syncNow = useCallback(() => {
    const uid = sync.uid
    if (!uid) return Promise.resolve()
    if (sync.running) return sync.running
    clearTimeout(sync.timer)
    sync.dirty = false
    sync.last = Date.now()
    setStatus('syncing')
    let failed = false
    sync.running = syncWithFirestore(uid)
      .then(async (res) => {
        if (sync.uid !== uid) return
        setError(null)
        setConflict(res.conflict ?? null)
        if (res.conflict) {
          setStatus('idle')
          return
        }
        setStatus('synced')
        setLastSyncedAt(Date.now())
        sync.pending = res.apply ?? null
        const path = window.location.hash.slice(1).split('?')[0] || '/'
        if (Date.now() < sync.freshUntil || RELOAD_PATHS.includes(path)) applyPending()
      })
      .catch((e) => {
        failed = true
        console.error('Không đồng bộ được:', e)
        if (sync.uid !== uid) return
        sync.dirty = true
        setError(friendlyError(e))
        setStatus('error')
      })
      .finally(() => {
        sync.running = null
        // Hoc them trong luc dang gui thi gui tiep. Dang loi thi doi co mang hoac luot hoc sau.
        if (sync.dirty && !failed) sync.timer = setTimeout(syncNow, AUTO_PUSH_DELAY_MS)
      })
    return sync.running
  }, [sync, applyPending])

  // Dang nhap (hoac mo app khi da dang nhap) la dong bo ngay
  useEffect(() => {
    sync.uid = user?.uid ?? null
    sync.pending = null
    setConflict(null)
    if (!user) return
    sync.freshUntil = Date.now() + FRESH_MS
    syncNow()
  }, [user, sync, syncNow])

  useEffect(() => {
    // Hoc gi, choi gi cung sao luu sau vai giay
    setProgressListener(() => {
      sync.dirty = true
      clearTimeout(sync.timer)
      sync.timer = setTimeout(syncNow, AUTO_PUSH_DELAY_MS)
    })
    const handleVisible = () => {
      // Roi app: gui ngay phan chua kip gui. Quay lai app: xem may khac co gi moi.
      if (document.hidden ? sync.dirty : Date.now() - sync.last > RESUME_GAP_MS) syncNow()
    }
    window.addEventListener('online', syncNow)
    document.addEventListener('visibilitychange', handleVisible)
    return () => {
      setProgressListener(null)
      clearTimeout(sync.timer)
      window.removeEventListener('online', syncNow)
      document.removeEventListener('visibilitychange', handleVisible)
    }
  }, [sync, syncNow])

  // Moi khi co phien dang nhap (dang nhap moi hoac khoi phuc tu session cu),
  // kiem tra xem da dat bi danh cho bang xep hang chua.
  useEffect(() => {
    if (!user) {
      setNeedsNickname(false)
      setNicknameState(null)
      return
    }
    // Co huy: nguoi dung co the dang xuat truoc khi doc xong, ket qua ve muon
    // khong duoc phep ghi de state cua nguoi da dang xuat.
    let cancelled = false
    getMyEntry(user.uid).then((entry) => {
      if (cancelled) return
      setNeedsNickname(!entry?.nickname)
      setNicknameState(entry?.nickname ?? null)
    }).catch((e) => {
      if (!cancelled) console.error('Không lấy được biệt danh:', e)
    })
    return () => {
      cancelled = true
    }
  }, [user])

  async function submitNickname(newNickname) {
    if (!user) return
    await saveNickname(user.uid, newNickname)
    setNeedsNickname(false)
    setNicknameState(newNickname)
    await pushLeaderboardStats()
  }

  async function pushLeaderboardStats() {
    if (!user) return
    // firestore.rules bat level khop cong thuc cu (100 XP moi cap), gui cap moi se bi tu choi
    // ca ban ghi. Noi hien thi tu tinh cap tu xp nen truong nay chi de qua luat.
    const level = oldLevelOf(progress.xp)
    await updateMyStats(user.uid, {
      xp: progress.xp,
      level,
      streak: progress.streak.count,
      wordsLearned: Object.keys(progress.srsState).length
    })
  }

  // Bang xep hang chi la so lieu tong quan, khong chua tien do chi tiet, nen
  // di rieng, khong cho viec sao luu tien do. Chi ghi khi XP local cao hon ban tren bang, de may
  // co it tien do hon khong lam tut hang cua chinh minh.
  useEffect(() => {
    if (!user || nickname === null || progress.xp === 0) return
    let cancelled = false
    const timer = setTimeout(async () => {
      try {
        const entry = await getMyEntry(user.uid)
        if (cancelled || (entry?.xp ?? 0) >= progress.xp) return
        await pushLeaderboardStats()
      } catch (e) {
        console.error('Không cập nhật được bảng xếp hạng:', e)
      }
    }, AUTO_PUSH_DELAY_MS)
    return () => {
      cancelled = true
      clearTimeout(timer)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, nickname, progress.xp])

  // Day ky luc tro "Dua toc do" len bang xep hang, tra ve diem TOT NHAT dang
  // duoc ghi nhan tren bang (khong phai diem cua may nay).
  //
  // Phai DOC ban dang luu tren may chu roi moi ghi: ky luc la thu chi duoc TANG.
  // Nguoi dung choi tren may khac (hoac xoa du lieu trinh duyet) co the dang co
  // diem thap hon ban da luu tren dam may - ghi thang len la tu lam tut hang cua
  // chinh minh. Tra ve diem tren bang de cho goi biet dung diem ma tinh thu hang:
  // may nay chua choi bao gio nhung da choi o may khac thi diem cua may nay la 0,
  // lay no ma tinh thu hang thi bao sai.
  //
  // useCallback de ham nay khong doi moi lan provider re-render (provider re-render
  // lien tuc theo trang thai dong bo). Neu doi, moi noi goi trong useEffect se
  // chay lai va goi lai Firebase lien tuc.
  const publishSpeedGameBest = useCallback(
    async (score) => {
      if (!user || !Number.isFinite(score)) return 0
      const entry = await getMyEntry(user.uid)
      const dangLuu = entry?.speedGameBest ?? 0
      if (dangLuu >= score) return dangLuu
      await updateMyStats(user.uid, { speedGameBest: score })
      return score
    },
    [user]
  )

  // Dang nhap xong thi effect theo `user` o tren tu dong bo
  async function signIn() {
    setStatus('syncing')
    setError(null)
    try {
      await signInWithPopup(auth, googleProvider)
    } catch (e) {
      const message = friendlyError(e)
      setError(message)
      setStatus('error')
      throw new Error(message)
    }
  }

  async function signOutUser() {
    // Gui not phan chua kip gui, vi dang xuat roi thi khong ghi duoc nua
    if (sync.dirty) await syncNow()
    await firebaseSignOut(auth)
    setStatus('idle')
    setError(null)
    setLastSyncedAt(null)
  }

  // Hai ham GHI DE duoi day chi dung khi nguoi dung chon ban nao luc co conflict
  async function overwrite(action, reload) {
    if (!user) return
    setStatus('syncing')
    setError(null)
    try {
      await action(user.uid)
      if (reload) {
        window.location.reload()
        return
      }
      setConflict(null)
      setLastSyncedAt(Date.now())
      setStatus('synced')
    } catch (e) {
      setError(friendlyError(e))
      setStatus('error')
    }
  }
  const pushNow = () => overwrite(pushToFirestore, false)
  const pullNow = () => overwrite(pullFromFirestore, true)

  const value = {
    user,
    authReady,
    connected: !!user,
    status,
    error,
    lastSyncedAt,
    needsNickname,
    nickname,
    isAdmin: user?.email === ADMIN_EMAIL,
    conflict,
    syncNow,
    signIn,
    signOut: signOutUser,
    pushNow,
    pullNow,
    submitNickname,
    publishSpeedGameBest
  }

  const authValue = useMemo(
    () => ({
      user,
      authReady,
      connected: !!user,
      needsNickname,
      nickname,
      isAdmin: user?.email === ADMIN_EMAIL
    }),
    [user, authReady, needsNickname, nickname]
  )

  return (
    <FirebaseAuthContext.Provider value={authValue}>
      <FirebaseSyncContext.Provider value={value}>
        <HomeWatcher onHome={applyPending} />
        {children}
      </FirebaseSyncContext.Provider>
    </FirebaseAuthContext.Provider>
  )
}

// Tach rieng de doi trang khong lam ca provider ve lai
function HomeWatcher({ onHome }) {
  const { pathname } = useLocation()
  useEffect(() => {
    if (RELOAD_PATHS.includes(pathname)) onHome()
  }, [pathname, onHome])
  return null
}

export function useFirebaseSync() {
  const ctx = useContext(FirebaseSyncContext)
  if (!ctx) throw new Error('useFirebaseSync phai dung ben trong FirebaseSyncProvider')
  return ctx
}

// Ban rut gon, on dinh cua useFirebaseSync() - dung o nhung noi chi can biet
// da dang nhap hay chua (vd. App.jsx) de tranh re-render dư thua noi tren.
export function useFirebaseAuth() {
  const ctx = useContext(FirebaseAuthContext)
  if (!ctx) throw new Error('useFirebaseAuth phai dung ben trong FirebaseSyncProvider')
  return ctx
}

import { Link } from 'react-router-dom'
import { useFirebaseSync } from '../store/FirebaseSyncContext'

// Chi hien khi viec dong bo dang KHONG chay. Truoc day no dung ma khong bao, nguoi hoc
// tuong da sao luu, toi khi doi may moi biet la khong.
export default function SyncNotice() {
  const { user, status, error, conflict, syncNow } = useFirebaseSync()
  // Mat mang thi khong bao: hoc offline van binh thuong, co mang lai la tu dong bo
  if (!user || (!conflict && (status !== 'error' || !navigator.onLine))) return null
  return (
    <div role="status" className="mx-4 mb-3 flex items-center gap-3 rounded-2xl bg-sun-100 px-4 py-3 text-sm text-gray-700">
      <p className="flex-1">
        {conflict ? 'Chưa đồng bộ: tiến độ trên máy này là của tài khoản khác.' : `Chưa đồng bộ được. ${error ?? ''}`}
      </p>
      {conflict ? (
        <Link to="/cai-dat" className="shrink-0 rounded-full bg-brand-700 px-4 py-2 text-white">Chọn</Link>
      ) : (
        <button onClick={syncNow} className="shrink-0 rounded-full bg-brand-700 px-4 py-2 text-white">Thử lại</button>
      )}
    </div>
  )
}

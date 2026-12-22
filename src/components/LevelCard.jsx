import { useState } from 'react'
import { getLevelInfo, oldLevelOf } from '../lib/gamification'
import { loadJSON, saveJSON } from '../lib/storage'

const NOTE_KEY = 'levelCurveNote'

// Bao mot lan cho nguoi da hoc tu truoc khi doi cach len cap: so cap nho di ma khong giai thich
// thi trong nhu mat tien do. Nguoi moi thi danh dau da xem luon, vi ho chua tung thay cach cu.
function needsNote(xp) {
  if (loadJSON(NOTE_KEY, null) === 'done') return false
  if (oldLevelOf(xp) !== getLevelInfo(xp).level) return true
  saveJSON(NOTE_KEY, 'done')
  return false
}

export default function LevelCard({ xp }) {
  const { level, xpInLevel, xpForNext } = getLevelInfo(xp)
  const [note, setNote] = useState(() => needsNote(xp))

  function closeNote() {
    saveJSON(NOTE_KEY, 'done')
    setNote(false)
  }

  return (
    <div className="mb-4 rounded-2xl bg-white p-3 shadow-sm">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-candy-500 text-lg font-bold text-white">
          {level}
        </span>
        <div className="flex-1">
          <div className="flex items-center justify-between text-xs text-gray-500">
            <span>Cấp {level}</span>
            <span>{xpInLevel}/{xpForNext} XP</span>
          </div>
          <div className="mt-1 h-2 overflow-hidden rounded-full bg-gray-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-brand-500 to-candy-500"
              style={{ width: `${(xpInLevel / xpForNext) * 100}%` }}
            />
          </div>
        </div>
      </div>
      {note && (
        <div className="mt-3 rounded-xl bg-brand-50 p-3 text-sm text-gray-700">
          <p>
            Cách lên cấp vừa đổi: càng lên cao càng cần nhiều XP. Cấp {oldLevelOf(xp)} cũ nay là cấp {level}. Tổng{' '}
            {xp.toLocaleString('vi-VN')} XP của bạn vẫn giữ nguyên.
          </p>
          <button onClick={closeNote} className="mt-2 rounded-full bg-brand-700 px-4 py-2 text-sm text-white">
            Mình hiểu rồi
          </button>
        </div>
      )}
    </div>
  )
}

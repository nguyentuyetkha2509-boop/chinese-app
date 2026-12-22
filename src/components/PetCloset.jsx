import { useMemo, useState } from 'react'
import { ITEMS, SLOTS } from '../data/pet'
import PandaPet from './PandaPet'
import PetScene from './PetScene'

// Hinh mau la chinh gau dang mac mon do: xem duoc that, khong phai tim emoji gan giong cho tung mon.
function Thumb({ item, stage }) {
  if (item.slot === 'room') {
    return (
      <span className="relative block h-20 overflow-hidden rounded-xl">
        <PetScene room={item.key} />
      </span>
    )
  }
  return <PandaPet worn={{ [item.slot]: item.key }} stage={stage} className="mx-auto h-20" />
}

export default function PetCloset({ pet, stage, leaves, fitting, onPick }) {
  const [slot, setSlot] = useState(SLOTS[0].key)
  const items = useMemo(() => ITEMS.filter((it) => it.slot === slot).sort((a, b) => a.cost - b.cost), [slot])

  return (
    <div>
      <div className="-mx-4 mt-2 flex gap-2 overflow-x-auto px-4 pb-1" role="group" aria-label="Ngăn tủ đồ">
        {SLOTS.map((s) => (
          <button
            key={s.key}
            onClick={() => setSlot(s.key)}
            aria-pressed={slot === s.key}
            className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm ${
              slot === s.key ? 'bg-brand-700 text-white' : 'bg-white text-gray-700'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>
      <div key={slot} className="-mx-4 mt-1 flex gap-2 overflow-x-auto px-4 pb-2">
        {items.map((it) => {
          const owned = pet.owned.includes(it.key)
          const on = pet.worn[it.slot] === it.key
          const trying = fitting?.key === it.key
          return (
            <button
              key={it.key}
              onClick={() => onPick(it)}
              aria-pressed={on || trying}
              className={`w-28 shrink-0 rounded-2xl border-2 bg-white p-2 text-center shadow-sm transition active:scale-95 ${
                trying ? 'border-sun-400' : on ? 'border-brand-500' : 'border-transparent'
              }`}
            >
              <Thumb item={it} stage={stage} />
              <span className="mt-1 block whitespace-nowrap text-base leading-tight text-gray-800">{it.hanzi}</span>
              <span className="block truncate text-xs text-brand-600">{it.pinyin}</span>
              <span className="block truncate text-xs text-gray-600">{it.meaning}</span>
              <span className={`block text-xs ${!owned && leaves < it.cost ? 'text-gray-500' : 'text-teal-700'}`}>
                {on ? 'Đang dùng' : owned ? 'Đã có' : `🎋 ${it.cost}`}
              </span>
            </button>
          )
        })}
      </div>
      <p className="text-center text-xs text-gray-500">
        Đã có {ITEMS.filter((it) => pet.owned.includes(it.key)).length}/{ITEMS.length} món · Chạm để mặc thử, thích thì mới mua
      </p>
    </div>
  )
}

import { useEffect, useMemo, useRef, useState } from 'react'
import { ITEMS, SETS, SLOTS } from '../data/pet'
import { playPop } from '../lib/sfx'
import { speakChinese } from '../lib/tts'
import PandaPet from './PandaPet'
import PetScene from './PetScene'

const ICONS = { sets: '🎁', head: '🎩', face: '👓', neck: '🧣', body: '👕', back: '🎒', hand: '🏮', pal: '🐥', room: '🏞️' }
const TABS = [{ key: 'sets', label: 'Bộ đồ' }, ...SLOTS]
const FILTERS = [
  { key: 'all', label: 'Tất cả' },
  { key: 'owned', label: 'Đã có' },
  { key: 'can', label: 'Đủ lá mua' }
]
// Phong to dung cho deo mon do, neu khong thi kinh hay vong co chi be bang hat dau tren o nho.
const ZOOM = {
  head: 'origin-top scale-[1.15]',
  face: 'origin-[50%_42%] scale-[1.65]',
  neck: 'origin-[50%_66%] scale-[1.5]',
  body: 'origin-bottom scale-[1.2]'
}
// Mau dung than hinh vua phai cho moi o giong nhau, gau lon hay be da co o tren cung.
const THUMB_STAGE = 2

function Thumb({ item }) {
  return (
    <span className="relative block h-20 overflow-hidden rounded-xl bg-brand-50">
      {item.slot === 'room' ? (
        <PetScene room={item.key} />
      ) : (
        <PandaPet worn={{ [item.slot]: item.key }} stage={THUMB_STAGE} className={`mx-auto h-full ${ZOOM[item.slot] ?? ''}`} />
      )}
    </span>
  )
}

function Card({ item, owned, on, trying, poor, onPick }) {
  return (
    <button
      onClick={() => onPick(item)}
      aria-pressed={on || trying}
      aria-label={`${item.hanzi} ${item.meaning}`}
      className={`relative min-w-0 rounded-2xl border-[3px] bg-white p-1 text-center shadow-sm transition active:scale-95 ${
        trying ? 'border-sun-400' : on ? 'border-teal-600' : 'border-transparent'
      }`}
    >
      <Thumb item={item} />
      {on && <span className="absolute right-0 top-0 flex h-6 w-6 items-center justify-center rounded-full bg-teal-700 text-sm text-white">✓</span>}
      <span className="mt-1 block truncate text-base leading-tight text-gray-800" lang="zh-CN">{item.hanzi}</span>
      <span className={`block text-xs leading-5 ${owned || poor ? 'text-gray-500' : 'text-teal-700'}`}>
        {owned ? (on ? 'Đang dùng' : 'Đã có') : `🎋 ${item.cost}`}
      </span>
    </button>
  )
}

// Mot bo: hinh gau mac ca bo ben tren, tung mon ben duoi de mua le dan.
function SetCard({ set, pet, fitting, onSet, onPick }) {
  const worn = Object.fromEntries(set.items.map((it) => [it.slot, it.key]))
  const owned = set.items.filter((it) => pet.owned.includes(it.key)).length
  const full = owned === set.items.length
  const on = set.items.every((it) => pet.worn[it.slot] === it.key)
  return (
    <section aria-label={set.meaning} className={`mb-2 rounded-2xl border-[3px] bg-white p-1.5 shadow-sm ${fitting?.key === set.key ? 'border-sun-400' : on ? 'border-teal-600' : 'border-transparent'}`}>
      <button onClick={() => onSet(set)} aria-pressed={on || fitting?.key === set.key} aria-label={`Mặc cả bộ ${set.hanzi} ${set.meaning}`} className="relative block h-36 w-full overflow-hidden rounded-xl transition active:scale-[0.98]">
        <PetScene room={worn.room} />
        <PandaPet worn={worn} stage={THUMB_STAGE} className="absolute inset-x-0 bottom-0 mx-auto h-[95%]" />
        <span className="absolute left-1.5 top-1.5 rounded-full bg-white/95 px-3 py-0.5 text-base text-gray-800" lang="zh-CN">{set.hanzi}</span>
        <span className={`absolute right-1.5 top-1.5 rounded-full px-2.5 py-1 text-xs ${full ? 'bg-teal-700 text-white' : 'bg-white/95 text-gray-700'}`}>{on ? '✓ Đang mặc' : full ? '✓ Đủ bộ' : `${owned}/${set.items.length}`}</span>
      </button>
      <div className="mt-1.5 grid grid-cols-5 gap-1">
        {set.items.map((it) => {
          const has = pet.owned.includes(it.key)
          return (
            <button key={it.key} onClick={() => onPick(it)} aria-label={`${it.hanzi} ${it.meaning}`} aria-pressed={pet.worn[it.slot] === it.key || fitting?.key === it.key} className={`min-w-0 rounded-xl border-2 ${fitting?.key === it.key ? 'border-sun-400' : 'border-transparent'}`}>
              <span className="block [&>span]:h-12"><Thumb item={it} /></span>
              <span className={`block whitespace-nowrap text-xs leading-5 ${has ? 'text-teal-700' : 'text-gray-600'}`}>{has ? '✓' : `🎋${it.cost}`}</span>
            </button>
          )
        })}
      </div>
    </section>
  )
}

// Phong thay do mo toan man hinh: gau dung yen o tren, chi luoi do ben duoi cuon,
// nen xem den mon cuoi cung van thay gau dang mac gi.
// worn la do dang hien (ke ca mon mac thu), children la hieu ung bay len cua trang gau.
export default function PetCloset({ pet, stage, worn, leaves, act, fitting, onPick, onSet, onBuy, onCancel, onExit, children }) {
  const [slot, setSlot] = useState('sets')
  const [filter, setFilter] = useState('all')
  const [last, setLast] = useState(null)
  const grid = useRef(null)
  useEffect(() => { grid.current.scrollTop = 0 }, [slot, filter])

  const count = useMemo(
    () => Object.fromEntries(SLOTS.map((s) => {
      const all = ITEMS.filter((it) => it.slot === s.key)
      return [s.key, `${all.filter((it) => pet.owned.includes(it.key)).length}/${all.length}`]
    })),
    [pet.owned]
  )
  const list = ITEMS.filter((it) => it.slot === slot).sort((a, b) => a.cost - b.cost)
  const groups = [
    { key: 'owned', label: 'Đã có', items: filter === 'can' ? [] : list.filter((it) => pet.owned.includes(it.key)) },
    { key: 'new', label: 'Chưa có', items: filter === 'owned' ? [] : list.filter((it) => !pet.owned.includes(it.key) && (filter === 'all' || it.cost <= leaves)) }
  ].filter((g) => g.items.length > 0)

  function pickSet(set) {
    setLast(set)
    onSet(set)
  }

  function pick(item) {
    setLast(item)
    onPick(item)
  }

  const price = fitting?.items
    ? fitting.items.filter((it) => !pet.owned.includes(it.key)).reduce((sum, it) => sum + it.cost, 0)
    : fitting?.cost
  const missing = fitting ? price - leaves : 0
  return (
    <div className="fixed inset-0 z-40 mx-auto flex max-w-md flex-col overflow-hidden bg-canvas pt-[calc(max(env(safe-area-inset-top),20px)_+_8px)]" role="dialog" aria-modal="true" aria-label="Tủ đồ của gấu">
      <div className="flex items-center gap-2 px-3 pb-2">
        <button onClick={onExit} aria-label="Đóng tủ đồ" className="h-11 w-11 shrink-0 rounded-full bg-white text-lg text-gray-700 shadow-sm">✕</button>
        <h2 className="min-w-0 flex-1 truncate text-xl text-brand-800">Tủ đồ</h2>
        <span className="rounded-full bg-teal-100 px-4 py-2 text-base text-teal-700" aria-label={`${leaves} lá trúc`}>🎋 {leaves}</span>
      </div>

      <div className="relative mx-3 h-[30vh] min-h-[170px] shrink-0 overflow-hidden rounded-3xl shadow-md">
        <PetScene room={worn.room} />
        <span key={act?.id} className={`absolute inset-x-0 bottom-1 block h-[92%] ${act?.trick || ''}`}>
          <PandaPet mood={act?.mood || 'happy'} stage={stage} worn={worn} className="mx-auto h-full" />
        </span>
        {last && (
          <button onClick={() => speakChinese(last.hanzi)} className="absolute left-2 top-2 z-10 max-w-[36%] rounded-2xl bg-white/95 px-2.5 py-1.5 text-center shadow-md">
            <span className="block text-lg leading-tight text-gray-800" lang="zh-CN">{last.hanzi}</span>
            <span className="block text-xs text-brand-600">{last.pinyin}</span>
            <span className="block text-xs text-gray-600">{last.meaning}</span>
          </button>
        )}
        {children}
        {fitting && (
          <div className="animate-pop-in absolute right-2 top-2 z-10 flex flex-col-reverse items-stretch gap-1.5 text-center">
            <button onClick={() => { setLast(null); onCancel() }} className="min-h-[44px] rounded-2xl bg-white px-3 text-sm text-gray-700 shadow-md">Cởi ra</button>
            {missing > 0 ? (
              <span className="rounded-2xl bg-sun-100 px-3 py-1.5 text-sm leading-tight text-sun-700 shadow-md">Thiếu<br />🎋 {missing}</span>
            ) : (
              <button onClick={onBuy} className="min-h-[44px] rounded-2xl bg-brand-700 px-3 py-1.5 text-sm leading-tight text-white shadow-md">{fitting.items ? 'Mua bộ' : 'Mua'}<br />🎋 {price}</button>
            )}
          </div>
        )}
      </div>

      <div className="mt-2 flex min-h-0 flex-1">
        <div className="w-[76px] shrink-0 overflow-y-auto pb-[calc(env(safe-area-inset-bottom)_+_8px)] pl-2" role="group" aria-label="Ngăn tủ đồ">
          {TABS.map((s) => (
            <button
              key={s.key}
              onClick={() => { playPop(); setSlot(s.key) }}
              aria-pressed={slot === s.key}
              aria-label={count[s.key] ? `${s.label}, có ${count[s.key]} món` : s.label}
              className={`relative mb-0.5 block w-full rounded-l-2xl py-1 text-center ${slot === s.key ? 'bg-brand-700 text-white' : 'text-gray-700'}`}
            >
              <span className="block text-2xl leading-6">{ICONS[s.key]}</span>
              <span className="block whitespace-nowrap text-xs leading-4">{s.label}</span>
              {pet.worn[s.key] && s.key !== 'room' && (
                <span className="absolute right-2 top-1.5 h-2.5 w-2.5 rounded-full bg-teal-500 ring-2 ring-white" aria-hidden="true" />
              )}
            </button>
          ))}
        </div>

        <div className="flex min-w-0 flex-1 flex-col rounded-tl-3xl bg-brand-100">
          {slot !== 'sets' && <div className="flex gap-1.5 px-2 pb-1 pt-2" role="group" aria-label="Lọc đồ">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                onClick={() => { playPop(); setFilter(f.key) }}
                aria-pressed={filter === f.key}
                className={`min-h-[40px] flex-1 whitespace-nowrap rounded-full px-1 text-sm ${filter === f.key ? 'bg-brand-700 text-white' : 'bg-white text-gray-700'}`}
              >
                {f.label}
              </button>
            ))}
          </div>}
          <div ref={grid} className="min-h-0 flex-1 overflow-y-auto px-2 pb-[calc(env(safe-area-inset-bottom)_+_16px)]">
            {slot === 'sets' && <div className="pt-2">{SETS.map((s) => <SetCard key={s.key} set={s} pet={pet} fitting={fitting} onSet={pickSet} onPick={pick} />)}</div>}
            {groups.map((g) => (
              <section key={g.key} aria-label={g.label}>
                {filter === 'all' && <p className="pb-1 pt-2 text-xs text-gray-600">{g.label} · {g.items.length}</p>}
                <div className={`grid gap-1.5 pt-1 ${slot === 'room' ? 'grid-cols-2' : 'grid-cols-3 [@media(max-width:350px)]:grid-cols-2'}`}>
                  {g.items.map((it) => (
                    <Card
                      key={it.key}
                      item={it}
                      owned={g.key === 'owned'}
                      on={pet.worn[it.slot] === it.key}
                      trying={fitting?.key === it.key}
                      poor={leaves < it.cost}
                      onPick={pick}
                    />
                  ))}
                </div>
              </section>
            ))}
            {slot !== 'sets' && groups.length === 0 && <p className="pt-10 text-center text-sm text-gray-600">Chưa có món nào</p>}
          </div>
        </div>
      </div>
    </div>
  )
}

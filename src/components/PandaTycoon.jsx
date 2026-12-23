import { useEffect, useRef, useState } from 'react'
import { BUILDINGS, SPECIALS, TIER_LABELS, UNHAPPY } from '../data/tycoon'
import { addMoney, bonusOf, boostOf, buy, closeDeal, collectRent, costOf, fireworks, makeDeal, maxLevel, missDeal, nextGoal, normalize, rankOf, rentOf, rollClient, SHOW_COST, streakBoost } from '../lib/tycoon'
import { playCelebrate, playCorrect, playFlip, playPop, playWrong } from '../lib/sfx'
import { speakChinese, stopSpeaking } from '../lib/tts'
import PandaPet from './PandaPet'
import City from './tycoon/City'

const FOOT = 'shrink-0 px-4 pb-[calc(12px_+_env(safe-area-inset-bottom))] pt-2'
const MAIN_BUTTON = 'w-full rounded-2xl bg-brand-700 py-3 text-lg text-white disabled:opacity-40'
const SIDE_BUTTON = 'w-full rounded-2xl bg-white py-2.5 text-base text-brand-700 shadow-sm'

const goalText = (goal, levels) => `${goal.building.name[2]}${levels[goal.building.key] ? ` cấp ${levels[goal.building.key] + 1}` : ''}`

// Mot cau tieng Trung, phien am va nghia chi hien khi duoc mo
function Say({ text, open, className = 'text-lg' }) {
  return (
    <span className="block">
      <span className={`block leading-snug ${className}`} lang="zh-CN">{text[0]}</span>
      {open && <span className="block text-sm leading-snug text-gray-600">{text[1]}<br />{text[2]}</span>}
    </span>
  )
}

function Sheet({ title, onClose, children }) {
  return (
    <div className="absolute inset-0 z-10 flex items-end bg-gray-900/50" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()} className="animate-card-in max-h-[80%] w-full overflow-y-auto rounded-t-3xl bg-canvas px-4 pb-[calc(16px_+_env(safe-area-inset-bottom))] pt-2">
        <div className="flex items-center">
          <h3 className="min-w-0 flex-1 text-lg text-brand-800">{title}</h3>
          <button onClick={onClose} aria-label="Đóng" className="-mr-2 flex h-11 w-11 shrink-0 items-center justify-center text-2xl text-gray-600">✕</button>
        </div>
        {children}
      </div>
    </div>
  )
}

function GoalBar({ state, onOpen }) {
  const goal = nextGoal(state.levels)
  if (!goal) return null
  const ready = goal.cost <= state.money
  return (
    <button onClick={() => onOpen(goal.building.key)} className={`block min-h-[44px] w-full rounded-2xl p-2.5 text-left ${ready ? 'bg-teal-100' : 'bg-white shadow-sm'}`}>
      <span className="flex items-baseline justify-between gap-2 text-sm">
        <span className={`min-w-0 truncate ${ready ? 'text-teal-700' : 'text-gray-700'}`}>{ready ? '🏗️ ' : '🎯 '}{goalText(goal, state.levels)}</span>
        <span className="shrink-0 text-gray-600">{ready ? 'Đủ tiền!' : `${state.money}/${goal.cost}万`}</span>
      </span>
      <span className="mt-1.5 block h-2.5 overflow-hidden rounded-full bg-gray-200">
        <span className={`block h-full rounded-full transition-all duration-700 ${ready ? 'bg-teal-500' : 'bg-gold-400'}`} style={{ width: `${Math.min(100, (state.money / goal.cost) * 100)}%` }} />
      </span>
    </button>
  )
}

function BuildSheet({ state, building, onBuy, onClose }) {
  const lv = state.levels[building.key]
  const cost = costOf(building, state.levels)
  const effect = (n) => building.effect?.(n) ?? `Hoa hồng mỗi khách +${building.bonus * n}%`
  return (
    <Sheet title={building.name[2]} onClose={onClose}>
      <button onClick={() => speakChinese(building.name[0])} className="flex min-h-[44px] w-full items-center gap-3 rounded-2xl bg-white p-3 text-left shadow-sm">
        <span className="min-w-0 flex-1"><span className="block text-2xl text-brand-800" lang="zh-CN">{building.name[0]}</span><span className="block text-sm text-gray-600">{building.name[1]}</span></span>
        <span aria-label="Nghe" className="text-2xl">🔊</span>
      </button>
      <p className="mt-3 text-base text-gray-800">{lv ? `Cấp ${lv}/${maxLevel(building)}` : 'Đất trống, chưa xây'}</p>
      {lv > 0 && <p className="text-sm text-gray-600">Đang có: {effect(lv)}</p>}
      {cost !== null && <p className="text-sm text-teal-700">{lv ? 'Lên cấp' : 'Xây xong'}: {effect(lv + 1)}</p>}
      {cost === null ? (
        <p className="mt-3 rounded-2xl bg-gold-100 p-3 text-center text-base text-gold-700">Đã xây cao nhất rồi 🏆</p>
      ) : (
        <button onClick={() => onBuy(building.key)} disabled={cost > state.money} className={`mt-3 ${MAIN_BUTTON}`}>
          {cost > state.money ? `Cần ${cost}万, còn thiếu ${cost - state.money}万` : `${lv ? 'Nâng cấp' : 'Mua đất và xây'} · ${cost}万`}
        </button>
      )}
    </Sheet>
  )
}

function Album({ state, onClose }) {
  return (
    <Sheet title={`Sổ khách quý ${SPECIALS.filter((s) => state.vip[s.key]).length}/${SPECIALS.length}`} onClose={onClose}>
      <div className="grid grid-cols-4 gap-2">
        {SPECIALS.map((s) => (
          <div key={s.key} className={`rounded-2xl p-2 text-center ${state.vip[s.key] ? 'bg-white shadow-sm' : 'bg-gray-200'}`}>
            <span className={`block text-4xl ${state.vip[s.key] ? '' : 'opacity-30 grayscale'}`} aria-hidden="true">{s.emoji}</span>
            <span className="mt-1 block text-xs leading-tight text-gray-700">{state.vip[s.key] ? <><span lang="zh-CN">{s.name[0]}</span><br />{s.name[2]}</> : 'Chưa gặp'}</span>
          </div>
        ))}
      </div>
      <p className="mt-3 text-sm text-gray-600">Khách quý ghé bất ngờ và trả hoa hồng gấp 2-3 lần. Khách sạn 酒店 giúp họ ghé thường hơn.</p>
      <dl className="mt-3 grid grid-cols-3 gap-2 text-center">
        {[['Khách đã chốt', state.deals], ['Chuỗi dài nhất', state.best], ['Tổng hoa hồng', `${state.total}万`]].map(([k, v]) => (
          <div key={k} className="rounded-2xl bg-white p-2 shadow-sm"><dd className="text-lg text-brand-800">{v}</dd><dt className="text-xs leading-tight text-gray-600">{k}</dt></div>
        ))}
      </dl>
    </Sheet>
  )
}

function Tag({ children, className }) {
  return <span className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs ${className}`}>{children}</span>
}

// Moi cum tu giu nguyen tren mot dong, cat giua "超市" thi nguoi moi hoc de doc nham
function Phrases({ list, mark }) {
  return list.map((x, i) => <span key={x} className="inline-block whitespace-pre">{x}{i < list.length - 1 && mark}</span>)
}

function House({ house, index, open, picked, status, onPick, onPeek }) {
  const tone = status === 'right' ? 'border-teal-500 bg-teal-100' : status === 'wrong' ? 'border-red-300 bg-red-50' : picked ? 'border-brand-600 bg-brand-100' : 'border-transparent bg-white shadow-sm'
  const words = [...house.head, ...house.body.map((b) => b.text)]
  return (
    <div data-house={index} className={`relative rounded-2xl border-2 ${tone}`}>
      <button onClick={onPick} disabled={!onPick} aria-pressed={picked} aria-label={`Căn ${index + 1}: ${words.map((w) => w[0]).join('，')}`} className="block w-full rounded-2xl py-2.5 pl-3 pr-11 text-left">
        <span className="block text-base leading-snug text-brand-800" lang="zh-CN"><Phrases list={house.head.map((x) => x[0])} mark=" · " /></span>
        <span className="mt-0.5 block text-sm leading-snug text-gray-800" lang="zh-CN"><Phrases list={house.body.map((x) => x.text[0])} mark="，" /></span>
      </button>
      {!open && <button onClick={onPeek} aria-label={`Tra phiên âm và nghĩa căn ${index + 1}`} className="absolute right-0 top-0 flex h-11 w-11 items-center justify-center text-xl">🔍</button>}
      {status === 'wrong' && (
        <div className="space-y-1.5 border-t border-red-200 px-3 py-2">
          {house.misses.map((m) => (
            <div key={m.attr} className="text-sm leading-snug">
              <p className="text-gray-700">Khách cần: <span lang="zh-CN">{m.need[0]}</span> ({m.need[2]})</p>
              <p className="text-red-600">Tin này: <span lang="zh-CN">{m.has.map((x) => x[0]).join('，')}</span> ({m.has.map((x) => x[2]).join(', ')}){m.why && ` ${m.why}`}</p>
            </div>
          ))}
        </div>
      )}
      {open && status !== 'wrong' && (
        <ul className="space-y-1 border-t border-brand-200 px-3 py-2 text-sm leading-snug">
          {words.map((w) => <li key={w[0]} className="text-gray-600"><span className="text-gray-800" lang="zh-CN">{w[0]}</span> {w[1]} · {w[2]}</li>)}
        </ul>
      )}
    </div>
  )
}

const FRESH = { stage: 'read', pick: null, tries: [], peek: [], peeked: false, paid: null, answer: null, tip: 0 }

function Deal({ deal, state, pet, stage, worn, onSave, onNext, onCity, onBuild }) {
  const [run, setRun] = useState(FRESH)
  const body = useRef(null)
  const { client } = deal
  const right = deal.houses[deal.right]
  const { bonus } = deal
  const update = (patch) => setRun((r) => ({ ...r, ...patch }))
  const over = run.stage === 'lost' || run.stage === 'won'
  const messages = [deal.hello, deal.want, ...deal.needs.map((n) => n.text), ...(deal.free ? [deal.free.text] : [])]

  // Doi man thi cuon ve dau; vua chon sai hoac vua tra loi thi cuon toi cho giai thich, vi tren
  // may nho phan do nam duoi mep man hinh
  useEffect(() => {
    const spot = run.answer !== null ? '[data-why]' : run.tries.length ? `[data-house="${run.tries.at(-1)}"]` : null
    const el = run.stage !== 'won' && spot ? body.current?.querySelector(spot) : null
    if (el) el.scrollIntoView({ block: run.answer !== null ? 'end' : 'nearest' })
    else body.current?.scrollTo?.({ top: 0 })
  }, [run.stage, run.tries, run.answer])

  function peek(key) {
    playFlip()
    update({ peek: [...run.peek, key], peeked: true })
  }

  function offer() {
    const house = deal.houses[run.pick]
    if (!house.fits) {
      playWrong()
      const tries = [...run.tries, run.pick]
      onSave(missDeal(state, house))
      update({ tries, pick: null, stage: tries.length > 1 ? 'lost' : 'read' })
      return
    }
    const paid = closeDeal(state, deal, { tries: run.tries.length, peeked: run.peeked })
    onSave(paid.state, paid.leaves, paid.xp)
    if (deal.special) playCelebrate()
    else playCorrect(paid.state.streak)
    speakChinese(deal.happy[0])
    update({ stage: 'won', paid })
  }

  function reply(i) {
    if (run.answer !== null) return
    const good = bonus.options[i].right
    const tip = good ? bonusOf(run.paid.fee.total) : 0
    if (good) {
      onSave(addMoney(state, tip))
      playCorrect(3)
    } else playWrong()
    speakChinese(bonus.options.find((o) => o.right).text[0])
    update({ answer: i, tip })
  }

  const talking = run.stage === 'bonus'
  const showNext = over || (talking && run.answer !== null)
  const goal = nextGoal(state.levels)
  const canBuild = goal && goal.cost <= state.money

  return (
    <>
      <div className="flex shrink-0 items-center gap-2 px-4 pb-1">
        <button onClick={onCity} aria-label="Về thành phố" className="-ml-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-2xl text-gray-600">✕</button>
        <Tag className="bg-sky-100 text-sky-700">{TIER_LABELS[deal.tier]}</Tag>
        {state.streak > 1 && <Tag className="bg-sun-100 text-sun-700"><span key={state.streak} className="animate-pop-in inline-block">🔥 {state.streak}</span></Tag>}
        <span className="ml-auto whitespace-nowrap text-lg text-gold-700">💰 {state.money}万</span>
      </div>

      <div ref={body} className="min-h-0 flex-1 space-y-2.5 overflow-y-auto px-4 pb-2 pt-1">
        {run.stage !== 'won' && !talking && (
          <div>
            <div className="flex items-center gap-2">
              <span className={`text-4xl leading-none ${run.tries.length ? 'pet-wiggle' : 'pet-peek'}`} key={run.tries.length} aria-hidden="true">{client.emoji}</span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-base leading-tight text-gray-800" lang="zh-CN">{client.name[0]}</span>
                {deal.special && <span className="block text-sm leading-tight text-gold-700">⭐ Khách quý, hoa hồng x{client.times}</span>}
              </span>
              <button onClick={() => speakChinese(messages.map((m) => m[0]).join(''))} aria-label="Nghe khách nói" className="flex h-11 w-11 items-center justify-center text-xl">🔊</button>
              {!run.peek.includes('msg') && <button onClick={() => peek('msg')} aria-label="Tra phiên âm và nghĩa lời khách" className="-ml-2 flex h-11 w-11 items-center justify-center text-xl">🔍</button>}
            </div>
            <div className={`mt-1 rounded-2xl rounded-tl-sm px-3 py-2.5 ${deal.special ? 'bg-gold-100 ring-2 ring-gold-400' : 'bg-white shadow-sm'}`}>
              {run.tries.length > 0 && <p className="mb-1 text-base text-red-600" lang="zh-CN">{UNHAPPY[run.tries.length - 1][0]}</p>}
              {run.peek.includes('msg')
                ? <div className="space-y-1.5">{messages.map((m) => <Say key={m[0]} text={m} open className="text-base text-gray-800" />)}</div>
                : <p className="text-lg leading-snug text-gray-800" lang="zh-CN">{messages.map((m) => m[0]).join('')}</p>}
            </div>
          </div>
        )}

        {(run.stage === 'read' || run.stage === 'lost') && (
          <div className="space-y-2" role="group" aria-label="Chọn một căn nhà">
            {run.stage === 'lost' && <p role="status" className="rounded-2xl bg-sun-100 p-3 text-sm text-sun-700">Khách hẹn dịp khác. Bạn không mất tiền. Căn hợp nhất là căn màu xanh, xem lại nhé.</p>}
            {deal.houses.map((h, i) => {
              const wrong = run.tries.includes(i)
              return (
                <House
                  key={i}
                  house={h}
                  index={i}
                  picked={run.pick === i}
                  status={wrong ? 'wrong' : run.stage === 'lost' ? 'right' : null}
                  open={run.peek.includes(i) || wrong || run.stage === 'lost'}
                  onPick={wrong || run.stage === 'lost' ? undefined : () => { playPop(); update({ pick: i }) }}
                  onPeek={() => peek(i)}
                />
              )
            })}
          </div>
        )}

        {run.stage === 'won' && (
          <div className="text-center">
            <div className="flex items-end justify-center gap-3">
              <div className="pet-jump"><PandaPet mood="love" stage={stage} worn={worn} className="h-[min(8rem,17vh)]" /></div>
              <span className="pet-jump text-6xl" aria-hidden="true">{client.emoji}</span>
            </div>
            <Say text={deal.happy} open className="text-xl text-brand-800" />
            <div className="relative mx-auto w-fit">
              <p role="status" className="animate-pop-in mt-1 text-4xl text-gold-700">+{run.paid.fee.total}万</p>
              {[-70, -30, 40, 80].map((x, i) => <span key={x} className="pet-float pointer-events-none absolute left-1/2 top-0 text-2xl" style={{ marginLeft: x, animationDelay: `${i * 0.12}s` }} aria-hidden="true">💰</span>)}
            </div>
            <ul className="mx-auto mt-2 max-w-xs text-left text-sm text-gray-600">
              {run.paid.fee.parts.map((p) => <li key={p.label} className="flex justify-between gap-2"><span>{p.label}</span><span className="whitespace-nowrap text-gray-800">+{String(Math.round(p.value * 10) / 10).replace('.', ',')}万</span></li>)}
            </ul>
            {run.paid.xp > 0 && <p className="mt-1 text-sm text-teal-700">+{run.paid.xp} XP{run.paid.leaves > 0 && ` và ${run.paid.leaves} lá trúc 🎋`}</p>}
            {run.paid.fresh && <p className="mt-2 rounded-2xl bg-gold-100 p-2 text-sm text-gold-700">⭐ {client.name[2]} đã vào sổ khách quý của {pet.name}!</p>}
            <div className="mt-3 rounded-2xl bg-white p-3 text-left shadow-sm">
              <p className="text-sm text-gray-600">Khách cần gì?</p>
              <div className="mt-1 space-y-2">{deal.needs.map((n) => <Say key={n.attr} text={n.text} open className="text-base text-gray-800" />)}</div>
            </div>
          </div>
        )}

        {talking && (
          <>
            <h3 className="text-base text-brand-800">{bonus.title} <span className="text-sm text-gold-700">(thêm {bonusOf(run.paid.fee.total)}万)</span></h3>
            {bonus.type === 'ask' && <House house={right} index={deal.right} open={run.peek.includes('house')} onPeek={() => { playFlip(); update({ peek: [...run.peek, 'house'] }) }} />}
            {bonus.owner && (
              <div className="rounded-2xl bg-gold-100 p-3">
                <p className="text-sm text-gold-700">🏠 {bonus.seller} nhắn riêng bạn · giá đăng {bonus.price.h}</p>
                <Say text={bonus.owner} open={run.answer !== null} className="text-lg text-gray-800" />
              </div>
            )}
            <div className="flex items-start gap-2">
              <span className="pet-peek text-4xl" aria-hidden="true">{client.emoji}</span>
              <div className="min-w-0 flex-1 rounded-2xl rounded-tl-sm bg-white p-3 shadow-sm"><Say text={bonus.q} open={run.answer !== null} className="text-lg text-gray-800" /></div>
            </div>
            <p className="text-sm text-gray-600">Bạn trả lời thế nào?</p>
            {bonus.options.map((o, i) => {
              const done = run.answer !== null
              const tone = done && o.right ? 'border-teal-500 bg-teal-100' : run.answer === i ? 'border-red-300 bg-red-50' : 'border-transparent bg-white shadow-sm'
              return (
                <button key={o.text[0]} onClick={() => reply(i)} disabled={done} className={`block min-h-[44px] w-full rounded-2xl border-2 p-3 text-left text-gray-800 ${tone}`}>
                  <Say text={o.text} open={done && (o.right || run.answer === i)} className="text-lg" />
                  {run.answer === i && !o.right && o.note && <span className="mt-1 block text-sm text-red-600">{o.note}</span>}
                </button>
              )
            })}
            {run.answer !== null && (
              <p role="status" data-why="" className={`rounded-2xl p-2.5 text-sm leading-snug ${run.tip ? 'bg-teal-100 text-teal-700' : 'bg-sun-100 text-sun-700'}`}>{run.tip ? `+${run.tip}万 Khéo lắm! ` : ''}{bonus.why}</p>
            )}
          </>
        )}
      </div>

      <div className={`${FOOT} space-y-2`}>
        {run.stage === 'read' && (
          <button onClick={offer} disabled={run.pick === null} className={MAIN_BUTTON}>{run.pick === null ? 'Chọn căn hợp với khách' : `就是这套！ Giới thiệu căn ${run.pick + 1}`}</button>
        )}
        {run.stage === 'won' && bonus && <button onClick={() => { playPop(); update({ stage: 'bonus' }) }} className={MAIN_BUTTON}>{bonus.title} 💬</button>}
        {showNext && !(run.stage === 'won' && bonus) && (
          <>
            {canBuild
              ? <button onClick={() => onBuild(goal.building.key)} className="block w-full truncate rounded-2xl bg-teal-600 px-3 py-2.5 text-base text-white">🏗️ Xây ngay: {goalText(goal, state.levels)}</button>
              : <GoalBar state={state} onOpen={onBuild} />}
            <button onClick={onNext} className={MAIN_BUTTON}>Khách tiếp theo →</button>
          </>
        )}
      </div>
    </>
  )
}

// saved: tien trinh da luu hoac null. onSave(next, leaves, xp) luu va thuong trong mot lan goi.
export default function PandaTycoon({ pet, stage, worn, saved, onSave, onExit }) {
  const [state, setState] = useState(() => normalize(saved))
  const [deal, setDeal] = useState(null)
  const [sheet, setSheet] = useState(null)
  const [grown, setGrown] = useState(null)
  const [note, setNote] = useState(null)
  const [party, setParty] = useState(false)
  const timer = useRef(null)

  useEffect(() => () => { clearTimeout(timer.current); stopSpeaking() }, [])

  function save(next, leaves = 0, xp = 0) {
    setState(next)
    onSave(next, leaves, xp)
  }

  function serve() {
    playPop()
    stopSpeaking()
    setNote(null)
    setGrown(null)
    setDeal((old) => ({ id: (old?.id ?? 0) + 1, order: makeDeal({ ...rollClient(state), weak: state.weak, avoid: old?.order.client.emoji }) }))
  }

  function toCity(openKey = null) {
    playPop()
    stopSpeaking()
    setDeal(null)
    setSheet(openKey)
  }

  function build(key) {
    const next = buy(state, key)
    if (!next) return
    const b = BUILDINGS.find((x) => x.key === key)
    save(next)
    setSheet(null)
    setGrown(key)
    playCelebrate()
    speakChinese(b.name[0])
    setNote({ head: `恭喜！${b.name[0]}`, text: key === 'office' ? `${b.name[2]} cấp ${next.levels[key]}. Mở khách ${TIER_LABELS[next.levels[key]]}!` : `${b.name[2]} cấp ${next.levels[key]} đã xây xong!` })
  }

  function rent() {
    const got = collectRent(state)
    if (!got) return
    playCorrect(2)
    save(got.state)
    setNote({ head: `+${got.amount}万 房租`, text: 'Tiền thuê nhà hôm nay đã vào túi. Mai lại có.' })
  }

  function show() {
    const next = fireworks(state)
    if (!next) return
    save(next)
    playCelebrate()
    setParty(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setParty(false), 7000)
  }

  const rank = rankOf(state.total)
  const rentReady = state.rentDay !== state.day && rentOf(state.levels) > 0
  const boost = streakBoost(state.streak) + boostOf(state.levels)
  const finished = !nextGoal(state.levels)
  // Cu 5 khach thi troi doi mau mot lan: thanh pho co sang, chieu, dem
  const phase = party ? 2 : Math.floor(state.deals / 5) % 3

  return (
    <div className="fixed inset-0 z-40 mx-auto flex max-w-md flex-col bg-canvas pt-[calc(8px_+_env(safe-area-inset-top))]" role="dialog" aria-label="Trùm nhà đất Thượng Hải">
      {deal ? (
        <Deal key={deal.id} deal={deal.order} state={state} pet={pet} stage={stage} worn={worn} onSave={save} onNext={serve} onCity={() => toCity()} onBuild={toCity} />
      ) : (
        <>
          <div className="flex shrink-0 items-center gap-1 px-4 pb-1">
            <button onClick={onExit} aria-label="Rời thành phố" className="-ml-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-2xl text-gray-600">✕</button>
            <div className="min-w-0 flex-1">
              <h2 className="truncate text-base leading-tight text-brand-800"><span lang="zh-CN">{rank[1]}</span></h2>
              <p className="truncate text-xs text-gray-600">{rank[2]}{state.streak > 1 && ` · 🔥 ${state.streak}`}</p>
            </div>
            <span key={state.money} className="animate-pop-in whitespace-nowrap text-lg text-gold-700">💰 {state.money}万</span>
            <button onClick={() => { playPop(); setSheet('album') }} aria-label="Sổ khách quý" className="-mr-2 flex h-11 w-11 shrink-0 items-center justify-center text-2xl">📇</button>
          </div>
          <div className="relative flex min-h-0 flex-1 flex-col">
            <City levels={state.levels} money={state.money} phase={phase} grown={grown} party={party} onPick={(key) => { playPop(); setSheet(key) }} />
            {note && (
              <div key={note.head} role="status" className="animate-pop-in pointer-events-none absolute inset-x-4 top-2 rounded-2xl bg-white/95 p-2.5 text-center shadow-lg">
                <p className="text-lg leading-tight text-brand-800" lang="zh-CN">{note.head}</p>
                <p className="text-sm leading-snug text-gray-700">{note.text}</p>
              </div>
            )}
            {rentReady && !note && <button onClick={rent} className="pet-bubble absolute right-3 top-2 min-h-[44px] rounded-full bg-gold-400 px-4 text-sm text-gray-800 shadow-lg">🧧 Thu tiền thuê +{rentOf(state.levels)}万</button>}
          </div>
          <div className={`${FOOT} space-y-2`}>
            <div className="flex items-end gap-2">
              <PandaPet mood={note ? 'love' : 'happy'} stage={stage} worn={worn} className="h-16 shrink-0" />
              <div className="min-w-0 flex-1">
                {state.deals === 0
                  ? <p className="text-sm leading-snug text-gray-700">Khách nhắn bằng tiếng Trung. Đọc kỹ, chọn đúng căn nhà, lấy hoa hồng để xây thành phố nhé.</p>
                  : finished
                    ? <button onClick={show} disabled={state.money < SHOW_COST} className={`${SIDE_BUTTON} disabled:opacity-60`}>🎆 放烟花 Bắn pháo hoa · {SHOW_COST}万</button>
                    : <GoalBar state={state} onOpen={(key) => { playPop(); setSheet(key) }} />}
              </div>
            </div>
            <button onClick={serve} className={MAIN_BUTTON}>迎接客人 Đón khách{boost > 0 && <span className="text-sm opacity-90"> (+{boost}%)</span>}</button>
          </div>
          {sheet === 'album' && <Album state={state} onClose={() => setSheet(null)} />}
          {sheet && sheet !== 'album' && <BuildSheet state={state} building={BUILDINGS.find((b) => b.key === sheet)} onBuy={build} onClose={() => setSheet(null)} />}
        </>
      )}
    </div>
  )
}

import { useEffect, useState } from 'react'
import { ALL_GEAR, GOODS, STAGES, THANKS, WRONGS } from '../data/shop'
import { billOf, buyGoal, checkBasket, goodsOf, isKnown, makeChange, makeClient, makeNews, nextGoal, normalize, serveClient, SHIFT, whyWrong } from '../lib/shop'
import { playCelebrate, playCorrect, playFlip, playPop, playWrong } from '../lib/sfx'
import { speakChinese, stopSpeaking } from '../lib/tts'
import PandaPet from './PandaPet'
import Storefront from './shop/Storefront'

const FOOT = 'shrink-0 space-y-2 px-4 pb-[calc(12px_+_env(safe-area-inset-bottom))] pt-2'
const MAIN_BUTTON = 'w-full rounded-2xl bg-brand-700 py-3 text-lg text-white disabled:opacity-40'
const pickOf = (list) => list[Math.floor(Math.random() * list.length)]

// Cau tieng Trung: cham de nghe, phien am va nghia chi hien khi mo
function Say({ text, open, className = 'text-xl' }) {
  return (
    <>
      <span className={`block leading-snug text-gray-900 ${className}`} lang="zh-CN">{text[0]}</span>
      {open && <span className="mt-0.5 block text-sm leading-snug text-gray-600"><span className="text-brand-700">{text[1]}</span><br />{text[2]}</span>}
    </>
  )
}

function Bar({ left, onLeft, label, title, sub, money }) {
  return (
    <div className="flex shrink-0 items-center gap-1 px-4 pb-1">
      <button onClick={onLeft} aria-label={label} className="-ml-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-2xl text-gray-600">{left}</button>
      <div className="min-w-0 flex-1">
        <h2 className="truncate text-base leading-tight text-brand-800">{title}</h2>
        <p className="truncate text-xs text-gray-600">{sub}</p>
      </div>
      <span key={money} className="animate-pop-in whitespace-nowrap text-lg text-gold-700">💰 {money}元</span>
    </div>
  )
}

function Goal({ state, onBuy }) {
  const goal = nextGoal(state)
  const ready = state.money >= goal.cost
  const what = goal.kind === 'stage' ? `Lên ${goal.name[2]}` : goal.name[2]
  if (ready) return <button onClick={onBuy} className="pet-bubble w-full truncate rounded-2xl bg-teal-600 px-3 py-3 text-sm text-white">{goal.emoji} {what} · {goal.cost}元</button>
  return (
    <div className="rounded-2xl bg-white p-2.5 shadow-sm">
      <p className="flex items-baseline justify-between gap-2 text-sm"><span className="min-w-0 truncate text-gray-700">🎯 {what}</span><span className="shrink-0 text-gray-600">{state.money}/{goal.cost}元</span></p>
      <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-gray-200"><div className="h-full rounded-full bg-gold-400 transition-all duration-700" style={{ width: `${(state.money / goal.cost) * 100}%` }} /></div>
    </div>
  )
}

// Lo trinh 5 chang, chang hien tai co so ke da mua
function Road({ state }) {
  return (
    <ol className="flex gap-1" aria-label="Lộ trình lớn lên của tiệm">
      {STAGES.map((s, i) => {
        const have = s.gear.filter((g) => state.gear.includes(g.key)).length
        return (
          <li key={s.key} aria-current={i === state.stage ? 'step' : undefined} className={`min-w-0 flex-1 rounded-xl px-0.5 py-1.5 text-center ${i === state.stage ? 'bg-brand-700 text-white' : i < state.stage ? 'bg-teal-100 text-teal-700' : 'bg-white text-gray-600'}`}>
            <span className="block text-lg leading-none">{['🛖', '🏪', '🌙', '🛒', '🏬'][i]}</span>
            <span className="mt-1 block truncate text-xs leading-tight" lang="zh-CN">{['小卖部', '便利店', '24小时', '超市', '大超市'][i]}</span>
            <span className="block text-xs leading-tight">{i < state.stage ? '✓' : i === state.stage ? `${have}/3 kệ` : s.level}</span>
          </li>
        )
      })}
    </ol>
  )
}

function News({ state, last, onDone, onBack }) {
  const [news] = useState(() => makeNews(state, last))
  const [pick, setPick] = useState(null)
  const [open, setOpen] = useState(false)
  const right = pick && news.ok.includes(pick)
  return (
    <>
      <Bar left="✕" onLeft={onBack} label="Về cửa tiệm" title="早上的消息 · Tin buổi sáng" sub="Đọc tin, đoán món hôm nay bán chạy" money={state.money} />
      <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-2">
        <button onClick={() => { speakChinese(news.say[0]); setOpen(true) }} className="mt-1 block w-full rounded-2xl bg-gold-100 p-4 text-left">
          <span className="block text-3xl">{news.icon}</span>
          <Say text={news.say} open={open || pick} className="mt-1 text-2xl" />
          {!open && !pick && <span className="mt-2 block text-sm text-gold-700">🔊 Chạm để nghe và xem nghĩa</span>}
        </button>
        <p className="mt-4 text-base text-gray-800">Bày món nào ra trước cửa?</p>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {news.options.map((k) => {
            const ok = news.ok.includes(k)
            const tone = !pick ? 'bg-white' : ok ? 'bg-teal-100 ring-2 ring-teal-500' : k === pick ? 'bg-red-100 ring-2 ring-red-400' : 'bg-white opacity-50'
            return (
              <button key={k} disabled={Boolean(pick)} onClick={() => { setPick(k); if (ok) playCorrect(1); else playWrong(); speakChinese(GOODS[k].h) }} className={`rounded-2xl p-3 text-center shadow-sm ${tone}`}>
                <span className="block text-4xl">{GOODS[k].emoji}</span>
                <span className="mt-1 block text-lg leading-tight" lang="zh-CN">{GOODS[k].h}</span>
                {pick && <span className="block text-xs text-gray-600">{GOODS[k].p} · {GOODS[k].v}</span>}
              </button>
            )
          })}
        </div>
        {pick && <p role="status" className={`mt-3 rounded-2xl p-3 text-center text-base ${right ? 'bg-teal-100 text-teal-700' : 'bg-white text-gray-700'}`}>{right ? 'Chuẩn quá! Hôm nay mỗi khách trả thêm 30%.' : `Hôm nay ${GOODS[news.good].v} mới bán chạy. Không sao, vẫn mở cửa thôi!`}</p>}
      </div>
      <div className={FOOT}><button onClick={() => onDone(Boolean(right), news.say[0])} disabled={!pick} className={MAIN_BUTTON}>开门！ Mở cửa đón khách</button></div>
    </>
  )
}

function Serve({ order, state, special, index, pet, stage, worn, onSave, onNext, onQuit }) {
  const [basket, setBasket] = useState({})
  const [open, setOpen] = useState(false)
  const [names, setNames] = useState(false)
  const [tries, setTries] = useState(0)
  const [reply, setReply] = useState(null)
  const [change, setChange] = useState(null)
  const [paid, setPaid] = useState(null)
  const [result, setResult] = useState(null)
  const [thanks] = useState(() => pickOf(THANKS))
  const count = Object.values(basket).reduce((a, b) => a + b, 0)
  // Sai hai lan thi hien so dung ngay tren ke, khong de nguoi choi ket mai mot khach
  const reveal = tries > 1
  const chosen = (k) => (order.any ? order.any[0] === k ? 1 : 0 : order.need?.[k] ?? 0)

  function add(k, n) {
    if (result || change) return
    playPop()
    setReply(null)
    setBasket((b) => ({ ...b, [k]: Math.min(9, Math.max(0, (b[k] ?? 0) + n)) }))
  }

  function finish(changeRight) {
    const got = serveClient(state, order, basket, { tries, peeked: open || names, change: changeRight, special })
    onSave(got.state, got.leaves, got.xp)
    setResult(got)
    playCorrect(Math.min(got.state.streak, 8))
    speakChinese(thanks[0])
  }

  function miss(hint) {
    playWrong()
    setTries(tries + 1)
    setReply({ say: pickOf(WRONGS), hint })
  }

  function hand() {
    if (!checkBasket(order, basket)) return miss(whyWrong(order, basket))
    setReply(null)
    // Khoang mot nua so khach tra tien mat, de luyen doc so ma khong cham nhip
    const cash = tries === 0 && Math.random() < 0.55 ? makeChange(billOf(order, basket)) : null
    if (!cash) return finish(null)
    playFlip()
    speakChinese(cash.say[0])
    setChange(cash)
  }

  function giveBack(o) {
    if (paid !== null) return
    setPaid(o.n)
    finish(o.n === change.back)
  }

  const fee = result?.fee
  return (
    <>
      <Bar left="✕" onLeft={onQuit} label="Đóng cửa tiệm" title={`Khách ${index + 1}/${SHIFT}${state.streak > 1 ? ` · 🔥 ${state.streak}` : ''}`} sub={special ? 'Món hot +30%' : STAGES[state.stage].name[2]} money={state.money} />
      <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-2">
        <div className="flex items-start gap-2">
          <div className="w-16 shrink-0 text-center"><span className="animate-pop-in block text-5xl leading-tight">{order.face}</span><span className="block text-xs leading-tight text-gray-600" lang="zh-CN">{order.name[0]}</span></div>
          <button onClick={() => { speakChinese(result ? thanks[0] : change ? change.say[0] : order.hello[0] + order.say[0]); if (!result) setOpen(true) }} className="min-w-0 flex-1 rounded-2xl rounded-tl-none bg-white p-3 text-left shadow-sm">
            {result
              ? <Say text={thanks} open />
              : change
                ? <Say text={change.say} open={open} />
                : <><span className="block text-sm text-gray-600" lang="zh-CN">{order.hello[0]}</span><Say text={order.say} open={open} />{!open && <span className="mt-1 block text-xs text-brand-700">🔊 Nghe, xem nghĩa (mất boa)</span>}</>}
          </button>
        </div>

        {reply && (
          <div role="status" className="animate-pop-in mt-2 rounded-2xl bg-red-100 p-2.5 text-base text-red-700"><span lang="zh-CN">{reply.say[0]}</span> <span className="text-sm">{reply.hint}</span></div>
        )}

        {result ? (
          <div className="animate-pop-in mt-3 rounded-2xl bg-white p-4 text-center shadow-sm">
            <p className="text-3xl text-gold-700">+{fee.total}元</p>
            <p className="mt-1 text-sm text-gray-600">Tiền hàng {fee.base}{fee.tip > 0 && ` · boa ${fee.tip}`}{fee.extra > 0 && ` · thối đúng ${fee.extra}`}{fee.special > 0 && ` · món hot ${fee.special}`}{fee.branch > 0 && ` · chi nhánh ${fee.branch}`}</p>
            {(result.leaves > 0 || result.xp > 0) && <p className="mt-1 text-sm text-teal-700">{result.xp > 0 && `+${result.xp} XP`}{result.leaves > 0 && ` +${result.leaves} 🍃`}</p>}
            {change && paid !== change.back && <p className="mt-2 text-sm text-red-700">Khách đưa {change.paid}, hàng {change.bill}, phải thối {change.back} tệ nhé.</p>}
            <div className="mt-3 border-t border-gray-100 pt-3 text-left">
              <Say text={order.say} open className="text-lg" />
              <p className="mt-2 flex flex-wrap gap-1.5">
                {Object.keys(basket).filter((k) => basket[k]).map((k) => (
                  <button key={k} onClick={() => speakChinese(GOODS[k].h)} className="min-h-[44px] rounded-xl bg-brand-100 px-2.5 text-sm text-brand-800">{GOODS[k].emoji} <span className="text-base" lang="zh-CN">{GOODS[k].h}</span> {GOODS[k].p}</button>
                ))}
              </p>
            </div>
          </div>
        ) : change ? (
          <div className="mt-3 space-y-2">
            <p className="text-base text-gray-800">Hàng hết <b>{change.bill}元</b>, khách đưa tiền rồi. Nói câu nào đây?</p>
            {change.options.map((o) => (
              <button key={o.n} onClick={() => giveBack(o)} className="block w-full rounded-2xl bg-white p-3 text-left shadow-sm"><Say text={o.say} open={open} className="text-lg" /></button>
            ))}
          </div>
        ) : order.aisle ? (
          <div className="mt-3 grid grid-cols-2 gap-2">
            {order.aisles.map((k) => {
              const g = ALL_GEAR.find((x) => x.key === k)
              return (
                <button key={k} onClick={() => (k === order.aisle ? finish(null) : miss('Thử nghĩ xem món đó nằm ở khu nào.'))} className={`rounded-2xl p-3 text-center shadow-sm ${reveal && k === order.aisle ? 'bg-teal-100 ring-2 ring-teal-500' : 'bg-white'}`}>
                  <span className="block text-xl leading-tight" lang="zh-CN">{g.name[0]}</span>
                  {(open || names) && <span className="block text-xs text-gray-600">{g.name[1]} · {g.name[2]}</span>}
                </button>
              )
            })}
          </div>
        ) : (
          <div className="mt-3 grid grid-cols-3 gap-2">
            {order.shelf.map((k) => {
              const good = GOODS[k]
              const n = basket[k] ?? 0
              const label = names || !isKnown(state, k)
              return (
                <div key={k} className={`relative rounded-2xl shadow-sm ${reveal && chosen(k) ? 'bg-teal-100 ring-2 ring-teal-500' : n ? 'bg-brand-100 ring-2 ring-brand-500' : 'bg-white'}`}>
                  <button onClick={() => add(k, 1)} aria-label={`Lấy ${good.h}${n ? `, đang có ${n}` : ''}`} className="flex h-20 w-full flex-col items-center justify-center">
                    <span className="text-[28px] leading-8">{good.emoji}</span>
                    <span className="text-sm leading-tight text-gray-800" lang="zh-CN">{label ? good.h : '？'}</span>
                    <span className="text-xs leading-tight text-gray-600">{good.price}元{reveal && chosen(k) ? ` · cần ${chosen(k)}` : ''}</span>
                  </button>
                  {n > 0 && <>
                    <span className="pointer-events-none absolute right-1 top-1 flex h-7 min-w-[28px] items-center justify-center rounded-full bg-brand-700 text-base text-white">{n}</span>
                    <button onClick={() => add(k, -1)} aria-label={`Bớt ${good.h}`} className="absolute -left-1 -top-1 flex h-11 w-11 items-start justify-start"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-gray-200 text-lg leading-none text-gray-700">−</span></button>
                  </>}
                </div>
              )
            })}
          </div>
        )}
      </div>

      <div className={FOOT}>
        {result
          ? <button onClick={onNext} className={MAIN_BUTTON}>{index + 1 < SHIFT ? 'Khách tiếp theo →' : 'Hết ca, đếm tiền 💰'}</button>
          : (
            <div className="flex items-end gap-2">
              <PandaPet mood={reply ? 'sad' : 'happy'} stage={stage} worn={worn} className="h-16 shrink-0" />
              {!change && !names && (order.aisle || order.shelf.some((k) => isKnown(state, k))) && <button onClick={() => { playFlip(); setNames(true) }} className="min-h-[52px] shrink-0 rounded-2xl bg-white px-3 text-sm leading-tight text-brand-700 shadow-sm">🏷️ Xem<br />tên</button>}
              {order.aisle || change
                ? <p className="flex-1 pb-3 text-sm text-gray-700">{change ? 'Đọc kỹ hai con số nhé.' : `${pet.name} chỉ đường cho khách nào!`}</p>
                : <button onClick={hand} disabled={!count} className={`${MAIN_BUTTON} min-h-[52px] !py-1.5 leading-tight`}>给您！<span className="block text-sm">Đưa hàng</span></button>}
            </div>
          )}
      </div>
    </>
  )
}

// saved: tien trinh da luu hoac null. onSave(next, leaves, xp) luu va thuong trong mot lan goi.
export default function PandaShop({ pet, stage, worn, saved, onSave, onExit }) {
  const [state, setState] = useState(() => normalize(saved))
  const [view, setView] = useState('home')
  const [shift, setShift] = useState(null)
  const [last, setLast] = useState(null)
  const [note, setNote] = useState(null)

  useEffect(() => () => stopSpeaking(), [])

  function save(next, leaves = 0, xp = 0) {
    setState(next)
    onSave(next, leaves, xp)
  }

  function go(to) {
    playPop()
    stopSpeaking()
    setNote(null)
    setView(to)
  }

  function openShop(special, said) {
    setLast(said)
    setShift({ index: 0, special, from: state.money, right: state.right, order: makeClient(state) })
    go('serve')
  }

  function next() {
    if (shift.index + 1 >= SHIFT) {
      save({ ...state, shifts: state.shifts + 1 })
      go('done')
      playCelebrate()
      return
    }
    playPop()
    stopSpeaking()
    setShift({ ...shift, index: shift.index + 1, order: makeClient(state, { kind: shift.order.kind, face: shift.order.face, say: shift.order.say[0] }) })
  }

  function buy() {
    const got = buyGoal(state)
    if (!got) return
    save(got.state, got.leaves)
    setView('home')
    playCelebrate()
    speakChinese(got.goal.name[0])
    const goods = ALL_GEAR.find((x) => x.key === got.goal.key)?.goods
    setNote({ key: got.goal.key + got.state.branches, head: `恭喜！${got.goal.name[0]}`, pinyin: got.goal.name[1], text: goods ? `${got.goal.name[2]} đã về! Hàng mới:` : got.goal.kind === 'stage' ? `Tiệm đã lên ${got.goal.name[2]}! +${got.leaves} 🍃` : 'Mỗi chi nhánh góp thêm 5% tiền hàng.', goods })
  }

  const place = STAGES[state.stage]
  return (
    <div className="fixed inset-0 z-40 mx-auto flex max-w-md flex-col bg-canvas pt-[calc(8px_+_env(safe-area-inset-top))]" role="dialog" aria-label="Gấu mở tiệm">
      {view === 'news' && <News state={state} last={last} onBack={() => go('home')} onDone={openShop} />}
      {view === 'serve' && <Serve key={shift.index} order={shift.order} state={state} special={shift.special} index={shift.index} pet={pet} stage={stage} worn={worn} onSave={save} onNext={next} onQuit={() => go('home')} />}
      {(view === 'home' || view === 'done') && (
        <>
          <Bar left="✕" onLeft={onExit} label="Rời cửa tiệm" title={<span lang="zh-CN">{place.name[0]}</span>} sub={`${place.name[2]} · ${goodsOf(state).length} món`} money={state.money} />
          <div className="relative min-h-0 flex-1 overflow-hidden">
            <Storefront stage={state.stage} gear={state.gear} branches={state.branches} grown={note?.key} />
            {note && view === 'home' && (
              <div key={note.key} role="status" className="animate-pop-in absolute inset-x-4 top-2 rounded-2xl bg-white p-3 text-center shadow-lg">
                <p className="text-xl leading-tight text-brand-800" lang="zh-CN">{note.head}</p>
                <p className="text-sm text-gray-600">{note.pinyin}</p>
                <p className="text-sm text-gray-800">{note.text}</p>
                {note.goods && <div className="mt-2 flex justify-center gap-1.5">{note.goods.map((k) => (
                  <button key={k} onClick={() => speakChinese(GOODS[k].h)} className="min-w-0 flex-1 rounded-xl bg-brand-50 px-1 py-1.5"><span className="block text-2xl">{GOODS[k].emoji}</span><span className="block text-sm leading-tight" lang="zh-CN">{GOODS[k].h}</span><span className="block break-words text-xs leading-tight text-gray-600">{GOODS[k].p}</span><span className="block text-xs leading-tight text-gray-600">{GOODS[k].v}</span></button>
                ))}</div>}
              </div>
            )}
            {view === 'done' && (
              <div role="status" className="animate-pop-in absolute inset-x-4 top-2 rounded-2xl bg-white p-3 text-center shadow-lg">
                <p className="text-lg text-brand-800" lang="zh-CN">今天辛苦了！</p>
                <p className="text-sm text-gray-600">Jīntiān xīnkǔ le! · Hôm nay vất vả rồi!</p>
                <p className="mt-1 text-2xl text-gold-700">+{state.money - shift.from}元</p>
              </div>
            )}
          </div>
          <div className={FOOT}>
            <Road state={state} />
            {state.served === 0 && <p className="text-sm leading-snug text-gray-700">Đọc khách cần gì, lấy đúng món, gom tiền đưa quầy nhỏ của {pet.name} lên thành siêu thị nhé!</p>}
            <Goal state={state} onBuy={buy} />
            <button onClick={() => go('news')} className={MAIN_BUTTON}>{state.shifts || view === 'done' ? 'Mở cửa ca mới' : '开门！ Mở cửa'}</button>
          </div>
        </>
      )}
    </div>
  )
}

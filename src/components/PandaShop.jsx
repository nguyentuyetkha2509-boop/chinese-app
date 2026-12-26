import { useEffect, useRef, useState } from 'react'
import { ALL_GEAR, GOODS, STAGES, THANKS, WRONGS } from '../data/shop'
import { billOf, borrow, canStock, CASE, caseCost, checkBasket, goodsOf, inStock, invest, isBroke, isKnown, LOAN, makeChange, makeClient, makeNews, nextGoal, normalize, plansOf, restock, restockAll, roomOf, serveClient, shiftSize, stockOf, unitCost, whyWrong, worthOf } from '../lib/shop'
import { playCelebrate, playCoins, playCorrect, playFlip, playPop, playWrong, ANSWER_MS } from '../lib/sfx'
import { speakChinese, stopSpeaking } from '../lib/tts'
import PandaPet from './PandaPet'
import Storefront from './shop/Storefront'

const FOOT = 'shrink-0 space-y-2 px-4 pb-[calc(12px_+_env(safe-area-inset-bottom))] pt-2'
const MAIN_BUTTON = 'w-full rounded-2xl bg-brand-700 py-3 text-lg text-white disabled:opacity-40'
const pickOf = (list) => list[Math.floor(Math.random() * list.length)]

// Cau tieng Trung: cham de nghe, phien am va nghia chi hien khi mo.
// pinyin: chi hien phien am, dung cho dap an de goi y cach doc ma khong lo nghia
function Say({ text, open, pinyin, className = 'text-xl' }) {
  return (
    <>
      <span className={`block leading-snug text-gray-900 ${className}`} lang="zh-CN">{text[0]}</span>
      {open && <span className="mt-0.5 block text-sm leading-snug text-gray-600"><span className="text-brand-700">{text[1]}</span><br />{text[2]}</span>}
      {!open && pinyin && <span className="mt-0.5 block text-sm leading-snug text-brand-700">{text[1]}</span>}
    </>
  )
}

// So tien chay dan len cung nhip voi xu roi vao tui
function useCountUp(value) {
  const [shown, setShown] = useState(value)
  const from = useRef(value)
  useEffect(() => {
    const start = from.current
    from.current = value
    if (value <= start) { setShown(value); return undefined }
    let step = 0
    const timer = setInterval(() => {
      step += 1
      setShown(step >= 12 ? value : Math.round(start + ((value - start) * step) / 12))
      if (step >= 12) clearInterval(timer)
    }, 60)
    return () => { clearInterval(timer); setShown(value) }
  }, [value])
  return shown
}

function Bar({ left, onLeft, label, title, sub, money, coins = 0 }) {
  const shown = useCountUp(money)
  return (
    <div className="relative z-10 flex shrink-0 items-center gap-1 px-4 pb-1">
      <button onClick={onLeft} aria-label={label} className="-ml-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-2xl text-gray-600">{left}</button>
      <div className="min-w-0 flex-1">
        <h2 className="truncate text-base leading-tight text-brand-800">{title}</h2>
        <p className="truncate text-xs text-gray-600">{sub}</p>
      </div>
      <span className="relative whitespace-nowrap text-lg text-gold-700">
        <span className={`inline-block ${coins ? 'pet-bag' : ''}`}>💰</span> {shown}元
        {/* Xu bay tu giua man hinh len tui tien */}
        {Array.from({ length: coins }, (_, i) => (
          <span key={i} aria-hidden="true" className="pet-coin pointer-events-none absolute text-2xl" style={{ left: -150 + ((i * 37) % 90), top: 170, '--sx': `${((i * 53) % 70) - 35}px`, '--dx': `${150 - ((i * 37) % 90)}px`, '--dy': '-170px', animationDelay: `${ANSWER_MS / 1000 + i * 0.075}s` }}>🪙</span>
        ))}
      </span>
    </div>
  )
}

function Goal({ state, onOpen }) {
  const goal = nextGoal(state)
  const ready = state.money >= goal.cost
  return (
    <button onClick={onOpen} className={`block w-full rounded-2xl p-2.5 text-left shadow-sm ${ready ? 'bg-teal-100' : 'bg-white'}`}>
      <span className="flex items-baseline justify-between gap-2 text-sm"><span className={`min-w-0 truncate ${ready ? 'text-teal-700' : 'text-gray-700'}`}>🎯 {goal.kind === 'stage' ? `Lên ${goal.name[2]}` : goal.name[2]}</span><span className="shrink-0 text-gray-600">{ready ? 'Đủ vốn!' : `${state.money}/${goal.cost}元`}</span></span>
      <span className="mt-1.5 block h-2 overflow-hidden rounded-full bg-gray-200"><span className={`block h-full rounded-full transition-all duration-700 ${ready ? 'bg-teal-500' : 'bg-gold-400'}`} style={{ width: `${Math.min(100, (state.money / goal.cost) * 100)}%` }} /></span>
    </button>
  )
}

// Nhap hang: mua si theo thung, ban le tung mon
function Stock({ state, onSave, onBack }) {
  const [last, setLast] = useState(null)
  const goods = goodsOf(state).sort((a, b) => stockOf(state, a) - stockOf(state, b))
  // Giu thu tu luc moi vao, khong thi o hang nhay cho ngay duoi ngon tay
  const [order] = useState(goods)
  const good = last && GOODS[last]
  const quick = restockAll(state)
  function buy(k) {
    const next = restock(state, k)
    setLast(k)
    speakChinese(GOODS[k].h)
    if (!next) return playWrong()
    playPop()
    onSave(next)
  }
  return (
    <>
      <Bar left="←" onLeft={onBack} label="Về cửa tiệm" title="进货 · Nhập hàng" sub={`Kho chứa ${roomOf(state)} mỗi món`} money={state.money} />
      <div className="mx-4 min-h-[56px] shrink-0 rounded-2xl bg-white p-2 text-center shadow-sm" role="status">
        {good
          ? <><p className="text-base leading-tight text-gray-900">{good.emoji} <span lang="zh-CN">{good.h}</span> <span className="text-brand-700">{good.p}</span> · {good.v}</p><p className="text-sm text-gray-600">Nhập {unitCost(last)}元, bán {good.price}元, lãi {good.price - unitCost(last)}元 mỗi món</p></>
          : <p className="text-sm leading-snug text-gray-700">Nhập giá sỉ, bán giá lẻ, lời thì mở rộng. Chạm vào món để nhập một thùng.</p>}
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-2">
        <div className="grid grid-cols-3 gap-2">
          {order.map((k) => {
            const n = stockOf(state, k)
            const full = n + CASE > roomOf(state)
            return (
              <button key={k} onClick={() => buy(k)} aria-label={`Nhập ${GOODS[k].h}, còn ${n}`} className={`rounded-2xl px-1 py-2 text-center shadow-sm transition active:scale-95 ${k === last ? 'ring-2 ring-brand-500' : ''} ${canStock(state, k) ? 'bg-white' : 'bg-white opacity-60'}`}>
                <span className="block text-3xl leading-tight">{GOODS[k].emoji}</span>
                <span className="block truncate text-sm leading-tight" lang="zh-CN">{GOODS[k].h}</span>
                <span className={`block text-xs ${n ? 'text-gray-600' : 'text-red-700'}`}>{n ? `còn ${n}` : 'hết hàng'}</span>
                <span className="block text-xs text-gold-700">{full ? 'Đầy kho' : `Thùng ${caseCost(k)}元`}</span>
              </button>
            )
          })}
        </div>
      </div>
      <div className={FOOT}>
        <button disabled={!quick} onClick={() => { playCorrect(); onSave(quick.state) }} className="w-full rounded-2xl bg-white py-2.5 text-base text-brand-700 shadow-sm disabled:opacity-50">⚡ {quick ? `Nhập nhanh · ${quick.spent}元` : order.some((k) => !stockOf(state, k)) ? 'Hết vốn, bán bớt đã nhé' : 'Chưa cần nhập thêm'}</button>
        <button onClick={onBack} className={MAIN_BUTTON}>Xong</button>
      </div>
    </>
  )
}

const gainText = (p) => p.kind === 'gear'
  ? `Thêm hàng: ${p.goods.map((k) => GOODS[k].emoji).join(' ')}`
  : p.kind === 'stage' ? (p.locked ? `Cần mua nốt ${p.locked} kệ hàng trước` : 'Tiệm to hơn, khách sộp hơn, +10 🍃')
    : p.kind === 'branch' ? 'Mỗi khách góp thêm 5% tiền hàng'
      : p.tip ? `Tiền boa +${p.tip}%` : p.clients ? 'Mỗi ca thêm 1 khách' : `Mỗi món chứa thêm ${p.room}`

function Invest({ state, onBuy, onBack }) {
  return (
    <>
      <Bar left="←" onLeft={onBack} label="Về cửa tiệm" title="投资 · Đầu tư" sub="Bạn chọn làm gì trước?" money={state.money} />
      <div className="min-h-0 flex-1 space-y-2 overflow-y-auto px-4 pb-[calc(16px_+_env(safe-area-inset-bottom))] pt-1">
        {plansOf(state).map((p) => {
          const ok = !p.locked && state.money >= p.cost
          return (
            <div key={p.key} className="flex items-center gap-2 rounded-2xl bg-white p-3 shadow-sm">
              <span className="text-3xl">{p.emoji}</span>
              <button onClick={() => speakChinese(p.name[0])} className="min-w-0 flex-1 text-left">
                <span className="block text-lg leading-tight text-brand-800" lang="zh-CN">{p.name[0]}</span>
                <span className="block text-xs leading-tight text-gray-600">{p.name[1]} · {p.name[2]}</span>
                <span className="mt-0.5 block text-sm leading-tight text-teal-700">{gainText(p)}</span>
              </button>
              <button onClick={() => onBuy(p.key)} disabled={!ok} aria-label={`Mua ${p.name[2]}, ${p.cost} tệ`} className="min-h-[44px] shrink-0 rounded-xl bg-teal-600 px-3 text-base text-white disabled:bg-gray-200 disabled:text-gray-600">{p.cost}元</button>
            </div>
          )
        })}
      </div>
    </>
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

function News({ state, last, onDone, onSave, onBack }) {
  const [news] = useState(() => makeNews(state, last))
  const [pick, setPick] = useState(null)
  const [open, setOpen] = useState(false)
  const right = pick && news.ok.includes(pick)
  const hot = right ? pick : news.good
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
              <button key={k} disabled={Boolean(pick)} onClick={() => { setPick(k); if (ok) playCorrect(); else playWrong(); speakChinese(GOODS[k].h) }} className={`rounded-2xl p-3 text-center shadow-sm ${tone}`}>
                <span className="block text-4xl">{GOODS[k].emoji}</span>
                <span className="mt-1 block text-lg leading-tight" lang="zh-CN">{GOODS[k].h}</span>
                {pick && <span className="block text-xs text-gray-600">{GOODS[k].p} · {GOODS[k].v}</span>}
              </button>
            )
          })}
        </div>
        {pick && canStock(state, hot) && <button onClick={() => { playPop(); onSave(restock(state, hot)) }} className="mt-3 w-full rounded-2xl bg-gold-400 py-2.5 text-base text-gray-800">{GOODS[hot].emoji} Nhập thêm một thùng · {caseCost(hot)}元 <span className="text-sm">(còn {stockOf(state, hot)})</span></button>}
        {pick && <p role="status" className={`mt-3 rounded-2xl p-3 text-center text-base ${right ? 'bg-teal-100 text-teal-700' : 'bg-white text-gray-700'}`}>{right ? 'Chuẩn quá! Hôm nay mỗi khách trả thêm 30%.' : `Hôm nay ${GOODS[news.good].v} mới bán chạy. Nhập thêm món đó vẫn kịp!`}</p>}
      </div>
      <div className={FOOT}><button onClick={() => onDone(Boolean(right), news.say[0], hot)} disabled={!pick || !inStock(state).length} className={MAIN_BUTTON}>开门！ Mở cửa đón khách</button></div>
    </>
  )
}

const coinsOf = (total) => Math.min(12, 3 + Math.floor(Math.sqrt(total)))

function Serve({ order, state, special, index, size, pet, stage, worn, onSave, onNext, onQuit }) {
  const [basket, setBasket] = useState({})
  const [open, setOpen] = useState(false)
  const [names, setNames] = useState(false)
  const [tries, setTries] = useState(0)
  const [reply, setReply] = useState(null)
  const [change, setChange] = useState(null)
  const [paid, setPaid] = useState(null)
  // Tach khoi `open` cua luc goi mon: xem nghia o buoc truoc khong duoc lam lo dap an buoc thoi tien
  const [payOpen, setPayOpen] = useState(false)
  const [payPinyin, setPayPinyin] = useState(false)
  const [result, setResult] = useState(null)
  const [thanks] = useState(() => pickOf(THANKS))
  const later = useRef(null)
  useEffect(() => () => clearTimeout(later.current), [])
  const count = Object.values(basket).reduce((a, b) => a + b, 0)
  // Sai hai lan thi hien so dung ngay tren ke, khong de nguoi choi ket mai mot khach
  const reveal = tries > 1
  const chosen = (k) => (order.any ? order.any[0] === k ? 1 : 0 : order.need?.[k] ?? 0)

  function add(k, n) {
    if (result || change) return
    if (n > 0 && (basket[k] ?? 0) >= stockOf(state, k)) return playWrong()
    playPop()
    setReply(null)
    setBasket((b) => ({ ...b, [k]: Math.min(9, Math.max(0, (b[k] ?? 0) + n)) }))
  }

  function finish(changeRight) {
    const got = serveClient(state, order, basket, { tries, peeked: open || names, change: changeRight, special })
    onSave(got.state, got.leaves, got.xp, got.cost)
    setResult(got)
    // Nhieu tien thi nhieu xu hon; loi cam on cho xu roi xong moi noi
    const coins = coinsOf(got.fee.total)
    // Bao dung hay sai truoc roi xu moi roi, neu khong thoi nham van chi nghe tieng tien
    if (changeRight === false) playWrong()
    else playCorrect()
    playCoins(coins, ANSWER_MS)
    later.current = setTimeout(() => speakChinese(thanks[0]), ANSWER_MS + coins * 75 + 350)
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
    playCorrect()
    later.current = setTimeout(() => speakChinese(cash.say[0]), ANSWER_MS)
    setChange(cash)
  }

  function giveBack(o) {
    if (paid !== null) return
    clearTimeout(later.current)
    setPaid(o.n)
    finish(o.n === change.back)
  }

  const fee = result?.fee
  return (
    <>
      <Bar left="✕" onLeft={onQuit} label="Đóng cửa tiệm" title={`Khách ${index + 1}/${size}${state.streak > 1 ? ` · 🔥 ${state.streak}` : ''}`} sub={special ? 'Món hot +30%' : STAGES[state.stage].name[2]} money={state.money} coins={fee ? coinsOf(fee.total) : 0} />
      <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-2">
        <div className="flex items-start gap-2">
          <div className="w-16 shrink-0 text-center"><span className="animate-pop-in block text-5xl leading-tight">{order.face}</span><span className="block text-xs leading-tight text-gray-600" lang="zh-CN">{order.name[0]}</span></div>
          <button onClick={() => { speakChinese(result ? thanks[0] : change ? change.say[0] : order.hello[0] + order.say[0]); if (change) setPayOpen(true); else if (!result) setOpen(true) }} className="min-w-0 flex-1 rounded-2xl rounded-tl-none bg-white p-3 text-left shadow-sm">
            {result
              ? <Say text={thanks} open />
              : change
                ? <><Say text={change.say} open={payOpen} />{!payOpen && <span className="mt-1 block text-xs text-brand-700">🔊 Nghe, xem nghĩa</span>}</>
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
            {result.cost > 0 && <p className="text-sm text-teal-700">Vốn {result.cost}, lãi {fee.total - result.cost}元</p>}
            {(result.leaves > 0 || result.xp > 0) && <p className="mt-1 text-sm text-teal-700">{result.xp > 0 && `+${result.xp} XP`}{result.leaves > 0 && ` +${result.leaves} 🍃`}</p>}
            {change && paid !== change.back && <p className="mt-2 text-sm text-red-700">Khách đưa {change.paid}, hàng {change.bill}, phải thối {change.back} tệ nhé.</p>}
            {change && <div className="mt-3 border-t border-gray-100 pt-3 text-left"><Say text={change.options.find((o) => o.n === change.back).say} open className="text-lg" /></div>}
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
              <button key={o.n} onClick={() => giveBack(o)} className="block w-full rounded-2xl bg-white p-3 text-left shadow-sm"><Say text={o.say} pinyin={payPinyin} className="text-lg" /></button>
            ))}
          </div>
        ) : order.aisle ? (
          <div className="mt-3 grid grid-cols-2 gap-2">
            {order.aisles.map((k) => {
              const g = ALL_GEAR.find((x) => x.key === k)
              return (
                <button key={k} onClick={() => (k === order.aisle ? finish(null) : miss('Thử nghĩ xem món đó nằm ở khu nào.'))} className={`rounded-2xl p-3 text-center shadow-sm ${reveal && k === order.aisle ? 'bg-teal-100 ring-2 ring-teal-500' : 'bg-white'}`}>
                  <span className="block text-xl leading-tight" lang="zh-CN">{g.name[0]}</span>
                  {names && <span className="block text-xs text-gray-600">{g.name[1]} · {g.name[2]}</span>}
                </button>
              )
            })}
          </div>
        ) : (
          <div className="mt-3 grid grid-cols-3 gap-2">
            {order.shelf.map((k) => {
              const good = GOODS[k]
              const n = basket[k] ?? 0
              const left = stockOf(state, k) - n
              const label = names || !isKnown(state, k)
              return (
                <div key={k} className={`relative rounded-2xl shadow-sm ${reveal && chosen(k) ? 'bg-teal-100 ring-2 ring-teal-500' : n ? 'bg-brand-100 ring-2 ring-brand-500' : 'bg-white'}`}>
                  <button onClick={() => add(k, 1)} aria-label={`Lấy ${good.h}${n ? `, đang có ${n}` : ''}`} disabled={!n && !left} className="flex h-20 w-full flex-col items-center justify-center disabled:opacity-40">
                    <span className="text-[28px] leading-8">{good.emoji}</span>
                    <span className="text-sm leading-tight text-gray-800" lang="zh-CN">{label ? good.h : '？'}</span>
                    <span className="text-xs leading-tight text-gray-600">{reveal && chosen(k) ? `cần ${chosen(k)}` : left || n ? `${good.price}元 · còn ${left}` : 'hết hàng'}</span>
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
          ? <button onClick={onNext} className={MAIN_BUTTON}>{index + 1 < size && inStock(state).length ? 'Khách tiếp theo →' : 'Hết ca, đếm tiền 💰'}</button>
          : (
            <div className="flex items-end gap-2">
              <PandaPet mood={reply ? 'sad' : 'happy'} stage={stage} worn={worn} className="h-16 shrink-0" />
              {!change && !names && (order.aisle || order.shelf.some((k) => isKnown(state, k))) && <button onClick={() => { playFlip(); setNames(true) }} className="min-h-[52px] shrink-0 rounded-2xl bg-white px-3 text-sm leading-tight text-brand-700 shadow-sm">🏷️ Xem<br />tên</button>}
              {change && !payPinyin && <button onClick={() => { playFlip(); setPayPinyin(true) }} className="min-h-[52px] shrink-0 rounded-2xl bg-white px-3 text-sm leading-tight text-brand-700 shadow-sm">🏷️ Xem<br />phiên âm</button>}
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

  function openShop(special, said, hot) {
    setLast(said)
    setShift({ index: 0, size: shiftSize(state), special, hot, from: state.money, cost: 0, order: makeClient(state, { hot }) })
    go('serve')
  }

  function next() {
    const order = shift.index + 1 < shift.size ? makeClient(state, { hot: shift.hot, kind: shift.order.kind, face: shift.order.face, say: shift.order.say[0] }) : null
    // Het khach hoac ban sach kho thi dong cua
    if (!order) {
      save({ ...state, shifts: state.shifts + 1 })
      go('done')
      playCoins(12)
      return
    }
    playPop()
    stopSpeaking()
    setShift({ ...shift, index: shift.index + 1, order })
  }

  function served(nextState, leaves, xp, cost) {
    save(nextState, leaves, xp)
    setShift((old) => ({ ...old, cost: old.cost + cost }))
  }

  function buy(key) {
    const got = invest(state, key)
    if (!got) return
    const { plan } = got
    save(got.state, got.leaves)
    setView('home')
    playCelebrate()
    speakChinese(plan.name[0])
    setNote({ key: plan.key + got.state.branches, head: `恭喜！${plan.name[0]}`, pinyin: plan.name[1], text: plan.kind === 'gear' ? `${plan.name[2]} đã về, kèm ít hàng bán thử:` : plan.kind === 'stage' ? `Tiệm đã lên ${plan.name[2]}! +${got.leaves} 🍃` : `${plan.name[2]}: ${gainText(plan)}`, goods: plan.goods })
  }

  const empty = !inStock(state).length
  const low = goodsOf(state).filter((k) => stockOf(state, k) === 0).length
  const affordable = plansOf(state).filter((p) => !p.locked && p.cost <= state.money).length
  const income = view === 'done' ? state.money - shift.from : 0
  const place = STAGES[state.stage]
  return (
    <div className="fixed inset-0 z-40 mx-auto flex max-w-md flex-col bg-canvas pt-[calc(8px_+_env(safe-area-inset-top))]" role="dialog" aria-label="Gấu mở tiệm">
      {view === 'news' && <News state={state} last={last} onSave={save} onBack={() => go('home')} onDone={openShop} />}
      {view === 'stock' && <Stock state={state} onSave={save} onBack={() => go('home')} />}
      {view === 'invest' && <Invest state={state} onBuy={buy} onBack={() => go('home')} />}
      {view === 'serve' && <Serve key={shift.index} order={shift.order} state={state} special={shift.special} index={shift.index} size={shift.size} pet={pet} stage={stage} worn={worn} onSave={served} onNext={next} onQuit={() => go('home')} />}
      {(view === 'home' || view === 'done') && (
        <>
          <Bar left="✕" onLeft={onExit} label="Rời cửa tiệm" title={<span lang="zh-CN">{place.name[0]}</span>} sub={`Tài sản: ${worthOf(state)}元`} money={state.money} coins={view === 'done' && income > 0 ? 12 : 0} />
          <div className="relative min-h-0 flex-1 overflow-hidden">
            <Storefront stage={state.stage} gear={state.gear} builds={state.builds} stock={state.stock} branches={state.branches} grown={note?.key} />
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
                <dl className="mt-2 grid grid-cols-3 gap-1">
                  {[['收入', 'shōurù', 'Thu về', income, 'text-gold-700'], ['成本', 'chéngběn', 'Tiền vốn', shift.cost, 'text-gray-700'], ['利润', 'lìrùn', 'Tiền lãi', income - shift.cost, 'text-teal-700']].map(([h, py, v, n, tone]) => (
                    <div key={h}><dt className="text-xs leading-tight text-gray-600"><span className="block text-base text-gray-900" lang="zh-CN">{h}</span>{py}<br />{v}</dt><dd className={`text-xl ${tone}`}>{n}元</dd></div>
                  ))}
                </dl>
              </div>
            )}
          </div>
          <div className={FOOT}>
            <Road state={state} />
            {state.served === 0 && empty
              ? <p className="text-sm leading-snug text-gray-700">Vốn khởi nghiệp: {state.money}元. Nhập ít hàng về bán, có lời thì mua thêm, xây thêm nhé!</p>
              : <Goal state={state} onOpen={() => go('invest')} />}
            <div className="grid grid-cols-2 gap-2">
              <button onClick={() => go('stock')} className={`min-h-[44px] rounded-2xl px-2 text-base shadow-sm ${empty ? 'bg-gold-400 text-gray-800' : 'bg-white text-brand-700'}`}>📦 Nhập hàng{low > 0 && !empty && <span className="block text-xs leading-tight text-red-700">{low} món đã hết</span>}</button>
              <button onClick={() => go('invest')} className="min-h-[44px] rounded-2xl bg-white px-2 text-base text-brand-700 shadow-sm">🏗️ Đầu tư{affordable > 0 && state.served > 0 && <span className="ml-1 inline-flex h-6 min-w-[24px] items-center justify-center rounded-full bg-teal-600 px-1 text-sm text-white">{affordable}</span>}</button>
            </div>
            {isBroke(state)
              ? <button onClick={() => { save(borrow(state)); playCoins(6) }} className={MAIN_BUTTON}>🐑 Bà Cừu góp vốn {LOAN}元</button>
              : <button onClick={() => go('news')} disabled={empty} className={MAIN_BUTTON}>{empty ? 'Nhập hàng trước nhé' : '开门！ Mở cửa'}</button>}
          </div>
        </>
      )}
    </div>
  )
}

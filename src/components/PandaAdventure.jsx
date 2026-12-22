import { useEffect, useMemo, useRef, useState } from 'react'
import { ADVENTURES } from '../data/adventures'
import { TRIP_MILESTONE } from '../lib/gamification'
import { tripState } from '../lib/pet'
import { shuffle } from '../lib/quiz'
import { playCelebrate, playCorrect, playPop, playWrong } from '../lib/sfx'
import { speakChinese } from '../lib/tts'
import PandaPet from './PandaPet'

const WALK_MS = 1700
// Khoang cach hai vat trang tri, theo % be ngang. Moi chang truot dung 2 buoc nen luc dung lai
// luon co mot vat o giua, khong vat nao nam sau nhan vat.
const DECOR_STEP = 40
const DECOR_COUNT = 14
const SKIES = {
  day: { sky: 'from-sky-200 to-emerald-100', ground: '#86efac' },
  sunset: { sky: 'from-sun-400 via-candy-200 to-gold-100', ground: '#fcd34d' },
  night: { sky: 'from-brand-800 via-brand-600 to-candy-500', ground: '#6d28d9' },
  snow: { sky: 'from-sky-400 to-sky-100', ground: '#f8fafc' },
  indoor: { sky: 'from-sun-100 to-gold-100', ground: '#d6a26a' }
}

// Cho giong doc cau cua gau xong roi nhan vat moi dap, neu khong hai cau de len nhau
const replyDelay = (hanzi) => 700 + hanzi.length * 220

// So noi ke tiep cho xem truoc. Bay ca danh sach dai nhung o khoa thi vua dai vua mat bat ngo.
const PREVIEW = 4

function TripMap({ pet, dailyXp, onPick, onExit }) {
  const nextRef = useRef(null)
  // Phai co ngoac nhon: trinh duyet moi cho scrollIntoView tra ve Promise, React se tuong do la ham don dep
  useEffect(() => {
    nextRef.current?.scrollIntoView({ block: 'center' })
  }, [])
  const found = ADVENTURES.findIndex((a) => pet.trips?.[a.key] === undefined)
  const nextIndex = found === -1 ? ADVENTURES.length : found
  const hidden = Math.max(0, ADVENTURES.length - nextIndex - 1 - PREVIEW)
  const doneCount = ADVENTURES.filter((a) => pet.trips?.[a.key] !== undefined).length
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex items-center gap-2 px-4">
        <button onClick={onExit} aria-label="Đóng bản đồ" className="-ml-2 flex h-11 w-11 items-center justify-center rounded-full text-2xl text-gray-600">
          ✕
        </button>
        <h2 className="flex-1 whitespace-nowrap text-lg text-brand-800">Bản đồ phiêu lưu</h2>
        <span className="text-sm text-gray-600">{doneCount}/{ADVENTURES.length} nơi</span>
      </div>
      <p className="px-4 pb-2 text-sm text-gray-600">Mỗi ngày mở một nơi mới, học đủ {TRIP_MILESTONE} XP thì mở thêm nơi nữa. Nơi đã đi thì lúc nào cũng quay lại được.</p>
      <ol className="flex-1 space-y-2 overflow-y-auto px-4 pb-8">
        {ADVENTURES.slice(0, ADVENTURES.length - hidden).map((a, i) => {
          const state = tripState(pet, i, ADVENTURES, dailyXp)
          const shut = state !== 'done' && state !== 'open'
          return (
            <li key={a.key} ref={i === nextIndex ? nextRef : undefined}>
              <button
                onClick={() => onPick(a)}
                disabled={shut}
                className={`flex w-full items-center gap-3 rounded-2xl p-3 text-left shadow-sm ${
                  state === 'open' ? 'bg-brand-700 text-white' : shut ? 'bg-white/60 text-gray-500' : 'bg-white text-gray-800'
                }`}
              >
                <span className={`text-4xl ${shut ? 'opacity-50 grayscale' : ''}`}>{a.emoji}</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-lg leading-tight">
                    {a.hanzi} <span className="text-sm opacity-80">{a.pinyin}</span>
                  </span>
                  <span className="block text-sm opacity-90">{a.meaning} · {a.level}</span>
                </span>
                <span className="shrink-0 text-right text-sm">
                  {state === 'done' && (
                    <>
                      <span className="block text-2xl">{a.souvenir.emoji}</span>⭐ {pet.trips[a.key]}/5
                    </>
                  )}
                  {state === 'open' && 'Đi thôi →'}
                  {state === 'tomorrow' && 'Mai mở'}
                  {state === 'earn' && <>Học đủ<br />{TRIP_MILESTONE} XP</>}
                  {state === 'locked' && '🔒'}
                </span>
              </button>
            </li>
          )
        })}
        {hidden > 0 && (
          <li className="rounded-2xl border-2 border-dashed border-brand-200 p-4 text-center text-base text-brand-700">
            ❓ Còn {hidden} nơi bí mật phía trước
          </li>
        )}
      </ol>
    </div>
  )
}

function Trip({ trip, stage, worn, onFinish, onExit }) {
  const [index, setIndex] = useState(-1) // -1 la man gioi thieu
  const [walking, setWalking] = useState(false)
  const [tried, setTried] = useState([]) // vi tri lua chon sai da bam
  const [turn, setTurn] = useState('ask') // ask | talking | reply | won
  const [chosen, setChosen] = useState(null)
  const [showMeaning, setShowMeaning] = useState(false)
  const [stars, setStars] = useState(0)
  const [result, setResult] = useState(null)
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])

  const scene = trip.scenes[index]
  // Giu chi so goc de biet dap an dung (vi tri 0) sau khi xao
  const order = useMemo(() => shuffle([0, 1, 2]), [index]) // eslint-disable-line react-hooks/exhaustive-deps
  const look = SKIES[trip.sky]

  function walkTo(next) {
    setIndex(next)
    setWalking(true)
    setTried([])
    setChosen(null)
    setTurn('ask')
    setShowMeaning(false)
    timer.current = setTimeout(() => {
      setWalking(false)
      playPop()
      speakChinese(trip.scenes[next].say.hanzi)
    }, WALK_MS)
  }

  function choose(i) {
    if ((turn !== 'ask' && turn !== 'reply') || walking || tried.includes(i)) return
    const option = scene.options[i]
    setChosen(i)
    setTurn('talking')
    speakChinese(option.hanzi)
    timer.current = setTimeout(() => {
      speakChinese(option.reply.hanzi)
      if (i === 0) {
        if (tried.length === 0) setStars((s) => s + 1)
        playCorrect(index + 1)
        setTurn('won')
      } else {
        playWrong()
        setTried([...tried, i])
        setShowMeaning(true)
        setTurn('reply')
      }
    }, replyDelay(option.hanzi))
  }

  function next() {
    if (index + 1 < trip.scenes.length) {
      walkTo(index + 1)
      return
    }
    setResult(onFinish(trip.key, stars))
    playCelebrate()
    speakChinese(trip.souvenir.hanzi)
  }

  if (result) {
    return (
      <div className="flex-1 overflow-y-auto px-4 pb-8 text-center">
        <p className="mt-2 text-xl text-brand-800">Chuyến đi {trip.meaning} kết thúc!</p>
        <p className="mt-1 text-3xl" aria-label={`${stars} trên 5 sao`}>{'⭐'.repeat(stars)}{'☆'.repeat(5 - stars)}</p>
        <div className="relative mx-auto mt-2 h-[min(14rem,30vh)] w-56">
          <div className="pet-jump h-full">
            <PandaPet mood="love" stage={stage} worn={worn} className="mx-auto h-full" />
          </div>
          <span className="animate-pop-in absolute -right-2 bottom-2 text-6xl">{trip.souvenir.emoji}</span>
        </div>
        <button onClick={() => speakChinese(trip.souvenir.hanzi)} className="mt-3 w-full rounded-2xl bg-white p-3 shadow-sm">
          <span className="block text-sm text-gray-600">{result.first ? 'Quà lưu niệm mới' : 'Quà lưu niệm'}</span>
          <span className="block text-2xl text-gray-800">{trip.souvenir.hanzi}</span>
          <span className="block text-sm text-brand-600">{trip.souvenir.pinyin} · {trip.souvenir.meaning}</span>
        </button>
        {result.first && <p className="mt-3 text-base text-teal-700">Mang về {result.leaves} lá trúc 🎋</p>}
        <button onClick={onExit} className="mt-4 w-full rounded-2xl bg-brand-700 py-3 text-lg text-white">
          Về nhà thôi
        </button>
      </div>
    )
  }

  const answered = turn === 'reply' || turn === 'won'
  const speech = scene && (answered ? scene.options[chosen].reply : scene.say)
  const pandaMood = turn === 'won' ? 'love' : 'happy'

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex items-center gap-3 px-4 pb-2">
        <button onClick={onExit} aria-label="Thoát chuyến đi" className="-ml-2 flex h-11 w-11 items-center justify-center rounded-full text-2xl text-gray-600">
          ✕
        </button>
        <div className="flex flex-1 justify-center gap-2" aria-label={`Chặng ${Math.max(index + 1, 0)}/5`}>
          {trip.scenes.map((s, i) => (
            <span key={s.say.hanzi} className={`text-xl transition ${i <= index ? '' : 'opacity-25 grayscale'}`}>🐾</span>
          ))}
        </div>
        <span className="w-9 text-sm text-gray-600">⭐ {stars}</span>
      </div>

      <div className={`relative min-h-[11rem] flex-1 overflow-hidden bg-gradient-to-b ${look.sky}`}>
        <div className="absolute inset-x-0 bottom-0 h-20" style={{ background: look.ground }} />
        {/* Gau dung yen, canh vat truot lui: re hon va muot hon la cho gau chay ngang man hinh */}
        <div
          className="absolute inset-0 ease-in-out"
          style={{ transform: `translateX(${-(index + 1) * DECOR_STEP * 2}%)`, transition: `transform ${WALK_MS}ms ease-in-out` }}
          aria-hidden="true"
        >
          {Array.from({ length: DECOR_COUNT }, (_, i) => (
            <span key={i} className="absolute text-6xl opacity-90" style={{ left: `${i * DECOR_STEP + 8}%`, bottom: `${4 + (i % 3) * 0.6}rem` }}>
              {trip.decor[i % trip.decor.length]}
            </span>
          ))}
        </div>

        {index === -1 ? (
          <div className="absolute inset-x-6 top-4 rounded-2xl bg-white/95 p-4 text-center shadow-md">
            <p className="text-2xl text-gray-800">{trip.hanzi}</p>
            <p className="text-sm text-brand-600">{trip.pinyin} · {trip.meaning}</p>
            <p className="mt-1 text-sm text-gray-700">{trip.intro}</p>
          </div>
        ) : (
          !walking && (
            <button
              onClick={() => {
                speakChinese(speech.hanzi)
                setShowMeaning(true)
              }}
              aria-live="polite"
              title="Chạm để nghe lại và xem nghĩa"
              className="animate-pop-in absolute inset-x-2 top-2 z-10 rounded-2xl bg-white/95 px-2 py-2 text-center shadow-md"
            >
              <span className={`block text-xs text-gray-500 ${answered ? '[@media(max-height:620px)]:hidden' : ''}`}>{scene.who.hanzi} {scene.who.pinyin} · {scene.who.meaning}{!showMeaning && !answered && <span className="text-brand-600"> 🔊</span>}</span>
              <span className="block text-xl leading-snug text-gray-800 [@media(max-height:620px)]:text-lg [@media(max-height:620px)]:leading-tight">{speech.hanzi}</span>
              <span className="block text-sm leading-snug text-brand-600 [@media(max-height:620px)]:text-xs">{speech.pinyin}</span>
              {(showMeaning || answered) && <span className="block text-sm leading-snug text-gray-600 [@media(max-height:620px)]:text-xs">{speech.meaning}</span>}
            </button>
          )
        )}

        <div className="absolute bottom-3 left-[4%] h-[min(10rem,22vh)] w-36">
          <div key={`${index}-${turn === 'won'}`} className={`h-full ${walking ? 'pet-walk' : turn === 'won' ? 'pet-jump' : ''}`}>
            <PandaPet mood={pandaMood} stage={stage} worn={worn} look={index >= 0 && !walking ? { x: 1, y: 0 } : undefined} className="h-full" />
          </div>
        </div>
        {scene && !walking && (
          <span key={`who${index}`} className="animate-pop-in absolute bottom-6 right-[8%] text-7xl" aria-hidden="true">
            <span key={turn} className={`block ${turn === 'won' ? 'pet-jump' : turn === 'reply' ? 'pet-wiggle' : ''}`}>{scene.who.emoji}</span>
          </span>
        )}
      </div>

      <div className="min-h-[14.5rem] space-y-2 bg-canvas [@media(max-height:620px)]:min-h-[12.5rem] [@media(max-height:620px)]:space-y-1.5 px-4 pb-[calc(12px_+_env(safe-area-inset-bottom))] pt-3">
        {index === -1 && (
          <>
            <button onClick={() => walkTo(0)} className="w-full rounded-2xl bg-brand-700 py-4 text-lg text-white">
              Lên đường!
            </button>
            <p className="text-center text-sm text-gray-600">
              Không hiểu câu nào thì chạm vào khung thoại để nghe lại và xem nghĩa.
            </p>
          </>
        )}
        {walking && <p className="pt-10 text-center text-base text-gray-500">Gấu đang đi...</p>}
        {scene && !walking && turn === 'won' && (
          <>
            <div className="rounded-2xl bg-teal-100 p-3 text-center text-teal-700">
              <p className="text-xl">{scene.options[0].hanzi}</p>
              <p className="text-sm">{scene.options[0].pinyin}</p>
              <p className="text-sm">{scene.options[0].meaning}</p>
            </div>
            <button onClick={next} className="w-full rounded-2xl bg-brand-700 py-3 text-lg text-white">
              {index + 1 < trip.scenes.length ? 'Đi tiếp →' : 'Nhận quà 🎁'}
            </button>
          </>
        )}
        {scene && !walking && turn !== 'won' &&
          order.map((i) => {
            const option = scene.options[i]
            const wrong = tried.includes(i)
            return (
              <button
                key={i}
                onClick={() => choose(i)}
                disabled={wrong}
                className={`w-full rounded-2xl border-2 px-4 py-1.5 text-left transition [@media(max-height:620px)]:px-3 [@media(max-height:620px)]:py-1 ${
                  wrong
                    ? 'border-red-200 bg-red-50 text-gray-500'
                    : chosen === i && turn === 'talking'
                      ? 'border-brand-500 bg-brand-50 text-gray-800'
                      : 'border-brand-200 bg-white text-gray-800'
                }`}
              >
                <span className="block text-lg leading-tight [@media(max-height:620px)]:text-base">{option.hanzi}</span>
                <span className="block text-xs text-brand-600">
                  {/* Sai roi thi doi phien am lay nghia, hien ca hai se dai them dong va day nut khoi man hinh */}
                  {wrong ? <span className="text-gray-600">{option.meaning}</span> : option.pinyin}
                </span>
              </button>
            )
          })}
      </div>
    </div>
  )
}

export default function PandaAdventure({ pet, dailyXp, stage, worn, onFinish, onExit }) {
  const [trip, setTrip] = useState(null)
  return (
    <div
      className="fixed inset-0 z-40 mx-auto flex max-w-md flex-col overflow-hidden bg-canvas pt-[calc(max(env(safe-area-inset-top),20px)_+_8px)]"
      role="dialog"
      aria-modal="true"
      aria-label="Phiêu lưu cùng gấu"
    >
      {trip ? (
        <Trip trip={trip} stage={stage} worn={worn} onFinish={onFinish} onExit={() => setTrip(null)} />
      ) : (
        <TripMap pet={pet} dailyXp={dailyXp} onPick={setTrip} onExit={onExit} />
      )}
    </div>
  )
}

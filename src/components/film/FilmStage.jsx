import { useEffect, useRef, useState } from 'react'
import PandaPet from '../PandaPet'
import PetScene from '../PetScene'
import { PAL_ITEMS } from '../petArt/body'
import { MORE_ITEMS } from '../petArt/moreOutfits'

const MOVE_MS = 900

// Don cac canh tu dau toi `index` thanh san khau hien tai. `do` chi thuoc ve canh khai bao no.
export function stageAt(film, index) {
  let room = null
  let dark = false
  const actors = {}
  film.shots.slice(0, index + 1).forEach((shot, i) => {
    room = shot.room ?? room
    dark = shot.dark ?? dark
    for (const id of Object.keys(actors)) delete actors[id].do
    for (const [id, change] of Object.entries(shot.put ?? {})) {
      if (change === null) delete actors[id]
      else actors[id] = { ...actors[id], ...change, since: actors[id]?.since ?? i }
    }
  })
  return { room, dark, actors }
}

function Body({ art, actor, talking }) {
  if (art === 'panda') return <PandaPet stage={2} worn={actor.worn ?? {}} mood={actor.mood ?? (talking ? 'love' : 'happy')} className="h-full" />
  if (art) return <svg viewBox="-6 146 66 72" className="h-full overflow-visible" aria-hidden="true">{PAL_ITEMS[art] || MORE_ITEMS[art]}</svg>
  return <svg viewBox="0 0 100 100" className="h-full" aria-hidden="true"><text x="50" y="84" textAnchor="middle" fontSize="84">{actor.emoji}</text></svg>
}

function Actor({ art, actor, talking, shot }) {
  const [walking, setWalking] = useState(false)
  const lastX = useRef(actor.x)
  useEffect(() => {
    if (lastX.current === actor.x) return undefined
    lastX.current = actor.x
    setWalking(true)
    const t = setTimeout(() => setWalking(false), MOVE_MS)
    return () => clearTimeout(t)
  }, [actor.x])
  const action = walking && art ? 'pet-walk' : actor.do ?? (talking ? 'pet-bubble' : '')
  return (
    <div
      className="absolute ease-in-out"
      style={{ left: `${actor.x}%`, bottom: `${4 + (actor.y ?? 0)}%`, height: `${actor.h ?? (art === 'panda' ? 56 : art ? 36 : 20)}%`, transition: `left ${MOVE_MS}ms, bottom ${MOVE_MS}ms, height ${MOVE_MS}ms` }}
    >
      <div className="animate-pop-in h-full">
        {/* key doi theo canh de dong tac mot lan chay lai tu dau */}
        <div key={actor.do ? shot : 'still'} className={`flex h-full -translate-x-1/2 justify-center`}>
          <div className={`h-full ${action}`}><Body art={art} actor={actor} talking={talking} /></div>
        </div>
      </div>
    </div>
  )
}

// Man anh 4:3. Nhan vat truot tu cho cu sang cho moi nen giong phim chu khong phai truyen tranh.
export default function FilmStage({ film, index }) {
  const { room, dark, actors } = stageAt(film, index)
  const shot = film.shots[index]
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden bg-black">
      <div key={room} className="animate-pop-in absolute inset-0"><PetScene room={room} /></div>
      {dark && <div className="absolute inset-0 bg-[#0b0a24]/65" />}
      {Object.entries(actors).map(([id, actor]) => (
        <Actor key={id} art={film.cast[id]?.art} actor={actor} talking={shot.who === id} shot={index} />
      ))}
    </div>
  )
}

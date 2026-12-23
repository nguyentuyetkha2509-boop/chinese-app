import PetGameOver from './PetGameOver'
import PetScene from './PetScene'

// Khung chung cua cac tro luyen doc: nen, nut thoat, diem va man ket thuc.
export default function ReadingGameShell({ label, room, status, score, over, title, record, stage, worn, onAgain, onEnd, children }) {
  return (
    <div className="fixed inset-0 z-40 mx-auto flex max-w-md flex-col overflow-hidden" role="dialog" aria-modal="true" aria-label={label}>
      <PetScene room={room} />
      <div className="absolute inset-0 bg-white/40" />
      <div className="relative flex items-center justify-between px-4 pt-[calc(max(env(safe-area-inset-top),20px)_+_8px)]">
        <button onClick={() => onEnd(score)} aria-label="Thoát trò chơi" className="-ml-2 flex h-11 w-11 items-center justify-center rounded-full bg-white/80 text-2xl text-gray-600">
          ✕
        </button>
        <span className="rounded-full bg-white/90 px-4 py-1.5 text-base text-teal-700">
          {over ? '' : `${status} · `}⭐ {score}
        </span>
      </div>
      {over ? (
        <div className="relative flex flex-1 flex-col overflow-hidden bg-white/70">
          <PetGameOver title={title} record={record} stage={stage} worn={worn} onAgain={() => onAgain(score)} onEnd={() => onEnd(score)} />
        </div>
      ) : (
        children
      )}
    </div>
  )
}

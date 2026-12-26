import PandaPet from './PandaPet'

// Man ket sau phim, sau bai hat. result: { correct, total, first, leaves, xp }
export default function ShowResult({ result, stage, worn, again, onAgain, onExit }) {
  return (
    <div className="flex-1 overflow-y-auto rounded-t-3xl bg-canvas px-4 pb-8 pt-4 text-center">
      <div className="pet-jump"><PandaPet mood="love" stage={stage} worn={worn} className="mx-auto h-48" /></div>
      <p className="mt-2 text-2xl text-brand-800">{result.correct === result.total ? 'Đúng hết luôn!' : `Đúng ${result.correct}/${result.total} câu`}</p>
      <p className="mt-1 text-base text-gray-700">{result.first ? `+${result.leaves} lá trúc · +${result.xp} XP` : 'Lần này xem cho vui, quà đã nhận rồi nhé!'}</p>
      <button onClick={onExit} className="mt-5 w-full rounded-2xl bg-brand-700 py-3 text-lg text-white">Chọn tiếp</button>
      <button onClick={onAgain} className="mt-2 w-full rounded-2xl bg-white py-3 text-lg text-brand-700">{again}</button>
    </div>
  )
}

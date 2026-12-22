import PandaPet from './PandaPet'

// Man ket thuc chung cua cac tro choi voi gau. "Choi lai" dat truoc vi dang vui thi
// khong nen bat nguoi choi di vong qua trang gau moi choi tiep duoc.
export default function PetGameOver({ title, record, stage, worn, onAgain, onEnd, children }) {
  return (
    <div className="flex-1 overflow-y-auto px-4 pb-8 text-center">
      <div className="pet-jump">
        <PandaPet mood="love" stage={stage} worn={worn} className="mx-auto h-52" />
      </div>
      <p className="mt-2 text-2xl text-brand-800">{title}</p>
      {record && <p className="animate-pop-in mt-1 text-lg text-sun-700">🏆 Kỷ lục mới!</p>}
      {children}
      <button onClick={onAgain} className="mt-5 w-full rounded-2xl bg-brand-700 py-3 text-lg text-white">
        Chơi lại
      </button>
      <button onClick={onEnd} className="mt-2 w-full rounded-2xl bg-white py-3 text-lg text-brand-700">
        Về với gấu
      </button>
    </div>
  )
}

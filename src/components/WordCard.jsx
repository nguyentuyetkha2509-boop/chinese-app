import { speakChinese } from '../lib/tts'
import { VolumeIcon } from './Icons'
import { accentFor } from '../lib/colors'
import PictographIcon, { PICTOGRAPH_HINTS, hasPictograph } from './PictographIcon'
import { getRadicalHint, getRadicalSymbol, hasRadicalHint } from '../lib/radicals'

// The mot tu trong danh sach cua bai: cham de nghe, kem meo nho va cau vi du.
export default function WordCard({ word, index: i }) {
  const accent = accentFor(i)
  return (
    <div
      className={`animate-card-in rounded-2xl border-l-4 bg-white p-4 shadow-sm ${accent.leftBorder}`}
      style={{ animationDelay: `${Math.min(i, 10) * 40}ms` }}
    >
      <button
        onClick={() => speakChinese(word.hanzi)}
        className="flex w-full items-center justify-between text-left"
      >
        <div>
          <p className="text-2xl text-gray-800">{word.hanzi}</p>
          <p className={`text-sm ${accent.text}`}>{word.pinyin}</p>
          <p className="text-sm text-gray-500">{word.meaning}</p>
        </div>
        <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${accent.bg} ${accent.text}`}>
          <VolumeIcon width={22} height={22} />
        </span>
      </button>
      {hasPictograph(word.hanzi) && (
        <div className="mt-3 flex items-center gap-2 rounded-xl bg-sun-100 p-2.5">
          <PictographIcon char={word.hanzi} className="h-9 w-9 shrink-0 text-sun-700" />
          <p className="text-xs text-gray-700">💡 {PICTOGRAPH_HINTS[word.hanzi]}</p>
        </div>
      )}
      {!hasPictograph(word.hanzi) && hasRadicalHint(word.hanzi) && (
        <div className="mt-3 flex items-center gap-2 rounded-xl bg-teal-100 p-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-lg text-teal-700">
            {getRadicalSymbol(word.hanzi)}
          </span>
          <p className="text-xs text-gray-700">🧩 {getRadicalHint(word.hanzi)}</p>
        </div>
      )}
      {word.example && (
        <button
          onClick={() => speakChinese(word.example.hanzi)}
          className={`mt-3 w-full rounded-xl p-3 text-left ${accent.bg}`}
        >
          <p className="text-base text-gray-800">{word.example.hanzi}</p>
          <p className={`text-xs ${accent.text}`}>{word.example.pinyin}</p>
          <p className="text-xs text-gray-600">{word.example.meaning}</p>
        </button>
      )}
    </div>
  )
}

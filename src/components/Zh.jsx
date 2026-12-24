import { tokens } from '../lib/exam'

// Chu Han viet cach nhau theo tu, hien lien nhau, co the kem phien am tren dau tung tu nhu de thi that.
// blank: noi dung dien vao cho trong (___).
export default function Zh({ text, pinyin = false, blank, blankPinyin, className = '' }) {
  return (
    <span lang="zh-CN" className={`${pinyin ? 'leading-[2.1]' : 'leading-relaxed'} ${className}`}>
      {tokens(text).map(({ t, p }, i) => {
        if (t === '___') {
          const box = <span className="mx-1 inline-block min-w-[2.6em] max-w-full rounded-lg border-b-2 border-brand-500 bg-brand-50 px-1 text-center text-brand-700">{blank || '\u00a0'}</span>
          return blankPinyin ? <ruby key={i}>{box}<rt className="text-sm text-brand-600">{blankPinyin}</rt></ruby> : <span key={i}>{box}</span>
        }
        return pinyin && p ? (
          <ruby key={i} className="mr-[3px]">{t}<rt className="text-[0.62em] font-normal text-brand-600">{p}</rt></ruby>
        ) : (
          <span key={i}>{t}</span>
        )
      })}
    </span>
  )
}

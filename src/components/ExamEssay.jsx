import { useState } from 'react'
import { askDeepseek, DeepseekError, hasDeepseekKey } from '../lib/deepseek'
import { countHan, essayOf, plain } from '../lib/exam'
import MarkdownLite from './MarkdownLite'

const promptFor = (hsk) => `Bạn là giám khảo chấm phần viết HSK${hsk} cho người Việt. Trả lời bằng tiếng Việt, ngắn gọn, theo thứ tự:
1. "Mức": chọn một trong ba: Tốt, Tạm được, Chưa được.
2. "Lỗi cần sửa": từng lỗi và lý do (không có thì ghi "Không có lỗi").
3. "Bài đã sửa": viết lại bằng tiếng Trung.`

// Doan van go bang ban phim, vi viet tay hon 80 chu tren dien thoai qua cuc va thi may cung la go
export default function ExamEssay({ question, answer, shown, onAnswer }) {
  const text = essayOf(answer)
  const count = countHan(text)
  const { min } = question.part
  const [ai, setAi] = useState(null) // { busy } | { text } | { error }

  async function ask() {
    setAi({ busy: true })
    try {
      setAi({ text: await askDeepseek([{ role: 'system', content: promptFor(question.hsk) }, { role: 'user', content: `Đề: ${plain(question.text)}\n${question.pics ? `Nội dung tranh: ${question.vi}\n` : ''}Bài viết: ${text}` }]) })
    } catch (e) {
      setAi({ error: e instanceof DeepseekError ? e.message : 'Có lỗi xảy ra, thử lại sau.' })
    }
  }

  if (shown) {
    return (
      <div className="mt-3">
        <p className="text-sm text-gray-700">Bài của bạn ({count} chữ)</p>
        <p className="mt-1 whitespace-pre-wrap break-words rounded-2xl bg-white p-3 text-xl leading-relaxed text-gray-900" lang="zh-CN">{text || 'Chưa viết'}</p>
        {text && hasDeepseekKey() && !ai?.text && (
          <button onClick={ask} disabled={ai?.busy} className="mt-2 min-h-[46px] w-full rounded-2xl bg-sky-600 text-base text-white disabled:opacity-60">{ai?.busy ? 'AI đang chấm...' : '🤖 Nhờ AI chấm và sửa lỗi'}</button>
        )}
        {ai?.error && <p className="mt-2 text-base text-red-700">{ai.error}</p>}
        {ai?.text && <div className="mt-2 whitespace-pre-wrap rounded-2xl bg-sky-100 p-3 text-base text-gray-900"><MarkdownLite text={ai.text} /></div>}
      </div>
    )
  }
  return (
    <div className="mt-3">
      <textarea
        value={text}
        onChange={(e) => onAnswer({ text: e.target.value })}
        rows={min >= 200 ? 11 : 7}
        lang="zh-CN"
        aria-label="Bài viết của bạn"
        placeholder="在这里写……"
        className="block w-full resize-none rounded-2xl border-2 border-gray-300 bg-white p-3 text-xl leading-relaxed text-gray-900 focus:border-brand-600 focus:outline-none"
      />
      <p className={`mt-1 text-right text-base ${count >= min ? 'text-teal-700' : 'text-gray-600'}`}>{count}/{min} chữ{count >= min ? ' ✓' : ''}</p>
      <p className="text-sm text-gray-600">Gõ bằng bàn phím tiếng Trung (pinyin) của điện thoại. Dấu câu không tính vào số chữ.</p>
    </div>
  )
}

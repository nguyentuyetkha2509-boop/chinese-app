// So cau nguoi hoc doc (chu ma may nghe ra) voi cau mau, tra ve tung chu dung hay sai.
// Ham thuan de kiem tra duoc bang script.
//
// May nhan giong hay viet ra chu dong am (他/她/它, 再/在) du nguoi hoc doc dung, nen phai so
// theo phien am chu khong chi so mat chu. Cung van ma khac thanh thi tinh la 'tone': kha nang cao
// la sai thanh dieu, nhung van chi la phong doan vi may khong cham thanh dieu truc tiep.
import { CHAR_PINYIN } from '../data/charPinyin'

const HAN = /[㐀-鿿]/
const DIGITS = '零一二三四五六七八九'
const UNITS = ['', '十', '百', '千']
// Chu co hai cach doc, bang phien am chi giu mot, nen coi ca nhom la mot am
const SAME = [['的', '地', '得'], ['二', '两'], ['块', '元'], ['号', '日']]
// 儿 cuoi van (哪儿, 玩儿) may hay bo qua, khong bat loi
const ERHUA_AFTER = '哪那这玩点边会份事'

const stripTone = (p) => p.normalize('NFD').replace(/[\u0300\u0301\u0304\u030c]/g, '').normalize('NFC')

function sectionToHan(n) {
  const s = String(n)
  let out = ''
  let zero = false
  for (let i = 0; i < s.length; i += 1) {
    const d = Number(s[i])
    if (d === 0) {
      zero = out !== ''
      continue
    }
    out += (zero ? '零' : '') + DIGITS[d] + UNITS[s.length - 1 - i]
    zero = false
  }
  return out.replace(/^一十/, '十')
}

// May tra ve chu so ("7点", "98平方米") con bai viet bang chu Han
export function numberToHan(text) {
  const n = Number(text)
  if (n === 0) return '零'
  if (n >= 100000000) return digitsToHan(text)
  if (n < 10000) return sectionToHan(n)
  const rest = n % 10000
  return `${sectionToHan(Math.floor(n / 10000))}万${rest ? (rest < 1000 ? '零' : '') + sectionToHan(rest) : ''}`
}

const digitsToHan = (text) => [...text].map((d) => DIGITS[Number(d)]).join('')
const replaceNumbers = (text, fn) => text.replace(/(\d),(?=\d{3})/g, '$1').replace(/\d+/g, fn)

function likeness(a, b) {
  if (a === b || SAME.some((g) => g.includes(a) && g.includes(b))) return 1
  const pa = CHAR_PINYIN[a]
  const pb = CHAR_PINYIN[b]
  if (!pa || !pb) return 0
  if (pa === pb) return 1
  return stripTone(pa) === stripTone(pb) ? 0.5 : 0
}

// Can hang hai chuoi theo dung thu tu (quy hoach dong) de doc thieu hay lap mot chu khong lam hong ca cau
function align(target, heard) {
  const best = Array.from({ length: target.length + 1 }, () => new Array(heard.length + 1).fill(0))
  for (let i = target.length - 1; i >= 0; i -= 1) {
    for (let j = heard.length - 1; j >= 0; j -= 1) {
      best[i][j] = Math.max(best[i + 1][j], best[i][j + 1], best[i + 1][j + 1] + likeness(target[i], heard[j]))
    }
  }
  const marks = new Array(target.length).fill(0)
  let i = 0
  let j = 0
  while (i < target.length && j < heard.length) {
    const like = likeness(target[i], heard[j])
    if (like > 0 && best[i][j] === best[i + 1][j + 1] + like) {
      marks[i] = like
      i += 1
      j += 1
    } else if (best[i][j] === best[i + 1][j]) i += 1
    else j += 1
  }
  return marks
}

// Tra ve { score: 0-100, chars: [{ char, mark }] }; mark: ok | tone | miss | skip (dau cau, chu khong cham)
export function matchSpeech(sentence, heard) {
  const all = [...sentence]
  const graded = all.map((c, i) => HAN.test(c) && !(c === '儿' && ERHUA_AFTER.includes(all[i - 1] ?? ' ')))
  const target = all.filter((_, i) => graded[i])
  const total = (marks) => marks.reduce((sum, m) => sum + m, 0)
  const marks = [numberToHan, digitsToHan]
    .map((fn) => align(target, [...replaceNumbers(heard, fn)].filter((c) => HAN.test(c))))
    .sort((a, b) => total(b) - total(a))[0]
  let k = 0
  const chars = all.map((char, i) => {
    if (!graded[i]) return { char, mark: 'skip' }
    const m = marks[k]
    k += 1
    return { char, mark: m === 1 ? 'ok' : m > 0 ? 'tone' : 'miss' }
  })
  return { score: target.length ? Math.round((total(marks) / target.length) * 100) : 0, chars }
}

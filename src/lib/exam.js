// Logic cua de thi thu: tra phien am, dung de, cham diem. Du lieu o src/data/exams.js.
import { ALL_WORDS } from '../data/levels'
import { writtenRight } from './examWrite'

// Ten rieng, tu ghep don gian va so khong co muc rieng trong kho tu, hoac chu da am can doc dung cho nay.
const EXAM_WORDS = {
  王: 'Wáng', 李: 'Lǐ', 小月: 'Xiǎoyuè', 小明: 'Xiǎomíng', 小李: 'Xiǎo Lǐ', 小王: 'Xiǎo Wáng', 小张: 'Xiǎo Zhāng', 上海: 'Shànghǎi',
  那个: 'nàge', 这个: 'zhège', 每天: 'měi tiān', 很多: 'hěn duō', 点儿: 'diǎnr', 去过: 'qùguo', 你好: 'nǐ hǎo', 牛肉: 'niúròu',
  火车站: 'huǒchēzhàn', 上去: 'shàngqu', 学会: 'xuéhuì', 另: 'lìng', 熊猫: 'xióngmāo', 一下: 'yíxià', 第一: 'dì-yī', 第三: 'dì-sān',
  重: 'zhòng', 正: 'zhèng', 提: 'tí', 倒: 'dào', 一百: 'yìbǎi', 星期五: 'xīngqīwǔ', 星期六: 'xīngqīliù',
  折: 'zhé', 找过: 'zhǎoguo', 星期一: 'xīngqīyī', 星期三: 'xīngqīsān', 两百: 'liǎngbǎi', 一两: 'yì-liǎng', 看看: 'kànkan', 听听: 'tīngting', 试试: 'shìshi', 想想: 'xiǎngxiang', 说说话: 'shuōshuo huà',
  学生卡: 'xuéshēngkǎ', 花钱: 'huā qián', 猴子: 'hóuzi', 花草: 'huācǎo', 早睡早起: 'zǎo shuì zǎo qǐ', 面馆: 'miànguǎn', 想过: 'xiǎngguo', 洗过: 'xǐguo', 发生过: 'fāshēngguo', 湖边: 'húbiān', 河边: 'hébiān', 水边: 'shuǐbiān',
  中山: 'Zhōngshān', 四川: 'Sìchuān', 云南: 'Yúnnán', 广州: 'Guǎngzhōu', 安乐: 'Ānlè', 小林: 'Xiǎo Lín', 记错: 'jìcuò', 买到: 'mǎidào', 天天: 'tiāntiān', 每年: 'měi nián', 开往: 'kāiwǎng', 大雪: 'dàxuě', 休息室: 'xiūxishì',
  好用: 'hǎoyòng', 来说: 'lái shuō', 新家: 'xīn jiā', 昨晚: 'zuówǎn', 用水: 'yòngshuǐ', 老奶奶: 'lǎo nǎinai', 花店: 'huādiàn', 考上: 'kǎoshang', 那天: 'nà tiān', 哪个: 'nǎge', 海洋馆: 'hǎiyángguǎn', 早起: 'zǎoqǐ', 好几: 'hǎojǐ',
  马拉松: 'mǎlāsōng', 还好: 'háihǎo', 做事: 'zuò shì', 电影票: 'diànyǐngpiào', 鸟儿: 'niǎor', 虫: 'chóng', 到了: 'dàole', 这种: 'zhè zhǒng', 打乱: 'dǎluàn', 搬走: 'bānzǒu', 搬到: 'bāndào', 移走: 'yízǒu', 村子: 'cūnzi', 村民: 'cūnmín',
  大树: 'dà shù', 写信: 'xiě xìn', 留下来: 'liú xiàlai', 别处: 'biéchù', 跟着: 'gēnzhe', 走到: 'zǒudào', 一刻: 'yíkè', 少于: 'shǎo yú', 短文: 'duǎnwén',
  看书: 'kàn shū', 爸妈: 'bàmā', 大雨: 'dàyǔ', 尝尝: 'chángchang', 今晚: 'jīnwǎn', 近几年: 'jìn jǐ nián', 年轻人: 'niánqīngrén', 天气预报: 'tiānqì yùbào', 会议室: 'huìyìshì', 诺贝尔奖: 'Nuòbèi\'ěr Jiǎng', 三分之一: 'sān fēnzhī yī', 三分之二: 'sān fēnzhī èr',
  李明: 'Lǐ Míng', 林小雨: 'Lín Xiǎoyǔ', 小雨: 'Xiǎoyǔ', 陈: 'Chén', 何: 'Hé', 丁远: 'Dīng Yuǎn', 马青山: 'Mǎ Qīngshān', 孙晓峰: 'Sūn Xiǎofēng', 陆羽: 'Lù Yǔ', 中东: 'Zhōngdōng',
  // HSK5-6: tu ghep don gian
  不是: 'bú shì', 赶走: 'gǎnzǒu', 听懂: 'tīngdǒng', 油钱: 'yóuqián', 鸟叫: 'niǎojiào', 扫地: 'sǎodì', 面条: 'miàntiáo', 凉茶: 'liángchá', 公交卡: 'gōngjiāokǎ', 古时候: 'gǔ shíhou', 射箭: 'shèjiàn', 一天: 'yì tiān',
  轻轻: 'qīngqīng', 瓶口: 'píngkǒu', 面包店: 'miànbāodiàn', 店员: 'diànyuán', 袋子: 'dàizi', 气压: 'qìyā', 甜味: 'tiánwèi', 咸味: 'xiánwèi', 饭菜: 'fàncài', 开门: 'kāimén', 关门: 'guānmén', 旧书: 'jiù shū',
  周六: 'zhōuliù', 周五: 'zhōuwǔ', 看上: 'kànshang', 扔掉: 'rēngdiào', 钟表: 'zhōngbiǎo', 几十: 'jǐshí', 纸条: 'zhǐtiáo', 拿错: 'nácuò', 表示: 'biǎoshì', 小岛: 'xiǎodǎo', 行李箱: 'xínglixiāng', 小狗: 'xiǎogǒu',
  雨伞: 'yǔsǎn', 小小: 'xiǎoxiǎo', 走出: 'zǒuchū', 倒掉: 'dàodiào', 剩菜: 'shèngcài', 鼓手: 'gǔshǒu', 鼓声: 'gǔshēng', 短视频: 'duǎnshìpín', 眼镜店: 'yǎnjìngdiàn', 模特: 'mótè', 小店: 'xiǎodiàn', 最先: 'zuìxiān',
  喝到: 'hēdào', 小城: 'xiǎochéng', 理发店: 'lǐfàdiàn', 会员卡: 'huìyuánkǎ', 开店: 'kāidiàn', 心理学家: 'xīnlǐxuéjiā', 下列: 'xiàliè', 喝酒: 'hē jiǔ', 打碎: 'dǎsuì', 发白: 'fābái', 请到: 'qǐngdào', 人心: 'rénxīn',
  街区: 'jiēqū', 走走: 'zǒuzou', 停停: 'tíngting', 逛逛: 'guàngguang', 聊聊天儿: 'liáoliao tiānr', 注意到: 'zhùyìdào', 组织者: 'zǔzhīzhě', 老年人: 'lǎoniánrén', 近路: 'jìnlù', 记忆力: 'jìyìlì', 做过: 'zuòguo', 留在: 'liúzài',
  闭上: 'bìshang', 语文: 'yǔwén', 数学: 'shùxué', 当地人: 'dāngdìrén', 辈子: 'bèizi', 女孩: 'nǚhái', 看过: 'kànguo', 古书: 'gǔshū', 修过: 'xiūguo', 遇到过: 'yùdàoguo', 医书: 'yīshū', 退烧: 'tuìshāo',
  浅色: 'qiǎnsè', 看不见: 'kànbujiàn', 绳: 'shéng', 说说: 'shuōshuo', 画画儿: 'huà huàr', 整夜: 'zhěngyè', 雨声: 'yǔshēng', 放在: 'fàngzài', 木桥: 'mùqiáo', 找回: 'zhǎohuí', 喝茶: 'hē chá', 不自觉: 'bú zìjué',
  注意力: 'zhùyìlì', 想象力: 'xiǎngxiànglì', 边上: 'biānshang', 大风: 'dàfēng', 十几: 'shíjǐ', 沙地: 'shādì', 叶: 'yè', 太多: 'tài duō', 消防员: 'xiāofángyuán', 墙角: 'qiángjiǎo', 装上: 'zhuāngshang', 独居: 'dújū',
  跑到: 'pǎodào', 下达: 'xiàdá', 变色: 'biànsè', 游过: 'yóuguò', 瓶盖: 'pínggài', 跑出: 'pǎochū', 水池: 'shuǐchí', 阵阵: 'zhènzhèn', 大城市: 'dà chéngshì', 两千: 'liǎngqiān', 大块: 'dàkuài', 运到: 'yùndào',
  化掉: 'huàdiào', 里外: 'lǐwài', 百姓: 'bǎixìng', 尝到: 'chángdào', 冰凉: 'bīngliáng', 甜水: 'tiánshuǐ', 上千: 'shàngqiān', 吃到: 'chīdào', 上文: 'shàngwén', 山体: 'shāntǐ', 可能性: 'kěnéngxìng', 无权: 'wúquán',
  取走: 'qǔzǒu', 取回: 'qǔhuí', 卖给: 'màigěi', 字数: 'zìshù', 五月: 'wǔyuè', 四月: 'sìyuè', 南门: 'nánmén', 带走: 'dàizǒu', 小城市: 'xiǎo chéngshì', 谈谈: 'tántan', 各种各样: 'gèzhǒng-gèyàng', 表姐: 'biǎojiě',
  学到: 'xuédào', 想要: 'xiǎngyào'
}
const DIGITS = { 一: 'yī', 二: 'èr', 三: 'sān', 四: 'sì', 五: 'wǔ', 六: 'liù', 七: 'qī', 八: 'bā', 九: 'jiǔ', 十: 'shí', 百: 'bǎi', 千: 'qiān' }

const byHanzi = new Map()
for (const w of ALL_WORDS) if (!byHanzi.has(w.hanzi)) byHanzi.set(w.hanzi, w.pinyin)

const isNumber = (t) => t.length > 1 && [...t].every((c) => DIGITS[c])
const lookup = (t) => EXAM_WORDS[t] ?? (isNumber(t) ? [...t].map((c) => DIGITS[c]).join('') : byHanzi.get(t) ?? DIGITS[t] ?? null)
const FOURTH = /^[^āáǎēéěīíǐōóǒūúǔǖǘǚ]*[àèìòùǜ]/

// Bien dieu cua 一 va 不 theo am dau cua tu dung sau
function sandhi(token, prev, next) {
  const after = next ? lookup(next) : null
  if (token === '不') return after && FOURTH.test(after) ? 'bú' : 'bù'
  if (prev && prev === next) return 'yi'
  if (!after || prev === '月' || next === '月') return 'yī'
  return FOURTH.test(after) ? 'yí' : 'yì'
}

// Chu da am doc theo cho dung: 一只狗 la zhī, 跑得快 la de nhung 得了第三名 la dé
function reading(token, prev, next) {
  if (token === '一' || token === '不') return sandhi(token, prev, next)
  if (token === '只' && (prev === '一' || prev === '两')) return 'zhī'
  if (token === '得') return next === '了' || next?.startsWith('第') ? 'dé' : 'de'
  if (token === '着' && prev === '不') return 'zháo'
  if (token === '长' && (next === '得' || next === '在')) return 'zhǎng'
  return lookup(token)
}

const HAN = /[一-鿿]/

// Chuoi viet cach nhau theo tu -> [{ t, p }], p la phien am (null voi dau cau, cho trong).
// Tu nao doc khac kho tu, hoac khong co trong kho, thi ghi kem cach doc ngay trong de: 只|zhī
export function tokens(text) {
  const list = text.split(/\s+/).filter(Boolean)
  const words = list.map((w) => w.split('|')[0])
  return list.map((w, i) => {
    const [t, own] = w.split('|')
    return { t, p: own ?? (HAN.test(t) ? reading(t, words[i - 1], words[i + 1]) : null) }
  })
}

export const plain = (text) => text.replace(/\|\S+/g, '').replace(/\s+/g, '')

// 'A/B' hoi thoai -> [{ who, text }]
export const speakers = (text) =>
  text.split('/').map((part) => {
    const m = part.match(/^([男女])：\s*(.*)$/)
    return m ? { who: m[1], text: m[2] } : { who: null, text: part }
  })

// Cac cau de doc: giong nam tram, giong nu cao de phan biet hai nguoi du may chi co mot giong
const PITCH = { 男: 0.7, 女: 1.2 }
export function audioLines(item) {
  const lines = speakers(item.say).map((s) => ({ hanzi: plain(s.text), pitch: PITCH[s.who] ?? 1 }))
  if (item.q) lines.push({ hanzi: plain(item.q), pitch: 1 })
  return lines
}

// Xao co hat giong, de mo lai bai do van thay dung thu tu dap an cu
function seeded(seed) {
  let s = seed % 2147483647 || 1
  return () => (s = (s * 48271) % 2147483647) / 2147483647
}
function shuffleWith(list, rnd) {
  const a = [...list]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// Trai phang de thanh cac cau. options: [{ id, value }], id dung la `right`.
export function buildPaper(exam, seed) {
  const rnd = seeded(seed)
  let no = 0
  let lead = {}
  return exam.sections.map((section) => ({
    ...section,
    // same: nhom cau thu hai cua cung mot phan, giu so phan nhu de that
    partNos: section.parts.map((_, i) => section.parts.slice(0, i + 1).filter((p) => !p.same).length),
    questions: section.parts.flatMap((part, partIndex) => {
      const pool = part.type === 'pool' ? shuffleWith([...part.items.map((it) => it.a), ...(part.extra ? [part.extra] : [])].map((value, id) => ({ id, value })), rnd) : null
      return part.items.map((item, i) => {
        no += 1
        // Cau dau tien cua bai nghe: cac cau chung bai nghe thi chung so luot nghe
        if (!item.say || item.say !== lead.say) lead = { say: item.say, no }
        const options = pool ?? (part.type === 'choice' ? shuffleWith(item.o.map((value, id) => ({ id, value })), rnd) : [])
        return { ...item, no, lead: lead.no, hsk: exam.hsk, part, partIndex, options, right: pool ? i : 0 }
      })
    })
  }))
}

// Cac cau cung mot doan van (hoac cung bai sap xep doan) tra ve cung mot gia tri. De HSK1-4 khong co textVi nen la null.
export const passageOf = (q) => q.textVi ?? (q.part.kind === 'para' ? `para-${q.partIndex}` : null)
export const samePassage = (a, b) => Boolean(a && b) && passageOf(a) !== null && passageOf(a) === passageOf(b)

export const LETTERS = 'ABCDEF'
// Bai sap xep doan: thu tu nguoi hoc dang xep, moi vi tri mot chu cai
export const orderRow = (questions, answers, question) =>
  question.part.kind !== 'para' ? null : questions.filter((q) => q.partIndex === question.partIndex && q.part === question.part).map((q) => ({
    no: q.no, here: q.no === question.no, letter: LETTERS[q.options.findIndex((o) => o.id === answers[q.no])] ?? ''
  }))

// Cac cau phai tu viet ra, va trong do cac cau may khong cham duoc nen nguoi hoc tu cham
const HAND = ['write', 'sentence', 'essay']
export const isHand = (question) => HAND.includes(question.part.type)
export const isSelfGraded = (question) => question.part.type === 'sentence' || question.part.type === 'essay'
// Bai viet tay: { chars: [cac net cua tung chu], checked, self }. Ban nhap cu co the con kieu khac nen loc.
export const inkOf = (answer) => (Array.isArray(answer?.chars) ? answer.chars : [])

export const countHan = (text) => (text.match(/[一-鿿]/g) ?? []).length
export const essayOf = (answer) => (typeof answer?.text === 'string' ? answer.text : '')

export const isAnswered = (question, answer) => (question.part.type === 'essay' ? essayOf(answer).trim() !== '' : isHand(question) ? inkOf(answer).some((c) => c.length > 0) : typeof answer === 'number')

// Cau tu dat thi may khong cham duoc nen nguoi hoc tu so voi cau mau; chu viet tay may cham, cham oan thi sua duoc.
export const needsSelf = (question, answer) => isSelfGraded(question) && isAnswered(question, answer) && answer.self === undefined

// Diem cua mot cau: 0, 0.5 hoac 1
export function pointsOf(question, answer) {
  if (!isAnswered(question, answer)) return 0
  if (!isHand(question)) return answer === question.right ? 1 : 0
  if (answer.self !== undefined) return answer.self
  return question.part.type === 'write' && writtenRight(answer.chars[0], question.a) ? 1 : 0
}
export const isRight = (question, answer) => pointsOf(question, answer) === 1

export const PASS_RATE = 0.6

// Moi phan toi da 100 diem nhu de that, dat khi tong tu 60%
export function gradePaper(paper, answers) {
  const sections = paper.map((s) => {
    const correct = s.questions.reduce((n, q) => n + pointsOf(q, answers[q.no]), 0)
    return { key: s.key, name: s.name, hanzi: s.hanzi, correct, total: s.questions.length, score: Math.round((correct / s.questions.length) * 100) }
  })
  const score = sections.reduce((n, s) => n + s.score, 0)
  const max = sections.length * 100
  return { sections, score, max, passed: score >= max * PASS_RATE }
}

export const countQuestions = (exam) => exam.sections.reduce((n, s) => n + s.parts.reduce((k, p) => k + p.items.length, 0), 0)
export const totalMinutes = (exam) => exam.sections.reduce((n, s) => n + s.minutes, 0)

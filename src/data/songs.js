// Bai hat cho phong nhac cua gau. Giai dieu la dan ca hoac nhac co dien da het ban quyen, loi Hoa tu dat
// bang tu de, KHONG chep loi co san.
//
// notes: so kieu gian pho, moi cum cach nhau bang dau cach la MOT chu Han trong loi.
//   "5:1" = not son dai 1 phach; "1'" cao mot quang tam; "5," thap mot quang tam; "3:.5~5:.5" la mot chu ngan hai not.
// chords: hop am ca bai, moi hop am dai `step` phach, bat dau sau `pickup` phach lay da.
// gaps: cau dien tu [so dong, tu dung, hai tu sai].
import { SONGS_MORE } from './songsMore'

const line = (hanzi, pinyin, meaning, notes) => ({ hanzi, pinyin, meaning, notes })

const T1 = '1:1 1:1 5:1 5:1 6:1 6:1 5:2'
const T2 = '4:1 4:1 3:1 3:1 2:1 2:1 1:2'
const T3 = '5:1 5:1 4:1 4:1 3:1 3:1 2:2'
const J1 = '3:1 3:1 3:2 3:1 3:1 3:2'
const J2 = '3:1 5:1 1:1.5 2:.5 3:4'
const J3 = '4:1 4:1 4:1.5 4:.5 4:1 3:1 3:2'
const M1 = '3:1 3:.5~5:.5 6:.5~1\':.5 1\':.5~6:.5 5:1 5:.5~6:.5 5:2'

export const SONGS = [
  {
    key: 'panda', level: 1, cover: '🐼', title: ['小小熊猫', 'Xiǎoxiǎo xióngmāo', 'Gấu trúc bé nhỏ'], tune: 'Giai điệu dân ca Pháp "Lấp lánh vì sao"',
    bpm: 104, root: 60, step: 2, chords: 'C C F C F C G C C F C G C F C G C C F C F C G C',
    lines: [
      line('小小熊猫真可爱', "Xiǎoxiǎo xióngmāo zhēn kě'ài", 'Gấu trúc bé nhỏ đáng yêu ghê', T1),
      line('白白肚子黑耳朵', 'Báibái dùzi hēi ěrduo', 'Bụng trắng trắng, đôi tai đen', T2),
      line('天天都想吃竹子', 'Tiāntiān dōu xiǎng chī zhúzi', 'Ngày nào cũng muốn ăn trúc', T3),
      line('吃完竹子就睡觉', 'Chīwán zhúzi jiù shuìjiào', 'Ăn xong trúc là đi ngủ', T3),
      line('小小熊猫真可爱', "Xiǎoxiǎo xióngmāo zhēn kě'ài", 'Gấu trúc bé nhỏ đáng yêu ghê', T1),
      line('我们都是好朋友', 'Wǒmen dōu shì hǎo péngyou', 'Chúng mình đều là bạn tốt', T2)
    ],
    gaps: [[1, '耳朵', '眼睛', '手'], [2, '竹子', '米饭', '苹果'], [3, '睡觉', '上学', '工作']]
  },
  {
    key: 'morning', level: 1, cover: '☀️', title: ['早上好', 'Zǎoshang hǎo', 'Chào buổi sáng'], tune: 'Giai điệu dân ca Pháp "Kìa con bướm vàng"',
    bpm: 112, root: 62, step: 4, chords: 'C C C C C C C C',
    lines: [
      line('太阳出来，太阳出来', 'Tàiyáng chūlái, tàiyáng chūlái', 'Mặt trời mọc rồi, mặt trời mọc rồi', '1:1 2:1 3:1 1:1 1:1 2:1 3:1 1:1'),
      line('早上好，早上好', 'Zǎoshang hǎo, zǎoshang hǎo', 'Chào buổi sáng, chào buổi sáng', '3:1 4:1 5:2 3:1 4:1 5:2'),
      line('快起床吃早饭', 'Kuài qǐchuáng chī zǎofàn', 'Mau dậy ăn sáng nào', '5:.75 6:.25 5:.75 4:.25 3:1 1:1'),
      line('快起床去学校', 'Kuài qǐchuáng qù xuéxiào', 'Mau dậy đến trường nào', '5:.75 6:.25 5:.75 4:.25 3:1 1:1'),
      line('一起走，一起走', 'Yìqǐ zǒu, yìqǐ zǒu', 'Cùng đi nào, cùng đi nào', '1:1 5,:1 1:2 1:1 5,:1 1:2')
    ],
    gaps: [[0, '太阳', '月亮', '小狗'], [2, '早饭', '晚饭', '苹果'], [3, '学校', '医院', '商店']]
  },
  {
    key: 'dinner', level: 1, cover: '🍚', title: ['妈妈做的饭', 'Māma zuò de fàn', 'Cơm mẹ nấu'], tune: 'Giai điệu dân ca Mỹ "Mary có con cừu nhỏ"',
    bpm: 116, root: 62, step: 4, chords: 'C C G C C C G C',
    lines: [
      line('妈妈做的饭好吃', 'Māma zuò de fàn hǎochī', 'Cơm mẹ nấu ngon lắm', '3:1 2:1 1:1 2:1 3:1 3:1 3:2'),
      line('有米饭，有鸡蛋', 'Yǒu mǐfàn, yǒu jīdàn', 'Có cơm, có trứng', '2:1 2:1 2:2 3:1 5:1 5:2'),
      line('爸爸吃了三大碗', 'Bàba chīle sān dà wǎn', 'Ba ăn ba bát to', '3:1 2:1 1:1 2:1 3:1 3:1 3:1'),
      line('我也再来一碗', 'Wǒ yě zài lái yì wǎn', 'Con cũng xin thêm một bát', '3:1 2:1 2:1 3:1 2:1 1:4')
    ],
    gaps: [[0, '妈妈', '老师', '朋友'], [1, '鸡蛋', '牛奶', '水果'], [2, '三', '五', '十']]
  },
  {
    key: 'birthday', level: 1, cover: '🎂', title: ['今天你生日', 'Jīntiān nǐ shēngrì', 'Hôm nay sinh nhật bạn'], tune: 'Giai điệu "Chúc mừng sinh nhật"',
    bpm: 108, root: 65, step: 3, pickup: 1, chords: 'C G G C C F C C',
    lines: [
      line('今天是你生日', 'Jīntiān shì nǐ shēngrì', 'Hôm nay sinh nhật bạn', '5,:.75 5,:.25 6,:1 5,:1 1:1 7,:2'),
      line('大家都来看你', 'Dàjiā dōu lái kàn nǐ', 'Mọi người đều đến thăm bạn', '5,:.75 5,:.25 6,:1 5,:1 2:1 1:2'),
      line('我们一起吃蛋糕', 'Wǒmen yìqǐ chī dàngāo', 'Chúng mình cùng ăn bánh kem', '5,:.75 5,:.25 5:1 3:1 1:1 7,:1 6,:1'),
      line('祝你天天开心', 'Zhù nǐ tiāntiān kāixīn', 'Chúc bạn ngày nào cũng vui', '4:.75 4:.25 3:1 1:1 2:1 1:2')
    ],
    gaps: [[0, '生日', '考试', '上班'], [2, '蛋糕', '面条', '饺子'], [3, '开心', '睡觉', '下雨']]
  },
  {
    key: 'park', level: 2, cover: '🌷', title: ['去公园', 'Qù gōngyuán', 'Đi công viên'], tune: 'Beethoven, "Khúc hoan ca"',
    bpm: 116, root: 62, step: 2, chords: 'C C G G C C C G C C G G C C G C',
    lines: [
      line('今天天气不冷不热', 'Jīntiān tiānqì bù lěng bú rè', 'Hôm nay trời không lạnh không nóng', '3:1 3:1 4:1 5:1 5:1 4:1 3:1 2:1'),
      line('我们一起去公园', 'Wǒmen yìqǐ qù gōngyuán', 'Chúng mình cùng đi công viên', '1:1 1:1 2:1 3:1 3:1.5 2:.5 2:2'),
      line('红花黄花都很漂亮', 'Hóng huā huáng huā dōu hěn piàoliang', 'Hoa đỏ hoa vàng đều rất đẹp', '3:1 3:1 4:1 5:1 5:1 4:1 3:1 2:1'),
      line('小鸟唱歌真好听', 'Xiǎoniǎo chànggē zhēn hǎotīng', 'Chim nhỏ hát nghe thật hay', '1:1 1:1 2:1 3:1 2:1.5 1:.5 1:2')
    ],
    gaps: [[1, '公园', '医院', '银行'], [2, '漂亮', '好吃', '便宜'], [3, '唱歌', '跳舞', '睡觉']]
  },
  {
    key: 'snow', level: 2, cover: '⛄', title: ['下雪了', 'Xià xuě le', 'Tuyết rơi rồi'], tune: 'J. Pierpont, "Chuông ngân vang"',
    bpm: 168, root: 60, step: 4, chords: 'C C C C F C G G C C C C F C G C',
    lines: [
      line('下雪了，下雪了', 'Xià xuě le, xià xuě le', 'Tuyết rơi rồi, tuyết rơi rồi', J1),
      line('大家真高兴', 'Dàjiā zhēn gāoxìng', 'Mọi người vui quá', J2),
      line('我们一起做雪人', 'Wǒmen yìqǐ zuò xuěrén', 'Chúng mình cùng đắp người tuyết', J3),
      line('你也来，我也来', 'Nǐ yě lái, wǒ yě lái', 'Bạn cũng đến, mình cũng đến', '3:1 2:1 2:1 3:1 2:2 5:2'),
      line('下雪了，下雪了', 'Xià xuě le, xià xuě le', 'Tuyết rơi rồi, tuyết rơi rồi', J1),
      line('外面白又白', 'Wàimiàn bái yòu bái', 'Bên ngoài trắng xóa', J2),
      line('穿上大衣戴帽子', 'Chuānshang dàyī dài màozi', 'Mặc áo khoác, đội mũ vào', J3),
      line('我们不怕冷', 'Wǒmen bú pà lěng', 'Chúng mình không sợ lạnh', '5:1 5:1 4:1 2:1 1:4')
    ],
    gaps: [[2, '雪人', '作业', '饭'], [5, '白', '黑', '红'], [6, '帽子', '眼镜', '手机'], [7, '冷', '热', '累']]
  },
  {
    key: 'train', level: 2, cover: '🚂', title: ['坐火车', 'Zuò huǒchē', 'Đi tàu hỏa'], tune: 'Giai điệu dân ca Mỹ "Chèo thuyền"',
    bpm: 276, root: 60, step: 6, chords: 'C C C C C C G C',
    lines: [
      line('我们坐火车', 'Wǒmen zuò huǒchē', 'Chúng mình đi tàu hỏa', '1:3 1:3 1:2 2:1 3:3'),
      line('火车开得快', 'Huǒchē kāi de kuài', 'Tàu hỏa chạy nhanh', '3:2 2:1 3:2 4:1 5:6'),
      line('看看山，看看水，看看花，看看人', 'Kànkan shān, kànkan shuǐ, kànkan huā, kànkan rén', 'Ngắm núi, ngắm sông, ngắm hoa, ngắm người', "1':1 1':1 1':1 5:1 5:1 5:1 3:1 3:1 3:1 1:1 1:1 1:1"),
      line('大家笑哈哈', 'Dàjiā xiào hāhā', 'Mọi người cười ha ha', '5:2 4:1 3:2 2:1 1:6')
    ],
    gaps: [[0, '火车', '飞机', '出租车'], [1, '快', '慢', '贵'], [3, '笑', '哭', '睡']]
  },
  {
    key: 'tea', level: 3, cover: '🍵', title: ['茉莉花茶', 'Mòlìhuā chá', 'Trà hoa nhài'], tune: 'Giai điệu dân ca Trung Quốc "Hoa nhài"',
    bpm: 84, root: 62, step: 4, chords: 'C C C C C F C C',
    lines: [
      line('请你喝杯茉莉茶', 'Qǐng nǐ hē bēi mòlì chá', 'Mời bạn uống chén trà nhài', M1),
      line('又香又热真好喝', 'Yòu xiāng yòu rè zhēn hǎohē', 'Vừa thơm vừa nóng, ngon ghê', M1),
      line('朋友快来坐一坐', 'Péngyou kuài lái zuò yi zuò', 'Bạn ơi mau đến ngồi một lát', '5:1 5:1 5:1 3:.5~5:.5 6:1 6:1 5:2'),
      line('我们慢慢说说话', 'Wǒmen mànmān shuōshuo huà', 'Chúng mình từ từ trò chuyện', '3:1 2:.5~3:.5 5:1 3:.5~2:.5 1:1 1:.5~2:.5 1:2')
    ],
    gaps: [[0, '茶', '咖啡', '水'], [1, '香', '冷', '贵'], [2, '朋友', '医生', '司机'], [3, '慢慢', '快快', '早早']]
  },
  {
    key: 'night', level: 3, cover: '🌙', title: ['晚安', "Wǎn'ān", 'Chúc ngủ ngon'], tune: 'Brahms, "Khúc hát ru"',
    bpm: 80, root: 60, step: 3, pickup: 1, chords: 'C C C G G G G C',
    lines: [
      line('晚安吧，小月亮', "Wǎn'ān ba, xiǎo yuèliang", 'Ngủ ngon nhé, trăng nhỏ', '3:.5 3:.5 5:1.5 3:.5 3:1 5:2'),
      line('天上的星星真多', 'Tiānshang de xīngxing zhēn duō', 'Sao trên trời nhiều ghê', "3:.5 5:.5 1':1 7:1.5 6:.5 6:1 5:1"),
      line('小小熊猫闭上眼', 'Xiǎoxiǎo xióngmāo bìshang yǎn', 'Gấu trúc bé nhỏ nhắm mắt lại', '2:.5 3:.5 4:1 2:1 2:.5 3:.5 4:2'),
      line('明天早上再见吧', 'Míngtiān zǎoshang zàijiàn ba', 'Sáng mai gặp lại nhé', "2:.5 4:.5 7:.5 6:.5 5:1 7:1 1':2")
    ],
    gaps: [[1, '星星', '小鸟', '白云'], [2, '眼', '门', '灯'], [3, '早上', '晚上', '中午']]
  },
  ...SONGS_MORE
]

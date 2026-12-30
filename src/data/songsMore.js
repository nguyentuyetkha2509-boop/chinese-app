// Bai hat HSK4-6 cho phong nhac. Luat ghi o dau songs.js: giai dieu da het ban quyen, loi Hoa tu dat.
const line = (hanzi, pinyin, meaning, notes) => ({ hanzi, pinyin, meaning, notes })

// Clementine
const C1 = '1:.5 1:.5 1:1 5,:1 3:.5 3:.5 3:1 1:1'
const C2 = '1:.5 3:.5 5:1.5 5:.5 4:.5 3:.5 2:2'
const C3 = '2:.5 3:.5 4:1 4:1 3:.5 2:.5 3:1 1:1'
const C4 = '1:.5 3:.5 2:1.5 5,:.5 7,:.5 2:.5 1:2'
// Auld Lang Syne: hai cau dau, hai cau cuoi chung cho ca phan loi va diep khuc
const A1 = '5,:1 1:1.5 1:.5 1:1 3:1 2:1.5 1:.5 2:1'
const A2 = '3:1 1:1.5 1:.5 3:1 5:1 6:3'
const A3 = '6:1 5:1.5 3:.5 3:1 1:1 2:1.5 1:.5 2:1'
const A4 = '3:1 1:1.5 6,:.5 6,:1 5,:1 1:3'
// Dreaming of Home and Mother
const D3 = "5:1 3:.5 5:.5 1':1.5 7:.5 6:1~1':1 5:2"
const D4 = '5:1 2:.5~3:.5 4:1.5 7,:.5 1:4'

export const SONGS_MORE = [
  {
    key: 'latenight', level: 4, cover: '📵', title: ['别熬夜', 'Bié áoyè', 'Đừng thức khuya'], tune: 'Giai điệu dân ca Mỹ "Clementine"',
    bpm: 108, root: 65, step: 3, pickup: 1, chords: 'C C C G G C G C C C C G G C G C',
    lines: [
      line('已经半夜还玩手机', 'Yǐjīng bànyè hái wán shǒujī', 'Nửa đêm rồi vẫn chơi điện thoại', C1),
      line('眼睛累得睁不开', 'Yǎnjing lèi de zhēng bu kāi', 'Mắt mỏi mở không ra', C2),
      line('明天早上闹钟一响', 'Míngtiān zǎoshang nàozhōng yì xiǎng', 'Sáng mai chuông báo thức vừa reo', C3),
      line('又要迟到怎么办', 'Yòu yào chídào zěnme bàn', 'Lại sắp muộn rồi, làm sao đây', C4),
      line('关上电脑放下手机', 'Guānshang diànnǎo fàngxià shǒujī', 'Tắt máy tính, bỏ điện thoại xuống', C1),
      line('早点睡觉精神好', 'Zǎodiǎn shuìjiào jīngshen hǎo', 'Ngủ sớm thì tinh thần sảng khoái', C2),
      line('等到阳光照进窗户', 'Děngdào yángguāng zhàojìn chuānghu', 'Đợi đến khi nắng rọi vào cửa sổ', C3),
      line('打开门去迎接它', 'Dǎkāi mén qù yíngjiē tā', 'Mở cửa ra đón nắng', C4)
    ],
    gaps: [[1, '累', '亮', '大'], [2, '闹钟', '音乐', '电话'], [3, '迟到', '下雨', '睡觉'], [6, '阳光', '月光', '大雨']]
  },
  {
    key: 'farewell', level: 5, cover: '🎓', title: ['毕业以后', 'Bìyè yǐhòu', 'Sau ngày tốt nghiệp'], tune: 'Giai điệu dân ca Scotland "Auld Lang Syne"',
    bpm: 96, root: 65, step: 4, pickup: 1, chords: 'C G C F C G F C C G C F C G F C',
    lines: [
      line('毕业以后各奔东西', 'Bìyè yǐhòu gè bèn dōngxī', 'Tốt nghiệp xong mỗi người một ngả', A1),
      line('心里总是不舍', 'Xīnli zǒngshì bùshě', 'Trong lòng cứ mãi không nỡ', A2),
      line('教室窗外那棵大树', 'Jiàoshì chuāngwài nà kē dàshù', 'Cây to ngoài cửa sổ lớp học', A3),
      line('依然等着我们', 'Yīrán děngzhe wǒmen', 'Vẫn đứng đó đợi chúng mình', A4),
      line('无论将来走到哪里', 'Wúlùn jiānglái zǒudào nǎlǐ', 'Dù mai này đi đến đâu', A3),
      line('记得保持联系', 'Jìde bǎochí liánxì', 'Nhớ giữ liên lạc nhé', '6:1 5:1.5 3:.5 3:1 5:1 6:3'),
      line('等到头发全都白了', 'Děngdào tóufa quándōu bái le', 'Đợi đến khi tóc đã bạc hết', "1':1 5:1.5 3:.5 3:1 1:1 2:1.5 1:.5 2:1"),
      line('再来一起喝茶', 'Zài lái yìqǐ hē chá', 'Lại cùng nhau uống trà', A4)
    ],
    gaps: [[0, '毕业', '下班', '结婚'], [2, '树', '桥', '船'], [5, '联系', '考试', '天气'], [6, '头发', '衣服', '牙齿']]
  },
  {
    key: 'hometown', level: 6, cover: '🏡', title: ['故乡的小河', 'Gùxiāng de xiǎo hé', 'Dòng sông nhỏ quê nhà'], tune: 'J. P. Ordway, "Mơ về quê nhà và mẹ" (1868)',
    bpm: 84, root: 60, step: 2, chords: 'C C F C C C G G C C F C G G C C F F G C F C G G C C F C G G C C',
    lines: [
      line('石桥下，小河边', 'Shíqiáo xià, xiǎo hé biān', 'Dưới cầu đá, bên bờ sông nhỏ', "5:1 3:.5~5:.5 1':2 6:1 1':1 5:2"),
      line('灯火映水面', 'Dēnghuǒ yìng shuǐmiàn', 'Ánh đèn soi mặt nước', '5:1 1:.5~2:.5 3:1 2:.5~1:.5 2:4'),
      line('奶奶摇扇讲从前', 'Nǎinai yáo shàn jiǎng cóngqián', 'Bà phe phẩy quạt kể chuyện ngày xưa', D3),
      line('星星也失眠', 'Xīngxing yě shīmián', 'Đến những vì sao cũng thao thức', D4),
      line('山还青，水还甜', 'Shān hái qīng, shuǐ hái tián', 'Núi vẫn xanh, nước vẫn ngọt', "6:1 1':1 1':2 7:1 6:.5~7:.5 1':2"),
      line('岁月已走远', 'Suìyuè yǐ zǒuyuǎn', 'Năm tháng đã đi xa', "6:.5~7:.5 1':.5~6:.5 6:.5~5:.5 3:.5~1:.5 2:4"),
      line('哪怕相隔千万里', 'Nǎpà xiānggé qiānwàn lǐ', 'Dù cách nhau muôn vạn dặm', D3),
      line('梦里常相见', 'Mèng li cháng xiāngjiàn', 'Trong mơ vẫn thường gặp nhau', D4)
    ],
    gaps: [[0, '石桥', '高楼', '雪山'], [2, '奶奶', '老师', '司机'], [5, '岁月', '火车', '客人'], [7, '梦', '信', '书']]
  }
]

// Nhom H: them noi HSK1 cho nguoi moi, va cac noi HSK5, HSK6. Quy tac noi dung xem o adventures.js.
export const ADVENTURES_H = [
  {
    key: 'bookshop',
    level: 'HSK1',
    emoji: '📖',
    hanzi: '书店',
    pinyin: 'shūdiàn',
    meaning: 'Hiệu sách',
    sky: 'indoor',
    decor: ['📚', '📖', '🪑', '💡', '📚'],
    intro: 'Trời mưa, gấu chui vào hiệu sách. Ở đây ai cũng mê đọc, kể cả mèo!',
    scenes: [
      {
        who: { emoji: '🐱', hanzi: '小猫', pinyin: 'xiǎomāo', meaning: 'mèo bán sách' },
        say: { hanzi: '你好！你想买什么书？', pinyin: 'Nǐ hǎo! Nǐ xiǎng mǎi shénme shū?', meaning: 'Chào bạn! Bạn muốn mua sách gì?' },
        options: [
          { hanzi: '我想买中文书。', pinyin: 'Wǒ xiǎng mǎi Zhōngwén shū.', meaning: 'Mình muốn mua sách tiếng Trung.', reply: { hanzi: '中文书在这儿，很多！', pinyin: 'Zhōngwén shū zài zhèr, hěn duō!', meaning: 'Sách tiếng Trung ở đây, nhiều lắm!' } },
          { hanzi: '我想买两个包子。', pinyin: 'Wǒ xiǎng mǎi liǎng gè bāozi.', meaning: 'Mình muốn mua hai cái bánh bao.', reply: { hanzi: '这里没有包子，只有书！', pinyin: 'Zhèlǐ méiyǒu bāozi, zhǐyǒu shū!', meaning: 'Ở đây không có bánh bao, chỉ có sách thôi!' } },
          { hanzi: '我住在五楼。', pinyin: 'Wǒ zhù zài wǔ lóu.', meaning: 'Mình ở tầng năm.', reply: { hanzi: '五楼？我没问你住哪儿！', pinyin: 'Wǔ lóu? Wǒ méi wèn nǐ zhù nǎr!', meaning: 'Tầng năm? Mình có hỏi bạn ở đâu đâu!' } }
        ]
      },
      {
        who: { emoji: '🐰', hanzi: '小兔子', pinyin: 'xiǎo tùzi', meaning: 'thỏ con' },
        say: { hanzi: '这本书好看吗？', pinyin: 'Zhè běn shū hǎokàn ma?', meaning: 'Cuốn sách này có hay không?' },
        options: [
          { hanzi: '很好看，我也喜欢。', pinyin: 'Hěn hǎokàn, wǒ yě xǐhuan.', meaning: 'Hay lắm, mình cũng thích.', reply: { hanzi: '好，那我买这本！', pinyin: 'Hǎo, nà wǒ mǎi zhè běn!', meaning: 'Được, vậy mình mua cuốn này!' } },
          { hanzi: '很好吃，我还想吃。', pinyin: 'Hěn hǎochī, wǒ hái xiǎng chī.', meaning: 'Ngon lắm, mình còn muốn ăn nữa.', reply: { hanzi: '别吃！这是书！', pinyin: 'Bié chī! Zhè shì shū!', meaning: 'Đừng ăn! Đây là sách mà!' } },
          { hanzi: '他是我哥哥。', pinyin: 'Tā shì wǒ gēge.', meaning: 'Anh ấy là anh trai mình.', reply: { hanzi: '什么？书是你哥哥？', pinyin: 'Shénme? Shū shì nǐ gēge?', meaning: 'Hả? Sách là anh trai bạn á?' } }
        ]
      },
      {
        who: { emoji: '👴', hanzi: '爷爷', pinyin: 'yéye', meaning: 'ông cụ' },
        say: { hanzi: '这个字怎么读？我不认识。', pinyin: 'Zhège zì zěnme dú? Wǒ bú rènshi.', meaning: 'Chữ này đọc thế nào? Ông không biết.' },
        options: [
          { hanzi: '这个字读“家”。', pinyin: 'Zhège zì dú “jiā”.', meaning: 'Chữ này đọc là “gia” (nhà) ạ.', reply: { hanzi: '谢谢你，小老师！', pinyin: 'Xièxie nǐ, xiǎo lǎoshī!', meaning: 'Cảm ơn cháu, thầy giáo nhỏ!' } },
          { hanzi: '坐火车去。', pinyin: 'Zuò huǒchē qù.', meaning: 'Đi bằng tàu hoả ạ.', reply: { hanzi: '我说怎么读，没说怎么去！', pinyin: 'Wǒ shuō zěnme dú, méi shuō zěnme qù!', meaning: 'Ông hỏi đọc thế nào, có hỏi đi thế nào đâu!' } },
          { hanzi: '我没有弟弟。', pinyin: 'Wǒ méiyǒu dìdi.', meaning: 'Cháu không có em trai.', reply: { hanzi: '弟弟？这个字不是弟弟！', pinyin: 'Dìdi? Zhège zì bú shì dìdi!', meaning: 'Em trai? Chữ này có phải “em trai” đâu!' } }
        ]
      },
      {
        who: { emoji: '🐶', hanzi: '小狗', pinyin: 'xiǎogǒu', meaning: 'cún con' },
        say: { hanzi: '书店几点关门？', pinyin: 'Shūdiàn jǐ diǎn guānmén?', meaning: 'Hiệu sách mấy giờ đóng cửa?' },
        options: [
          { hanzi: '晚上九点关门。', pinyin: 'Wǎnshang jiǔ diǎn guānmén.', meaning: 'Chín giờ tối đóng cửa.', reply: { hanzi: '太好了，我还能看两个小时！', pinyin: 'Tài hǎo le, wǒ hái néng kàn liǎng gè xiǎoshí!', meaning: 'Hay quá, mình còn đọc được hai tiếng nữa!' } },
          { hanzi: '门在那边。', pinyin: 'Mén zài nàbiān.', meaning: 'Cửa ở đằng kia.', reply: { hanzi: '我看见门了！我问几点！', pinyin: 'Wǒ kànjiàn mén le! Wǒ wèn jǐ diǎn!', meaning: 'Mình thấy cửa rồi! Mình hỏi mấy giờ cơ!' } },
          { hanzi: '我九岁了。', pinyin: 'Wǒ jiǔ suì le.', meaning: 'Mình chín tuổi rồi.', reply: { hanzi: '我没问你几岁！', pinyin: 'Wǒ méi wèn nǐ jǐ suì!', meaning: 'Mình có hỏi bạn mấy tuổi đâu!' } }
        ]
      },
      {
        who: { emoji: '👩', hanzi: '阿姨', pinyin: 'āyí', meaning: 'cô thu ngân' },
        say: { hanzi: '一本书二十块，你买两本，对吗？', pinyin: 'Yì běn shū èrshí kuài, nǐ mǎi liǎng běn, duì ma?', meaning: 'Một cuốn hai mươi tệ, cháu mua hai cuốn đúng không?' },
        options: [
          { hanzi: '对，给您四十块钱。', pinyin: 'Duì, gěi nín sìshí kuài qián.', meaning: 'Vâng, cháu gửi cô bốn mươi tệ.', reply: { hanzi: '谢谢！这本小书送给你！', pinyin: 'Xièxie! Zhè běn xiǎo shū sòng gěi nǐ!', meaning: 'Cảm ơn cháu! Tặng cháu cuốn sách nhỏ này!' } },
          { hanzi: '对，我有两个妹妹。', pinyin: 'Duì, wǒ yǒu liǎng gè mèimei.', meaning: 'Vâng, cháu có hai em gái.', reply: { hanzi: '妹妹？我说的是两本书！', pinyin: 'Mèimei? Wǒ shuō de shì liǎng běn shū!', meaning: 'Em gái? Cô nói hai cuốn sách cơ mà!' } },
          { hanzi: '不对，今天是星期二。', pinyin: 'Bú duì, jīntiān shì xīngqī\'èr.', meaning: 'Không đúng, hôm nay là thứ ba.', reply: { hanzi: '我说二十，没说星期二！', pinyin: 'Wǒ shuō èrshí, méi shuō xīngqī\'èr!', meaning: 'Cô nói hai mươi, có nói thứ ba đâu!' } }
        ]
      }
    ],
    souvenir: { emoji: '📕', hanzi: '小书', pinyin: 'xiǎo shū', meaning: 'cuốn sách nhỏ' }
  },
  {
    key: 'plane',
    level: 'HSK1',
    emoji: '✈️',
    hanzi: '飞机上',
    pinyin: 'fēijī shang',
    meaning: 'Trên máy bay',
    sky: 'day',
    decor: ['☁️', '✈️', '☀️', '🛫', '☁️'],
    intro: 'Lần đầu gấu đi máy bay, mũi dán chặt vào cửa sổ không chịu rời.',
    scenes: [
      {
        who: { emoji: '👩‍✈️', hanzi: '姐姐', pinyin: 'jiějie', meaning: 'chị tiếp viên' },
        say: { hanzi: '你好！你坐哪儿？', pinyin: 'Nǐ hǎo! Nǐ zuò nǎr?', meaning: 'Chào em! Em ngồi chỗ nào?' },
        options: [
          { hanzi: '我坐这儿，十号。', pinyin: 'Wǒ zuò zhèr, shí hào.', meaning: 'Em ngồi đây, số mười ạ.', reply: { hanzi: '对，请坐吧！', pinyin: 'Duì, qǐng zuò ba!', meaning: 'Đúng rồi, mời em ngồi!' } },
          { hanzi: '我坐火车。', pinyin: 'Wǒ zuò huǒchē.', meaning: 'Em đi tàu hoả.', reply: { hanzi: '这是飞机，不是火车！', pinyin: 'Zhè shì fēijī, bú shì huǒchē!', meaning: 'Đây là máy bay, có phải tàu hoả đâu!' } },
          { hanzi: '我做米饭。', pinyin: 'Wǒ zuò mǐfàn.', meaning: 'Em nấu cơm.', reply: { hanzi: '飞机上不能做饭！', pinyin: 'Fēijī shang bù néng zuò fàn!', meaning: 'Trên máy bay không nấu cơm được đâu!' } }
        ]
      },
      {
        who: { emoji: '🐦', hanzi: '小鸟', pinyin: 'xiǎoniǎo', meaning: 'chim nhỏ' },
        say: { hanzi: '你看外面，那是什么？', pinyin: 'Nǐ kàn wàimiàn, nà shì shénme?', meaning: 'Bạn nhìn ra ngoài kìa, kia là cái gì?' },
        options: [
          { hanzi: '那是山，真高啊！', pinyin: 'Nà shì shān, zhēn gāo a!', meaning: 'Kia là núi, cao thật đấy!', reply: { hanzi: '是啊，我们在山的上面！', pinyin: 'Shì a, wǒmen zài shān de shàngmiàn!', meaning: 'Đúng thế, bọn mình đang ở trên cả núi!' } },
          { hanzi: '那是我爸爸，真高！', pinyin: 'Nà shì wǒ bàba, zhēn gāo!', meaning: 'Kia là bố mình, cao thật!', reply: { hanzi: '你爸爸在飞机外面？', pinyin: 'Nǐ bàba zài fēijī wàimiàn?', meaning: 'Bố bạn ở ngoài máy bay á?' } },
          { hanzi: '我穿这件衣服。', pinyin: 'Wǒ chuān zhè jiàn yīfu.', meaning: 'Mình mặc cái áo này.', reply: { hanzi: '我没说衣服！看外面！', pinyin: 'Wǒ méi shuō yīfu! Kàn wàimiàn!', meaning: 'Mình có nói áo quần đâu! Nhìn ra ngoài cơ!' } }
        ]
      },
      {
        who: { emoji: '👩‍✈️', hanzi: '姐姐', pinyin: 'jiějie', meaning: 'chị tiếp viên' },
        say: { hanzi: '你想喝什么？有茶，也有牛奶。', pinyin: 'Nǐ xiǎng hē shénme? Yǒu chá, yě yǒu niúnǎi.', meaning: 'Em muốn uống gì? Có trà, có cả sữa nữa.' },
        options: [
          { hanzi: '我要一杯牛奶，谢谢！', pinyin: 'Wǒ yào yì bēi niúnǎi, xièxie!', meaning: 'Cho em một cốc sữa, cảm ơn chị!', reply: { hanzi: '好，请喝！', pinyin: 'Hǎo, qǐng hē!', meaning: 'Được, mời em uống!' } },
          { hanzi: '我不会开飞机。', pinyin: 'Wǒ bú huì kāi fēijī.', meaning: 'Em không biết lái máy bay.', reply: { hanzi: '哈哈，我没说开飞机！', pinyin: 'Hāhā, wǒ méi shuō kāi fēijī!', meaning: 'Haha, chị có bảo em lái máy bay đâu!' } },
          { hanzi: '我昨天去商店了。', pinyin: 'Wǒ zuótiān qù shāngdiàn le.', meaning: 'Hôm qua em đi cửa hàng.', reply: { hanzi: '那你今天想喝什么？', pinyin: 'Nà nǐ jīntiān xiǎng hē shénme?', meaning: 'Thế hôm nay em muốn uống gì?' } }
        ]
      },
      {
        who: { emoji: '👦', hanzi: '小弟弟', pinyin: 'xiǎo dìdi', meaning: 'em bé trai' },
        say: { hanzi: '我们几点到北京？', pinyin: 'Wǒmen jǐ diǎn dào Běijīng?', meaning: 'Mấy giờ bọn mình tới Bắc Kinh?' },
        options: [
          { hanzi: '下午三点到。', pinyin: 'Xiàwǔ sān diǎn dào.', meaning: 'Ba giờ chiều tới.', reply: { hanzi: '还有一个小时，我睡一下！', pinyin: 'Hái yǒu yí gè xiǎoshí, wǒ shuì yíxià!', meaning: 'Còn một tiếng nữa, em ngủ chút đây!' } },
          { hanzi: '北京很大。', pinyin: 'Běijīng hěn dà.', meaning: 'Bắc Kinh to lắm.', reply: { hanzi: '我知道很大！我问几点到！', pinyin: 'Wǒ zhīdào hěn dà! Wǒ wèn jǐ diǎn dào!', meaning: 'Em biết là to rồi! Em hỏi mấy giờ tới!' } },
          { hanzi: '我有三个本子。', pinyin: 'Wǒ yǒu sān gè běnzi.', meaning: 'Anh có ba quyển vở.', reply: { hanzi: '三个本子？我问的是时间！', pinyin: 'Sān gè běnzi? Wǒ wèn de shì shíjiān!', meaning: 'Ba quyển vở? Em hỏi giờ cơ!' } }
        ]
      },
      {
        who: { emoji: '👨‍✈️', hanzi: '叔叔', pinyin: 'shūshu', meaning: 'chú phi công' },
        say: { hanzi: '到北京了！坐飞机好玩儿吗？', pinyin: 'Dào Běijīng le! Zuò fēijī hǎowánr ma?', meaning: 'Tới Bắc Kinh rồi! Đi máy bay vui không cháu?' },
        options: [
          { hanzi: '很好玩儿，谢谢叔叔！', pinyin: 'Hěn hǎowánr, xièxie shūshu!', meaning: 'Vui lắm ạ, cảm ơn chú!', reply: { hanzi: '不客气！这个帽子送给你！', pinyin: 'Bú kèqi! Zhège màozi sòng gěi nǐ!', meaning: 'Không có gì! Tặng cháu cái mũ này!' } },
          { hanzi: '不好喝，太热了。', pinyin: 'Bù hǎohē, tài rè le.', meaning: 'Không ngon, nóng quá ạ.', reply: { hanzi: '什么？你喝飞机了？', pinyin: 'Shénme? Nǐ hē fēijī le?', meaning: 'Hả? Cháu uống máy bay à?' } },
          { hanzi: '你好，我要三个面包。', pinyin: 'Nǐ hǎo, wǒ yào sān gè miànbāo.', meaning: 'Chào chú, cho cháu ba cái bánh mì.', reply: { hanzi: '我开飞机，不卖面包！', pinyin: 'Wǒ kāi fēijī, bú mài miànbāo!', meaning: 'Chú lái máy bay, có bán bánh mì đâu!' } }
        ]
      }
    ],
    souvenir: { emoji: '🧢', hanzi: '帽子', pinyin: 'màozi', meaning: 'cái mũ' }
  },
  {
    key: 'hill',
    level: 'HSK1',
    emoji: '⛰️',
    hanzi: '小山上',
    pinyin: 'xiǎo shān shang',
    meaning: 'Trên núi nhỏ',
    sky: 'day',
    decor: ['⛰️', '🌼', '🌳', '🌼', '☁️'],
    intro: 'Gấu đeo bình nước leo núi. Cao thế này bao giờ mới tới đỉnh?',
    scenes: [
      {
        who: { emoji: '🐿️', hanzi: '小松鼠', pinyin: 'xiǎo sōngshǔ', meaning: 'sóc nhỏ' },
        say: { hanzi: '早上好！你也去山上吗？', pinyin: 'Zǎoshang hǎo! Nǐ yě qù shān shang ma?', meaning: 'Chào buổi sáng! Bạn cũng lên núi à?' },
        options: [
          { hanzi: '是啊，我们一起走吧！', pinyin: 'Shì a, wǒmen yìqǐ zǒu ba!', meaning: 'Ừ, mình cùng đi nhé!', reply: { hanzi: '好！山上很漂亮！', pinyin: 'Hǎo! Shān shang hěn piàoliang!', meaning: 'Được! Trên núi đẹp lắm!' } },
          { hanzi: '是啊，我去买衣服。', pinyin: 'Shì a, wǒ qù mǎi yīfu.', meaning: 'Ừ, mình đi mua quần áo.', reply: { hanzi: '山上没有商店！', pinyin: 'Shān shang méiyǒu shāngdiàn!', meaning: 'Trên núi làm gì có cửa hàng!' } },
          { hanzi: '晚上好，我睡觉了。', pinyin: 'Wǎnshang hǎo, wǒ shuìjiào le.', meaning: 'Chào buổi tối, mình đi ngủ đây.', reply: { hanzi: '现在是早上，别睡！', pinyin: 'Xiànzài shì zǎoshang, bié shuì!', meaning: 'Giờ là buổi sáng mà, đừng ngủ!' } }
        ]
      },
      {
        who: { emoji: '🐰', hanzi: '小兔子', pinyin: 'xiǎo tùzi', meaning: 'thỏ con' },
        say: { hanzi: '我太累了，你累不累？', pinyin: 'Wǒ tài lèi le, nǐ lèi bu lèi?', meaning: 'Mình mệt quá, bạn có mệt không?' },
        options: [
          { hanzi: '我也累了，休息一下吧。', pinyin: 'Wǒ yě lèi le, xiūxi yíxià ba.', meaning: 'Mình cũng mệt rồi, nghỉ chút đi.', reply: { hanzi: '好，我们坐在这儿！', pinyin: 'Hǎo, wǒmen zuò zài zhèr!', meaning: 'Ừ, bọn mình ngồi đây!' } },
          { hanzi: '六块钱，不贵。', pinyin: 'Liù kuài qián, bú guì.', meaning: 'Sáu tệ, không đắt.', reply: { hanzi: '我说累，没说六！', pinyin: 'Wǒ shuō lèi, méi shuō liù!', meaning: 'Mình nói “lèi” (mệt), có nói “liù” (sáu) đâu!' } },
          { hanzi: '我是中国人。', pinyin: 'Wǒ shì Zhōngguó rén.', meaning: 'Mình là người Trung Quốc.', reply: { hanzi: '你不是熊猫吗？', pinyin: 'Nǐ bú shì xióngmāo ma?', meaning: 'Bạn không phải gấu trúc à?' } }
        ]
      },
      {
        who: { emoji: '🐵', hanzi: '小猴子', pinyin: 'xiǎo hóuzi', meaning: 'khỉ con' },
        say: { hanzi: '今天真热！你有水吗？', pinyin: 'Jīntiān zhēn rè! Nǐ yǒu shuǐ ma?', meaning: 'Hôm nay nóng thật! Bạn có nước không?' },
        options: [
          { hanzi: '有，给你喝！', pinyin: 'Yǒu, gěi nǐ hē!', meaning: 'Có, cho bạn uống này!', reply: { hanzi: '谢谢，真好喝！', pinyin: 'Xièxie, zhēn hǎohē!', meaning: 'Cảm ơn, ngon quá!' } },
          { hanzi: '有，我有两个姐姐。', pinyin: 'Yǒu, wǒ yǒu liǎng gè jiějie.', meaning: 'Có, mình có hai chị gái.', reply: { hanzi: '姐姐不能喝！我要水！', pinyin: 'Jiějie bù néng hē! Wǒ yào shuǐ!', meaning: 'Chị gái đâu có uống được! Mình cần nước!' } },
          { hanzi: '没有，我不是水。', pinyin: 'Méiyǒu, wǒ bú shì shuǐ.', meaning: 'Không, mình không phải là nước.', reply: { hanzi: '哈哈，我知道你不是水！', pinyin: 'Hāhā, wǒ zhīdào nǐ bú shì shuǐ!', meaning: 'Haha, mình biết bạn không phải nước rồi!' } }
        ]
      },
      {
        who: { emoji: '🐢', hanzi: '小乌龟', pinyin: 'xiǎo wūguī', meaning: 'rùa nhỏ' },
        say: { hanzi: '我走了三天了，还远吗？', pinyin: 'Wǒ zǒule sān tiān le, hái yuǎn ma?', meaning: 'Mình đi ba ngày rồi, còn xa không?' },
        options: [
          { hanzi: '不远了，就在前边！', pinyin: 'Bù yuǎn le, jiù zài qiánbian!', meaning: 'Không xa nữa, ngay phía trước thôi!', reply: { hanzi: '太好了，我晚上能到！', pinyin: 'Tài hǎo le, wǒ wǎnshang néng dào!', meaning: 'Tốt quá, tối là mình tới được rồi!' } },
          { hanzi: '不忙，我今天休息。', pinyin: 'Bù máng, wǒ jīntiān xiūxi.', meaning: 'Không bận, hôm nay mình nghỉ.', reply: { hanzi: '我问远不远，没问忙不忙！', pinyin: 'Wǒ wèn yuǎn bu yuǎn, méi wèn máng bu máng!', meaning: 'Mình hỏi xa không, có hỏi bận không đâu!' } },
          { hanzi: '不好吃，我不吃山。', pinyin: 'Bù hǎochī, wǒ bù chī shān.', meaning: 'Không ngon, mình không ăn núi.', reply: { hanzi: '谁吃山啊？', pinyin: 'Shéi chī shān a?', meaning: 'Ai mà ăn núi cơ chứ?' } }
        ]
      },
      {
        who: { emoji: '🐔', hanzi: '大公鸡', pinyin: 'dà gōngjī', meaning: 'gà trống' },
        say: { hanzi: '到了！山上漂亮吗？', pinyin: 'Dào le! Shān shang piàoliang ma?', meaning: 'Tới rồi! Trên núi có đẹp không?' },
        options: [
          { hanzi: '真漂亮！我看见我家了！', pinyin: 'Zhēn piàoliang! Wǒ kànjiàn wǒ jiā le!', meaning: 'Đẹp quá! Mình nhìn thấy nhà mình rồi!', reply: { hanzi: '哈哈！这朵小花送给你！', pinyin: 'Hāhā! Zhè duǒ xiǎo huā sòng gěi nǐ!', meaning: 'Haha! Tặng bạn bông hoa nhỏ này!' } },
          { hanzi: '我喜欢吃鸡蛋。', pinyin: 'Wǒ xǐhuan chī jīdàn.', meaning: 'Mình thích ăn trứng gà.', reply: { hanzi: '别在我这儿说鸡蛋！', pinyin: 'Bié zài wǒ zhèr shuō jīdàn!', meaning: 'Đừng nhắc trứng gà ở chỗ mình!' } },
          { hanzi: '今天七月八号。', pinyin: 'Jīntiān qī yuè bā hào.', meaning: 'Hôm nay mùng tám tháng bảy.', reply: { hanzi: '我没问今天几号！', pinyin: 'Wǒ méi wèn jīntiān jǐ hào!', meaning: 'Mình có hỏi hôm nay ngày mấy đâu!' } }
        ]
      }
    ],
    souvenir: { emoji: '🌼', hanzi: '小花', pinyin: 'xiǎo huā', meaning: 'bông hoa nhỏ' }
  },
  {
    key: 'treehouse',
    level: 'HSK1',
    emoji: '🌲',
    hanzi: '树上的家',
    pinyin: 'shù shang de jiā',
    meaning: 'Nhà trên cây',
    sky: 'sunset',
    decor: ['🌲', '🐦', '🍃', '🐿️', '🌳'],
    intro: 'Trên cây cổ thụ có một ngôi nhà tí hon sáng đèn. Ai ở trong đó nhỉ?',
    scenes: [
      {
        who: { emoji: '🐦', hanzi: '小鸟', pinyin: 'xiǎoniǎo', meaning: 'chim nhỏ' },
        say: { hanzi: '谁啊？谁在外面？', pinyin: 'Shéi a? Shéi zài wàimiàn?', meaning: 'Ai đấy? Ai ở ngoài đó?' },
        options: [
          { hanzi: '是我，我是小熊猫！', pinyin: 'Shì wǒ, wǒ shì xiǎo xióngmāo!', meaning: 'Mình đây, mình là gấu trúc con!', reply: { hanzi: '请进，请进！', pinyin: 'Qǐng jìn, qǐng jìn!', meaning: 'Mời vào, mời vào!' } },
          { hanzi: '是水，很热的水。', pinyin: 'Shì shuǐ, hěn rè de shuǐ.', meaning: 'Là nước, nước rất nóng.', reply: { hanzi: '我问是谁，没问是水！', pinyin: 'Wǒ wèn shì shéi, méi wèn shì shuǐ!', meaning: 'Mình hỏi “shéi” (ai), có hỏi “shuǐ” (nước) đâu!' } },
          { hanzi: '我不在家。', pinyin: 'Wǒ bú zài jiā.', meaning: 'Mình không có nhà.', reply: { hanzi: '这是我的家，不是你的家！', pinyin: 'Zhè shì wǒ de jiā, bú shì nǐ de jiā!', meaning: 'Đây là nhà mình, có phải nhà bạn đâu!' } }
        ]
      },
      {
        who: { emoji: '🐿️', hanzi: '小松鼠', pinyin: 'xiǎo sōngshǔ', meaning: 'sóc nhỏ' },
        say: { hanzi: '上来吧！你会上树吗？', pinyin: 'Shànglai ba! Nǐ huì shàng shù ma?', meaning: 'Lên đây đi! Bạn biết trèo cây không?' },
        options: [
          { hanzi: '会，我上来了！', pinyin: 'Huì, wǒ shànglai le!', meaning: 'Biết chứ, mình lên đây!', reply: { hanzi: '真快！请喝茶！', pinyin: 'Zhēn kuài! Qǐng hē chá!', meaning: 'Nhanh thật! Mời bạn uống trà!' } },
          { hanzi: '会，我会说中文。', pinyin: 'Huì, wǒ huì shuō Zhōngwén.', meaning: 'Biết, mình biết nói tiếng Trung.', reply: { hanzi: '很好！可是你会上树吗？', pinyin: 'Hěn hǎo! Kěshì nǐ huì shàng shù ma?', meaning: 'Giỏi lắm! Nhưng bạn biết trèo cây không?' } },
          { hanzi: '不会，书太贵了。', pinyin: 'Bú huì, shū tài guì le.', meaning: 'Không, sách đắt quá.', reply: { hanzi: '是树，不是书！', pinyin: 'Shì shù, bú shì shū!', meaning: 'Là “shù” (cây), không phải “shū” (sách)!' } }
        ]
      },
      {
        who: { emoji: '🦉', hanzi: '猫头鹰叔叔', pinyin: 'māotóuyīng shūshu', meaning: 'chú cú mèo' },
        say: { hanzi: '我早上睡觉，你呢？', pinyin: 'Wǒ zǎoshang shuìjiào, nǐ ne?', meaning: 'Chú đi ngủ buổi sáng, còn cháu?' },
        options: [
          { hanzi: '我晚上九点睡觉。', pinyin: 'Wǒ wǎnshang jiǔ diǎn shuìjiào.', meaning: 'Chín giờ tối cháu đi ngủ.', reply: { hanzi: '九点？我九点起床！', pinyin: 'Jiǔ diǎn? Wǒ jiǔ diǎn qǐchuáng!', meaning: 'Chín giờ? Chín giờ là chú mới dậy!' } },
          { hanzi: '我早上没有钱。', pinyin: 'Wǒ zǎoshang méiyǒu qián.', meaning: 'Buổi sáng cháu không có tiền.', reply: { hanzi: '睡觉不要钱！', pinyin: 'Shuìjiào bú yào qián!', meaning: 'Ngủ có mất tiền đâu!' } },
          { hanzi: '我的床在看书。', pinyin: 'Wǒ de chuáng zài kàn shū.', meaning: 'Cái giường của cháu đang đọc sách.', reply: { hanzi: '真的吗？我也想看看！', pinyin: 'Zhēn de ma? Wǒ yě xiǎng kànkan!', meaning: 'Thật à? Chú cũng muốn xem thử!' } }
        ]
      },
      {
        who: { emoji: '🐛', hanzi: '小虫子', pinyin: 'xiǎo chóngzi', meaning: 'sâu nhỏ' },
        say: { hanzi: '我家很小，你能进来吗？', pinyin: 'Wǒ jiā hěn xiǎo, nǐ néng jìnlai ma?', meaning: 'Nhà mình bé lắm, bạn vào được không?' },
        options: [
          { hanzi: '我太大了，不能进去！', pinyin: 'Wǒ tài dà le, bù néng jìnqu!', meaning: 'Mình to quá, không vào được!', reply: { hanzi: '那我出去和你玩儿！', pinyin: 'Nà wǒ chūqu hé nǐ wánr!', meaning: 'Vậy mình ra ngoài chơi với bạn!' } },
          { hanzi: '我太贵了，不买！', pinyin: 'Wǒ tài guì le, bù mǎi!', meaning: 'Mình đắt quá, không mua!', reply: { hanzi: '我没说买东西！', pinyin: 'Wǒ méi shuō mǎi dōngxi!', meaning: 'Mình có nói chuyện mua bán đâu!' } },
          { hanzi: '今天天气很好。', pinyin: 'Jīntiān tiānqì hěn hǎo.', meaning: 'Hôm nay thời tiết rất đẹp.', reply: { hanzi: '天气很好，可是你能进来吗？', pinyin: 'Tiānqì hěn hǎo, kěshì nǐ néng jìnlai ma?', meaning: 'Trời đẹp thật, nhưng bạn vào được không?' } }
        ]
      },
      {
        who: { emoji: '🐤', hanzi: '鸟妈妈', pinyin: 'niǎo māma', meaning: 'chim mẹ' },
        say: { hanzi: '孩子们要睡觉了，你想说什么？', pinyin: 'Háizimen yào shuìjiào le, nǐ xiǎng shuō shénme?', meaning: 'Các con sắp đi ngủ rồi, cháu muốn nói gì nào?' },
        options: [
          { hanzi: '晚安，明天见！', pinyin: 'Wǎn\'ān, míngtiān jiàn!', meaning: 'Ngủ ngon nhé, mai gặp lại!', reply: { hanzi: '晚安！这个小灯送给你！', pinyin: 'Wǎn\'ān! Zhège xiǎo dēng sòng gěi nǐ!', meaning: 'Ngủ ngon! Tặng cháu chiếc đèn nhỏ này!' } },
          { hanzi: '早上好，吃早饭吧！', pinyin: 'Zǎoshang hǎo, chī zǎofàn ba!', meaning: 'Chào buổi sáng, ăn sáng thôi!', reply: { hanzi: '现在是晚上，没有早饭！', pinyin: 'Xiànzài shì wǎnshang, méiyǒu zǎofàn!', meaning: 'Bây giờ là buổi tối, làm gì có bữa sáng!' } },
          { hanzi: '我要大的，不要小的。', pinyin: 'Wǒ yào dà de, bú yào xiǎo de.', meaning: 'Cháu lấy cái to, không lấy cái nhỏ.', reply: { hanzi: '大的什么？大的孩子吗？', pinyin: 'Dà de shénme? Dà de háizi ma?', meaning: 'Cái gì to cơ? Đứa con to à?' } }
        ]
      }
    ],
    souvenir: { emoji: '💡', hanzi: '小灯', pinyin: 'xiǎo dēng', meaning: 'chiếc đèn nhỏ' }
  },
  {
    key: 'milktea',
    level: 'HSK1',
    emoji: '🧋',
    hanzi: '奶茶店',
    pinyin: 'nǎichádiàn',
    meaning: 'Quán trà sữa',
    sky: 'indoor',
    decor: ['🧋', '🍓', '🥛', '🍵', '🧋'],
    intro: 'Quán trà sữa mới mở, khách xếp hàng dài ra tận cửa!',
    scenes: [
      {
        who: { emoji: '🐮', hanzi: '牛阿姨', pinyin: 'niú āyí', meaning: 'cô bò' },
        say: { hanzi: '你好！你要大杯，还是小杯？', pinyin: 'Nǐ hǎo! Nǐ yào dà bēi, háishi xiǎo bēi?', meaning: 'Chào cháu! Cháu lấy cốc to hay cốc nhỏ?' },
        options: [
          { hanzi: '我要大杯，谢谢！', pinyin: 'Wǒ yào dà bēi, xièxie!', meaning: 'Cháu lấy cốc to ạ, cảm ơn cô!', reply: { hanzi: '好，一杯大的！', pinyin: 'Hǎo, yì bēi dà de!', meaning: 'Được, một cốc to!' } },
          { hanzi: '我要大床，谢谢！', pinyin: 'Wǒ yào dà chuáng, xièxie!', meaning: 'Cháu lấy giường to ạ, cảm ơn cô!', reply: { hanzi: '这里能喝茶，不能睡觉！', pinyin: 'Zhèlǐ néng hē chá, bù néng shuìjiào!', meaning: 'Ở đây uống trà được, không ngủ được!' } },
          { hanzi: '我爸爸很忙。', pinyin: 'Wǒ bàba hěn máng.', meaning: 'Bố cháu bận lắm.', reply: { hanzi: '那爸爸喝大杯吗？', pinyin: 'Nà bàba hē dà bēi ma?', meaning: 'Thế bố cháu uống cốc to à?' } }
        ]
      },
      {
        who: { emoji: '🐰', hanzi: '小兔子', pinyin: 'xiǎo tùzi', meaning: 'thỏ con' },
        say: { hanzi: '你喝热的，还是喝冷的？', pinyin: 'Nǐ hē rè de, háishi hē lěng de?', meaning: 'Bạn uống nóng hay uống lạnh?' },
        options: [
          { hanzi: '今天很冷，我喝热的。', pinyin: 'Jīntiān hěn lěng, wǒ hē rè de.', meaning: 'Hôm nay lạnh, mình uống nóng.', reply: { hanzi: '好，热奶茶来了！', pinyin: 'Hǎo, rè nǎichá lái le!', meaning: 'Được, trà sữa nóng tới đây!' } },
          { hanzi: '我喝新的，不喝老的。', pinyin: 'Wǒ hē xīn de, bù hē lǎo de.', meaning: 'Mình uống loại mới, không uống loại già.', reply: { hanzi: '哈哈，奶茶没有老的！', pinyin: 'Hāhā, nǎichá méiyǒu lǎo de!', meaning: 'Haha, trà sữa làm gì có loại già!' } },
          { hanzi: '我住左边，你住右边。', pinyin: 'Wǒ zhù zuǒbian, nǐ zhù yòubian.', meaning: 'Mình ở bên trái, bạn ở bên phải.', reply: { hanzi: '我不住这儿！你喝什么？', pinyin: 'Wǒ bú zhù zhèr! Nǐ hē shénme?', meaning: 'Mình có ở đây đâu! Bạn uống gì?' } }
        ]
      },
      {
        who: { emoji: '🐝', hanzi: '小蜜蜂', pinyin: 'xiǎo mìfēng', meaning: 'ong nhỏ' },
        say: { hanzi: '你爱喝甜的吗？', pinyin: 'Nǐ ài hē tián de ma?', meaning: 'Bạn có thích uống ngọt không?' },
        options: [
          { hanzi: '爱喝，可是不要太甜。', pinyin: 'Ài hē, kěshì bú yào tài tián.', meaning: 'Thích chứ, nhưng đừng ngọt quá.', reply: { hanzi: '好，我少放一点儿糖！', pinyin: 'Hǎo, wǒ shǎo fàng yìdiǎnr táng!', meaning: 'Được, mình cho ít đường thôi!' } },
          { hanzi: '两天，我还有两天。', pinyin: 'Liǎng tiān, wǒ hái yǒu liǎng tiān.', meaning: 'Hai ngày, mình còn hai ngày nữa.', reply: { hanzi: '我说甜，没说天！', pinyin: 'Wǒ shuō tián, méi shuō tiān!', meaning: 'Mình nói “tián” (ngọt), có nói “tiān” (ngày) đâu!' } },
          { hanzi: '我爱我的妈妈。', pinyin: 'Wǒ ài wǒ de māma.', meaning: 'Mình yêu mẹ mình.', reply: { hanzi: '我也爱妈妈！可是你喝甜的吗？', pinyin: 'Wǒ yě ài māma! Kěshì nǐ hē tián de ma?', meaning: 'Mình cũng yêu mẹ! Nhưng bạn có uống ngọt không?' } }
        ]
      },
      {
        who: { emoji: '🦊', hanzi: '小狐狸', pinyin: 'xiǎo húli', meaning: 'cáo nhỏ' },
        say: { hanzi: '一杯十五块。你有钱吗？', pinyin: 'Yì bēi shíwǔ kuài. Nǐ yǒu qián ma?', meaning: 'Một cốc mười lăm tệ. Bạn có tiền không?' },
        options: [
          { hanzi: '有，给你二十块。', pinyin: 'Yǒu, gěi nǐ èrshí kuài.', meaning: 'Có, đưa bạn hai mươi tệ.', reply: { hanzi: '好，还你五块！', pinyin: 'Hǎo, huán nǐ wǔ kuài!', meaning: 'Được, trả lại bạn năm tệ!' } },
          { hanzi: '有，前边有三个人。', pinyin: 'Yǒu, qiánbian yǒu sān gè rén.', meaning: 'Có, đằng trước có ba người.', reply: { hanzi: '我说钱，没说前边！', pinyin: 'Wǒ shuō qián, méi shuō qiánbian!', meaning: 'Mình nói “tiền”, có nói “đằng trước” đâu!' } },
          { hanzi: '没有，我有十五个朋友。', pinyin: 'Méiyǒu, wǒ yǒu shíwǔ gè péngyou.', meaning: 'Không, mình có mười lăm người bạn.', reply: { hanzi: '朋友很好，可是朋友不是钱！', pinyin: 'Péngyou hěn hǎo, kěshì péngyou bú shì qián!', meaning: 'Bạn bè thì quý, nhưng bạn bè đâu phải tiền!' } }
        ]
      },
      {
        who: { emoji: '🐼', hanzi: '熊猫姐姐', pinyin: 'xióngmāo jiějie', meaning: 'chị gấu trúc chủ quán' },
        say: { hanzi: '好喝吗？明天还来吗？', pinyin: 'Hǎohē ma? Míngtiān hái lái ma?', meaning: 'Ngon không? Mai lại tới chứ?' },
        options: [
          { hanzi: '太好喝了，明天还来！', pinyin: 'Tài hǎohē le, míngtiān hái lái!', meaning: 'Ngon quá, mai em lại tới!', reply: { hanzi: '真好！这个杯子送给你！', pinyin: 'Zhēn hǎo! Zhège bēizi sòng gěi nǐ!', meaning: 'Tuyệt! Tặng em cái cốc này!' } },
          { hanzi: '很好看，我都看了。', pinyin: 'Hěn hǎokàn, wǒ dōu kàn le.', meaning: 'Hay lắm, em xem hết rồi.', reply: { hanzi: '奶茶是喝的，不是看的！', pinyin: 'Nǎichá shì hē de, bú shì kàn de!', meaning: 'Trà sữa để uống, có phải để xem đâu!' } },
          { hanzi: '明天是我的老师。', pinyin: 'Míngtiān shì wǒ de lǎoshī.', meaning: 'Ngày mai là cô giáo của em.', reply: { hanzi: '明天是老师？我听不懂！', pinyin: 'Míngtiān shì lǎoshī? Wǒ tīng bu dǒng!', meaning: 'Ngày mai là cô giáo? Chị nghe không hiểu!' } }
        ]
      }
    ],
    souvenir: { emoji: '🥤', hanzi: '杯子', pinyin: 'bēizi', meaning: 'cái cốc' }
  },
  {
    key: 'jiuzhaigou',
    level: 'HSK5',
    emoji: '🏞️',
    hanzi: '九寨沟',
    pinyin: 'Jiǔzhàigōu',
    meaning: 'Cửu Trại Câu',
    sky: 'day',
    decor: ['🏞️', '🍁', '💧', '🦆', '🍂'],
    intro: 'Nghe nói nước ở đây có đủ thứ màu, gấu mang cả hộp bút màu đi so thử.',
    scenes: [
      {
        who: { emoji: '🦆', hanzi: '野鸭子', pinyin: 'yě yāzi', meaning: 'vịt trời' },
        say: { hanzi: '你怎么对着湖水发呆？', pinyin: 'Nǐ zěnme duìzhe húshuǐ fādāi?', meaning: 'Sao bạn cứ ngẩn người nhìn mặt hồ thế?' },
        options: [
          { hanzi: '湖水太蓝了，我还以为是天空！', pinyin: 'Húshuǐ tài lán le, wǒ hái yǐwéi shì tiānkōng!', meaning: 'Nước hồ xanh quá, mình cứ tưởng là bầu trời!', reply: { hanzi: '小心，别往“天空”里跳！', pinyin: 'Xiǎoxīn, bié wǎng “tiānkōng” li tiào!', meaning: 'Cẩn thận, đừng nhảy vào “bầu trời” nhé!' } },
          { hanzi: '我没戴帽子，怕晒黑。', pinyin: 'Wǒ méi dài màozi, pà shàihēi.', meaning: 'Mình không đội mũ, sợ đen da.', reply: { hanzi: '我说“发呆”，没说“戴帽子”！', pinyin: 'Wǒ shuō “fādāi”, méi shuō “dài màozi”!', meaning: 'Mình nói “ngẩn người”, có nói “đội mũ” đâu!' } },
          { hanzi: '我胡子太长，该剪了。', pinyin: 'Wǒ húzi tài cháng, gāi jiǎn le.', meaning: 'Râu mình dài quá, phải cắt thôi.', reply: { hanzi: '是湖水，不是胡子！', pinyin: 'Shì húshuǐ, bú shì húzi!', meaning: 'Là nước hồ, không phải râu!' } }
        ]
      },
      {
        who: { emoji: '👩', hanzi: '藏族阿姨', pinyin: 'Zàngzú āyí', meaning: 'cô người Tạng' },
        say: { hanzi: '尝尝我们的酥油茶，喝得惯吗？', pinyin: 'Chángchang wǒmen de sūyóuchá, hē de guàn ma?', meaning: 'Nếm thử trà bơ của cô nhé, uống có quen không?' },
        options: [
          { hanzi: '有点儿咸，不过越喝越香！', pinyin: 'Yǒudiǎnr xián, búguò yuè hē yuè xiāng!', meaning: 'Hơi mặn, nhưng càng uống càng thơm ạ!', reply: { hanzi: '哈哈，再来一碗，暖暖身子！', pinyin: 'Hāhā, zài lái yì wǎn, nuǎnnuan shēnzi!', meaning: 'Haha, thêm bát nữa cho ấm người!' } },
          { hanzi: '我习惯早起，六点就醒。', pinyin: 'Wǒ xíguàn zǎoqǐ, liù diǎn jiù xǐng.', meaning: 'Cháu quen dậy sớm, sáu giờ là tỉnh.', reply: { hanzi: '我问的是茶，不是起床！', pinyin: 'Wǒ wèn de shì chá, bú shì qǐchuáng!', meaning: 'Cô hỏi trà cơ, có hỏi chuyện dậy sớm đâu!' } },
          { hanzi: '差一点儿就赶不上车了。', pinyin: 'Chà yìdiǎnr jiù gǎn bu shàng chē le.', meaning: 'Suýt nữa thì cháu lỡ xe.', reply: { hanzi: '是喝茶的“茶”，不是差一点儿！', pinyin: 'Shì hē chá de “chá”, bú shì chà yìdiǎnr!', meaning: 'Là “chá” uống trà, không phải “suýt nữa”!' } }
        ]
      },
      {
        who: { emoji: '🐟', hanzi: '小鱼', pinyin: 'xiǎoyú', meaning: 'cá nhỏ' },
        say: { hanzi: '湖水这么透明，我连躲的地方都没有！', pinyin: 'Húshuǐ zhème tòumíng, wǒ lián duǒ de dìfang dōu méiyǒu!', meaning: 'Nước hồ trong suốt thế này, mình chẳng có chỗ nào mà trốn!' },
        options: [
          { hanzi: '别紧张，我只拍照，不钓鱼。', pinyin: 'Bié jǐnzhāng, wǒ zhǐ pāizhào, bú diào yú.', meaning: 'Đừng căng thẳng, mình chỉ chụp ảnh, không câu cá.', reply: { hanzi: '那请把我拍得苗条一点儿！', pinyin: 'Nà qǐng bǎ wǒ pāi de miáotiao yìdiǎnr!', meaning: 'Vậy chụp mình thon thả một chút nhé!' } },
          { hanzi: '那你把窗帘拉上吧。', pinyin: 'Nà nǐ bǎ chuānglián lāshang ba.', meaning: 'Thế bạn kéo rèm vào đi.', reply: { hanzi: '湖里哪儿来的窗帘？', pinyin: 'Hú li nǎr lái de chuānglián?', meaning: 'Trong hồ lấy đâu ra rèm?' } },
          { hanzi: '我带了伞，借给你躲雨。', pinyin: 'Wǒ dàile sǎn, jiè gěi nǐ duǒ yǔ.', meaning: 'Mình có ô này, cho bạn mượn trú mưa.', reply: { hanzi: '我天天泡在水里，还怕雨吗？', pinyin: 'Wǒ tiāntiān pào zài shuǐ li, hái pà yǔ ma?', meaning: 'Mình ngâm nước suốt ngày, còn sợ mưa à?' } }
        ]
      },
      {
        who: { emoji: '👮', hanzi: '景区管理员', pinyin: 'jǐngqū guǎnlǐyuán', meaning: 'chú quản lý khu du lịch' },
        say: { hanzi: '请保护环境，别往湖里扔任何东西！', pinyin: 'Qǐng bǎohù huánjìng, bié wǎng hú li rēng rènhé dōngxi!', meaning: 'Hãy giữ gìn môi trường, đừng ném bất cứ thứ gì xuống hồ!' },
        options: [
          { hanzi: '放心，垃圾我都装在包里了。', pinyin: 'Fàngxīn, lājī wǒ dōu zhuāng zài bāo li le.', meaning: 'Chú yên tâm, rác cháu cất hết trong túi rồi.', reply: { hanzi: '要是游客都像你这样就好了！', pinyin: 'Yàoshi yóukè dōu xiàng nǐ zhèyàng jiù hǎo le!', meaning: 'Giá mà du khách nào cũng như cháu!' } },
          { hanzi: '那我扔钱，可以吗？', pinyin: 'Nà wǒ rēng qián, kěyǐ ma?', meaning: 'Thế cháu ném tiền được không ạ?', reply: { hanzi: '不行！鱼又不会花钱！', pinyin: 'Bù xíng! Yú yòu bú huì huā qián!', meaning: 'Không được! Cá có biết tiêu tiền đâu!' } },
          { hanzi: '东边、西边我都去过了。', pinyin: 'Dōngbian, xībian wǒ dōu qùguo le.', meaning: 'Phía đông, phía tây cháu đi cả rồi.', reply: { hanzi: '我说“东西”，不是方向！', pinyin: 'Wǒ shuō “dōngxi”, bú shì fāngxiàng!', meaning: 'Chú nói “đồ vật”, có phải phương hướng đâu!' } }
        ]
      },
      {
        who: { emoji: '📸', hanzi: '摄影师', pinyin: 'shèyǐngshī', meaning: 'nhiếp ảnh gia' },
        say: { hanzi: '我等了三天，就差一位主角。你愿意吗？', pinyin: 'Wǒ děngle sān tiān, jiù chà yí wèi zhǔjué. Nǐ yuànyì ma?', meaning: 'Tôi đợi ba ngày rồi, chỉ thiếu một nhân vật chính. Bạn đồng ý chứ?' },
        options: [
          { hanzi: '当然愿意！我该摆什么姿势？', pinyin: 'Dāngrán yuànyì! Wǒ gāi bǎi shénme zīshì?', meaning: 'Đồng ý chứ! Tôi nên tạo dáng thế nào?', reply: { hanzi: '自然一点儿！好，照片送给你！', pinyin: 'Zìrán yìdiǎnr! Hǎo, zhàopiàn sòng gěi nǐ!', meaning: 'Tự nhiên thôi! Được rồi, tặng bạn tấm ảnh!' } },
          { hanzi: '三天没吃饭？快点外卖吧！', pinyin: 'Sān tiān méi chī fàn? Kuài diǎn wàimài ba!', meaning: 'Ba ngày chưa ăn gì? Mau gọi đồ ăn đi!', reply: { hanzi: '我等的是阳光，不是外卖！', pinyin: 'Wǒ děng de shì yángguāng, bú shì wàimài!', meaning: 'Tôi đợi ánh nắng, có đợi đồ ăn đâu!' } },
          { hanzi: '三天太短，我请了一周假。', pinyin: 'Sān tiān tài duǎn, wǒ qǐngle yì zhōu jià.', meaning: 'Ba ngày ngắn quá, tôi xin nghỉ hẳn một tuần.', reply: { hanzi: '我问你当不当主角，没问假期！', pinyin: 'Wǒ wèn nǐ dāng bu dāng zhǔjué, méi wèn jiàqī!', meaning: 'Tôi hỏi bạn có làm nhân vật chính không, có hỏi kỳ nghỉ đâu!' } }
        ]
      }
    ],
    souvenir: { emoji: '🖼️', hanzi: '风景照', pinyin: 'fēngjǐngzhào', meaning: 'tấm ảnh phong cảnh' }
  },
  {
    key: 'dragonboat',
    level: 'HSK5',
    emoji: '🐉',
    hanzi: '端午赛龙舟',
    pinyin: 'Duānwǔ sài lóngzhōu',
    meaning: 'Đua thuyền rồng',
    sky: 'day',
    decor: ['🐉', '🥁', '🚣', '🎋', '🚩'],
    intro: 'Trống giục thùng thùng! Đội thuyền rồng đang thiếu đúng một tay chèo.',
    scenes: [
      {
        who: { emoji: '🥁', hanzi: '鼓手', pinyin: 'gǔshǒu', meaning: 'người đánh trống' },
        say: { hanzi: '我们还缺一个划船的，你有经验吗？', pinyin: 'Wǒmen hái quē yí gè huá chuán de, nǐ yǒu jīngyàn ma?', meaning: 'Đội mình còn thiếu một người chèo, bạn có kinh nghiệm không?' },
        options: [
          { hanzi: '没有，不过我力气大，学得快！', pinyin: 'Méiyǒu, búguò wǒ lìqi dà, xué de kuài!', meaning: 'Chưa, nhưng mình khoẻ, học nhanh lắm!', reply: { hanzi: '痛快！赶紧上船！', pinyin: 'Tòngkuai! Gǎnjǐn shàng chuán!', meaning: 'Sảng khoái! Lên thuyền mau!' } },
          { hanzi: '有，我划过一次火柴。', pinyin: 'Yǒu, wǒ huáguo yí cì huǒchái.', meaning: 'Có, mình từng quẹt diêm một lần.', reply: { hanzi: '划船跟划火柴是两回事！', pinyin: 'Huá chuán gēn huá huǒchái shì liǎng huí shì!', meaning: 'Chèo thuyền với quẹt diêm là hai chuyện khác nhau!' } },
          { hanzi: '有，我坐船从来不晕。', pinyin: 'Yǒu, wǒ zuò chuán cónglái bù yūn.', meaning: 'Có, mình đi thuyền chưa say sóng bao giờ.', reply: { hanzi: '坐着不动，船可不会走！', pinyin: 'Zuòzhe bú dòng, chuán kě bú huì zǒu!', meaning: 'Ngồi yên thế thì thuyền có chạy đâu!' } }
        ]
      },
      {
        who: { emoji: '🐯', hanzi: '老虎队长', pinyin: 'lǎohǔ duìzhǎng', meaning: 'đội trưởng hổ' },
        say: { hanzi: '动作一定要整齐，大家听什么指挥？', pinyin: 'Dòngzuò yídìng yào zhěngqí, dàjiā tīng shénme zhǐhuī?', meaning: 'Động tác phải đều, cả đội nghe theo cái gì nào?' },
        options: [
          { hanzi: '听鼓声，敲一下划一下！', pinyin: 'Tīng gǔshēng, qiāo yíxià huá yíxià!', meaning: 'Nghe tiếng trống, gõ một nhịp chèo một nhịp!', reply: { hanzi: '聪明！大家准备！', pinyin: 'Cōngming! Dàjiā zhǔnbèi!', meaning: 'Thông minh! Cả đội chuẩn bị!' } },
          { hanzi: '听天气预报，明天有雨。', pinyin: 'Tīng tiānqì yùbào, míngtiān yǒu yǔ.', meaning: 'Nghe dự báo thời tiết, mai có mưa.', reply: { hanzi: '今天比赛，别管明天！', pinyin: 'Jīntiān bǐsài, bié guǎn míngtiān!', meaning: 'Hôm nay thi đấu, kệ ngày mai!' } },
          { hanzi: '一共七个，不多不少。', pinyin: 'Yígòng qī gè, bù duō bù shǎo.', meaning: 'Tổng cộng bảy cái, không thừa không thiếu.', reply: { hanzi: '我说“整齐”，不是“整七”！', pinyin: 'Wǒ shuō “zhěngqí”, bú shì “zhěng qī”!', meaning: 'Tôi nói “đều nhau”, có phải “chẵn bảy” đâu!' } }
        ]
      },
      {
        who: { emoji: '👵', hanzi: '包粽子的奶奶', pinyin: 'bāo zòngzi de nǎinai', meaning: 'bà gói bánh ú' },
        say: { hanzi: '你爱吃甜粽子还是咸粽子？', pinyin: 'Nǐ ài chī tián zòngzi háishi xián zòngzi?', meaning: 'Cháu thích bánh ú ngọt hay bánh ú mặn?' },
        options: [
          { hanzi: '都爱，先吃甜的，再吃咸的！', pinyin: 'Dōu ài, xiān chī tián de, zài chī xián de!', meaning: 'Cháu thích cả hai, ăn ngọt trước, ăn mặn sau!', reply: { hanzi: '真会说话，两种都给你！', pinyin: 'Zhēn huì shuōhuà, liǎng zhǒng dōu gěi nǐ!', meaning: 'Khéo mồm quá, bà cho cả hai loại!' } },
          { hanzi: '我闲着呢，您有什么事？', pinyin: 'Wǒ xiánzhe ne, nín yǒu shénme shì?', meaning: 'Cháu đang rảnh, bà có việc gì ạ?', reply: { hanzi: '我说的是咸淡，不是忙不忙！', pinyin: 'Wǒ shuō de shì xiándàn, bú shì máng bu máng!', meaning: 'Bà nói mặn nhạt, có nói bận hay rảnh đâu!' } },
          { hanzi: '叶子太硬，我咬不动。', pinyin: 'Yèzi tài yìng, wǒ yǎo bu dòng.', meaning: 'Lá cứng quá, cháu cắn không nổi.', reply: { hanzi: '哎呀，叶子要先剥掉！', pinyin: 'Āiyā, yèzi yào xiān bāodiào!', meaning: 'Ôi trời, phải bóc lá ra đã chứ!' } }
        ]
      },
      {
        who: { emoji: '🦆', hanzi: '鸭子队', pinyin: 'yāzi duì', meaning: 'đội vịt' },
        say: { hanzi: '你们肯定输！要不要现在就认输？', pinyin: 'Nǐmen kěndìng shū! Yào bu yào xiànzài jiù rènshū?', meaning: 'Các cậu thua chắc rồi! Có muốn nhận thua luôn không?' },
        options: [
          { hanzi: '比完再说，谁输还不一定呢！', pinyin: 'Bǐwán zài shuō, shéi shū hái bù yídìng ne!', meaning: 'Đua xong hẵng nói, chưa biết ai thua đâu!', reply: { hanzi: '有勇气！终点见！', pinyin: 'Yǒu yǒngqì! Zhōngdiǎn jiàn!', meaning: 'Dũng cảm đấy! Gặp nhau ở đích!' } },
          { hanzi: '认识，我们见过一面。', pinyin: 'Rènshi, wǒmen jiànguo yí miàn.', meaning: 'Quen chứ, bọn mình gặp nhau một lần rồi.', reply: { hanzi: '我说“认输”，不是“认识”！', pinyin: 'Wǒ shuō “rènshū”, bú shì “rènshi”!', meaning: 'Tớ nói “nhận thua”, có nói “quen biết” đâu!' } },
          { hanzi: '输入密码就能打开。', pinyin: 'Shūrù mìmǎ jiù néng dǎkāi.', meaning: 'Nhập mật khẩu là mở được.', reply: { hanzi: '比赛哪儿来的密码？', pinyin: 'Bǐsài nǎr lái de mìmǎ?', meaning: 'Đua thuyền lấy đâu ra mật khẩu?' } }
        ]
      },
      {
        who: { emoji: '🎤', hanzi: '主持人', pinyin: 'zhǔchírén', meaning: 'người dẫn chương trình' },
        say: { hanzi: '你们只差半米就是冠军，遗憾吗？', pinyin: 'Nǐmen zhǐ chà bàn mǐ jiù shì guànjūn, yíhàn ma?', meaning: 'Chỉ kém nửa mét là vô địch, các bạn có tiếc không?' },
        options: [
          { hanzi: '不遗憾，大家配合得特别棒！', pinyin: 'Bù yíhàn, dàjiā pèihé de tèbié bàng!', meaning: 'Không tiếc, cả đội phối hợp cực tuyệt!', reply: { hanzi: '说得真好！这个香包送给你！', pinyin: 'Shuō de zhēn hǎo! Zhège xiāngbāo sòng gěi nǐ!', meaning: 'Nói hay lắm! Tặng bạn chiếc túi thơm này!' } },
          { hanzi: '半米不够，再煮两碗吧。', pinyin: 'Bàn mǐ bú gòu, zài zhǔ liǎng wǎn ba.', meaning: 'Nửa “mễ” không đủ, nấu thêm hai bát đi.', reply: { hanzi: '我说的是距离，不是大米！', pinyin: 'Wǒ shuō de shì jùlí, bú shì dàmǐ!', meaning: 'Tôi nói khoảng cách, có nói gạo đâu!' } },
          { hanzi: '流了一身汗，先洗个澡。', pinyin: 'Liúle yì shēn hàn, xiān xǐ ge zǎo.', meaning: 'Ra mồ hôi đầm đìa, tắm cái đã.', reply: { hanzi: '是“遗憾”，不是“出汗”！', pinyin: 'Shì “yíhàn”, bú shì “chūhàn”!', meaning: 'Là “tiếc nuối”, có phải “ra mồ hôi” đâu!' } }
        ]
      }
    ],
    souvenir: { emoji: '🎀', hanzi: '香包', pinyin: 'xiāngbāo', meaning: 'túi thơm' }
  },
  {
    key: 'timeshop',
    level: 'HSK5',
    emoji: '⏳',
    hanzi: '时间商店',
    pinyin: 'shíjiān shāngdiàn',
    meaning: 'Tiệm bán thời gian',
    sky: 'night',
    decor: ['⏳', '🕰️', '🌙', '⏰', '⌛'],
    intro: 'Cuối con ngõ có một cửa tiệm bán thời gian, chỉ mở lúc nửa đêm.',
    scenes: [
      {
        who: { emoji: '🦉', hanzi: '店主', pinyin: 'diànzhǔ', meaning: 'cú chủ tiệm' },
        say: { hanzi: '欢迎光临！你想买什么样的时间？', pinyin: 'Huānyíng guānglín! Nǐ xiǎng mǎi shénmeyàng de shíjiān?', meaning: 'Kính chào quý khách! Bạn muốn mua thời gian kiểu gì?' },
        options: [
          { hanzi: '我想买一个轻松的下午。', pinyin: 'Wǒ xiǎng mǎi yí gè qīngsōng de xiàwǔ.', meaning: 'Tôi muốn mua một buổi chiều thảnh thơi.', reply: { hanzi: '有眼光！这是最受欢迎的商品！', pinyin: 'Yǒu yǎnguāng! Zhè shì zuì shòu huānyíng de shāngpǐn!', meaning: 'Có mắt nhìn! Đây là món bán chạy nhất đấy!' } },
          { hanzi: '我想买一双皮鞋。', pinyin: 'Wǒ xiǎng mǎi yì shuāng píxié.', meaning: 'Tôi muốn mua một đôi giày da.', reply: { hanzi: '时间没有脚，不卖鞋！', pinyin: 'Shíjiān méiyǒu jiǎo, bú mài xié!', meaning: 'Thời gian không có chân, tiệm không bán giày!' } },
          { hanzi: '我的房间在三楼。', pinyin: 'Wǒ de fángjiān zài sān lóu.', meaning: 'Phòng của tôi ở tầng ba.', reply: { hanzi: '是“时间”，不是“房间”！', pinyin: 'Shì “shíjiān”, bú shì “fángjiān”!', meaning: 'Là “thời gian”, có phải “căn phòng” đâu!' } }
        ]
      },
      {
        who: { emoji: '🐰', hanzi: '急性子的兔子', pinyin: 'jíxìngzi de tùzi', meaning: 'thỏ nóng tính' },
        say: { hanzi: '昨天我睡过了，能不能把昨天退掉？', pinyin: 'Zuótiān wǒ shuìguo le, néng bu néng bǎ zuótiān tuìdiào?', meaning: 'Hôm qua mình ngủ quên mất, trả lại ngày hôm qua được không?' },
        options: [
          { hanzi: '昨天退不了，今天还来得及！', pinyin: 'Zuótiān tuì bu liǎo, jīntiān hái láidejí!', meaning: 'Hôm qua thì không trả được, nhưng hôm nay vẫn còn kịp!', reply: { hanzi: '有道理！我马上出发！', pinyin: 'Yǒu dàolǐ! Wǒ mǎshàng chūfā!', meaning: 'Có lý! Mình xuất phát ngay đây!' } },
          { hanzi: '往后退，门要关了！', pinyin: 'Wǎng hòu tuì, mén yào guān le!', meaning: 'Lùi lại, cửa sắp đóng rồi!', reply: { hanzi: '我要退昨天，不是往后退！', pinyin: 'Wǒ yào tuì zuótiān, bú shì wǎng hòu tuì!', meaning: 'Mình muốn trả lại hôm qua, có phải lùi lại đâu!' } },
          { hanzi: '我的腿昨天就不疼了。', pinyin: 'Wǒ de tuǐ zuótiān jiù bù téng le.', meaning: 'Chân mình hôm qua hết đau rồi.', reply: { hanzi: '我说“退”，没说“腿”！', pinyin: 'Wǒ shuō “tuì”, méi shuō “tuǐ”!', meaning: 'Mình nói “trả lại”, có nói “cái chân” đâu!' } }
        ]
      },
      {
        who: { emoji: '🐢', hanzi: '乌龟爷爷', pinyin: 'wūguī yéye', meaning: 'cụ rùa' },
        say: { hanzi: '我的时间多得用不完，你说怎么办？', pinyin: 'Wǒ de shíjiān duō de yòng bu wán, nǐ shuō zěnme bàn?', meaning: 'Ông thừa thời gian dùng mãi không hết, cháu bảo làm sao?' },
        options: [
          { hanzi: '送给忙碌的人一点儿吧！', pinyin: 'Sòng gěi mánglù de rén yìdiǎnr ba!', meaning: 'Ông tặng bớt cho người bận rộn đi ạ!', reply: { hanzi: '好主意！我送兔子一个星期！', pinyin: 'Hǎo zhǔyi! Wǒ sòng tùzi yí gè xīngqī!', meaning: 'Ý hay! Ông tặng thỏ hẳn một tuần!' } },
          { hanzi: '那就放在冰箱里吧。', pinyin: 'Nà jiù fàng zài bīngxiāng li ba.', meaning: 'Thế thì ông cất vào tủ lạnh đi.', reply: { hanzi: '时间又不是剩菜！', pinyin: 'Shíjiān yòu bú shì shèngcài!', meaning: 'Thời gian có phải thức ăn thừa đâu!' } },
          { hanzi: '那我帮您洗碗吧。', pinyin: 'Nà wǒ bāng nín xǐ wǎn ba.', meaning: 'Vậy để cháu rửa bát giúp ông.', reply: { hanzi: '我说“用不完”，没说“碗”！', pinyin: 'Wǒ shuō “yòng bu wán”, méi shuō “wǎn”!', meaning: 'Ông nói “dùng không hết”, có nói “cái bát” đâu!' } }
        ]
      },
      {
        who: { emoji: '🕰️', hanzi: '老挂钟', pinyin: 'lǎo guàzhōng', meaning: 'đồng hồ treo tường già' },
        say: { hanzi: '陪家人聊天儿，算不算浪费时间？', pinyin: 'Péi jiārén liáotiānr, suàn bu suàn làngfèi shíjiān?', meaning: 'Ngồi trò chuyện với người nhà có tính là lãng phí thời gian không?' },
        options: [
          { hanzi: '不算，那是最值得花的时间！', pinyin: 'Bú suàn, nà shì zuì zhídé huā de shíjiān!', meaning: 'Không ạ, đó là thời gian đáng dành nhất!', reply: { hanzi: '听你这么说，我走得更有劲儿了！', pinyin: 'Tīng nǐ zhème shuō, wǒ zǒu de gèng yǒujìnr le!', meaning: 'Nghe cháu nói thế, ông chạy khoẻ hẳn ra!' } },
          { hanzi: '一共三十八块五，谢谢。', pinyin: 'Yígòng sānshíbā kuài wǔ, xièxie.', meaning: 'Tổng cộng ba mươi tám tệ rưỡi, xin cảm ơn.', reply: { hanzi: '我没让你算账！', pinyin: 'Wǒ méi ràng nǐ suànzhàng!', meaning: 'Ông có bảo cháu tính tiền đâu!' } },
          { hanzi: '今天海浪太大，别下水。', pinyin: 'Jīntiān hǎilàng tài dà, bié xià shuǐ.', meaning: 'Hôm nay sóng to lắm, đừng xuống nước.', reply: { hanzi: '是“浪费”，不是“海浪”！', pinyin: 'Shì “làngfèi”, bú shì “hǎilàng”!', meaning: 'Là “lãng phí”, có phải “sóng biển” đâu!' } }
        ]
      },
      {
        who: { emoji: '🦉', hanzi: '店主', pinyin: 'diànzhǔ', meaning: 'cú chủ tiệm' },
        say: { hanzi: '最后送你一分钟，你打算怎么用？', pinyin: 'Zuìhòu sòng nǐ yì fēnzhōng, nǐ dǎsuàn zěnme yòng?', meaning: 'Cuối cùng tặng bạn một phút, bạn định dùng thế nào?' },
        options: [
          { hanzi: '给奶奶打个电话，说我想她。', pinyin: 'Gěi nǎinai dǎ ge diànhuà, shuō wǒ xiǎng tā.', meaning: 'Gọi cho bà một cuộc, nói là cháu nhớ bà.', reply: { hanzi: '这一分钟真值！沙漏送给你！', pinyin: 'Zhè yì fēnzhōng zhēn zhí! Shālòu sòng gěi nǐ!', meaning: 'Một phút này đáng giá thật! Tặng bạn chiếc đồng hồ cát!' } },
          { hanzi: '一分钱也不能便宜吗？', pinyin: 'Yì fēn qián yě bù néng piányi ma?', meaning: 'Một xu cũng không bớt được à?', reply: { hanzi: '送你的，还讲什么价！', pinyin: 'Sòng nǐ de, hái jiǎng shénme jià!', meaning: 'Tặng bạn mà, còn mặc cả gì nữa!' } },
          { hanzi: '我考了一分，真丢人。', pinyin: 'Wǒ kǎole yì fēn, zhēn diūrén.', meaning: 'Tôi thi được có một điểm, xấu hổ quá.', reply: { hanzi: '是一分钟，不是考试成绩！', pinyin: 'Shì yì fēnzhōng, bú shì kǎoshì chéngjì!', meaning: 'Là một phút, có phải điểm thi đâu!' } }
        ]
      }
    ],
    souvenir: { emoji: '⌛', hanzi: '沙漏', pinyin: 'shālòu', meaning: 'đồng hồ cát' }
  },
  {
    key: 'tulou',
    level: 'HSK6',
    emoji: '🏯',
    hanzi: '福建土楼',
    pinyin: 'Fújiàn tǔlóu',
    meaning: 'Thổ lâu Phúc Kiến',
    sky: 'day',
    decor: ['🏯', '🌿', '🏮', '🐔', '🌄'],
    intro: 'Ngôi nhà tròn vo như cái bánh khổng lồ, mấy chục hộ ở chung. Gấu đi một vòng lại về chỗ cũ!',
    scenes: [
      {
        who: { emoji: '🐔', hanzi: '看门的公鸡', pinyin: 'kān mén de gōngjī', meaning: 'gà trống gác cổng' },
        say: { hanzi: '你绕着楼走了三圈，是在巡逻吗？', pinyin: 'Nǐ ràozhe lóu zǒule sān quān, shì zài xúnluó ma?', meaning: 'Bạn đi quanh nhà ba vòng rồi, đang tuần tra à?' },
        options: [
          { hanzi: '不是，我迷路了，大门在哪儿？', pinyin: 'Bú shì, wǒ mílù le, dàmén zài nǎr?', meaning: 'Không, mình lạc rồi, cổng ở đâu thế?', reply: { hanzi: '楼是圆的，跟着我走准没错！', pinyin: 'Lóu shì yuán de, gēnzhe wǒ zǒu zhǔn méi cuò!', meaning: 'Nhà hình tròn mà, cứ theo mình là chuẩn!' } },
          { hanzi: '不是，这个圈画歪了，我重画。', pinyin: 'Bú shì, zhège quān huàwāi le, wǒ chóng huà.', meaning: 'Không, vòng tròn này vẽ méo rồi, để mình vẽ lại.', reply: { hanzi: '我说的是走路，不是画画儿！', pinyin: 'Wǒ shuō de shì zǒulù, bú shì huà huàr!', meaning: 'Mình nói chuyện đi lại, có nói vẽ tranh đâu!' } },
          { hanzi: '是啊，我的生日就在下旬。', pinyin: 'Shì a, wǒ de shēngrì jiù zài xiàxún.', meaning: 'Đúng, sinh nhật mình vào cuối tháng.', reply: { hanzi: '是“巡逻”，不是“下旬”！', pinyin: 'Shì “xúnluó”, bú shì “xiàxún”!', meaning: 'Là “tuần tra”, có phải “hạ tuần” đâu!' } }
        ]
      },
      {
        who: { emoji: '👵', hanzi: '客家婆婆', pinyin: 'Kèjiā pópo', meaning: 'bà cụ người Khách Gia' },
        say: { hanzi: '几十户人家住在一起，你猜我们靠什么相处？', pinyin: 'Jǐshí hù rénjiā zhù zài yìqǐ, nǐ cāi wǒmen kào shénme xiāngchǔ?', meaning: 'Mấy chục hộ ở chung, cháu đoán xem bà con sống hoà thuận nhờ gì?' },
        options: [
          { hanzi: '靠互相体谅，谁家有事都帮忙。', pinyin: 'Kào hùxiāng tǐliàng, shéi jiā yǒu shì dōu bāngmáng.', meaning: 'Nhờ thông cảm cho nhau, nhà nào có việc cũng giúp ạ.', reply: { hanzi: '说到我心里去了！进来喝茶！', pinyin: 'Shuōdào wǒ xīnli qù le! Jìnlai hē chá!', meaning: 'Nói trúng lòng bà rồi! Vào uống trà nào!' } },
          { hanzi: '靠右行驶，注意安全。', pinyin: 'Kào yòu xíngshǐ, zhùyì ānquán.', meaning: 'Đi về bên phải, chú ý an toàn ạ.', reply: { hanzi: '这是走廊，又不是高速公路！', pinyin: 'Zhè shì zǒuláng, yòu bú shì gāosù gōnglù!', meaning: 'Đây là hành lang, có phải đường cao tốc đâu!' } },
          { hanzi: '靠窗的座位视野最好。', pinyin: 'Kào chuāng de zuòwèi shìyě zuì hǎo.', meaning: 'Chỗ ngồi cạnh cửa sổ nhìn đẹp nhất ạ.', reply: { hanzi: '我问的是相处，不是座位！', pinyin: 'Wǒ wèn de shì xiāngchǔ, bú shì zuòwèi!', meaning: 'Bà hỏi cách sống chung, có hỏi chỗ ngồi đâu!' } }
        ]
      },
      {
        who: { emoji: '👦', hanzi: '楼里的小孩儿', pinyin: 'lóu li de xiǎoháir', meaning: 'cậu bé trong nhà' },
        say: { hanzi: '楼里全是亲戚，见了面该怎么称呼啊？', pinyin: 'Lóu li quán shì qīnqi, jiànle miàn gāi zěnme chēnghu a?', meaning: 'Trong nhà toàn họ hàng, gặp nhau em biết xưng hô thế nào đây?' },
        options: [
          { hanzi: '记不清的话，就微笑着问声好！', pinyin: 'Jì bu qīng dehuà, jiù wēixiàozhe wèn shēng hǎo!', meaning: 'Không nhớ rõ thì cứ mỉm cười chào một câu!', reply: { hanzi: '高明！我得笑一上午了！', pinyin: 'Gāomíng! Wǒ děi xiào yí shàngwǔ le!', meaning: 'Cao kiến! Thế thì em phải cười cả buổi sáng!' } },
          { hanzi: '用电子秤称一称就知道了。', pinyin: 'Yòng diànzǐchèng chēng yi chēng jiù zhīdào le.', meaning: 'Lấy cân điện tử cân là biết ngay.', reply: { hanzi: '是“称呼”，不是称体重！', pinyin: 'Shì “chēnghu”, bú shì chēng tǐzhòng!', meaning: 'Là “xưng hô”, có phải cân nặng đâu!' } },
          { hanzi: '亲自去一趟比较有诚意。', pinyin: 'Qīnzì qù yí tàng bǐjiào yǒu chéngyì.', meaning: 'Đích thân đi một chuyến thì có thành ý hơn.', reply: { hanzi: '他们就住隔壁，还去哪儿？', pinyin: 'Tāmen jiù zhù gébì, hái qù nǎr?', meaning: 'Họ ở ngay sát vách, còn đi đâu nữa?' } }
        ]
      },
      {
        who: { emoji: '👷', hanzi: '老工匠', pinyin: 'lǎo gōngjiàng', meaning: 'bác thợ già' },
        say: { hanzi: '你摸摸，这么厚的土墙有什么好处？', pinyin: 'Nǐ mōmo, zhème hòu de tǔqiáng yǒu shénme hǎochù?', meaning: 'Cháu sờ thử xem, tường đất dày thế này có lợi gì?' },
        options: [
          { hanzi: '冬暖夏凉，还特别结实！', pinyin: 'Dōng nuǎn xià liáng, hái tèbié jiēshi!', meaning: 'Đông ấm hè mát, lại còn cực chắc ạ!', reply: { hanzi: '内行！这可是老祖宗的智慧！', pinyin: 'Nèiháng! Zhè kě shì lǎo zǔzong de zhìhuì!', meaning: 'Sành đấy! Đây là trí khôn của tổ tiên mà!' } },
          { hanzi: '土豆炖牛肉，越炖越香。', pinyin: 'Tǔdòu dùn niúròu, yuè dùn yuè xiāng.', meaning: 'Khoai tây hầm thịt bò, càng hầm càng thơm ạ.', reply: { hanzi: '是土墙，不是土豆！', pinyin: 'Shì tǔqiáng, bú shì tǔdòu!', meaning: 'Là tường đất, có phải khoai tây đâu!' } },
          { hanzi: '脸皮厚，不怕别人笑话。', pinyin: 'Liǎnpí hòu, bú pà biérén xiàohua.', meaning: 'Da mặt dày thì không sợ ai cười.', reply: { hanzi: '我让你摸墙，没让你摸脸！', pinyin: 'Wǒ ràng nǐ mō qiáng, méi ràng nǐ mō liǎn!', meaning: 'Bác bảo sờ tường, có bảo sờ mặt đâu!' } }
        ]
      },
      {
        who: { emoji: '👴', hanzi: '族长爷爷', pinyin: 'zúzhǎng yéye', meaning: 'ông trưởng tộc' },
        say: { hanzi: '今晚全楼摆宴席，你愿意留下来吗？', pinyin: 'Jīnwǎn quán lóu bǎi yànxí, nǐ yuànyì liú xiàlai ma?', meaning: 'Tối nay cả nhà bày tiệc, cháu ở lại chứ?' },
        options: [
          { hanzi: '太荣幸了，我来帮忙摆碗筷！', pinyin: 'Tài róngxìng le, wǒ lái bāngmáng bǎi wǎnkuài!', meaning: 'Vinh hạnh quá, để cháu giúp bày bát đũa!', reply: { hanzi: '好孩子！这包茶叶你带回家！', pinyin: 'Hǎo háizi! Zhè bāo cháyè nǐ dài huí jiā!', meaning: 'Ngoan lắm! Cháu mang gói trà này về nhà nhé!' } },
          { hanzi: '我留过长发，不太好打理。', pinyin: 'Wǒ liúguo cháng fà, bú tài hǎo dǎlǐ.', meaning: 'Cháu từng để tóc dài, khó chăm lắm.', reply: { hanzi: '我留你吃饭，不是留头发！', pinyin: 'Wǒ liú nǐ chī fàn, bú shì liú tóufa!', meaning: 'Ông giữ cháu ở lại ăn cơm, có nói để tóc đâu!' } },
          { hanzi: '出席会议得穿正装。', pinyin: 'Chūxí huìyì děi chuān zhèngzhuāng.', meaning: 'Dự họp thì phải mặc lễ phục ạ.', reply: { hanzi: '吃饭而已，开什么会！', pinyin: 'Chī fàn éryǐ, kāi shénme huì!', meaning: 'Ăn cơm thôi mà, họp hành gì!' } }
        ]
      }
    ],
    souvenir: { emoji: '🍃', hanzi: '茶叶', pinyin: 'cháyè', meaning: 'gói trà' }
  },
  {
    key: 'porcelain',
    level: 'HSK6',
    emoji: '🏺',
    hanzi: '瓷都景德镇',
    pinyin: 'Cídū Jǐngdézhèn',
    meaning: 'Kinh đô gốm sứ',
    sky: 'indoor',
    decor: ['🏺', '🫖', '🔥', '🎨', '🍶'],
    intro: 'Gấu xắn tay áo vào lò gốm Cảnh Đức Trấn học nghề. Đồ dễ vỡ, xin đi nhẹ!',
    scenes: [
      {
        who: { emoji: '👨‍🎨', hanzi: '陶瓷师傅', pinyin: 'táocí shīfu', meaning: 'bác thợ gốm' },
        say: { hanzi: '做瓷器，手要稳，心要静。准备好了吗？', pinyin: 'Zuò cíqì, shǒu yào wěn, xīn yào jìng. Zhǔnbèi hǎo le ma?', meaning: 'Làm đồ sứ thì tay phải vững, tâm phải tĩnh. Sẵn sàng chưa?' },
        options: [
          { hanzi: '准备好了，请师傅指点！', pinyin: 'Zhǔnbèi hǎo le, qǐng shīfu zhǐdiǎn!', meaning: 'Sẵn sàng rồi, mời bác chỉ dạy ạ!', reply: { hanzi: '态度不错，先从小碗练起！', pinyin: 'Tàidù búcuò, xiān cóng xiǎo wǎn liànqǐ!', meaning: 'Thái độ tốt lắm, tập từ cái bát nhỏ trước!' } },
          { hanzi: '手机早就调成静音了。', pinyin: 'Shǒujī zǎo jiù tiáochéng jìngyīn le.', meaning: 'Điện thoại cháu để im lặng từ lâu rồi.', reply: { hanzi: '我让你心静，不是手机静！', pinyin: 'Wǒ ràng nǐ xīn jìng, bú shì shǒujī jìng!', meaning: 'Bác bảo tâm tĩnh, có phải điện thoại tĩnh đâu!' } },
          { hanzi: '我的牙很稳，一颗也没掉。', pinyin: 'Wǒ de yá hěn wěn, yì kē yě méi diào.', meaning: 'Răng cháu vững lắm, chưa rụng cái nào.', reply: { hanzi: '做瓷器又不用牙咬！', pinyin: 'Zuò cíqì yòu búyòng yá yǎo!', meaning: 'Làm đồ sứ có dùng răng cắn đâu!' } }
        ]
      },
      {
        who: { emoji: '🫖', hanzi: '歪嘴茶壶', pinyin: 'wāi zuǐ cháhú', meaning: 'ấm trà méo miệng' },
        say: { hanzi: '我的嘴是歪的，大家都说我是次品……', pinyin: 'Wǒ de zuǐ shì wāi de, dàjiā dōu shuō wǒ shì cìpǐn…', meaning: 'Miệng tôi bị méo, ai cũng bảo tôi là hàng lỗi…' },
        options: [
          { hanzi: '独一无二的，才是真正的珍品！', pinyin: 'Dúyī-wú\'èr de, cái shì zhēnzhèng de zhēnpǐn!', meaning: 'Độc nhất vô nhị mới đúng là báu vật chứ!', reply: { hanzi: '真的？那我要站到最前排去！', pinyin: 'Zhēn de? Nà wǒ yào zhàndào zuì qiánpái qù!', meaning: 'Thật à? Thế tôi phải ra đứng hàng đầu mới được!' } },
          { hanzi: '那你赶快去看牙医吧。', pinyin: 'Nà nǐ gǎnkuài qù kàn yáyī ba.', meaning: 'Vậy bạn mau đi khám nha sĩ đi.', reply: { hanzi: '我是茶壶，一颗牙都没有！', pinyin: 'Wǒ shì cháhú, yì kē yá dōu méiyǒu!', meaning: 'Tôi là ấm trà, có cái răng nào đâu!' } },
          { hanzi: '一共几次，我记不清了。', pinyin: 'Yígòng jǐ cì, wǒ jì bu qīng le.', meaning: 'Tổng cộng mấy lần, mình không nhớ rõ.', reply: { hanzi: '是“次品”，不是几次！', pinyin: 'Shì “cìpǐn”, bú shì jǐ cì!', meaning: 'Là “hàng lỗi”, có phải mấy lần đâu!' } }
        ]
      },
      {
        who: { emoji: '🔥', hanzi: '窑里的火苗', pinyin: 'yáo li de huǒmiáo', meaning: 'ngọn lửa trong lò' },
        say: { hanzi: '这里面一千三百度，你敢进来参观吗？', pinyin: 'Zhè lǐmiàn yìqiān sānbǎi dù, nǐ gǎn jìnlai cānguān ma?', meaning: 'Trong này một nghìn ba trăm độ, bạn dám vào tham quan không?' },
        options: [
          { hanzi: '不敢，隔着门看看就满足了！', pinyin: 'Bù gǎn, gézhe mén kànkan jiù mǎnzú le!', meaning: 'Không dám, đứng ngoài cửa ngó là mãn nguyện rồi!', reply: { hanzi: '明智！进来就成烤熊猫了！', pinyin: 'Míngzhì! Jìnlai jiù chéng kǎo xióngmāo le!', meaning: 'Sáng suốt! Vào là thành gấu trúc nướng ngay!' } },
          { hanzi: '我近视三百度，没你严重。', pinyin: 'Wǒ jìnshì sānbǎi dù, méi nǐ yánzhòng.', meaning: 'Mình cận ba độ, không nặng bằng bạn.', reply: { hanzi: '我说的是温度，不是眼镜！', pinyin: 'Wǒ shuō de shì wēndù, bú shì yǎnjìng!', meaning: 'Mình nói nhiệt độ, có nói kính cận đâu!' } },
          { hanzi: '放慢速度，前面有急转弯。', pinyin: 'Fàngmàn sùdù, qiánmiàn yǒu jí zhuǎnwān.', meaning: 'Đi chậm lại, phía trước có khúc cua gấp.', reply: { hanzi: '我待在窑里，又没开车！', pinyin: 'Wǒ dāi zài yáo li, yòu méi kāichē!', meaning: 'Mình ở trong lò, có lái xe đâu!' } }
        ]
      },
      {
        who: { emoji: '🐘', hanzi: '大象顾客', pinyin: 'dàxiàng gùkè', meaning: 'khách hàng voi' },
        say: { hanzi: '糟了，我的鼻子刚碰到那个八千块的花瓶！', pinyin: 'Zāo le, wǒ de bízi gāng pèngdào nàge bāqiān kuài de huāpíng!', meaning: 'Chết rồi, vòi tôi vừa quệt vào cái bình hoa tám nghìn tệ!' },
        options: [
          { hanzi: '别慌，先看看有没有裂开！', pinyin: 'Bié huāng, xiān kànkan yǒu méiyǒu lièkāi!', meaning: 'Đừng cuống, xem có bị nứt không đã!', reply: { hanzi: '谢天谢地，完好无损！', pinyin: 'Xiètiān-xièdì, wánhǎo wúsǔn!', meaning: 'Tạ ơn trời đất, còn nguyên vẹn!' } },
          { hanzi: '碰杯的时候要说“干杯”！', pinyin: 'Pèngbēi de shíhou yào shuō “gānbēi”!', meaning: 'Lúc chạm cốc phải hô “cạn ly”!', reply: { hanzi: '那是花瓶，不是酒杯！', pinyin: 'Nà shì huāpíng, bú shì jiǔbēi!', meaning: 'Đấy là bình hoa, có phải ly rượu đâu!' } },
          { hanzi: '鼻子不通气，多喝热水。', pinyin: 'Bízi bù tōngqì, duō hē rè shuǐ.', meaning: 'Nghẹt mũi thì uống nhiều nước ấm vào.', reply: { hanzi: '我没感冒，我怕赔钱！', pinyin: 'Wǒ méi gǎnmào, wǒ pà péi qián!', meaning: 'Tôi có cảm đâu, tôi sợ phải đền tiền!' } }
        ]
      },
      {
        who: { emoji: '👩‍🎨', hanzi: '画瓷器的姑娘', pinyin: 'huà cíqì de gūniang', meaning: 'cô gái vẽ men sứ' },
        say: { hanzi: '这只青花碗还差一笔，你来添上？', pinyin: 'Zhè zhī qīnghuāwǎn hái chà yì bǐ, nǐ lái tiānshang?', meaning: 'Chiếc bát hoa lam này còn thiếu một nét, bạn thêm vào nhé?' },
        options: [
          { hanzi: '那我画一根竹子，就当签名吧！', pinyin: 'Nà wǒ huà yì gēn zhúzi, jiù dàng qiānmíng ba!', meaning: 'Vậy mình vẽ một cây trúc, coi như chữ ký!', reply: { hanzi: '妙极了！这只碗归你了！', pinyin: 'Miào jí le! Zhè zhī wǎn guī nǐ le!', meaning: 'Tuyệt diệu! Chiếc bát này là của bạn!' } },
          { hanzi: '填表的话，身份证忘带了。', pinyin: 'Tián biǎo dehuà, shēnfènzhèng wàng dài le.', meaning: 'Nếu điền đơn thì mình quên mang căn cước rồi.', reply: { hanzi: '是添一笔，不是填表！', pinyin: 'Shì tiān yì bǐ, bú shì tián biǎo!', meaning: 'Là thêm một nét, có phải điền đơn đâu!' } },
          { hanzi: '差一笔？我借你一支钢笔。', pinyin: 'Chà yì bǐ? Wǒ jiè nǐ yì zhī gāngbǐ.', meaning: 'Thiếu một “bút”? Mình cho bạn mượn cây bút máy.', reply: { hanzi: '笔多的是，差的是一笔画！', pinyin: 'Bǐ duō de shì, chà de shì yì bǐ huà!', meaning: 'Bút thì đầy, thiếu là thiếu một nét vẽ!' } }
        ]
      }
    ],
    souvenir: { emoji: '🥣', hanzi: '青花碗', pinyin: 'qīnghuāwǎn', meaning: 'bát sứ hoa lam' }
  },
  {
    key: 'grassland',
    level: 'HSK6',
    emoji: '🐎',
    hanzi: '内蒙古草原',
    pinyin: 'Nèiměnggǔ cǎoyuán',
    meaning: 'Thảo nguyên Nội Mông',
    sky: 'day',
    decor: ['🐎', '🐑', '⛺', '🌾', '🐑'],
    intro: 'Thảo nguyên mênh mông, cỏ rạp theo gió. Gấu xin cưỡi thử một chú ngựa hơi khó tính.',
    scenes: [
      {
        who: { emoji: '🐎', hanzi: '脾气大的马', pinyin: 'píqi dà de mǎ', meaning: 'chú ngựa khó tính' },
        say: { hanzi: '想骑我？先老实交代，你有多重？', pinyin: 'Xiǎng qí wǒ? Xiān lǎoshi jiāodài, nǐ yǒu duō zhòng?', meaning: 'Muốn cưỡi tôi à? Khai thật trước đi, bạn nặng bao nhiêu?' },
        options: [
          { hanzi: '有点儿重，我先把背包放下！', pinyin: 'Yǒudiǎnr zhòng, wǒ xiān bǎ bēibāo fàngxia!', meaning: 'Hơi nặng, để mình bỏ ba lô xuống đã!', reply: { hanzi: '诚实！上来吧，抓紧了！', pinyin: 'Chéngshí! Shànglai ba, zhuājǐn le!', meaning: 'Thật thà đấy! Lên đi, bám cho chắc!' } },
          { hanzi: '重要的事情我说三遍。', pinyin: 'Zhòngyào de shìqing wǒ shuō sān biàn.', meaning: 'Chuyện quan trọng mình nói ba lần.', reply: { hanzi: '我问体重，没问重要不重要！', pinyin: 'Wǒ wèn tǐzhòng, méi wèn zhòngyào bu zhòngyào!', meaning: 'Tôi hỏi cân nặng, có hỏi quan trọng hay không đâu!' } },
          { hanzi: '骑自行车要戴头盔。', pinyin: 'Qí zìxíngchē yào dài tóukuī.', meaning: 'Đi xe đạp phải đội mũ bảo hiểm.', reply: { hanzi: '我有四条腿，没有轮子！', pinyin: 'Wǒ yǒu sì tiáo tuǐ, méiyǒu lúnzi!', meaning: 'Tôi có bốn chân, làm gì có bánh xe!' } }
        ]
      },
      {
        who: { emoji: '🐑', hanzi: '迷路的小羊', pinyin: 'mílù de xiǎoyáng', meaning: 'cừu non đi lạc' },
        say: { hanzi: '你看见我们的领头羊了吗？它总是走丢！', pinyin: 'Nǐ kànjiàn wǒmen de lǐngtóuyáng le ma? Tā zǒngshì zǒudiū!', meaning: 'Bạn có thấy cừu đầu đàn của bọn mình không? Nó toàn đi lạc!' },
        options: [
          { hanzi: '看见了，它正趴在山坡上睡觉！', pinyin: 'Kànjiàn le, tā zhèng pā zài shānpō shang shuìjiào!', meaning: 'Thấy rồi, nó đang nằm ngủ trên sườn đồi kìa!', reply: { hanzi: '怪不得我们一直在转圈！', pinyin: 'Guàibude wǒmen yìzhí zài zhuàn quān!', meaning: 'Thảo nào bọn mình cứ đi vòng vòng mãi!' } },
          { hanzi: '领带我不会系，找别人吧。', pinyin: 'Lǐngdài wǒ bú huì jì, zhǎo biérén ba.', meaning: 'Cà vạt mình không biết thắt, tìm người khác đi.', reply: { hanzi: '是领头羊，不是领带！', pinyin: 'Shì lǐngtóuyáng, bú shì lǐngdài!', meaning: 'Là cừu đầu đàn, có phải cà vạt đâu!' } },
          { hanzi: '羊肉串来十串，多放辣。', pinyin: 'Yángròuchuàn lái shí chuàn, duō fàng là.', meaning: 'Cho mười xiên thịt cừu, cay nhiều vào.', reply: { hanzi: '当着羊的面，别提这个！', pinyin: 'Dāngzhe yáng de miàn, bié tí zhège!', meaning: 'Trước mặt cừu thì đừng nhắc món ấy!' } }
        ]
      },
      {
        who: { emoji: '👩', hanzi: '牧民大姐', pinyin: 'mùmín dàjiě', meaning: 'chị chăn cừu' },
        say: { hanzi: '进了蒙古包就是客人，先干了这碗奶茶！', pinyin: 'Jìnle měnggǔbāo jiù shì kèren, xiān gānle zhè wǎn nǎichá!', meaning: 'Đã vào lều Mông Cổ là khách quý, cạn bát trà sữa này đã!' },
        options: [
          { hanzi: '盛情难却，那我就不客气了！', pinyin: 'Shèngqíng-nánquè, nà wǒ jiù bú kèqi le!', meaning: 'Thịnh tình khó chối, vậy em xin phép không khách sáo!', reply: { hanzi: '爽快！再来一块奶豆腐！', pinyin: 'Shuǎngkuai! Zài lái yí kuài nǎidòufu!', meaning: 'Sảng khoái! Thêm miếng đậu phụ sữa nữa nào!' } },
          { hanzi: '书包放哪儿？里面有作业。', pinyin: 'Shūbāo fàng nǎr? Lǐmiàn yǒu zuòyè.', meaning: 'Cặp sách để đâu ạ? Trong có bài tập.', reply: { hanzi: '是蒙古包，不是书包！', pinyin: 'Shì měnggǔbāo, bú shì shūbāo!', meaning: 'Là lều Mông Cổ, có phải cặp sách đâu!' } },
          { hanzi: '太干了，得加点儿水。', pinyin: 'Tài gān le, děi jiā diǎnr shuǐ.', meaning: 'Khô quá, phải thêm ít nước.', reply: { hanzi: '“干了”是喝光，不是太干！', pinyin: '“Gānle” shì hēguāng, bú shì tài gān!', meaning: '“Cạn” là uống hết, có phải khô đâu!' } }
        ]
      },
      {
        who: { emoji: '🤼', hanzi: '摔跤高手', pinyin: 'shuāijiāo gāoshǒu', meaning: 'cao thủ đấu vật' },
        say: { hanzi: '敢跟我较量一下吗？', pinyin: 'Gǎn gēn wǒ jiàoliàng yíxià ma?', meaning: 'Có dám so tài với tôi không?' },
        options: [
          { hanzi: '来吧，谁输了谁请客！', pinyin: 'Lái ba, shéi shūle shéi qǐngkè!', meaning: 'Nào, ai thua người ấy khao!', reply: { hanzi: '哈哈，有胆量！小心了！', pinyin: 'Hāhā, yǒu dǎnliàng! Xiǎoxīn le!', meaning: 'Haha, gan đấy! Coi chừng nhé!' } },
          { hanzi: '叫辆什么车？出租车行吗？', pinyin: 'Jiào liàng shénme chē? Chūzūchē xíng ma?', meaning: 'Gọi xe gì cơ? Taxi được không?', reply: { hanzi: '是“较量”，不是“叫辆”车！', pinyin: 'Shì “jiàoliàng”, bú shì “jiào liàng” chē!', meaning: 'Là “so tài”, có phải “gọi xe” đâu!' } },
          { hanzi: '我量过了，身高一米五。', pinyin: 'Wǒ liángguo le, shēngāo yì mǐ wǔ.', meaning: 'Tôi đo rồi, cao một mét rưỡi.', reply: { hanzi: '我要比力气，不比身高！', pinyin: 'Wǒ yào bǐ lìqi, bù bǐ shēngāo!', meaning: 'Tôi muốn đọ sức, có đọ chiều cao đâu!' } }
        ]
      },
      {
        who: { emoji: '🧓', hanzi: '拉琴的老人', pinyin: 'lā qín de lǎorén', meaning: 'cụ già kéo đàn' },
        say: { hanzi: '这首曲子没有歌词，你听出了什么？', pinyin: 'Zhè shǒu qǔzi méiyǒu gēcí, nǐ tīngchūle shénme?', meaning: 'Khúc nhạc này không có lời, cháu nghe ra điều gì?' },
        options: [
          { hanzi: '好像是风在跟草原说悄悄话。', pinyin: 'Hǎoxiàng shì fēng zài gēn cǎoyuán shuō qiāoqiāohuà.', meaning: 'Hình như gió đang thủ thỉ với thảo nguyên ạ.', reply: { hanzi: '你听懂了！这把小马头琴送给你！', pinyin: 'Nǐ tīngdǒng le! Zhè bǎ xiǎo mǎtóuqín sòng gěi nǐ!', meaning: 'Cháu nghe hiểu rồi! Ông tặng cháu cây đàn đầu ngựa nhỏ này!' } },
          { hanzi: '听出来了，隔壁在装修。', pinyin: 'Tīng chūlai le, gébì zài zhuāngxiū.', meaning: 'Nghe ra rồi, nhà bên đang sửa nhà ạ.', reply: { hanzi: '隔壁？最近的邻居在十公里外！', pinyin: 'Gébì? Zuìjìn de línjū zài shí gōnglǐ wài!', meaning: 'Nhà bên? Hàng xóm gần nhất cách đây mười cây số!' } },
          { hanzi: '糟糕，词典忘在宿舍了！', pinyin: 'Zāogāo, cídiǎn wàng zài sùshè le!', meaning: 'Chết rồi, cháu quên từ điển ở ký túc xá!', reply: { hanzi: '没有歌词，查词典也没用！', pinyin: 'Méiyǒu gēcí, chá cídiǎn yě méi yòng!', meaning: 'Không có lời thì tra từ điển làm gì!' } }
        ]
      }
    ],
    souvenir: { emoji: '🎻', hanzi: '小马头琴', pinyin: 'xiǎo mǎtóuqín', meaning: 'đàn đầu ngựa nhỏ' }
  },
  {
    key: 'changan',
    level: 'HSK6',
    emoji: '🏮',
    hanzi: '大唐长安',
    pinyin: 'Dà Táng Cháng\'ān',
    meaning: 'Trường An cổ',
    sky: 'night',
    decor: ['🏮', '🐫', '🎆', '🎋', '🏮'],
    intro: 'Gấu chui qua cánh cổng cũ, bước ra đã ở kinh thành Trường An, đúng đêm hội đèn!',
    scenes: [
      {
        who: { emoji: '💂', hanzi: '守门的士兵', pinyin: 'shǒu mén de shìbīng', meaning: 'lính gác cổng thành' },
        say: { hanzi: '站住！你穿得这么古怪，从哪儿来的？', pinyin: 'Zhànzhù! Nǐ chuān de zhème gǔguài, cóng nǎr lái de?', meaning: 'Đứng lại! Ăn mặc kỳ quái thế kia, ngươi từ đâu tới?' },
        options: [
          { hanzi: '我来自未来，专门来看灯会！', pinyin: 'Wǒ láizì wèilái, zhuānmén lái kàn dēnghuì!', meaning: 'Tôi từ tương lai tới, đến để xem hội đèn ạ!', reply: { hanzi: '未来？没听过这个国家，进去吧！', pinyin: 'Wèilái? Méi tīngguo zhège guójiā, jìnqu ba!', meaning: 'Tương lai? Chưa nghe tên nước này bao giờ, thôi vào đi!' } },
          { hanzi: '网上买的，三天就到了。', pinyin: 'Wǎngshang mǎi de, sān tiān jiù dào le.', meaning: 'Mua trên mạng, ba ngày là tới.', reply: { hanzi: '网？难道你是打鱼的？', pinyin: 'Wǎng? Nándào nǐ shì dǎ yú de?', meaning: '“Lưới” ư? Chẳng lẽ ngươi làm nghề đánh cá?' } },
          { hanzi: '怪我没看清，撞到您了。', pinyin: 'Guài wǒ méi kànqīng, zhuàngdào nín le.', meaning: 'Tại tôi không nhìn rõ, đâm phải ngài rồi.', reply: { hanzi: '我说你古怪，没怪你撞我！', pinyin: 'Wǒ shuō nǐ gǔguài, méi guài nǐ zhuàng wǒ!', meaning: 'Ta nói ngươi kỳ quái, có trách ngươi đâm phải ta đâu!' } }
        ]
      },
      {
        who: { emoji: '🐫', hanzi: '西域商人的骆驼', pinyin: 'Xīyù shāngrén de luòtuo', meaning: 'lạc đà của lái buôn Tây Vực' },
        say: { hanzi: '上等的香料！你拿什么跟我们交换？', pinyin: 'Shàngděng de xiāngliào! Nǐ ná shénme gēn wǒmen jiāohuàn?', meaning: 'Hương liệu thượng hạng đây! Bạn đổi bằng thứ gì nào?' },
        options: [
          { hanzi: '用这包饼干换，又香又脆！', pinyin: 'Yòng zhè bāo bǐnggān huàn, yòu xiāng yòu cuì!', meaning: 'Đổi bằng gói bánh quy này, vừa thơm vừa giòn!', reply: { hanzi: '走了半年沙漠，头一回吃这个！', pinyin: 'Zǒule bàn nián shāmò, tóu yì huí chī zhège!', meaning: 'Đi nửa năm sa mạc, lần đầu tôi được ăn thứ này!' } },
          { hanzi: '我扫码支付，行吗？', pinyin: 'Wǒ sǎo mǎ zhīfù, xíng ma?', meaning: 'Mình quét mã trả tiền được không?', reply: { hanzi: '扫马？我是骆驼，不是马！', pinyin: 'Sǎo mǎ? Wǒ shì luòtuo, bú shì mǎ!', meaning: '“Quét ngựa”? Tôi là lạc đà, có phải ngựa đâu!' } },
          { hanzi: '这件毛衣小了，换大号的。', pinyin: 'Zhè jiàn máoyī xiǎo le, huàn dà hào de.', meaning: 'Áo len này chật rồi, đổi cho mình cỡ to.', reply: { hanzi: '我卖香料，不卖毛衣！', pinyin: 'Wǒ mài xiāngliào, bú mài máoyī!', meaning: 'Tôi bán hương liệu, có bán áo len đâu!' } }
        ]
      },
      {
        who: { emoji: '🍶', hanzi: '喝醉的诗人', pinyin: 'hēzuì de shīrén', meaning: 'nhà thơ say' },
        say: { hanzi: '这首诗就差最后一个字，急死我了！', pinyin: 'Zhè shǒu shī jiù chà zuìhòu yí gè zì, jísǐ wǒ le!', meaning: 'Bài thơ này chỉ thiếu đúng chữ cuối, sốt ruột chết mất!' },
        options: [
          { hanzi: '您别急，抬头看看天上的月亮！', pinyin: 'Nín bié jí, táitóu kànkan tiānshang de yuèliang!', meaning: 'Ngài đừng vội, ngẩng đầu ngắm trăng xem!', reply: { hanzi: '月！对，就用“月”字！', pinyin: 'Yuè! Duì, jiù yòng “yuè” zì!', meaning: 'Nguyệt! Phải rồi, dùng chữ “nguyệt”!' } },
          { hanzi: '差一分就及格了，真可惜。', pinyin: 'Chà yì fēn jiù jígé le, zhēn kěxī.', meaning: 'Thiếu một điểm là đỗ rồi, tiếc quá.', reply: { hanzi: '我在写诗，没在考试！', pinyin: 'Wǒ zài xiě shī, méi zài kǎoshì!', meaning: 'Ta đang làm thơ, có thi cử gì đâu!' } },
          { hanzi: '衣服湿了，快去换一件吧。', pinyin: 'Yīfu shī le, kuài qù huàn yí jiàn ba.', meaning: 'Áo ướt rồi, ngài mau đi thay đi.', reply: { hanzi: '是写诗的“诗”，不是湿衣服！', pinyin: 'Shì xiě shī de “shī”, bú shì shī yīfu!', meaning: 'Là “thơ” trong làm thơ, có phải áo ướt đâu!' } }
        ]
      },
      {
        who: { emoji: '💃', hanzi: '跳舞的姑娘', pinyin: 'tiàowǔ de gūniang', meaning: 'cô vũ nữ' },
        say: { hanzi: '我这样的身材，在你们那儿算美吗？', pinyin: 'Wǒ zhèyàng de shēncái, zài nǐmen nàr suàn měi ma?', meaning: 'Vóc dáng thế này, ở chỗ bạn có coi là đẹp không?' },
        options: [
          { hanzi: '当然，您自信的样子最迷人！', pinyin: 'Dāngrán, nín zìxìn de yàngzi zuì mírén!', meaning: 'Đương nhiên, dáng vẻ tự tin của cô mới cuốn hút nhất!', reply: { hanzi: '嘴真甜！请你吃一块点心！', pinyin: 'Zuǐ zhēn tián! Qǐng nǐ chī yí kuài diǎnxin!', meaning: 'Khéo miệng quá! Mời bạn ăn miếng bánh!' } },
          { hanzi: '木材要晒干才能用。', pinyin: 'Mùcái yào shàigān cái néng yòng.', meaning: 'Gỗ phải phơi khô mới dùng được.', reply: { hanzi: '是身材，不是木材！', pinyin: 'Shì shēncái, bú shì mùcái!', meaning: 'Là vóc dáng, có phải gỗ đâu!' } },
          { hanzi: '算好了，一共六百六十六。', pinyin: 'Suànhǎo le, yígòng liùbǎi liùshíliù.', meaning: 'Tính xong rồi, tổng cộng sáu trăm sáu mươi sáu.', reply: { hanzi: '我问美不美，没让你算账！', pinyin: 'Wǒ wèn měi bu měi, méi ràng nǐ suànzhàng!', meaning: 'Tôi hỏi đẹp không, có bảo bạn tính sổ đâu!' } }
        ]
      },
      {
        who: { emoji: '👴', hanzi: '卖灯笼的老人', pinyin: 'mài dēnglong de lǎorén', meaning: 'ông cụ bán đèn lồng' },
        say: { hanzi: '天一亮，回家的门就关了，你舍得走吗？', pinyin: 'Tiān yí liàng, huí jiā de mén jiù guān le, nǐ shěde zǒu ma?', meaning: 'Trời vừa sáng là cánh cổng về nhà sẽ đóng, cháu có nỡ đi không?' },
        options: [
          { hanzi: '舍不得，可是家里有人在等我。', pinyin: 'Shěbude, kěshì jiāli yǒu rén zài děng wǒ.', meaning: 'Không nỡ, nhưng ở nhà có người đang đợi cháu.', reply: { hanzi: '说得好！这盏莲花灯给你照路！', pinyin: 'Shuō de hǎo! Zhè zhǎn liánhuādēng gěi nǐ zhào lù!', meaning: 'Nói hay lắm! Cầm đèn hoa sen này soi đường nhé!' } },
          { hanzi: '宿舍十一点就锁门。', pinyin: 'Sùshè shíyī diǎn jiù suǒ mén.', meaning: 'Ký túc xá mười một giờ là khoá cửa ạ.', reply: { hanzi: '是“舍得”，不是“宿舍”！', pinyin: 'Shì “shěde”, bú shì “sùshè”!', meaning: 'Là “nỡ”, có phải “ký túc xá” đâu!' } },
          { hanzi: '两斤太重，来一斤就够了。', pinyin: 'Liǎng jīn tài zhòng, lái yì jīn jiù gòu le.', meaning: 'Hai cân nặng quá, lấy một cân là đủ ạ.', reply: { hanzi: '我说天亮，没说两斤！', pinyin: 'Wǒ shuō tiānliàng, méi shuō liǎng jīn!', meaning: 'Ông nói trời sáng, có nói hai cân đâu!' } }
        ]
      }
    ],
    souvenir: { emoji: '🌸', hanzi: '莲花灯', pinyin: 'liánhuādēng', meaning: 'đèn hoa sen' }
  },
  {
    key: 'flowerfruit',
    level: 'HSK6',
    emoji: '🐒',
    hanzi: '花果山',
    pinyin: 'Huāguǒ Shān',
    meaning: 'Núi Hoa Quả',
    sky: 'day',
    decor: ['🍑', '🐒', '🌸', '💦', '🍑'],
    intro: 'Đường vào động phải chui qua thác nước. Nghe đồn Tề Thiên Đại Thánh đang tuyển trợ lý!',
    scenes: [
      {
        who: { emoji: '🐒', hanzi: '小猴兵', pinyin: 'xiǎo hóu bīng', meaning: 'lính khỉ' },
        say: { hanzi: '口令！答不上来，谁也别想过瀑布！', pinyin: 'Kǒulìng! Dá bu shànglái, shéi yě bié xiǎng guò pùbù!', meaning: 'Mật khẩu! Không đáp được thì đừng ai hòng qua thác!' },
        options: [
          { hanzi: '忘了，拿桃子代替行不行？', pinyin: 'Wàng le, ná táozi dàitì xíng bu xíng?', meaning: 'Quên mất rồi, lấy quả đào thay được không?', reply: { hanzi: '答对了，口令就是桃子！请进！', pinyin: 'Dáduì le, kǒulìng jiù shì táozi! Qǐng jìn!', meaning: 'Đúng rồi, mật khẩu chính là quả đào! Mời vào!' } },
          { hanzi: '口渴了，有矿泉水吗？', pinyin: 'Kǒu kě le, yǒu kuàngquánshuǐ ma?', meaning: 'Khát nước quá, có nước khoáng không?', reply: { hanzi: '守着瀑布，你还跟我要水？', pinyin: 'Shǒuzhe pùbù, nǐ hái gēn wǒ yào shuǐ?', meaning: 'Đứng ngay cạnh thác mà còn xin nước tôi?' } },
          { hanzi: '零钱没有了，刷卡吧。', pinyin: 'Língqián méiyǒu le, shuā kǎ ba.', meaning: 'Hết tiền lẻ rồi, quẹt thẻ đi.', reply: { hanzi: '我要口令，不要零钱！', pinyin: 'Wǒ yào kǒulìng, bú yào língqián!', meaning: 'Tôi cần mật khẩu, có cần tiền lẻ đâu!' } }
        ]
      },
      {
        who: { emoji: '🐵', hanzi: '孙悟空', pinyin: 'Sūn Wùkōng', meaning: 'Tôn Ngộ Không' },
        say: { hanzi: '我变成了一棵树，你猜哪棵是我？', pinyin: 'Wǒ biànchéngle yì kē shù, nǐ cāi nǎ kē shì wǒ?', meaning: 'Ta đã biến thành một cái cây, đoán xem cây nào là ta?' },
        options: [
          { hanzi: '有尾巴的那棵，毛都露出来了！', pinyin: 'Yǒu wěiba de nà kē, máo dōu lù chūlai le!', meaning: 'Cây có cái đuôi kia kìa, lộ cả lông ra rồi!', reply: { hanzi: '糟糕，又忘了把尾巴变走！', pinyin: 'Zāogāo, yòu wàngle bǎ wěiba biànzǒu!', meaning: 'Hỏng rồi, lại quên biến cái đuôi đi!' } },
          { hanzi: '变质的食品千万不能吃！', pinyin: 'Biànzhì de shípǐn qiānwàn bù néng chī!', meaning: 'Thực phẩm biến chất tuyệt đối không được ăn!', reply: { hanzi: '我是变树，不是变质！', pinyin: 'Wǒ shì biàn shù, bú shì biànzhì!', meaning: 'Ta biến thành cây, có phải biến chất đâu!' } },
          { hanzi: '一共三十棵，我数过了。', pinyin: 'Yígòng sānshí kē, wǒ shǔguo le.', meaning: 'Tổng cộng ba mươi cây, tôi đếm rồi.', reply: { hanzi: '别数了，快猜哪棵是我！', pinyin: 'Bié shǔ le, kuài cāi nǎ kē shì wǒ!', meaning: 'Đừng đếm nữa, đoán mau cây nào là ta!' } }
        ]
      },
      {
        who: { emoji: '🐷', hanzi: '猪八戒', pinyin: 'Zhū Bājiè', meaning: 'Trư Bát Giới' },
        say: { hanzi: '替我保密，别告诉师父我偷吃桃子！', pinyin: 'Tì wǒ bǎomì, bié gàosu shīfu wǒ tōuchī táozi!', meaning: 'Giữ kín giúp ta, đừng mách sư phụ là ta ăn vụng đào!' },
        options: [
          { hanzi: '行，不过你得把桃核收拾干净。', pinyin: 'Xíng, búguò nǐ děi bǎ táohé shōushi gānjìng.', meaning: 'Được, nhưng anh phải dọn sạch hạt đào đấy.', reply: { hanzi: '够朋友！这半个分给你！', pinyin: 'Gòu péngyou! Zhè bàn gè fēn gěi nǐ!', meaning: 'Đúng là bạn tốt! Chia cho nửa quả này!' } },
          { hanzi: '蜂蜜在厨房，自己去拿。', pinyin: 'Fēngmì zài chúfáng, zìjǐ qù ná.', meaning: 'Mật ong ở trong bếp, tự đi mà lấy.', reply: { hanzi: '我说保密……等等，厨房在哪儿？', pinyin: 'Wǒ shuō bǎomì… děngdeng, chúfáng zài nǎr?', meaning: 'Ta nói giữ bí mật… khoan, bếp ở đâu cơ?' } },
          { hanzi: '师傅，前面路口停一下车！', pinyin: 'Shīfu, qiánmiàn lùkǒu tíng yíxià chē!', meaning: 'Bác tài ơi, cho cháu xuống ở ngã tư phía trước!', reply: { hanzi: '是我师父，不是出租车司机！', pinyin: 'Shì wǒ shīfu, bú shì chūzūchē sījī!', meaning: 'Là sư phụ của ta, có phải tài xế taxi đâu!' } }
        ]
      },
      {
        who: { emoji: '🐢', hanzi: '老乌龟', pinyin: 'lǎo wūguī', meaning: 'cụ rùa' },
        say: { hanzi: '大圣的金箍棒搁在这儿，你抬得动吗？', pinyin: 'Dàshèng de jīngūbàng gē zài zhèr, nǐ tái de dòng ma?', meaning: 'Gậy như ý của Đại Thánh để ở đây, cháu nhấc nổi không?' },
        options: [
          { hanzi: '抬不动，还是请它自己变小吧！', pinyin: 'Tái bu dòng, háishi qǐng tā zìjǐ biànxiǎo ba!', meaning: 'Không nổi ạ, thôi mời nó tự thu nhỏ lại đi!', reply: { hanzi: '哟，它还真听你的话！', pinyin: 'Yō, tā hái zhēn tīng nǐ de huà!', meaning: 'Ồ, nó nghe lời cháu thật kìa!' } },
          { hanzi: '棒极了，我给您鼓掌！', pinyin: 'Bàng jí le, wǒ gěi nín gǔzhǎng!', meaning: 'Tuyệt vời quá, cháu vỗ tay cho cụ!', reply: { hanzi: '别鼓掌，用手抬！', pinyin: 'Bié gǔzhǎng, yòng shǒu tái!', meaning: 'Đừng vỗ tay, dùng tay mà nhấc!' } },
          { hanzi: '台词太长，我背不下来。', pinyin: 'Táicí tài cháng, wǒ bèi bu xiàlái.', meaning: 'Lời thoại dài quá, cháu không thuộc nổi.', reply: { hanzi: '我让你抬，没让你背台词！', pinyin: 'Wǒ ràng nǐ tái, méi ràng nǐ bèi táicí!', meaning: 'Cụ bảo cháu nhấc, có bảo học thuộc lời thoại đâu!' } }
        ]
      },
      {
        who: { emoji: '🐵', hanzi: '孙悟空', pinyin: 'Sūn Wùkōng', meaning: 'Tôn Ngộ Không' },
        say: { hanzi: '当我的助理，得会变。你有什么本领？', pinyin: 'Dāng wǒ de zhùlǐ, děi huì biàn. Nǐ yǒu shénme běnlǐng?', meaning: 'Làm trợ lý của ta thì phải biết biến hoá. Ngươi có tài gì?' },
        options: [
          { hanzi: '我一饿，就会变成馋猫！', pinyin: 'Wǒ yí è, jiù huì biànchéng chánmāo!', meaning: 'Hễ đói là tôi biến thành mèo tham ăn!', reply: { hanzi: '有意思！这根猴毛送你防身！', pinyin: 'Yǒu yìsi! Zhè gēn hóumáo sòng nǐ fángshēn!', meaning: 'Thú vị đấy! Tặng ngươi sợi lông khỉ này phòng thân!' } },
          { hanzi: '去过两遍，风景不错。', pinyin: 'Qùguo liǎng biàn, fēngjǐng búcuò.', meaning: 'Tôi đi hai lần rồi, phong cảnh không tệ.', reply: { hanzi: '是变化，不是一遍两遍！', pinyin: 'Shì biànhuà, bú shì yí biàn liǎng biàn!', meaning: 'Là biến hoá, có phải một lần hai lần đâu!' } },
          { hanzi: '本子忘在教室里了。', pinyin: 'Běnzi wàng zài jiàoshì li le.', meaning: 'Tôi để quên vở ở lớp rồi.', reply: { hanzi: '我问本领，没问本子！', pinyin: 'Wǒ wèn běnlǐng, méi wèn běnzi!', meaning: 'Ta hỏi bản lĩnh, có hỏi quyển vở đâu!' } }
        ]
      }
    ],
    souvenir: { emoji: '✨', hanzi: '猴毛', pinyin: 'hóumáo', meaning: 'sợi lông khỉ thần' }
  },
  {
    key: 'dreampost',
    level: 'HSK6',
    emoji: '💌',
    hanzi: '梦境邮局',
    pinyin: 'mèngjìng yóujú',
    meaning: 'Bưu điện giấc mơ',
    sky: 'night',
    decor: ['💌', '🌙', '⭐', '📮', '💤'],
    intro: 'Vừa nhắm mắt, gấu đã đứng trước bưu điện chuyên gửi thư vào giấc mơ người khác.',
    scenes: [
      {
        who: { emoji: '🦉', hanzi: '夜班邮递员', pinyin: 'yèbān yóudìyuán', meaning: 'cú đưa thư ca đêm' },
        say: { hanzi: '今晚人手不够，你能替我送几封信吗？', pinyin: 'Jīnwǎn rénshǒu bú gòu, nǐ néng tì wǒ sòng jǐ fēng xìn ma?', meaning: 'Đêm nay thiếu người, bạn đưa hộ tôi mấy lá thư được không?' },
        options: [
          { hanzi: '没问题，请把地址告诉我！', pinyin: 'Méi wèntí, qǐng bǎ dìzhǐ gàosu wǒ!', meaning: 'Được thôi, cho mình xin địa chỉ!', reply: { hanzi: '闭上眼睛，梦会给你带路！', pinyin: 'Bìshang yǎnjing, mèng huì gěi nǐ dàilù!', meaning: 'Nhắm mắt lại, giấc mơ sẽ dẫn đường cho bạn!' } },
          { hanzi: '我有两只手，完全够用。', pinyin: 'Wǒ yǒu liǎng zhī shǒu, wánquán gòu yòng.', meaning: 'Mình có hai tay, đủ dùng mà.', reply: { hanzi: '“人手”是帮忙的人，不是手！', pinyin: '“Rénshǒu” shì bāngmáng de rén, bú shì shǒu!', meaning: '“Nhân thủ” là người giúp việc, có phải bàn tay đâu!' } },
          { hanzi: '信不信由你，我会飞。', pinyin: 'Xìn bu xìn yóu nǐ, wǒ huì fēi.', meaning: 'Tin hay không tuỳ bạn, mình biết bay đấy.', reply: { hanzi: '我说的是信件……你真会飞？', pinyin: 'Wǒ shuō de shì xìnjiàn… nǐ zhēn huì fēi?', meaning: 'Tôi nói thư từ cơ… mà bạn biết bay thật à?' } }
        ]
      },
      {
        who: { emoji: '🐑', hanzi: '第一百零一只羊', pinyin: 'dì yībǎi líng yī zhī yáng', meaning: 'con cừu thứ một trăm lẻ một' },
        say: { hanzi: '主人数到一百就睡着，从来没数到过我！', pinyin: 'Zhǔrén shǔdào yìbǎi jiù shuìzháo, cónglái méi shǔdàoguo wǒ!', meaning: 'Chủ đếm tới một trăm là ngủ mất, chưa bao giờ đếm tới mình!' },
        options: [
          { hanzi: '今晚我来数，就从你开始！', pinyin: 'Jīnwǎn wǒ lái shǔ, jiù cóng nǐ kāishǐ!', meaning: 'Đêm nay để mình đếm, bắt đầu từ bạn luôn!', reply: { hanzi: '呜呜，我终于当上第一名了！', pinyin: 'Wūwū, wǒ zhōngyú dāngshang dì yī míng le!', meaning: 'Hu hu, cuối cùng mình cũng được đứng số một!' } },
          { hanzi: '暑假还早着呢，别着急！', pinyin: 'Shǔjià hái zǎozhe ne, bié zháojí!', meaning: 'Còn lâu mới tới nghỉ hè, đừng sốt ruột!', reply: { hanzi: '我说数羊，没说暑假！', pinyin: 'Wǒ shuō shǔ yáng, méi shuō shǔjià!', meaning: 'Mình nói đếm cừu, có nói nghỉ hè đâu!' } },
          { hanzi: '考一百分还不满意吗？', pinyin: 'Kǎo yìbǎi fēn hái bù mǎnyì ma?', meaning: 'Thi được một trăm điểm mà còn chưa vừa lòng à?', reply: { hanzi: '我没考试，我在排队！', pinyin: 'Wǒ méi kǎoshì, wǒ zài páiduì!', meaning: 'Mình có thi đâu, mình đang xếp hàng!' } }
        ]
      },
      {
        who: { emoji: '👹', hanzi: '噩梦小怪兽', pinyin: 'èmèng xiǎo guàishòu', meaning: 'quái vật ác mộng nhí' },
        say: { hanzi: '我一出现大家就尖叫，其实我只想交朋友。', pinyin: 'Wǒ yì chūxiàn dàjiā jiù jiānjiào, qíshí wǒ zhǐ xiǎng jiāo péngyou.', meaning: 'Mình vừa hiện ra là ai cũng hét, thật ra mình chỉ muốn kết bạn.' },
        options: [
          { hanzi: '下次先敲门，再微笑着打招呼。', pinyin: 'Xià cì xiān qiāo mén, zài wēixiàozhe dǎ zhāohu.', meaning: 'Lần sau hãy gõ cửa trước, rồi mỉm cười chào nhé.', reply: { hanzi: '原来如此！咚咚咚，你好呀！', pinyin: 'Yuánlái rúcǐ! Dōng dōng dōng, nǐ hǎo ya!', meaning: 'Thì ra là thế! Cốc cốc cốc, chào bạn nha!' } },
          { hanzi: '作业明天交，今晚还来得及。', pinyin: 'Zuòyè míngtiān jiāo, jīnwǎn hái láidejí.', meaning: 'Bài tập mai mới nộp, tối nay còn kịp.', reply: { hanzi: '我要交朋友，不是交作业！', pinyin: 'Wǒ yào jiāo péngyou, bú shì jiāo zuòyè!', meaning: 'Mình muốn kết bạn, có nộp bài tập đâu!' } },
          { hanzi: '铅笔不够尖，再削一下。', pinyin: 'Qiānbǐ bú gòu jiān, zài xiāo yíxià.', meaning: 'Bút chì chưa đủ nhọn, gọt thêm chút nữa.', reply: { hanzi: '是“尖叫”，不是铅笔尖！', pinyin: 'Shì “jiānjiào”, bú shì qiānbǐ jiān!', meaning: 'Là “hét lên”, có phải ngòi bút chì đâu!' } }
        ]
      },
      {
        who: { emoji: '🌙', hanzi: '月亮奶奶', pinyin: 'yuèliang nǎinai', meaning: 'bà Trăng' },
        say: { hanzi: '这封信只写着“给小时候的我”，往哪儿送呢？', pinyin: 'Zhè fēng xìn zhǐ xiězhe “gěi xiǎoshíhou de wǒ”, wǎng nǎr sòng ne?', meaning: 'Lá thư này chỉ ghi “gửi tôi hồi bé”, biết đưa đi đâu đây?' },
        options: [
          { hanzi: '送到她童年的梦里去吧！', pinyin: 'Sòngdào tā tóngnián de mèng li qù ba!', meaning: 'Đưa vào giấc mơ tuổi thơ của cô ấy đi ạ!', reply: { hanzi: '好，我是看着她长大的，认得路！', pinyin: 'Hǎo, wǒ shì kànzhe tā zhǎngdà de, rènde lù!', meaning: 'Được, bà trông cô ấy lớn lên từ bé, bà biết đường!' } },
          { hanzi: '一个小时三十块，不讲价。', pinyin: 'Yí gè xiǎoshí sānshí kuài, bù jiǎngjià.', meaning: 'Ba mươi tệ một giờ, không mặc cả.', reply: { hanzi: '是小时候，不是一小时！', pinyin: 'Shì xiǎoshíhou, bú shì yì xiǎoshí!', meaning: 'Là hồi bé, có phải một giờ đâu!' } },
          { hanzi: '往后退两步，再向左转。', pinyin: 'Wǎng hòu tuì liǎng bù, zài xiàng zuǒ zhuǎn.', meaning: 'Lùi hai bước rồi rẽ trái ạ.', reply: { hanzi: '再退我就掉下天了！', pinyin: 'Zài tuì wǒ jiù diàoxia tiān le!', meaning: 'Lùi nữa là bà rơi khỏi trời mất!' } }
        ]
      },
      {
        who: { emoji: '🦉', hanzi: '夜班邮递员', pinyin: 'yèbān yóudìyuán', meaning: 'cú đưa thư ca đêm' },
        say: { hanzi: '天快亮了，你自己有没有想寄的梦？', pinyin: 'Tiān kuài liàng le, nǐ zìjǐ yǒu méiyǒu xiǎng jì de mèng?', meaning: 'Trời sắp sáng rồi, bạn có giấc mơ nào muốn gửi không?' },
        options: [
          { hanzi: '有，我想让妈妈梦见我在笑。', pinyin: 'Yǒu, wǒ xiǎng ràng māma mèngjiàn wǒ zài xiào.', meaning: 'Có, mình muốn mẹ mơ thấy mình đang cười.', reply: { hanzi: '今晚就到！这枚星星邮票送给你！', pinyin: 'Jīnwǎn jiù dào! Zhè méi xīngxing yóupiào sòng gěi nǐ!', meaning: 'Đêm nay là tới! Tặng bạn con tem ngôi sao này!' } },
          { hanzi: '有，请寄两箱苹果。', pinyin: 'Yǒu, qǐng jì liǎng xiāng píngguǒ.', meaning: 'Có, cho mình gửi hai thùng táo.', reply: { hanzi: '这儿只寄梦，苹果自己吃吧！', pinyin: 'Zhèr zhǐ jì mèng, píngguǒ zìjǐ chī ba!', meaning: 'Ở đây chỉ gửi giấc mơ, táo thì bạn tự ăn đi!' } },
          { hanzi: '没有，门已经关好了。', pinyin: 'Méiyǒu, mén yǐjīng guānhǎo le.', meaning: 'Không, cửa mình đóng kỹ rồi.', reply: { hanzi: '我说“梦”，没说“门”！', pinyin: 'Wǒ shuō “mèng”, méi shuō “mén”!', meaning: 'Tôi nói “giấc mơ”, có nói “cánh cửa” đâu!' } }
        ]
      }
    ],
    souvenir: { emoji: '⭐', hanzi: '星星邮票', pinyin: 'xīngxing yóupiào', meaning: 'con tem ngôi sao' }
  }
]

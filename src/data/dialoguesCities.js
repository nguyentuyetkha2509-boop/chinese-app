// Hoi thoai cua cac chuyen du lich trong journeyTrips.js, noi vao nhom doi song o dialogues.js.
// Vai B luon la nguoi hoc di du lich; ten rieng va mon an ngoai HSK co y giu lai.
export const CITY_DIALOGUES = [
  {
    key: 'dl-truong-thanh',
    icon: '🏔️',
    title: 'Leo Trường Thành',
    level: 'HSK2',
    roles: { A: 'Bác leo núi', B: 'Bạn' },
    lines: [
      { speaker: 'A', hanzi: '你累了吗？', pinyin: 'Nǐ lèi le ma?', meaning: 'Cháu mệt rồi à?' },
      { speaker: 'B', hanzi: '太累了！您不累吗？', pinyin: 'Tài lèi le! Nín bú lèi ma?', meaning: 'Cháu mệt quá! Bác không mệt ạ?' },
      { speaker: 'A', hanzi: '不累，我常常来。', pinyin: 'Bú lèi, wǒ chángcháng lái.', meaning: 'Không mệt, bác hay đến đây lắm.' },
      { speaker: 'B', hanzi: '到最高的地方还远吗？', pinyin: 'Dào zuì gāo de dìfang hái yuǎn ma?', meaning: 'Đến chỗ cao nhất còn xa không ạ?' },
      { speaker: 'A', hanzi: '不远，走二十分钟就到。', pinyin: 'Bù yuǎn, zǒu èrshí fēnzhōng jiù dào.', meaning: 'Không xa, đi hai mươi phút là tới.' },
      { speaker: 'B', hanzi: '好，我喝点儿水，我们一起走！', pinyin: 'Hǎo, wǒ hē diǎnr shuǐ, wǒmen yìqǐ zǒu!', meaning: 'Vâng, cháu uống ít nước rồi mình cùng đi!' }
    ]
  },
  {
    key: 'dl-co-cung',
    icon: '🏯',
    title: 'Vào Cố Cung',
    level: 'HSK2',
    roles: { A: 'Nhân viên', B: 'Bạn' },
    lines: [
      { speaker: 'A', hanzi: '您好！您有票吗？', pinyin: 'Nín hǎo! Nín yǒu piào ma?', meaning: 'Xin chào! Bạn có vé chưa?' },
      { speaker: 'B', hanzi: '有，我在网上买了票。这是我的护照。', pinyin: 'Yǒu, wǒ zài wǎngshàng mǎi le piào. Zhè shì wǒ de hùzhào.', meaning: 'Có, tôi mua vé trên mạng rồi. Đây là hộ chiếu của tôi.' },
      { speaker: 'A', hanzi: '好，请进！', pinyin: 'Hǎo, qǐng jìn!', meaning: 'Vâng, mời vào!' },
      { speaker: 'B', hanzi: '请问，几点关门？', pinyin: 'Qǐngwèn, jǐ diǎn guān mén?', meaning: 'Xin hỏi, mấy giờ đóng cửa?' },
      { speaker: 'A', hanzi: '下午五点。里面很大，慢慢看。', pinyin: 'Xiàwǔ wǔ diǎn. Lǐmiàn hěn dà, mànmàn kàn.', meaning: 'Năm giờ chiều. Bên trong rất rộng, cứ từ từ xem.' },
      { speaker: 'B', hanzi: '好的，谢谢！', pinyin: 'Hǎo de, xièxie!', meaning: 'Vâng, cảm ơn!' }
    ]
  },
  {
    key: 'dl-ho-dong',
    icon: '🚲',
    title: 'Trò chuyện trong ngõ Hồ Đồng',
    level: 'HSK2',
    roles: { A: 'Bà cụ', B: 'Bạn' },
    lines: [
      { speaker: 'B', hanzi: '奶奶好！这是您的猫吗？', pinyin: 'Nǎinai hǎo! Zhè shì nín de māo ma?', meaning: 'Cháu chào bà! Đây là mèo của bà ạ?' },
      { speaker: 'A', hanzi: '是，它今年五岁了。', pinyin: 'Shì, tā jīnnián wǔ suì le.', meaning: 'Ừ, năm nay nó năm tuổi rồi.' },
      { speaker: 'B', hanzi: '真好看！您在这里住了多少年了？', pinyin: 'Zhēn hǎokàn! Nín zài zhèli zhù le duōshao nián le?', meaning: 'Đẹp quá! Bà sống ở đây bao nhiêu năm rồi ạ?' },
      { speaker: 'A', hanzi: '六十年了！我儿子和女儿都在这里长大。', pinyin: 'Liùshí nián le! Wǒ érzi hé nǚ\'ér dōu zài zhèli zhǎngdà.', meaning: 'Sáu mươi năm rồi! Con trai, con gái bà đều lớn lên ở đây.' },
      { speaker: 'B', hanzi: '我能给您和猫照相吗？', pinyin: 'Wǒ néng gěi nín hé māo zhàoxiàng ma?', meaning: 'Cháu chụp ảnh bà với con mèo được không ạ?' },
      { speaker: 'A', hanzi: '好啊！照得好看一点儿！', pinyin: 'Hǎo a! Zhào de hǎokàn yìdiǎnr!', meaning: 'Được chứ! Chụp cho đẹp vào nhé!' }
    ]
  },
  {
    key: 'dl-vit-quay',
    icon: '🦆',
    title: 'Gọi vịt quay',
    level: 'HSK2',
    roles: { A: 'Phục vụ', B: 'Bạn' },
    lines: [
      { speaker: 'A', hanzi: '欢迎！您几位？', pinyin: 'Huānyíng! Nín jǐ wèi?', meaning: 'Chào mừng! Mình đi mấy người ạ?' },
      { speaker: 'B', hanzi: '一个人。我想吃烤鸭。', pinyin: 'Yí gè rén. Wǒ xiǎng chī kǎoyā.', meaning: 'Một người. Tôi muốn ăn vịt quay.' },
      { speaker: 'A', hanzi: '一个人可以点半只。', pinyin: 'Yí gè rén kěyǐ diǎn bàn zhī.', meaning: 'Một người thì gọi nửa con là được ạ.' },
      { speaker: 'B', hanzi: '好，我要半只。这个怎么吃？', pinyin: 'Hǎo, wǒ yào bàn zhī. Zhège zěnme chī?', meaning: 'Vâng, cho tôi nửa con. Món này ăn thế nào?' },
      { speaker: 'A', hanzi: '您看我做，很容易！', pinyin: 'Nín kàn wǒ zuò, hěn róngyì!', meaning: 'Bạn nhìn tôi làm nhé, dễ lắm!' },
      { speaker: 'B', hanzi: '真好吃！谢谢你教我！', pinyin: 'Zhēn hǎochī! Xièxie nǐ jiāo wǒ!', meaning: 'Ngon thật! Cảm ơn bạn đã dạy tôi!' }
    ]
  },
  {
    key: 'dl-gau-truc',
    icon: '🐼',
    title: 'Hỏi chuyện gấu trúc',
    level: 'HSK2',
    roles: { A: 'Người chăm gấu', B: 'Bạn' },
    lines: [
      { speaker: 'B', hanzi: '你好！这只大熊猫几岁了？', pinyin: 'Nǐ hǎo! Zhè zhī dàxióngmāo jǐ suì le?', meaning: 'Chào bạn! Con gấu trúc này mấy tuổi rồi?' },
      { speaker: 'A', hanzi: '它两岁了，还是个孩子。', pinyin: 'Tā liǎng suì le, hái shì gè háizi.', meaning: 'Nó hai tuổi rồi, vẫn còn bé lắm.' },
      { speaker: 'B', hanzi: '它每天吃很多吗？', pinyin: 'Tā měi tiān chī hěn duō ma?', meaning: 'Ngày nào nó cũng ăn nhiều à?' },
      { speaker: 'A', hanzi: '吃很多！吃了就睡觉。', pinyin: 'Chī hěn duō! Chī le jiù shuìjiào.', meaning: 'Ăn nhiều lắm! Ăn xong là ngủ.' },
      { speaker: 'B', hanzi: '我也想这样！', pinyin: 'Wǒ yě xiǎng zhèyàng!', meaning: 'Mình cũng muốn được như thế!' },
      { speaker: 'A', hanzi: '你看，它在看你呢！', pinyin: 'Nǐ kàn, tā zài kàn nǐ ne!', meaning: 'Nhìn kìa, nó đang nhìn bạn đấy!' }
    ]
  },
  {
    key: 'dl-lau-cay',
    icon: '🌶️',
    title: 'Ăn lẩu Thành Đô',
    level: 'HSK2',
    roles: { A: 'Chủ quán', B: 'Bạn' },
    lines: [
      { speaker: 'A', hanzi: '你能吃辣的吗？', pinyin: 'Nǐ néng chī là de ma?', meaning: 'Bạn ăn cay được không?' },
      { speaker: 'B', hanzi: '能吃一点儿，不要太辣。', pinyin: 'Néng chī yìdiǎnr, búyào tài là.', meaning: 'Ăn được một chút, đừng cay quá.' },
      { speaker: 'A', hanzi: '没问题！你想吃什么菜？', pinyin: 'Méi wèntí! Nǐ xiǎng chī shénme cài?', meaning: 'Không vấn đề! Bạn muốn ăn món gì?' },
      { speaker: 'B', hanzi: '我要牛肉和白菜。', pinyin: 'Wǒ yào niúròu hé báicài.', meaning: 'Cho mình thịt bò và cải thảo.' },
      { speaker: 'A', hanzi: '来了！好吃吗？', pinyin: 'Lái le! Hǎochī ma?', meaning: 'Có ngay! Ngon không?' },
      { speaker: 'B', hanzi: '好吃，可是太辣了！请给我水！', pinyin: 'Hǎochī, kěshì tài là le! Qǐng gěi wǒ shuǐ!', meaning: 'Ngon, nhưng cay quá! Cho mình xin nước!' }
    ]
  },
  {
    key: 'dl-quan-tra',
    icon: '🍵',
    title: 'Ngồi quán trà',
    level: 'HSK2',
    roles: { A: 'Bác uống trà', B: 'Bạn' },
    lines: [
      { speaker: 'B', hanzi: '您好，这儿有人吗？', pinyin: 'Nín hǎo, zhèr yǒu rén ma?', meaning: 'Chào bác, chỗ này có ai ngồi chưa ạ?' },
      { speaker: 'A', hanzi: '没有，请坐！', pinyin: 'Méiyǒu, qǐng zuò!', meaning: 'Chưa, mời cháu ngồi!' },
      { speaker: 'B', hanzi: '谢谢！您每天都来吗？', pinyin: 'Xièxie! Nín měi tiān dōu lái ma?', meaning: 'Cảm ơn bác! Ngày nào bác cũng đến ạ?' },
      { speaker: 'A', hanzi: '每天都来，从两点坐到五点。', pinyin: 'Měi tiān dōu lái, cóng liǎng diǎn zuò dào wǔ diǎn.', meaning: 'Ngày nào cũng đến, ngồi từ hai giờ tới năm giờ.' },
      { speaker: 'B', hanzi: '真有意思！哪种茶好喝？', pinyin: 'Zhēn yǒu yìsi! Nǎ zhǒng chá hǎohē?', meaning: 'Thú vị thật! Trà loại nào ngon ạ?' },
      { speaker: 'A', hanzi: '这种花茶最好喝，你试试！', pinyin: 'Zhè zhǒng huāchá zuì hǎohē, nǐ shìshi!', meaning: 'Loại trà hoa này ngon nhất, cháu thử đi!' }
    ]
  },
  {
    key: 'dl-bien-mat',
    icon: '🎭',
    title: 'Xem biến mặt',
    level: 'HSK2',
    roles: { A: 'Bạn ngồi cạnh', B: 'Bạn' },
    lines: [
      { speaker: 'A', hanzi: '你是第一次看变脸吗？', pinyin: 'Nǐ shì dì-yī cì kàn biànliǎn ma?', meaning: 'Bạn xem biến mặt lần đầu à?' },
      { speaker: 'B', hanzi: '是。他的脸是红的！', pinyin: 'Shì. Tā de liǎn shì hóng de!', meaning: 'Ừ. Mặt anh ấy màu đỏ kìa!' },
      { speaker: 'A', hanzi: '你再看，现在是什么颜色？', pinyin: 'Nǐ zài kàn, xiànzài shì shénme yánsè?', meaning: 'Nhìn lại xem, bây giờ là màu gì?' },
      { speaker: 'B', hanzi: '蓝的！太快了，我没看清楚！', pinyin: 'Lán de! Tài kuài le, wǒ méi kàn qīngchu!', meaning: 'Màu xanh lam! Nhanh quá, mình không nhìn kịp!' },
      { speaker: 'A', hanzi: '哈哈，我看了十次也不知道他怎么做。', pinyin: 'Hāha, wǒ kàn le shí cì yě bù zhīdào tā zěnme zuò.', meaning: 'Ha ha, mình xem mười lần rồi cũng không biết anh ấy làm thế nào.' },
      { speaker: 'B', hanzi: '太有意思了！', pinyin: 'Tài yǒu yìsi le!', meaning: 'Thú vị quá!' }
    ]
  },
  {
    key: 'dl-binh-ma-dung',
    icon: '🗿',
    title: 'Xem tượng binh mã',
    level: 'HSK2',
    roles: { A: 'Hướng dẫn viên', B: 'Bạn' },
    lines: [
      { speaker: 'B', hanzi: '这么多人！有多少年了？', pinyin: 'Zhème duō rén! Yǒu duōshao nián le?', meaning: 'Đông người thế này! Bao nhiêu năm rồi ạ?' },
      { speaker: 'A', hanzi: '两千多年了。', pinyin: 'Liǎngqiān duō nián le.', meaning: 'Hơn hai nghìn năm rồi.' },
      { speaker: 'B', hanzi: '他们的脸一样吗？', pinyin: 'Tāmen de liǎn yíyàng ma?', meaning: 'Mặt họ có giống nhau không?' },
      { speaker: 'A', hanzi: '不一样，你看，他在笑。', pinyin: 'Bù yíyàng, nǐ kàn, tā zài xiào.', meaning: 'Không giống, bạn nhìn xem, người này đang cười.' },
      { speaker: 'B', hanzi: '真的！那边还有马！', pinyin: 'Zhēnde! Nàbian hái yǒu mǎ!', meaning: 'Thật này! Đằng kia còn có ngựa!' },
      { speaker: 'A', hanzi: '对，可以照相，可是别进去。', pinyin: 'Duì, kěyǐ zhàoxiàng, kěshì bié jìnqu.', meaning: 'Đúng, chụp ảnh được, nhưng đừng đi vào trong nhé.' }
    ]
  },
  {
    key: 'dl-tuong-thanh',
    icon: '🚴',
    title: 'Thuê xe đạp',
    level: 'HSK2',
    roles: { A: 'Người cho thuê xe', B: 'Bạn' },
    lines: [
      { speaker: 'B', hanzi: '您好！我想租一辆自行车。', pinyin: 'Nín hǎo! Wǒ xiǎng zū yí liàng zìxíngchē.', meaning: 'Xin chào! Tôi muốn thuê một chiếc xe đạp.' },
      { speaker: 'A', hanzi: '好，两个小时五十块。', pinyin: 'Hǎo, liǎng gè xiǎoshí wǔshí kuài.', meaning: 'Được, hai tiếng năm mươi tệ.' },
      { speaker: 'B', hanzi: '这辆太高了，有小一点儿的吗？', pinyin: 'Zhè liàng tài gāo le, yǒu xiǎo yìdiǎnr de ma?', meaning: 'Chiếc này cao quá, có chiếc nhỏ hơn không?' },
      { speaker: 'A', hanzi: '有，这辆怎么样？', pinyin: 'Yǒu, zhè liàng zěnmeyàng?', meaning: 'Có, chiếc này thì sao?' },
      { speaker: 'B', hanzi: '很好！骑一圈要多长时间？', pinyin: 'Hěn hǎo! Qí yì quān yào duō cháng shíjiān?', meaning: 'Tốt lắm! Đạp một vòng mất bao lâu?' },
      { speaker: 'A', hanzi: '一个半小时。骑慢一点儿！', pinyin: 'Yí gè bàn xiǎoshí. Qí màn yìdiǎnr!', meaning: 'Một tiếng rưỡi. Đạp chậm thôi nhé!' }
    ]
  },
  {
    key: 'dl-pho-an-vat',
    icon: '🥙',
    title: 'Mua bánh kẹp thịt',
    level: 'HSK2',
    roles: { A: 'Người bán', B: 'Bạn' },
    lines: [
      { speaker: 'A', hanzi: '来，来！肉夹馍，很好吃！', pinyin: 'Lái, lái! Ròujiāmó, hěn hǎochī!', meaning: 'Lại đây, lại đây! Bánh kẹp thịt ngon lắm!' },
      { speaker: 'B', hanzi: '多少钱一个？', pinyin: 'Duōshao qián yí gè?', meaning: 'Bao nhiêu tiền một cái?' },
      { speaker: 'A', hanzi: '十五块。要辣的吗？', pinyin: 'Shíwǔ kuài. Yào là de ma?', meaning: 'Mười lăm tệ. Lấy cay không?' },
      { speaker: 'B', hanzi: '不要辣的。我要两个。', pinyin: 'Búyào là de. Wǒ yào liǎng gè.', meaning: 'Không cay. Cho mình hai cái.' },
      { speaker: 'A', hanzi: '在这儿吃还是拿走？', pinyin: 'Zài zhèr chī háishi názǒu?', meaning: 'Ăn ở đây hay mang đi?' },
      { speaker: 'B', hanzi: '在这儿吃，谢谢！', pinyin: 'Zài zhèr chī, xièxie!', meaning: 'Mình ăn ở đây, cảm ơn!' }
    ]
  },
  {
    key: 'dl-han-phuc',
    icon: '👘',
    title: 'Thuê Hán phục',
    level: 'HSK2',
    roles: { A: 'Chủ tiệm', B: 'Bạn' },
    lines: [
      { speaker: 'A', hanzi: '你喜欢什么颜色？', pinyin: 'Nǐ xǐhuan shénme yánsè?', meaning: 'Bạn thích màu gì?' },
      { speaker: 'B', hanzi: '我喜欢红色。我能试试这件吗？', pinyin: 'Wǒ xǐhuan hóngsè. Wǒ néng shìshi zhè jiàn ma?', meaning: 'Mình thích màu đỏ. Mình thử bộ này được không?' },
      { speaker: 'A', hanzi: '当然可以！你穿真漂亮！', pinyin: 'Dāngrán kěyǐ! Nǐ chuān zhēn piàoliang!', meaning: 'Tất nhiên là được! Bạn mặc đẹp quá!' },
      { speaker: 'B', hanzi: '谢谢！什么时候还？', pinyin: 'Xièxie! Shénme shíhou huán?', meaning: 'Cảm ơn! Khi nào phải trả ạ?' },
      { speaker: 'A', hanzi: '晚上十点以前。', pinyin: 'Wǎnshang shí diǎn yǐqián.', meaning: 'Trước mười giờ tối.' },
      { speaker: 'B', hanzi: '好，我穿这件去照相！', pinyin: 'Hǎo, wǒ chuān zhè jiàn qù zhàoxiàng!', meaning: 'Vâng, mình mặc bộ này đi chụp ảnh!' }
    ]
  },
  {
    key: 'dl-ly-giang',
    icon: '🎋',
    title: 'Đi bè trên Ly Giang',
    level: 'HSK2',
    roles: { A: 'Chú lái bè', B: 'Bạn' },
    lines: [
      { speaker: 'B', hanzi: '这里的山和水真漂亮！', pinyin: 'Zhèli de shān hé shuǐ zhēn piàoliang!', meaning: 'Núi và nước ở đây đẹp thật!' },
      { speaker: 'A', hanzi: '你有二十块钱吗？', pinyin: 'Nǐ yǒu èrshí kuài qián ma?', meaning: 'Cháu có tờ hai mươi tệ không?' },
      { speaker: 'B', hanzi: '有。坐船还要给钱吗？', pinyin: 'Yǒu. Zuò chuán hái yào gěi qián ma?', meaning: 'Có ạ. Đi bè còn phải trả thêm tiền ạ?' },
      { speaker: 'A', hanzi: '不是！你看，钱上的山就在那儿！', pinyin: 'Bú shì! Nǐ kàn, qián shàng de shān jiù zài nàr!', meaning: 'Không phải! Nhìn này, ngọn núi trên tờ tiền ở ngay kia kìa!' },
      { speaker: 'B', hanzi: '真的！一样的！', pinyin: 'Zhēnde! Yíyàng de!', meaning: 'Thật này! Giống hệt!' },
      { speaker: 'A', hanzi: '来，拿着钱，我给你照相！', pinyin: 'Lái, ná zhe qián, wǒ gěi nǐ zhàoxiàng!', meaning: 'Nào, cầm tờ tiền đi, chú chụp ảnh cho!' }
    ]
  },
  {
    key: 'dl-bun-que-lam',
    icon: '🍜',
    title: 'Ăn bún Quế Lâm',
    level: 'HSK2',
    roles: { A: 'Cô bán bún', B: 'Bạn' },
    lines: [
      { speaker: 'A', hanzi: '你要大碗还是小碗？', pinyin: 'Nǐ yào dà wǎn háishi xiǎo wǎn?', meaning: 'Bạn lấy tô lớn hay tô nhỏ?' },
      { speaker: 'B', hanzi: '小碗。要一个鸡蛋。', pinyin: 'Xiǎo wǎn. Yào yí gè jīdàn.', meaning: 'Tô nhỏ ạ. Thêm một quả trứng.' },
      { speaker: 'A', hanzi: '好。你是哪国人？', pinyin: 'Hǎo. Nǐ shì nǎ guó rén?', meaning: 'Được. Bạn là người nước nào?' },
      { speaker: 'B', hanzi: '我是越南人，越南也有米粉！', pinyin: 'Wǒ shì Yuènán rén, Yuènán yě yǒu mǐfěn!', meaning: 'Cháu là người Việt Nam, Việt Nam cũng có bún ạ!' },
      { speaker: 'A', hanzi: '是吗？哪儿的更好吃？', pinyin: 'Shì ma? Nǎr de gèng hǎochī?', meaning: 'Thế à? Ở đâu ngon hơn?' },
      { speaker: 'B', hanzi: '都好吃！', pinyin: 'Dōu hǎochī!', meaning: 'Đều ngon ạ!' }
    ]
  },
  {
    key: 'dl-duong-soc',
    icon: '🚲',
    title: 'Hỏi đường giữa đồng',
    level: 'HSK2',
    roles: { A: 'Bạn nhỏ', B: 'Bạn' },
    lines: [
      { speaker: 'B', hanzi: '小朋友，请问去阳朔怎么走？', pinyin: 'Xiǎo péngyou, qǐngwèn qù Yángshuò zěnme zǒu?', meaning: 'Em ơi, cho hỏi đi Dương Sóc đường nào?' },
      { speaker: 'A', hanzi: '往前走，看见一个学校，往左走。', pinyin: 'Wǎng qián zǒu, kànjiàn yí gè xuéxiào, wǎng zuǒ zǒu.', meaning: 'Đi thẳng, thấy một ngôi trường thì rẽ trái ạ.' },
      { speaker: 'B', hanzi: '远不远？', pinyin: 'Yuǎn bu yuǎn?', meaning: 'Có xa không em?' },
      { speaker: 'A', hanzi: '不远，骑车十分钟。', pinyin: 'Bù yuǎn, qíchē shí fēnzhōng.', meaning: 'Không xa, đạp xe mười phút.' },
      { speaker: 'B', hanzi: '谢谢你！这是你的牛吗？', pinyin: 'Xièxie nǐ! Zhè shì nǐ de niú ma?', meaning: 'Cảm ơn em! Đây là trâu của em à?' },
      { speaker: 'A', hanzi: '是！它叫小黑！', pinyin: 'Shì! Tā jiào Xiǎohēi!', meaning: 'Vâng! Nó tên là Tiểu Hắc ạ!' }
    ]
  },
  {
    key: 'dl-ruong-bac-thang',
    icon: '🌄',
    title: 'Ngủ lại trên núi',
    level: 'HSK2',
    roles: { A: 'Chủ nhà', B: 'Bạn' },
    lines: [
      { speaker: 'A', hanzi: '你累了吧？吃晚饭了吗？', pinyin: 'Nǐ lèi le ba? Chī wǎnfàn le ma?', meaning: 'Bạn mệt rồi nhỉ? Ăn tối chưa?' },
      { speaker: 'B', hanzi: '还没吃。这里真安静！', pinyin: 'Hái méi chī. Zhèli zhēn ānjìng!', meaning: 'Mình chưa ăn. Ở đây yên tĩnh thật!' },
      { speaker: 'A', hanzi: '明天早上可以看太阳，非常漂亮！', pinyin: 'Míngtiān zǎoshang kěyǐ kàn tàiyáng, fēicháng piàoliang!', meaning: 'Sáng mai ngắm được mặt trời, đẹp lắm!' },
      { speaker: 'B', hanzi: '几点起床？', pinyin: 'Jǐ diǎn qǐchuáng?', meaning: 'Mấy giờ dậy ạ?' },
      { speaker: 'A', hanzi: '五点半。早上很冷，多穿衣服。', pinyin: 'Wǔ diǎn bàn. Zǎoshang hěn lěng, duō chuān yīfu.', meaning: 'Năm giờ rưỡi. Buổi sáng lạnh lắm, mặc nhiều áo vào.' },
      { speaker: 'B', hanzi: '好！请您叫我起床！', pinyin: 'Hǎo! Qǐng nín jiào wǒ qǐchuáng!', meaning: 'Vâng! Nhờ cô chú gọi mình dậy nhé!' }
    ]
  },
  {
    key: 'dl-ao-am',
    icon: '🧥',
    title: 'Mua áo ấm',
    level: 'HSK2',
    roles: { A: 'Người bán', B: 'Bạn' },
    lines: [
      { speaker: 'A', hanzi: '外面很冷吧？快进来！', pinyin: 'Wàimiàn hěn lěng ba? Kuài jìnlai!', meaning: 'Ngoài trời lạnh lắm nhỉ? Vào đây nhanh lên!' },
      { speaker: 'B', hanzi: '太冷了！有没有厚一点儿的衣服？', pinyin: 'Tài lěng le! Yǒu méiyǒu hòu yìdiǎnr de yīfu?', meaning: 'Lạnh quá! Có áo nào dày hơn không ạ?' },
      { speaker: 'A', hanzi: '有！这件黑色的很厚。', pinyin: 'Yǒu! Zhè jiàn hēisè de hěn hòu.', meaning: 'Có! Chiếc màu đen này dày lắm.' },
      { speaker: 'B', hanzi: '我试试。这件有点儿大。', pinyin: 'Wǒ shìshi. Zhè jiàn yǒudiǎnr dà.', meaning: 'Để mình thử. Chiếc này hơi rộng.' },
      { speaker: 'A', hanzi: '这件小一点儿，怎么样？', pinyin: 'Zhè jiàn xiǎo yìdiǎnr, zěnmeyàng?', meaning: 'Chiếc này nhỏ hơn một chút, thấy sao?' },
      { speaker: 'B', hanzi: '很好！我现在就穿！', pinyin: 'Hěn hǎo! Wǒ xiànzài jiù chuān!', meaning: 'Tốt lắm! Mình mặc luôn bây giờ!' }
    ]
  },
  {
    key: 'dl-thanh-pho-bang',
    icon: '🏰',
    title: 'Chơi ở lâu đài băng',
    level: 'HSK2',
    roles: { A: 'Bạn mới quen', B: 'Bạn' },
    lines: [
      { speaker: 'B', hanzi: '我第一次看见雪！太漂亮了！', pinyin: 'Wǒ dì-yī cì kànjiàn xuě! Tài piàoliang le!', meaning: 'Lần đầu tiên mình thấy tuyết! Đẹp quá!' },
      { speaker: 'A', hanzi: '越南不下雪吗？', pinyin: 'Yuènán bú xiàxuě ma?', meaning: 'Việt Nam không có tuyết à?' },
      { speaker: 'B', hanzi: '很少下雪。那是什么？', pinyin: 'Hěn shǎo xiàxuě. Nà shì shénme?', meaning: 'Rất ít khi có tuyết. Kia là gì thế?' },
      { speaker: 'A', hanzi: '是冰做的楼！我们上去玩儿吧！', pinyin: 'Shì bīng zuò de lóu! Wǒmen shàngqu wánr ba!', meaning: 'Tòa nhà làm bằng băng đấy! Mình lên chơi đi!' },
      { speaker: 'B', hanzi: '好！你走慢一点儿，我怕！', pinyin: 'Hǎo! Nǐ zǒu màn yìdiǎnr, wǒ pà!', meaning: 'Được! Bạn đi chậm thôi, mình sợ!' },
      { speaker: 'A', hanzi: '别怕，我拉着你！', pinyin: 'Bié pà, wǒ lā zhe nǐ!', meaning: 'Đừng sợ, mình kéo tay bạn!' }
    ]
  },
  {
    key: 'dl-kem-mua-dong',
    icon: '🍦',
    title: 'Ăn kem giữa mùa đông',
    level: 'HSK2',
    roles: { A: 'Người bán kem', B: 'Bạn' },
    lines: [
      { speaker: 'A', hanzi: '来一个冰棍吧！', pinyin: 'Lái yí gè bīnggùn ba!', meaning: 'Mua một que kem đi!' },
      { speaker: 'B', hanzi: '这么冷，你们还吃冰棍？', pinyin: 'Zhème lěng, nǐmen hái chī bīnggùn?', meaning: 'Lạnh thế này mà các bạn vẫn ăn kem à?' },
      { speaker: 'A', hanzi: '冷的时候吃，更好吃！', pinyin: 'Lěng de shíhou chī, gèng hǎochī!', meaning: 'Ăn lúc trời lạnh còn ngon hơn!' },
      { speaker: 'B', hanzi: '真的吗？我要一个。', pinyin: 'Zhēnde ma? Wǒ yào yí gè.', meaning: 'Thật à? Cho mình một que.' },
      { speaker: 'A', hanzi: '十块。怎么样？', pinyin: 'Shí kuài. Zěnmeyàng?', meaning: 'Mười tệ. Thấy sao?' },
      { speaker: 'B', hanzi: '好吃！可是我的手太冷了！', pinyin: 'Hǎochī! Kěshì wǒ de shǒu tài lěng le!', meaning: 'Ngon! Nhưng tay mình lạnh quá!' }
    ]
  },
  {
    key: 'dl-truot-tuyet',
    icon: '⛷️',
    title: 'Học trượt tuyết',
    level: 'HSK2',
    roles: { A: 'Thầy dạy', B: 'Bạn' },
    lines: [
      { speaker: 'A', hanzi: '你会滑雪吗？', pinyin: 'Nǐ huì huáxuě ma?', meaning: 'Em biết trượt tuyết không?' },
      { speaker: 'B', hanzi: '不会，请您教我。', pinyin: 'Bú huì, qǐng nín jiāo wǒ.', meaning: 'Em không biết, nhờ thầy dạy em.' },
      { speaker: 'A', hanzi: '好。看前面，慢慢来！', pinyin: 'Hǎo. Kàn qiánmiàn, mànmàn lái!', meaning: 'Được. Nhìn phía trước, từ từ thôi!' },
      { speaker: 'B', hanzi: '老师，我站不起来了！', pinyin: 'Lǎoshī, wǒ zhàn bu qǐlái le!', meaning: 'Thầy ơi, em không đứng dậy được!' },
      { speaker: 'A', hanzi: '没关系！你看，你会了！', pinyin: 'Méi guānxi! Nǐ kàn, nǐ huì le!', meaning: 'Không sao! Nhìn xem, em làm được rồi!' },
      { speaker: 'B', hanzi: '我会滑雪了！太高兴了！', pinyin: 'Wǒ huì huáxuě le! Tài gāoxìng le!', meaning: 'Em biết trượt tuyết rồi! Vui quá!' }
    ]
  },
  {
    key: 'dl-con-minh',
    icon: '🍇',
    title: 'Mua trái cây',
    level: 'HSK2',
    roles: { A: 'Cô bán hàng', B: 'Bạn' },
    lines: [
      { speaker: 'B', hanzi: '这个甜不甜？', pinyin: 'Zhège tián bu tián?', meaning: 'Quả này có ngọt không ạ?' },
      { speaker: 'A', hanzi: '很甜！你先吃一个。', pinyin: 'Hěn tián! Nǐ xiān chī yí gè.', meaning: 'Ngọt lắm! Bạn ăn thử một quả đi.' },
      { speaker: 'B', hanzi: '真甜！多少钱一斤？', pinyin: 'Zhēn tián! Duōshao qián yì jīn?', meaning: 'Ngọt thật! Bao nhiêu tiền nửa cân ạ?' },
      { speaker: 'A', hanzi: '八块。你要多少？', pinyin: 'Bā kuài. Nǐ yào duōshao?', meaning: 'Tám tệ. Bạn lấy bao nhiêu?' },
      { speaker: 'B', hanzi: '我要两斤。', pinyin: 'Wǒ yào liǎng jīn.', meaning: 'Cho mình một cân (hai 斤).' },
      { speaker: 'A', hanzi: '好！再送你一个苹果！', pinyin: 'Hǎo! Zài sòng nǐ yí gè píngguǒ!', meaning: 'Được! Tặng thêm bạn một quả táo!' }
    ]
  },
  {
    key: 'dl-dai-ly',
    icon: '🌊',
    title: 'Kết bạn bên hồ',
    level: 'HSK2',
    roles: { A: 'Bạn đồng hành', B: 'Bạn' },
    lines: [
      { speaker: 'A', hanzi: '你好！你也是一个人来的吗？', pinyin: 'Nǐ hǎo! Nǐ yě shì yí gè rén lái de ma?', meaning: 'Chào bạn! Bạn cũng đi một mình à?' },
      { speaker: 'B', hanzi: '是，我从越南来。你呢？', pinyin: 'Shì, wǒ cóng Yuènán lái. Nǐ ne?', meaning: 'Ừ, mình từ Việt Nam đến. Còn bạn?' },
      { speaker: 'A', hanzi: '我从北京来。你明天去哪儿？', pinyin: 'Wǒ cóng Běijīng lái. Nǐ míngtiān qù nǎr?', meaning: 'Mình từ Bắc Kinh đến. Mai bạn đi đâu?' },
      { speaker: 'B', hanzi: '还不知道。', pinyin: 'Hái bù zhīdào.', meaning: 'Mình vẫn chưa biết.' },
      { speaker: 'A', hanzi: '我们一起去看海吧！我开车。', pinyin: 'Wǒmen yìqǐ qù kàn hǎi ba! Wǒ kāichē.', meaning: 'Mình cùng đi ngắm hồ nhé! Mình lái xe.' },
      { speaker: 'B', hanzi: '太好了！我买吃的！', pinyin: 'Tài hǎo le! Wǒ mǎi chī de!', meaning: 'Tuyệt quá! Mình mua đồ ăn!' }
    ]
  },
  {
    key: 'dl-le-giang',
    icon: '🏮',
    title: 'Lạc trong phố cổ',
    level: 'HSK2',
    roles: { A: 'Chủ quán trà', B: 'Bạn' },
    lines: [
      { speaker: 'B', hanzi: '您好！我找不到我的酒店了。', pinyin: 'Nín hǎo! Wǒ zhǎo bu dào wǒ de jiǔdiàn le.', meaning: 'Xin chào! Tôi không tìm thấy khách sạn của mình nữa.' },
      { speaker: 'A', hanzi: '别着急！你有酒店的电话吗？', pinyin: 'Bié zháojí! Nǐ yǒu jiǔdiàn de diànhuà ma?', meaning: 'Đừng lo! Bạn có số điện thoại khách sạn không?' },
      { speaker: 'B', hanzi: '有，在我的手机里。', pinyin: 'Yǒu, zài wǒ de shǒujī lǐ.', meaning: 'Có, trong điện thoại của tôi.' },
      { speaker: 'A', hanzi: '好，我帮你打电话。你先坐。', pinyin: 'Hǎo, wǒ bāng nǐ dǎ diànhuà. Nǐ xiān zuò.', meaning: 'Được, để tôi gọi giúp. Bạn ngồi đi đã.' },
      { speaker: 'B', hanzi: '太谢谢您了！', pinyin: 'Tài xièxie nín le!', meaning: 'Cảm ơn cô chú nhiều quá!' },
      { speaker: 'A', hanzi: '他们五分钟就来。喝杯茶吧！', pinyin: 'Tāmen wǔ fēnzhōng jiù lái. Hē bēi chá ba!', meaning: 'Năm phút nữa họ đến. Uống cốc trà nhé!' }
    ]
  },
  {
    key: 'dl-nui-tuyet',
    icon: '🏔️',
    title: 'Trên núi tuyết',
    level: 'HSK2',
    roles: { A: 'Hướng dẫn viên', B: 'Bạn' },
    lines: [
      { speaker: 'A', hanzi: '你怎么样？头疼吗？', pinyin: 'Nǐ zěnmeyàng? Tóu téng ma?', meaning: 'Bạn thấy thế nào? Có đau đầu không?' },
      { speaker: 'B', hanzi: '头不疼，可是很累。', pinyin: 'Tóu bù téng, kěshì hěn lèi.', meaning: 'Đầu không đau, nhưng mệt lắm.' },
      { speaker: 'A', hanzi: '这里很高，走慢一点儿。', pinyin: 'Zhèli hěn gāo, zǒu màn yìdiǎnr.', meaning: 'Ở đây cao lắm, đi chậm thôi.' },
      { speaker: 'B', hanzi: '好，我想坐一会儿。', pinyin: 'Hǎo, wǒ xiǎng zuò yíhuìr.', meaning: 'Vâng, tôi muốn ngồi một lát.' },
      { speaker: 'A', hanzi: '你看，云在我们下面！', pinyin: 'Nǐ kàn, yún zài wǒmen xiàmiàn!', meaning: 'Nhìn kìa, mây ở bên dưới chúng ta!' },
      { speaker: 'B', hanzi: '太漂亮了！现在不累了！', pinyin: 'Tài piàoliang le! Xiànzài bú lèi le!', meaning: 'Đẹp quá! Giờ hết mệt rồi!' }
    ]
  }
]

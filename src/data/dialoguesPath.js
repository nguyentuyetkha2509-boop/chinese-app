// Hoi thoai tap noi di theo lo trinh bai hoc HSK1: moi doan gan voi mot moc bai (unit) va chi dung
// tu da hoc den het bai do, de nguoi hoc noi duoc ngay chu khong phai tra tu. Ngoai le: ten rieng,
// so ghep (一百二十) va tu ghep ro nghia tu chu da hoc (这个, 不是, 就是). Chuyen doi thuong,
// khong dua chuyen nghe moi gioi vao day: chu du an muon phan nay nhe nhang (bai nghe o dialoguesBroker.js).
export const PATH_DIALOGUES = [
  {
    key: 'lt1-ket-ban',
    icon: '👋',
    title: 'Kết bạn mới',
    level: 'HSK1',
    group: 'path',
    unit: 8,
    roles: { A: 'Lý An', B: 'Vương Minh' },
    lines: [
      { speaker: 'A', hanzi: '你好！你叫什么名字？', pinyin: 'Nǐ hǎo! Nǐ jiào shénme míngzi?', meaning: 'Chào bạn! Bạn tên là gì?' },
      { speaker: 'B', hanzi: '我叫王明。你呢？', pinyin: 'Wǒ jiào Wáng Míng. Nǐ ne?', meaning: 'Mình tên là Vương Minh. Còn bạn?' },
      { speaker: 'A', hanzi: '我叫李安。很高兴认识你。', pinyin: 'Wǒ jiào Lǐ Ān. Hěn gāoxìng rènshi nǐ.', meaning: 'Mình tên là Lý An. Rất vui được quen bạn.' },
      { speaker: 'B', hanzi: '认识你，我很高兴。', pinyin: 'Rènshi nǐ, wǒ hěn gāoxìng.', meaning: 'Quen bạn mình rất vui.' },
      { speaker: 'A', hanzi: '她是谁？', pinyin: 'Tā shì shéi?', meaning: 'Cô ấy là ai?' },
      { speaker: 'B', hanzi: '她是我妹妹，她叫小美。', pinyin: 'Tā shì wǒ mèimei, tā jiào Xiǎoměi.', meaning: 'Em ấy là em gái mình, tên là Tiểu Mỹ.' },
      { speaker: 'A', hanzi: '小美，你好！', pinyin: 'Xiǎoměi, nǐ hǎo!', meaning: 'Chào Tiểu Mỹ!' }
    ]
  },
  {
    key: 'lt1-di-bac-kinh',
    icon: '✈️',
    title: 'Hỏi bạn đi đâu chơi',
    level: 'HSK1',
    group: 'path',
    unit: 10,
    roles: { A: 'Bạn ở nhà', B: 'Bạn đi chơi' },
    lines: [
      { speaker: 'A', hanzi: '你明天去哪儿？', pinyin: 'Nǐ míngtiān qù nǎr?', meaning: 'Ngày mai bạn đi đâu?' },
      { speaker: 'B', hanzi: '我去北京。', pinyin: 'Wǒ qù Běijīng.', meaning: 'Mình đi Bắc Kinh.' },
      { speaker: 'A', hanzi: '你几点去？', pinyin: 'Nǐ jǐ diǎn qù?', meaning: 'Mấy giờ bạn đi?' },
      { speaker: 'B', hanzi: '上午九点。', pinyin: 'Shàngwǔ jiǔ diǎn.', meaning: 'Chín giờ sáng.' },
      { speaker: 'A', hanzi: '北京冷吗？', pinyin: 'Běijīng lěng ma?', meaning: 'Bắc Kinh có lạnh không?' },
      { speaker: 'B', hanzi: '很冷！', pinyin: 'Hěn lěng!', meaning: 'Lạnh lắm!' },
      { speaker: 'A', hanzi: '你星期几回？', pinyin: 'Nǐ xīngqī jǐ huí?', meaning: 'Thứ mấy bạn về?' },
      { speaker: 'B', hanzi: '星期六回。再见！', pinyin: 'Xīngqī liù huí. Zàijiàn!', meaning: 'Thứ bảy mình về. Tạm biệt nhé!' }
    ]
  },
  {
    key: 'lt1-an-cung-nhau',
    icon: '🍚',
    title: 'Ăn cơm cùng nhau',
    level: 'HSK1',
    group: 'path',
    unit: 12,
    roles: { A: 'Chủ nhà', B: 'Bạn' },
    lines: [
      { speaker: 'A', hanzi: '请坐！你吃什么？', pinyin: 'Qǐng zuò! Nǐ chī shénme?', meaning: 'Mời ngồi! Bạn ăn gì?' },
      { speaker: 'B', hanzi: '我吃米饭。你呢？', pinyin: 'Wǒ chī mǐfàn. Nǐ ne?', meaning: 'Mình ăn cơm. Còn bạn?' },
      { speaker: 'A', hanzi: '我吃鸡蛋。你喝茶吗？', pinyin: 'Wǒ chī jīdàn. Nǐ hē chá ma?', meaning: 'Mình ăn trứng. Bạn uống trà không?' },
      { speaker: 'B', hanzi: '谢谢，我喝水。', pinyin: 'Xièxie, wǒ hē shuǐ.', meaning: 'Cảm ơn, mình uống nước.' },
      { speaker: 'A', hanzi: '菜好吃吗？', pinyin: 'Cài hǎochī ma?', meaning: 'Món ăn ngon không?' },
      { speaker: 'B', hanzi: '很好吃！谢谢你！', pinyin: 'Hěn hǎochī! Xièxie nǐ!', meaning: 'Ngon lắm! Cảm ơn bạn!' },
      { speaker: 'A', hanzi: '不客气！', pinyin: 'Bú kèqi!', meaning: 'Không có gì!' }
    ]
  },
  {
    key: 'lt1-lop-tieng-trung',
    icon: '🎒',
    title: 'Làm quen ở lớp tiếng Trung',
    level: 'HSK1',
    group: 'path',
    unit: 16,
    roles: { A: 'Bạn Trung Quốc', B: 'Bạn Việt Nam' },
    lines: [
      { speaker: 'A', hanzi: '你好！你是中国人吗？', pinyin: 'Nǐ hǎo! Nǐ shì Zhōngguó rén ma?', meaning: 'Chào bạn! Bạn là người Trung Quốc à?' },
      { speaker: 'B', hanzi: '不是，我是越南人。你呢？', pinyin: 'Bú shì, wǒ shì Yuènán rén. Nǐ ne?', meaning: 'Không, mình là người Việt Nam. Còn bạn?' },
      { speaker: 'A', hanzi: '我是中国人。你的汉语很好！', pinyin: 'Wǒ shì Zhōngguó rén. Nǐ de Hànyǔ hěn hǎo!', meaning: 'Mình là người Trung Quốc. Tiếng Trung của bạn tốt lắm!' },
      { speaker: 'B', hanzi: '谢谢！我很喜欢学习汉语。', pinyin: 'Xièxie! Wǒ hěn xǐhuan xuéxí Hànyǔ.', meaning: 'Cảm ơn! Mình rất thích học tiếng Trung.' },
      { speaker: 'A', hanzi: '你家有几个人？', pinyin: 'Nǐ jiā yǒu jǐ gè rén?', meaning: 'Nhà bạn có mấy người?' },
      { speaker: 'B', hanzi: '四个人：爸爸、妈妈、姐姐和我。', pinyin: 'Sì gè rén: bàba, māma, jiějie hé wǒ.', meaning: 'Bốn người: bố, mẹ, chị gái và mình.' },
      { speaker: 'A', hanzi: '你姐姐工作了吗？', pinyin: 'Nǐ jiějie gōngzuò le ma?', meaning: 'Chị bạn đi làm chưa?' },
      { speaker: 'B', hanzi: '工作了，她是医生。', pinyin: 'Gōngzuò le, tā shì yīshēng.', meaning: 'Đi làm rồi, chị ấy là bác sĩ.' }
    ]
  },
  {
    key: 'lt1-mua-do',
    icon: '🛍️',
    title: 'Mua cốc, hỏi giá',
    level: 'HSK1',
    group: 'path',
    unit: 18,
    roles: { A: 'Người bán', B: 'Người mua' },
    lines: [
      { speaker: 'A', hanzi: '您好！您想买什么？', pinyin: 'Nín hǎo! Nín xiǎng mǎi shénme?', meaning: 'Chào anh! Anh muốn mua gì ạ?' },
      { speaker: 'B', hanzi: '我想买杯子。这个多少钱？', pinyin: 'Wǒ xiǎng mǎi bēizi. Zhège duōshao qián?', meaning: 'Tôi muốn mua cốc. Cái này bao nhiêu tiền?' },
      { speaker: 'A', hanzi: '一百二十块。', pinyin: 'Yìbǎi èrshí kuài.', meaning: 'Một trăm hai mươi tệ.' },
      { speaker: 'B', hanzi: '太贵了！那个呢？', pinyin: 'Tài guì le! Nàge ne?', meaning: 'Đắt quá! Cái kia thì sao?' },
      { speaker: 'A', hanzi: '那个不贵，八十块。', pinyin: 'Nàge bú guì, bāshí kuài.', meaning: 'Cái kia không đắt, tám mươi tệ.' },
      { speaker: 'B', hanzi: '我能看吗？', pinyin: 'Wǒ néng kàn ma?', meaning: 'Tôi xem được không?' },
      { speaker: 'A', hanzi: '能，请看！', pinyin: 'Néng, qǐng kàn!', meaning: 'Được ạ, mời anh xem!' },
      { speaker: 'B', hanzi: '我很喜欢，我买两个。', pinyin: 'Wǒ hěn xǐhuan, wǒ mǎi liǎng gè.', meaning: 'Tôi rất thích, tôi mua hai cái.' }
    ]
  },
  {
    key: 'lt1-ban-den-tre',
    icon: '☔',
    title: 'Bạn đến trễ',
    level: 'HSK1',
    group: 'path',
    unit: 21,
    roles: { A: 'Người đang đợi', B: 'Người đến trễ' },
    lines: [
      { speaker: 'A', hanzi: '你现在在哪儿？', pinyin: 'Nǐ xiànzài zài nǎr?', meaning: 'Bây giờ bạn đang ở đâu?' },
      { speaker: 'B', hanzi: '对不起，我还在家。', pinyin: 'Duìbuqǐ, wǒ hái zài jiā.', meaning: 'Xin lỗi, mình vẫn ở nhà.' },
      { speaker: 'A', hanzi: '没关系。你几点来？', pinyin: 'Méi guānxi. Nǐ jǐ diǎn lái?', meaning: 'Không sao. Mấy giờ bạn đến?' },
      { speaker: 'B', hanzi: '十点，好吗？', pinyin: 'Shí diǎn, hǎo ma?', meaning: 'Mười giờ được không?' },
      { speaker: 'A', hanzi: '好。今天非常冷，别穿太少。', pinyin: 'Hǎo. Jīntiān fēicháng lěng, bié chuān tài shǎo.', meaning: 'Được. Hôm nay lạnh lắm, đừng mặc ít quá.' },
      { speaker: 'B', hanzi: '谢谢！你在做什么？', pinyin: 'Xièxie! Nǐ zài zuò shénme?', meaning: 'Cảm ơn! Bạn đang làm gì đấy?' },
      { speaker: 'A', hanzi: '我正在看电影。你来了，我们一起看！', pinyin: 'Wǒ zhèngzài kàn diànyǐng. Nǐ lái le, wǒmen yìqǐ kàn!', meaning: 'Mình đang xem phim. Bạn đến rồi mình cùng xem!' }
    ]
  },
  {
    key: 'lt1-sinh-nhat-me',
    icon: '🎂',
    title: 'Mua quà sinh nhật mẹ',
    level: 'HSK1',
    group: 'path',
    unit: 23,
    roles: { A: 'Anh', B: 'Em' },
    lines: [
      { speaker: 'A', hanzi: '明天是妈妈的生日，我们送什么？', pinyin: 'Míngtiān shì māma de shēngrì, wǒmen sòng shénme?', meaning: 'Mai là sinh nhật mẹ, mình tặng gì đây?' },
      { speaker: 'B', hanzi: '送衣服，好吗？', pinyin: 'Sòng yīfu, hǎo ma?', meaning: 'Tặng quần áo được không anh?' },
      { speaker: 'A', hanzi: '好！去哪儿买？', pinyin: 'Hǎo! Qù nǎr mǎi?', meaning: 'Được! Đi đâu mua?' },
      { speaker: 'B', hanzi: '学校旁边有一个商店。', pinyin: 'Xuéxiào pángbiān yǒu yí gè shāngdiàn.', meaning: 'Cạnh trường học có một cửa hàng.' },
      { speaker: 'A', hanzi: '现在就去吗？', pinyin: 'Xiànzài jiù qù ma?', meaning: 'Đi luôn bây giờ à?' },
      { speaker: 'B', hanzi: '好，一起去！', pinyin: 'Hǎo, yìqǐ qù!', meaning: 'Vâng, cùng đi!' },
      { speaker: 'A', hanzi: '别告诉妈妈！', pinyin: 'Bié gàosu māma!', meaning: 'Đừng nói cho mẹ biết nhé!' }
    ]
  },
  {
    key: 'lt1-lac-duong',
    icon: '🧭',
    title: 'Đi chơi bị lạc đường',
    level: 'HSK1',
    group: 'path',
    unit: 26,
    roles: { A: 'Người đi tìm', B: 'Người bị lạc' },
    lines: [
      { speaker: 'A', hanzi: '你到了吗？', pinyin: 'Nǐ dào le ma?', meaning: 'Bạn đến chưa?' },
      { speaker: 'B', hanzi: '我不知道我在哪儿。这个地方很大！', pinyin: 'Wǒ bù zhīdào wǒ zài nǎr. Zhège dìfang hěn dà!', meaning: 'Mình không biết mình đang ở đâu. Chỗ này rộng quá!' },
      { speaker: 'A', hanzi: '没关系。你旁边有什么？', pinyin: 'Méi guānxi. Nǐ pángbiān yǒu shénme?', meaning: 'Không sao. Bên cạnh bạn có gì?' },
      { speaker: 'B', hanzi: '左边有一个医院，右边有一个商店。', pinyin: 'Zuǒbian yǒu yí gè yīyuàn, yòubian yǒu yí gè shāngdiàn.', meaning: 'Bên trái có một bệnh viện, bên phải có một cửa hàng.' },
      { speaker: 'A', hanzi: '我知道了！我去找你。', pinyin: 'Wǒ zhīdào le! Wǒ qù zhǎo nǐ.', meaning: 'Mình biết rồi! Mình đi tìm bạn.' },
      { speaker: 'B', hanzi: '谢谢！慢一点儿，没关系。', pinyin: 'Xièxie! Màn yìdiǎnr, méi guānxi.', meaning: 'Cảm ơn! Cứ từ từ, không sao đâu.' },
      { speaker: 'A', hanzi: '你看，我在商店旁边。', pinyin: 'Nǐ kàn, wǒ zài shāngdiàn pángbiān.', meaning: 'Nhìn này, mình ở cạnh cửa hàng.' },
      { speaker: 'B', hanzi: '我看见你了！', pinyin: 'Wǒ kànjiàn nǐ le!', meaning: 'Mình thấy bạn rồi!' }
    ]
  },
  {
    key: 'lt1-bi-om',
    icon: '🤒',
    title: 'Bạn bị ốm',
    level: 'HSK1',
    group: 'path',
    unit: 28,
    roles: { A: 'Bạn cùng phòng', B: 'Người ốm' },
    lines: [
      { speaker: 'A', hanzi: '你怎么了？', pinyin: 'Nǐ zěnme le?', meaning: 'Bạn sao thế?' },
      { speaker: 'B', hanzi: '我病了，不想吃东西。', pinyin: 'Wǒ bìng le, bù xiǎng chī dōngxi.', meaning: 'Mình ốm rồi, không muốn ăn gì.' },
      { speaker: 'A', hanzi: '你去医院了吗？', pinyin: 'Nǐ qù yīyuàn le ma?', meaning: 'Bạn đi bệnh viện chưa?' },
      { speaker: 'B', hanzi: '没有，我想睡觉。', pinyin: 'Méiyǒu, wǒ xiǎng shuìjiào.', meaning: 'Chưa, mình muốn ngủ.' },
      { speaker: 'A', hanzi: '别睡觉，我们坐车去医院吧。', pinyin: 'Bié shuìjiào, wǒmen zuò chē qù yīyuàn ba.', meaning: 'Đừng ngủ, mình đi xe đến bệnh viện nhé.' },
      { speaker: 'B', hanzi: '好。我的手机呢？', pinyin: 'Hǎo. Wǒ de shǒujī ne?', meaning: 'Được. Điện thoại của mình đâu?' },
      { speaker: 'A', hanzi: '在桌子上。', pinyin: 'Zài zhuōzi shàng.', meaning: 'Ở trên bàn.' },
      { speaker: 'B', hanzi: '谢谢你，你真好！', pinyin: 'Xièxie nǐ, nǐ zhēn hǎo!', meaning: 'Cảm ơn bạn, bạn tốt thật!' }
    ]
  },
  {
    key: 'lt1-nha-moi',
    icon: '🏡',
    title: 'Thăm nhà mới của bạn',
    level: 'HSK1',
    group: 'path',
    unit: 30,
    roles: { A: 'Chủ nhà', B: 'Bạn' },
    lines: [
      { speaker: 'A', hanzi: '请进！这是我的新家。', pinyin: 'Qǐng jìn! Zhè shì wǒ de xīn jiā.', meaning: 'Mời vào! Đây là nhà mới của mình.' },
      { speaker: 'B', hanzi: '真大！有几个房间？', pinyin: 'Zhēn dà! Yǒu jǐ gè fángjiān?', meaning: 'Rộng thật! Có mấy phòng?' },
      { speaker: 'A', hanzi: '三个，我的房间最大。', pinyin: 'Sān gè, wǒ de fángjiān zuì dà.', meaning: 'Ba phòng, phòng mình lớn nhất.' },
      { speaker: 'B', hanzi: '这是谁的房间？', pinyin: 'Zhè shì shéi de fángjiān?', meaning: 'Đây là phòng của ai?' },
      { speaker: 'A', hanzi: '我哥哥的，他去上班了。', pinyin: 'Wǒ gēge de, tā qù shàngbān le.', meaning: 'Của anh trai mình, anh ấy đi làm rồi.' },
      { speaker: 'B', hanzi: '你家在几楼？', pinyin: 'Nǐ jiā zài jǐ lóu?', meaning: 'Nhà bạn ở tầng mấy?' },
      { speaker: 'A', hanzi: '八楼，能看见山。', pinyin: 'Bā lóu, néng kànjiàn shān.', meaning: 'Tầng tám, nhìn thấy núi đấy.' },
      { speaker: 'B', hanzi: '我非常喜欢这个地方！', pinyin: 'Wǒ fēicháng xǐhuan zhège dìfang!', meaning: 'Mình rất thích chỗ này!' }
    ]
  },
  {
    key: 'lt1-di-mua-sam',
    icon: '🏬',
    title: 'Tối nay đi trung tâm thương mại',
    level: 'HSK1',
    group: 'path',
    unit: 32,
    roles: { A: 'Chị', B: 'Em' },
    lines: [
      { speaker: 'A', hanzi: '今天晚上我们去商场，好吗？', pinyin: 'Jīntiān wǎnshang wǒmen qù shāngchǎng, hǎo ma?', meaning: 'Tối nay mình đi trung tâm thương mại nhé?' },
      { speaker: 'B', hanzi: '好！我想买衣服。', pinyin: 'Hǎo! Wǒ xiǎng mǎi yīfu.', meaning: 'Vâng! Em muốn mua quần áo.' },
      { speaker: 'A', hanzi: '商场就在图书馆旁边。', pinyin: 'Shāngchǎng jiù zài túshūguǎn pángbiān.', meaning: 'Trung tâm thương mại ở ngay cạnh thư viện.' },
      { speaker: 'B', hanzi: '晚饭呢？', pinyin: 'Wǎnfàn ne?', meaning: 'Còn bữa tối ạ?' },
      { speaker: 'A', hanzi: '晚饭也在商场吃。', pinyin: 'Wǎnfàn yě zài shāngchǎng chī.', meaning: 'Bữa tối cũng ăn ở trung tâm thương mại.' },
      { speaker: 'B', hanzi: '太好了！我的钱包呢？', pinyin: 'Tài hǎo le! Wǒ de qiánbāo ne?', meaning: 'Tuyệt quá! Ví của em đâu rồi?' },
      { speaker: 'A', hanzi: '你看，在桌子上！', pinyin: 'Nǐ kàn, zài zhuōzi shàng!', meaning: 'Nhìn kìa, ở trên bàn!' }
    ]
  },
  {
    key: 'lt1-so-thich',
    icon: '🎬',
    title: 'Sở thích, rủ đi xem phim',
    level: 'HSK1',
    group: 'path',
    unit: 35,
    roles: { A: 'Bạn A', B: 'Bạn B' },
    lines: [
      { speaker: 'A', hanzi: '你的爱好是什么？', pinyin: 'Nǐ de àihào shì shénme?', meaning: 'Sở thích của bạn là gì?' },
      { speaker: 'B', hanzi: '我喜欢看书。你呢？', pinyin: 'Wǒ xǐhuan kàn shū. Nǐ ne?', meaning: 'Mình thích đọc sách. Còn bạn?' },
      { speaker: 'A', hanzi: '我喜欢看电影。后天一起去电影院吧！', pinyin: 'Wǒ xǐhuan kàn diànyǐng. Hòutiān yìqǐ qù diànyǐngyuàn ba!', meaning: 'Mình thích xem phim. Ngày kia cùng đi rạp nhé!' },
      { speaker: 'B', hanzi: '好！几点去？', pinyin: 'Hǎo! Jǐ diǎn qù?', meaning: 'Được! Mấy giờ đi?' },
      { speaker: 'A', hanzi: '下午三点，吃了午饭就去。', pinyin: 'Xiàwǔ sān diǎn, chī le wǔfàn jiù qù.', meaning: 'Ba giờ chiều, ăn trưa xong là đi.' },
      { speaker: 'B', hanzi: '我买票。', pinyin: 'Wǒ mǎi piào.', meaning: 'Mình mua vé.' },
      { speaker: 'A', hanzi: '太好了，谢谢你！', pinyin: 'Tài hǎo le, xièxie nǐ!', meaning: 'Tuyệt quá, cảm ơn bạn!' }
    ]
  },
  {
    key: 'lt1-di-hoc-ve',
    icon: '✏️',
    title: 'Đi học về khoe mẹ',
    level: 'HSK1',
    group: 'path',
    unit: 39,
    roles: { A: 'Con', B: 'Mẹ' },
    lines: [
      { speaker: 'A', hanzi: '妈妈，我回来了！', pinyin: 'Māma, wǒ huílai le!', meaning: 'Mẹ ơi, con về rồi!' },
      { speaker: 'B', hanzi: '今天学什么了？', pinyin: 'Jīntiān xué shénme le?', meaning: 'Hôm nay con học gì?' },
      { speaker: 'A', hanzi: '学写汉字了。你看，我写错了吗？', pinyin: 'Xué xiě hànzì le. Nǐ kàn, wǒ xiě cuò le ma?', meaning: 'Con học viết chữ Hán. Mẹ xem, con có viết sai không?' },
      { speaker: 'B', hanzi: '没有，你真行！', pinyin: 'Méiyǒu, nǐ zhēn xíng!', meaning: 'Không sai, con giỏi thật!' },
      { speaker: 'A', hanzi: '明天老师教我们唱歌。', pinyin: 'Míngtiān lǎoshī jiāo wǒmen chànggē.', meaning: 'Ngày mai thầy dạy bọn con hát.' },
      { speaker: 'B', hanzi: '好！去洗手吧，晚饭好了。', pinyin: 'Hǎo! Qù xǐ shǒu ba, wǎnfàn hǎo le.', meaning: 'Hay quá! Đi rửa tay đi, cơm tối xong rồi.' },
      { speaker: 'A', hanzi: '好，我就去！', pinyin: 'Hǎo, wǒ jiù qù!', meaning: 'Vâng, con đi ngay!' }
    ]
  },
  {
    key: 'lt1-hen-choi-bong',
    icon: '🏀',
    title: 'Tan làm đi chơi bóng',
    level: 'HSK1',
    group: 'path',
    unit: 43,
    roles: { A: 'Người rủ', B: 'Bạn đang bận' },
    lines: [
      { speaker: 'A', hanzi: '你在忙吗？', pinyin: 'Nǐ zài máng ma?', meaning: 'Bạn đang bận à?' },
      { speaker: 'B', hanzi: '对不起，我正在开会。', pinyin: 'Duìbuqǐ, wǒ zhèngzài kāihuì.', meaning: 'Xin lỗi, mình đang họp.' },
      { speaker: 'A', hanzi: '没事儿，你几点下班？', pinyin: 'Méishìr, nǐ jǐ diǎn xiàbān?', meaning: 'Không sao, mấy giờ bạn tan làm?' },
      { speaker: 'B', hanzi: '五点下班。', pinyin: 'Wǔ diǎn xiàbān.', meaning: 'Năm giờ tan làm.' },
      { speaker: 'A', hanzi: '下班一起去打球，行吗？', pinyin: 'Xiàbān yìqǐ qù dǎqiú, xíng ma?', meaning: 'Tan làm cùng đi chơi bóng nhé?' },
      { speaker: 'B', hanzi: '行！我不开车，我打车去。', pinyin: 'Xíng! Wǒ bù kāichē, wǒ dǎchē qù.', meaning: 'Được! Mình không lái xe, mình bắt xe đi.' },
      { speaker: 'A', hanzi: '好，我在路口等你。', pinyin: 'Hǎo, wǒ zài lùkǒu děng nǐ.', meaning: 'Được, mình đợi bạn ở ngã tư.' },
      { speaker: 'B', hanzi: '好，晚上见！', pinyin: 'Hǎo, wǎnshang jiàn!', meaning: 'Được, tối gặp!' }
    ]
  },
  {
    key: 'lt1-chon-dien-thoai',
    icon: '📱',
    title: 'Chọn mua điện thoại',
    level: 'HSK1',
    group: 'path',
    unit: 47,
    roles: { A: 'Người bán', B: 'Người mua' },
    lines: [
      { speaker: 'A', hanzi: '这两个手机，您喜欢哪个？', pinyin: 'Zhè liǎng gè shǒujī, nín xǐhuan nǎge?', meaning: 'Hai cái điện thoại này, chị thích cái nào ạ?' },
      { speaker: 'B', hanzi: '大的很好看，就是太贵了。', pinyin: 'Dà de hěn hǎokàn, jiùshì tài guì le.', meaning: 'Cái to rất đẹp, chỉ là đắt quá.' },
      { speaker: 'A', hanzi: '小的不贵，也很好看。', pinyin: 'Xiǎo de bú guì, yě hěn hǎokàn.', meaning: 'Cái nhỏ không đắt, cũng rất đẹp ạ.' },
      { speaker: 'B', hanzi: '小的跟大的一样快吗？', pinyin: 'Xiǎo de gēn dà de yíyàng kuài ma?', meaning: 'Cái nhỏ có nhanh như cái to không?' },
      { speaker: 'A', hanzi: '一样快，都是新的。', pinyin: 'Yíyàng kuài, dōu shì xīn de.', meaning: 'Nhanh như nhau, đều là hàng mới ạ.' },
      { speaker: 'B', hanzi: '真的吗？我先看小的。', pinyin: 'Zhēnde ma? Wǒ xiān kàn xiǎo de.', meaning: 'Thật à? Tôi xem cái nhỏ trước.' },
      { speaker: 'A', hanzi: '好，您先看，不用马上买。', pinyin: 'Hǎo, nín xiān kàn, búyòng mǎshàng mǎi.', meaning: 'Vâng, chị cứ xem trước, không cần mua ngay ạ.' },
      { speaker: 'B', hanzi: '太好了，谢谢！', pinyin: 'Tài hǎo le, xièxie!', meaning: 'Tốt quá, cảm ơn!' }
    ]
  },
  {
    key: 'lt1-truoc-rap-phim',
    icon: '🍿',
    title: 'Đợi nhau trước rạp phim',
    level: 'HSK1',
    group: 'path',
    unit: 52,
    roles: { A: 'Người đang đợi', B: 'Người tới sau' },
    lines: [
      { speaker: 'A', hanzi: '你在哪儿？我在电影院门口。', pinyin: 'Nǐ zài nǎr? Wǒ zài diànyǐngyuàn ménkǒu.', meaning: 'Bạn ở đâu? Mình đang ở cửa rạp phim.' },
      { speaker: 'B', hanzi: '我在楼下，马上到！', pinyin: 'Wǒ zài lóuxià, mǎshàng dào!', meaning: 'Mình ở dưới lầu, tới ngay đây!' },
      { speaker: 'A', hanzi: '我等你半天了！', pinyin: 'Wǒ děng nǐ bàntiān le!', meaning: 'Mình đợi bạn cả buổi rồi!' },
      { speaker: 'B', hanzi: '对不起，路上车太多了。', pinyin: 'Duìbuqǐ, lùshang chē tài duō le.', meaning: 'Xin lỗi, trên đường đông xe quá.' },
      { speaker: 'A', hanzi: '没事儿，先喝口水吧。', pinyin: 'Méishìr, xiān hē kǒu shuǐ ba.', meaning: 'Không sao, uống ngụm nước đã.' },
      { speaker: 'B', hanzi: '你买票了吗？', pinyin: 'Nǐ mǎi piào le ma?', meaning: 'Bạn mua vé chưa?' },
      { speaker: 'A', hanzi: '买了。我们进去吧！', pinyin: 'Mǎi le. Wǒmen jìnqu ba!', meaning: 'Mua rồi. Mình vào thôi!' }
    ]
  },
  {
    key: 'lt1-den-nha-choi',
    icon: '🍜',
    title: 'Đến nhà bạn ăn mì',
    level: 'HSK1',
    group: 'path',
    unit: 55,
    roles: { A: 'Chủ nhà', B: 'Khách đến chơi' },
    lines: [
      { speaker: 'A', hanzi: '请进！请坐！你们喝茶吗？', pinyin: 'Qǐngjìn! Qǐngzuò! Nǐmen hē chá ma?', meaning: 'Mời vào! Mời ngồi! Các bạn uống trà không?' },
      { speaker: 'B', hanzi: '谢谢！这些水果是送给你的。', pinyin: 'Xièxie! Zhèxiē shuǐguǒ shì sòng gěi nǐ de.', meaning: 'Cảm ơn! Chỗ hoa quả này tặng bạn.' },
      { speaker: 'A', hanzi: '谢谢你们！孩子呢？', pinyin: 'Xièxie nǐmen! Háizi ne?', meaning: 'Cảm ơn các bạn! Bọn trẻ đâu?' },
      { speaker: 'B', hanzi: '他们在外边玩儿。', pinyin: 'Tāmen zài wàibian wánr.', meaning: 'Chúng đang chơi ở ngoài.' },
      { speaker: 'A', hanzi: '晚上在这儿吃面条儿，行吗？', pinyin: 'Wǎnshang zài zhèr chī miàntiáor, xíng ma?', meaning: 'Tối ở lại đây ăn mì nhé?' },
      { speaker: 'B', hanzi: '行！我帮你做。', pinyin: 'Xíng! Wǒ bāng nǐ zuò.', meaning: 'Được! Mình giúp bạn nấu.' },
      { speaker: 'A', hanzi: '不用，你们坐，一会儿就好。', pinyin: 'Búyòng, nǐmen zuò, yíhuìr jiù hǎo.', meaning: 'Không cần đâu, các bạn ngồi đi, một lát là xong.' },
      { speaker: 'B', hanzi: '你真好！下次去我家吃饭！', pinyin: 'Nǐ zhēn hǎo! Xiàcì qù wǒ jiā chīfàn!', meaning: 'Bạn tốt thật! Lần sau đến nhà mình ăn cơm nhé!' }
    ]
  }
]

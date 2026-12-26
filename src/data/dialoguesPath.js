// Hoi thoai tap noi di theo lo trinh bai hoc HSK1: moi doan gan voi mot moc bai (unit) va chi dung
// tu da hoc den het bai do, de nguoi hoc noi duoc ngay chu khong phai tra tu. Ngoai le: ten rieng,
// so ghep (一百二十万) va tu ghep ro nghia tu chu da hoc (这个, 不行, 想想, 就是).
export const PATH_DIALOGUES = [
  {
    key: 'lt1-chao-khach',
    icon: '👋',
    title: 'Chào khách, hỏi tên',
    level: 'HSK1',
    group: 'path',
    unit: 8,
    roles: { A: 'Môi giới', B: 'Khách' },
    lines: [
      { speaker: 'A', hanzi: '您好！您叫什么名字？', pinyin: 'Nín hǎo! Nín jiào shénme míngzi?', meaning: 'Chào anh! Anh tên là gì ạ?' },
      { speaker: 'B', hanzi: '我叫王明。你呢？', pinyin: 'Wǒ jiào Wáng Míng. Nǐ ne?', meaning: 'Tôi tên là Vương Minh. Còn bạn?' },
      { speaker: 'A', hanzi: '我叫李安。认识您很高兴。', pinyin: 'Wǒ jiào Lǐ Ān. Rènshi nín hěn gāoxìng.', meaning: 'Em tên là Lý An. Rất vui được quen anh.' },
      { speaker: 'B', hanzi: '我很高兴认识你。', pinyin: 'Wǒ hěn gāoxìng rènshi nǐ.', meaning: 'Tôi rất vui được quen bạn.' },
      { speaker: 'A', hanzi: '王先生，她是您女儿吗？', pinyin: 'Wáng xiānsheng, tā shì nín nǚ\'ér ma?', meaning: 'Anh Vương, cháu là con gái anh ạ?' },
      { speaker: 'B', hanzi: '是，她叫小美。', pinyin: 'Shì, tā jiào Xiǎoměi.', meaning: 'Đúng, cháu tên là Tiểu Mỹ.' },
      { speaker: 'A', hanzi: '小美，你好！', pinyin: 'Xiǎoměi, nǐ hǎo!', meaning: 'Chào cháu, Tiểu Mỹ!' }
    ]
  },
  {
    key: 'lt1-hen-gio',
    icon: '📅',
    title: 'Hẹn ngày giờ',
    level: 'HSK1',
    group: 'path',
    unit: 10,
    roles: { A: 'Môi giới', B: 'Khách' },
    lines: [
      { speaker: 'A', hanzi: '王先生，您好！您明天来吗？', pinyin: 'Wáng xiānsheng, nín hǎo! Nín míngtiān lái ma?', meaning: 'Chào anh Vương! Ngày mai anh đến không ạ?' },
      { speaker: 'B', hanzi: '明天星期几？', pinyin: 'Míngtiān xīngqī jǐ?', meaning: 'Ngày mai là thứ mấy?' },
      { speaker: 'A', hanzi: '明天星期六。', pinyin: 'Míngtiān xīngqī liù.', meaning: 'Ngày mai là thứ bảy.' },
      { speaker: 'B', hanzi: '好，我明天来。几点？', pinyin: 'Hǎo, wǒ míngtiān lái. Jǐ diǎn?', meaning: 'Được, mai tôi đến. Mấy giờ?' },
      { speaker: 'A', hanzi: '上午九点，好吗？', pinyin: 'Shàngwǔ jiǔ diǎn, hǎo ma?', meaning: 'Chín giờ sáng được không ạ?' },
      { speaker: 'B', hanzi: '上午太冷，下午三点呢？', pinyin: 'Shàngwǔ tài lěng, xiàwǔ sān diǎn ne?', meaning: 'Buổi sáng lạnh quá, ba giờ chiều thì sao?' },
      { speaker: 'A', hanzi: '好，下午三点。谢谢您！', pinyin: 'Hǎo, xiàwǔ sān diǎn. Xièxie nín!', meaning: 'Vâng, ba giờ chiều. Cảm ơn anh!' },
      { speaker: 'B', hanzi: '不客气，再见！', pinyin: 'Bú kèqi, zàijiàn!', meaning: 'Không có gì, tạm biệt!' }
    ]
  },
  {
    key: 'lt1-moi-khach-uong-tra',
    icon: '🍵',
    title: 'Mời khách uống trà',
    level: 'HSK1',
    group: 'path',
    unit: 12,
    roles: { A: 'Môi giới', B: 'Khách' },
    lines: [
      { speaker: 'A', hanzi: '您好！请坐！', pinyin: 'Nín hǎo! Qǐng zuò!', meaning: 'Chào chị! Mời chị ngồi!' },
      { speaker: 'B', hanzi: '谢谢！', pinyin: 'Xièxie!', meaning: 'Cảm ơn!' },
      { speaker: 'A', hanzi: '您喝什么？喝茶吗？', pinyin: 'Nín hē shénme? Hē chá ma?', meaning: 'Chị uống gì ạ? Uống trà nhé?' },
      { speaker: 'B', hanzi: '好，喝茶。茶很热吗？', pinyin: 'Hǎo, hē chá. Chá hěn rè ma?', meaning: 'Được, uống trà. Trà nóng lắm không?' },
      { speaker: 'A', hanzi: '很热。您吃水果吗？', pinyin: 'Hěn rè. Nín chī shuǐguǒ ma?', meaning: 'Nóng lắm ạ. Chị ăn hoa quả không?' },
      { speaker: 'B', hanzi: '好，谢谢。水果很好吃！', pinyin: 'Hǎo, xièxie. Shuǐguǒ hěn hǎochī!', meaning: 'Được, cảm ơn. Hoa quả ngon lắm!' }
    ]
  },
  {
    key: 'lt1-hoi-gia-dinh',
    icon: '👨‍👩‍👧',
    title: 'Hỏi thăm công việc, gia đình',
    level: 'HSK1',
    group: 'path',
    unit: 16,
    roles: { A: 'Môi giới', B: 'Khách' },
    lines: [
      { speaker: 'A', hanzi: '王先生，您是中国人吗？', pinyin: 'Wáng xiānsheng, nín shì Zhōngguó rén ma?', meaning: 'Anh Vương, anh là người Trung Quốc ạ?' },
      { speaker: 'B', hanzi: '是。你的汉语很好！', pinyin: 'Shì. Nǐ de Hànyǔ hěn hǎo!', meaning: 'Đúng. Tiếng Trung của bạn tốt lắm!' },
      { speaker: 'A', hanzi: '谢谢！我是越南人，我在学习汉语。', pinyin: 'Xièxie! Wǒ shì Yuènán rén, wǒ zài xuéxí Hànyǔ.', meaning: 'Cảm ơn anh! Em là người Việt Nam, em đang học tiếng Trung.' },
      { speaker: 'B', hanzi: '不客气。我在医院工作。', pinyin: 'Bú kèqi. Wǒ zài yīyuàn gōngzuò.', meaning: 'Không có gì. Tôi làm việc ở bệnh viện.' },
      { speaker: 'A', hanzi: '您是医生吗？', pinyin: 'Nín shì yīshēng ma?', meaning: 'Anh là bác sĩ ạ?' },
      { speaker: 'B', hanzi: '是，我是医生。', pinyin: 'Shì, wǒ shì yīshēng.', meaning: 'Đúng, tôi là bác sĩ.' },
      { speaker: 'A', hanzi: '您家有几个人？', pinyin: 'Nín jiā yǒu jǐ gè rén?', meaning: 'Nhà anh có mấy người ạ?' },
      { speaker: 'B', hanzi: '四个人：我、妈妈、儿子和女儿。', pinyin: 'Sì gè rén: wǒ, māma, érzi hé nǚ\'ér.', meaning: 'Bốn người: tôi, mẹ, con trai và con gái.' }
    ]
  },
  {
    key: 'lt1-mua-do',
    icon: '🛍️',
    title: 'Mua quà tặng khách',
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
    key: 'lt1-khach-den-tre',
    icon: '☔',
    title: 'Khách đến trễ',
    level: 'HSK1',
    group: 'path',
    unit: 21,
    roles: { A: 'Môi giới', B: 'Khách' },
    lines: [
      { speaker: 'A', hanzi: '王先生，您现在在哪儿？', pinyin: 'Wáng xiānsheng, nín xiànzài zài nǎr?', meaning: 'Anh Vương, bây giờ anh ở đâu ạ?' },
      { speaker: 'B', hanzi: '对不起，我还在家。', pinyin: 'Duìbuqǐ, wǒ hái zài jiā.', meaning: 'Xin lỗi, tôi vẫn ở nhà.' },
      { speaker: 'A', hanzi: '没关系。您几点来？', pinyin: 'Méi guānxi. Nín jǐ diǎn lái?', meaning: 'Không sao ạ. Mấy giờ anh đến?' },
      { speaker: 'B', hanzi: '我十点来，好吗？', pinyin: 'Wǒ shí diǎn lái, hǎo ma?', meaning: 'Mười giờ tôi đến, được không?' },
      { speaker: 'A', hanzi: '好。今天下雨，非常冷，您别穿太少。', pinyin: 'Hǎo. Jīntiān xiàyǔ, fēicháng lěng, nín bié chuān tài shǎo.', meaning: 'Vâng. Hôm nay mưa, lạnh lắm, anh đừng mặc ít quá.' },
      { speaker: 'B', hanzi: '谢谢！你在做什么？', pinyin: 'Xièxie! Nǐ zài zuò shénme?', meaning: 'Cảm ơn! Bạn đang làm gì đấy?' },
      { speaker: 'A', hanzi: '我正在喝茶。您来了，我们一起喝！', pinyin: 'Wǒ zhèngzài hē chá. Nín lái le, wǒmen yìqǐ hē!', meaning: 'Em đang uống trà. Anh đến rồi mình cùng uống!' }
    ]
  },
  {
    key: 'lt1-gioi-thieu-dong-nghiep',
    icon: '🤝',
    title: 'Giới thiệu đồng nghiệp',
    level: 'HSK1',
    group: 'path',
    unit: 23,
    roles: { A: 'Môi giới', B: 'Khách' },
    lines: [
      { speaker: 'A', hanzi: '王小姐，我给您介绍一个人。', pinyin: 'Wáng xiǎojiě, wǒ gěi nín jièshào yí gè rén.', meaning: 'Chị Vương, em giới thiệu với chị một người.' },
      { speaker: 'B', hanzi: '好，他是谁？', pinyin: 'Hǎo, tā shì shéi?', meaning: 'Được, anh ấy là ai?' },
      { speaker: 'A', hanzi: '他是李先生，我们在一起工作。', pinyin: 'Tā shì Lǐ xiānsheng, wǒmen zài yìqǐ gōngzuò.', meaning: 'Anh ấy là anh Lý, bọn em làm việc cùng nhau.' },
      { speaker: 'B', hanzi: '李先生，您好！很高兴认识您。', pinyin: 'Lǐ xiānsheng, nín hǎo! Hěn gāoxìng rènshi nín.', meaning: 'Chào anh Lý! Rất vui được quen anh.' },
      { speaker: 'A', hanzi: '您想买什么，就问他。', pinyin: 'Nín xiǎng mǎi shénme, jiù wèn tā.', meaning: 'Chị muốn mua gì thì cứ hỏi anh ấy ạ.' },
      { speaker: 'B', hanzi: '好。商店在哪儿？', pinyin: 'Hǎo. Shāngdiàn zài nǎr?', meaning: 'Vâng. Cửa hàng ở đâu ạ?' },
      { speaker: 'A', hanzi: '商店在右边，学校在左边。', pinyin: 'Shāngdiàn zài yòubian, xuéxiào zài zuǒbian.', meaning: 'Cửa hàng ở bên phải, trường học ở bên trái ạ.' }
    ]
  },
  {
    key: 'lt1-khach-lac-duong',
    icon: '🧭',
    title: 'Khách bị lạc đường',
    level: 'HSK1',
    group: 'path',
    unit: 26,
    roles: { A: 'Môi giới', B: 'Khách' },
    lines: [
      { speaker: 'A', hanzi: '王先生，您到了吗？', pinyin: 'Wáng xiānsheng, nín dào le ma?', meaning: 'Anh Vương, anh đến chưa ạ?' },
      { speaker: 'B', hanzi: '我不知道我在哪儿。这个地方很大！', pinyin: 'Wǒ bù zhīdào wǒ zài nǎr. Zhège dìfang hěn dà!', meaning: 'Tôi không biết mình đang ở đâu. Chỗ này rộng quá!' },
      { speaker: 'A', hanzi: '没关系。您旁边有什么？', pinyin: 'Méi guānxi. Nín pángbiān yǒu shénme?', meaning: 'Không sao ạ. Bên cạnh anh có gì?' },
      { speaker: 'B', hanzi: '左边有一个医院，右边有一个商店。', pinyin: 'Zuǒbian yǒu yí gè yīyuàn, yòubian yǒu yí gè shāngdiàn.', meaning: 'Bên trái có một bệnh viện, bên phải có một cửa hàng.' },
      { speaker: 'A', hanzi: '我知道了！我去找您。', pinyin: 'Wǒ zhīdào le! Wǒ qù zhǎo nín.', meaning: 'Em biết rồi! Em đi tìm anh.' },
      { speaker: 'B', hanzi: '谢谢！慢一点儿，我不忙。', pinyin: 'Xièxie! Màn yìdiǎnr, wǒ bù máng.', meaning: 'Cảm ơn! Cứ từ từ, tôi không bận.' },
      { speaker: 'A', hanzi: '您看，我在商店旁边。', pinyin: 'Nín kàn, wǒ zài shāngdiàn pángbiān.', meaning: 'Anh nhìn xem, em ở cạnh cửa hàng này.' },
      { speaker: 'B', hanzi: '我看见你了！', pinyin: 'Wǒ kànjiàn nǐ le!', meaning: 'Tôi thấy bạn rồi!' }
    ]
  },
  {
    key: 'lt1-khach-muon-mua-nha',
    icon: '🏠',
    title: 'Khách muốn mua nhà',
    level: 'HSK1',
    group: 'path',
    unit: 28,
    roles: { A: 'Môi giới', B: 'Khách' },
    lines: [
      { speaker: 'A', hanzi: '您好！您想买房子吗？', pinyin: 'Nín hǎo! Nín xiǎng mǎi fángzi ma?', meaning: 'Chào chị! Chị muốn mua nhà ạ?' },
      { speaker: 'B', hanzi: '是，我想买一个房子。', pinyin: 'Shì, wǒ xiǎng mǎi yí gè fángzi.', meaning: 'Đúng, tôi muốn mua một căn nhà.' },
      { speaker: 'A', hanzi: '几个人住？', pinyin: 'Jǐ gè rén zhù?', meaning: 'Mấy người ở ạ?' },
      { speaker: 'B', hanzi: '四个人：我、妈妈和两个孩子。', pinyin: 'Sì gè rén: wǒ, māma hé liǎng gè háizi.', meaning: 'Bốn người: tôi, mẹ và hai đứa con.' },
      { speaker: 'A', hanzi: '您想买大一点儿的房子吗？', pinyin: 'Nín xiǎng mǎi dà yìdiǎnr de fángzi ma?', meaning: 'Chị muốn mua căn rộng một chút không ạ?' },
      { speaker: 'B', hanzi: '想，也要新一点儿的。', pinyin: 'Xiǎng, yě yào xīn yìdiǎnr de.', meaning: 'Có, cũng cần mới một chút.' },
      { speaker: 'A', hanzi: '好，我知道了。我给您找。', pinyin: 'Hǎo, wǒ zhīdào le. Wǒ gěi nín zhǎo.', meaning: 'Vâng, em biết rồi. Em tìm cho chị.' },
      { speaker: 'B', hanzi: '谢谢你！', pinyin: 'Xièxie nǐ!', meaning: 'Cảm ơn bạn!' }
    ]
  },
  {
    key: 'lt1-hoi-phong',
    icon: '🚪',
    title: 'Nhà có mấy phòng',
    level: 'HSK1',
    group: 'path',
    unit: 30,
    roles: { A: 'Môi giới', B: 'Khách' },
    lines: [
      { speaker: 'A', hanzi: '王先生，这个房子有三个房间。', pinyin: 'Wáng xiānsheng, zhège fángzi yǒu sān gè fángjiān.', meaning: 'Anh Vương, căn nhà này có ba phòng.' },
      { speaker: 'B', hanzi: '太好了！房间大吗？', pinyin: 'Tài hǎo le! Fángjiān dà ma?', meaning: 'Tốt quá! Phòng có rộng không?' },
      { speaker: 'A', hanzi: '一个很大，两个小一点儿。', pinyin: 'Yí gè hěn dà, liǎng gè xiǎo yìdiǎnr.', meaning: 'Một phòng rất rộng, hai phòng nhỏ hơn một chút.' },
      { speaker: 'B', hanzi: '在几楼？', pinyin: 'Zài jǐ lóu?', meaning: 'Ở tầng mấy?' },
      { speaker: 'A', hanzi: '在八楼，能看见山。', pinyin: 'Zài bā lóu, néng kànjiàn shān.', meaning: 'Ở tầng tám, nhìn thấy núi ạ.' },
      { speaker: 'B', hanzi: '真好！旁边有学校吗？', pinyin: 'Zhēn hǎo! Pángbiān yǒu xuéxiào ma?', meaning: 'Thích thật! Bên cạnh có trường học không?' },
      { speaker: 'A', hanzi: '有，学校和医院都在旁边。', pinyin: 'Yǒu, xuéxiào hé yīyuàn dōu zài pángbiān.', meaning: 'Có ạ, trường học và bệnh viện đều ở ngay cạnh.' },
      { speaker: 'B', hanzi: '我的家人也想看，我们明天再来，好吗？', pinyin: 'Wǒ de jiārén yě xiǎng kàn, wǒmen míngtiān zài lái, hǎo ma?', meaning: 'Người nhà tôi cũng muốn xem, mai chúng tôi lại đến nhé?' }
    ]
  },
  {
    key: 'lt1-quanh-nha',
    icon: '🏬',
    title: 'Quanh nhà có gì',
    level: 'HSK1',
    group: 'path',
    unit: 32,
    roles: { A: 'Môi giới', B: 'Khách' },
    lines: [
      { speaker: 'A', hanzi: '这个地方非常好，旁边有商场和图书馆。', pinyin: 'Zhège dìfang fēicháng hǎo, pángbiān yǒu shāngchǎng hé túshūguǎn.', meaning: 'Chỗ này rất tốt, bên cạnh có trung tâm thương mại và thư viện.' },
      { speaker: 'B', hanzi: '有小学吗？我儿子七岁了。', pinyin: 'Yǒu xiǎoxué ma? Wǒ érzi qī suì le.', meaning: 'Có trường tiểu học không? Con trai tôi bảy tuổi rồi.' },
      { speaker: 'A', hanzi: '有，就在图书馆旁边。', pinyin: 'Yǒu, jiù zài túshūguǎn pángbiān.', meaning: 'Có ạ, ngay cạnh thư viện.' },
      { speaker: 'B', hanzi: '太好了！火车站呢？', pinyin: 'Tài hǎo le! Huǒchē zhàn ne?', meaning: 'Tốt quá! Còn ga tàu hỏa?' },
      { speaker: 'A', hanzi: '坐车去要一个小时。', pinyin: 'Zuò chē qù yào yí gè xiǎoshí.', meaning: 'Đi xe mất một tiếng ạ.' },
      { speaker: 'B', hanzi: '没关系，我有车。', pinyin: 'Méi guānxi, wǒ yǒu chē.', meaning: 'Không sao, tôi có xe.' },
      { speaker: 'A', hanzi: '我们去看房子吧！', pinyin: 'Wǒmen qù kàn fángzi ba!', meaning: 'Mình đi xem nhà nhé!' },
      { speaker: 'B', hanzi: '好，一起去！', pinyin: 'Hǎo, yìqǐ qù!', meaning: 'Được, cùng đi!' }
    ]
  },
  {
    key: 'lt1-dan-xem-nha',
    icon: '🛋️',
    title: 'Dẫn khách xem trong nhà',
    level: 'HSK1',
    group: 'path',
    unit: 35,
    roles: { A: 'Môi giới', B: 'Khách' },
    lines: [
      { speaker: 'A', hanzi: '请进！这是新房子。', pinyin: 'Qǐng jìn! Zhè shì xīn fángzi.', meaning: 'Mời anh vào! Đây là nhà mới ạ.' },
      { speaker: 'B', hanzi: '真大！电视机和床都有！', pinyin: 'Zhēn dà! Diànshìjī hé chuáng dōu yǒu!', meaning: 'Rộng thật! Ti vi và giường đều có cả!' },
      { speaker: 'A', hanzi: '都是新的。', pinyin: 'Dōu shì xīn de.', meaning: 'Đều là đồ mới ạ.' },
      { speaker: 'B', hanzi: '洗手间在哪儿？', pinyin: 'Xǐshǒujiān zài nǎr?', meaning: 'Nhà vệ sinh ở đâu?' },
      { speaker: 'A', hanzi: '在右边。房子里有两个洗手间。', pinyin: 'Zài yòubian. Fángzi lǐ yǒu liǎng gè xǐshǒujiān.', meaning: 'Ở bên phải ạ. Trong nhà có hai nhà vệ sinh.' },
      { speaker: 'B', hanzi: '车站呢？', pinyin: 'Chēzhàn ne?', meaning: 'Còn bến xe?' },
      { speaker: 'A', hanzi: '就在马路旁边，路口还有一个书店。', pinyin: 'Jiù zài mǎlù pángbiān, lùkǒu hái yǒu yí gè shūdiàn.', meaning: 'Ngay cạnh đường lớn ạ, ở ngã tư còn có một hiệu sách.' },
      { speaker: 'B', hanzi: '我很喜欢！后天我和家人再来看。', pinyin: 'Wǒ hěn xǐhuan! Hòutiān wǒ hé jiārén zài lái kàn.', meaning: 'Tôi rất thích! Ngày kia tôi và người nhà lại đến xem.' }
    ]
  },
  {
    key: 'lt1-noi-gia',
    icon: '💰',
    title: 'Nói chuyện giá nhà',
    level: 'HSK1',
    group: 'path',
    unit: 39,
    roles: { A: 'Môi giới', B: 'Khách' },
    lines: [
      { speaker: 'A', hanzi: '王小姐，您喜欢这个房子吗？', pinyin: 'Wáng xiǎojiě, nín xǐhuan zhège fángzi ma?', meaning: 'Chị Vương, chị có thích căn nhà này không ạ?' },
      { speaker: 'B', hanzi: '很喜欢，就是太贵了。', pinyin: 'Hěn xǐhuan, jiùshì tài guì le.', meaning: 'Rất thích, chỉ là đắt quá.' },
      { speaker: 'A', hanzi: '您想用多少钱买？', pinyin: 'Nín xiǎng yòng duōshao qián mǎi?', meaning: 'Chị muốn mua với giá bao nhiêu ạ?' },
      { speaker: 'B', hanzi: '一百万，行吗？', pinyin: 'Yìbǎi wàn, xíng ma?', meaning: 'Một triệu tệ được không?' },
      { speaker: 'A', hanzi: '对不起，一百万不行。一百二十万呢？', pinyin: 'Duìbuqǐ, yìbǎi wàn bùxíng. Yìbǎi èrshí wàn ne?', meaning: 'Xin lỗi chị, một triệu không được ạ. Một triệu hai thì sao?' },
      { speaker: 'B', hanzi: '我回家想想，明天告诉你。', pinyin: 'Wǒ huíjiā xiǎngxiang, míngtiān gàosu nǐ.', meaning: 'Tôi về nhà nghĩ xem, mai tôi báo bạn.' },
      { speaker: 'A', hanzi: '好，我等您的电话。', pinyin: 'Hǎo, wǒ děng nín de diànhuà.', meaning: 'Vâng, em chờ điện thoại của chị.' }
    ]
  },
  {
    key: 'lt1-goi-khach-ban',
    icon: '📞',
    title: 'Gọi khách đang họp',
    level: 'HSK1',
    group: 'path',
    unit: 43,
    roles: { A: 'Môi giới', B: 'Khách' },
    lines: [
      { speaker: 'A', hanzi: '您好！请问是李小姐吗？', pinyin: 'Nín hǎo! Qǐngwèn shì Lǐ xiǎojiě ma?', meaning: 'Xin chào! Xin hỏi có phải chị Lý không ạ?' },
      { speaker: 'B', hanzi: '是我。对不起，我正在开会。', pinyin: 'Shì wǒ. Duìbuqǐ, wǒ zhèngzài kāihuì.', meaning: 'Tôi đây. Xin lỗi, tôi đang họp.' },
      { speaker: 'A', hanzi: '没事儿，您几点下班？', pinyin: 'Méishìr, nín jǐ diǎn xiàbān?', meaning: 'Không sao ạ, mấy giờ chị tan làm?' },
      { speaker: 'B', hanzi: '五点下班。', pinyin: 'Wǔ diǎn xiàbān.', meaning: 'Năm giờ tan làm.' },
      { speaker: 'A', hanzi: '我们六点见面，行吗？', pinyin: 'Wǒmen liù diǎn jiànmiàn, xíng ma?', meaning: 'Sáu giờ mình gặp nhau được không ạ?' },
      { speaker: 'B', hanzi: '行。我不开车，我打车去。', pinyin: 'Xíng. Wǒ bù kāichē, wǒ dǎchē qù.', meaning: 'Được. Tôi không lái xe, tôi bắt xe đi.' },
      { speaker: 'A', hanzi: '好，我在路口等您。', pinyin: 'Hǎo, wǒ zài lùkǒu děng nín.', meaning: 'Vâng, em đợi chị ở ngã tư.' },
      { speaker: 'B', hanzi: '好，晚上见！', pinyin: 'Hǎo, wǎnshang jiàn!', meaning: 'Được, tối gặp!' }
    ]
  },
  {
    key: 'lt1-so-sanh-hai-can',
    icon: '⚖️',
    title: 'So sánh hai căn nhà',
    level: 'HSK1',
    group: 'path',
    unit: 47,
    roles: { A: 'Môi giới', B: 'Khách' },
    lines: [
      { speaker: 'A', hanzi: '这两个房子，您喜欢哪个？', pinyin: 'Zhè liǎng gè fángzi, nín xǐhuan nǎge?', meaning: 'Hai căn nhà này, chị thích căn nào ạ?' },
      { speaker: 'B', hanzi: '大的很好看，就是太远了。', pinyin: 'Dà de hěn hǎokàn, jiùshì tài yuǎn le.', meaning: 'Căn lớn rất đẹp, chỉ là xa quá.' },
      { speaker: 'A', hanzi: '小的不远，也很干净。', pinyin: 'Xiǎo de bù yuǎn, yě hěn gānjìng.', meaning: 'Căn nhỏ không xa, cũng rất sạch sẽ ạ.' },
      { speaker: 'B', hanzi: '小的跟大的一样贵吗？', pinyin: 'Xiǎo de gēn dà de yíyàng guì ma?', meaning: 'Căn nhỏ có đắt như căn lớn không?' },
      { speaker: 'A', hanzi: '不一样。小的九十万，大的一百二十万。', pinyin: 'Bù yíyàng. Xiǎo de jiǔshí wàn, dà de yìbǎi èrshí wàn.', meaning: 'Không ạ. Căn nhỏ chín trăm nghìn tệ, căn lớn một triệu hai.' },
      { speaker: 'B', hanzi: '真的吗？我先看小的。', pinyin: 'Zhēnde ma? Wǒ xiān kàn xiǎo de.', meaning: 'Thật à? Vậy tôi xem căn nhỏ trước.' },
      { speaker: 'A', hanzi: '好，您不用开车，坐我的车吧。', pinyin: 'Hǎo, nín búyòng kāichē, zuò wǒ de chē ba.', meaning: 'Vâng, chị không cần lái xe đâu, đi xe của em nhé.' },
      { speaker: 'B', hanzi: '太好了，谢谢！', pinyin: 'Tài hǎo le, xièxie!', meaning: 'Tốt quá, cảm ơn!' }
    ]
  },
  {
    key: 'lt1-hoi-chung-quanh',
    icon: '🏙️',
    title: 'Mở cửa mời khách vào xem',
    level: 'HSK1',
    group: 'path',
    unit: 52,
    roles: { A: 'Môi giới', B: 'Khách' },
    lines: [
      { speaker: 'A', hanzi: '王先生，您等一会儿，我去开门。', pinyin: 'Wáng xiānsheng, nín děng yíhuìr, wǒ qù kāi mén.', meaning: 'Anh Vương, anh đợi một lát, em đi mở cửa.' },
      { speaker: 'B', hanzi: '好。这个楼很新！', pinyin: 'Hǎo. Zhège lóu hěn xīn!', meaning: 'Được. Tòa nhà này mới quá!' },
      { speaker: 'A', hanzi: '是今年的新楼。请进！', pinyin: 'Shì jīnnián de xīn lóu. Qǐng jìn!', meaning: 'Tòa mới năm nay ạ. Mời anh vào!' },
      { speaker: 'B', hanzi: '房间很干净。外边是什么？', pinyin: 'Fángjiān hěn gānjìng. Wàibian shì shénme?', meaning: 'Phòng rất sạch. Bên ngoài là gì?' },
      { speaker: 'A', hanzi: '南边是学校，北边是医院，楼下有商店。', pinyin: 'Nánbian shì xuéxiào, běibian shì yīyuàn, lóuxià yǒu shāngdiàn.', meaning: 'Phía nam là trường học, phía bắc là bệnh viện, dưới lầu có cửa hàng.' },
      { speaker: 'B', hanzi: '路上车多吗？', pinyin: 'Lùshang chē duō ma?', meaning: 'Trên đường xe có nhiều không?' },
      { speaker: 'A', hanzi: '白天有一些，晚上很少。', pinyin: 'Báitiān yǒu yìxiē, wǎnshang hěn shǎo.', meaning: 'Ban ngày có một ít, buổi tối rất ít ạ.' },
      { speaker: 'B', hanzi: '好，我给家里打个电话。', pinyin: 'Hǎo, wǒ gěi jiālǐ dǎ gè diànhuà.', meaning: 'Được, để tôi gọi điện về nhà.' }
    ]
  },
  {
    key: 'lt1-tham-khach-cu',
    icon: '🎁',
    title: 'Đến thăm khách đã mua nhà',
    level: 'HSK1',
    group: 'path',
    unit: 55,
    roles: { A: 'Môi giới', B: 'Khách' },
    lines: [
      { speaker: 'A', hanzi: '王先生，你们喜欢新家吗？', pinyin: 'Wáng xiānsheng, nǐmen xǐhuan xīn jiā ma?', meaning: 'Anh Vương, gia đình mình có thích nhà mới không ạ?' },
      { speaker: 'B', hanzi: '非常喜欢！请坐，请喝茶！', pinyin: 'Fēicháng xǐhuan! Qǐngzuò, qǐng hē chá!', meaning: 'Rất thích! Mời bạn ngồi, mời uống trà!' },
      { speaker: 'A', hanzi: '谢谢！孩子上学远吗？', pinyin: 'Xièxie! Háizi shàngxué yuǎn ma?', meaning: 'Cảm ơn anh! Cháu đi học có xa không ạ?' },
      { speaker: 'B', hanzi: '不远，走路就能到。', pinyin: 'Bù yuǎn, zǒulù jiù néng dào.', meaning: 'Không xa, đi bộ là tới.' },
      { speaker: 'A', hanzi: '太好了！这些水果是送给你们的。', pinyin: 'Tài hǎo le! Zhèxiē shuǐguǒ shì sòng gěi nǐmen de.', meaning: 'Tốt quá! Chỗ hoa quả này là em biếu gia đình ạ.' },
      { speaker: 'B', hanzi: '谢谢，你真好！', pinyin: 'Xièxie, nǐ zhēn hǎo!', meaning: 'Cảm ơn, bạn tốt quá!' },
      { speaker: 'A', hanzi: '不客气。有事就给我打电话。', pinyin: 'Bú kèqi. Yǒu shì jiù gěi wǒ dǎ diànhuà.', meaning: 'Không có gì ạ. Có việc gì anh cứ gọi cho em.' },
      { speaker: 'B', hanzi: '好！我朋友也想买房子，我给你介绍！', pinyin: 'Hǎo! Wǒ péngyou yě xiǎng mǎi fángzi, wǒ gěi nǐ jièshào!', meaning: 'Được! Bạn tôi cũng muốn mua nhà, tôi giới thiệu cho bạn!' }
    ]
  }
]

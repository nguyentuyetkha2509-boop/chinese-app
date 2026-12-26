// Hoi thoai nghe moi gioi tu de den kho (HSK2-5), noi vao dialogues.js. Moi truong co hai vai de
// dong vai (roles). Tu nha dat khong co trong HSK (押金, 房产证, 首付...) van dung vi nghe can.
// Thu tuc vay va thue thi noi chung chung, khong dua con so vi moi noi va moi nam mot khac.
export const BROKER_DIALOGUES = [
  {
    key: 'bds-hen-xem-nha',
    icon: '📞',
    title: 'Gọi điện hẹn xem nhà',
    level: 'HSK2',
    group: 'realestate',
    roles: { A: 'Môi giới', B: 'Khách' },
    me: 'A',
    lines: [
      { speaker: 'A', hanzi: '喂，您好！请问是王先生吗？', pinyin: 'Wéi, nín hǎo! Qǐngwèn shì Wáng xiānsheng ma?', meaning: 'Alo, chào anh! Xin hỏi có phải anh Vương không ạ?' },
      { speaker: 'B', hanzi: '是我。你是哪位？', pinyin: 'Shì wǒ. Nǐ shì nǎ wèi?', meaning: 'Tôi đây. Bạn là ai?' },
      { speaker: 'A', hanzi: '我是房产公司的小李。您是不是想找房子？', pinyin: 'Wǒ shì fángchǎn gōngsī de Xiǎo Lǐ. Nín shì bu shì xiǎng zhǎo fángzi?', meaning: 'Em là Tiểu Lý ở công ty nhà đất. Có phải anh đang muốn tìm nhà không ạ?' },
      { speaker: 'B', hanzi: '对，我想找一个离公司近的房子。', pinyin: 'Duì, wǒ xiǎng zhǎo yí gè lí gōngsī jìn de fángzi.', meaning: 'Đúng rồi, tôi muốn tìm một căn gần công ty.' },
      { speaker: 'A', hanzi: '我们有一套很不错的房子。您星期六有时间吗？', pinyin: 'Wǒmen yǒu yí tào hěn búcuò de fángzi. Nín xīngqīliù yǒu shíjiān ma?', meaning: 'Bên em có một căn rất ổn. Thứ bảy anh có thời gian không ạ?' },
      { speaker: 'B', hanzi: '星期六上午可以。几点见面？', pinyin: 'Xīngqīliù shàngwǔ kěyǐ. Jǐ diǎn jiànmiàn?', meaning: 'Sáng thứ bảy được. Mấy giờ gặp?' },
      { speaker: 'A', hanzi: '上午十点，我在小区门口等您，好吗？', pinyin: 'Shàngwǔ shí diǎn, wǒ zài xiǎoqū ménkǒu děng nín, hǎo ma?', meaning: 'Mười giờ sáng, em đợi anh ở cổng khu nhà nhé?' },
      { speaker: 'B', hanzi: '好的，星期六见！', pinyin: 'Hǎo de, xīngqīliù jiàn!', meaning: 'Được, hẹn thứ bảy!' }
    ]
  },
  {
    key: 'bds-hoi-nhu-cau-thue',
    icon: '📝',
    title: 'Hỏi khách muốn thuê nhà thế nào',
    level: 'HSK2',
    group: 'realestate',
    roles: { A: 'Môi giới', B: 'Khách' },
    me: 'A',
    lines: [
      { speaker: 'A', hanzi: '您好，请坐！您想买房子还是租房子？', pinyin: 'Nín hǎo, qǐng zuò! Nín xiǎng mǎi fángzi háishi zū fángzi?', meaning: 'Chào chị, mời chị ngồi! Chị muốn mua nhà hay thuê nhà ạ?' },
      { speaker: 'B', hanzi: '我想租房子。', pinyin: 'Wǒ xiǎng zū fángzi.', meaning: 'Tôi muốn thuê nhà.' },
      { speaker: 'A', hanzi: '好的。几个人住？', pinyin: 'Hǎo de. Jǐ gè rén zhù?', meaning: 'Vâng. Nhà mình mấy người ở ạ?' },
      { speaker: 'B', hanzi: '三个人，我、我丈夫和孩子。', pinyin: 'Sān gè rén, wǒ, wǒ zhàngfu hé háizi.', meaning: 'Ba người: tôi, chồng tôi và con.' },
      { speaker: 'A', hanzi: '那您要两个房间的，对吗？', pinyin: 'Nà nín yào liǎng gè fángjiān de, duì ma?', meaning: 'Vậy chị cần căn hai phòng, đúng không ạ?' },
      { speaker: 'B', hanzi: '对。最好离学校近一点儿，孩子要上学。', pinyin: 'Duì. Zuìhǎo lí xuéxiào jìn yìdiǎnr, háizi yào shàngxué.', meaning: 'Đúng. Tốt nhất là gần trường một chút, cháu còn đi học.' },
      { speaker: 'A', hanzi: '没问题。您想什么时候住进去？', pinyin: 'Méi wèntí. Nín xiǎng shénme shíhou zhù jìnqu?', meaning: 'Không vấn đề gì. Chị muốn khi nào dọn vào ở ạ?' },
      { speaker: 'B', hanzi: '下个月。房子不要太贵。', pinyin: 'Xià ge yuè. Fángzi búyào tài guì.', meaning: 'Tháng sau. Nhà đừng đắt quá nhé.' },
      { speaker: 'A', hanzi: '我知道了。我找到好房子就给您打电话。', pinyin: 'Wǒ zhīdào le. Wǒ zhǎodào hǎo fángzi jiù gěi nín dǎ diànhuà.', meaning: 'Em hiểu rồi. Tìm được căn tốt em sẽ gọi cho chị ngay.' }
    ]
  },
  {
    key: 'bds-chi-duong',
    icon: '🧭',
    title: 'Chỉ đường cho khách tới xem nhà',
    level: 'HSK2',
    group: 'realestate',
    roles: { A: 'Môi giới', B: 'Khách' },
    me: 'A',
    lines: [
      { speaker: 'B', hanzi: '喂，小李，我到地铁站了。怎么走？', pinyin: 'Wéi, Xiǎo Lǐ, wǒ dào dìtiězhàn le. Zěnme zǒu?', meaning: 'Alo, Tiểu Lý, tôi tới ga tàu điện ngầm rồi. Đi thế nào?' },
      { speaker: 'A', hanzi: '您从二号出口出来，往右走。', pinyin: 'Nín cóng èr hào chūkǒu chūlai, wǎng yòu zǒu.', meaning: 'Anh ra cửa số hai rồi đi về bên phải ạ.' },
      { speaker: 'B', hanzi: '右边有一个超市，对吗？', pinyin: 'Yòubian yǒu yí gè chāoshì, duì ma?', meaning: 'Bên phải có một siêu thị, đúng không?' },
      { speaker: 'A', hanzi: '对，走过超市，您会看到一个路口。', pinyin: 'Duì, zǒuguò chāoshì, nín huì kàndào yí gè lùkǒu.', meaning: 'Đúng ạ, đi qua siêu thị anh sẽ thấy một ngã tư.' },
      { speaker: 'B', hanzi: '到了路口以后呢？', pinyin: 'Dào le lùkǒu yǐhòu ne?', meaning: 'Tới ngã tư rồi sao nữa?' },
      { speaker: 'A', hanzi: '往左走，五分钟就到了。我在大门旁边等您。', pinyin: 'Wǎng zuǒ zǒu, wǔ fēnzhōng jiù dào le. Wǒ zài dàmén pángbiān děng nín.', meaning: 'Rẽ trái, năm phút là tới. Em đợi anh cạnh cổng chính.' },
      { speaker: 'B', hanzi: '好，我看见你了！', pinyin: 'Hǎo, wǒ kànjiàn nǐ le!', meaning: 'Được, tôi thấy bạn rồi!' },
      { speaker: 'A', hanzi: '您走路累了吧？先喝点儿水，我们再上楼。', pinyin: 'Nín zǒulù lèi le ba? Xiān hē diǎnr shuǐ, wǒmen zài shàng lóu.', meaning: 'Anh đi bộ mệt rồi nhỉ? Uống chút nước đã rồi mình lên lầu.' }
    ]
  },
  {
    key: 'bds-dan-xem-can-ho',
    icon: '🏠',
    title: 'Dẫn khách xem căn hộ',
    level: 'HSK3',
    group: 'realestate',
    roles: { A: 'Môi giới', B: 'Khách' },
    me: 'A',
    lines: [
      { speaker: 'A', hanzi: '请进！这套房子九十平方米，有三个房间。', pinyin: 'Qǐngjìn! Zhè tào fángzi jiǔshí píngfāngmǐ, yǒu sān gè fángjiān.', meaning: 'Mời vào ạ! Căn này 90 mét vuông, có ba phòng.' },
      { speaker: 'B', hanzi: '客厅很大，也很干净。这是几楼？', pinyin: 'Kètīng hěn dà, yě hěn gānjìng. Zhè shì jǐ lóu?', meaning: 'Phòng khách rộng, lại sạch sẽ. Đây là tầng mấy?' },
      { speaker: 'A', hanzi: '这是八楼，有电梯，上下楼很方便。', pinyin: 'Zhè shì bā lóu, yǒu diàntī, shàng-xià lóu hěn fāngbiàn.', meaning: 'Đây là tầng tám, có thang máy, lên xuống rất tiện.' },
      { speaker: 'B', hanzi: '房子朝哪边？冬天冷不冷？', pinyin: 'Fángzi cháo nǎ biān? Dōngtiān lěng bù lěng?', meaning: 'Nhà quay hướng nào? Mùa đông có lạnh không?' },
      { speaker: 'A', hanzi: '朝南，白天阳光很好，冬天也不冷。', pinyin: 'Cháo nán, báitiān yángguāng hěn hǎo, dōngtiān yě bù lěng.', meaning: 'Hướng nam, ban ngày nắng rất đẹp, mùa đông cũng không lạnh.' },
      { speaker: 'B', hanzi: '附近环境怎么样？晚上安静吗？', pinyin: 'Fùjìn huánjìng zěnmeyàng? Wǎnshang ānjìng ma?', meaning: 'Môi trường xung quanh thế nào? Buổi tối có yên tĩnh không?' },
      { speaker: 'A', hanzi: '很安静。楼下有公园，走路十分钟就有医院和学校。', pinyin: 'Hěn ānjìng. Lóuxià yǒu gōngyuán, zǒulù shí fēnzhōng jiù yǒu yīyuàn hé xuéxiào.', meaning: 'Rất yên tĩnh ạ. Dưới lầu có công viên, đi bộ mười phút là có bệnh viện và trường học.' },
      { speaker: 'B', hanzi: '我很满意，但是要跟家人商量一下。', pinyin: 'Wǒ hěn mǎnyì, dànshì yào gēn jiārén shāngliang yíxià.', meaning: 'Tôi rất ưng, nhưng phải bàn với người nhà một chút.' }
    ]
  },
  {
    key: 'bds-tien-thue-dat-coc',
    icon: '💴',
    title: 'Hỏi tiền thuê và tiền cọc',
    level: 'HSK3',
    group: 'realestate',
    roles: { A: 'Môi giới', B: 'Khách' },
    me: 'A',
    lines: [
      { speaker: 'B', hanzi: '这套房子的房租一个月多少钱？', pinyin: 'Zhè tào fángzi de fángzū yí gè yuè duōshao qián?', meaning: 'Tiền thuê căn này một tháng bao nhiêu?' },
      { speaker: 'A', hanzi: '一个月四千五百块，水费和电费自己付。', pinyin: 'Yí gè yuè sìqiān wǔbǎi kuài, shuǐfèi hé diànfèi zìjǐ fù.', meaning: 'Một tháng 4.500 tệ, tiền nước và tiền điện tự trả ạ.' },
      { speaker: 'B', hanzi: '还要交押金吗？', pinyin: 'Hái yào jiāo yājīn ma?', meaning: 'Có phải nộp tiền cọc không?' },
      { speaker: 'A', hanzi: '要的。先交一个月的押金，再付三个月的房租。', pinyin: 'Yào de. Xiān jiāo yí gè yuè de yājīn, zài fù sān gè yuè de fángzū.', meaning: 'Có ạ. Nộp cọc một tháng trước, rồi trả ba tháng tiền thuê.' },
      { speaker: 'B', hanzi: '那第一次一共要付一万八千块？', pinyin: 'Nà dì-yī cì yígòng yào fù yíwàn bāqiān kuài?', meaning: 'Vậy lần đầu phải trả tổng cộng 18.000 tệ?' },
      { speaker: 'A', hanzi: '对，您算得真快！押金搬走的时候会还给您。', pinyin: 'Duì, nín suàn de zhēn kuài! Yājīn bānzǒu de shíhou huì huángěi nín.', meaning: 'Đúng ạ, chị tính nhanh thật! Tiền cọc khi chuyển đi sẽ trả lại chị.' },
      { speaker: 'B', hanzi: '房租能不能便宜一点儿？', pinyin: 'Fángzū néng bu néng piányi yìdiǎnr?', meaning: 'Tiền thuê có thể rẻ hơn một chút không?' },
      { speaker: 'A', hanzi: '我帮您问问房东，明天上午给您回答。', pinyin: 'Wǒ bāng nín wènwen fángdōng, míngtiān shàngwǔ gěi nín huídá.', meaning: 'Em hỏi chủ nhà giúp chị, sáng mai em trả lời chị nhé.' }
    ]
  },
  {
    key: 'bds-khach-che-dat',
    icon: '🤔',
    title: 'Khách chê nhà đắt',
    level: 'HSK3',
    group: 'realestate',
    roles: { A: 'Môi giới', B: 'Khách' },
    me: 'A',
    lines: [
      { speaker: 'B', hanzi: '这套房子我很喜欢，可是价格有点儿高。', pinyin: 'Zhè tào fángzi wǒ hěn xǐhuan, kěshì jiàgé yǒudiǎnr gāo.', meaning: 'Căn này tôi rất thích, nhưng giá hơi cao.' },
      { speaker: 'A', hanzi: '我能理解。您打算花多少钱？', pinyin: 'Wǒ néng lǐjiě. Nín dǎsuàn huā duōshao qián?', meaning: 'Em hiểu ạ. Anh dự định chi khoảng bao nhiêu?' },
      { speaker: 'B', hanzi: '最好不要超过三百万。', pinyin: 'Zuìhǎo búyào chāoguò sānbǎi wàn.', meaning: 'Tốt nhất đừng quá 3 triệu tệ.' },
      { speaker: 'A', hanzi: '这套房子离地铁近，旁边还有好学校，所以比较贵。', pinyin: 'Zhè tào fángzi lí dìtiě jìn, pángbiān hái yǒu hǎo xuéxiào, suǒyǐ bǐjiào guì.', meaning: 'Căn này gần tàu điện ngầm, bên cạnh còn có trường tốt nên giá cao hơn ạ.' },
      { speaker: 'B', hanzi: '别的小区有便宜一点儿的吗？', pinyin: 'Biéde xiǎoqū yǒu piányi yìdiǎnr de ma?', meaning: 'Khu khác có căn nào rẻ hơn không?' },
      { speaker: 'A', hanzi: '有，但是离您的公司比较远，坐车要一个小时。', pinyin: 'Yǒu, dànshì lí nín de gōngsī bǐjiào yuǎn, zuò chē yào yí gè xiǎoshí.', meaning: 'Có ạ, nhưng xa công ty anh hơn, đi xe mất một tiếng.' },
      { speaker: 'B', hanzi: '那么远啊！我还是喜欢这套。', pinyin: 'Nàme yuǎn a! Wǒ háishi xǐhuan zhè tào.', meaning: 'Xa vậy à! Tôi vẫn thích căn này hơn.' },
      { speaker: 'A', hanzi: '好的，我去跟房东谈谈，希望他能便宜一点儿。', pinyin: 'Hǎo de, wǒ qù gēn fángdōng tántan, xīwàng tā néng piányi yìdiǎnr.', meaning: 'Vâng, em sẽ nói chuyện với chủ nhà, hy vọng họ bớt được một chút.' }
    ]
  },
  {
    key: 'bds-chu-nha-ky-gui',
    icon: '🔑',
    title: 'Chủ nhà nhờ bán nhà',
    level: 'HSK4',
    group: 'realestate',
    roles: { A: 'Môi giới', B: 'Chủ nhà' },
    me: 'A',
    lines: [
      { speaker: 'B', hanzi: '你好，我有一套房子想卖，你们能帮忙吗？', pinyin: 'Nǐ hǎo, wǒ yǒu yí tào fángzi xiǎng mài, nǐmen néng bāngmáng ma?', meaning: 'Chào em, tôi có căn nhà muốn bán, bên em giúp được không?' },
      { speaker: 'A', hanzi: '当然可以。您的房子在哪儿？面积有多大？', pinyin: 'Dāngrán kěyǐ. Nín de fángzi zài nǎr? Miànjī yǒu duō dà?', meaning: 'Tất nhiên được ạ. Nhà mình ở đâu, diện tích bao nhiêu ạ?' },
      { speaker: 'B', hanzi: '在中山路，一百二十平方米，住了六年。', pinyin: 'Zài Zhōngshān lù, yìbǎi èrshí píngfāngmǐ, zhù le liù nián.', meaning: 'Ở đường Trung Sơn, 120 mét vuông, ở được sáu năm rồi.' },
      { speaker: 'A', hanzi: '您想卖多少钱？着急卖吗？', pinyin: 'Nín xiǎng mài duōshao qián? Zháojí mài ma?', meaning: 'Cô muốn bán bao nhiêu? Có cần bán gấp không ạ?' },
      { speaker: 'B', hanzi: '四百二十万。我下半年要出国，所以想快点儿卖掉。', pinyin: 'Sìbǎi èrshí wàn. Wǒ xià bànnián yào chūguó, suǒyǐ xiǎng kuàidiǎnr màidiào.', meaning: '4,2 triệu tệ. Nửa cuối năm tôi ra nước ngoài nên muốn bán nhanh.' },
      { speaker: 'A', hanzi: '同小区的房子最近卖四百万左右。如果价格合适，很快就能卖出去。', pinyin: 'Tóng xiǎoqū de fángzi zuìjìn mài sìbǎi wàn zuǒyòu. Rúguǒ jiàgé héshì, hěn kuài jiù néng mài chūqu.', meaning: 'Nhà cùng khu gần đây bán khoảng 4 triệu. Nếu giá hợp lý thì sẽ bán được rất nhanh ạ.' },
      { speaker: 'B', hanzi: '那先按四百一十万卖吧。需要准备什么材料？', pinyin: 'Nà xiān àn sìbǎi yīshí wàn mài ba. Xūyào zhǔnbèi shénme cáiliào?', meaning: 'Vậy cứ rao 4,1 triệu trước đi. Cần chuẩn bị giấy tờ gì?' },
      { speaker: 'A', hanzi: '请准备好身份证和房产证。我明天去拍几张照片，可以吗？', pinyin: 'Qǐng zhǔnbèi hǎo shēnfènzhèng hé fángchǎnzhèng. Wǒ míngtiān qù pāi jǐ zhāng zhàopiàn, kěyǐ ma?', meaning: 'Cô chuẩn bị giúp em căn cước và sổ nhà ạ. Mai em qua chụp vài tấm ảnh được không ạ?' }
    ]
  },
  {
    key: 'bds-cham-soc-khach',
    icon: '💬',
    title: 'Gọi lại hỏi thăm khách',
    level: 'HSK4',
    group: 'realestate',
    roles: { A: 'Môi giới', B: 'Khách' },
    me: 'A',
    lines: [
      { speaker: 'A', hanzi: '王女士，您好！上次看的那套房子，您考虑得怎么样了？', pinyin: 'Wáng nǚshì, nín hǎo! Shàngcì kàn de nà tào fángzi, nín kǎolǜ de zěnmeyàng le?', meaning: 'Chào chị Vương! Căn hôm trước xem, chị cân nhắc thế nào rồi ạ?' },
      { speaker: 'B', hanzi: '房子不错，不过我丈夫觉得厨房太小了。', pinyin: 'Fángzi búcuò, búguò wǒ zhàngfu juéde chúfáng tài xiǎo le.', meaning: 'Nhà ổn, nhưng chồng tôi thấy bếp nhỏ quá.' },
      { speaker: 'A', hanzi: '我明白了。除了厨房，您还有什么不满意的地方吗？', pinyin: 'Wǒ míngbai le. Chúle chúfáng, nín hái yǒu shénme bù mǎnyì de dìfang ma?', meaning: 'Em hiểu rồi. Ngoài bếp ra, chị còn điểm nào chưa ưng không ạ?' },
      { speaker: 'B', hanzi: '停车也不太方便，我们家有两辆车。', pinyin: 'Tíngchē yě bú tài fāngbiàn, wǒmen jiā yǒu liǎng liàng chē.', meaning: 'Đỗ xe cũng không tiện lắm, nhà tôi có hai xe.' },
      { speaker: 'A', hanzi: '昨天正好有一套新房子，厨房很大，还有两个车位。', pinyin: 'Zuótiān zhènghǎo yǒu yí tào xīn fángzi, chúfáng hěn dà, hái yǒu liǎng gè chēwèi.', meaning: 'Hôm qua vừa hay có căn mới, bếp rất rộng, lại có hai chỗ đỗ xe.' },
      { speaker: 'B', hanzi: '真的吗？价格差不多吗？', pinyin: 'Zhēnde ma? Jiàgé chàbuduō ma?', meaning: 'Thật à? Giá có tương đương không?' },
      { speaker: 'A', hanzi: '只贵五万块。我先把照片发给您，您看看喜欢不喜欢。', pinyin: 'Zhǐ guì wǔwàn kuài. Wǒ xiān bǎ zhàopiàn fā gěi nín, nín kànkan xǐhuan bù xǐhuan.', meaning: 'Chỉ đắt hơn 50 nghìn tệ. Em gửi ảnh cho chị trước, chị xem có thích không nhé.' },
      { speaker: 'B', hanzi: '好，如果合适，我们周末一起去看。', pinyin: 'Hǎo, rúguǒ héshì, wǒmen zhōumò yìqǐ qù kàn.', meaning: 'Được, nếu hợp thì cuối tuần cả nhà đi xem.' }
    ]
  },
  {
    key: 'bds-hoi-vay-mua-nha',
    icon: '🏦',
    title: 'Khách hỏi chuyện vay tiền mua nhà',
    level: 'HSK4',
    group: 'realestate',
    roles: { A: 'Môi giới', B: 'Khách' },
    me: 'A',
    lines: [
      { speaker: 'B', hanzi: '我现在的钱不够，可以向银行贷款吗？', pinyin: 'Wǒ xiànzài de qián búgòu, kěyǐ xiàng yínháng dàikuǎn ma?', meaning: 'Hiện tôi chưa đủ tiền, có thể vay ngân hàng không?' },
      { speaker: 'A', hanzi: '可以。您是第一次买房吗？', pinyin: 'Kěyǐ. Nín shì dì-yī cì mǎi fáng ma?', meaning: 'Được ạ. Anh mua nhà lần đầu phải không?' },
      { speaker: 'B', hanzi: '是的。我需要先付多少钱？', pinyin: 'Shì de. Wǒ xūyào xiān fù duōshao qián?', meaning: 'Đúng vậy. Tôi cần trả trước bao nhiêu?' },
      { speaker: 'A', hanzi: '这要看银行的规定。一般来说，第一套房的首付会低一些。', pinyin: 'Zhè yào kàn yínháng de guīdìng. Yìbān lái shuō, dì-yī tào fáng de shǒufù huì dī yìxiē.', meaning: 'Cái này còn tùy quy định của ngân hàng. Thường thì căn đầu tiên tiền trả trước sẽ thấp hơn.' },
      { speaker: 'B', hanzi: '贷款的手续复杂吗？', pinyin: 'Dàikuǎn de shǒuxù fùzá ma?', meaning: 'Thủ tục vay có phức tạp không?' },
      { speaker: 'A', hanzi: '不复杂。您准备好身份证和收入证明，我陪您去银行。', pinyin: 'Bú fùzá. Nín zhǔnbèi hǎo shēnfènzhèng hé shōurù zhèngmíng, wǒ péi nín qù yínháng.', meaning: 'Không phức tạp ạ. Anh chuẩn bị căn cước và giấy xác nhận thu nhập, em đi cùng anh tới ngân hàng.' },
      { speaker: 'B', hanzi: '太好了！大概要等多久？', pinyin: 'Tài hǎo le! Dàgài yào děng duōjiǔ?', meaning: 'Tốt quá! Khoảng bao lâu thì xong?' },
      { speaker: 'A', hanzi: '每个银行不一样，我先帮您打听清楚再告诉您。', pinyin: 'Měi gè yínháng bù yíyàng, wǒ xiān bāng nín dǎting qīngchu zài gàosu nín.', meaning: 'Mỗi ngân hàng mỗi khác, em hỏi rõ giúp anh trước rồi báo lại ạ.' }
    ]
  },
  {
    key: 'bds-tra-gia-hai-ben',
    icon: '⚖️',
    title: 'Thuyết phục chủ nhà giảm giá',
    level: 'HSK5',
    group: 'realestate',
    roles: { A: 'Môi giới', B: 'Chủ nhà' },
    me: 'A',
    lines: [
      { speaker: 'A', hanzi: '李先生，有一位客户对您的房子很感兴趣，今天就能交定金。', pinyin: 'Lǐ xiānsheng, yǒu yí wèi kèhù duì nín de fángzi hěn gǎn xìngqù, jīntiān jiù néng jiāo dìngjīn.', meaning: 'Anh Lý, có một khách rất quan tâm căn nhà của anh, hôm nay có thể đặt cọc luôn.' },
      { speaker: 'B', hanzi: '是吗？他愿意出多少？', pinyin: 'Shì ma? Tā yuànyì chū duōshao?', meaning: 'Vậy à? Họ chịu trả bao nhiêu?' },
      { speaker: 'A', hanzi: '他出三百八十万，比您的报价低十万。', pinyin: 'Tā chū sānbǎi bāshí wàn, bǐ nín de bàojià dī shí wàn.', meaning: 'Họ trả 3,8 triệu, thấp hơn giá anh đưa 100 nghìn tệ.' },
      { speaker: 'B', hanzi: '这个价格我不能接受。我装修就花了不少钱。', pinyin: 'Zhège jiàgé wǒ bù néng jiēshòu. Wǒ zhuāngxiū jiù huā le bùshǎo qián.', meaning: 'Giá này tôi không chấp nhận được. Riêng sửa sang nhà tôi đã tốn không ít.' },
      { speaker: 'A', hanzi: '我理解您的心情。不过他不用贷款，一次付清，这样您很快就能拿到全部房款。', pinyin: 'Wǒ lǐjiě nín de xīnqíng. Búguò tā búyòng dàikuǎn, yí cì fùqīng, zhèyàng nín hěn kuài jiù néng nádào quánbù fángkuǎn.', meaning: 'Em hiểu cảm giác của anh. Nhưng họ không cần vay, trả hết một lần, như vậy anh sẽ nhanh chóng nhận đủ tiền nhà.' },
      { speaker: 'B', hanzi: '一次付清倒是很有吸引力。三百八十五万，不能再低了。', pinyin: 'Yí cì fùqīng dàoshi hěn yǒu xīyǐnlì. Sānbǎi bāshíwǔ wàn, bù néng zài dī le.', meaning: 'Trả hết một lần thì cũng hấp dẫn đấy. 3,85 triệu, không thể thấp hơn nữa.' },
      { speaker: 'A', hanzi: '好，那家具能不能留给他？这样我比较容易说服他。', pinyin: 'Hǎo, nà jiājù néng bu néng liúgěi tā? Zhèyàng wǒ bǐjiào róngyì shuōfú tā.', meaning: 'Vâng, vậy nội thất có thể để lại cho họ không ạ? Như thế em dễ thuyết phục hơn.' },
      { speaker: 'B', hanzi: '家具可以留下。只要他同意这个价格，我们明天就签合同。', pinyin: 'Jiājù kěyǐ liúxià. Zhǐyào tā tóngyì zhège jiàgé, wǒmen míngtiān jiù qiān hétong.', meaning: 'Nội thất để lại được. Chỉ cần họ đồng ý giá này, mai mình ký hợp đồng.' }
    ]
  },
  {
    key: 'bds-ky-hop-dong-thue',
    icon: '✍️',
    title: 'Giải thích hợp đồng thuê nhà',
    level: 'HSK5',
    group: 'realestate',
    roles: { A: 'Môi giới', B: 'Khách' },
    me: 'A',
    lines: [
      { speaker: 'A', hanzi: '这是租房合同，签字以前请您仔细看一遍。', pinyin: 'Zhè shì zūfáng hétong, qiānzì yǐqián qǐng nín zǐxì kàn yí biàn.', meaning: 'Đây là hợp đồng thuê nhà, trước khi ký mời chị đọc kỹ một lượt.' },
      { speaker: 'B', hanzi: '合同期限是一年，对吧？到期以后能继续租吗？', pinyin: 'Hétong qīxiàn shì yì nián, duì ba? Dàoqī yǐhòu néng jìxù zū ma?', meaning: 'Thời hạn hợp đồng là một năm, đúng không? Hết hạn có thuê tiếp được không?' },
      { speaker: 'A', hanzi: '可以，只要提前一个月告诉房东就行。', pinyin: 'Kěyǐ, zhǐyào tíqián yí gè yuè gàosu fángdōng jiù xíng.', meaning: 'Được ạ, chỉ cần báo chủ nhà trước một tháng là được.' },
      { speaker: 'B', hanzi: '万一我工作有变化，需要提前搬走，怎么办？', pinyin: 'Wànyī wǒ gōngzuò yǒu biànhuà, xūyào tíqián bānzǒu, zěnme bàn?', meaning: 'Lỡ công việc tôi thay đổi, phải chuyển đi sớm thì sao?' },
      { speaker: 'A', hanzi: '按照合同，提前搬走要赔一个月的房租。', pinyin: 'Ànzhào hétong, tíqián bānzǒu yào péi yí gè yuè de fángzū.', meaning: 'Theo hợp đồng, chuyển đi sớm phải bồi thường một tháng tiền thuê.' },
      { speaker: 'B', hanzi: '空调或者洗衣机坏了，由谁负责修理？', pinyin: 'Kōngtiáo huòzhě xǐyījī huài le, yóu shéi fùzé xiūlǐ?', meaning: 'Điều hòa hoặc máy giặt hỏng thì ai chịu trách nhiệm sửa?' },
      { speaker: 'A', hanzi: '正常使用坏的，由房东负责；如果是您弄坏的，就得自己承担费用。', pinyin: 'Zhèngcháng shǐyòng huài de, yóu fángdōng fùzé; rúguǒ shì nín nònghuài de, jiù děi zìjǐ chéngdān fèiyòng.', meaning: 'Dùng bình thường mà hỏng thì chủ nhà chịu; nếu do chị làm hỏng thì chị tự chịu chi phí ạ.' },
      { speaker: 'B', hanzi: '这样很合理。没有别的问题，我签字吧。', pinyin: 'Zhèyàng hěn hélǐ. Méiyǒu biéde wèntí, wǒ qiānzì ba.', meaning: 'Vậy là hợp lý. Tôi không có câu hỏi nào khác, tôi ký nhé.' }
    ]
  },
  {
    key: 'bds-xu-ly-phan-nan',
    icon: '🛠️',
    title: 'Xử lý khi khách phàn nàn',
    level: 'HSK5',
    group: 'realestate',
    roles: { A: 'Môi giới', B: 'Khách' },
    me: 'A',
    lines: [
      { speaker: 'B', hanzi: '我刚搬进来三天，卫生间就漏水了，你们怎么解决？', pinyin: 'Wǒ gāng bān jìnlai sān tiān, wèishēngjiān jiù lòushuǐ le, nǐmen zěnme jiějué?', meaning: 'Tôi mới dọn vào ba ngày mà nhà vệ sinh đã rò nước, bên bạn giải quyết thế nào?' },
      { speaker: 'A', hanzi: '实在抱歉，给您添麻烦了。现在漏得严重吗？', pinyin: 'Shízài bàoqiàn, gěi nín tiān máfan le. Xiànzài lòu de yánzhòng ma?', meaning: 'Thật sự xin lỗi, đã gây phiền cho anh rồi. Giờ rò có nặng không ạ?' },
      { speaker: 'B', hanzi: '地上全是水，楼下的邻居也来敲门了。', pinyin: 'Dìshang quán shì shuǐ, lóuxià de línjū yě lái qiāomén le.', meaning: 'Dưới sàn toàn là nước, hàng xóm tầng dưới cũng lên gõ cửa rồi.' },
      { speaker: 'A', hanzi: '请您先把水关上，我马上联系修理师傅，半个小时以内到。', pinyin: 'Qǐng nín xiān bǎ shuǐ guānshàng, wǒ mǎshàng liánxì xiūlǐ shīfu, bàn gè xiǎoshí yǐnèi dào.', meaning: 'Anh khóa nước trước giúp em, em liên hệ thợ sửa ngay, trong nửa tiếng sẽ tới.' },
      { speaker: 'B', hanzi: '修理的费用由谁出？', pinyin: 'Xiūlǐ de fèiyòng yóu shéi chū?', meaning: 'Chi phí sửa ai trả?' },
      { speaker: 'A', hanzi: '这不是您的责任，费用应该由房东承担，我会跟他沟通。', pinyin: 'Zhè bú shì nín de zérèn, fèiyòng yīnggāi yóu fángdōng chéngdān, wǒ huì gēn tā gōutōng.', meaning: 'Đây không phải lỗi của anh, chi phí nên do chủ nhà chịu, em sẽ trao đổi với họ.' },
      { speaker: 'B', hanzi: '好吧，希望这样的事不要再发生。', pinyin: 'Hǎo ba, xīwàng zhèyàng de shì búyào zài fāshēng.', meaning: 'Thôi được, mong là chuyện này đừng xảy ra nữa.' },
      { speaker: 'A', hanzi: '您放心，修好以后我亲自过来检查一遍。', pinyin: 'Nín fàngxīn, xiū hǎo yǐhòu wǒ qīnzì guòlai jiǎnchá yí biàn.', meaning: 'Anh yên tâm, sửa xong em sẽ đích thân qua kiểm tra lại một lượt.' }
    ]
  }
]

// Bai doc lop 1 (HSK1) va lop 2 (HSK2). Dinh dang mo ta o school.js.
export const GRADE_1 = [
  {
    key: 'g1-family', emoji: '👨‍👩‍👧', hanzi: '我的家', pinyin: 'Wǒ de jiā', meaning: 'Nhà mình', kind: 'story',
    lines: [
      ['我家有四口人。', 'Wǒ jiā yǒu sì kǒu rén.', 'Nhà mình có bốn người.'],
      ['爸爸是医生，妈妈是老师。', 'Bàba shì yīshēng, māma shì lǎoshī.', 'Bố là bác sĩ, mẹ là cô giáo.'],
      ['我有一个姐姐，她是大学生。', 'Wǒ yǒu yí gè jiějie, tā shì dàxuéshēng.', 'Mình có một chị gái, chị là sinh viên.'],
      ['我们家还有一只小狗。', 'Wǒmen jiā hái yǒu yì zhī xiǎogǒu.', 'Nhà mình còn có một chú cún con.'],
      ['小狗每天和我一起玩儿。', 'Xiǎogǒu měitiān hé wǒ yìqǐ wánr.', 'Cún con ngày nào cũng chơi cùng mình.']
    ],
    quiz: [
      ['爸爸做什么工作？', 'Bàba zuò shénme gōngzuò?', 'Bố làm nghề gì?', 1, ['医生', '老师', '学生']],
      ['谁是大学生？', 'Shéi shì dàxuéshēng?', 'Ai là sinh viên?', 2, ['姐姐', '妈妈', '我']],
      ['小狗每天做什么？', 'Xiǎogǒu měitiān zuò shénme?', 'Cún con ngày nào cũng làm gì?', 4, ['和我玩儿', '看书', '去学校']]
    ]
  },
  {
    key: 'g1-cat', emoji: '🐱', hanzi: '小猫在哪儿', pinyin: 'Xiǎomāo zài nǎr', meaning: 'Mèo con ở đâu', kind: 'story',
    lines: [
      ['我的小猫不见了！', 'Wǒ de xiǎomāo bú jiàn le!', 'Mèo con của mình biến mất rồi!'],
      ['它不在床上，也不在椅子上。', 'Tā bú zài chuáng shang, yě bú zài yǐzi shang.', 'Nó không ở trên giường, cũng không ở trên ghế.'],
      ['桌子下面有一个书包。', 'Zhuōzi xiàmiàn yǒu yí gè shūbāo.', 'Dưới gầm bàn có một chiếc cặp.'],
      ['书包里面有什么？', 'Shūbāo lǐmiàn yǒu shénme?', 'Trong cặp có gì nhỉ?'],
      ['啊，小猫在里面睡觉呢！', 'À, xiǎomāo zài lǐmiàn shuìjiào ne!', 'A, mèo con đang ngủ ở trong đó!']
    ],
    quiz: [
      ['书包在哪儿？', 'Shūbāo zài nǎr?', 'Chiếc cặp ở đâu?', 2, ['桌子下面', '椅子上面', '床上']],
      ['小猫在哪儿？', 'Xiǎomāo zài nǎr?', 'Mèo con ở đâu?', 4, ['书包里', '床上', '椅子上']],
      ['小猫在做什么？', 'Xiǎomāo zài zuò shénme?', 'Mèo con đang làm gì?', 4, ['睡觉', '吃饭', '看书']]
    ]
  },
  {
    key: 'g1-day', emoji: '⏰', hanzi: '我的一天', pinyin: 'Wǒ de yì tiān', meaning: 'Một ngày của mình', kind: 'story',
    lines: [
      ['我早上七点起床。', 'Wǒ zǎoshang qī diǎn qǐchuáng.', 'Buổi sáng mình dậy lúc bảy giờ.'],
      ['七点半吃早饭，八点去学校。', 'Qī diǎn bàn chī zǎofàn, bā diǎn qù xuéxiào.', 'Bảy rưỡi ăn sáng, tám giờ đến trường.'],
      ['中午我在学校吃饭。', 'Zhōngwǔ wǒ zài xuéxiào chīfàn.', 'Buổi trưa mình ăn ở trường.'],
      ['下午四点我回家。', 'Xiàwǔ sì diǎn wǒ huí jiā.', 'Bốn giờ chiều mình về nhà.'],
      ['晚上我看书，十点睡觉。', 'Wǎnshang wǒ kàn shū, shí diǎn shuìjiào.', 'Buổi tối mình đọc sách, mười giờ đi ngủ.']
    ],
    quiz: [
      ['他几点去学校？', 'Tā jǐ diǎn qù xuéxiào?', 'Bạn ấy đến trường lúc mấy giờ?', 1, ['八点', '七点', '四点']],
      ['中午他在哪儿吃饭？', 'Zhōngwǔ tā zài nǎr chīfàn?', 'Buổi trưa bạn ấy ăn ở đâu?', 2, ['学校', '家里', '饭店']],
      ['晚上他做什么？', 'Wǎnshang tā zuò shénme?', 'Buổi tối bạn ấy làm gì?', 4, ['看书', '看电视', '去学校']]
    ]
  },
  {
    key: 'g1-menu', emoji: '🍜', hanzi: '熊猫饭店', pinyin: 'Xióngmāo Fàndiàn', meaning: 'Quán Gấu Trúc', kind: 'notice',
    lines: [
      ['面条：十块钱一碗', 'Miàntiáo: shí kuài qián yì wǎn', 'Mì sợi: mười tệ một bát'],
      ['包子：两块钱一个', 'Bāozi: liǎng kuài qián yí gè', 'Bánh bao: hai tệ một cái'],
      ['米饭：一块钱一碗', 'Mǐfàn: yí kuài qián yì wǎn', 'Cơm trắng: một tệ một bát'],
      ['茶：不要钱', 'Chá: bú yào qián', 'Trà: không mất tiền'],
      ['我们早上六点开门。', 'Wǒmen zǎoshang liù diǎn kāimén.', 'Chúng tôi mở cửa lúc sáu giờ sáng.']
    ],
    quiz: [
      ['一碗面条多少钱？', 'Yì wǎn miàntiáo duōshao qián?', 'Một bát mì bao nhiêu tiền?', 0, ['十块', '两块', '一块']],
      ['什么不要钱？', 'Shénme bú yào qián?', 'Món nào không mất tiền?', 3, ['茶', '米饭', '包子']],
      ['两个包子多少钱？', 'Liǎng gè bāozi duōshao qián?', 'Hai cái bánh bao bao nhiêu tiền?', 1, ['四块', '两块', '十块']]
    ]
  },
  {
    key: 'g1-friend', emoji: '🐼', hanzi: '我的朋友', pinyin: 'Wǒ de péngyou', meaning: 'Bạn của mình', kind: 'story',
    lines: [
      ['我的朋友叫小雨。', 'Wǒ de péngyou jiào Xiǎoyǔ.', 'Bạn mình tên là Tiểu Vũ.'],
      ['她今年二十岁，是越南人。', 'Tā jīnnián èrshí suì, shì Yuènánrén.', 'Năm nay bạn ấy hai mươi tuổi, là người Việt Nam.'],
      ['她喜欢唱歌，不喜欢跑步。', 'Tā xǐhuan chànggē, bù xǐhuan pǎobù.', 'Bạn ấy thích hát, không thích chạy bộ.'],
      ['她会说中文，说得很好。', 'Tā huì shuō Zhōngwén, shuō de hěn hǎo.', 'Bạn ấy biết nói tiếng Trung, nói rất tốt.'],
      ['星期天我们一起学习。', 'Xīngqītiān wǒmen yìqǐ xuéxí.', 'Chủ nhật bọn mình học cùng nhau.']
    ],
    quiz: [
      ['小雨是哪国人？', 'Xiǎoyǔ shì nǎ guó rén?', 'Tiểu Vũ là người nước nào?', 1, ['越南人', '中国人', '美国人']],
      ['小雨喜欢什么？', 'Xiǎoyǔ xǐhuan shénme?', 'Tiểu Vũ thích gì?', 2, ['唱歌', '跑步', '做饭']],
      ['他们什么时候一起学习？', 'Tāmen shénme shíhou yìqǐ xuéxí?', 'Khi nào họ học cùng nhau?', 4, ['星期天', '每天', '今天']]
    ]
  },
  {
    key: 'g1-weather', emoji: '🌧️', hanzi: '下雨了', pinyin: 'Xià yǔ le', meaning: 'Mưa rồi', kind: 'story',
    lines: [
      ['昨天天气很好，今天下雨了。', 'Zuótiān tiānqì hěn hǎo, jīntiān xià yǔ le.', 'Hôm qua trời đẹp, hôm nay lại mưa.'],
      ['我没有雨伞，不能回家。', 'Wǒ méiyǒu yǔsǎn, bù néng huí jiā.', 'Mình không có ô nên không về nhà được.'],
      ['我给妈妈打电话。', 'Wǒ gěi māma dǎ diànhuà.', 'Mình gọi điện cho mẹ.'],
      ['妈妈说：“你在学校等我。”', 'Māma shuō: “Nǐ zài xuéxiào děng wǒ.”', 'Mẹ nói: “Con đợi mẹ ở trường nhé.”'],
      ['妈妈来了，她有两把雨伞。', 'Māma lái le, tā yǒu liǎng bǎ yǔsǎn.', 'Mẹ đến rồi, mẹ có hai chiếc ô.']
    ],
    quiz: [
      ['今天天气怎么样？', 'Jīntiān tiānqì zěnmeyàng?', 'Hôm nay thời tiết thế nào?', 0, ['下雨', '很好', '很热']],
      ['他给谁打电话？', 'Tā gěi shéi dǎ diànhuà?', 'Bạn ấy gọi điện cho ai?', 2, ['妈妈', '老师', '朋友']],
      ['他在哪儿等妈妈？', 'Tā zài nǎr děng māma?', 'Bạn ấy đợi mẹ ở đâu?', 3, ['学校', '家里', '商店']]
    ]
  },
  {
    key: 'g1-home', emoji: '🏠', hanzi: '新房子', pinyin: 'Xīn fángzi', meaning: 'Ngôi nhà mới', kind: 'story',
    lines: [
      ['这是我们的新房子。', 'Zhè shì wǒmen de xīn fángzi.', 'Đây là ngôi nhà mới của bọn mình.'],
      ['房子不大，有三个房间。', 'Fángzi bú dà, yǒu sān gè fángjiān.', 'Nhà không lớn, có ba phòng.'],
      ['我的房间在二楼，很漂亮。', 'Wǒ de fángjiān zài èr lóu, hěn piàoliang.', 'Phòng của mình ở tầng hai, đẹp lắm.'],
      ['房子前面有一家商店。', 'Fángzi qiánmiàn yǒu yì jiā shāngdiàn.', 'Trước nhà có một cửa hàng.'],
      ['学校很近，我走路去上学。', 'Xuéxiào hěn jìn, wǒ zǒulù qù shàngxué.', 'Trường rất gần, mình đi bộ đi học.']
    ],
    quiz: [
      ['房子有几个房间？', 'Fángzi yǒu jǐ gè fángjiān?', 'Nhà có mấy phòng?', 1, ['三个', '两个', '五个']],
      ['商店在哪儿？', 'Shāngdiàn zài nǎr?', 'Cửa hàng ở đâu?', 3, ['房子前面', '房子后面', '学校里面']],
      ['他怎么去上学？', 'Tā zěnme qù shàngxué?', 'Bạn ấy đi học bằng gì?', 4, ['走路', '坐车', '坐飞机']]
    ]
  }
]

export const GRADE_2 = [
  {
    key: 'g2-birthday', emoji: '🎂', hanzi: '生日快乐', pinyin: 'Shēngrì kuàilè', meaning: 'Chúc mừng sinh nhật', kind: 'chat',
    lines: [
      ['小明，这个星期六是我的生日！', 'Xiǎomíng, zhège xīngqīliù shì wǒ de shēngrì!', 'Tiểu Minh ơi, thứ bảy tuần này là sinh nhật mình!'],
      ['晚上六点来我家吃饭吧。', 'Wǎnshang liù diǎn lái wǒ jiā chīfàn ba.', 'Sáu giờ tối đến nhà mình ăn cơm nhé.'],
      ['我爸爸做鱼，我做蛋糕。', 'Wǒ bàba zuò yú, wǒ zuò dàngāo.', 'Bố mình nấu cá, mình làm bánh kem.'],
      ['不用买礼物，你来我就很高兴！', 'Búyòng mǎi lǐwù, nǐ lái wǒ jiù hěn gāoxìng!', 'Không cần mua quà, bạn đến là mình vui rồi!'],
      ['对了，我家在公园旁边，八号楼。', 'Duì le, wǒ jiā zài gōngyuán pángbiān, bā hào lóu.', 'À đúng rồi, nhà mình ở cạnh công viên, tòa nhà số tám.']
    ],
    quiz: [
      ['生日是星期几？', 'Shēngrì shì xīngqī jǐ?', 'Sinh nhật là thứ mấy?', 0, ['星期六', '星期天', '星期五']],
      ['蛋糕是谁做的？', 'Dàngāo shì shéi zuò de?', 'Bánh kem do ai làm?', 2, ['过生日的人', '小明', '爸爸']],
      ['小明要买礼物吗？', 'Xiǎomíng yào mǎi lǐwù ma?', 'Tiểu Minh có cần mua quà không?', 3, ['不用买', '要买一个', '要买两个']]
    ]
  },
  {
    key: 'g2-note', emoji: '📝', hanzi: '妈妈的留言', pinyin: 'Māma de liúyán', meaning: 'Lời nhắn của mẹ', kind: 'notice',
    lines: [
      ['儿子，妈妈今天要加班，晚点儿回家。', 'Érzi, māma jīntiān yào jiābān, wǎn diǎnr huí jiā.', 'Con trai, hôm nay mẹ phải tăng ca, về muộn một chút.'],
      ['饭在桌子上，汤在冰箱里。', 'Fàn zài zhuōzi shang, tāng zài bīngxiāng li.', 'Cơm ở trên bàn, canh ở trong tủ lạnh.'],
      ['喝汤以前要先热一下。', 'Hē tāng yǐqián yào xiān rè yíxià.', 'Trước khi uống canh phải hâm nóng đã.'],
      ['吃完饭别忘了给小鸟喂水。', 'Chīwán fàn bié wàngle gěi xiǎoniǎo wèi shuǐ.', 'Ăn xong đừng quên cho chim uống nước.'],
      ['作业写完了才能看电视！', 'Zuòyè xiěwán le cái néng kàn diànshì!', 'Làm xong bài tập mới được xem ti vi!']
    ],
    quiz: [
      ['妈妈为什么晚回家？', 'Māma wèishénme wǎn huí jiā?', 'Vì sao mẹ về muộn?', 0, ['要加班', '去买菜', '去看朋友']],
      ['汤在哪儿？', 'Tāng zài nǎr?', 'Canh ở đâu?', 1, ['冰箱里', '桌子上', '椅子上']],
      ['什么时候可以看电视？', 'Shénme shíhou kěyǐ kàn diànshì?', 'Khi nào được xem ti vi?', 4, ['写完作业以后', '吃饭以前', '妈妈回来以前']]
    ]
  },
  {
    key: 'g2-fruit', emoji: '🍎', hanzi: '买水果', pinyin: 'Mǎi shuǐguǒ', meaning: 'Mua hoa quả', kind: 'story',
    lines: [
      ['小熊猫去商店买水果。', 'Xiǎo xióngmāo qù shāngdiàn mǎi shuǐguǒ.', 'Gấu trúc nhỏ ra cửa hàng mua hoa quả.'],
      ['苹果五块钱一斤，西瓜两块钱一斤。', 'Píngguǒ wǔ kuài qián yì jīn, xīguā liǎng kuài qián yì jīn.', 'Táo năm tệ một cân (nửa ký), dưa hấu hai tệ một cân.'],
      ['小熊猫觉得西瓜比苹果便宜，就买了一个大西瓜。', 'Xiǎo xióngmāo juéde xīguā bǐ píngguǒ piányi, jiù mǎile yí gè dà xīguā.', 'Gấu trúc nhỏ thấy dưa hấu rẻ hơn táo nên mua một quả dưa hấu to.'],
      ['可是西瓜太重了，它拿不动。', 'Kěshì xīguā tài zhòng le, tā ná bu dòng.', 'Nhưng dưa hấu nặng quá, nó không bê nổi.'],
      ['它想了想，坐在门口把西瓜吃完了。', 'Tā xiǎng le xiǎng, zuò zài ménkǒu bǎ xīguā chīwán le.', 'Nó nghĩ một lát rồi ngồi trước cửa ăn hết quả dưa.']
    ],
    quiz: [
      ['小熊猫为什么买西瓜？', 'Xiǎo xióngmāo wèishénme mǎi xīguā?', 'Vì sao gấu trúc nhỏ mua dưa hấu?', 2, ['西瓜便宜', '西瓜好看', '没有苹果']],
      ['西瓜怎么样？', 'Xīguā zěnmeyàng?', 'Quả dưa hấu thế nào?', 3, ['很重', '很小', '很贵']],
      ['最后西瓜在哪儿？', 'Zuìhòu xīguā zài nǎr?', 'Cuối cùng dưa hấu ở đâu?', 4, ['在它的肚子里', '在它家里', '在商店里']]
    ]
  },
  {
    key: 'g2-bus', emoji: '🚌', hanzi: '坐错车了', pinyin: 'Zuòcuò chē le', meaning: 'Lên nhầm xe rồi', kind: 'story',
    lines: [
      ['我要去火车站，应该坐六路公共汽车。', 'Wǒ yào qù huǒchēzhàn, yīnggāi zuò liù lù gōnggòng qìchē.', 'Mình muốn đến ga tàu, đúng ra phải đi xe buýt số sáu.'],
      ['可是我没看清楚，上了九路车。', 'Kěshì wǒ méi kàn qīngchu, shàngle jiǔ lù chē.', 'Nhưng mình không nhìn rõ nên lên xe số chín.'],
      ['车开了二十分钟，我看见了大海。', 'Chē kāile èrshí fēnzhōng, wǒ kànjiànle dàhǎi.', 'Xe chạy hai mươi phút, mình nhìn thấy biển.'],
      ['司机告诉我，火车站在另一边。', 'Sījī gàosu wǒ, huǒchēzhàn zài lìng yì biān.', 'Bác tài bảo mình ga tàu ở phía bên kia.'],
      ['没关系，海边真漂亮，明天再去火车站吧！', 'Méi guānxi, hǎibiān zhēn piàoliang, míngtiān zài qù huǒchēzhàn ba!', 'Không sao, bờ biển đẹp thật, mai hẵng ra ga tàu vậy!']
    ],
    quiz: [
      ['去火车站应该坐几路车？', 'Qù huǒchēzhàn yīnggāi zuò jǐ lù chē?', 'Đến ga tàu phải đi xe số mấy?', 0, ['六路', '九路', '二十路']],
      ['他到了哪儿？', 'Tā dàole nǎr?', 'Bạn ấy đã đến đâu?', 2, ['海边', '火车站', '机场']],
      ['他为什么坐错了车？', 'Tā wèishénme zuòcuòle chē?', 'Vì sao bạn ấy lên nhầm xe?', 1, ['没看清楚', '司机说错了', '起床太晚']]
    ]
  },
  {
    key: 'g2-lost', emoji: '🐶', hanzi: '找小狗', pinyin: 'Zhǎo xiǎogǒu', meaning: 'Tìm chó lạc', kind: 'notice',
    lines: [
      ['我的小狗昨天下午在公园走丢了。', 'Wǒ de xiǎogǒu zuótiān xiàwǔ zài gōngyuán zǒudiū le.', 'Cún con của tôi bị lạc ở công viên chiều hôm qua.'],
      ['它是白色的，只有左边的耳朵是黑色的。', 'Tā shì báisè de, zhǐyǒu zuǒbiān de ěrduo shì hēisè de.', 'Nó màu trắng, chỉ có tai trái màu đen.'],
      ['它叫“米饭”，今年两岁。', 'Tā jiào “Mǐfàn”, jīnnián liǎng suì.', 'Nó tên là “Cơm Trắng”, năm nay hai tuổi.'],
      ['它不咬人，但是很怕猫。', 'Tā bù yǎo rén, dànshì hěn pà māo.', 'Nó không cắn người, nhưng rất sợ mèo.'],
      ['如果您看见它，请给我打电话。谢谢！', 'Rúguǒ nín kànjiàn tā, qǐng gěi wǒ dǎ diànhuà. Xièxie!', 'Nếu bạn nhìn thấy nó, xin hãy gọi điện cho tôi. Cảm ơn!']
    ],
    quiz: [
      ['小狗在哪儿走丢的？', 'Xiǎogǒu zài nǎr zǒudiū de?', 'Cún con bị lạc ở đâu?', 0, ['公园', '学校', '商店']],
      ['小狗什么地方是黑色的？', 'Xiǎogǒu shénme dìfang shì hēisè de?', 'Cún con có chỗ nào màu đen?', 1, ['左边的耳朵', '右边的耳朵', '眼睛']],
      ['小狗怕什么？', 'Xiǎogǒu pà shénme?', 'Cún con sợ gì?', 3, ['猫', '人', '水']]
    ]
  },
  {
    key: 'g2-rent', emoji: '🔑', hanzi: '房子出租', pinyin: 'Fángzi chūzū', meaning: 'Nhà cho thuê', kind: 'notice',
    lines: [
      ['两个房间，一个厨房，在五楼，有电梯。', 'Liǎng gè fángjiān, yí gè chúfáng, zài wǔ lóu, yǒu diàntī.', 'Hai phòng, một bếp, ở tầng năm, có thang máy.'],
      ['离地铁站很近，走路五分钟。', 'Lí dìtiězhàn hěn jìn, zǒulù wǔ fēnzhōng.', 'Rất gần ga tàu điện ngầm, đi bộ năm phút.'],
      ['每个月三千块，水电费不包括在内。', 'Měi gè yuè sānqiān kuài, shuǐdiànfèi bù bāokuò zàinèi.', 'Mỗi tháng ba nghìn tệ, chưa gồm tiền điện nước.'],
      ['可以养猫，不可以养狗。', 'Kěyǐ yǎng māo, bù kěyǐ yǎng gǒu.', 'Được nuôi mèo, không được nuôi chó.'],
      ['周末可以来看房，请先打电话。', 'Zhōumò kěyǐ lái kàn fáng, qǐng xiān dǎ diànhuà.', 'Cuối tuần có thể đến xem nhà, vui lòng gọi điện trước.']
    ],
    quiz: [
      ['房子在几楼？', 'Fángzi zài jǐ lóu?', 'Nhà ở tầng mấy?', 0, ['五楼', '二楼', '三楼']],
      ['谁不能住这个房子？', 'Shéi bù néng zhù zhège fángzi?', 'Ai không thuê được nhà này?', 3, ['有狗的人', '有猫的人', '坐地铁的人']],
      ['看房以前要做什么？', 'Kàn fáng yǐqián yào zuò shénme?', 'Trước khi xem nhà phải làm gì?', 4, ['打电话', '买电梯', '给三千块']]
    ]
  },
  {
    key: 'g2-doctor', emoji: '🤒', hanzi: '小猪生病了', pinyin: 'Xiǎozhū shēngbìng le', meaning: 'Lợn con ốm rồi', kind: 'story',
    lines: [
      ['小猪肚子疼，去医院看病。', 'Xiǎozhū dùzi téng, qù yīyuàn kànbìng.', 'Lợn con đau bụng, đến bệnh viện khám.'],
      ['医生问：“你今天吃了什么？”', 'Yīshēng wèn: “Nǐ jīntiān chīle shénme?”', 'Bác sĩ hỏi: “Hôm nay cháu ăn gì?”'],
      ['小猪说：“我只吃了十个冰淇淋。”', 'Xiǎozhū shuō: “Wǒ zhǐ chīle shí gè bīngqílín.”', 'Lợn con nói: “Cháu chỉ ăn mười cây kem thôi ạ.”'],
      ['医生笑了：“这几天别吃冷的，多喝热水。”', 'Yīshēng xiào le: “Zhè jǐ tiān bié chī lěng de, duō hē rè shuǐ.”', 'Bác sĩ cười: “Mấy hôm nay đừng ăn đồ lạnh, uống nhiều nước nóng.”'],
      ['小猪想：“那我吃热的冰淇淋，可以吗？”', 'Xiǎozhū xiǎng: “Nà wǒ chī rè de bīngqílín, kěyǐ ma?”', 'Lợn con nghĩ: “Thế mình ăn kem nóng có được không?”']
    ],
    quiz: [
      ['小猪哪儿不舒服？', 'Xiǎozhū nǎr bù shūfu?', 'Lợn con khó chịu ở đâu?', 0, ['肚子', '头', '眼睛']],
      ['小猪为什么生病？', 'Xiǎozhū wèishénme shēngbìng?', 'Vì sao lợn con ốm?', 2, ['冰淇淋吃得太多', '热水喝得太多', '没吃早饭']],
      ['医生让小猪做什么？', 'Yīshēng ràng xiǎozhū zuò shénme?', 'Bác sĩ bảo lợn con làm gì?', 3, ['多喝热水', '多吃冰淇淋', '多跑步']]
    ]
  }
]

// Chuyen tau di khap Trung Quoc. Luat soan ghi o dau cases.js.
// Nhan vat bi an la 夜行客 (龟爷爷): moi vu de lai mot ve tau cu co lo hinh ngoi sao va mui tra hoa nhai.
// Nam chu dau ghep thanh 下一站是家, chu cuoi 到 la tieng loa bao da toi noi.
export const CASES_B = [
  {
    key: 'train-duck', level: 'HSK2', emoji: '🦆', room: 'bedroom',
    title: ['火车上的烤鸭', 'Huǒchē shang de kǎoyā', 'Con vịt quay trên tàu'],
    intro: [
      ['我们晚上坐火车，从北京去哈尔滨。', 'Wǒmen wǎnshang zuò huǒchē, cóng Běijīng qù Hā’ěrbīn.', 'Buổi tối chúng mình đi tàu từ Bắc Kinh đến Cáp Nhĩ Tân.'],
      ['羊奶奶有一个盒子，上面写着“北京烤鸭”。', 'Yáng nǎinai yǒu yí gè hézi, shàngmiàn xiězhe “Běijīng kǎoyā”.', 'Bà Cừu có một chiếc hộp, trên đó viết “Vịt quay Bắc Kinh”.'],
      ['早上六点，她醒了，桌子上的盒子不见了！', 'Zǎoshang liù diǎn, tā xǐng le, zhuōzi shang de hézi bú jiàn le!', 'Sáu giờ sáng bà thức dậy, chiếc hộp trên bàn đã biến mất!'],
      ['是谁半夜拿走的呢？', 'Shì shéi bànyè názǒu de ne?', 'Ai đã lấy đi lúc nửa đêm nhỉ?']
    ],
    clues: [
      { key: 'timetable', emoji: '🚆', name: ['火车时间表', 'huǒchē shíjiānbiǎo', 'bảng giờ tàu'], lines: [
        ['晚上九点离开北京，早上七点到哈尔滨。', 'Wǎnshang jiǔ diǎn líkāi Běijīng, zǎoshang qī diǎn dào Hā’ěrbīn.', 'Chín giờ tối rời Bắc Kinh, bảy giờ sáng đến Cáp Nhĩ Tân.'],
        ['这是直达车，路上一站也不停。', 'Zhè shì zhídáchē, lùshang yí zhàn yě bù tíng.', 'Đây là tàu chạy thẳng, dọc đường không dừng ga nào.']
      ] },
      { key: 'beds', emoji: '🛏️', name: ['床位表', 'chuángwèi biǎo', 'bảng giường nằm'], lines: [
        ['三号上铺：小鸭。', 'Sān hào shàngpù: Xiǎoyā.', 'Giường trên số ba: Vịt con.'],
        ['三号下铺：龟爷爷。', 'Sān hào xiàpù: Guī yéye.', 'Giường dưới số ba: ông Rùa.']
      ] },
      { key: 'note', emoji: '📝', name: ['枕头下的纸条', 'zhěntou xià de zhǐtiáo', 'mẩu giấy dưới gối'], lines: [
        ['这张纸条在三号上铺的枕头下面。', 'Zhè zhāng zhǐtiáo zài sān hào shàngpù de zhěntou xiàmiàn.', 'Mẩu giấy này nằm dưới gối của giường trên số ba.'],
        ['“桌子上的烤鸭弟弟，别怕，我带你回家。”', '“Zhuōzi shang de kǎoyā dìdi, bié pà, wǒ dài nǐ huí jiā.”', '“Em vịt quay trên bàn ơi, đừng sợ, anh đưa em về nhà.”']
      ] },
      { key: 'receipt', emoji: '🧾', name: ['蛋糕店的小票', 'dàngāodiàn de xiǎopiào', 'hóa đơn tiệm bánh'], lines: [
        ['羊奶奶，小鸭样子的蛋糕，一个。', 'Yáng nǎinai, xiǎo yā yàngzi de dàngāo, yí gè.', 'Bà Cừu, bánh kem hình vịt con, một chiếc.'],
        ['蛋糕盒子没有了，用了烤鸭盒子。', 'Dàngāo hézi méiyǒu le, yòngle kǎoyā hézi.', 'Hết hộp bánh kem nên dùng hộp vịt quay.']
      ] },
      { key: 'kitchen', emoji: '🍳', name: ['餐车的记录', 'cānchē de jìlù', 'sổ ghi của toa ăn'], lines: [
        ['小狼昨天晚上十点开始工作。', 'Xiǎoláng zuótiān wǎnshang shí diǎn kāishǐ gōngzuò.', 'Sói con bắt đầu làm việc lúc mười giờ tối qua.'],
        ['他一直在餐车，早上六点才下班。', 'Tā yìzhí zài cānchē, zǎoshang liù diǎn cái xiàbān.', 'Cậu ấy ở toa ăn suốt, sáu giờ sáng mới tan ca.']
      ] }
    ],
    suspects: [
      { key: 'wolf', emoji: '🐺', name: ['小狼', 'Xiǎoláng', 'Sói con, đầu bếp'], says: [
        ['烤鸭？我最爱吃烤鸭了！', 'Kǎoyā? Wǒ zuì ài chī kǎoyā le!', 'Vịt quay à? Tôi mê vịt quay nhất!'],
        ['我是火车上的厨师，晚上不睡觉。', 'Wǒ shì huǒchē shang de chúshī, wǎnshang bú shuìjiào.', 'Tôi là đầu bếp trên tàu, buổi tối không ngủ.'],
        ['昨天晚上我没离开过餐车。', 'Zuótiān wǎnshang wǒ méi líkāiguo cānchē.', 'Tối qua tôi chưa rời toa ăn lúc nào.']
      ] },
      { key: 'duck', emoji: '🦆', name: ['小鸭', 'Xiǎoyā', 'Vịt con'], says: [
        ['我是鸭子，我不吃烤鸭！', 'Wǒ shì yāzi, wǒ bù chī kǎoyā!', 'Mình là vịt, mình không ăn vịt quay!'],
        ['半夜火车停了，我下车买水去了。', 'Bànyè huǒchē tíng le, wǒ xià chē mǎi shuǐ qù le.', 'Nửa đêm tàu dừng, mình xuống mua nước.'],
        ['桌子上有烤鸭吗？我不知道啊。', 'Zhuōzi shang yǒu kǎoyā ma? Wǒ bù zhīdào a.', 'Trên bàn có vịt quay à? Mình không biết đâu.']
      ] },
      { key: 'turtle', emoji: '🐢', name: ['龟爷爷', 'Guī yéye', 'Ông Rùa'], says: [
        ['我老了，晚上常常睡不着。', 'Wǒ lǎo le, wǎnshang chángcháng shuì bu zháo.', 'Ông già rồi, buổi tối hay mất ngủ.'],
        ['半夜，我听见有人在哭。', 'Bànyè, wǒ tīngjiàn yǒu rén zài kū.', 'Nửa đêm, ông nghe thấy có người khóc.'],
        ['我坐了四十年火车，最爱喝茉莉花茶。', 'Wǒ zuòle sìshí nián huǒchē, zuì ài hē mòlìhuāchá.', 'Ông đi tàu bốn mươi năm rồi, thích nhất là uống trà hoa nhài.']
      ] }
    ],
    lies: [
      { suspect: 'duck', say: 1, clues: ['timetable'], reply: ['一站也不停？那、那我是在做梦！', 'Yí zhàn yě bù tíng? Nà, nà wǒ shì zài zuòmèng!', 'Không dừng ga nào à? Vậy, vậy là mình nằm mơ!'] },
      { suspect: 'duck', say: 2, clues: ['note', 'beds'], reply: ['你看到我的纸条了？呜呜……', 'Nǐ kàndào wǒ de zhǐtiáo le? Wūwū…', 'Cậu thấy mẩu giấy của mình rồi à? Hu hu…'] }
    ],
    solve: [
      { q: ['谁拿走了盒子？', 'Shéi názǒule hézi?', 'Ai đã lấy chiếc hộp?'], clue: 'beds', options: [['小鸭', 'Xiǎoyā', 'Vịt con'], ['小狼', 'Xiǎoláng', 'Sói con'], ['龟爷爷', 'Guī yéye', 'Ông Rùa']] },
      { q: ['为什么要拿走盒子？', 'Wèishénme yào názǒu hézi?', 'Vì sao lại lấy chiếc hộp đi?'], clue: 'note', options: [['想救盒子里的“鸭子”', 'xiǎng jiù hézi li de “yāzi”', 'muốn cứu “con vịt” trong hộp'], ['半夜太饿了', 'bànyè tài è le', 'nửa đêm đói quá'], ['想把它卖给小狼', 'xiǎng bǎ tā mài gěi Xiǎoláng', 'muốn bán nó cho Sói con']] },
      { q: ['盒子里到底是什么？', 'Hézi li dàodǐ shì shénme?', 'Trong hộp thật ra là gì?'], clue: 'receipt', options: [['一个小鸭蛋糕', 'yí gè xiǎo yā dàngāo', 'một chiếc bánh kem hình vịt con'], ['一只北京烤鸭', 'yì zhī Běijīng kǎoyā', 'một con vịt quay Bắc Kinh'], ['一只睡着的小鸭', 'yì zhī shuìzháo de xiǎo yā', 'một chú vịt con đang ngủ']] }
    ],
    truth: [
      ['小鸭看见“烤鸭”两个字，哭了半个晚上。', 'Xiǎoyā kànjiàn “kǎoyā” liǎng gè zì, kūle bàn gè wǎnshang.', 'Vịt con thấy hai chữ “vịt quay” thì khóc suốt nửa đêm.'],
      ['他想救那只“鸭子”，就把盒子藏在床上。', 'Tā xiǎng jiù nà zhī “yāzi”, jiù bǎ hézi cáng zài chuáng shang.', 'Cậu ấy muốn cứu “con vịt” đó nên giấu chiếc hộp trên giường.'],
      ['打开一看，是蛋糕！大家都笑了，一人吃了一块。', 'Dǎkāi yí kàn, shì dàngāo! Dàjiā dōu xiào le, yì rén chīle yí kuài.', 'Mở ra xem thì là bánh kem! Mọi người đều cười, mỗi người ăn một miếng.'],
      ['盒子下面有一张旧火车票，票上有个星星小洞，还写着“夜行客”。', 'Hézi xiàmiàn yǒu yì zhāng jiù huǒchēpiào, piào shang yǒu gè xīngxing xiǎo dòng, hái xiězhe “Yèxíngkè”.', 'Dưới hộp có một tấm vé tàu cũ, trên vé có lỗ nhỏ hình ngôi sao, còn viết “Dạ Hành Khách”.']
    ],
    card: '下'
  },
  {
    key: 'train-ice', level: 'HSK2', emoji: '🧊', room: 'snow',
    title: ['哈尔滨的冰鱼', 'Hā’ěrbīn de bīngyú', 'Con cá băng ở Cáp Nhĩ Tân'],
    intro: [
      ['哈尔滨的冬天，到处都是漂亮的冰雪。', 'Hā’ěrbīn de dōngtiān, dàochù dōu shì piàoliang de bīngxuě.', 'Mùa đông ở Cáp Nhĩ Tân, đâu đâu cũng là băng tuyết đẹp mắt.'],
      ['小企鹅用冰做了一条小鱼，放在木屋里。', 'Xiǎo Qǐ’é yòng bīng zuòle yì tiáo xiǎo yú, fàng zài mùwū li.', 'Cánh Cụt làm một con cá nhỏ bằng băng, đặt trong nhà gỗ.'],
      ['今天早上，冰鱼不见了！', 'Jīntiān zǎoshang, bīngyú bú jiàn le!', 'Sáng nay, con cá băng biến mất!'],
      ['小企鹅很难过：“谁拿了我的鱼？”', 'Xiǎo Qǐ’é hěn nánguò: “Shéi nále wǒ de yú?”', 'Cánh Cụt buồn lắm: “Ai lấy con cá của mình?”']
    ],
    clues: [
      { key: 'floor', emoji: '💧', name: ['地上的水', 'dìshang de shuǐ', 'nước trên sàn'], lines: [
        ['放冰鱼的地方，现在都是水。', 'Fàng bīngyú de dìfang, xiànzài dōu shì shuǐ.', 'Chỗ đặt con cá băng giờ toàn là nước.'],
        ['小企鹅的眼镜也在水里，是冰鱼戴的。', 'Xiǎo Qǐ’é de yǎnjìng yě zài shuǐ li, shì bīngyú dài de.', 'Chiếc kính của Cánh Cụt cũng nằm trong nước, là kính con cá băng đeo.']
      ] },
      { key: 'temperature', emoji: '🌡️', name: ['温度记录', 'wēndù jìlù', 'sổ ghi nhiệt độ'], lines: [
        ['昨天晚上，外面零下二十五度。', 'Zuótiān wǎnshang, wàimiàn língxià èrshíwǔ dù.', 'Tối qua, bên ngoài âm hai mươi lăm độ.'],
        ['可是半夜，木屋里是二十六度。', 'Kěshì bànyè, mùwū li shì èrshíliù dù.', 'Nhưng nửa đêm, trong nhà gỗ là hai mươi sáu độ.']
      ] },
      { key: 'heater', emoji: '🧤', name: ['电暖气上的手套', 'diànnuǎnqì shang de shǒutào', 'găng tay trên máy sưởi'], lines: [
        ['木屋里的电暖气还是热的。', 'Mùwū li de diànnuǎnqì háishi rè de.', 'Máy sưởi điện trong nhà gỗ vẫn còn nóng.'],
        ['上面有一双很薄的手套，写着“广州”。', 'Shàngmiàn yǒu yì shuāng hěn báo de shǒutào, xiězhe “Guǎngzhōu”.', 'Bên trên có một đôi găng tay rất mỏng, viết chữ “Quảng Châu”.']
      ] },
      { key: 'hotel', emoji: '🏨', name: ['宾馆的记录', 'bīnguǎn de jìlù', 'sổ ghi của khách sạn'], lines: [
        ['小猴，从广州来，没带厚衣服。', 'Xiǎohóu, cóng Guǎngzhōu lái, méi dài hòu yīfu.', 'Khỉ con, đến từ Quảng Châu, không mang áo dày.'],
        ['他昨天晚上八点出去，早上六点才回来。', 'Tā zuótiān wǎnshang bā diǎn chūqù, zǎoshang liù diǎn cái huílái.', 'Cậu ấy ra ngoài lúc tám giờ tối qua, sáu giờ sáng mới về.']
      ] },
      { key: 'contest', emoji: '🏅', name: ['比赛结果', 'bǐsài jiéguǒ', 'kết quả cuộc thi'], lines: [
        ['比赛昨天下午就结束了。', 'Bǐsài zuótiān xiàwǔ jiù jiéshù le.', 'Cuộc thi đã kết thúc từ chiều hôm qua.'],
        ['第一名是北极熊，第二名是小企鹅。', 'Dì yī míng shì Běijíxióng, dì èr míng shì Xiǎo Qǐ’é.', 'Giải nhất là Gấu Bắc Cực, giải nhì là Cánh Cụt.']
      ] }
    ],
    suspects: [
      { key: 'cat', emoji: '🐱', name: ['小猫', 'Xiǎomāo', 'Mèo con'], says: [
        ['我爱吃鱼，可是冰做的鱼太冷了。', 'Wǒ ài chī yú, kěshì bīng zuò de yú tài lěng le.', 'Mình thích ăn cá, nhưng cá làm bằng băng thì lạnh quá.'],
        ['昨天晚上我跟北极熊在中央大街。', 'Zuótiān wǎnshang wǒ gēn Běijíxióng zài Zhōngyāng Dàjiē.', 'Tối qua mình ở phố Trung Ương với Gấu Bắc Cực.'],
        ['零下二十五度吃冰棍，真有意思！', 'Língxià èrshíwǔ dù chī bīnggùn, zhēn yǒu yìsi!', 'Ăn kem que lúc âm hai mươi lăm độ, thú vị thật!']
      ] },
      { key: 'bear', emoji: '🐻', name: ['北极熊', 'Běijíxióng', 'Gấu Bắc Cực'], says: [
        ['我拿了第一名，不过那条冰鱼也很漂亮。', 'Wǒ nále dì yī míng, búguò nà tiáo bīngyú yě hěn piàoliang.', 'Tôi được giải nhất, nhưng con cá băng đó cũng rất đẹp.'],
        ['我最怕热，从来不用电暖气。', 'Wǒ zuì pà rè, cónglái bú yòng diànnuǎnqì.', 'Tôi sợ nóng nhất, chưa bao giờ dùng máy sưởi.'],
        ['昨天晚上我吃了十根冰棍，小猫请客。', 'Zuótiān wǎnshang wǒ chīle shí gēn bīnggùn, Xiǎomāo qǐngkè.', 'Tối qua tôi ăn mười que kem, Mèo con mời.']
      ] },
      { key: 'monkey', emoji: '🐵', name: ['小猴', 'Xiǎohóu', 'Khỉ con'], says: [
        ['我是北方人，一点儿也不怕冷！', 'Wǒ shì běifāngrén, yìdiǎnr yě bú pà lěng!', 'Mình là người miền Bắc, chẳng sợ lạnh chút nào!'],
        ['昨天晚上我一直在宾馆睡觉。', 'Zuótiān wǎnshang wǒ yìzhí zài bīnguǎn shuìjiào.', 'Tối qua mình ngủ suốt ở khách sạn.'],
        ['冰鱼一定是被人拿走了！', 'Bīngyú yídìng shì bèi rén názǒu le!', 'Con cá băng chắc chắn bị ai lấy đi rồi!']
      ] }
    ],
    lies: [
      { suspect: 'monkey', say: 0, clues: ['hotel', 'heater'], reply: ['好吧，我家在广州，我快冻坏了！', 'Hǎo ba, wǒ jiā zài Guǎngzhōu, wǒ kuài dònghuài le!', 'Thôi được, nhà mình ở Quảng Châu, mình sắp cóng rồi đây!'] },
      { suspect: 'monkey', say: 1, clues: ['hotel', 'heater'], reply: ['宾馆连这个都写吗？', 'Bīnguǎn lián zhège dōu xiě ma?', 'Khách sạn ghi cả chuyện này à?'] },
      { suspect: 'monkey', say: 2, clues: ['floor', 'temperature', 'heater'], reply: ['我醒的时候，它已经是水了……', 'Wǒ xǐng de shíhou, tā yǐjīng shì shuǐ le…', 'Lúc mình tỉnh dậy, nó đã thành nước rồi…'] }
    ],
    solve: [
      { q: ['冰鱼去哪儿了？', 'Bīngyú qù nǎr le?', 'Con cá băng đi đâu rồi?'], clue: 'floor', options: [['变成水了', 'biànchéng shuǐ le', 'biến thành nước rồi'], ['被小猫吃了', 'bèi Xiǎomāo chī le', 'bị Mèo con ăn rồi'], ['被北极熊拿走了', 'bèi Běijíxióng názǒu le', 'bị Gấu Bắc Cực lấy đi rồi']] },
      { q: ['昨天晚上谁在木屋里？', 'Zuótiān wǎnshang shéi zài mùwū li?', 'Tối qua ai ở trong nhà gỗ?'], clue: 'heater', options: [['小猴', 'Xiǎohóu', 'Khỉ con'], ['小猫', 'Xiǎomāo', 'Mèo con'], ['北极熊', 'Běijíxióng', 'Gấu Bắc Cực']] },
      { q: ['他为什么开电暖气？', 'Tā wèishénme kāi diànnuǎnqì?', 'Vì sao cậu ấy bật máy sưởi?'], clue: 'hotel', options: [['衣服太薄，他太冷了', 'yīfu tài báo, tā tài lěng le', 'quần áo mỏng quá, cậu ấy lạnh quá'], ['他不想让小企鹅拿第一', 'tā bù xiǎng ràng Xiǎo Qǐ’é ná dì yī', 'cậu ấy không muốn Cánh Cụt giành giải nhất'], ['他想喝热水', 'tā xiǎng hē rè shuǐ', 'cậu ấy muốn uống nước nóng']] }
    ],
    truth: [
      ['小猴第一次看见雪，高兴得忘了回宾馆。', 'Xiǎohóu dì yī cì kànjiàn xuě, gāoxìng de wàngle huí bīnguǎn.', 'Khỉ con lần đầu thấy tuyết, vui đến quên về khách sạn.'],
      ['他太冷了，就进木屋开了电暖气，然后睡着了。', 'Tā tài lěng le, jiù jìn mùwū kāile diànnuǎnqì, ránhòu shuìzháo le.', 'Cậu ấy lạnh quá nên vào nhà gỗ bật máy sưởi, rồi ngủ thiếp đi.'],
      ['小企鹅说：“没关系，我们再做一条！”还送了他一件厚大衣。', 'Xiǎo Qǐ’é shuō: “Méi guānxi, wǒmen zài zuò yì tiáo!” Hái sòngle tā yí jiàn hòu dàyī.', 'Cánh Cụt nói: “Không sao, mình làm con khác!” rồi tặng cậu ấy một chiếc áo khoác dày.'],
      ['门口又有一张星星小洞的旧车票，闻起来像茉莉花茶。', 'Ménkǒu yòu yǒu yì zhāng xīngxing xiǎo dòng de jiù chēpiào, wén qǐlái xiàng mòlìhuāchá.', 'Trước cửa lại có một tấm vé cũ có lỗ hình ngôi sao, ngửi như mùi trà hoa nhài.']
    ],
    card: '一'
  },
  {
    key: 'train-wall', level: 'HSK3', emoji: '🥇', room: 'greatwall',
    title: ['谁是真好汉？', 'Shéi shì zhēn hǎohàn?', 'Ai mới là hảo hán?'],
    intro: [
      ['中国人常说：“不到长城非好汉。”', 'Zhōngguórén cháng shuō: “Bú dào Chángchéng fēi hǎohàn.”', 'Người Trung Quốc hay nói: “Chưa đến Trường Thành chưa phải hảo hán.”'],
      ['今天在北京八达岭，三个朋友比赛爬长城。', 'Jīntiān zài Běijīng Bādálǐng, sān gè péngyou bǐsài pá Chángchéng.', 'Hôm nay ở Bát Đạt Lĩnh, Bắc Kinh, ba người bạn thi leo Trường Thành.'],
      ['大家都要自己走到北八楼，不能坐缆车。', 'Dàjiā dōu yào zìjǐ zǒudào Běi Bā Lóu, bù néng zuò lǎnchē.', 'Ai cũng phải tự đi bộ đến Bắc Bát Lâu, không được đi cáp treo.'],
      ['可是，有人偷偷坐了缆车！是谁呢？', 'Kěshì, yǒu rén tōutōu zuòle lǎnchē! Shì shéi ne?', 'Thế mà có người lén đi cáp treo! Ai vậy nhỉ?']
    ],
    clues: [
      { key: 'record', emoji: '📋', name: ['北八楼的记录', 'Běi Bā Lóu de jìlù', 'sổ ghi ở Bắc Bát Lâu'], lines: [
        ['蓝帽子：九点二十分到，第一名。', 'Lán màozi: jiǔ diǎn èrshí fēn dào, dì yī míng.', 'Mũ xanh: đến lúc chín giờ hai mươi, hạng nhất.'],
        ['红帽子：十点十分到。黄帽子：十点半到。', 'Hóng màozi: shí diǎn shí fēn dào. Huáng màozi: shí diǎn bàn dào.', 'Mũ đỏ: đến lúc mười giờ mười. Mũ vàng: đến lúc mười rưỡi.']
      ] },
      { key: 'photo', emoji: '📸', name: ['出发时的照片', 'chūfā shí de zhàopiàn', 'ảnh lúc xuất phát'], lines: [
        ['上午九点，三个人一起出发。', 'Shàngwǔ jiǔ diǎn, sān gè rén yìqǐ chūfā.', 'Chín giờ sáng, ba người cùng xuất phát.'],
        ['小猪戴蓝帽子，小马戴红帽子，小兔戴黄帽子。', 'Xiǎozhū dài lán màozi, Xiǎomǎ dài hóng màozi, Xiǎotù dài huáng màozi.', 'Lợn con đội mũ xanh, Ngựa con đội mũ đỏ, Thỏ con đội mũ vàng.']
      ] },
      { key: 'sign', emoji: '🪧', name: ['路边的牌子', 'lùbiān de páizi', 'tấm biển ven đường'], lines: [
        ['从这里走到北八楼，最快也要一个小时。', 'Cóng zhèlǐ zǒudào Běi Bā Lóu, zuì kuài yě yào yí gè xiǎoshí.', 'Từ đây đi bộ đến Bắc Bát Lâu, nhanh nhất cũng mất một tiếng.'],
        ['坐缆车上去，不到十分钟。', 'Zuò lǎnchē shàngqù, bú dào shí fēnzhōng.', 'Đi cáp treo lên thì chưa đến mười phút.']
      ] },
      { key: 'cable', emoji: '🚡', name: ['缆车票', 'lǎnchēpiào', 'vé cáp treo'], lines: [
        ['这张票掉在北八楼旁边。', 'Zhè zhāng piào diào zài Běi Bā Lóu pángbiān.', 'Tấm vé này rơi bên cạnh Bắc Bát Lâu.'],
        ['时间：今天上午九点十分。', 'Shíjiān: jīntiān shàngwǔ jiǔ diǎn shí fēn.', 'Thời gian: chín giờ mười sáng nay.']
      ] },
      { key: 'diary', emoji: '📓', name: ['一页日记', 'yí yè rìjì', 'một trang nhật ký'], lines: [
        ['大家总是笑我，说我爬不上长城。', 'Dàjiā zǒngshì xiào wǒ, shuō wǒ pá bu shàng Chángchéng.', 'Mọi người cứ cười mình, bảo mình không leo nổi Trường Thành.'],
        ['明天我一定要第一个到，让他们看看！', 'Míngtiān wǒ yídìng yào dì yī gè dào, ràng tāmen kànkan!', 'Ngày mai mình nhất định phải đến đầu tiên cho họ xem!']
      ] }
    ],
    suspects: [
      { key: 'rabbit', emoji: '🐰', name: ['小兔', 'Xiǎotù', 'Thỏ con'], says: [
        ['我跑得最快！可是半路上睡着了……', 'Wǒ pǎo de zuì kuài! Kěshì bànlù shang shuìzháo le…', 'Mình chạy nhanh nhất! Nhưng giữa đường lại ngủ quên…'],
        ['我每次比赛都会睡着，真奇怪。', 'Wǒ měi cì bǐsài dōu huì shuìzháo, zhēn qíguài.', 'Lần nào thi mình cũng ngủ quên, lạ thật.'],
        ['缆车那么高，我可不敢坐。', 'Lǎnchē nàme gāo, wǒ kě bù gǎn zuò.', 'Cáp treo cao thế, mình không dám đi đâu.']
      ] },
      { key: 'horse', emoji: '🐴', name: ['小马', 'Xiǎomǎ', 'Ngựa con'], says: [
        ['我是一步一步走上去的，累死我了！', 'Wǒ shì yí bù yí bù zǒu shàngqù de, lèisǐ wǒ le!', 'Mình leo lên từng bước một, mệt chết đi được!'],
        ['我到的时候，已经有人在上面了。', 'Wǒ dào de shíhou, yǐjīng yǒu rén zài shàngmiàn le.', 'Lúc mình đến, trên đó đã có người rồi.'],
        ['我不高兴，我本来想拿第一名的。', 'Wǒ bù gāoxìng, wǒ běnlái xiǎng ná dì yī míng de.', 'Mình không vui, vốn dĩ mình muốn giành hạng nhất.']
      ] },
      { key: 'pig', emoji: '🐷', name: ['小猪', 'Xiǎozhū', 'Lợn con'], says: [
        ['我是第一次来长城，这里真大啊！', 'Wǒ shì dì yī cì lái Chángchéng, zhèlǐ zhēn dà a!', 'Đây là lần đầu mình đến Trường Thành, ở đây rộng thật!'],
        ['我走了一个半小时才到北八楼。', 'Wǒ zǒule yí gè bàn xiǎoshí cái dào Běi Bā Lóu.', 'Mình đi bộ một tiếng rưỡi mới đến Bắc Bát Lâu.'],
        ['蓝帽子？我今天戴的是黄帽子。', 'Lán màozi? Wǒ jīntiān dài de shì huáng màozi.', 'Mũ xanh à? Hôm nay mình đội mũ vàng.']
      ] }
    ],
    lies: [
      { suspect: 'pig', say: 1, clues: ['record', 'photo', 'cable'], reply: ['啊？九点二十……我走得、走得很快嘛。', 'Á? Jiǔ diǎn èrshí… Wǒ zǒu de, zǒu de hěn kuài ma.', 'Hả? Chín giờ hai mươi… Tại mình đi, đi nhanh mà.'] },
      { suspect: 'pig', say: 2, clues: ['photo'], reply: ['糟糕，我忘了我们拍过照片！', 'Zāogāo, wǒ wàngle wǒmen pāiguo zhàopiàn!', 'Chết rồi, mình quên là tụi mình đã chụp ảnh!'] }
    ],
    solve: [
      { q: ['蓝帽子用了多长时间到北八楼？', 'Lán màozi yòngle duō cháng shíjiān dào Běi Bā Lóu?', 'Mũ xanh mất bao lâu để đến Bắc Bát Lâu?'], clue: 'record', options: [['二十分钟', 'èrshí fēnzhōng', 'hai mươi phút'], ['一个小时十分钟', 'yí gè xiǎoshí shí fēnzhōng', 'một tiếng mười phút'], ['一个半小时', 'yí gè bàn xiǎoshí', 'một tiếng rưỡi']] },
      { q: ['谁坐了缆车？', 'Shéi zuòle lǎnchē?', 'Ai đã đi cáp treo?'], clue: 'photo', options: [['小猪', 'Xiǎozhū', 'Lợn con'], ['小马', 'Xiǎomǎ', 'Ngựa con'], ['小兔', 'Xiǎotù', 'Thỏ con']] },
      { q: ['他为什么一定要拿第一？', 'Tā wèishénme yídìng yào ná dì yī?', 'Vì sao cậu ấy nhất định phải giành hạng nhất?'], clue: 'diary', options: [['不想再被大家笑', 'bù xiǎng zài bèi dàjiā xiào', 'không muốn bị mọi người cười nữa'], ['想早点儿下山吃饭', 'xiǎng zǎo diǎnr xiàshān chīfàn', 'muốn xuống núi ăn cơm sớm'], ['想把奖牌卖了', 'xiǎng bǎ jiǎngpái mài le', 'muốn bán huy chương']] }
    ],
    truth: [
      ['大家常常笑小猪胖，他心里很难过，就偷偷坐了缆车。', 'Dàjiā chángcháng xiào Xiǎozhū pàng, tā xīnli hěn nánguò, jiù tōutōu zuòle lǎnchē.', 'Mọi người hay cười Lợn con béo, cậu ấy buồn lắm nên lén đi cáp treo.'],
      ['小马和小兔红着脸说：“对不起，是我们不好。”', 'Xiǎomǎ hé Xiǎotù hóngzhe liǎn shuō: “Duìbuqǐ, shì wǒmen bù hǎo.”', 'Ngựa con và Thỏ con đỏ mặt nói: “Xin lỗi, là tụi mình không tốt.”'],
      ['第二天，三个人一起慢慢走，小猪真的爬上了北八楼！', 'Dì èr tiān, sān gè rén yìqǐ mànmàn zǒu, Xiǎozhū zhēn de páshàngle Běi Bā Lóu!', 'Hôm sau, ba người cùng đi thong thả, Lợn con leo được đến Bắc Bát Lâu thật!'],
      ['奖牌后面，夜行客又留下了一张旧车票。', 'Jiǎngpái hòumiàn, Yèxíngkè yòu liúxiàle yì zhāng jiù chēpiào.', 'Phía sau huy chương, Dạ Hành Khách lại để lại một tấm vé cũ.']
    ],
    card: '站'
  },
  {
    key: 'train-noodle', level: 'HSK3', emoji: '🍜', room: 'kitchen',
    title: ['西安的半个字', 'Xī’ān de bàn gè zì', 'Nửa chữ ở Tây An'],
    intro: [
      ['在西安，牛师傅做的油泼面最有名。', 'Zài Xī’ān, Niú shīfu zuò de yóupōmiàn zuì yǒumíng.', 'Ở Tây An, mì dầu ớt của bác Trâu là nổi tiếng nhất.'],
      ['昨天晚上八点，他的菜谱还在厨房里。', 'Zuótiān wǎnshang bā diǎn, tā de càipǔ hái zài chúfáng li.', 'Tám giờ tối qua, cuốn công thức của bác vẫn còn trong bếp.'],
      ['今天早上，菜谱不见了，桌子上只有半张纸。', 'Jīntiān zǎoshang, càipǔ bú jiàn le, zhuōzi shang zhǐyǒu bàn zhāng zhǐ.', 'Sáng nay, cuốn công thức biến mất, trên bàn chỉ có nửa tờ giấy.'],
      ['纸上有一个“马”字。难道是小马吗？', 'Zhǐ shang yǒu yí gè “mǎ” zì. Nándào shì Xiǎomǎ ma?', 'Trên giấy có một chữ “mã” (ngựa). Lẽ nào là Ngựa con?']
    ],
    clues: [
      { key: 'right', emoji: '📄', name: ['桌上的半张纸', 'zhuō shang de bàn zhāng zhǐ', 'nửa tờ giấy trên bàn'], lines: [
        ['第一行：“马”。第二行：“快乐”。', 'Dì yī háng: “mǎ”. Dì èr háng: “kuàilè”.', 'Dòng một: “mã”. Dòng hai: “vui vẻ”.'],
        ['这是右边的半张，左边被撕掉了。', 'Zhè shì yòubian de bàn zhāng, zuǒbian bèi sīdiào le.', 'Đây là nửa bên phải, nửa bên trái đã bị xé mất.']
      ] },
      { key: 'left', emoji: '🗑️', name: ['垃圾桶里的纸', 'lājītǒng li de zhǐ', 'tờ giấy trong thùng rác'], lines: [
        ['这也是半张纸，是左边的。', 'Zhè yě shì bàn zhāng zhǐ, shì zuǒbian de.', 'Đây cũng là nửa tờ giấy, là nửa bên trái.'],
        ['第一行：“女”。第二行：“生日”。', 'Dì yī háng: “nǚ”. Dì èr háng: “shēngrì”.', 'Dòng một: “nữ”. Dòng hai: “sinh nhật”.']
      ] },
      { key: 'shift', emoji: '🕘', name: ['上班记录', 'shàngbān jìlù', 'sổ chấm công'], lines: [
        ['小马：昨天下午五点下班。', 'Xiǎomǎ: zuótiān xiàwǔ wǔ diǎn xiàbān.', 'Ngựa con: tan làm lúc năm giờ chiều qua.'],
        ['小鸡：昨天晚上九点下班，最后关门。', 'Xiǎojī: zuótiān wǎnshang jiǔ diǎn xiàbān, zuìhòu guān mén.', 'Gà con: tan làm lúc chín giờ tối qua, là người đóng cửa sau cùng.']
      ] },
      { key: 'ticket', emoji: '🚄', name: ['高铁票', 'gāotiě piào', 'vé tàu cao tốc'], lines: [
        ['西安到宝鸡，今天下午三点。', 'Xī’ān dào Bǎojī, jīntiān xiàwǔ sān diǎn.', 'Tây An đến Bảo Kê, ba giờ chiều nay.'],
        ['乘客：小鸡。', 'Chéngkè: Xiǎojī.', 'Hành khách: Gà con.']
      ] },
      { key: 'phone', emoji: '📱', name: ['店里的电话留言', 'diàn li de diànhuà liúyán', 'lời nhắn trong điện thoại quán'], lines: [
        ['“孩子，妈妈做梦都想吃你做的面。”', '“Háizi, māma zuòmèng dōu xiǎng chī nǐ zuò de miàn.”', '“Con à, mẹ nằm mơ cũng muốn ăn mì con nấu.”'],
        ['“明天你能回宝鸡看我吗？”', '“Míngtiān nǐ néng huí Bǎojī kàn wǒ ma?”', '“Ngày mai con về Bảo Kê thăm mẹ được không?”']
      ] }
    ],
    suspects: [
      { key: 'horse', emoji: '🐴', name: ['小马', 'Xiǎomǎ', 'Ngựa con, bưng bê'], says: [
        ['姓马的人那么多，为什么只看我？', 'Xìng Mǎ de rén nàme duō, wèishénme zhǐ kàn wǒ?', 'Người họ Mã nhiều thế, sao chỉ nhìn mỗi tôi?'],
        ['昨天天还没黑，我就回家了。', 'Zuótiān tiān hái méi hēi, wǒ jiù huí jiā le.', 'Hôm qua trời chưa tối tôi đã về nhà rồi.'],
        ['说真的，我也想看看那本菜谱。', 'Shuō zhēn de, wǒ yě xiǎng kànkan nà běn càipǔ.', 'Nói thật là tôi cũng muốn xem cuốn công thức đó.']
      ] },
      { key: 'chick', emoji: '🐤', name: ['小鸡', 'Xiǎojī', 'Gà con, học việc'], says: [
        ['昨天下午五点，我跟小马一起走的。', 'Zuótiān xiàwǔ wǔ diǎn, wǒ gēn Xiǎomǎ yìqǐ zǒu de.', 'Năm giờ chiều qua, em về cùng Ngựa con.'],
        ['我的老家在宝鸡，离西安不远。', 'Wǒ de lǎojiā zài Bǎojī, lí Xī’ān bù yuǎn.', 'Quê em ở Bảo Kê, cách Tây An không xa.'],
        ['今天我哪儿也不去，一直在店里。', 'Jīntiān wǒ nǎr yě bú qù, yìzhí zài diàn li.', 'Hôm nay em không đi đâu cả, ở quán suốt.']
      ] },
      { key: 'fox', emoji: '🦊', name: ['胡老板', 'Hú lǎobǎn', 'Ông chủ Hồ, quán đối diện'], says: [
        ['我想花一万块买菜谱，牛师傅不卖！', 'Wǒ xiǎng huā yíwàn kuài mǎi càipǔ, Niú shīfu bú mài!', 'Tôi muốn bỏ mười nghìn tệ mua công thức, bác Trâu không bán!'],
        ['他的客人比我的多，我当然着急。', 'Tā de kèren bǐ wǒ de duō, wǒ dāngrán zháojí.', 'Khách của ông ấy đông hơn khách của tôi, dĩ nhiên tôi sốt ruột.'],
        ['可是昨天晚上，我在自己店里洗碗。', 'Kěshì zuótiān wǎnshang, wǒ zài zìjǐ diàn li xǐ wǎn.', 'Nhưng tối qua tôi rửa bát ở quán của mình.']
      ] }
    ],
    lies: [
      { suspect: 'chick', say: 0, clues: ['shift'], reply: ['嗯……是我关的门。我忘了要签名。', 'Ǹg… shì wǒ guān de mén. Wǒ wàngle yào qiānmíng.', 'Ừm… là em đóng cửa. Em quên là phải ký tên.'] },
      { suspect: 'chick', say: 2, clues: ['ticket'], reply: ['我的车票！我找了它一个早上……', 'Wǒ de chēpiào! Wǒ zhǎole tā yí gè zǎoshang…', 'Vé tàu của em! Em tìm nó cả buổi sáng…'] }
    ],
    solve: [
      { q: ['两张纸放在一起，第一行是什么字？', 'Liǎng zhāng zhǐ fàng zài yìqǐ, dì yī háng shì shénme zì?', 'Ghép hai mảnh giấy lại, dòng một là chữ gì?'], clue: 'left', options: [['妈', 'mā', 'mẹ'], ['吗', 'ma', 'trợ từ để hỏi'], ['码', 'mǎ', 'mã số']] },
      { q: ['谁拿走了菜谱？', 'Shéi názǒule càipǔ?', 'Ai đã lấy cuốn công thức?'], clue: 'shift', options: [['小鸡', 'Xiǎojī', 'Gà con'], ['小马', 'Xiǎomǎ', 'Ngựa con'], ['胡老板', 'Hú lǎobǎn', 'Ông chủ Hồ']] },
      { q: ['为什么要拿菜谱？', 'Wèishénme yào ná càipǔ?', 'Vì sao lại lấy cuốn công thức?'], clue: 'phone', options: [['想给过生日的妈妈做面', 'xiǎng gěi guò shēngrì de māma zuò miàn', 'muốn nấu mì cho mẹ nhân sinh nhật'], ['想卖一万块钱', 'xiǎng mài yíwàn kuài qián', 'muốn bán lấy mười nghìn tệ'], ['想自己开一家面馆', 'xiǎng zìjǐ kāi yì jiā miànguǎn', 'muốn tự mở một quán mì']] }
    ],
    truth: [
      ['“女”和“马”放在一起，就是“妈”：妈，生日快乐！', '“Nǚ” hé “mǎ” fàng zài yìqǐ, jiùshì “mā”: Mā, shēngrì kuàilè!', '“Nữ” và “mã” ghép lại chính là “mẹ”: Mẹ ơi, chúc mừng sinh nhật!'],
      ['小鸡写坏了生日卡，就把它撕了；她怕做不好面，又拿了菜谱。', 'Xiǎojī xiěhuàile shēngrìkǎ, jiù bǎ tā sī le; tā pà zuò bu hǎo miàn, yòu nále càipǔ.', 'Gà con viết hỏng thiệp sinh nhật nên xé đi; em sợ nấu mì không ngon nên lại lấy cuốn công thức.'],
      ['牛师傅笑了：“傻孩子，你问我，我就教你啊！”', 'Niú shīfu xiào le: “Shǎ háizi, nǐ wèn wǒ, wǒ jiù jiāo nǐ a!”', 'Bác Trâu cười: “Ngốc ạ, cháu cứ hỏi là bác dạy ngay mà!”'],
      ['一位老客人刚走，杯子里还有茉莉花茶，下面是第四张旧车票。', 'Yí wèi lǎo kèren gāng zǒu, bēizi li hái yǒu mòlìhuāchá, xiàmiàn shì dì sì zhāng jiù chēpiào.', 'Một vị khách già vừa đi, trong cốc còn trà hoa nhài, bên dưới là tấm vé cũ thứ tư.']
    ],
    card: '是'
  },
  {
    key: 'train-river', level: 'HSK3', emoji: '🛶', room: 'halong',
    title: ['漓江上的竹筏', 'Líjiāng shang de zhúfá', 'Chiếc bè tre trên sông Ly'],
    intro: [
      ['桂林的山水真美，二十块钱的后面就有它。', 'Guìlín de shānshuǐ zhēn měi, èrshí kuài qián de hòumiàn jiù yǒu tā.', 'Non nước Quế Lâm đẹp thật, có ngay ở mặt sau tờ hai mươi tệ.'],
      ['昨天晚上，鱼鹰爷爷的竹筏停在兴坪的江边。', 'Zuótiān wǎnshang, Yúyīng yéye de zhúfá tíng zài Xīngpíng de jiāngbiān.', 'Tối qua, bè tre của ông Cốc đậu bên sông ở Hưng Bình.'],
      ['今天早上他去打鱼，竹筏不见了！', 'Jīntiān zǎoshang tā qù dǎ yú, zhúfá bú jiàn le!', 'Sáng nay ông đi đánh cá thì bè tre đã biến mất!'],
      ['是水把它带走了，还是有人把它划走了？', 'Shì shuǐ bǎ tā dàizǒu le, háishi yǒu rén bǎ tā huázǒu le?', 'Nước cuốn nó đi, hay có người chèo nó đi?']
    ],
    clues: [
      { key: 'map', emoji: '🗺️', name: ['漓江地图', 'Líjiāng dìtú', 'bản đồ sông Ly'], lines: [
        ['江水从桂林流到九马画山，再流到兴坪。', 'Jiāngshuǐ cóng Guìlín liúdào Jiǔmǎ Huàshān, zài liúdào Xīngpíng.', 'Nước sông chảy từ Quế Lâm đến núi Cửu Mã Họa Sơn, rồi chảy đến Hưng Bình.'],
        ['最后，江水往南流到阳朔。', 'Zuìhòu, jiāngshuǐ wǎng nán liúdào Yángshuò.', 'Cuối cùng, nước sông chảy về phía nam đến Dương Sóc.']
      ] },
      { key: 'raft', emoji: '🛶', name: ['找到的竹筏', 'zhǎodào de zhúfá', 'chiếc bè tìm thấy'], lines: [
        ['竹筏在九马画山下面，卡在大石头中间。', 'Zhúfá zài Jiǔmǎ Huàshān xiàmiàn, qiǎ zài dà shítou zhōngjiān.', 'Bè tre ở dưới chân núi Cửu Mã Họa Sơn, mắc kẹt giữa những tảng đá to.'],
        ['绳子没有断，是用手打开的。', 'Shéngzi méiyǒu duàn, shì yòng shǒu dǎkāi de.', 'Dây không đứt, mà được cởi bằng tay.']
      ] },
      { key: 'noodles', emoji: '🍲', name: ['米粉店的小票', 'mǐfěndiàn de xiǎopiào', 'hóa đơn quán bún'], lines: [
        ['水牛，桂林米粉，八碗。', 'Shuǐniú, Guìlín mǐfěn, bā wǎn.', 'Trâu nước, bún Quế Lâm, tám bát.'],
        ['老板写：他吃完就在店里睡着了，睡到天亮。', 'Lǎobǎn xiě: tā chīwán jiù zài diàn li shuìzháo le, shuìdào tiānliàng.', 'Chủ quán ghi: ăn xong anh ta ngủ luôn trong quán, ngủ đến sáng.']
      ] },
      { key: 'painting', emoji: '🎨', name: ['小鹿的画', 'Xiǎolù de huà', 'bức tranh của Hươu con'], lines: [
        ['画的是九马画山，太阳刚刚出来。', 'Huà de shì Jiǔmǎ Huàshān, tàiyáng gānggāng chūlái.', 'Tranh vẽ núi Cửu Mã Họa Sơn, mặt trời vừa mọc.'],
        ['颜色还没干，是今天早上在那儿画的。', 'Yánsè hái méi gān, shì jīntiān zǎoshang zài nàr huà de.', 'Màu còn chưa khô, được vẽ ở đó sáng nay.']
      ] },
      { key: 'letter', emoji: '✉️', name: ['学校的信', 'xuéxiào de xìn', 'thư của trường'], lines: [
        ['小鹿同学：请画一张九马画山的日出。', 'Xiǎolù tóngxué: qǐng huà yì zhāng Jiǔmǎ Huàshān de rìchū.', 'Em Hươu con: mời em vẽ một bức cảnh mặt trời mọc ở Cửu Mã Họa Sơn.'],
        ['今天是最后一天，画得好就能来上学。', 'Jīntiān shì zuìhòu yì tiān, huà de hǎo jiù néng lái shàngxué.', 'Hôm nay là ngày cuối cùng, vẽ đẹp thì được vào học.']
      ] }
    ],
    suspects: [
      { key: 'buffalo', emoji: '🐃', name: ['水牛', 'Shuǐniú', 'Trâu nước'], says: [
        ['这儿我力气最大，划船像玩儿一样。', 'Zhèr wǒ lìqi zuì dà, huá chuán xiàng wánr yíyàng.', 'Ở đây tôi khỏe nhất, chèo thuyền cứ như chơi.'],
        ['昨天晚上我吃了八碗米粉，才半饱。', 'Zuótiān wǎnshang wǒ chīle bā wǎn mǐfěn, cái bàn bǎo.', 'Tối qua tôi ăn tám bát bún mà mới lưng bụng.'],
        ['吃完我就睡了，天亮了才醒。', 'Chīwán wǒ jiù shuì le, tiān liàng le cái xǐng.', 'Ăn xong là tôi ngủ, trời sáng mới dậy.']
      ] },
      { key: 'turtle', emoji: '🐢', name: ['龟爷爷', 'Guī yéye', 'Ông Rùa, khách du lịch'], says: [
        ['又见面了！我是坐火车来旅游的。', 'Yòu jiànmiàn le! Wǒ shì zuò huǒchē lái lǚyóu de.', 'Lại gặp nhau rồi! Ông đi tàu đến đây du lịch.'],
        ['我不会划船，但是我会游泳。', 'Wǒ bú huì huá chuán, dànshì wǒ huì yóuyǒng.', 'Ông không biết chèo thuyền, nhưng ông biết bơi.'],
        ['天还没亮，我听见江上有划水的声音。', 'Tiān hái méi liàng, wǒ tīngjiàn jiāng shang yǒu huá shuǐ de shēngyīn.', 'Trời chưa sáng, ông nghe thấy tiếng chèo nước trên sông.']
      ] },
      { key: 'deer', emoji: '🦌', name: ['小鹿', 'Xiǎolù', 'Hươu con'], says: [
        ['我从小就喜欢画画儿。', 'Wǒ cóngxiǎo jiù xǐhuan huà huàr.', 'Em thích vẽ từ nhỏ.'],
        ['没有人划竹筏，是江水把它带走的。', 'Méiyǒu rén huá zhúfá, shì jiāngshuǐ bǎ tā dàizǒu de.', 'Không ai chèo bè cả, là nước sông cuốn nó đi.'],
        ['九马画山？我还没去过呢。', 'Jiǔmǎ Huàshān? Wǒ hái méi qùguo ne.', 'Cửu Mã Họa Sơn à? Em còn chưa đến đó bao giờ.']
      ] }
    ],
    lies: [
      { suspect: 'deer', say: 1, clues: ['map', 'raft'], reply: ['对啊，江水不会往上流……', 'Duì a, jiāngshuǐ bú huì wǎng shàng liú…', 'Ừ nhỉ, nước sông đâu có chảy ngược lên…'] },
      { suspect: 'deer', say: 2, clues: ['painting'], reply: ['我的画！别碰，颜色还没干！', 'Wǒ de huà! Bié pèng, yánsè hái méi gān!', 'Tranh của em! Đừng chạm vào, màu chưa khô!'] }
    ],
    solve: [
      { q: ['竹筏是怎么到九马画山的？', 'Zhúfá shì zěnme dào Jiǔmǎ Huàshān de?', 'Chiếc bè đến Cửu Mã Họa Sơn bằng cách nào?'], clue: 'map', options: [['有人划过去的', 'yǒu rén huá guòqù de', 'có người chèo đến'], ['江水带过去的', 'jiāngshuǐ dài guòqù de', 'nước sông cuốn đến'], ['绳子断了，风吹过去的', 'shéngzi duàn le, fēng chuī guòqù de', 'dây đứt, gió thổi đến']] },
      { q: ['谁划走了竹筏？', 'Shéi huázǒule zhúfá?', 'Ai đã chèo chiếc bè đi?'], clue: 'painting', options: [['小鹿', 'Xiǎolù', 'Hươu con'], ['水牛', 'Shuǐniú', 'Trâu nước'], ['龟爷爷', 'Guī yéye', 'Ông Rùa']] },
      { q: ['为什么天没亮就走？', 'Wèishénme tiān méi liàng jiù zǒu?', 'Vì sao trời chưa sáng đã đi?'], clue: 'letter', options: [['要去画日出', 'yào qù huà rìchū', 'để kịp vẽ mặt trời mọc'], ['要去打鱼', 'yào qù dǎ yú', 'để đi đánh cá'], ['要去桂林坐火车', 'yào qù Guìlín zuò huǒchē', 'để đi Quế Lâm bắt tàu']] }
    ],
    truth: [
      ['小鹿要画日出，可是那么早没有船，她就自己划走了竹筏。', 'Xiǎolù yào huà rìchū, kěshì nàme zǎo méiyǒu chuán, tā jiù zìjǐ huázǒule zhúfá.', 'Hươu con phải vẽ cảnh mặt trời mọc, nhưng sớm thế thì không có thuyền, em bèn tự chèo bè đi.'],
      ['没想到竹筏卡住了，她只好走路回来，不敢告诉鱼鹰爷爷。', 'Méi xiǎngdào zhúfá qiǎzhù le, tā zhǐhǎo zǒulù huílái, bù gǎn gàosu Yúyīng yéye.', 'Không ngờ bè bị mắc kẹt, em đành đi bộ về, không dám nói với ông Cốc.'],
      ['爷爷看了画，笑着说：“以后叫我一声，我送你去！”', 'Yéye kànle huà, xiàozhe shuō: “Yǐhòu jiào wǒ yì shēng, wǒ sòng nǐ qù!”', 'Ông xem tranh rồi cười nói: “Lần sau gọi ông một tiếng, ông đưa cháu đi!”'],
      ['竹筏上有第五张旧车票，还有一张去成都的新车票，是给你的！', 'Zhúfá shang yǒu dì wǔ zhāng jiù chēpiào, hái yǒu yì zhāng qù Chéngdū de xīn chēpiào, shì gěi nǐ de!', 'Trên bè có tấm vé cũ thứ năm, và một tấm vé mới đi Thành Đô, là dành cho bạn!']
    ],
    card: '家'
  },
  {
    key: 'train-home', level: 'HSK3', emoji: '🧧', room: 'newyear',
    title: ['除夕夜的火车', 'Chúxī yè de huǒchē', 'Chuyến tàu đêm giao thừa'],
    intro: [
      ['今天是除夕，火车正开往成都，大熊猫的老家。', 'Jīntiān shì Chúxī, huǒchē zhèng kāiwǎng Chéngdū, dàxióngmāo de lǎojiā.', 'Hôm nay là giao thừa, tàu đang chạy về Thành Đô, quê của gấu trúc.'],
      ['我们有五张旧车票，每张上面都有一个字。', 'Wǒmen yǒu wǔ zhāng jiù chēpiào, měi zhāng shàngmiàn dōu yǒu yí gè zì.', 'Chúng mình có năm tấm vé cũ, trên mỗi tấm có một chữ.'],
      ['小鸭说：“今天早上，我也收到了夜行客的信！”', 'Xiǎoyā shuō: “Jīntiān zǎoshang, wǒ yě shōudàole Yèxíngkè de xìn!”', 'Vịt con nói: “Sáng nay, mình cũng nhận được thư của Dạ Hành Khách!”'],
      ['夜行客就在这趟火车上。他到底是谁？', 'Yèxíngkè jiù zài zhè tàng huǒchē shang. Tā dàodǐ shì shéi?', 'Dạ Hành Khách đang ở ngay trên chuyến tàu này. Rốt cuộc là ai?']
    ],
    clues: [
      { key: 'tickets', emoji: '🎫', name: ['五张旧车票', 'wǔ zhāng jiù chēpiào', 'năm tấm vé cũ'], lines: [
        ['五个字是：下、一、站、是、家。', 'Wǔ gè zì shì: xià, yī, zhàn, shì, jiā.', 'Năm chữ là: hạ, nhất, trạm, thị, gia.'],
        ['每张票都有星星小洞，还有茉莉花茶的味道。', 'Měi zhāng piào dōu yǒu xīngxing xiǎo dòng, hái yǒu mòlìhuāchá de wèidào.', 'Vé nào cũng có lỗ hình ngôi sao và mùi trà hoa nhài.']
      ] },
      { key: 'punch', emoji: '✂️', name: ['旧剪票钳', 'jiù jiǎnpiàoqián', 'kìm bấm vé cũ'], lines: [
        ['它剪出来的洞，是星星的样子。', 'Tā jiǎn chūlái de dòng, shì xīngxing de yàngzi.', 'Lỗ do nó bấm ra có hình ngôi sao.'],
        ['它放在三号下铺的枕头旁边。', 'Tā fàng zài sān hào xiàpù de zhěntou pángbiān.', 'Nó nằm cạnh gối của giường dưới số ba.']
      ] },
      { key: 'trips', emoji: '🧳', name: ['乘客记录', 'chéngkè jìlù', 'sổ ghi hành khách'], lines: [
        ['三号下铺，龟爷爷。', 'Sān hào xiàpù, Guī yéye.', 'Giường dưới số ba, ông Rùa.'],
        ['这个冬天去过：哈尔滨、北京、西安、桂林。', 'Zhège dōngtiān qùguo: Hā’ěrbīn, Běijīng, Xī’ān, Guìlín.', 'Mùa đông này đã đi: Cáp Nhĩ Tân, Bắc Kinh, Tây An, Quế Lâm.']
      ] },
      { key: 'photo', emoji: '🖼️', name: ['一张老照片', 'yì zhāng lǎo zhàopiàn', 'một bức ảnh cũ'], lines: [
        ['一位年轻的列车长，一个人在火车上吃饺子。', 'Yí wèi niánqīng de lièchēzhǎng, yí gè rén zài huǒchē shang chī jiǎozi.', 'Một trưởng tàu trẻ tuổi ngồi ăn sủi cảo một mình trên tàu.'],
        ['后面写着：“除夕，今年又不能回家。”', 'Hòumiàn xiězhe: “Chúxī, jīnnián yòu bù néng huí jiā.”', 'Mặt sau viết: “Giao thừa, năm nay lại không về nhà được.”']
      ] },
      { key: 'dinner', emoji: '🥟', name: ['年夜饭的菜单', 'niányèfàn de càidān', 'thực đơn cơm tất niên'], lines: [
        ['客人：小鸭、小猴、小猪、小鸡、小鹿，还有你。', 'Kèren: Xiǎoyā, Xiǎohóu, Xiǎozhū, Xiǎojī, Xiǎolù, hái yǒu nǐ.', 'Khách: Vịt con, Khỉ con, Lợn con, Gà con, Hươu con, và cả bạn.'],
        ['夜行客请客，请准备七双筷子。', 'Yèxíngkè qǐngkè, qǐng zhǔnbèi qī shuāng kuàizi.', 'Dạ Hành Khách mời, xin chuẩn bị bảy đôi đũa.']
      ] }
    ],
    suspects: [
      { key: 'wolf', emoji: '🐺', name: ['小狼', 'Xiǎoláng', 'Sói con, đầu bếp'], says: [
        ['我每天晚上都在火车上，别看我！', 'Wǒ měi tiān wǎnshang dōu zài huǒchē shang, bié kàn wǒ!', 'Tối nào tôi cũng ở trên tàu, đừng nhìn tôi!'],
        ['我天天在餐车做饭，没时间下车玩儿。', 'Wǒ tiāntiān zài cānchē zuò fàn, méi shíjiān xià chē wánr.', 'Ngày nào tôi cũng nấu ăn ở toa ăn, không có thời gian xuống tàu chơi.'],
        ['年夜饭有饺子和鱼，没有烤鸭，放心吧。', 'Niányèfàn yǒu jiǎozi hé yú, méiyǒu kǎoyā, fàngxīn ba.', 'Cơm tất niên có sủi cảo và cá, không có vịt quay, cứ yên tâm.']
      ] },
      { key: 'cormorant', emoji: '🐦', name: ['鱼鹰爷爷', 'Yúyīng yéye', 'Ông Cốc'], says: [
        ['我是晚上打鱼的，半夜不睡觉很正常。', 'Wǒ shì wǎnshang dǎ yú de, bànyè bú shuìjiào hěn zhèngcháng.', 'Ông đánh cá ban đêm, nửa đêm không ngủ là chuyện thường.'],
        ['这是我第一次离开桂林。', 'Zhè shì wǒ dì yī cì líkāi Guìlín.', 'Đây là lần đầu tiên ông rời Quế Lâm.'],
        ['我去成都看孙子，还带了米粉。', 'Wǒ qù Chéngdū kàn sūnzi, hái dàile mǐfěn.', 'Ông đi Thành Đô thăm cháu, còn mang theo bún.']
      ] },
      { key: 'turtle', emoji: '🐢', name: ['龟爷爷', 'Guī yéye', 'Ông Rùa'], says: [
        ['剪票钳？我从来没见过那种东西。', 'Jiǎnpiàoqián? Wǒ cónglái méi jiànguo nà zhǒng dōngxi.', 'Kìm bấm vé à? Ông chưa từng thấy thứ đó.'],
        ['来，喝杯茶吧，是茉莉花茶。', 'Lái, hē bēi chá ba, shì mòlìhuāchá.', 'Nào, uống chén trà đi, trà hoa nhài đấy.'],
        ['这个冬天，我只去过桂林。', 'Zhège dōngtiān, wǒ zhǐ qùguo Guìlín.', 'Mùa đông này ông chỉ đi mỗi Quế Lâm.']
      ] }
    ],
    lies: [
      { suspect: 'turtle', say: 0, clues: ['punch', 'trips'], reply: ['呵呵，我应该把它藏好一点儿。', 'Hēhē, wǒ yīnggāi bǎ tā cánghǎo yìdiǎnr.', 'Hề hề, đáng lẽ ông phải giấu nó kỹ hơn.'] },
      { suspect: 'turtle', say: 2, clues: ['trips'], reply: ['你看，我走得慢，可是走得很远。', 'Nǐ kàn, wǒ zǒu de màn, kěshì zǒu de hěn yuǎn.', 'Cháu xem, ông đi chậm nhưng đi được rất xa.'] }
    ],
    solve: [
      { q: ['五张车票上的字是什么意思？', 'Wǔ zhāng chēpiào shang de zì shì shénme yìsi?', 'Chữ trên năm tấm vé có nghĩa là gì?'], clue: 'tickets', options: [['火车下一次停的地方，就是家', 'huǒchē xià yí cì tíng de dìfang, jiùshì jiā', 'nơi tàu dừng tiếp theo chính là nhà'], ['家的下面有一个车站', 'jiā de xiàmiàn yǒu yí gè chēzhàn', 'dưới nhà có một ga tàu'], ['一家人都要下车', 'yì jiā rén dōu yào xià chē', 'cả nhà đều phải xuống tàu']] },
      { q: ['谁是夜行客？', 'Shéi shì Yèxíngkè?', 'Ai là Dạ Hành Khách?'], clue: 'trips', options: [['龟爷爷', 'Guī yéye', 'Ông Rùa'], ['小狼', 'Xiǎoláng', 'Sói con'], ['鱼鹰爷爷', 'Yúyīng yéye', 'Ông Cốc']] },
      { q: ['他为什么请大家上这趟火车？', 'Tā wèishénme qǐng dàjiā shàng zhè tàng huǒchē?', 'Vì sao ông ấy mời mọi người lên chuyến tàu này?'], clue: 'photo', options: [['不想再一个人过除夕', 'bù xiǎng zài yí gè rén guò Chúxī', 'không muốn đón giao thừa một mình nữa'], ['想卖掉旧车票', 'xiǎng màidiào jiù chēpiào', 'muốn bán vé tàu cũ'], ['想知道谁是小偷', 'xiǎng zhīdào shéi shì xiǎotōu', 'muốn biết ai là kẻ trộm']] }
    ],
    truth: [
      ['照片里的列车长就是龟爷爷，他在火车上工作了四十年。', 'Zhàopiàn li de lièchēzhǎng jiùshì Guī yéye, tā zài huǒchē shang gōngzuòle sìshí nián.', 'Trưởng tàu trong ảnh chính là ông Rùa, ông đã làm việc trên tàu bốn mươi năm.'],
      ['每年除夕他都送别人回家，自己却没吃过一次团圆饭。', 'Měi nián Chúxī tā dōu sòng biéren huí jiā, zìjǐ què méi chīguo yí cì tuányuánfàn.', 'Giao thừa năm nào ông cũng đưa người khác về nhà, còn mình chưa được ăn bữa cơm đoàn viên nào.'],
      ['今晚，七双筷子，一桌饺子：“你们就是我的家人！”', 'Jīnwǎn, qī shuāng kuàizi, yì zhuō jiǎozi: “Nǐmen jiùshì wǒ de jiārén!”', 'Tối nay, bảy đôi đũa, một bàn sủi cảo: “Các cháu chính là người nhà của ông!”'],
      ['天亮了。“成都，到了！”窗外，一群大熊猫正在等你回家。', 'Tiān liàng le. “Chéngdū, dào le!” Chuāng wài, yì qún dàxióngmāo zhèngzài děng nǐ huí jiā.', 'Trời sáng rồi. “Thành Đô, đã đến!” Ngoài cửa sổ, một đàn gấu trúc đang đợi bạn về nhà.']
    ],
    card: '到'
  }
]

// Pho co. Luat soan ghi o dau cases.js.
// Nhan vat bi an cua mua nay la 花先生: moi the co chu mau xanh la va mot bong hoa xanh lam. Nam chu cua nam
// vu dau ghep thanh 今晚树下见. Manh moi ve ong rai san: thich mau xanh la (vu 2), ngay nao cung mua hoa
// xanh (vu 3), co trong anh cu (vu 4), viet tay trai va hay di dao dem (vu 5).
export const CASES_C = [
  {
    key: 'town-bun', level: 'HSK1', emoji: '🥟', room: 'kitchen',
    title: ['少了四个包子', 'Shǎole sì gè bāozi', 'Thiếu mất bốn cái bánh bao'],
    intro: [
      ['早上，猪老板做了二十个包子。', 'Zǎoshang, Zhū lǎobǎn zuòle èrshí gè bāozi.', 'Buổi sáng, ông chủ Lợn làm hai mươi cái bánh bao.'],
      ['九点，包子都没有了。', 'Jiǔ diǎn, bāozi dōu méiyǒu le.', 'Chín giờ, bánh bao hết sạch.'],
      ['可是他只卖了十六个！', 'Kěshì tā zhǐ màile shíliù gè!', 'Nhưng ông chỉ bán được mười sáu cái!'],
      ['还有四个包子，去哪儿了？', 'Hái yǒu sì gè bāozi, qù nǎr le?', 'Còn bốn cái nữa đi đâu mất rồi?']
    ],
    clues: [
      { key: 'menu', emoji: '📋', name: ['菜单', 'càidān', 'thực đơn'], lines: [
        ['肉包子，三块钱一个。', 'Ròu bāozi, sān kuài qián yí gè.', 'Bánh bao thịt, ba tệ một cái.'],
        ['菜包子，两块钱一个。', 'Cài bāozi, liǎng kuài qián yí gè.', 'Bánh bao rau, hai tệ một cái.']
      ] },
      { key: 'book', emoji: '📒', name: ['老板的本子', 'lǎobǎn de běnzi', 'sổ của ông chủ'], lines: [
        ['菜包子做了十个，都卖了。', 'Cài bāozi zuòle shí gè, dōu mài le.', 'Bánh bao rau làm mười cái, bán hết.'],
        ['肉包子做了十个，卖了六个。', 'Ròu bāozi zuòle shí gè, màile liù gè.', 'Bánh bao thịt làm mười cái, bán sáu cái.']
      ] },
      { key: 'receipt', emoji: '🧾', name: ['马先生的小票', 'Mǎ xiānsheng de xiǎopiào', 'hóa đơn của ông Ngựa'], lines: [
        ['早上七点，六个肉包子。', 'Zǎoshang qī diǎn, liù gè ròu bāozi.', 'Bảy giờ sáng, sáu cái bánh bao thịt.'],
        ['一共十八块钱。', 'Yígòng shíbā kuài qián.', 'Tổng cộng mười tám tệ.']
      ] },
      { key: 'kittens', emoji: '🐾', name: ['门后边', 'mén hòubian', 'phía sau cửa'], lines: [
        ['四只小猫在这儿睡觉。', 'Sì zhī xiǎomāo zài zhèr shuìjiào.', 'Bốn con mèo con đang ngủ ở đây.'],
        ['地上还有一点儿肉。', 'Dìshang hái yǒu yìdiǎnr ròu.', 'Dưới đất còn một ít thịt.']
      ] },
      { key: 'drawing', emoji: '🖍️', name: ['小狗的画儿', 'Xiǎogǒu de huàr', 'bức vẽ của Cún'], lines: [
        ['画儿上有四只小猫。', 'Huàr shang yǒu sì zhī xiǎomāo.', 'Trong tranh có bốn con mèo con.'],
        ['小狗写：“我在门后边认识的朋友。”', 'Xiǎogǒu xiě: “Wǒ zài mén hòubian rènshi de péngyou.”', 'Cún viết: “Những người bạn mình quen ở sau cửa.”']
      ] }
    ],
    suspects: [
      { key: 'horse', emoji: '🐴', name: ['马先生', 'Mǎ xiānsheng', 'Ông Ngựa'], says: [
        ['我太饿了，今天来了两次！', 'Wǒ tài è le, jīntiān láile liǎng cì!', 'Tôi đói quá, hôm nay đến hai lần!'],
        ['第一次，我买了六个肉包子。', 'Dì yī cì, wǒ mǎile liù gè ròu bāozi.', 'Lần đầu, tôi mua sáu cái bánh bao thịt.'],
        ['第二次，包子都没有了。', 'Dì èr cì, bāozi dōu méiyǒu le.', 'Lần thứ hai thì hết bánh rồi.']
      ] },
      { key: 'hen', emoji: '🐔', name: ['鸡妈妈', 'Jī māma', 'Mẹ Gà'], says: [
        ['我有十个孩子，天天很忙。', 'Wǒ yǒu shí gè háizi, tiāntiān hěn máng.', 'Tôi có mười đứa con, ngày nào cũng bận.'],
        ['我买了十个菜包子。', 'Wǒ mǎile shí gè cài bāozi.', 'Tôi mua mười cái bánh bao rau.'],
        ['我们家的人都不吃肉。', 'Wǒmen jiā de rén dōu bù chī ròu.', 'Cả nhà tôi không ai ăn thịt.']
      ] },
      { key: 'dog', emoji: '🐶', name: ['小狗', 'Xiǎogǒu', 'Cún'], says: [
        ['我很喜欢小动物。', 'Wǒ hěn xǐhuan xiǎo dòngwù.', 'Mình rất thích các con vật nhỏ.'],
        ['我买了两个肉包子，给了四块钱。', 'Wǒ mǎile liǎng gè ròu bāozi, gěile sì kuài qián.', 'Mình mua hai cái bánh bao thịt, đưa bốn tệ.'],
        ['门后边？我没去过。', 'Mén hòubian? Wǒ méi qùguo.', 'Sau cửa á? Mình chưa tới đó bao giờ.']
      ] }
    ],
    lies: [
      { suspect: 'dog', say: 1, clues: ['menu', 'book', 'receipt'], reply: ['啊？肉包子三块钱一个？', 'Á? Ròu bāozi sān kuài qián yí gè?', 'Hả? Bánh bao thịt ba tệ một cái à?'] },
      { suspect: 'dog', say: 2, clues: ['drawing'], reply: ['你看到我的画儿了……画得好看吗？', 'Nǐ kàndào wǒ de huàr le… huà de hǎokàn ma?', 'Cậu thấy tranh của mình rồi… vẽ có đẹp không?'] }
    ],
    solve: [
      { q: ['少了什么包子？', 'Shǎole shénme bāozi?', 'Thiếu loại bánh bao nào?'], clue: 'book', options: [['四个肉包子', 'sì gè ròu bāozi', 'bốn cái bánh bao thịt'], ['四个菜包子', 'sì gè cài bāozi', 'bốn cái bánh bao rau'], ['两个肉包子，两个菜包子', 'liǎng gè ròu bāozi, liǎng gè cài bāozi', 'hai cái thịt, hai cái rau']] },
      { q: ['谁拿了包子？', 'Shéi nále bāozi?', 'Ai đã lấy bánh bao?'], clue: 'menu', options: [['小狗', 'Xiǎogǒu', 'Cún'], ['马先生', 'Mǎ xiānsheng', 'Ông Ngựa'], ['鸡妈妈', 'Jī māma', 'Mẹ Gà']] },
      { q: ['包子给谁吃了？', 'Bāozi gěi shéi chī le?', 'Bánh bao đã cho ai ăn?'], clue: 'kittens', options: [['门后边的小猫', 'mén hòubian de xiǎomāo', 'mấy con mèo con sau cửa'], ['鸡妈妈的孩子', 'Jī māma de háizi', 'các con của Mẹ Gà'], ['猪老板', 'Zhū lǎobǎn', 'ông chủ Lợn']] }
    ],
    truth: [
      ['小狗看到四只小猫，它们很饿。', 'Xiǎogǒu kàndào sì zhī xiǎomāo, tāmen hěn è.', 'Cún thấy bốn con mèo con, chúng đói lắm.'],
      ['他没有钱，就拿了四个肉包子。', 'Tā méiyǒu qián, jiù nále sì gè ròu bāozi.', 'Cậu không có tiền nên lấy bốn cái bánh bao thịt.'],
      ['猪老板笑了：“明天你来帮忙，小猫也来吃饭！”', 'Zhū lǎobǎn xiào le: “Míngtiān nǐ lái bāngmáng, xiǎomāo yě lái chīfàn!”', 'Ông chủ Lợn cười: “Mai cháu tới phụ bác, mèo con cũng tới ăn cơm!”'],
      ['桌子上有一张卡片：绿色的字，还有一朵小蓝花。', 'Zhuōzi shang yǒu yì zhāng kǎpiàn: lǜsè de zì, hái yǒu yì duǒ xiǎo lánhuā.', 'Trên bàn có một tấm thẻ: chữ màu xanh lá, kèm một bông hoa nhỏ màu xanh lam.']
    ],
    card: '今'
  },
  {
    key: 'town-lantern', level: 'HSK2', emoji: '🏮', room: 'newyear',
    title: ['变色的灯笼', 'Biànsè de dēnglong', 'Chiếc đèn lồng đổi màu'],
    intro: [
      ['牛爷爷做了一个黄色的大灯笼。', 'Niú yéye zuòle yí gè huángsè de dà dēnglong.', 'Ông Trâu làm một chiếc đèn lồng to màu vàng.'],
      ['昨天晚上，他关门回家了。', 'Zuótiān wǎnshang, tā guānmén huíjiā le.', 'Tối qua, ông đóng cửa tiệm về nhà.'],
      ['今天早上，灯笼变成绿色的了！', 'Jīntiān zǎoshang, dēnglong biànchéng lǜsè de le!', 'Sáng nay, đèn lồng biến thành màu xanh lá!'],
      ['是谁做的？怎么做的？', 'Shì shéi zuò de? Zěnme zuò de?', 'Ai đã làm? Làm bằng cách nào?']
    ],
    clues: [
      { key: 'floor', emoji: '💧', name: ['灯笼下边', 'dēnglong xiàbian', 'phía dưới đèn lồng'], lines: [
        ['地上有一点儿颜料。', 'Dìshang yǒu yìdiǎnr yánliào.', 'Dưới đất có một ít màu vẽ.'],
        ['颜料是蓝色的，不是绿色的。', 'Yánliào shì lánsè de, bú shì lǜsè de.', 'Màu vẽ là màu xanh lam, không phải xanh lá.']
      ] },
      { key: 'artbook', emoji: '🎨', name: ['画画儿的书', 'huà huàr de shū', 'sách dạy vẽ'], lines: [
        ['黄色加蓝色，就是绿色。', 'Huángsè jiā lánsè, jiùshì lǜsè.', 'Màu vàng thêm màu xanh lam là thành xanh lá.'],
        ['黄色加黑色，不好看！', 'Huángsè jiā hēisè, bù hǎokàn!', 'Màu vàng thêm màu đen thì xấu lắm!']
      ] },
      { key: 'shop', emoji: '🧾', name: ['颜料店的本子', 'yánliàodiàn de běnzi', 'sổ của tiệm màu vẽ'], lines: [
        ['昨天，小鸟买了蓝色，小猪买了红色。', 'Zuótiān, Xiǎoniǎo mǎile lánsè, Xiǎozhū mǎile hóngsè.', 'Hôm qua, Chim nhỏ mua màu xanh lam, Lợn con mua màu đỏ.'],
        ['绿色上周就卖完了。', 'Lǜsè shàngzhōu jiù màiwán le.', 'Màu xanh lá đã bán hết từ tuần trước.']
      ] },
      { key: 'letter', emoji: '✉️', name: ['牛爷爷的信', 'Niú yéye de xìn', 'thư của ông Trâu'], lines: [
        ['我最喜欢绿色，像春天的树。', 'Wǒ zuì xǐhuan lǜsè, xiàng chūntiān de shù.', 'Ông thích nhất màu xanh lá, giống cây mùa xuân.'],
        ['可是没有人买绿灯笼。', 'Kěshì méiyǒu rén mǎi lǜ dēnglong.', 'Nhưng chẳng ai mua đèn lồng xanh lá.']
      ] },
      { key: 'calendar', emoji: '📅', name: ['小鸟的日历', 'Xiǎoniǎo de rìlì', 'tờ lịch của Chim nhỏ'], lines: [
        ['星期五：准备礼物。', 'Xīngqīwǔ: zhǔnbèi lǐwù.', 'Thứ sáu: chuẩn bị quà.'],
        ['星期六，今天：牛爷爷的生日！', 'Xīngqīliù, jīntiān: Niú yéye de shēngrì!', 'Thứ bảy, hôm nay: sinh nhật ông Trâu!']
      ] }
    ],
    suspects: [
      { key: 'rabbit', emoji: '🐰', name: ['兔小姐', 'Tù xiǎojiě', 'Cô Thỏ, tiệm hoa'], says: [
        ['你看，我的手是绿色的。', 'Nǐ kàn, wǒ de shǒu shì lǜsè de.', 'Cậu xem, tay tôi màu xanh lá đây.'],
        ['我开花店，每天都拿花和草。', 'Wǒ kāi huādiàn, měi tiān dōu ná huā hé cǎo.', 'Tôi mở tiệm hoa, ngày nào cũng cầm hoa với cỏ.'],
        ['我想买绿色的颜料，可是没买到。', 'Wǒ xiǎng mǎi lǜsè de yánliào, kěshì méi mǎidào.', 'Tôi muốn mua màu xanh lá mà không mua được.']
      ] },
      { key: 'pig', emoji: '🐷', name: ['小猪', 'Xiǎozhū', 'Lợn con'], says: [
        ['我昨天买了颜料，画了一个太阳。', 'Wǒ zuótiān mǎile yánliào, huàle yí gè tàiyáng.', 'Hôm qua mình mua màu, vẽ một ông mặt trời.'],
        ['我的太阳是红色的，很大！', 'Wǒ de tàiyáng shì hóngsè de, hěn dà!', 'Mặt trời của mình màu đỏ, to lắm!'],
        ['后来我的脸也是红色的了。', 'Hòulái wǒ de liǎn yě shì hóngsè de le.', 'Sau đó mặt mình cũng đỏ luôn.']
      ] },
      { key: 'bird', emoji: '🐦', name: ['小鸟', 'Xiǎoniǎo', 'Chim nhỏ'], says: [
        ['绿灯笼多好看啊！', 'Lǜ dēnglong duō hǎokàn a!', 'Đèn lồng xanh lá đẹp biết bao!'],
        ['我没买过蓝色的颜料。', 'Wǒ méi mǎiguo lánsè de yánliào.', 'Mình chưa từng mua màu xanh lam.'],
        ['牛爷爷的生日？我不知道是哪天。', 'Niú yéye de shēngrì? Wǒ bù zhīdào shì nǎ tiān.', 'Sinh nhật ông Trâu à? Mình không biết là hôm nào.']
      ] }
    ],
    lies: [
      { suspect: 'bird', say: 1, clues: ['shop'], reply: ['啊，老板都写下来了？', 'À, lǎobǎn dōu xiě xiàlái le?', 'A, ông chủ ghi lại hết rồi à?'] },
      { suspect: 'bird', say: 2, clues: ['calendar'], reply: ['小点儿声！别让牛爷爷听见！', 'Xiǎo diǎnr shēng! Bié ràng Niú yéye tīngjiàn!', 'Nói nhỏ thôi! Đừng để ông Trâu nghe thấy!'] }
    ],
    solve: [
      { q: ['灯笼怎么变成绿色的？', 'Dēnglong zěnme biànchéng lǜsè de?', 'Đèn lồng biến thành xanh lá bằng cách nào?'], clue: 'artbook', options: [['黄灯笼上画了蓝色', 'huáng dēnglong shang huàle lánsè', 'đèn vàng được tô thêm màu xanh lam'], ['黄灯笼上画了绿色', 'huáng dēnglong shang huàle lǜsè', 'đèn vàng được tô màu xanh lá'], ['黄灯笼上画了红色', 'huáng dēnglong shang huàle hóngsè', 'đèn vàng được tô màu đỏ']] },
      { q: ['是谁画的？', 'Shì shéi huà de?', 'Ai đã tô?'], clue: 'shop', options: [['小鸟', 'Xiǎoniǎo', 'Chim nhỏ'], ['兔小姐', 'Tù xiǎojiě', 'Cô Thỏ'], ['小猪', 'Xiǎozhū', 'Lợn con']] },
      { q: ['为什么这样做？', 'Wèishénme zhèyàng zuò?', 'Vì sao làm vậy?'], clue: 'calendar', options: [['想送牛爷爷生日礼物', 'xiǎng sòng Niú yéye shēngrì lǐwù', 'muốn tặng quà sinh nhật cho ông Trâu'], ['不喜欢牛爷爷', 'bù xǐhuan Niú yéye', 'không thích ông Trâu'], ['想自己开店', 'xiǎng zìjǐ kāi diàn', 'muốn tự mở tiệm']] }
    ],
    truth: [
      ['小鸟知道，牛爷爷最喜欢绿色。', 'Xiǎoniǎo zhīdào, Niú yéye zuì xǐhuan lǜsè.', 'Chim nhỏ biết ông Trâu thích nhất màu xanh lá.'],
      ['绿色卖完了，他就用了蓝色。真有办法！', 'Lǜsè màiwán le, tā jiù yòngle lánsè. Zhēn yǒu bànfǎ!', 'Màu xanh lá hết hàng, cậu bèn dùng màu xanh lam. Giỏi xoay xở thật!'],
      ['牛爷爷笑了：“我七十岁了，第一次有绿灯笼！”', 'Niú yéye xiào le: “Wǒ qīshí suì le, dì yī cì yǒu lǜ dēnglong!”', 'Ông Trâu cười: “Ông bảy mươi tuổi rồi, lần đầu có đèn lồng xanh lá!”'],
      ['门口又有卡片和小蓝花。大家叫那个人“花先生”。', 'Ménkǒu yòu yǒu kǎpiàn hé xiǎo lánhuā. Dàjiā jiào nàge rén “Huā xiānsheng”.', 'Trước cửa lại có tấm thẻ và bông hoa xanh nhỏ. Mọi người gọi người đó là “ông Hoa”.']
    ],
    card: '晚'
  },
  {
    key: 'town-flower', level: 'HSK2', emoji: '🌹', room: 'garden',
    title: ['一、三、五的红花', 'Yī, sān, wǔ de hónghuā', 'Hoa đỏ ngày hai, tư, sáu'],
    intro: [
      ['兔小姐的花店有很多红花。', 'Tù xiǎojiě de huādiàn yǒu hěn duō hónghuā.', 'Tiệm hoa của cô Thỏ có rất nhiều hoa đỏ.'],
      ['可是这个星期，花常常少一朵。', 'Kěshì zhège xīngqī, huā chángcháng shǎo yì duǒ.', 'Nhưng tuần này, hoa cứ hay thiếu một bông.'],
      ['拿花的人留下了钱，没留下名字。', 'Ná huā de rén liúxiàle qián, méi liúxià míngzi.', 'Người lấy hoa để lại tiền, không để lại tên.'],
      ['这个人是谁？', 'Zhège rén shì shéi?', 'Người này là ai?']
    ],
    clues: [
      { key: 'book', emoji: '📒', name: ['花店的本子', 'huādiàn de běnzi', 'sổ của tiệm hoa'], lines: [
        ['星期一、三、五，少了一朵红花。', 'Xīngqīyī, sān, wǔ, shǎole yì duǒ hónghuā.', 'Thứ hai, thứ tư, thứ sáu, thiếu một bông hoa đỏ.'],
        ['星期二、四，没有少。', 'Xīngqī’èr, sì, méiyǒu shǎo.', 'Thứ ba, thứ năm thì không thiếu.']
      ] },
      { key: 'class', emoji: '🎵', name: ['唱歌课的名单', 'chànggē kè de míngdān', 'danh sách lớp hát'], lines: [
        ['星期一、三、五上课，老师是鸟老师。', 'Xīngqīyī, sān, wǔ shàngkè, lǎoshī shì Niǎo lǎoshī.', 'Học thứ hai, tư, sáu, giáo viên là cô Chim.'],
        ['小猴每次都来。', 'Xiǎohóu měi cì dōu lái.', 'Khỉ con buổi nào cũng đến.']
      ] },
      { key: 'songbook', emoji: '📕', name: ['红花旁边的书', 'hónghuā pángbiān de shū', 'quyển sách cạnh hoa đỏ'], lines: [
        ['有人把书忘在花店里了。', 'Yǒu rén bǎ shū wàng zài huādiàn li le.', 'Có người để quên sách trong tiệm hoa.'],
        ['这是小猴的歌本，昨天才买的。', 'Zhè shì Xiǎohóu de gēběn, zuótiān cái mǎi de.', 'Đây là sách hát của Khỉ con, hôm qua mới mua.']
      ] },
      { key: 'desk', emoji: '💐', name: ['鸟老师的桌子', 'Niǎo lǎoshī de zhuōzi', 'bàn của cô Chim'], lines: [
        ['桌子上有三朵红花。', 'Zhuōzi shang yǒu sān duǒ hónghuā.', 'Trên bàn có ba bông hoa đỏ.'],
        ['一张纸上写着：“老师，别难过。”', 'Yì zhāng zhǐ shang xiězhe: “Lǎoshī, bié nánguò.”', 'Trên một tờ giấy viết: “Cô ơi, đừng buồn.”']
      ] },
      { key: 'receipt', emoji: '🧾', name: ['牛爷爷的小票', 'Niú yéye de xiǎopiào', 'hóa đơn của ông Trâu'], lines: [
        ['星期一到星期五，每天一朵蓝花。', 'Xīngqīyī dào xīngqīwǔ, měi tiān yì duǒ lánhuā.', 'Từ thứ hai đến thứ sáu, mỗi ngày một bông hoa xanh lam.'],
        ['没买过红花。', 'Méi mǎiguo hónghuā.', 'Chưa từng mua hoa đỏ.']
      ] }
    ],
    suspects: [
      { key: 'ox', emoji: '🐮', name: ['牛爷爷', 'Niú yéye', 'Ông Trâu'], says: [
        ['我每天早上都来买花。', 'Wǒ měi tiān zǎoshang dōu lái mǎi huā.', 'Sáng nào ông cũng tới mua hoa.'],
        ['买花做什么？这个不能说。', 'Mǎi huā zuò shénme? Zhège bù néng shuō.', 'Mua hoa làm gì à? Cái này không nói được.'],
        ['红花很漂亮，可是我不买红花。', 'Hónghuā hěn piàoliang, kěshì wǒ bù mǎi hónghuā.', 'Hoa đỏ đẹp lắm, nhưng ông không mua hoa đỏ.']
      ] },
      { key: 'dog', emoji: '🐶', name: ['狗先生', 'Gǒu xiānsheng', 'Ông Chó'], says: [
        ['我星期一、三、五休息。', 'Wǒ xīngqīyī, sān, wǔ xiūxi.', 'Tôi được nghỉ thứ hai, tư, sáu.'],
        ['休息的时候，我在家喝茶。', 'Xiūxi de shíhou, wǒ zài jiā hē chá.', 'Lúc nghỉ, tôi ở nhà uống trà.'],
        ['我一闻到花，就不舒服。', 'Wǒ yì wéndào huā, jiù bù shūfu.', 'Cứ ngửi thấy hoa là tôi khó chịu.']
      ] },
      { key: 'monkey', emoji: '🐵', name: ['小猴', 'Xiǎohóu', 'Khỉ con'], says: [
        ['唱歌课？我没上过！', 'Chànggē kè? Wǒ méi shàngguo!', 'Lớp hát á? Mình chưa học bao giờ!'],
        ['这个星期，我没来过花店。', 'Zhège xīngqī, wǒ méi láiguo huādiàn.', 'Tuần này mình chưa tới tiệm hoa lần nào.'],
        ['我爬树爬得很快。', 'Wǒ pá shù pá de hěn kuài.', 'Mình trèo cây nhanh lắm.']
      ] }
    ],
    lies: [
      { suspect: 'monkey', say: 0, clues: ['class', 'songbook'], reply: ['好吧……我唱得很难听，不好意思说。', 'Hǎo ba… wǒ chàng de hěn nántīng, bù hǎoyìsi shuō.', 'Thôi được… mình hát dở lắm nên ngại nói.'] },
      { suspect: 'monkey', say: 1, clues: ['songbook'], reply: ['我的书！我找了一个晚上！', 'Wǒ de shū! Wǒ zhǎole yí gè wǎnshang!', 'Sách của mình! Mình tìm cả buổi tối!'] }
    ],
    solve: [
      { q: ['谁拿了红花？', 'Shéi nále hónghuā?', 'Ai đã lấy hoa đỏ?'], clue: 'class', options: [['小猴', 'Xiǎohóu', 'Khỉ con'], ['牛爷爷', 'Niú yéye', 'Ông Trâu'], ['狗先生', 'Gǒu xiānsheng', 'Ông Chó']] },
      { q: ['红花现在在哪儿？', 'Hónghuā xiànzài zài nǎr?', 'Hoa đỏ giờ ở đâu?'], clue: 'desk', options: [['在鸟老师的桌子上', 'zài Niǎo lǎoshī de zhuōzi shang', 'trên bàn của cô Chim'], ['在牛爷爷的店里', 'zài Niú yéye de diàn li', 'trong tiệm của ông Trâu'], ['在小猴的书包里', 'zài Xiǎohóu de shūbāo li', 'trong cặp của Khỉ con']] },
      { q: ['为什么要送花？', 'Wèishénme yào sòng huā?', 'Vì sao lại tặng hoa?'], clue: 'desk', options: [['想让老师高兴', 'xiǎng ràng lǎoshī gāoxìng', 'muốn cô giáo vui'], ['老师今天过生日', 'lǎoshī jīntiān guò shēngrì', 'hôm nay sinh nhật cô giáo'], ['不想上课', 'bù xiǎng shàngkè', 'không muốn đi học']] }
    ],
    truth: [
      ['鸟老师的家在南方，她很想家。', 'Niǎo lǎoshī de jiā zài nánfāng, tā hěn xiǎng jiā.', 'Nhà cô Chim ở miền Nam, cô rất nhớ nhà.'],
      ['小猴每次上课，都送她一朵红花。', 'Xiǎohóu měi cì shàngkè, dōu sòng tā yì duǒ hónghuā.', 'Mỗi buổi học, Khỉ con đều tặng cô một bông hoa đỏ.'],
      ['鸟老师说：“你唱得最难听，可是你最可爱！”', 'Niǎo lǎoshī shuō: “Nǐ chàng de zuì nántīng, kěshì nǐ zuì kě’ài!”', 'Cô Chim nói: “Em hát dở nhất, nhưng em đáng yêu nhất!”'],
      ['花店的门上，有花先生的第三张卡片。', 'Huādiàn de mén shang, yǒu Huā xiānsheng de dì sān zhāng kǎpiàn.', 'Trên cửa tiệm hoa có tấm thẻ thứ ba của ông Hoa.']
    ],
    card: '树'
  },
  {
    key: 'town-tea', level: 'HSK2', emoji: '🍵', room: 'study',
    title: ['还热的红茶', 'Hái rè de hóngchá', 'Tách trà đen còn nóng'],
    intro: [
      ['茶馆的墙上有一张老照片。', 'Cháguǎn de qiáng shang yǒu yì zhāng lǎo zhàopiàn.', 'Trên tường quán trà có một tấm ảnh cũ.'],
      ['下午两点，猫奶奶出去买菜。', 'Xiàwǔ liǎng diǎn, Māo nǎinai chūqù mǎi cài.', 'Hai giờ chiều, bà Mèo ra ngoài đi chợ.'],
      ['四点她回来，照片不见了！', 'Sì diǎn tā huílái, zhàopiàn bú jiàn le!', 'Bốn giờ bà về, tấm ảnh biến mất!'],
      ['桌子上还有三杯茶。', 'Zhuōzi shang hái yǒu sān bēi chá.', 'Trên bàn còn ba cốc trà.']
    ],
    clues: [
      { key: 'cups', emoji: '☕', name: ['三杯茶', 'sān bēi chá', 'ba cốc trà'], lines: [
        ['四点，花茶和绿茶都冷了。', 'Sì diǎn, huāchá hé lǜchá dōu lěng le.', 'Lúc bốn giờ, trà hoa và trà xanh đều nguội rồi.'],
        ['可是红茶还很热！', 'Kěshì hóngchá hái hěn rè!', 'Nhưng trà đen vẫn còn rất nóng!']
      ] },
      { key: 'order', emoji: '📋', name: ['客人点的茶', 'kèren diǎn de chá', 'trà khách gọi'], lines: [
        ['小羊：花茶。马先生：绿茶。', 'Xiǎoyáng: huāchá. Mǎ xiānsheng: lǜchá.', 'Cừu con: trà hoa. Ông Ngựa: trà xanh.'],
        ['狗先生：红茶。', 'Gǒu xiānsheng: hóngchá.', 'Ông Chó: trà đen.']
      ] },
      { key: 'chair', emoji: '🪑', name: ['墙边的椅子', 'qiáng biān de yǐzi', 'chiếc ghế cạnh tường'], lines: [
        ['椅子在放照片的地方下边。', 'Yǐzi zài fàng zhàopiàn de dìfang xiàbian.', 'Chiếc ghế ở ngay dưới chỗ treo ảnh.'],
        ['椅子上有水，是红茶。', 'Yǐzi shang yǒu shuǐ, shì hóngchá.', 'Trên ghế có nước, là trà đen.']
      ] },
      { key: 'label', emoji: '🏷️', name: ['照片的介绍', 'zhàopiàn de jièshào', 'lời giới thiệu tấm ảnh'], lines: [
        ['四十年前，大家在树下看灯笼。', 'Sìshí nián qián, dàjiā zài shù xià kàn dēnglong.', 'Bốn mươi năm trước, mọi người ngắm đèn lồng dưới gốc cây.'],
        ['这样的照片只有一张。', 'Zhèyàng de zhàopiàn zhǐ yǒu yì zhāng.', 'Ảnh như thế này chỉ có một tấm.']
      ] },
      { key: 'message', emoji: '📱', name: ['照相馆的短信', 'zhàoxiàngguǎn de duǎnxìn', 'tin nhắn của tiệm ảnh'], lines: [
        ['先生，您的老照片脏了。', 'Xiānsheng, nín de lǎo zhàopiàn zāng le.', 'Thưa ông, tấm ảnh cũ của ông bị bẩn.'],
        ['没关系，明天就能弄好。', 'Méi guānxi, míngtiān jiù néng nònghǎo.', 'Không sao, ngày mai là làm lại đẹp được.']
      ] }
    ],
    suspects: [
      { key: 'horse', emoji: '🐴', name: ['马先生', 'Mǎ xiānsheng', 'Ông Ngựa'], says: [
        ['我想买那张照片，猫奶奶不卖！', 'Wǒ xiǎng mǎi nà zhāng zhàopiàn, Māo nǎinai bú mài!', 'Tôi muốn mua tấm ảnh đó, bà Mèo không bán!'],
        ['我喝绿茶，不喝红茶。', 'Wǒ hē lǜchá, bù hē hóngchá.', 'Tôi uống trà xanh, không uống trà đen.'],
        ['两点半我就去车站了。', 'Liǎng diǎn bàn wǒ jiù qù chēzhàn le.', 'Hai rưỡi là tôi đã ra bến xe rồi.']
      ] },
      { key: 'sheep', emoji: '🐑', name: ['小羊', 'Xiǎoyáng', 'Cừu con'], says: [
        ['花茶真好喝，像喝花园！', 'Huāchá zhēn hǎohē, xiàng hē huāyuán!', 'Trà hoa ngon thật, như uống cả vườn hoa!'],
        ['我三点以前就回家写作业了。', 'Wǒ sān diǎn yǐqián jiù huíjiā xiě zuòyè le.', 'Trước ba giờ em đã về nhà làm bài tập rồi.'],
        ['照片太高了，我拿不到。', 'Zhàopiàn tài gāo le, wǒ ná bu dào.', 'Tấm ảnh cao quá, em không với tới.']
      ] },
      { key: 'dog', emoji: '🐶', name: ['狗先生', 'Gǒu xiānsheng', 'Ông Chó'], says: [
        ['我的眼睛不好，看东西要站得很近。', 'Wǒ de yǎnjing bù hǎo, kàn dōngxi yào zhàn de hěn jìn.', 'Mắt tôi kém, nhìn gì cũng phải ghé thật gần.'],
        ['我两点半就走了。', 'Wǒ liǎng diǎn bàn jiù zǒu le.', 'Hai rưỡi là tôi đi rồi.'],
        ['我没去过墙那边。', 'Wǒ méi qùguo qiáng nàbian.', 'Tôi chưa hề qua phía bức tường.']
      ] }
    ],
    lies: [
      { suspect: 'dog', say: 1, clues: ['cups', 'order'], reply: ['啊……我的茶还是热的？', 'À… wǒ de chá háishi rè de?', 'À… trà của tôi vẫn còn nóng à?'] },
      { suspect: 'dog', say: 2, clues: ['chair', 'order'], reply: ['对不起！我只想看清楚一点儿……', 'Duìbuqǐ! Wǒ zhǐ xiǎng kàn qīngchu yìdiǎnr…', 'Xin lỗi! Tôi chỉ muốn nhìn cho rõ hơn chút thôi…'] }
    ],
    solve: [
      { q: ['谁拿走了照片？', 'Shéi názǒule zhàopiàn?', 'Ai đã lấy tấm ảnh?'], clue: 'cups', options: [['狗先生', 'Gǒu xiānsheng', 'Ông Chó'], ['马先生', 'Mǎ xiānsheng', 'Ông Ngựa'], ['小羊', 'Xiǎoyáng', 'Cừu con']] },
      { q: ['照片怎么了？', 'Zhàopiàn zěnme le?', 'Tấm ảnh bị làm sao?'], clue: 'chair', options: [['红茶倒在上面了', 'hóngchá dào zài shàngmiàn le', 'bị đổ trà đen lên'], ['卖给别人了', 'mài gěi biéren le', 'bán cho người khác rồi'], ['变成两张了', 'biànchéng liǎng zhāng le', 'biến thành hai tấm']] },
      { q: ['他为什么拿走照片？', 'Tā wèishénme názǒu zhàopiàn?', 'Vì sao ông ấy lấy tấm ảnh đi?'], clue: 'message', options: [['想弄好照片', 'xiǎng nònghǎo zhàopiàn', 'muốn làm tấm ảnh đẹp lại'], ['想要很多钱', 'xiǎng yào hěn duō qián', 'muốn có nhiều tiền'], ['不喜欢猫奶奶', 'bù xǐhuan Māo nǎinai', 'không thích bà Mèo']] }
    ],
    truth: [
      ['狗先生站在椅子上看照片，茶倒在了上面！', 'Gǒu xiānsheng zhàn zài yǐzi shang kàn zhàopiàn, chá dào zài le shàngmiàn!', 'Ông Chó đứng trên ghế xem ảnh, làm đổ trà lên đó!'],
      ['他很怕，就拿着照片跑去了照相馆。', 'Tā hěn pà, jiù názhe zhàopiàn pǎoqùle zhàoxiàngguǎn.', 'Ông sợ quá, bèn cầm ảnh chạy tới tiệm ảnh.'],
      ['第二天，照片干净了。上面有一个年轻人，拿着一朵蓝花。', 'Dì èr tiān, zhàopiàn gānjìng le. Shàngmiàn yǒu yí gè niánqīngrén, názhe yì duǒ lánhuā.', 'Hôm sau, tấm ảnh sạch rồi. Trong ảnh có một người trẻ tuổi cầm một bông hoa xanh lam.'],
      ['啊，蓝花！茶杯下边，也有花先生的卡片。', 'À, lánhuā! Chábēi xiàbian, yě yǒu Huā xiānsheng de kǎpiàn.', 'A, hoa xanh! Dưới cốc trà cũng có thẻ của ông Hoa.']
    ],
    card: '下'
  },
  {
    key: 'town-sign', level: 'HSK2', emoji: '🪧', room: 'riceterrace',
    title: ['左边还是右边', 'Zuǒbian háishi yòubian', 'Bên trái hay bên phải'],
    intro: [
      ['老街的路口有一个牌子。', 'Lǎo jiē de lùkǒu yǒu yí gè páizi.', 'Ở ngã rẽ phố cổ có một tấm biển.'],
      ['去公园往左走，去饺子店往右走。', 'Qù gōngyuán wǎng zuǒ zǒu, qù jiǎozidiàn wǎng yòu zǒu.', 'Đi công viên thì rẽ trái, tới tiệm sủi cảo thì rẽ phải.'],
      ['今天早上，牌子上的左和右换了！', 'Jīntiān zǎoshang, páizi shang de zuǒ hé yòu huàn le!', 'Sáng nay, trái và phải trên biển bị đổi chỗ!'],
      ['客人想去公园，都走到了饺子店。', 'Kèren xiǎng qù gōngyuán, dōu zǒudàole jiǎozidiàn.', 'Khách muốn đi công viên, ai cũng đi tới tiệm sủi cảo.']
    ],
    clues: [
      { key: 'print', emoji: '✋', name: ['牌子上的手印', 'páizi shang de shǒuyìn', 'dấu tay trên biển'], lines: [
        ['这是左手的手印。', 'Zhè shì zuǒshǒu de shǒuyìn.', 'Đây là dấu tay trái.'],
        ['手印很小，像孩子的手。', 'Shǒuyìn hěn xiǎo, xiàng háizi de shǒu.', 'Dấu tay rất nhỏ, giống tay trẻ con.']
      ] },
      { key: 'photo', emoji: '🖼️', name: ['写字课的照片', 'xiězì kè de zhàopiàn', 'ảnh lớp tập viết'], lines: [
        ['牛爷爷在教小羊写字。', 'Niú yéye zài jiāo Xiǎoyáng xiě zì.', 'Ông Trâu đang dạy Cừu con viết chữ.'],
        ['他们两个都用左手写。', 'Tāmen liǎng gè dōu yòng zuǒshǒu xiě.', 'Cả hai đều viết bằng tay trái.']
      ] },
      { key: 'milk', emoji: '🥛', name: ['牛奶店的本子', 'niúnǎidiàn de běnzi', 'sổ của tiệm sữa'], lines: [
        ['六点半，小羊来买牛奶。', 'Liù diǎn bàn, Xiǎoyáng lái mǎi niúnǎi.', 'Sáu rưỡi, Cừu con đến mua sữa.'],
        ['那时牌子没问题，七点就换了。', 'Nà shí páizi méi wèntí, qī diǎn jiù huàn le.', 'Lúc đó biển vẫn đúng, bảy giờ thì đã bị đổi.']
      ] },
      { key: 'nest', emoji: '🥚', name: ['公园路的草地', 'gōngyuán lù de cǎodì', 'bãi cỏ đường ra công viên'], lines: [
        ['草里有三个小小的鸟蛋。', 'Cǎo li yǒu sān gè xiǎoxiǎo de niǎodàn.', 'Trong cỏ có ba quả trứng chim nho nhỏ.'],
        ['人太多，鸟妈妈就不回来了。', 'Rén tài duō, niǎo māma jiù bù huílái le.', 'Đông người quá thì chim mẹ sẽ không về nữa.']
      ] },
      { key: 'dumpling', emoji: '🥟', name: ['饺子店的本子', 'jiǎozidiàn de běnzi', 'sổ của tiệm sủi cảo'], lines: [
        ['昨天十个客人，今天五十个！', 'Zuótiān shí gè kèren, jīntiān wǔshí gè!', 'Hôm qua mười khách, hôm nay năm mươi!'],
        ['五点到八点，熊老板没出过门。', 'Wǔ diǎn dào bā diǎn, Xióng lǎobǎn méi chūguo mén.', 'Từ năm giờ đến tám giờ, ông chủ Gấu không ra khỏi cửa.']
      ] }
    ],
    suspects: [
      { key: 'bear', emoji: '🐻', name: ['熊老板', 'Xióng lǎobǎn', 'Ông chủ Gấu'], says: [
        ['今天客人真多，我太高兴了！', 'Jīntiān kèren zhēn duō, wǒ tài gāoxìng le!', 'Hôm nay đông khách thật, tôi vui quá!'],
        ['我五点就在店里做饺子。', 'Wǒ wǔ diǎn jiù zài diàn li zuò jiǎozi.', 'Năm giờ tôi đã ở tiệm gói sủi cảo.'],
        ['我的手大，做的饺子也大。', 'Wǒ de shǒu dà, zuò de jiǎozi yě dà.', 'Tay tôi to, sủi cảo tôi gói cũng to.']
      ] },
      { key: 'ox', emoji: '🐮', name: ['牛爷爷', 'Niú yéye', 'Ông Trâu'], says: [
        ['我用左手写字，写了六十年了。', 'Wǒ yòng zuǒshǒu xiě zì, xiěle liùshí nián le.', 'Ông viết tay trái, viết sáu mươi năm rồi.'],
        ['我的手比你的脸还大！', 'Wǒ de shǒu bǐ nǐ de liǎn hái dà!', 'Tay ông còn to hơn mặt cháu!'],
        ['我晚上爱出去走走，早上起得晚。', 'Wǒ wǎnshang ài chūqù zǒuzou, zǎoshang qǐ de wǎn.', 'Buổi tối ông thích ra ngoài đi dạo, sáng dậy muộn.']
      ] },
      { key: 'sheep', emoji: '🐑', name: ['小羊', 'Xiǎoyáng', 'Cừu con'], says: [
        ['我写字用右手。', 'Wǒ xiě zì yòng yòushǒu.', 'Em viết chữ bằng tay phải.'],
        ['今天早上，我睡到八点。', 'Jīntiān zǎoshang, wǒ shuìdào bā diǎn.', 'Sáng nay em ngủ tới tám giờ.'],
        ['我最喜欢小鸟了。', 'Wǒ zuì xǐhuan xiǎoniǎo le.', 'Em thích chim nhỏ nhất.']
      ] }
    ],
    lies: [
      { suspect: 'sheep', say: 0, clues: ['photo'], reply: ['啊，那张照片……我那天很可爱吧？', 'À, nà zhāng zhàopiàn… wǒ nà tiān hěn kě’ài ba?', 'A, tấm ảnh đó… hôm ấy em dễ thương lắm nhỉ?'] },
      { suspect: 'sheep', say: 1, clues: ['milk'], reply: ['好吧，我六点就起床了。', 'Hǎo ba, wǒ liù diǎn jiù qǐchuáng le.', 'Thôi được, em dậy từ sáu giờ.'] }
    ],
    solve: [
      { q: ['牌子是什么时候换的？', 'Páizi shì shénme shíhou huàn de?', 'Biển bị đổi lúc nào?'], clue: 'milk', options: [['六点半到七点', 'liù diǎn bàn dào qī diǎn', 'từ sáu rưỡi đến bảy giờ'], ['五点到六点', 'wǔ diǎn dào liù diǎn', 'từ năm giờ đến sáu giờ'], ['八点以后', 'bā diǎn yǐhòu', 'sau tám giờ']] },
      { q: ['是谁换的？', 'Shì shéi huàn de?', 'Ai đã đổi?'], clue: 'print', options: [['小羊', 'Xiǎoyáng', 'Cừu con'], ['牛爷爷', 'Niú yéye', 'Ông Trâu'], ['熊老板', 'Xióng lǎobǎn', 'Ông chủ Gấu']] },
      { q: ['为什么要换？', 'Wèishénme yào huàn?', 'Vì sao lại đổi?'], clue: 'nest', options: [['想帮鸟妈妈', 'xiǎng bāng niǎo māma', 'muốn giúp chim mẹ'], ['想帮饺子店', 'xiǎng bāng jiǎozidiàn', 'muốn giúp tiệm sủi cảo'], ['不认识左和右', 'bú rènshi zuǒ hé yòu', 'không phân biệt được trái phải']] }
    ],
    truth: [
      ['小羊买牛奶的时候，看见了鸟蛋。', 'Xiǎoyáng mǎi niúnǎi de shíhou, kànjiànle niǎodàn.', 'Lúc đi mua sữa, Cừu con nhìn thấy trứng chim.'],
      ['她换了牌子，客人就不走那条路了。', 'Tā huànle páizi, kèren jiù bù zǒu nà tiáo lù le.', 'Em đổi biển để khách không đi con đường đó nữa.'],
      ['大家做了一个新牌子：“请小声，小鸟在睡觉。”', 'Dàjiā zuòle yí gè xīn páizi: “Qǐng xiǎoshēng, xiǎoniǎo zài shuìjiào.”', 'Mọi người làm một tấm biển mới: “Xin nói nhỏ, chim non đang ngủ.”'],
      ['牌子后边，有花先生的第五张卡片！', 'Páizi hòubian, yǒu Huā xiānsheng de dì wǔ zhāng kǎpiàn!', 'Phía sau tấm biển là tấm thẻ thứ năm của ông Hoa!']
    ],
    card: '见'
  },
  {
    key: 'town-tree', level: 'HSK2', emoji: '🌳', room: 'forest',
    title: ['今晚树下见', 'Jīnwǎn shù xià jiàn', 'Tối nay gặp dưới gốc cây'],
    intro: [
      ['五张卡片在一起，就是“今晚树下见”。', 'Wǔ zhāng kǎpiàn zài yìqǐ, jiùshì “jīnwǎn shù xià jiàn”.', 'Năm tấm thẻ ghép lại thành “tối nay gặp dưới gốc cây”.'],
      ['晚上八点，大家来到老街的大树下。', 'Wǎnshang bā diǎn, dàjiā láidào lǎo jiē de dà shù xià.', 'Tám giờ tối, mọi người đến dưới gốc cây to ở phố cổ.'],
      ['树上都是灯笼，真漂亮！', 'Shù shang dōu shì dēnglong, zhēn piàoliang!', 'Trên cây toàn đèn lồng, đẹp quá!'],
      ['可是，谁是花先生？', 'Kěshì, shéi shì Huā xiānsheng?', 'Nhưng ai là ông Hoa?']
    ],
    clues: [
      { key: 'cards', emoji: '🃏', name: ['五张卡片', 'wǔ zhāng kǎpiàn', 'năm tấm thẻ'], lines: [
        ['字是绿色的，用左手写的。', 'Zì shì lǜsè de, yòng zuǒshǒu xiě de.', 'Chữ màu xanh lá, viết bằng tay trái.'],
        ['每张卡片都有一朵蓝花。', 'Měi zhāng kǎpiàn dōu yǒu yì duǒ lánhuā.', 'Tấm thẻ nào cũng kèm một bông hoa xanh lam.']
      ] },
      { key: 'photo', emoji: '📷', name: ['茶馆的老照片', 'cháguǎn de lǎo zhàopiàn', 'tấm ảnh cũ ở quán trà'], lines: [
        ['一个年轻人拿着蓝花，在树下笑。', 'Yí gè niánqīngrén názhe lánhuā, zài shù xià xiào.', 'Một người trẻ tuổi cầm hoa xanh, cười dưới gốc cây.'],
        ['他的头上有两个角。', 'Tā de tóu shang yǒu liǎng gè jiǎo.', 'Trên đầu người ấy có hai cái sừng.']
      ] },
      { key: 'lamps', emoji: '🏮', name: ['树上的灯笼', 'shù shang de dēnglong', 'đèn lồng trên cây'], lines: [
        ['灯笼是新的，颜料还没干。', 'Dēnglong shì xīn de, yánliào hái méi gān.', 'Đèn lồng còn mới, màu vẽ chưa khô.'],
        ['下边写着：“牛爷爷，今天做。”', 'Xiàbian xiězhe: “Niú yéye, jīntiān zuò.”', 'Bên dưới viết: “Ông Trâu, làm hôm nay.”']
      ] },
      { key: 'teabook', emoji: '📒', name: ['茶馆的本子', 'cháguǎn de běnzi', 'sổ của quán trà'], lines: [
        ['昨天晚上十一点，牛爷爷来喝茶。', 'Zuótiān wǎnshang shíyī diǎn, Niú yéye lái hē chá.', 'Mười một giờ đêm qua, ông Trâu tới uống trà.'],
        ['他的左手上有绿颜料。', 'Tā de zuǒshǒu shang yǒu lǜ yánliào.', 'Trên tay trái ông có dính màu xanh lá.']
      ] },
      { key: 'letter', emoji: '✉️', name: ['没送出去的信', 'méi sòng chūqù de xìn', 'lá thư chưa gửi'], lines: [
        ['我老了，下个月就要关店。', 'Wǒ lǎo le, xià gè yuè jiù yào guān diàn.', 'Tôi già rồi, tháng sau sẽ đóng cửa tiệm.'],
        ['离开以前，我想再见见大家。', 'Líkāi yǐqián, wǒ xiǎng zài jiànjian dàjiā.', 'Trước khi đi, tôi muốn gặp lại mọi người một lần.']
      ] }
    ],
    suspects: [
      { key: 'rabbit', emoji: '🐰', name: ['兔小姐', 'Tù xiǎojiě', 'Cô Thỏ, tiệm hoa'], says: [
        ['我的店里有蓝花，也有绿色的笔。', 'Wǒ de diàn li yǒu lánhuā, yě yǒu lǜsè de bǐ.', 'Tiệm tôi có hoa xanh lam, cũng có bút màu xanh lá.'],
        ['可是我用右手写字。', 'Kěshì wǒ yòng yòushǒu xiě zì.', 'Nhưng tôi viết bằng tay phải.'],
        ['每天来买蓝花的，是一位老人。', 'Měi tiān lái mǎi lánhuā de, shì yí wèi lǎorén.', 'Người ngày nào cũng mua hoa xanh là một người già.']
      ] },
      { key: 'cat', emoji: '🐱', name: ['猫奶奶', 'Māo nǎinai', 'Bà Mèo, quán trà'], says: [
        ['我老了，晚上常常睡不着。', 'Wǒ lǎo le, wǎnshang chángcháng shuì bu zháo.', 'Bà già rồi, ban đêm hay mất ngủ.'],
        ['四十年前，我也在这儿看过灯笼。', 'Sìshí nián qián, wǒ yě zài zhèr kànguo dēnglong.', 'Bốn mươi năm trước, bà cũng từng ngắm đèn lồng ở đây.'],
        ['我只懂茶，不会做灯笼。', 'Wǒ zhǐ dǒng chá, bú huì zuò dēnglong.', 'Bà chỉ rành về trà, không biết làm đèn lồng.']
      ] },
      { key: 'ox', emoji: '🐮', name: ['牛爷爷', 'Niú yéye', 'Ông Trâu'], says: [
        ['我今天休息，没做灯笼。', 'Wǒ jīntiān xiūxi, méi zuò dēnglong.', 'Hôm nay ông nghỉ, không làm đèn lồng.'],
        ['昨天晚上，我八点就睡觉了。', 'Zuótiān wǎnshang, wǒ bā diǎn jiù shuìjiào le.', 'Tối qua, tám giờ ông đã đi ngủ rồi.'],
        ['大家都来了，真好啊。', 'Dàjiā dōu lái le, zhēn hǎo a.', 'Mọi người đến đông đủ, thật là vui.']
      ] }
    ],
    lies: [
      { suspect: 'ox', say: 0, clues: ['lamps'], reply: ['哈哈，我忘了，我写了名字！', 'Hāhā, wǒ wàng le, wǒ xiěle míngzi!', 'Haha, ông quên mất, ông có ghi tên!'] },
      { suspect: 'ox', say: 1, clues: ['teabook'], reply: ['猫奶奶什么都写下来啊……', 'Māo nǎinai shénme dōu xiě xiàlái a…', 'Bà Mèo cái gì cũng ghi lại hết à…'] }
    ],
    solve: [
      { q: ['花先生是谁？', 'Huā xiānsheng shì shéi?', 'Ông Hoa là ai?'], clue: 'photo', options: [['牛爷爷', 'Niú yéye', 'Ông Trâu'], ['猫奶奶', 'Māo nǎinai', 'Bà Mèo'], ['兔小姐', 'Tù xiǎojiě', 'Cô Thỏ']] },
      { q: ['他为什么送卡片？', 'Tā wèishénme sòng kǎpiàn?', 'Vì sao ông gửi những tấm thẻ?'], clue: 'letter', options: [['离开以前想见大家', 'líkāi yǐqián xiǎng jiàn dàjiā', 'muốn gặp mọi người trước khi đi'], ['想多卖几个灯笼', 'xiǎng duō mài jǐ gè dēnglong', 'muốn bán thêm vài chiếc đèn lồng'], ['想过生日', 'xiǎng guò shēngrì', 'muốn tổ chức sinh nhật']] }
    ],
    truth: [
      ['花先生就是牛爷爷！照片里的年轻人也是他。', 'Huā xiānsheng jiùshì Niú yéye! Zhàopiàn li de niánqīngrén yě shì tā.', 'Ông Hoa chính là ông Trâu! Người trẻ trong ảnh cũng là ông.'],
      ['以前，老街的人常常在树下一起吃饭。后来，大家都太忙了。', 'Yǐqián, lǎo jiē de rén chángcháng zài shù xià yìqǐ chīfàn. Hòulái, dàjiā dōu tài máng le.', 'Ngày trước, người phố cổ hay cùng ăn cơm dưới gốc cây. Về sau, ai cũng bận quá.'],
      ['小鸟说：“爷爷，别走！教我做灯笼吧！”', 'Xiǎoniǎo shuō: “Yéye, bié zǒu! Jiāo wǒ zuò dēnglong ba!”', 'Chim nhỏ nói: “Ông ơi, đừng đi! Dạy cháu làm đèn lồng nhé!”'],
      ['牛爷爷笑了。他拿出最后一张卡片，上面写着：“家”。', 'Niú yéye xiào le. Tā náchū zuìhòu yì zhāng kǎpiàn, shàngmiàn xiězhe: “Jiā”.', 'Ông Trâu cười. Ông lấy ra tấm thẻ cuối cùng, trên đó viết: “Nhà”.']
    ],
    card: '家'
  }
]

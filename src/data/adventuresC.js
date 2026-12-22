// Phieu luu phan C: noi quen thuoc hang ngay (vuon thu, sieu thi, tiem banh, rap phim, truong hoc,
// benh vien, tiem cat toc, cong vien giai tri, vuon cay, tiec sinh nhat).
// Quy tac soan (dap an dung dung dau, cau sai phai sai ro) xem o adventures.js.
export const ADVENTURES_C = [
  {
    key: 'zoo',
    level: 'HSK2',
    emoji: '🦁',
    hanzi: '动物园',
    pinyin: 'dòngwùyuán',
    meaning: 'Vườn thú',
    sky: 'day',
    decor: ['🦒', '🌴', '🐘', '🎋', '🦓'],
    intro: 'Gấu mua vé vào vườn thú chơi, mà sao ai cũng nhìn gấu lạ thế nhỉ?',
    scenes: [
      {
        who: { emoji: '👩', hanzi: '售票员阿姨', pinyin: 'shòupiàoyuán āyí', meaning: 'cô bán vé' },
        say: { hanzi: '你是来玩儿的，还是来上班的？', pinyin: 'Nǐ shì lái wánr de, háishi lái shàngbān de?', meaning: 'Cháu đến chơi hay đến làm việc?' },
        options: [
          { hanzi: '我今天是来玩儿的。', pinyin: 'Wǒ jīntiān shì lái wánr de.', meaning: 'Hôm nay cháu đến chơi ạ.', reply: { hanzi: '那要买票，一张二十块！', pinyin: 'Nà yào mǎi piào, yì zhāng èrshí kuài!', meaning: 'Thế thì phải mua vé, hai mươi tệ một vé!' } },
          { hanzi: '是的，我姓熊。', pinyin: 'Shì de, wǒ xìng Xióng.', meaning: 'Vâng, cháu họ Gấu.', reply: { hanzi: '我没问你姓什么啊！', pinyin: 'Wǒ méi wèn nǐ xìng shénme a!', meaning: 'Cô có hỏi cháu họ gì đâu!' } },
          { hanzi: '我上个月来的。', pinyin: 'Wǒ shàng gè yuè lái de.', meaning: 'Cháu đến từ tháng trước.', reply: { hanzi: '上个月来的，还没回家？', pinyin: 'Shàng gè yuè lái de, hái méi huí jiā?', meaning: 'Đến từ tháng trước mà vẫn chưa về nhà à?' } }
        ]
      },
      {
        who: { emoji: '🦒', hanzi: '长颈鹿', pinyin: 'chángjǐnglù', meaning: 'hươu cao cổ' },
        say: { hanzi: '你在下面说什么？我听不见！', pinyin: 'Nǐ zài xiàmiàn shuō shénme? Wǒ tīng bu jiàn!', meaning: 'Bạn nói gì ở dưới đó? Mình không nghe thấy!' },
        options: [
          { hanzi: '我说，你长得真高！', pinyin: 'Wǒ shuō, nǐ zhǎng de zhēn gāo!', meaning: 'Mình nói là bạn cao thật đấy!', reply: { hanzi: '谢谢！下面的天气怎么样？', pinyin: 'Xièxie! Xiàmiàn de tiānqì zěnmeyàng?', meaning: 'Cảm ơn! Thời tiết dưới đó thế nào?' } },
          { hanzi: '听不见？那少穿点儿。', pinyin: 'Tīng bu jiàn? Nà shǎo chuān diǎnr.', meaning: 'Không nghe thấy à? Thế mặc ít đi.', reply: { hanzi: '我是听不见，不是太热！', pinyin: 'Wǒ shì tīng bu jiàn, bú shì tài rè!', meaning: 'Mình không nghe thấy, chứ có nóng đâu!' } },
          { hanzi: '下面没有电话。', pinyin: 'Xiàmiàn méiyǒu diànhuà.', meaning: 'Dưới này không có điện thoại.', reply: { hanzi: '不用电话，你大点儿声！', pinyin: 'Bú yòng diànhuà, nǐ dà diǎnr shēng!', meaning: 'Không cần điện thoại, bạn nói to lên là được!' } }
        ]
      },
      {
        who: { emoji: '🦓', hanzi: '斑马', pinyin: 'bānmǎ', meaning: 'ngựa vằn' },
        say: { hanzi: '你知道过马路要走哪儿吗？', pinyin: 'Nǐ zhīdào guò mǎlù yào zǒu nǎr ma?', meaning: 'Bạn có biết qua đường thì đi ở đâu không?' },
        options: [
          { hanzi: '知道，要走斑马线。', pinyin: 'Zhīdào, yào zǒu bānmǎxiàn.', meaning: 'Biết, phải đi trên vạch "ngựa vằn".', reply: { hanzi: '对！可是别走在我身上！', pinyin: 'Duì! Kěshì bié zǒu zài wǒ shēnshang!', meaning: 'Đúng! Nhưng đừng giẫm lên người mình nhé!' } },
          { hanzi: '知道，要走三天。', pinyin: 'Zhīdào, yào zǒu sān tiān.', meaning: 'Biết, phải đi ba ngày.', reply: { hanzi: '三天？这条路也太宽了吧！', pinyin: 'Sān tiān? Zhè tiáo lù yě tài kuān le ba!', meaning: 'Ba ngày? Con đường này rộng quá rồi đấy!' } },
          { hanzi: '我今天不过生日。', pinyin: 'Wǒ jīntiān bú guò shēngrì.', meaning: 'Hôm nay mình không mừng sinh nhật.', reply: { hanzi: '我说过马路，没说过生日！', pinyin: 'Wǒ shuō guò mǎlù, méi shuō guò shēngrì!', meaning: 'Mình nói qua đường chứ có nói sinh nhật đâu!' } }
        ]
      },
      {
        who: { emoji: '👦', hanzi: '小朋友', pinyin: 'xiǎopéngyǒu', meaning: 'bạn nhỏ' },
        say: { hanzi: '你是熊猫，为什么不在里面？', pinyin: 'Nǐ shì xióngmāo, wèi shénme bú zài lǐmiàn?', meaning: 'Bạn là gấu trúc, sao không ở bên trong?' },
        options: [
          { hanzi: '因为我也是来玩儿的！', pinyin: 'Yīnwèi wǒ yě shì lái wánr de!', meaning: 'Vì mình cũng đến chơi mà!', reply: { hanzi: '真的？那一起去看狮子吧！', pinyin: 'Zhēn de? Nà yìqǐ qù kàn shīzi ba!', meaning: 'Thật à? Vậy cùng đi xem sư tử nhé!' } },
          { hanzi: '因为我就在里面。', pinyin: 'Yīnwèi wǒ jiù zài lǐmiàn.', meaning: 'Vì mình đang ở bên trong mà.', reply: { hanzi: '可是你就站在我前面啊！', pinyin: 'Kěshì nǐ jiù zhàn zài wǒ qiánmiàn a!', meaning: 'Nhưng bạn đang đứng ngay trước mặt mình mà!' } },
          { hanzi: '里面有三个房间。', pinyin: 'Lǐmiàn yǒu sān gè fángjiān.', meaning: 'Bên trong có ba phòng.', reply: { hanzi: '我问为什么，没问有什么！', pinyin: 'Wǒ wèn wèi shénme, méi wèn yǒu shénme!', meaning: 'Mình hỏi vì sao, đâu có hỏi có những gì!' } }
        ]
      },
      {
        who: { emoji: '🦁', hanzi: '大狮子', pinyin: 'dà shīzi', meaning: 'sư tử' },
        say: { hanzi: '动物园要关门了，你最喜欢谁？', pinyin: 'Dòngwùyuán yào guānmén le, nǐ zuì xǐhuan shéi?', meaning: 'Vườn thú sắp đóng cửa rồi, bạn thích ai nhất?' },
        options: [
          { hanzi: '最喜欢你，你真帅！', pinyin: 'Zuì xǐhuan nǐ, nǐ zhēn shuài!', meaning: 'Thích bạn nhất, bạn oai lắm!', reply: { hanzi: '哈哈！这个玩具狮子送给你。', pinyin: 'Hāhā! Zhège wánjù shīzi sòng gěi nǐ.', meaning: 'Haha! Tặng bạn chú sư tử đồ chơi này.' } },
          { hanzi: '好，我去关门。', pinyin: 'Hǎo, wǒ qù guānmén.', meaning: 'Được, để mình đi đóng cửa.', reply: { hanzi: '不用你关！你还没说是谁！', pinyin: 'Bú yòng nǐ guān! Nǐ hái méi shuō shì shéi!', meaning: 'Không cần bạn đóng! Bạn còn chưa nói là ai mà!' } },
          { hanzi: '我最喜欢星期六。', pinyin: 'Wǒ zuì xǐhuan xīngqīliù.', meaning: 'Mình thích thứ bảy nhất.', reply: { hanzi: '星期六住在哪儿？我没见过！', pinyin: 'Xīngqīliù zhù zài nǎr? Wǒ méi jiànguo!', meaning: 'Thứ Bảy sống ở đâu? Mình chưa gặp bao giờ!' } }
        ]
      }
    ],
    souvenir: { emoji: '🧸', hanzi: '玩具狮子', pinyin: 'wánjù shīzi', meaning: 'sư tử đồ chơi' }
  },
  {
    key: 'supermarket',
    level: 'HSK2',
    emoji: '🛒',
    hanzi: '超市',
    pinyin: 'chāoshì',
    meaning: 'Siêu thị',
    sky: 'indoor',
    decor: ['🥛', '🍪', '🧃', '🍫', '🥚'],
    intro: 'Mẹ dặn chỉ mua sữa thôi. Gấu gật đầu chắc nịch rồi đẩy cửa siêu thị...',
    scenes: [
      {
        who: { emoji: '🐶', hanzi: '保安小狗', pinyin: 'bǎo\'ān xiǎogǒu', meaning: 'cún bảo vệ' },
        say: { hanzi: '车在这儿，你要大的还是小的？', pinyin: 'Chē zài zhèr, nǐ yào dà de háishi xiǎo de?', meaning: 'Xe đẩy ở đây, bạn lấy cái to hay cái nhỏ?' },
        options: [
          { hanzi: '小的，我只买牛奶。', pinyin: 'Xiǎo de, wǒ zhǐ mǎi niúnǎi.', meaning: 'Cái nhỏ, mình chỉ mua sữa thôi.', reply: { hanzi: '来这儿的人都这么说！', pinyin: 'Lái zhèr de rén dōu zhème shuō!', meaning: 'Ai đến đây cũng nói thế!' } },
          { hanzi: '都不要，要大的。', pinyin: 'Dōu bú yào, yào dà de.', meaning: 'Không lấy cái nào, lấy cái to.', reply: { hanzi: '那你是要，还是不要？', pinyin: 'Nà nǐ shì yào, háishi bú yào?', meaning: 'Thế bạn lấy hay không lấy?' } },
          { hanzi: '我要中午的。', pinyin: 'Wǒ yào zhōngwǔ de.', meaning: 'Mình lấy cái buổi trưa.', reply: { hanzi: '车没有中午的，也没有晚上的！', pinyin: 'Chē méiyǒu zhōngwǔ de, yě méiyǒu wǎnshang de!', meaning: 'Xe không có loại buổi trưa, cũng không có loại buổi tối!' } }
        ]
      },
      {
        who: { emoji: '🐮', hanzi: '奶牛姐姐', pinyin: 'nǎiniú jiějie', meaning: 'chị bò sữa' },
        say: { hanzi: '牛奶在冰箱里，你看见了吗？', pinyin: 'Niúnǎi zài bīngxiāng li, nǐ kànjiàn le ma?', meaning: 'Sữa ở trong tủ lạnh, em thấy chưa?' },
        options: [
          { hanzi: '看见了，谢谢姐姐！', pinyin: 'Kànjiàn le, xièxie jiějie!', meaning: 'Em thấy rồi, cảm ơn chị!', reply: { hanzi: '不客气，那是我家的牛奶！', pinyin: 'Bú kèqi, nà shì wǒ jiā de niúnǎi!', meaning: 'Không có gì, sữa nhà chị đấy!' } },
          { hanzi: '看见了，在哪儿啊？', pinyin: 'Kànjiàn le, zài nǎr a?', meaning: 'Em thấy rồi, ở đâu thế ạ?', reply: { hanzi: '看见了怎么还问我？', pinyin: 'Kànjiàn le zěnme hái wèn wǒ?', meaning: 'Thấy rồi sao còn hỏi chị?' } },
          { hanzi: '我不冷，我穿毛衣了。', pinyin: 'Wǒ bù lěng, wǒ chuān máoyī le.', meaning: 'Em không lạnh, em mặc áo len rồi.', reply: { hanzi: '在冰箱里的是牛奶，不是你！', pinyin: 'Zài bīngxiāng li de shì niúnǎi, bú shì nǐ!', meaning: 'Ở trong tủ lạnh là sữa, có phải em đâu!' } }
        ]
      },
      {
        who: { emoji: '🐹', hanzi: '小仓鼠', pinyin: 'xiǎo cāngshǔ', meaning: 'chuột hamster' },
        say: { hanzi: '今天饼干买一包送一包，要吗？', pinyin: 'Jīntiān bǐnggān mǎi yì bāo sòng yì bāo, yào ma?', meaning: 'Hôm nay bánh quy mua một gói tặng một gói, lấy không?' },
        options: [
          { hanzi: '真便宜！我买两包。', pinyin: 'Zhēn piányi! Wǒ mǎi liǎng bāo.', meaning: 'Rẻ thế! Mình mua hai gói.', reply: { hanzi: '那再送你两包，一共四包！', pinyin: 'Nà zài sòng nǐ liǎng bāo, yígòng sì bāo!', meaning: 'Vậy tặng thêm hai gói, tổng cộng bốn gói!' } },
          { hanzi: '好，你送我回家吧。', pinyin: 'Hǎo, nǐ sòng wǒ huí jiā ba.', meaning: 'Được, bạn đưa mình về nhà đi.', reply: { hanzi: '我送饼干，不送熊猫！', pinyin: 'Wǒ sòng bǐnggān, bú sòng xióngmāo!', meaning: 'Mình tặng bánh quy, chứ không đưa gấu trúc về!' } },
          { hanzi: '我的包是新买的。', pinyin: 'Wǒ de bāo shì xīn mǎi de.', meaning: 'Túi của mình mới mua đấy.', reply: { hanzi: '很好看，可是里面没有饼干！', pinyin: 'Hěn hǎokàn, kěshì lǐmiàn méiyǒu bǐnggān!', meaning: 'Đẹp lắm, nhưng trong đó làm gì có bánh quy!' } }
        ]
      },
      {
        who: { emoji: '👵', hanzi: '奶奶', pinyin: 'nǎinai', meaning: 'bà cụ' },
        say: { hanzi: '果汁太高了，你能帮我拿一下吗？', pinyin: 'Guǒzhī tài gāo le, nǐ néng bāng wǒ ná yíxià ma?', meaning: 'Nước ép để cao quá, cháu lấy giúp bà được không?' },
        options: [
          { hanzi: '能，您要的是这瓶吗？', pinyin: 'Néng, nín yào de shì zhè píng ma?', meaning: 'Được ạ, bà muốn lấy chai này phải không?', reply: { hanzi: '就是这瓶！你真是好孩子！', pinyin: 'Jiù shì zhè píng! Nǐ zhēn shì hǎo háizi!', meaning: 'Đúng chai này! Cháu ngoan quá!' } },
          { hanzi: '能，我帮您喝完。', pinyin: 'Néng, wǒ bāng nín hēwán.', meaning: 'Được ạ, để cháu uống hết giúp bà.', reply: { hanzi: '别喝！我还没给钱呢！', pinyin: 'Bié hē! Wǒ hái méi gěi qián ne!', meaning: 'Đừng uống! Bà đã trả tiền đâu!' } },
          { hanzi: '奶奶，果汁不贵。', pinyin: 'Nǎinai, guǒzhī bú guì.', meaning: 'Bà ơi, nước ép không đắt đâu ạ.', reply: { hanzi: '我说太高了，没说太贵了！', pinyin: 'Wǒ shuō tài gāo le, méi shuō tài guì le!', meaning: 'Bà bảo cao quá, chứ có bảo đắt quá đâu!' } }
        ]
      },
      {
        who: { emoji: '🐧', hanzi: '收银员企鹅', pinyin: 'shōuyínyuán qǐ\'é', meaning: 'cánh cụt thu ngân' },
        say: { hanzi: '牛奶是你的，这些饼干是谁的？', pinyin: 'Niúnǎi shì nǐ de, zhèxiē bǐnggān shì shéi de?', meaning: 'Sữa là của bạn, còn đống bánh quy này của ai?' },
        options: [
          { hanzi: '也是我的，别告诉妈妈！', pinyin: 'Yě shì wǒ de, bié gàosu māma!', meaning: 'Cũng của mình, đừng mách mẹ nhé!', reply: { hanzi: '哈哈！这个购物袋送给你。', pinyin: 'Hāhā! Zhège gòuwùdài sòng gěi nǐ.', meaning: 'Haha! Tặng bạn cái túi mua sắm này.' } },
          { hanzi: '饼干是昨天的。', pinyin: 'Bǐnggān shì zuótiān de.', meaning: 'Bánh quy là của hôm qua.', reply: { hanzi: '我问谁的，没问哪天的！', pinyin: 'Wǒ wèn shéi de, méi wèn nǎ tiān de!', meaning: 'Mình hỏi của ai, đâu có hỏi của hôm nào!' } },
          { hanzi: '牛奶是白色的。', pinyin: 'Niúnǎi shì báisè de.', meaning: 'Sữa màu trắng.', reply: { hanzi: '我知道！可是饼干呢？', pinyin: 'Wǒ zhīdào! Kěshì bǐnggān ne?', meaning: 'Mình biết! Nhưng còn bánh quy?' } }
        ]
      }
    ],
    souvenir: { emoji: '🛍️', hanzi: '购物袋', pinyin: 'gòuwùdài', meaning: 'túi mua sắm' }
  },
  {
    key: 'bakery',
    level: 'HSK2',
    emoji: '🥐',
    hanzi: '面包店',
    pinyin: 'miànbāodiàn',
    meaning: 'Tiệm bánh mì',
    sky: 'indoor',
    decor: ['🍞', '🥖', '🧁', '🥚', '🍯'],
    intro: 'Tiệm bánh cần người phụ việc. Gấu xắn tay áo, quyết làm ra cái bánh đầu tiên!',
    scenes: [
      {
        who: { emoji: '🐻', hanzi: '面包师傅', pinyin: 'miànbāo shīfu', meaning: 'bác gấu thợ bánh' },
        say: { hanzi: '早上好！你想学做面包吗？', pinyin: 'Zǎoshang hǎo! Nǐ xiǎng xué zuò miànbāo ma?', meaning: 'Chào buổi sáng! Cháu muốn học làm bánh mì không?' },
        options: [
          { hanzi: '想！我先做什么？', pinyin: 'Xiǎng! Wǒ xiān zuò shénme?', meaning: 'Muốn ạ! Cháu làm gì trước ạ?', reply: { hanzi: '先去洗手，洗干净点儿！', pinyin: 'Xiān qù xǐ shǒu, xǐ gānjìng diǎnr!', meaning: 'Đi rửa tay trước, rửa cho sạch nhé!' } },
          { hanzi: '面包不用上学。', pinyin: 'Miànbāo bú yòng shàngxué.', meaning: 'Bánh mì không cần đi học đâu ạ.', reply: { hanzi: '是你学，不是面包学！', pinyin: 'Shì nǐ xué, bú shì miànbāo xué!', meaning: 'Cháu học chứ có phải bánh mì học đâu!' } },
          { hanzi: '我学过游泳。', pinyin: 'Wǒ xuéguo yóuyǒng.', meaning: 'Cháu học bơi rồi ạ.', reply: { hanzi: '我们不在水里做面包啊！', pinyin: 'Wǒmen bú zài shuǐ li zuò miànbāo a!', meaning: 'Mình có làm bánh dưới nước đâu!' } }
        ]
      },
      {
        who: { emoji: '🐝', hanzi: '小蜜蜂', pinyin: 'xiǎo mìfēng', meaning: 'ong nhỏ' },
        say: { hanzi: '面包要甜一点儿，你放糖了吗？', pinyin: 'Miànbāo yào tián yìdiǎnr, nǐ fàng táng le ma?', meaning: 'Bánh mì phải ngọt một chút, bạn cho đường chưa?' },
        options: [
          { hanzi: '还没放，要放多少？', pinyin: 'Hái méi fàng, yào fàng duōshao?', meaning: 'Chưa cho, phải cho bao nhiêu?', reply: { hanzi: '放一点儿，再放我的蜂蜜！', pinyin: 'Fàng yìdiǎnr, zài fàng wǒ de fēngmì!', meaning: 'Một ít thôi, rồi thêm mật ong của mình nữa!' } },
          { hanzi: '还没放假呢。', pinyin: 'Hái méi fàngjià ne.', meaning: 'Vẫn chưa nghỉ lễ mà.', reply: { hanzi: '我说放糖，不是放假！', pinyin: 'Wǒ shuō fàng táng, bú shì fàngjià!', meaning: 'Mình nói cho đường, có phải nghỉ lễ đâu!' } },
          { hanzi: '放了，放在你头上了。', pinyin: 'Fàng le, fàng zài nǐ tóu shang le.', meaning: 'Cho rồi, cho lên đầu bạn rồi.', reply: { hanzi: '啊？我的头怎么这么甜！', pinyin: 'Á? Wǒ de tóu zěnme zhème tián!', meaning: 'Hả? Bảo sao đầu mình ngọt thế!' } }
        ]
      },
      {
        who: { emoji: '🐔', hanzi: '公鸡先生', pinyin: 'gōngjī xiānsheng', meaning: 'chú gà trống' },
        say: { hanzi: '我帮你看时间！要烤多长时间？', pinyin: 'Wǒ bāng nǐ kàn shíjiān! Yào kǎo duō cháng shíjiān?', meaning: 'Để chú canh giờ giúp! Phải nướng bao lâu?' },
        options: [
          { hanzi: '烤二十分钟就好了。', pinyin: 'Kǎo èrshí fēnzhōng jiù hǎo le.', meaning: 'Nướng hai mươi phút là được ạ.', reply: { hanzi: '好，到时间我就大声叫！', pinyin: 'Hǎo, dào shíjiān wǒ jiù dàshēng jiào!', meaning: 'Được, đến giờ chú sẽ gáy thật to!' } },
          { hanzi: '跟我的手一样长。', pinyin: 'Gēn wǒ de shǒu yíyàng cháng.', meaning: 'Dài bằng tay cháu ạ.', reply: { hanzi: '我问时间，不是问面包多长！', pinyin: 'Wǒ wèn shíjiān, bú shì wèn miànbāo duō cháng!', meaning: 'Chú hỏi thời gian, chứ có hỏi bánh dài bao nhiêu đâu!' } },
          { hanzi: '现在是两点。', pinyin: 'Xiànzài shì liǎng diǎn.', meaning: 'Bây giờ là hai giờ ạ.', reply: { hanzi: '几点我知道，我问要多久！', pinyin: 'Jǐ diǎn wǒ zhīdào, wǒ wèn yào duō jiǔ!', meaning: 'Mấy giờ thì chú biết, chú hỏi mất bao lâu cơ!' } }
        ]
      },
      {
        who: { emoji: '🐱', hanzi: '小猫', pinyin: 'xiǎomāo', meaning: 'mèo con' },
        say: { hanzi: '你快看！面包怎么黑了？', pinyin: 'Nǐ kuài kàn! Miànbāo zěnme hēi le?', meaning: 'Nhìn kìa! Sao bánh mì đen rồi?' },
        options: [
          { hanzi: '我睡着了，忘了时间。', pinyin: 'Wǒ shuìzháo le, wàngle shíjiān.', meaning: 'Mình ngủ quên mất, quên cả giờ.', reply: { hanzi: '没关系，黑白的更像你！', pinyin: 'Méi guānxi, hēibái de gèng xiàng nǐ!', meaning: 'Không sao, đen trắng thế này càng giống bạn!' } },
          { hanzi: '因为它太白了。', pinyin: 'Yīnwèi tā tài bái le.', meaning: 'Vì nó trắng quá.', reply: { hanzi: '你再看看，它哪儿白啊？', pinyin: 'Nǐ zài kànkan, tā nǎr bái a?', meaning: 'Bạn nhìn lại đi, nó trắng chỗ nào?' } },
          { hanzi: '黑猫比白猫大。', pinyin: 'Hēi māo bǐ bái māo dà.', meaning: 'Mèo đen to hơn mèo trắng.', reply: { hanzi: '别说猫了，快看面包！', pinyin: 'Bié shuō māo le, kuài kàn miànbāo!', meaning: 'Đừng nói chuyện mèo nữa, nhìn bánh kìa!' } }
        ]
      },
      {
        who: { emoji: '🐻', hanzi: '面包师傅', pinyin: 'miànbāo shīfu', meaning: 'bác gấu thợ bánh' },
        say: { hanzi: '客人都在问，熊猫面包是谁做的？', pinyin: 'Kèrén dōu zài wèn, xióngmāo miànbāo shì shéi zuò de?', meaning: 'Khách đều đang hỏi, bánh gấu trúc do ai làm đấy?' },
        options: [
          { hanzi: '是我做的！好吃吗？', pinyin: 'Shì wǒ zuò de! Hǎochī ma?', meaning: 'Cháu làm đấy ạ! Có ngon không ạ?', reply: { hanzi: '都卖完了！最后一个送给你。', pinyin: 'Dōu màiwán le! Zuìhòu yí gè sòng gěi nǐ.', meaning: 'Bán hết sạch rồi! Cái cuối cùng tặng cháu.' } },
          { hanzi: '是用鸡蛋做的。', pinyin: 'Shì yòng jīdàn zuò de.', meaning: 'Làm bằng trứng gà ạ.', reply: { hanzi: '他们问是谁，不是用什么！', pinyin: 'Tāmen wèn shì shéi, bú shì yòng shénme!', meaning: 'Người ta hỏi ai làm, chứ có hỏi làm bằng gì đâu!' } },
          { hanzi: '是客人问的。', pinyin: 'Shì kèrén wèn de.', meaning: 'Là khách hỏi ạ.', reply: { hanzi: '对，客人问，那是谁做的？', pinyin: 'Duì, kèrén wèn, nà shì shéi zuò de?', meaning: 'Đúng, khách hỏi, thế ai làm?' } }
        ]
      }
    ],
    souvenir: { emoji: '🍞', hanzi: '熊猫面包', pinyin: 'xióngmāo miànbāo', meaning: 'bánh mì gấu trúc' }
  },
  {
    key: 'cinema',
    level: 'HSK2',
    emoji: '🎬',
    hanzi: '电影院',
    pinyin: 'diànyǐngyuàn',
    meaning: 'Rạp chiếu phim',
    sky: 'indoor',
    decor: ['🍿', '🎟️', '🥤', '🎥', '🌟'],
    intro: 'Hôm nay rạp chiếu phim ma. Gấu bảo gấu không sợ. Không sợ chút nào. Thật đấy.',
    scenes: [
      {
        who: { emoji: '🦊', hanzi: '狐狸售票员', pinyin: 'húli shòupiàoyuán', meaning: 'cáo bán vé' },
        say: { hanzi: '七点的票没有了，八点的行吗？', pinyin: 'Qī diǎn de piào méiyǒu le, bā diǎn de xíng ma?', meaning: 'Vé bảy giờ hết rồi, tám giờ được không?' },
        options: [
          { hanzi: '行，我等一个小时。', pinyin: 'Xíng, wǒ děng yí gè xiǎoshí.', meaning: 'Được, mình đợi một tiếng.', reply: { hanzi: '好的！八点的更可怕！', pinyin: 'Hǎo de! Bā diǎn de gèng kěpà!', meaning: 'Được! Suất tám giờ còn đáng sợ hơn!' } },
          { hanzi: '行，给我七点的。', pinyin: 'Xíng, gěi wǒ qī diǎn de.', meaning: 'Được, cho mình vé bảy giờ.', reply: { hanzi: '七点的没有了，真没有了！', pinyin: 'Qī diǎn de méiyǒu le, zhēn méiyǒu le!', meaning: 'Vé bảy giờ hết rồi, hết thật rồi mà!' } },
          { hanzi: '八个人太多了。', pinyin: 'Bā gè rén tài duō le.', meaning: 'Tám người thì đông quá.', reply: { hanzi: '是八点，不是八个人！', pinyin: 'Shì bā diǎn, bú shì bā gè rén!', meaning: 'Tám giờ, chứ không phải tám người!' } }
        ]
      },
      {
        who: { emoji: '🐿️', hanzi: '小松鼠', pinyin: 'xiǎo sōngshǔ', meaning: 'sóc bán bỏng ngô' },
        say: { hanzi: '爆米花有大的和小的，要哪种？', pinyin: 'Bàomǐhuā yǒu dà de hé xiǎo de, yào nǎ zhǒng?', meaning: 'Bỏng ngô có cỡ to và cỡ nhỏ, bạn lấy loại nào?' },
        options: [
          { hanzi: '大的！吃东西就不怕了。', pinyin: 'Dà de! Chī dōngxi jiù bú pà le.', meaning: 'Cỡ to! Ăn vào là hết sợ ngay.', reply: { hanzi: '你还没进去就怕了？', pinyin: 'Nǐ hái méi jìnqu jiù pà le?', meaning: 'Chưa vào mà đã sợ rồi à?' } },
          { hanzi: '两个我都没看过。', pinyin: 'Liǎng gè wǒ dōu méi kànguo.', meaning: 'Cả hai mình đều chưa xem.', reply: { hanzi: '这是吃的，不是看的！', pinyin: 'Zhè shì chī de, bú shì kàn de!', meaning: 'Đây là đồ ăn, đâu phải để xem!' } },
          { hanzi: '我的票是真的。', pinyin: 'Wǒ de piào shì zhēn de.', meaning: 'Vé của mình là vé thật.', reply: { hanzi: '我没说是假的！要大的吗？', pinyin: 'Wǒ méi shuō shì jiǎ de! Yào dà de ma?', meaning: 'Mình có bảo vé giả đâu! Lấy cỡ to nhé?' } }
        ]
      },
      {
        who: { emoji: '🐘', hanzi: '大象', pinyin: 'dàxiàng', meaning: 'bạn voi' },
        say: { hanzi: '我坐在你前面，你看得见吗？', pinyin: 'Wǒ zuò zài nǐ qiánmiàn, nǐ kàn de jiàn ma?', meaning: 'Mình ngồi trước bạn, bạn có nhìn thấy không?' },
        options: [
          { hanzi: '看不见，你太大了！', pinyin: 'Kàn bu jiàn, nǐ tài dà le!', meaning: 'Không thấy, bạn to quá!', reply: { hanzi: '对不起，那我坐你后面吧！', pinyin: 'Duìbuqǐ, nà wǒ zuò nǐ hòumiàn ba!', meaning: 'Xin lỗi nhé, vậy mình ra sau bạn ngồi!' } },
          { hanzi: '我坐在我后面。', pinyin: 'Wǒ zuò zài wǒ hòumiàn.', meaning: 'Mình ngồi sau mình.', reply: { hanzi: '啊？你后面还有一个你？', pinyin: 'Á? Nǐ hòumiàn hái yǒu yí gè nǐ?', meaning: 'Hả? Sau bạn còn một bạn nữa à?' } },
          { hanzi: '我没见过你妈妈。', pinyin: 'Wǒ méi jiànguo nǐ māma.', meaning: 'Mình chưa gặp mẹ bạn bao giờ.', reply: { hanzi: '我妈妈没来，她更大！', pinyin: 'Wǒ māma méi lái, tā gèng dà!', meaning: 'Mẹ mình không đến, mẹ còn to hơn!' } }
        ]
      },
      {
        who: { emoji: '🐭', hanzi: '小老鼠', pinyin: 'xiǎo lǎoshǔ', meaning: 'chuột nhắt' },
        say: { hanzi: '鬼来了！你为什么不看了？', pinyin: 'Guǐ lái le! Nǐ wèi shénme bú kàn le?', meaning: 'Ma đến rồi! Sao bạn không xem nữa?' },
        options: [
          { hanzi: '我怕！他走了告诉我。', pinyin: 'Wǒ pà! Tā zǒule gàosu wǒ.', meaning: 'Mình sợ! Nó đi rồi thì bảo mình nhé.', reply: { hanzi: '他走了……啊，又回来了！', pinyin: 'Tā zǒu le… Á, yòu huílai le!', meaning: 'Nó đi rồi... Á, lại quay lại rồi!' } },
          { hanzi: '因为电影还没开始。', pinyin: 'Yīnwèi diànyǐng hái méi kāishǐ.', meaning: 'Vì phim chưa bắt đầu.', reply: { hanzi: '没开始？那鬼是从哪儿来的？', pinyin: 'Méi kāishǐ? Nà guǐ shì cóng nǎr lái de?', meaning: 'Chưa bắt đầu? Thế con ma ở đâu ra?' } },
          { hanzi: '他买票了吗？', pinyin: 'Tā mǎi piào le ma?', meaning: 'Nó mua vé chưa?', reply: { hanzi: '他在电影里，不用买票！', pinyin: 'Tā zài diànyǐng li, bú yòng mǎi piào!', meaning: 'Nó ở trong phim, cần gì mua vé!' } }
        ]
      },
      {
        who: { emoji: '👻', hanzi: '鬼演员', pinyin: 'guǐ yǎnyuán', meaning: 'diễn viên đóng ma' },
        say: { hanzi: '你好！我就是那个鬼，可怕吗？', pinyin: 'Nǐ hǎo! Wǒ jiù shì nàge guǐ, kěpà ma?', meaning: 'Chào bạn! Mình chính là con ma đó, có đáng sợ không?' },
        options: [
          { hanzi: '太可怕了，我没敢看！', pinyin: 'Tài kěpà le, wǒ méi gǎn kàn!', meaning: 'Sợ lắm, mình không dám xem!', reply: { hanzi: '太好了！这张海报送给你。', pinyin: 'Tài hǎo le! Zhè zhāng hǎibào sòng gěi nǐ.', meaning: 'Tuyệt quá! Tặng bạn tấm áp phích này.' } },
          { hanzi: '你演的老虎很可爱。', pinyin: 'Nǐ yǎn de lǎohǔ hěn kě\'ài.', meaning: 'Bạn đóng con hổ đáng yêu lắm.', reply: { hanzi: '我穿得这么白，哪儿像老虎？', pinyin: 'Wǒ chuān de zhème bái, nǎr xiàng lǎohǔ?', meaning: 'Mình mặc trắng toát thế này, giống hổ chỗ nào?' } },
          { hanzi: '可怕，我笑了一晚上。', pinyin: 'Kěpà, wǒ xiàole yì wǎnshang.', meaning: 'Đáng sợ, mình cười cả buổi tối.', reply: { hanzi: '可怕你还笑？我要哭了！', pinyin: 'Kěpà nǐ hái xiào? Wǒ yào kū le!', meaning: 'Sợ mà còn cười? Mình sắp khóc rồi đây!' } }
        ]
      }
    ],
    souvenir: { emoji: '🖼️', hanzi: '电影海报', pinyin: 'diànyǐng hǎibào', meaning: 'áp phích phim' }
  },
  {
    key: 'school',
    level: 'HSK2',
    emoji: '🏫',
    hanzi: '学校',
    pinyin: 'xuéxiào',
    meaning: 'Trường học',
    sky: 'day',
    decor: ['✏️', '📚', '🎒', '⚽', '📐'],
    intro: 'Ngày đầu đi học, gấu có hai cây bút chì mới. Mà sao chúng giống cây trúc thế nhỉ?',
    scenes: [
      {
        who: { emoji: '🐐', hanzi: '山羊老师', pinyin: 'shānyáng lǎoshī', meaning: 'thầy dê' },
        say: { hanzi: '你是新同学吧？介绍一下自己！', pinyin: 'Nǐ shì xīn tóngxué ba? Jièshào yíxià zìjǐ!', meaning: 'Em là học sinh mới phải không? Giới thiệu bản thân đi!' },
        options: [
          { hanzi: '大家好，我是小熊猫！', pinyin: 'Dàjiā hǎo, wǒ shì xiǎo xióngmāo!', meaning: 'Chào cả lớp, mình là gấu trúc nhỏ!', reply: { hanzi: '欢迎你！请坐在小青蛙旁边。', pinyin: 'Huānyíng nǐ! Qǐng zuò zài xiǎo qīngwā pángbiān.', meaning: 'Chào mừng em! Em ngồi cạnh ếch con nhé.' } },
          { hanzi: '他叫小明，今年九岁。', pinyin: 'Tā jiào Xiǎomíng, jīnnián jiǔ suì.', meaning: 'Bạn ấy tên Tiểu Minh, năm nay chín tuổi.', reply: { hanzi: '请介绍你自己，不是他！', pinyin: 'Qǐng jièshào nǐ zìjǐ, bú shì tā!', meaning: 'Giới thiệu em cơ, không phải bạn ấy!' } },
          { hanzi: '老师，我不认识我。', pinyin: 'Lǎoshī, wǒ bú rènshi wǒ.', meaning: 'Thưa thầy, em không quen em.', reply: { hanzi: '那你们今天认识一下吧！', pinyin: 'Nà nǐmen jīntiān rènshi yíxià ba!', meaning: 'Thế hôm nay hai em làm quen với nhau đi!' } }
        ]
      },
      {
        who: { emoji: '🐸', hanzi: '小青蛙', pinyin: 'xiǎo qīngwā', meaning: 'ếch con' },
        say: { hanzi: '我忘带铅笔了，能用你的吗？', pinyin: 'Wǒ wàng dài qiānbǐ le, néng yòng nǐ de ma?', meaning: 'Mình quên mang bút chì rồi, dùng của bạn được không?' },
        options: [
          { hanzi: '能，我带了两支。', pinyin: 'Néng, wǒ dàile liǎng zhī.', meaning: 'Được, mình mang hai cây.', reply: { hanzi: '谢谢！咦，谁咬过它？', pinyin: 'Xièxie! Yí, shéi yǎoguo tā?', meaning: 'Cảm ơn! Ơ, ai gặm nó thế này?' } },
          { hanzi: '能，我也没带。', pinyin: 'Néng, wǒ yě méi dài.', meaning: 'Được, mình cũng không mang.', reply: { hanzi: '那我们用手指写字吗？', pinyin: 'Nà wǒmen yòng shǒuzhǐ xiě zì ma?', meaning: 'Thế bọn mình viết bằng ngón tay à?' } },
          { hanzi: '我忘了你是谁。', pinyin: 'Wǒ wàngle nǐ shì shéi.', meaning: 'Mình quên mất bạn là ai rồi.', reply: { hanzi: '我就坐在你旁边啊！', pinyin: 'Wǒ jiù zuò zài nǐ pángbiān a!', meaning: 'Mình ngồi ngay cạnh bạn mà!' } }
        ]
      },
      {
        who: { emoji: '🐘', hanzi: '数学老师', pinyin: 'shùxué lǎoshī', meaning: 'cô voi dạy toán' },
        say: { hanzi: '三个苹果，吃了一个，还有几个？', pinyin: 'Sān gè píngguǒ, chīle yí gè, hái yǒu jǐ gè?', meaning: 'Ba quả táo, ăn mất một quả, còn mấy quả?' },
        options: [
          { hanzi: '老师，还有两个。', pinyin: 'Lǎoshī, hái yǒu liǎng gè.', meaning: 'Thưa cô, còn hai quả ạ.', reply: { hanzi: '对！你的数学真好！', pinyin: 'Duì! Nǐ de shùxué zhēn hǎo!', meaning: 'Đúng! Em giỏi toán quá!' } },
          { hanzi: '四个，我又买了两个。', pinyin: 'Sì gè, wǒ yòu mǎile liǎng gè.', meaning: 'Bốn quả, em mua thêm hai quả nữa.', reply: { hanzi: '题里没说你去买东西啊！', pinyin: 'Tí li méi shuō nǐ qù mǎi dōngxi a!', meaning: 'Đề bài có nói em đi mua đồ đâu!' } },
          { hanzi: '还有我，我也想吃！', pinyin: 'Hái yǒu wǒ, wǒ yě xiǎng chī!', meaning: 'Còn em nữa, em cũng muốn ăn!', reply: { hanzi: '我问还有几个，没问还有谁！', pinyin: 'Wǒ wèn hái yǒu jǐ gè, méi wèn hái yǒu shéi!', meaning: 'Cô hỏi còn mấy quả, chứ có hỏi còn ai đâu!' } }
        ]
      },
      {
        who: { emoji: '🐵', hanzi: '小猴子', pinyin: 'xiǎo hóuzi', meaning: 'khỉ con' },
        say: { hanzi: '下课了！你知道下节是什么课吗？', pinyin: 'Xiàkè le! Nǐ zhīdào xià jié shì shénme kè ma?', meaning: 'Hết tiết rồi! Bạn biết tiết sau là môn gì không?' },
        options: [
          { hanzi: '是体育课，快走吧！', pinyin: 'Shì tǐyùkè, kuài zǒu ba!', meaning: 'Là tiết thể dục, đi mau thôi!', reply: { hanzi: '太好了，我们去踢球！', pinyin: 'Tài hǎo le, wǒmen qù tī qiú!', meaning: 'Tuyệt quá, bọn mình đi đá bóng!' } },
          { hanzi: '上节是数学课。', pinyin: 'Shàng jié shì shùxuékè.', meaning: 'Tiết trước là môn toán.', reply: { hanzi: '上节我也在！我问下节！', pinyin: 'Shàng jié wǒ yě zài! Wǒ wèn xià jié!', meaning: 'Tiết trước mình cũng ở đó mà! Mình hỏi tiết sau!' } },
          { hanzi: '下雪了，快看！', pinyin: 'Xià xuě le, kuài kàn!', meaning: 'Tuyết rơi kìa, nhìn mau!', reply: { hanzi: '是下课，不是下雪！', pinyin: 'Shì xiàkè, bú shì xià xuě!', meaning: 'Tan tiết, chứ có phải tuyết rơi đâu!' } }
        ]
      },
      {
        who: { emoji: '🐐', hanzi: '山羊老师', pinyin: 'shānyáng lǎoshī', meaning: 'thầy dê' },
        say: { hanzi: '才一天，你的铅笔怎么这么短了？', pinyin: 'Cái yì tiān, nǐ de qiānbǐ zěnme zhème duǎn le?', meaning: 'Mới một ngày mà sao bút chì của em ngắn thế?' },
        options: [
          { hanzi: '对不起，它太像竹子了。', pinyin: 'Duìbuqǐ, tā tài xiàng zhúzi le.', meaning: 'Em xin lỗi, nó giống cây trúc quá ạ.', reply: { hanzi: '哈哈！这支新的给你，别吃！', pinyin: 'Hāhā! Zhè zhī xīn de gěi nǐ, bié chī!', meaning: 'Haha! Cho em cây mới này, đừng ăn nhé!' } },
          { hanzi: '因为我今天长高了。', pinyin: 'Yīnwèi wǒ jīntiān zhǎnggāo le.', meaning: 'Vì hôm nay em cao lên ạ.', reply: { hanzi: '你长高了，铅笔不会变短啊！', pinyin: 'Nǐ zhǎnggāo le, qiānbǐ bú huì biànduǎn a!', meaning: 'Em cao lên thì bút chì đâu có ngắn đi!' } },
          { hanzi: '我的铅笔两块钱。', pinyin: 'Wǒ de qiānbǐ liǎng kuài qián.', meaning: 'Bút chì của em hai tệ ạ.', reply: { hanzi: '两块钱的笔也不会这么短！', pinyin: 'Liǎng kuài qián de bǐ yě bú huì zhème duǎn!', meaning: 'Bút hai tệ cũng đâu có ngắn thế!' } }
        ]
      }
    ],
    souvenir: { emoji: '✏️', hanzi: '铅笔', pinyin: 'qiānbǐ', meaning: 'bút chì' }
  },
  {
    key: 'hospital',
    level: 'HSK2',
    emoji: '🏥',
    hanzi: '医院',
    pinyin: 'yīyuàn',
    meaning: 'Bệnh viện',
    sky: 'indoor',
    decor: ['🩺', '🌡️', '🩹', '🪥', '💊'],
    intro: 'Hôm nay gấu đi khám sức khoẻ. Bác sĩ vừa thấy hai quầng mắt đen là hết hồn!',
    scenes: [
      {
        who: { emoji: '🐰', hanzi: '兔子护士', pinyin: 'tùzi hùshi', meaning: 'cô thỏ y tá' },
        say: { hanzi: '你好！你哪儿不舒服？', pinyin: 'Nǐ hǎo! Nǐ nǎr bù shūfu?', meaning: 'Chào cháu! Cháu khó chịu ở đâu?' },
        options: [
          { hanzi: '我没病，来检查身体。', pinyin: 'Wǒ méi bìng, lái jiǎnchá shēntǐ.', meaning: 'Cháu không ốm, cháu đến khám sức khoẻ ạ.', reply: { hanzi: '好的，别怕，跟我来！', pinyin: 'Hǎo de, bié pà, gēn wǒ lái!', meaning: 'Được rồi, đừng sợ, đi theo cô nào!' } },
          { hanzi: '我坐这儿很舒服。', pinyin: 'Wǒ zuò zhèr hěn shūfu.', meaning: 'Cháu ngồi đây thoải mái lắm.', reply: { hanzi: '我问你的身体，不是椅子！', pinyin: 'Wǒ wèn nǐ de shēntǐ, bú shì yǐzi!', meaning: 'Cô hỏi người cháu, chứ có hỏi cái ghế đâu!' } },
          { hanzi: '我去哪儿都行。', pinyin: 'Wǒ qù nǎr dōu xíng.', meaning: 'Cháu đi đâu cũng được ạ.', reply: { hanzi: '我没问你想去哪儿啊！', pinyin: 'Wǒ méi wèn nǐ xiǎng qù nǎr a!', meaning: 'Cô có hỏi cháu muốn đi đâu đâu!' } }
        ]
      },
      {
        who: { emoji: '🐶', hanzi: '狗医生', pinyin: 'gǒu yīshēng', meaning: 'bác sĩ cún' },
        say: { hanzi: '你眼圈这么黑，昨晚没睡觉吗？', pinyin: 'Nǐ yǎnquān zhème hēi, zuówǎn méi shuìjiào ma?', meaning: 'Mắt cháu thâm thế, tối qua không ngủ à?' },
        options: [
          { hanzi: '睡了，熊猫都是这样！', pinyin: 'Shuì le, xióngmāo dōu shì zhèyàng!', meaning: 'Cháu có ngủ ạ, gấu trúc ai cũng thế mà!', reply: { hanzi: '哦，对！是我没睡好！', pinyin: 'Ò, duì! Shì wǒ méi shuìhǎo!', meaning: 'À, phải rồi! Hoá ra chú mới là người thiếu ngủ!' } },
          { hanzi: '没睡，我睡了十个小时。', pinyin: 'Méi shuì, wǒ shuìle shí gè xiǎoshí.', meaning: 'Không ngủ ạ, cháu ngủ mười tiếng.', reply: { hanzi: '十个小时还说没睡？', pinyin: 'Shí gè xiǎoshí hái shuō méi shuì?', meaning: 'Mười tiếng mà còn bảo không ngủ?' } },
          { hanzi: '昨晚的菜不黑。', pinyin: 'Zuówǎn de cài bù hēi.', meaning: 'Món ăn tối qua không đen ạ.', reply: { hanzi: '我说眼圈，没说菜！', pinyin: 'Wǒ shuō yǎnquān, méi shuō cài!', meaning: 'Chú nói quầng mắt, chứ có nói món ăn đâu!' } }
        ]
      },
      {
        who: { emoji: '🦛', hanzi: '河马护士', pinyin: 'hémǎ hùshi', meaning: 'cô hà mã y tá' },
        say: { hanzi: '你真重！今天早上吃了什么？', pinyin: 'Nǐ zhēn zhòng! Jīntiān zǎoshang chīle shénme?', meaning: 'Cháu nặng thật! Sáng nay cháu ăn gì thế?' },
        options: [
          { hanzi: '吃了十公斤竹子。', pinyin: 'Chīle shí gōngjīn zhúzi.', meaning: 'Cháu ăn mười cân trúc ạ.', reply: { hanzi: '那不是你重，是竹子重！', pinyin: 'Nà bú shì nǐ zhòng, shì zhúzi zhòng!', meaning: 'Thế thì không phải cháu nặng, mà là trúc nặng!' } },
          { hanzi: '早饭吃了我。', pinyin: 'Zǎofàn chīle wǒ.', meaning: 'Bữa sáng ăn cháu rồi ạ.', reply: { hanzi: '那现在说话的是早饭吗？', pinyin: 'Nà xiànzài shuōhuà de shì zǎofàn ma?', meaning: 'Thế đứa đang nói chuyện là bữa sáng à?' } },
          { hanzi: '我是七点吃的。', pinyin: 'Wǒ shì qī diǎn chī de.', meaning: 'Cháu ăn lúc bảy giờ ạ.', reply: { hanzi: '我问吃什么，没问几点吃！', pinyin: 'Wǒ wèn chī shénme, méi wèn jǐ diǎn chī!', meaning: 'Cô hỏi ăn gì, chứ có hỏi ăn lúc mấy giờ đâu!' } }
        ]
      },
      {
        who: { emoji: '🐭', hanzi: '老鼠牙医', pinyin: 'lǎoshǔ yáyī', meaning: 'nha sĩ chuột' },
        say: { hanzi: '请张开嘴！你的牙疼不疼？', pinyin: 'Qǐng zhāngkāi zuǐ! Nǐ de yá téng bu téng?', meaning: 'Há miệng ra nào! Răng bạn có đau không?' },
        options: [
          { hanzi: '不疼，我每天都刷牙。', pinyin: 'Bù téng, wǒ měi tiān dōu shuā yá.', meaning: 'Không đau, ngày nào mình cũng đánh răng.', reply: { hanzi: '真干净！比我的牙还白！', pinyin: 'Zhēn gānjìng! Bǐ wǒ de yá hái bái!', meaning: 'Sạch quá! Còn trắng hơn răng mình!' } },
          { hanzi: '疼，是你的牙疼。', pinyin: 'Téng, shì nǐ de yá téng.', meaning: 'Đau, răng bạn đau đấy.', reply: { hanzi: '我的牙很好！我问你的！', pinyin: 'Wǒ de yá hěn hǎo! Wǒ wèn nǐ de!', meaning: 'Răng mình tốt lắm! Mình hỏi răng bạn cơ!' } },
          { hanzi: '我不姓张。', pinyin: 'Wǒ bú xìng Zhāng.', meaning: 'Mình không phải họ Trương.', reply: { hanzi: '是张开嘴，不是张先生！', pinyin: 'Shì zhāngkāi zuǐ, bú shì Zhāng xiānsheng!', meaning: 'Là há miệng, chứ có phải gọi ông Trương đâu!' } }
        ]
      },
      {
        who: { emoji: '🐶', hanzi: '狗医生', pinyin: 'gǒu yīshēng', meaning: 'bác sĩ cún' },
        say: { hanzi: '你很健康！以后要注意什么？', pinyin: 'Nǐ hěn jiànkāng! Yǐhòu yào zhùyì shénme?', meaning: 'Cháu khoẻ lắm! Sau này cần chú ý điều gì nào?' },
        options: [
          { hanzi: '多运动，早点儿睡觉！', pinyin: 'Duō yùndòng, zǎodiǎnr shuìjiào!', meaning: 'Vận động nhiều, đi ngủ sớm ạ!', reply: { hanzi: '说得好！这朵小红花送给你。', pinyin: 'Shuō de hǎo! Zhè duǒ xiǎo hónghuā sòng gěi nǐ.', meaning: 'Nói hay lắm! Tặng cháu bông hoa đỏ này.' } },
          { hanzi: '多吃糖，别睡觉！', pinyin: 'Duō chī táng, bié shuìjiào!', meaning: 'Ăn nhiều kẹo, đừng ngủ ạ!', reply: { hanzi: '不对不对！都说反了！', pinyin: 'Bú duì bú duì! Dōu shuōfǎn le!', meaning: 'Sai rồi sai rồi! Nói ngược hết cả rồi!' } },
          { hanzi: '注意，车来了！', pinyin: 'Zhùyì, chē lái le!', meaning: 'Chú ý, xe đến kìa!', reply: { hanzi: '我们在医院里，哪儿有车？', pinyin: 'Wǒmen zài yīyuàn li, nǎr yǒu chē?', meaning: 'Mình đang ở trong bệnh viện, xe đâu ra?' } }
        ]
      }
    ],
    souvenir: { emoji: '🌺', hanzi: '小红花', pinyin: 'xiǎo hónghuā', meaning: 'bông hoa đỏ bé ngoan' }
  },
  {
    key: 'barber',
    level: 'HSK2',
    emoji: '💈',
    hanzi: '理发店',
    pinyin: 'lǐfàdiàn',
    meaning: 'Tiệm cắt tóc',
    sky: 'indoor',
    decor: ['✂️', '🧴', '🚿', '🧼', '🪑'],
    intro: 'Gấu muốn có kiểu đầu thật ngầu. Đầu tròn vo thì cắt kiểu gì bây giờ?',
    scenes: [
      {
        who: { emoji: '🐩', hanzi: '理发师', pinyin: 'lǐfàshī', meaning: 'cô cún cắt tóc' },
        say: { hanzi: '请坐！今天头发想怎么剪？', pinyin: 'Qǐng zuò! Jīntiān tóufa xiǎng zěnme jiǎn?', meaning: 'Mời ngồi! Hôm nay cháu muốn cắt tóc kiểu gì?' },
        options: [
          { hanzi: '剪短一点儿就行。', pinyin: 'Jiǎnduǎn yìdiǎnr jiù xíng.', meaning: 'Cắt ngắn một chút là được ạ.', reply: { hanzi: '没问题！先去洗洗头吧！', pinyin: 'Méi wèntí! Xiān qù xǐxi tóu ba!', meaning: 'Không vấn đề! Đi gội đầu trước nhé!' } },
          { hanzi: '请剪长一点儿。', pinyin: 'Qǐng jiǎncháng yìdiǎnr.', meaning: 'Cắt cho dài thêm một chút ạ.', reply: { hanzi: '头发怎么能剪长啊？', pinyin: 'Tóufa zěnme néng jiǎncháng a?', meaning: 'Tóc làm sao mà cắt cho dài ra được?' } },
          { hanzi: '我想坐出租车。', pinyin: 'Wǒ xiǎng zuò chūzūchē.', meaning: 'Cháu muốn đi taxi ạ.', reply: { hanzi: '我请你坐椅子，不是坐车！', pinyin: 'Wǒ qǐng nǐ zuò yǐzi, bú shì zuò chē!', meaning: 'Cô mời cháu ngồi ghế, chứ có phải ngồi xe đâu!' } }
        ]
      },
      {
        who: { emoji: '🐑', hanzi: '小绵羊', pinyin: 'xiǎo miányáng', meaning: 'cừu gội đầu' },
        say: { hanzi: '我给你洗头，水热不热？', pinyin: 'Wǒ gěi nǐ xǐ tóu, shuǐ rè bu rè?', meaning: 'Mình gội đầu cho bạn, nước có nóng không?' },
        options: [
          { hanzi: '不热，真舒服！', pinyin: 'Bú rè, zhēn shūfu!', meaning: 'Không nóng, thích quá!', reply: { hanzi: '舒服就好，可是别睡着啊！', pinyin: 'Shūfu jiù hǎo, kěshì bié shuìzháo a!', meaning: 'Thích là được, nhưng đừng ngủ quên nhé!' } },
          { hanzi: '很热，好喝！', pinyin: 'Hěn rè, hǎohē!', meaning: 'Nóng lắm, uống ngon!', reply: { hanzi: '别喝！这是洗头的水！', pinyin: 'Bié hē! Zhè shì xǐ tóu de shuǐ!', meaning: 'Đừng uống! Đây là nước gội đầu mà!' } },
          { hanzi: '我昨天洗过碗了。', pinyin: 'Wǒ zuótiān xǐguo wǎn le.', meaning: 'Hôm qua mình rửa bát rồi.', reply: { hanzi: '我洗的是头，不是碗！', pinyin: 'Wǒ xǐ de shì tóu, bú shì wǎn!', meaning: 'Mình gội đầu, chứ có rửa bát đâu!' } }
        ]
      },
      {
        who: { emoji: '🦓', hanzi: '斑马客人', pinyin: 'bānmǎ kèrén', meaning: 'khách ngựa vằn' },
        say: { hanzi: '你一半黑一半白，想换个颜色吗？', pinyin: 'Nǐ yíbàn hēi yíbàn bái, xiǎng huàn gè yánsè ma?', meaning: 'Bạn nửa đen nửa trắng, có muốn đổi màu không?' },
        options: [
          { hanzi: '不想，我喜欢黑白的。', pinyin: 'Bù xiǎng, wǒ xǐhuan hēibái de.', meaning: 'Không, mình thích đen trắng cơ.', reply: { hanzi: '我也是！黑白的最好看！', pinyin: 'Wǒ yě shì! Hēibái de zuì hǎokàn!', meaning: 'Mình cũng thế! Đen trắng là đẹp nhất!' } },
          { hanzi: '想，还要黑白的。', pinyin: 'Xiǎng, hái yào hēibái de.', meaning: 'Muốn, vẫn màu đen trắng nhé.', reply: { hanzi: '那不是没换吗？', pinyin: 'Nà bú shì méi huàn ma?', meaning: 'Thế thì có đổi gì đâu?' } },
          { hanzi: '我想换钱。', pinyin: 'Wǒ xiǎng huàn qián.', meaning: 'Mình muốn đổi tiền.', reply: { hanzi: '这是理发店，不是银行！', pinyin: 'Zhè shì lǐfàdiàn, bú shì yínháng!', meaning: 'Đây là tiệm cắt tóc, có phải ngân hàng đâu!' } }
        ]
      },
      {
        who: { emoji: '🦁', hanzi: '狮子先生', pinyin: 'shīzi xiānsheng', meaning: 'chú sư tử' },
        say: { hanzi: '我刚剪完头发，你觉得怎么样？', pinyin: 'Wǒ gāng jiǎnwán tóufa, nǐ juéde zěnmeyàng?', meaning: 'Chú vừa cắt tóc xong, cháu thấy thế nào?' },
        options: [
          { hanzi: '真好看，像大明星！', pinyin: 'Zhēn hǎokàn, xiàng dà míngxīng!', meaning: 'Đẹp lắm ạ, như ngôi sao lớn ấy!', reply: { hanzi: '谢谢！我坐了五个小时！', pinyin: 'Xièxie! Wǒ zuòle wǔ gè xiǎoshí!', meaning: 'Cảm ơn! Chú ngồi mất năm tiếng đấy!' } },
          { hanzi: '您什么时候剪？', pinyin: 'Nín shénme shíhou jiǎn?', meaning: 'Bao giờ chú cắt ạ?', reply: { hanzi: '我剪完了！你没看出来？', pinyin: 'Wǒ jiǎnwán le! Nǐ méi kàn chulai?', meaning: 'Chú cắt xong rồi! Cháu không nhận ra à?' } },
          { hanzi: '我觉得有点儿饿。', pinyin: 'Wǒ juéde yǒudiǎnr è.', meaning: 'Cháu thấy hơi đói ạ.', reply: { hanzi: '我问头发，没问肚子！', pinyin: 'Wǒ wèn tóufa, méi wèn dùzi!', meaning: 'Chú hỏi tóc, chứ có hỏi bụng đâu!' } }
        ]
      },
      {
        who: { emoji: '🐩', hanzi: '理发师', pinyin: 'lǐfàshī', meaning: 'cô cún cắt tóc' },
        say: { hanzi: '剪好了！你看，跟以前一样吗？', pinyin: 'Jiǎnhǎo le! Nǐ kàn, gēn yǐqián yíyàng ma?', meaning: 'Xong rồi! Xem này, có giống lúc trước không?' },
        options: [
          { hanzi: '不一样，短了，更可爱了！', pinyin: 'Bù yíyàng, duǎn le, gèng kě\'ài le!', meaning: 'Khác ạ, ngắn hơn, đáng yêu hơn!', reply: { hanzi: '对吧？这个蝴蝶结送给你。', pinyin: 'Duì ba? Zhège húdiéjié sòng gěi nǐ.', meaning: 'Đấy thấy chưa? Tặng cháu cái nơ này.' } },
          { hanzi: '不一样，我是小猫了。', pinyin: 'Bù yíyàng, wǒ shì xiǎomāo le.', meaning: 'Khác ạ, giờ cháu là mèo rồi.', reply: { hanzi: '你再看看，还是熊猫啊！', pinyin: 'Nǐ zài kànkan, háishi xióngmāo a!', meaning: 'Cháu nhìn lại đi, vẫn là gấu trúc mà!' } },
          { hanzi: '我以前去过北京。', pinyin: 'Wǒ yǐqián qùguo Běijīng.', meaning: 'Trước đây cháu từng đi Bắc Kinh.', reply: { hanzi: '北京的事以后说，看头发！', pinyin: 'Běijīng de shì yǐhòu shuō, kàn tóufa!', meaning: 'Chuyện Bắc Kinh để sau, nhìn tóc đi đã!' } }
        ]
      }
    ],
    souvenir: { emoji: '🎀', hanzi: '蝴蝶结', pinyin: 'húdiéjié', meaning: 'cái nơ' }
  },
  {
    key: 'amusement',
    level: 'HSK2',
    emoji: '🎡',
    hanzi: '游乐园',
    pinyin: 'yóulèyuán',
    meaning: 'Công viên giải trí',
    sky: 'day',
    decor: ['🎢', '🎠', '🍭', '🎪', '🍦'],
    intro: 'Gấu đo chiều cao suốt cả tuần, hôm nay nhất định phải đi được tàu lượn!',
    scenes: [
      {
        who: { emoji: '🐯', hanzi: '老虎叔叔', pinyin: 'lǎohǔ shūshu', meaning: 'chú hổ soát vé' },
        say: { hanzi: '一米二以上能坐过山车，你多高？', pinyin: 'Yì mǐ èr yǐshàng néng zuò guòshānchē, nǐ duō gāo?', meaning: 'Từ một mét hai mới được đi tàu lượn, cháu cao bao nhiêu?' },
        options: [
          { hanzi: '我一米三，能坐吧？', pinyin: 'Wǒ yì mǐ sān, néng zuò ba?', meaning: 'Cháu một mét ba, đi được chứ ạ?', reply: { hanzi: '能坐！别怕，去排队吧！', pinyin: 'Néng zuò! Bié pà, qù páiduì ba!', meaning: 'Đi được! Đừng sợ, ra xếp hàng đi!' } },
          { hanzi: '我一百公斤。', pinyin: 'Wǒ yìbǎi gōngjīn.', meaning: 'Cháu một trăm cân.', reply: { hanzi: '我问你多高，没问你多重！', pinyin: 'Wǒ wèn nǐ duō gāo, méi wèn nǐ duō zhòng!', meaning: 'Chú hỏi cao bao nhiêu, đâu hỏi nặng bao nhiêu!' } },
          { hanzi: '山比我高多了。', pinyin: 'Shān bǐ wǒ gāo duō le.', meaning: 'Núi cao hơn cháu nhiều ạ.', reply: { hanzi: '山不坐过山车，你坐啊！', pinyin: 'Shān bú zuò guòshānchē, nǐ zuò a!', meaning: 'Núi có đi tàu lượn đâu, cháu đi cơ mà!' } }
        ]
      },
      {
        who: { emoji: '🐰', hanzi: '小兔子', pinyin: 'xiǎo tùzi', meaning: 'thỏ con' },
        say: { hanzi: '人真多！你等了多长时间了？', pinyin: 'Rén zhēn duō! Nǐ děngle duō cháng shíjiān le?', meaning: 'Đông thật! Bạn đợi bao lâu rồi?' },
        options: [
          { hanzi: '我等了半个小时了。', pinyin: 'Wǒ děngle bàn gè xiǎoshí le.', meaning: 'Mình đợi nửa tiếng rồi.', reply: { hanzi: '我等了一上午，腿都疼了！', pinyin: 'Wǒ děngle yí shàngwǔ, tuǐ dōu téng le!', meaning: 'Mình đợi cả buổi sáng, đau hết cả chân!' } },
          { hanzi: '我在等过山车。', pinyin: 'Wǒ zài děng guòshānchē.', meaning: 'Mình đang đợi tàu lượn.', reply: { hanzi: '我也在等！我问等了多久！', pinyin: 'Wǒ yě zài děng! Wǒ wèn děngle duō jiǔ!', meaning: 'Mình cũng đợi mà! Mình hỏi đợi bao lâu cơ!' } },
          { hanzi: '我有一百多个朋友。', pinyin: 'Wǒ yǒu yìbǎi duō gè péngyou.', meaning: 'Mình có hơn trăm người bạn.', reply: { hanzi: '他们不会都来排队吧？', pinyin: 'Tāmen bú huì dōu lái páiduì ba?', meaning: 'Họ không kéo hết đến xếp hàng đấy chứ?' } }
        ]
      },
      {
        who: { emoji: '🦥', hanzi: '小树懒', pinyin: 'xiǎo shùlǎn', meaning: 'lười con' },
        say: { hanzi: '要……下去……了！你怕……吗？', pinyin: 'Yào… xiàqu… le! Nǐ pà… ma?', meaning: 'Sắp... lao... xuống rồi! Bạn... sợ không?' },
        options: [
          { hanzi: '有点儿怕，拉着我的手！', pinyin: 'Yǒudiǎnr pà, lāzhe wǒ de shǒu!', meaning: 'Hơi sợ, nắm tay mình nhé!', reply: { hanzi: '好……咦？已经……到了！', pinyin: 'Hǎo… Yí? Yǐjīng… dào le!', meaning: 'Được... Ơ? Đã... tới nơi rồi!' } },
          { hanzi: '下去买瓶水吧。', pinyin: 'Xiàqu mǎi píng shuǐ ba.', meaning: 'Xuống mua chai nước đi.', reply: { hanzi: '现在……下不去……啊！', pinyin: 'Xiànzài… xià bu qù… a!', meaning: 'Giờ... làm sao... xuống được!' } },
          { hanzi: '我爸爸不怕冷。', pinyin: 'Wǒ bàba bú pà lěng.', meaning: 'Bố mình không sợ lạnh.', reply: { hanzi: '你爸爸……不在……车上！', pinyin: 'Nǐ bàba… bú zài… chē shang!', meaning: 'Bố bạn... có ở... trên tàu đâu!' } }
        ]
      },
      {
        who: { emoji: '🎠', hanzi: '旋转木马', pinyin: 'xuánzhuǎn mùmǎ', meaning: 'ngựa gỗ đu quay' },
        say: { hanzi: '你已经骑了五次了，还不累吗？', pinyin: 'Nǐ yǐjīng qíle wǔ cì le, hái bú lèi ma?', meaning: 'Bạn cưỡi năm lần rồi, vẫn chưa mệt à?' },
        options: [
          { hanzi: '不累，再骑一次吧！', pinyin: 'Bú lèi, zài qí yí cì ba!', meaning: 'Không mệt, cưỡi lần nữa đi!', reply: { hanzi: '可是我累了，我头晕！', pinyin: 'Kěshì wǒ lèi le, wǒ tóuyūn!', meaning: 'Nhưng mình mệt rồi, mình chóng mặt!' } },
          { hanzi: '我还没骑过呢。', pinyin: 'Wǒ hái méi qíguo ne.', meaning: 'Mình đã cưỡi lần nào đâu.', reply: { hanzi: '那刚才骑我的是谁？', pinyin: 'Nà gāngcái qí wǒ de shì shéi?', meaning: 'Thế vừa nãy ai cưỡi mình?' } },
          { hanzi: '五块太贵，三块吧。', pinyin: 'Wǔ kuài tài guì, sān kuài ba.', meaning: 'Năm tệ đắt quá, ba tệ thôi.', reply: { hanzi: '你是来骑马，还是来买菜？', pinyin: 'Nǐ shì lái qí mǎ, háishi lái mǎi cài?', meaning: 'Bạn đến cưỡi ngựa hay đi chợ thế?' } }
        ]
      },
      {
        who: { emoji: '👨', hanzi: '气球叔叔', pinyin: 'qìqiú shūshu', meaning: 'chú bán bóng bay' },
        say: { hanzi: '要回家了？今天什么最好玩儿？', pinyin: 'Yào huí jiā le? Jīntiān shénme zuì hǎowánr?', meaning: 'Về nhà hả? Hôm nay trò gì vui nhất?' },
        options: [
          { hanzi: '过山车！我还想坐！', pinyin: 'Guòshānchē! Wǒ hái xiǎng zuò!', meaning: 'Tàu lượn ạ! Cháu còn muốn đi nữa!', reply: { hanzi: '你真棒！这个气球送给你。', pinyin: 'Nǐ zhēn bàng! Zhège qìqiú sòng gěi nǐ.', meaning: 'Cháu cừ thật! Tặng cháu quả bóng bay này.' } },
          { hanzi: '今天这儿没开门。', pinyin: 'Jīntiān zhèr méi kāimén.', meaning: 'Hôm nay ở đây không mở cửa ạ.', reply: { hanzi: '没开门？那你怎么进来的？', pinyin: 'Méi kāimén? Nà nǐ zěnme jìnlai de?', meaning: 'Không mở cửa? Thế cháu vào bằng cách nào?' } },
          { hanzi: '我家离这儿很远。', pinyin: 'Wǒ jiā lí zhèr hěn yuǎn.', meaning: 'Nhà cháu cách đây xa lắm ạ.', reply: { hanzi: '我问什么好玩儿，没问远不远！', pinyin: 'Wǒ wèn shénme hǎowánr, méi wèn yuǎn bu yuǎn!', meaning: 'Chú hỏi trò gì vui, chứ có hỏi xa không đâu!' } }
        ]
      }
    ],
    souvenir: { emoji: '🎈', hanzi: '气球', pinyin: 'qìqiú', meaning: 'bóng bay' }
  },
  {
    key: 'orchard',
    level: 'HSK2',
    emoji: '🍎',
    hanzi: '果园',
    pinyin: 'guǒyuán',
    meaning: 'Vườn cây ăn quả',
    sky: 'day',
    decor: ['🌳', '🍐', '🍎', '🍃', '🪜'],
    intro: 'Mùa táo chín, gấu xách giỏ đi hái quả. Cái giỏ thì to, cái bụng còn to hơn.',
    scenes: [
      {
        who: { emoji: '👨‍🌾', hanzi: '果园爷爷', pinyin: 'guǒyuán yéye', meaning: 'ông chủ vườn' },
        say: { hanzi: '红的甜，绿的酸，你要摘哪个？', pinyin: 'Hóng de tián, lǜ de suān, nǐ yào zhāi nǎge?', meaning: 'Quả đỏ thì ngọt, quả xanh thì chua, cháu muốn hái quả nào?' },
        options: [
          { hanzi: '摘红的，我爱吃甜的！', pinyin: 'Zhāi hóng de, wǒ ài chī tián de!', meaning: 'Hái quả đỏ ạ, cháu thích ăn ngọt!', reply: { hanzi: '好！篮子给你，慢慢摘！', pinyin: 'Hǎo! Lánzi gěi nǐ, mànmàn zhāi!', meaning: 'Được! Giỏ đây, cứ từ từ mà hái!' } },
          { hanzi: '摘绿的，绿的最甜！', pinyin: 'Zhāi lǜ de, lǜ de zuì tián!', meaning: 'Hái quả xanh ạ, quả xanh ngọt nhất!', reply: { hanzi: '我刚说了，绿的是酸的！', pinyin: 'Wǒ gāng shuō le, lǜ de shì suān de!', meaning: 'Ông vừa nói rồi mà, quả xanh chua đấy!' } },
          { hanzi: '摘帽子，今天很热。', pinyin: 'Zhāi màozi, jīntiān hěn rè.', meaning: 'Bỏ mũ ra ạ, hôm nay nóng lắm.', reply: { hanzi: '哈哈，我说的是摘苹果！', pinyin: 'Hāhā, wǒ shuō de shì zhāi píngguǒ!', meaning: 'Haha, ông nói là hái táo cơ!' } }
        ]
      },
      {
        who: { emoji: '🐛', hanzi: '毛毛虫', pinyin: 'máomaochóng', meaning: 'sâu róm' },
        say: { hanzi: '别咬！你没看见我住在这儿吗？', pinyin: 'Bié yǎo! Nǐ méi kànjiàn wǒ zhù zài zhèr ma?', meaning: 'Đừng cắn! Bạn không thấy mình sống ở đây à?' },
        options: [
          { hanzi: '对不起，我真没看见！', pinyin: 'Duìbuqǐ, wǒ zhēn méi kànjiàn!', meaning: 'Xin lỗi, mình không thấy thật!', reply: { hanzi: '没事，旁边那个没人住！', pinyin: 'Méi shì, pángbiān nàge méi rén zhù!', meaning: 'Không sao, quả bên cạnh chưa ai ở!' } },
          { hanzi: '看见了，你家真好吃！', pinyin: 'Kànjiàn le, nǐ jiā zhēn hǎochī!', meaning: 'Thấy rồi, nhà bạn ngon thật!', reply: { hanzi: '别吃了，那是我的床！', pinyin: 'Bié chī le, nà shì wǒ de chuáng!', meaning: 'Đừng ăn nữa, đấy là giường của mình!' } },
          { hanzi: '我不想买房子。', pinyin: 'Wǒ bù xiǎng mǎi fángzi.', meaning: 'Mình không muốn mua nhà.', reply: { hanzi: '我也不卖！这是我的家！', pinyin: 'Wǒ yě bú mài! Zhè shì wǒ de jiā!', meaning: 'Mình cũng có bán đâu! Đây là nhà mình!' } }
        ]
      },
      {
        who: { emoji: '🦔', hanzi: '小刺猬', pinyin: 'xiǎo cìwei', meaning: 'nhím con' },
        say: { hanzi: '摘了一上午，篮子怎么是空的？', pinyin: 'Zhāile yí shàngwǔ, lánzi zěnme shì kōng de?', meaning: 'Hái cả buổi sáng mà sao giỏ trống không thế?' },
        options: [
          { hanzi: '因为我一边摘一边吃。', pinyin: 'Yīnwèi wǒ yìbiān zhāi yìbiān chī.', meaning: 'Vì mình vừa hái vừa ăn.', reply: { hanzi: '你的肚子才是篮子啊！', pinyin: 'Nǐ de dùzi cái shì lánzi a!', meaning: 'Hoá ra bụng bạn mới là cái giỏ!' } },
          { hanzi: '因为里面都是苹果。', pinyin: 'Yīnwèi lǐmiàn dōu shì píngguǒ.', meaning: 'Vì bên trong toàn táo là táo.', reply: { hanzi: '在哪儿？我一个也没看见！', pinyin: 'Zài nǎr? Wǒ yí gè yě méi kànjiàn!', meaning: 'Đâu? Mình chẳng thấy quả nào cả!' } },
          { hanzi: '我下午没空。', pinyin: 'Wǒ xiàwǔ méi kòng.', meaning: 'Chiều nay mình không rảnh.', reply: { hanzi: '是篮子空，不是你没空！', pinyin: 'Shì lánzi kōng, bú shì nǐ méi kòng!', meaning: 'Giỏ trống, chứ có hỏi bạn rảnh không đâu!' } }
        ]
      },
      {
        who: { emoji: '🐑', hanzi: '小羊', pinyin: 'xiǎo yáng', meaning: 'cừu con' },
        say: { hanzi: '梨在最上面，我们怎么拿下来？', pinyin: 'Lí zài zuì shàngmiàn, wǒmen zěnme ná xialai?', meaning: 'Quả lê ở tít trên cao, làm sao lấy xuống đây?' },
        options: [
          { hanzi: '你站在我身上拿吧！', pinyin: 'Nǐ zhàn zài wǒ shēnshang ná ba!', meaning: 'Bạn đứng lên người mình mà lấy!', reply: { hanzi: '拿到了！你比梯子还好用！', pinyin: 'Nádào le! Nǐ bǐ tīzi hái hǎoyòng!', meaning: 'Lấy được rồi! Bạn còn tiện hơn cả cái thang!' } },
          { hanzi: '先洗洗，再吃。', pinyin: 'Xiān xǐxi, zài chī.', meaning: 'Rửa trước rồi hẵng ăn.', reply: { hanzi: '还没拿到呢，洗什么啊？', pinyin: 'Hái méi nádào ne, xǐ shénme a?', meaning: 'Đã lấy được đâu mà rửa?' } },
          { hanzi: '梨比苹果好吃。', pinyin: 'Lí bǐ píngguǒ hǎochī.', meaning: 'Lê ngon hơn táo.', reply: { hanzi: '对，可是要先拿下来啊！', pinyin: 'Duì, kěshì yào xiān ná xialai a!', meaning: 'Đúng, nhưng phải lấy xuống trước đã chứ!' } }
        ]
      },
      {
        who: { emoji: '👨‍🌾', hanzi: '果园爷爷', pinyin: 'guǒyuán yéye', meaning: 'ông chủ vườn' },
        say: { hanzi: '要走了？给妈妈带个苹果吧？', pinyin: 'Yào zǒu le? Gěi māma dài gè píngguǒ ba?', meaning: 'Về à? Mang quả táo về cho mẹ nhé?' },
        options: [
          { hanzi: '好啊，我一定不偷吃！', pinyin: 'Hǎo a, wǒ yídìng bù tōuchī!', meaning: 'Vâng ạ, cháu nhất định không ăn vụng!', reply: { hanzi: '哈哈！最大的苹果送给你！', pinyin: 'Hāhā! Zuì dà de píngguǒ sòng gěi nǐ!', meaning: 'Haha! Tặng cháu quả táo to nhất!' } },
          { hanzi: '妈妈不是苹果。', pinyin: 'Māma bú shì píngguǒ.', meaning: 'Mẹ cháu không phải quả táo.', reply: { hanzi: '是给妈妈吃的苹果！', pinyin: 'Shì gěi māma chī de píngguǒ!', meaning: 'Là quả táo cho mẹ ăn cơ mà!' } },
          { hanzi: '好，我带爷爷回家。', pinyin: 'Hǎo, wǒ dài yéye huí jiā.', meaning: 'Vâng, cháu mang ông về nhà.', reply: { hanzi: '别带我，带苹果！', pinyin: 'Bié dài wǒ, dài píngguǒ!', meaning: 'Đừng mang ông, mang táo ấy!' } }
        ]
      }
    ],
    souvenir: { emoji: '🍎', hanzi: '大苹果', pinyin: 'dà píngguǒ', meaning: 'quả táo to' }
  },
  {
    key: 'birthday',
    level: 'HSK2',
    emoji: '🎂',
    hanzi: '生日会',
    pinyin: 'shēngrìhuì',
    meaning: 'Tiệc sinh nhật',
    sky: 'indoor',
    decor: ['🎈', '🎉', '🍰', '🕯️', '🎊'],
    intro: 'Gấu được mời đi sinh nhật, mà hỏi sinh nhật ai thì cả nhóm cứ cười tủm tỉm.',
    scenes: [
      {
        who: { emoji: '🐱', hanzi: '小猫', pinyin: 'xiǎomāo', meaning: 'mèo con' },
        say: { hanzi: '大家都到了，你怎么现在才来？', pinyin: 'Dàjiā dōu dào le, nǐ zěnme xiànzài cái lái?', meaning: 'Mọi người đến đủ rồi, sao giờ bạn mới đến?' },
        options: [
          { hanzi: '对不起，我坐错车了。', pinyin: 'Duìbuqǐ, wǒ zuòcuò chē le.', meaning: 'Xin lỗi, mình đi nhầm xe.', reply: { hanzi: '没事，没有你不能开始！', pinyin: 'Méi shì, méiyǒu nǐ bù néng kāishǐ!', meaning: 'Không sao, thiếu bạn thì đâu bắt đầu được!' } },
          { hanzi: '我明天才能来。', pinyin: 'Wǒ míngtiān cái néng lái.', meaning: 'Mai mình mới đến được.', reply: { hanzi: '那现在站在门口的是谁？', pinyin: 'Nà xiànzài zhàn zài ménkǒu de shì shéi?', meaning: 'Thế ai đang đứng ở cửa đây?' } },
          { hanzi: '我在大家的左边。', pinyin: 'Wǒ zài dàjiā de zuǒbiān.', meaning: 'Mình ở bên trái mọi người.', reply: { hanzi: '我问为什么，没问在哪边！', pinyin: 'Wǒ wèn wèi shénme, méi wèn zài nǎbiān!', meaning: 'Mình hỏi vì sao, đâu có hỏi ở bên nào!' } }
        ]
      },
      {
        who: { emoji: '🐰', hanzi: '小兔子', pinyin: 'xiǎo tùzi', meaning: 'thỏ con' },
        say: { hanzi: '你知道今天是谁的生日吗？', pinyin: 'Nǐ zhīdào jīntiān shì shéi de shēngrì ma?', meaning: 'Bạn có biết hôm nay là sinh nhật ai không?' },
        options: [
          { hanzi: '不知道，是你的吗？', pinyin: 'Bù zhīdào, shì nǐ de ma?', meaning: 'Không biết, của bạn à?', reply: { hanzi: '不是！你再想想！嘻嘻！', pinyin: 'Bú shì! Nǐ zài xiǎngxiang! Xīxī!', meaning: 'Không phải! Nghĩ lại xem! Hihi!' } },
          { hanzi: '知道，今天是星期天。', pinyin: 'Zhīdào, jīntiān shì xīngqītiān.', meaning: 'Biết, hôm nay là chủ nhật.', reply: { hanzi: '我问谁的生日，没问星期几！', pinyin: 'Wǒ wèn shéi de shēngrì, méi wèn xīngqī jǐ!', meaning: 'Mình hỏi sinh nhật ai, đâu hỏi thứ mấy!' } },
          { hanzi: '生日歌我会唱。', pinyin: 'Shēngrìgē wǒ huì chàng.', meaning: 'Bài chúc mừng sinh nhật mình biết hát.', reply: { hanzi: '好，那你要唱给谁听呢？', pinyin: 'Hǎo, nà nǐ yào chàng gěi shéi tīng ne?', meaning: 'Hay lắm, thế bạn định hát cho ai nghe?' } }
        ]
      },
      {
        who: { emoji: '🐻', hanzi: '小熊', pinyin: 'xiǎo xióng', meaning: 'gấu nâu' },
        say: { hanzi: '我问一下，你今年几岁了？', pinyin: 'Wǒ wèn yíxià, nǐ jīnnián jǐ suì le?', meaning: 'Hỏi bạn chút, năm nay bạn mấy tuổi rồi?' },
        options: [
          { hanzi: '六岁了，你问这个做什么？', pinyin: 'Liù suì le, nǐ wèn zhège zuò shénme?', meaning: 'Sáu tuổi rồi, bạn hỏi làm gì thế?', reply: { hanzi: '没什么！快，拿六根蜡烛！', pinyin: 'Méi shénme! Kuài, ná liù gēn làzhú!', meaning: 'Có gì đâu! Nhanh, lấy sáu cây nến!' } },
          { hanzi: '六点了，该回家了。', pinyin: 'Liù diǎn le, gāi huí jiā le.', meaning: 'Sáu giờ rồi, phải về nhà thôi.', reply: { hanzi: '别走！我问几岁，不是几点！', pinyin: 'Bié zǒu! Wǒ wèn jǐ suì, bú shì jǐ diǎn!', meaning: 'Đừng về! Mình hỏi mấy tuổi, không phải mấy giờ!' } },
          { hanzi: '我家有六口人。', pinyin: 'Wǒ jiā yǒu liù kǒu rén.', meaning: 'Nhà mình có sáu người.', reply: { hanzi: '我问你几岁，没问几口人！', pinyin: 'Wǒ wèn nǐ jǐ suì, méi wèn jǐ kǒu rén!', meaning: 'Mình hỏi bạn mấy tuổi, đâu hỏi nhà mấy người!' } }
        ]
      },
      {
        who: { emoji: '🦊', hanzi: '小狐狸', pinyin: 'xiǎo húli', meaning: 'cáo con' },
        say: { hanzi: '今天是你的生日！你忘了吗？', pinyin: 'Jīntiān shì nǐ de shēngrì! Nǐ wàng le ma?', meaning: 'Hôm nay là sinh nhật bạn! Bạn quên rồi à?' },
        options: [
          { hanzi: '啊！我真的忘了！', pinyin: 'À! Wǒ zhēn de wàng le!', meaning: 'A! Mình quên thật rồi!', reply: { hanzi: '生日快乐！快来吹蜡烛！', pinyin: 'Shēngrì kuàilè! Kuài lái chuī làzhú!', meaning: 'Chúc mừng sinh nhật! Mau lại thổi nến!' } },
          { hanzi: '没忘，是你的生日。', pinyin: 'Méi wàng, shì nǐ de shēngrì.', meaning: 'Không quên, là sinh nhật bạn mà.', reply: { hanzi: '不是我的，是你的，你的！', pinyin: 'Bú shì wǒ de, shì nǐ de, nǐ de!', meaning: 'Không phải mình, là bạn, là bạn đấy!' } },
          { hanzi: '忘了，在家里桌子上。', pinyin: 'Wàng le, zài jiā li zhuōzi shang.', meaning: 'Quên rồi, để trên bàn ở nhà.', reply: { hanzi: '生日怎么能忘在家里啊？', pinyin: 'Shēngrì zěnme néng wàng zài jiā li a?', meaning: 'Sinh nhật làm sao mà để quên ở nhà được?' } }
        ]
      },
      {
        who: { emoji: '🐢', hanzi: '乌龟爷爷', pinyin: 'wūguī yéye', meaning: 'ông rùa' },
        say: { hanzi: '我上个月就出门了，没来晚吧？', pinyin: 'Wǒ shàng gè yuè jiù chūmén le, méi láiwǎn ba?', meaning: 'Ông đi từ tháng trước rồi, không đến muộn chứ?' },
        options: [
          { hanzi: '不晚，蛋糕还没吃完！', pinyin: 'Bù wǎn, dàngāo hái méi chīwán!', meaning: 'Không muộn ạ, bánh kem chưa ăn hết đâu!', reply: { hanzi: '太好了！生日礼物送给你！', pinyin: 'Tài hǎo le! Shēngrì lǐwù sòng gěi nǐ!', meaning: 'Tốt quá! Tặng cháu quà sinh nhật này!' } },
          { hanzi: '不晚，大家都回家了。', pinyin: 'Bù wǎn, dàjiā dōu huí jiā le.', meaning: 'Không muộn ạ, mọi người về hết rồi.', reply: { hanzi: '都回家了，还不晚？', pinyin: 'Dōu huí jiā le, hái bù wǎn?', meaning: 'Về hết rồi mà còn không muộn?' } },
          { hanzi: '上个月的月亮很圆。', pinyin: 'Shàng gè yuè de yuèliang hěn yuán.', meaning: 'Trăng tháng trước tròn lắm ạ.', reply: { hanzi: '对，我是看着月亮走来的！', pinyin: 'Duì, wǒ shì kànzhe yuèliang zǒulái de!', meaning: 'Ừ, ông vừa ngắm trăng vừa đi tới đây mà!' } }
        ]
      }
    ],
    souvenir: { emoji: '🎁', hanzi: '生日礼物', pinyin: 'shēngrì lǐwù', meaning: 'quà sinh nhật' }
  }
]

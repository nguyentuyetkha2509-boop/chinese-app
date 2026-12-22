// Nhom G: van hoa va tuong tuong. Quy tac noi dung xem o adventures.js.
export const ADVENTURES_G = [
  {
    key: 'springfestival',
    level: 'HSK4',
    emoji: '🧨',
    hanzi: '春节庙会',
    pinyin: 'Chūnjié miàohuì',
    meaning: 'Hội chợ Tết',
    sky: 'day',
    decor: ['🏮', '🧧', '🎆', '🥁', '🏮'],
    intro: 'Gấu mặc áo đỏ chót đi hội xuân. Nghe đồn quái thú Niên cũng tới chơi!',
    scenes: [
      {
        who: { emoji: '🦁', hanzi: '小狮子', pinyin: 'xiǎo shīzi', meaning: 'sư tử múa lân' },
        say: { hanzi: '过年好！你怎么穿得这么红？', pinyin: 'Guònián hǎo! Nǐ zěnme chuān de zhème hóng?', meaning: 'Chúc mừng năm mới! Sao bạn mặc đỏ rực thế?' },
        options: [
          { hanzi: '因为红色能带来好运！', pinyin: 'Yīnwèi hóngsè néng dàilái hǎoyùn!', meaning: 'Vì màu đỏ đem lại may mắn!', reply: { hanzi: '说得对！跟我一起舞狮吧！', pinyin: 'Shuō de duì! Gēn wǒ yìqǐ wǔ shī ba!', meaning: 'Chuẩn luôn! Cùng mình múa sư tử nào!' } },
          { hanzi: '因为绿灯还没亮。', pinyin: 'Yīnwèi lǜdēng hái méi liàng.', meaning: 'Vì đèn xanh chưa sáng.', reply: { hanzi: '这里是庙会，又不是马路！', pinyin: 'Zhèlǐ shì miàohuì, yòu bú shì mǎlù!', meaning: 'Đây là hội chợ, có phải đường cái đâu!' } },
          { hanzi: '其实我穿得很少。', pinyin: 'Qíshí wǒ chuān de hěn shǎo.', meaning: 'Thật ra mình mặc ít lắm.', reply: { hanzi: '我问颜色，没问你冷不冷！', pinyin: 'Wǒ wèn yánsè, méi wèn nǐ lěng bu lěng!', meaning: 'Mình hỏi màu áo, có hỏi bạn lạnh không đâu!' } }
        ]
      },
      {
        who: { emoji: '🐻', hanzi: '糖葫芦叔叔', pinyin: 'tánghúlu shūshu', meaning: 'chú bán kẹo hồ lô' },
        say: { hanzi: '糖葫芦外面是糖，里面是什么？', pinyin: 'Tánghúlu wàimiàn shì táng, lǐmiàn shì shénme?', meaning: 'Kẹo hồ lô bên ngoài là đường, thế bên trong là gì?' },
        options: [
          { hanzi: '里面是酸酸的山楂。', pinyin: 'Lǐmiàn shì suānsuān de shānzhā.', meaning: 'Bên trong là quả sơn trà chua chua.', reply: { hanzi: '答对了！送你一颗尝尝！', pinyin: 'Dáduì le! Sòng nǐ yì kē chángchang!', meaning: 'Đúng rồi! Tặng cháu một viên ăn thử!' } },
          { hanzi: '里面请，您几位？', pinyin: 'Lǐmiàn qǐng, nín jǐ wèi?', meaning: 'Mời vào trong, mình đi mấy người ạ?', reply: { hanzi: '糖葫芦里坐不下客人啊！', pinyin: 'Tánghúlu li zuò bu xià kèren a!', meaning: 'Trong xiên kẹo thì khách ngồi vào đâu!' } },
          { hanzi: '外面下着大雪呢。', pinyin: 'Wàimiàn xiàzhe dà xuě ne.', meaning: 'Bên ngoài đang tuyết rơi to lắm.', reply: { hanzi: '那不是雪，是我撒的白糖！', pinyin: 'Nà bú shì xuě, shì wǒ sǎ de báitáng!', meaning: 'Có phải tuyết đâu, đường chú rắc đấy!' } }
        ]
      },
      {
        who: { emoji: '👹', hanzi: '小年兽', pinyin: 'xiǎo niánshòu', meaning: 'quái thú Niên nhí' },
        say: { hanzi: '嘘！我是年兽，你知道我怕什么吗？', pinyin: 'Xū! Wǒ shì niánshòu, nǐ zhīdào wǒ pà shénme ma?', meaning: 'Suỵt! Mình là quái thú Niên, bạn biết mình sợ gì không?' },
        options: [
          { hanzi: '你怕红色，也怕鞭炮声。', pinyin: 'Nǐ pà hóngsè, yě pà biānpào shēng.', meaning: 'Bạn sợ màu đỏ, sợ cả tiếng pháo.', reply: { hanzi: '小声点儿，别让大家听见！', pinyin: 'Xiǎoshēng diǎnr, bié ràng dàjiā tīngjiàn!', meaning: 'Nói nhỏ thôi, đừng để mọi người nghe thấy!' } },
          { hanzi: '我怕迟到，就跑来了。', pinyin: 'Wǒ pà chídào, jiù pǎolái le.', meaning: 'Mình sợ muộn nên chạy tới đây.', reply: { hanzi: '我问的是我怕什么，不是你！', pinyin: 'Wǒ wèn de shì wǒ pà shénme, bú shì nǐ!', meaning: 'Mình hỏi mình sợ gì cơ, có hỏi bạn đâu!' } },
          { hanzi: '我把鞭炮当早饭吃了。', pinyin: 'Wǒ bǎ biānpào dàng zǎofàn chī le.', meaning: 'Mình ăn pháo thay bữa sáng rồi.', reply: { hanzi: '那你的肚子不会响吗？', pinyin: 'Nà nǐ de dùzi bú huì xiǎng ma?', meaning: 'Thế bụng bạn không nổ đì đùng à?' } }
        ]
      },
      {
        who: { emoji: '👴', hanzi: '写字爷爷', pinyin: 'xiězì yéye', meaning: 'ông viết chữ' },
        say: { hanzi: '你把“福”字贴倒了，是故意的吗？', pinyin: 'Nǐ bǎ “fú” zì tiēdào le, shì gùyì de ma?', meaning: 'Cháu dán ngược chữ Phúc rồi, cố ý đấy à?' },
        options: [
          { hanzi: '是啊，福倒了就是福到了！', pinyin: 'Shì a, fú dào le jiù shì fú dào le!', meaning: 'Vâng, phúc "đảo" tức là phúc "đáo", phúc đến ạ!', reply: { hanzi: '哈哈，你比我还懂过年！', pinyin: 'Hāhā, nǐ bǐ wǒ hái dǒng guònián!', meaning: 'Haha, cháu rành Tết hơn cả ông!' } },
          { hanzi: '对不起，我把您撞倒了。', pinyin: 'Duìbuqǐ, wǒ bǎ nín zhuàngdǎo le.', meaning: 'Cháu xin lỗi, cháu xô ông ngã rồi.', reply: { hanzi: '我没倒，我站得好好的！', pinyin: 'Wǒ méi dǎo, wǒ zhàn de hǎohǎo de!', meaning: 'Ông có ngã đâu, ông vẫn đứng vững đây!' } },
          { hanzi: '我没迟到，我来得很早。', pinyin: 'Wǒ méi chídào, wǒ lái de hěn zǎo.', meaning: 'Cháu không đến muộn, cháu đến sớm lắm.', reply: { hanzi: '来得早，字还是贴倒了啊！', pinyin: 'Lái de zǎo, zì háishi tiēdào le a!', meaning: 'Đến sớm mà chữ vẫn dán ngược kìa!' } }
        ]
      },
      {
        who: { emoji: '👵', hanzi: '奶奶', pinyin: 'nǎinai', meaning: 'bà cụ' },
        say: { hanzi: '来拿压岁钱！过年应该说什么？', pinyin: 'Lái ná yāsuìqián! Guònián yīnggāi shuō shénme?', meaning: 'Lại đây nhận tiền mừng tuổi! Tết thì phải nói gì nào?' },
        options: [
          { hanzi: '新年快乐，恭喜发财！', pinyin: 'Xīnnián kuàilè, gōngxǐ fācái!', meaning: 'Chúc mừng năm mới, cung hỉ phát tài!', reply: { hanzi: '真乖！红包拿好，平安长大！', pinyin: 'Zhēn guāi! Hóngbāo náhǎo, píng\'ān zhǎngdà!', meaning: 'Ngoan quá! Cầm bao lì xì nhé, bình an chóng lớn!' } },
          { hanzi: '一路平安，明年见！', pinyin: 'Yílù píng\'ān, míngnián jiàn!', meaning: 'Lên đường bình an, sang năm gặp lại ạ!', reply: { hanzi: '我哪儿也不去，就在家过年！', pinyin: 'Wǒ nǎr yě bú qù, jiù zài jiā guònián!', meaning: 'Bà có đi đâu đâu, bà ở nhà ăn Tết mà!' } },
          { hanzi: '生日快乐，快吹蜡烛吧！', pinyin: 'Shēngrì kuàilè, kuài chuī làzhú ba!', meaning: 'Chúc mừng sinh nhật, thổi nến đi ạ!', reply: { hanzi: '这是春节，不是我的生日啊！', pinyin: 'Zhè shì Chūnjié, bú shì wǒ de shēngrì a!', meaning: 'Đây là Tết chứ có phải sinh nhật bà đâu!' } }
        ]
      }
    ],
    souvenir: { emoji: '🧧', hanzi: '红包', pinyin: 'hóngbāo', meaning: 'bao lì xì' }
  },
  {
    key: 'midautumn',
    level: 'HSK4',
    emoji: '🥮',
    hanzi: '中秋赏月',
    pinyin: 'Zhōngqiū shǎng yuè',
    meaning: 'Trung thu ngắm trăng',
    sky: 'night',
    decor: ['🌕', '🏮', '🥮', '🌾', '🏮'],
    intro: 'Đêm nay trăng tròn vành vạnh, gấu đi tìm chiếc bánh trung thu to nhất phố.',
    scenes: [
      {
        who: { emoji: '🐿️', hanzi: '小松鼠', pinyin: 'xiǎo sōngshǔ', meaning: 'sóc nhỏ' },
        say: { hanzi: '今晚的月亮怎么又大又圆？', pinyin: 'Jīnwǎn de yuèliang zěnme yòu dà yòu yuán?', meaning: 'Sao trăng tối nay vừa to vừa tròn thế nhỉ?' },
        options: [
          { hanzi: '因为今天是八月十五！', pinyin: 'Yīnwèi jīntiān shì bāyuè shíwǔ!', meaning: 'Vì hôm nay là rằm tháng Tám!', reply: { hanzi: '对啊！中秋节快乐！', pinyin: 'Duì a! Zhōngqiū Jié kuàilè!', meaning: 'Ừ nhỉ! Trung thu vui vẻ nhé!' } },
          { hanzi: '因为今晚没有月亮。', pinyin: 'Yīnwèi jīnwǎn méiyǒu yuèliang.', meaning: 'Vì tối nay không có trăng.', reply: { hanzi: '那天上又圆又亮的是什么？', pinyin: 'Nà tiānshàng yòu yuán yòu liàng de shì shénme?', meaning: 'Thế cái gì tròn tròn sáng sáng trên trời kia?' } },
          { hanzi: '因为我的脸也很圆。', pinyin: 'Yīnwèi wǒ de liǎn yě hěn yuán.', meaning: 'Vì mặt mình cũng tròn.', reply: { hanzi: '确实很圆，可惜不会发光！', pinyin: 'Quèshí hěn yuán, kěxī bú huì fāguāng!', meaning: 'Tròn thật, tiếc là không biết phát sáng!' } }
        ]
      },
      {
        who: { emoji: '🐱', hanzi: '月饼店老板', pinyin: 'yuèbǐng diàn lǎobǎn', meaning: 'chủ tiệm bánh trung thu' },
        say: { hanzi: '月饼有甜的，也有咸的，你要哪种？', pinyin: 'Yuèbǐng yǒu tián de, yě yǒu xián de, nǐ yào nǎ zhǒng?', meaning: 'Bánh có loại ngọt, có loại mặn, bạn lấy loại nào?' },
        options: [
          { hanzi: '我要甜的，豆沙馅儿的。', pinyin: 'Wǒ yào tián de, dòushā xiànr de.', meaning: 'Cho mình loại ngọt, nhân đậu đỏ.', reply: { hanzi: '好！我把最大的那个给你！', pinyin: 'Hǎo! Wǒ bǎ zuì dà de nàge gěi nǐ!', meaning: 'Được! Để mình lấy cho bạn cái to nhất!' } },
          { hanzi: '我种过树，没种过月饼。', pinyin: 'Wǒ zhòngguo shù, méi zhòngguo yuèbǐng.', meaning: 'Mình từng trồng cây, chưa trồng bánh trung thu.', reply: { hanzi: '月饼是烤出来的，不用种！', pinyin: 'Yuèbǐng shì kǎo chūlai de, búyòng zhòng!', meaning: 'Bánh là nướng ra, đâu cần trồng!' } },
          { hanzi: '天上的那个，麻烦包一下。', pinyin: 'Tiānshàng de nàge, máfan bāo yíxià.', meaning: 'Cái ở trên trời kia, gói giúp mình với.', reply: { hanzi: '那是月亮，我可不敢卖！', pinyin: 'Nà shì yuèliang, wǒ kě bù gǎn mài!', meaning: 'Mặt trăng đấy, mình nào dám bán!' } }
        ]
      },
      {
        who: { emoji: '🐭', hanzi: '小老鼠', pinyin: 'xiǎo lǎoshǔ', meaning: 'chuột nhắt' },
        say: { hanzi: '这个月饼真大！我们怎么分？', pinyin: 'Zhège yuèbǐng zhēn dà! Wǒmen zěnme fēn?', meaning: 'Bánh to quá! Mình chia thế nào đây?' },
        options: [
          { hanzi: '把它切成一样大的两块。', pinyin: 'Bǎ tā qiēchéng yíyàng dà de liǎng kuài.', meaning: 'Cắt nó thành hai miếng bằng nhau.', reply: { hanzi: '你来切，我先挑！这样公平！', pinyin: 'Nǐ lái qiē, wǒ xiān tiāo! Zhèyàng gōngpíng!', meaning: 'Bạn cắt, mình chọn trước! Thế mới công bằng!' } },
          { hanzi: '现在差三分八点。', pinyin: 'Xiànzài chà sān fēn bā diǎn.', meaning: 'Bây giờ là tám giờ kém ba phút.', reply: { hanzi: '八点了？那更要快点儿分！', pinyin: 'Bā diǎn le? Nà gèng yào kuài diǎnr fēn!', meaning: 'Tám giờ rồi á? Thế càng phải chia nhanh lên!' } },
          { hanzi: '月饼太小了，我看不见。', pinyin: 'Yuèbǐng tài xiǎo le, wǒ kàn bu jiàn.', meaning: 'Bánh bé quá, mình không nhìn thấy.', reply: { hanzi: '它比我的头还大呢！', pinyin: 'Tā bǐ wǒ de tóu hái dà ne!', meaning: 'Nó còn to hơn cái đầu mình đấy!' } }
        ]
      },
      {
        who: { emoji: '👩', hanzi: '桂花阿姨', pinyin: 'guìhuā āyí', meaning: 'cô bán hoa quế' },
        say: { hanzi: '你闻到了吗？这是什么花的香味？', pinyin: 'Nǐ wéndào le ma? Zhè shì shénme huā de xiāngwèi?', meaning: 'Cháu ngửi thấy không? Đây là hương hoa gì nào?' },
        options: [
          { hanzi: '是桂花，香得像蜜一样！', pinyin: 'Shì guìhuā, xiāng de xiàng mì yíyàng!', meaning: 'Hoa quế ạ, thơm như mật ong!', reply: { hanzi: '对！来，喝一杯桂花茶吧！', pinyin: 'Duì! Lái, hē yì bēi guìhuā chá ba!', meaning: 'Đúng rồi! Nào, uống chén trà hoa quế nhé!' } },
          { hanzi: '我花了五十块钱。', pinyin: 'Wǒ huāle wǔshí kuài qián.', meaning: 'Cháu tiêu hết năm mươi tệ.', reply: { hanzi: '闻花不花钱，放心闻吧！', pinyin: 'Wén huā bù huā qián, fàngxīn wén ba!', meaning: 'Ngửi hoa không mất tiền, cứ ngửi thoải mái!' } },
          { hanzi: '听到了，它唱得真好。', pinyin: 'Tīngdào le, tā chàng de zhēn hǎo.', meaning: 'Nghe thấy rồi ạ, nó hát hay ghê.', reply: { hanzi: '我让你用鼻子，不是用耳朵！', pinyin: 'Wǒ ràng nǐ yòng bízi, bú shì yòng ěrduo!', meaning: 'Cô bảo dùng mũi, có bảo dùng tai đâu!' } }
        ]
      },
      {
        who: { emoji: '👴', hanzi: '爷爷', pinyin: 'yéye', meaning: 'ông cụ' },
        say: { hanzi: '中秋节全家团圆，你想家了吗？', pinyin: 'Zhōngqiū Jié quán jiā tuányuán, nǐ xiǎng jiā le ma?', meaning: 'Trung thu cả nhà đoàn viên, cháu có nhớ nhà không?' },
        options: [
          { hanzi: '想了，我马上给妈妈打电话。', pinyin: 'Xiǎng le, wǒ mǎshàng gěi māma dǎ diànhuà.', meaning: 'Nhớ ạ, cháu gọi điện cho mẹ ngay đây.', reply: { hanzi: '好孩子！这个兔子灯送给你！', pinyin: 'Hǎo háizi! Zhège tùzi dēng sòng gěi nǐ!', meaning: 'Cháu ngoan! Ông tặng cháu chiếc đèn thỏ này!' } },
          { hanzi: '想好了，我买这套房子。', pinyin: 'Xiǎnghǎo le, wǒ mǎi zhè tào fángzi.', meaning: 'Cháu nghĩ kỹ rồi, cháu mua căn nhà này.', reply: { hanzi: '这是我家，我可没说要卖啊！', pinyin: 'Zhè shì wǒ jiā, wǒ kě méi shuō yào mài a!', meaning: 'Đây là nhà ông, ông có bảo bán đâu!' } },
          { hanzi: '团圆是谁？我不认识他。', pinyin: 'Tuányuán shì shéi? Wǒ bú rènshi tā.', meaning: 'Đoàn Viên là ai ạ? Cháu không quen.', reply: { hanzi: '团圆就是一家人在一起啊！', pinyin: 'Tuányuán jiù shì yìjiārén zài yìqǐ a!', meaning: 'Đoàn viên là cả nhà ở bên nhau đấy!' } }
        ]
      }
    ],
    souvenir: { emoji: '🐰', hanzi: '兔子灯', pinyin: 'tùzi dēng', meaning: 'đèn lồng thỏ' }
  },
  {
    key: 'opera',
    level: 'HSK4',
    emoji: '🎭',
    hanzi: '京剧院',
    pinyin: 'jīngjùyuàn',
    meaning: 'Nhà hát Kinh kịch',
    sky: 'indoor',
    decor: ['🎭', '🥁', '🎫', '🎶', '🏮'],
    intro: 'Gấu đi xem Kinh kịch, mà ai cũng tưởng hai quầng mắt đen là do hoá trang!',
    scenes: [
      {
        who: { emoji: '🐶', hanzi: '检票员', pinyin: 'jiǎnpiàoyuán', meaning: 'bạn soát vé' },
        say: { hanzi: '你脸上的妆真好看！是谁画的？', pinyin: 'Nǐ liǎn shang de zhuāng zhēn hǎokàn! Shì shéi huà de?', meaning: 'Mặt bạn hoá trang đẹp thế! Ai vẽ cho vậy?' },
        options: [
          { hanzi: '没人画，我生下来就这样。', pinyin: 'Méi rén huà, wǒ shēng xiàlai jiù zhèyàng.', meaning: 'Không ai vẽ cả, mình sinh ra đã thế rồi.', reply: { hanzi: '真的？那你天生就是演员！', pinyin: 'Zhēn de? Nà nǐ tiānshēng jiù shì yǎnyuán!', meaning: 'Thật á? Thế bạn là diễn viên bẩm sinh rồi!' } },
          { hanzi: '画上有山，也有水。', pinyin: 'Huà shang yǒu shān, yě yǒu shuǐ.', meaning: 'Trong tranh có núi, có cả sông nước.', reply: { hanzi: '山在哪儿？我只看见黑眼圈！', pinyin: 'Shān zài nǎr? Wǒ zhǐ kànjiàn hēiyǎnquān!', meaning: 'Núi đâu? Mình chỉ thấy quầng mắt đen thôi!' } },
          { hanzi: '谁都没有脸。', pinyin: 'Shéi dōu méiyǒu liǎn.', meaning: 'Chẳng ai có mặt cả.', reply: { hanzi: '那我现在在看什么呢？', pinyin: 'Nà wǒ xiànzài zài kàn shénme ne?', meaning: 'Thế mình đang nhìn cái gì đây?' } }
        ]
      },
      {
        who: { emoji: '🦊', hanzi: '化妆师', pinyin: 'huàzhuāngshī', meaning: 'thợ hoá trang' },
        say: { hanzi: '关公的脸应该画成什么颜色？', pinyin: 'Guān Gōng de liǎn yīnggāi huàchéng shénme yánsè?', meaning: 'Mặt Quan Công phải vẽ màu gì nhỉ?' },
        options: [
          { hanzi: '应该画成红色的。', pinyin: 'Yīnggāi huàchéng hóngsè de.', meaning: 'Phải vẽ màu đỏ.', reply: { hanzi: '对！红脸说明他又忠诚又勇敢！', pinyin: 'Duì! Hóng liǎn shuōmíng tā yòu zhōngchéng yòu yǒnggǎn!', meaning: 'Đúng! Mặt đỏ cho biết ông vừa trung thành vừa dũng cảm!' } },
          { hanzi: '应该画在墙上。', pinyin: 'Yīnggāi huà zài qiáng shang.', meaning: 'Phải vẽ lên tường.', reply: { hanzi: '脸在墙上，他怎么上台啊？', pinyin: 'Liǎn zài qiáng shang, tā zěnme shàng tái a?', meaning: 'Mặt ở trên tường thì ông ấy lên sân khấu kiểu gì?' } },
          { hanzi: '他脸色不好，快休息吧。', pinyin: 'Tā liǎnsè bù hǎo, kuài xiūxi ba.', meaning: 'Sắc mặt ông ấy kém quá, nghỉ đi thôi.', reply: { hanzi: '他没病，只是还没化妆！', pinyin: 'Tā méi bìng, zhǐshì hái méi huàzhuāng!', meaning: 'Ông ấy không ốm, chỉ là chưa hoá trang thôi!' } }
        ]
      },
      {
        who: { emoji: '🐯', hanzi: '武生老虎', pinyin: 'wǔshēng lǎohǔ', meaning: 'hổ đóng vai võ' },
        say: { hanzi: '我翻跟头越翻越快，你敢试试吗？', pinyin: 'Wǒ fān gēntou yuè fān yuè kuài, nǐ gǎn shìshi ma?', meaning: 'Mình lộn nhào càng lúc càng nhanh, bạn dám thử không?' },
        options: [
          { hanzi: '敢！不过你得先扶着我。', pinyin: 'Gǎn! Búguò nǐ děi xiān fúzhe wǒ.', meaning: 'Dám! Nhưng bạn phải đỡ mình đã.', reply: { hanzi: '一、二、三，翻！哎呀，滚远了！', pinyin: 'Yī, èr, sān, fān! Āiyā, gǔnyuǎn le!', meaning: 'Một, hai, ba, lộn! Ối, lăn xa mất rồi!' } },
          { hanzi: '我没带书，翻不了。', pinyin: 'Wǒ méi dài shū, fān bu liǎo.', meaning: 'Mình không mang sách, không lật được.', reply: { hanzi: '不翻书！是用身体翻！', pinyin: 'Bù fān shū! Shì yòng shēntǐ fān!', meaning: 'Có lật sách đâu! Lộn bằng cả người cơ mà!' } },
          { hanzi: '敢问您贵姓？', pinyin: 'Gǎn wèn nín guìxìng?', meaning: 'Dám hỏi quý danh của ngài?', reply: { hanzi: '我姓王！那你到底敢不敢？', pinyin: 'Wǒ xìng Wáng! Nà nǐ dàodǐ gǎn bu gǎn?', meaning: 'Mình họ Vương! Thế rốt cuộc có dám không?' } }
        ]
      },
      {
        who: { emoji: '🐦', hanzi: '唱戏的小鸟', pinyin: 'chàng xì de xiǎoniǎo', meaning: 'chim nhỏ hát tuồng' },
        say: { hanzi: '我唱得精彩的时候，你该喊什么？', pinyin: 'Wǒ chàng de jīngcǎi de shíhou, nǐ gāi hǎn shénme?', meaning: 'Lúc mình hát hay, bạn phải hô gì nào?' },
        options: [
          { hanzi: '该大声喊“好”！', pinyin: 'Gāi dàshēng hǎn “hǎo”!', meaning: 'Phải hô thật to: "Hay!"', reply: { hanzi: '谢谢！你一喊，我更有劲儿了！', pinyin: 'Xièxie! Nǐ yì hǎn, wǒ gèng yǒujìnr le!', meaning: 'Cảm ơn nhé! Bạn hô một tiếng là mình càng hăng!' } },
          { hanzi: '该大声喊“救命”！', pinyin: 'Gāi dàshēng hǎn “jiùmìng”!', meaning: 'Phải hô thật to: "Cứu với!"', reply: { hanzi: '我唱得有那么可怕吗？', pinyin: 'Wǒ chàng de yǒu nàme kěpà ma?', meaning: 'Mình hát đáng sợ đến thế cơ à?' } },
          { hanzi: '我喝过了，不渴。', pinyin: 'Wǒ hēguo le, bù kě.', meaning: 'Mình uống rồi, không khát.', reply: { hanzi: '是“喊”，不是“喝”，听清楚！', pinyin: 'Shì “hǎn”, bú shì “hē”, tīng qīngchu!', meaning: 'Là "hô" chứ không phải "uống", nghe kỹ vào!' } }
        ]
      },
      {
        who: { emoji: '👴', hanzi: '老团长', pinyin: 'lǎo tuánzhǎng', meaning: 'ông trưởng đoàn' },
        say: { hanzi: '今晚的主角病了，你能上台吗？', pinyin: 'Jīnwǎn de zhǔjué bìng le, nǐ néng shàng tái ma?', meaning: 'Vai chính tối nay ốm rồi, cháu lên sân khấu được không?' },
        options: [
          { hanzi: '没问题，我一定好好儿演！', pinyin: 'Méi wèntí, wǒ yídìng hǎohāor yǎn!', meaning: 'Được ạ, cháu nhất định sẽ diễn thật tốt!', reply: { hanzi: '演得真棒！这个脸谱送给你！', pinyin: 'Yǎn de zhēn bàng! Zhège liǎnpǔ sòng gěi nǐ!', meaning: 'Diễn tuyệt lắm! Ông tặng cháu chiếc mặt nạ này!' } },
          { hanzi: '能，我这就把台搬走。', pinyin: 'Néng, wǒ zhè jiù bǎ tái bānzǒu.', meaning: 'Được ạ, cháu dọn sân khấu đi ngay đây.', reply: { hanzi: '别搬！没有台我们怎么演？', pinyin: 'Bié bān! Méiyǒu tái wǒmen zěnme yǎn?', meaning: 'Đừng dọn! Không có sân khấu thì diễn kiểu gì?' } },
          { hanzi: '主角是三角形的吗？', pinyin: 'Zhǔjué shì sānjiǎoxíng de ma?', meaning: 'Vai chính có hình tam giác ạ?', reply: { hanzi: '不，他圆圆的，跟你一样！', pinyin: 'Bù, tā yuányuán de, gēn nǐ yíyàng!', meaning: 'Không, cậu ấy tròn vo, y như cháu!' } }
        ]
      }
    ],
    souvenir: { emoji: '🎭', hanzi: '脸谱', pinyin: 'liǎnpǔ', meaning: 'mặt nạ Kinh kịch' }
  },
  {
    key: 'shaolin',
    level: 'HSK4',
    emoji: '🥋',
    hanzi: '少林寺',
    pinyin: 'Shàolín Sì',
    meaning: 'Chùa Thiếu Lâm',
    sky: 'day',
    decor: ['⛰️', '🌲', '🛕', '🍃', '🌲'],
    intro: 'Gấu lên Tung Sơn mong thành cao thủ trong một ngày. Có dễ thế không nhỉ?',
    scenes: [
      {
        who: { emoji: '🐵', hanzi: '小和尚', pinyin: 'xiǎo héshang', meaning: 'chú tiểu khỉ' },
        say: { hanzi: '你走了这么远，是来学功夫的吗？', pinyin: 'Nǐ zǒule zhème yuǎn, shì lái xué gōngfu de ma?', meaning: 'Bạn đi xa thế này, là tới học võ à?' },
        options: [
          { hanzi: '对，我想成为功夫高手！', pinyin: 'Duì, wǒ xiǎng chéngwéi gōngfu gāoshǒu!', meaning: 'Đúng, mình muốn thành cao thủ võ lâm!', reply: { hanzi: '那你先把这两桶水提上山！', pinyin: 'Nà nǐ xiān bǎ zhè liǎng tǒng shuǐ tí shàng shān!', meaning: 'Vậy trước hết xách hai thùng nước này lên núi đi!' } },
          { hanzi: '对，我是来买豆腐的。', pinyin: 'Duì, wǒ shì lái mǎi dòufu de.', meaning: 'Đúng, mình tới mua đậu phụ.', reply: { hanzi: '功夫和豆腐，差得太远了！', pinyin: 'Gōngfu hé dòufu, chà de tài yuǎn le!', meaning: 'Công phu với đậu phụ khác nhau một trời một vực!' } },
          { hanzi: '太远了，你自己走吧。', pinyin: 'Tài yuǎn le, nǐ zìjǐ zǒu ba.', meaning: 'Xa quá, bạn tự đi đi.', reply: { hanzi: '我就住这儿，你让我去哪儿？', pinyin: 'Wǒ jiù zhù zhèr, nǐ ràng wǒ qù nǎr?', meaning: 'Mình sống ở đây mà, bạn bảo mình đi đâu?' } }
        ]
      },
      {
        who: { emoji: '🐯', hanzi: '老虎师兄', pinyin: 'lǎohǔ shīxiōng', meaning: 'sư huynh hổ' },
        say: { hanzi: '扫地也是练功，你不会偷懒吧？', pinyin: 'Sǎodì yě shì liàngōng, nǐ bú huì tōulǎn ba?', meaning: 'Quét sân cũng là luyện công, bạn không trốn việc đấy chứ?' },
        options: [
          { hanzi: '不会，我把地扫完再休息。', pinyin: 'Bú huì, wǒ bǎ dì sǎowán zài xiūxi.', meaning: 'Không đâu, mình quét xong mới nghỉ.', reply: { hanzi: '好！连一片叶子也别剩！', pinyin: 'Hǎo! Lián yí piàn yèzi yě bié shèng!', meaning: 'Tốt! Đừng để sót chiếc lá nào nhé!' } },
          { hanzi: '我没偷，不是我拿的！', pinyin: 'Wǒ méi tōu, bú shì wǒ ná de!', meaning: 'Mình không ăn trộm, không phải mình lấy!', reply: { hanzi: '没人说你偷东西啊！', pinyin: 'Méi rén shuō nǐ tōu dōngxi a!', meaning: 'Có ai bảo bạn trộm đồ đâu!' } },
          { hanzi: '不会，我从来不扫地。', pinyin: 'Bú huì, wǒ cónglái bù sǎodì.', meaning: 'Không đâu, mình chẳng bao giờ quét nhà.', reply: { hanzi: '这不就是偷懒吗？给你扫把！', pinyin: 'Zhè bú jiù shì tōulǎn ma? Gěi nǐ sàobǎ!', meaning: 'Thế chẳng phải trốn việc là gì? Chổi đây!' } }
        ]
      },
      {
        who: { emoji: '🐢', hanzi: '乌龟师父', pinyin: 'wūguī shīfu', meaning: 'sư phụ rùa' },
        say: { hanzi: '马步要站稳！你的腿怎么在抖？', pinyin: 'Mǎbù yào zhànwěn! Nǐ de tuǐ zěnme zài dǒu?', meaning: 'Đứng tấn phải vững! Sao chân con run thế?' },
        options: [
          { hanzi: '师父，我站得没力气了！', pinyin: 'Shīfu, wǒ zhàn de méi lìqi le!', meaning: 'Sư phụ ơi, con đứng hết cả hơi rồi!', reply: { hanzi: '你才站了一分钟，再坚持一下！', pinyin: 'Nǐ cái zhànle yì fēnzhōng, zài jiānchí yíxià!', meaning: 'Mới đứng có một phút thôi, cố thêm chút nữa!' } },
          { hanzi: '马没抖，它在吃草呢。', pinyin: 'Mǎ méi dǒu, tā zài chī cǎo ne.', meaning: 'Ngựa có run đâu, nó đang ăn cỏ mà.', reply: { hanzi: '哪儿来的马？这儿只有你！', pinyin: 'Nǎr lái de mǎ? Zhèr zhǐyǒu nǐ!', meaning: 'Ngựa ở đâu ra? Ở đây chỉ có con thôi!' } },
          { hanzi: '我的腿比桌子腿短。', pinyin: 'Wǒ de tuǐ bǐ zhuōzi tuǐ duǎn.', meaning: 'Chân con ngắn hơn chân bàn.', reply: { hanzi: '桌子可比你站得稳多了！', pinyin: 'Zhuōzi kě bǐ nǐ zhàn de wěn duō le!', meaning: 'Cái bàn đứng vững hơn con nhiều đấy!' } }
        ]
      },
      {
        who: { emoji: '🐷', hanzi: '厨房师傅', pinyin: 'chúfáng shīfu', meaning: 'đầu bếp heo' },
        say: { hanzi: '我们寺里只吃素，你想吃什么？', pinyin: 'Wǒmen sì li zhǐ chī sù, nǐ xiǎng chī shénme?', meaning: 'Chùa mình chỉ ăn chay, bạn muốn ăn gì?' },
        options: [
          { hanzi: '来一碗青菜豆腐面吧。', pinyin: 'Lái yì wǎn qīngcài dòufu miàn ba.', meaning: 'Cho mình một bát mì rau đậu phụ.', reply: { hanzi: '好，吃饱了才有力气练功！', pinyin: 'Hǎo, chībǎo le cái yǒu lìqi liàngōng!', meaning: 'Được, ăn no mới có sức luyện võ!' } },
          { hanzi: '来一只大烤鸭吧。', pinyin: 'Lái yì zhī dà kǎoyā ba.', meaning: 'Cho mình một con vịt quay to.', reply: { hanzi: '我只会烤蘑菇，不会烤鸭！', pinyin: 'Wǒ zhǐ huì kǎo mógu, bú huì kǎoyā!', meaning: 'Mình chỉ biết nướng nấm, không biết quay vịt!' } },
          { hanzi: '我最不想吃苦。', pinyin: 'Wǒ zuì bù xiǎng chīkǔ.', meaning: 'Mình ngại nhất là chịu khổ.', reply: { hanzi: '练功哪儿有不吃苦的？', pinyin: 'Liàngōng nǎr yǒu bù chīkǔ de?', meaning: 'Luyện võ làm gì có chuyện không chịu khổ?' } }
        ]
      },
      {
        who: { emoji: '👴', hanzi: '方丈爷爷', pinyin: 'fāngzhang yéye', meaning: 'ông phương trượng' },
        say: { hanzi: '孩子，学功夫最重要的是什么？', pinyin: 'Háizi, xué gōngfu zuì zhòngyào de shì shénme?', meaning: 'Cháu à, học võ quan trọng nhất là gì?' },
        options: [
          { hanzi: '是每天坚持，不放弃。', pinyin: 'Shì měi tiān jiānchí, bú fàngqì.', meaning: 'Là kiên trì mỗi ngày, không bỏ cuộc ạ.', reply: { hanzi: '说得好！这串佛珠送给你。', pinyin: 'Shuō de hǎo! Zhè chuàn fózhū sòng gěi nǐ.', meaning: 'Nói hay lắm! Ông tặng cháu chuỗi hạt này.' } },
          { hanzi: '最重的是那两桶水。', pinyin: 'Zuì zhòng de shì nà liǎng tǒng shuǐ.', meaning: 'Nặng nhất là hai thùng nước kia ạ.', reply: { hanzi: '哈哈，看来你提得很辛苦！', pinyin: 'Hāhā, kànlái nǐ tí de hěn xīnkǔ!', meaning: 'Haha, xem ra cháu xách vất vả lắm!' } },
          { hanzi: '是把别人都打哭。', pinyin: 'Shì bǎ biérén dōu dǎkū.', meaning: 'Là đánh cho mọi người khóc hết ạ.', reply: { hanzi: '那叫欺负人，不叫功夫！', pinyin: 'Nà jiào qīfu rén, bú jiào gōngfu!', meaning: 'Thế là bắt nạt người ta, đâu phải võ!' } }
        ]
      }
    ],
    souvenir: { emoji: '📿', hanzi: '佛珠', pinyin: 'fózhū', meaning: 'chuỗi hạt' }
  },
  {
    key: 'chocolate',
    level: 'HSK5',
    emoji: '🍫',
    hanzi: '巧克力工厂',
    pinyin: 'qiǎokèlì gōngchǎng',
    meaning: 'Nhà máy sô-cô-la',
    sky: 'indoor',
    decor: ['🍫', '🏭', '🍬', '🥛', '🍫'],
    intro: 'Mùi sô-cô-la thơm lừng cả phố. Gấu hứa chỉ tham quan, tuyệt đối không ăn vụng!',
    scenes: [
      {
        who: { emoji: '🦊', hanzi: '狐狸门卫', pinyin: 'húli ménwèi', meaning: 'cáo gác cổng' },
        say: { hanzi: '进车间前必须洗手，你洗了吗？', pinyin: 'Jìn chējiān qián bìxū xǐ shǒu, nǐ xǐ le ma?', meaning: 'Vào xưởng phải rửa tay trước, bạn rửa chưa?' },
        options: [
          { hanzi: '洗了，连指甲都洗干净了。', pinyin: 'Xǐ le, lián zhǐjia dōu xǐ gānjìng le.', meaning: 'Rửa rồi, sạch đến tận móng tay luôn.', reply: { hanzi: '怎么还是黑的？哦，是毛！', pinyin: 'Zěnme háishi hēi de? Ò, shì máo!', meaning: 'Sao vẫn đen thế? À, là lông!' } },
          { hanzi: '洗了，我把碗都洗完了。', pinyin: 'Xǐ le, wǒ bǎ wǎn dōu xǐwán le.', meaning: 'Rửa rồi, mình rửa hết bát rồi.', reply: { hanzi: '真勤快！可是手呢？', pinyin: 'Zhēn qínkuai! Kěshì shǒu ne?', meaning: 'Chăm ghê! Thế còn tay đâu?' } },
          { hanzi: '车坏了，我走路来的。', pinyin: 'Chē huài le, wǒ zǒulù lái de.', meaning: 'Xe hỏng rồi, mình đi bộ tới.', reply: { hanzi: '车间里没有车，只有糖！', pinyin: 'Chējiān li méiyǒu chē, zhǐyǒu táng!', meaning: 'Trong xưởng làm gì có xe, chỉ có kẹo thôi!' } }
        ]
      },
      {
        who: { emoji: '🐿️', hanzi: '松鼠工程师', pinyin: 'sōngshǔ gōngchéngshī', meaning: 'kỹ sư sóc' },
        say: { hanzi: '你猜，巧克力主要是用什么做的？', pinyin: 'Nǐ cāi, qiǎokèlì zhǔyào shì yòng shénme zuò de?', meaning: 'Đố bạn, sô-cô-la chủ yếu làm từ gì?' },
        options: [
          { hanzi: '主要是用可可豆做的。', pinyin: 'Zhǔyào shì yòng kěkě dòu zuò de.', meaning: 'Chủ yếu làm từ hạt ca cao.', reply: { hanzi: '没错！豆子一烤，满屋都是香味！', pinyin: 'Méi cuò! Dòuzi yì kǎo, mǎn wū dōu shì xiāngwèi!', meaning: 'Chuẩn! Hạt vừa rang lên là thơm nức cả phòng!' } },
          { hanzi: '是用来送女朋友的。', pinyin: 'Shì yònglái sòng nǚpéngyou de.', meaning: 'Là để tặng bạn gái.', reply: { hanzi: '难怪情人节我们这么忙！', pinyin: 'Nánguài Qíngrén Jié wǒmen zhème máng!', meaning: 'Thảo nào Valentine bọn mình bận thế!' } },
          { hanzi: '是用黑板做的吧？', pinyin: 'Shì yòng hēibǎn zuò de ba?', meaning: 'Làm từ bảng đen phải không?', reply: { hanzi: '千万别咬黑板，牙会疼的！', pinyin: 'Qiānwàn bié yǎo hēibǎn, yá huì téng de!', meaning: 'Đừng có cắn bảng đen, đau răng đấy!' } }
        ]
      },
      {
        who: { emoji: '🐘', hanzi: '大象品尝师', pinyin: 'dàxiàng pǐnchángshī', meaning: 'voi nếm thử' },
        say: { hanzi: '这是黑巧克力，你觉得苦不苦？', pinyin: 'Zhè shì hēi qiǎokèlì, nǐ juéde kǔ bu kǔ?', meaning: 'Đây là sô-cô-la đen, bạn thấy có đắng không?' },
        options: [
          { hanzi: '刚开始有点儿苦，后来很香。', pinyin: 'Gāng kāishǐ yǒudiǎnr kǔ, hòulái hěn xiāng.', meaning: 'Lúc đầu hơi đắng, về sau thơm lắm.', reply: { hanzi: '你的舌头跟专家一样灵！', pinyin: 'Nǐ de shétou gēn zhuānjiā yíyàng líng!', meaning: 'Lưỡi bạn nhạy như chuyên gia ấy!' } },
          { hanzi: '不苦，我的工作很轻松。', pinyin: 'Bù kǔ, wǒ de gōngzuò hěn qīngsōng.', meaning: 'Không khổ, việc của mình nhàn lắm.', reply: { hanzi: '真羡慕！不过我问的是味道。', pinyin: 'Zhēn xiànmù! Búguò wǒ wèn de shì wèidào.', meaning: 'Ghen tị ghê! Nhưng mình hỏi vị cơ mà.' } },
          { hanzi: '苦极了，甜得我牙疼。', pinyin: 'Kǔ jí le, tián de wǒ yá téng.', meaning: 'Đắng cực kỳ, ngọt đến buốt răng.', reply: { hanzi: '你这舌头到底站在哪边？', pinyin: 'Nǐ zhè shétou dàodǐ zhàn zài nǎ biān?', meaning: 'Cái lưỡi của bạn rốt cuộc theo phe nào vậy?' } }
        ]
      },
      {
        who: { emoji: '🐭', hanzi: '仓库管理员', pinyin: 'cāngkù guǎnlǐyuán', meaning: 'chuột giữ kho' },
        say: { hanzi: '奇怪，少了一盒！你嘴边是什么？', pinyin: 'Qíguài, shǎole yì hé! Nǐ zuǐbiān shì shénme?', meaning: 'Lạ nhỉ, thiếu mất một hộp! Mép bạn dính gì thế?' },
        options: [
          { hanzi: '是巧克力……我没忍住。', pinyin: 'Shì qiǎokèlì... wǒ méi rěnzhù.', meaning: 'Là sô-cô-la... mình không nhịn được.', reply: { hanzi: '难怪越数越少！下次先问我！', pinyin: 'Nánguài yuè shǔ yuè shǎo! Xià cì xiān wèn wǒ!', meaning: 'Thảo nào càng đếm càng ít! Lần sau hỏi mình trước!' } },
          { hanzi: '海边有很多贝壳。', pinyin: 'Hǎibiān yǒu hěn duō bèiké.', meaning: 'Bờ biển có nhiều vỏ sò lắm.', reply: { hanzi: '别想去海边躲起来！', pinyin: 'Bié xiǎng qù hǎibiān duǒ qǐlai!', meaning: 'Đừng hòng ra biển trốn nhé!' } },
          { hanzi: '什么都没少，还多了一盒。', pinyin: 'Shénme dōu méi shǎo, hái duōle yì hé.', meaning: 'Có thiếu gì đâu, còn thừa một hộp.', reply: { hanzi: '那我数错了？你先擦擦嘴！', pinyin: 'Nà wǒ shǔcuò le? Nǐ xiān cāca zuǐ!', meaning: 'Thế mình đếm sai à? Bạn lau mép đi đã!' } }
        ]
      },
      {
        who: { emoji: '👨‍🍳', hanzi: '厂长', pinyin: 'chǎngzhǎng', meaning: 'chú giám đốc' },
        say: { hanzi: '与其我送你一盒，不如你自己做一块？', pinyin: 'Yǔqí wǒ sòng nǐ yì hé, bùrú nǐ zìjǐ zuò yí kuài?', meaning: 'Thay vì tặng cháu một hộp, hay là cháu tự làm một thanh?' },
        options: [
          { hanzi: '好啊，我要做竹子形状的！', pinyin: 'Hǎo a, wǒ yào zuò zhúzi xíngzhuàng de!', meaning: 'Hay quá, cháu muốn làm hình cây trúc!', reply: { hanzi: '真有创意！做好了，归你！', pinyin: 'Zhēn yǒu chuàngyì! Zuòhǎo le, guī nǐ!', meaning: 'Sáng tạo thật! Xong rồi đây, của cháu đấy!' } },
          { hanzi: '我不如您，您比我高多了。', pinyin: 'Wǒ bùrú nín, nín bǐ wǒ gāo duō le.', meaning: 'Cháu không bằng chú, chú cao hơn cháu nhiều.', reply: { hanzi: '我是戴着高帽子，不是比个子！', pinyin: 'Wǒ shì dàizhe gāo màozi, bú shì bǐ gèzi!', meaning: 'Tại chú đội mũ cao đấy, có thi chiều cao đâu!' } },
          { hanzi: '不行，十盒我可搬不动。', pinyin: 'Bùxíng, shí hé wǒ kě bān bu dòng.', meaning: 'Không được, mười hộp cháu khiêng không nổi.', reply: { hanzi: '想得美！我说的是一块！', pinyin: 'Xiǎng de měi! Wǒ shuō de shì yí kuài!', meaning: 'Mơ đẹp thế! Chú nói một thanh thôi mà!' } }
        ]
      }
    ],
    souvenir: { emoji: '🍫', hanzi: '巧克力竹子', pinyin: 'qiǎokèlì zhúzi', meaning: 'cây trúc sô-cô-la' }
  },
  {
    key: 'robotcity',
    level: 'HSK5',
    emoji: '🤖',
    hanzi: '机器人城市',
    pinyin: 'jīqìrén chéngshì',
    meaning: 'Thành phố robot',
    sky: 'night',
    decor: ['🏙️', '🚀', '💡', '📡', '🏙️'],
    intro: 'Thành phố này chỉ có robot, mà robot thì hiểu câu nào cũng đúng từng chữ!',
    scenes: [
      {
        who: { emoji: '🤖', hanzi: '保安机器人', pinyin: 'bǎo\'ān jīqìrén', meaning: 'robot bảo vệ' },
        say: { hanzi: '没见过你这个型号！你靠什么充电？', pinyin: 'Méi jiànguo nǐ zhège xínghào! Nǐ kào shénme chōngdiàn?', meaning: 'Chưa thấy đời máy này bao giờ! Bạn sạc bằng gì?' },
        options: [
          { hanzi: '我不用充电，吃竹子就行。', pinyin: 'Wǒ búyòng chōngdiàn, chī zhúzi jiù xíng.', meaning: 'Mình không cần sạc, ăn trúc là chạy.', reply: { hanzi: '竹子能源？真环保！请进！', pinyin: 'Zhúzi néngyuán? Zhēn huánbǎo! Qǐng jìn!', meaning: 'Năng lượng trúc? Thân thiện môi trường quá! Mời vào!' } },
          { hanzi: '我想要靠窗的座位。', pinyin: 'Wǒ xiǎng yào kào chuāng de zuòwèi.', meaning: 'Mình muốn chỗ ngồi cạnh cửa sổ.', reply: { hanzi: '这里是城门，不是飞机！', pinyin: 'Zhèlǐ shì chéngmén, bú shì fēijī!', meaning: 'Đây là cổng thành, có phải máy bay đâu!' } },
          { hanzi: '我上个月交过电费了。', pinyin: 'Wǒ shàng ge yuè jiāoguo diànfèi le.', meaning: 'Tháng trước mình đóng tiền điện rồi.', reply: { hanzi: '交了电费，你的插头在哪儿？', pinyin: 'Jiāole diànfèi, nǐ de chātóu zài nǎr?', meaning: 'Đóng tiền điện rồi, thế phích cắm của bạn đâu?' } }
        ]
      },
      {
        who: { emoji: '🚕', hanzi: '无人出租车', pinyin: 'wúrén chūzūchē', meaning: 'taxi không người lái' },
        say: { hanzi: '请系好安全带。您要去市中心吗？', pinyin: 'Qǐng jìhǎo ānquándài. Nín yào qù shìzhōngxīn ma?', meaning: 'Xin thắt dây an toàn. Quý khách tới trung tâm thành phố ạ?' },
        options: [
          { hanzi: '对，麻烦你开稳一点儿。', pinyin: 'Duì, máfan nǐ kāiwěn yìdiǎnr.', meaning: 'Đúng rồi, phiền bạn chạy êm một chút.', reply: { hanzi: '放心，我开车从来不看手机！', pinyin: 'Fàngxīn, wǒ kāichē cónglái bú kàn shǒujī!', meaning: 'Yên tâm, tôi chưa bao giờ vừa lái vừa xem điện thoại!' } },
          { hanzi: '我的心在左边。', pinyin: 'Wǒ de xīn zài zuǒbian.', meaning: 'Tim mình ở bên trái.', reply: { hanzi: '地图上找不到您的心！', pinyin: 'Dìtú shang zhǎo bu dào nín de xīn!', meaning: 'Không tìm thấy trái tim quý khách trên bản đồ!' } },
          { hanzi: '我是中文系的学生。', pinyin: 'Wǒ shì Zhōngwén xì de xuésheng.', meaning: 'Mình là sinh viên khoa tiếng Trung.', reply: { hanzi: '学中文的也得系安全带！', pinyin: 'Xué Zhōngwén de yě děi jì ānquándài!', meaning: 'Học tiếng Trung cũng phải thắt dây an toàn!' } }
        ]
      },
      {
        who: { emoji: '🍜', hanzi: '面馆机器人', pinyin: 'miànguǎn jīqìrén', meaning: 'robot bán mì' },
        say: { hanzi: '您说“少放点儿盐”，到底是几克？', pinyin: 'Nín shuō “shǎo fàng diǎnr yán”, dàodǐ shì jǐ kè?', meaning: 'Quý khách bảo "ít muối thôi", rốt cuộc là mấy gam?' },
        options: [
          { hanzi: '差不多两克就可以了。', pinyin: 'Chàbuduō liǎng kè jiù kěyǐ le.', meaning: 'Khoảng hai gam là được.', reply: { hanzi: '“差不多”？我的程序要崩溃了！', pinyin: '“Chàbuduō”? Wǒ de chéngxù yào bēngkuì le!', meaning: '"Khoảng"? Chương trình của tôi sắp sập rồi!' } },
          { hanzi: '我有八节课，累死了。', pinyin: 'Wǒ yǒu bā jié kè, lèisǐ le.', meaning: 'Mình có tám tiết học, mệt chết đi được.', reply: { hanzi: '八节课的盐？菜单上没有啊！', pinyin: 'Bā jié kè de yán? Càidān shang méiyǒu a!', meaning: 'Tám tiết học muối? Thực đơn không có!' } },
          { hanzi: '体重一百二十公斤。', pinyin: 'Tǐzhòng yìbǎi èrshí gōngjīn.', meaning: 'Cân nặng một trăm hai mươi cân.', reply: { hanzi: '那么多盐，比海水还咸！', pinyin: 'Nàme duō yán, bǐ hǎishuǐ hái xián!', meaning: 'Từng ấy muối thì mặn hơn cả nước biển!' } }
        ]
      },
      {
        who: { emoji: '🐶', hanzi: '机器小狗', pinyin: 'jīqì xiǎogǒu', meaning: 'cún robot' },
        say: { hanzi: '糟糕，我的电量只剩百分之一了！', pinyin: 'Zāogāo, wǒ de diànliàng zhǐ shèng bǎi fēnzhī yī le!', meaning: 'Nguy rồi, pin mình chỉ còn một phần trăm!' },
        options: [
          { hanzi: '别慌，我背你去充电站！', pinyin: 'Bié huāng, wǒ bēi nǐ qù chōngdiànzhàn!', meaning: 'Đừng cuống, mình cõng bạn tới trạm sạc!', reply: { hanzi: '太感动了，可惜我不会流泪！', pinyin: 'Tài gǎndòng le, kěxī wǒ bú huì liúlèi!', meaning: 'Cảm động quá, tiếc là mình không biết khóc!' } },
          { hanzi: '才考一分？要好好儿复习！', pinyin: 'Cái kǎo yì fēn? Yào hǎohāor fùxí!', meaning: 'Thi được có một điểm à? Phải ôn cho kỹ vào!', reply: { hanzi: '这是电量，不是考试成绩！', pinyin: 'Zhè shì diànliàng, bú shì kǎoshì chéngjì!', meaning: 'Đây là pin, có phải điểm thi đâu!' } },
          { hanzi: '那你多喝点儿热水。', pinyin: 'Nà nǐ duō hē diǎnr rè shuǐ.', meaning: 'Thế bạn uống nhiều nước nóng vào.', reply: { hanzi: '别！我一喝水就坏了！', pinyin: 'Bié! Wǒ yì hē shuǐ jiù huài le!', meaning: 'Đừng! Mình cứ uống nước là hỏng!' } }
        ]
      },
      {
        who: { emoji: '👩‍🔬', hanzi: '女博士', pinyin: 'nǚ bóshì', meaning: 'cô tiến sĩ' },
        say: { hanzi: '这个小机器人不会笑，你能教教它吗？', pinyin: 'Zhège xiǎo jīqìrén bú huì xiào, nǐ néng jiāojiao tā ma?', meaning: 'Bé robot này không biết cười, cháu dạy nó được không?' },
        options: [
          { hanzi: '能，我给它讲个笑话吧！', pinyin: 'Néng, wǒ gěi tā jiǎng ge xiàohua ba!', meaning: 'Được ạ, để cháu kể cho nó một chuyện cười!', reply: { hanzi: '它笑了！以后就让它陪着你吧！', pinyin: 'Tā xiào le! Yǐhòu jiù ràng tā péizhe nǐ ba!', meaning: 'Nó cười rồi! Từ nay để nó theo cháu nhé!' } },
          { hanzi: '能，教室就在三楼。', pinyin: 'Néng, jiàoshì jiù zài sān lóu.', meaning: 'Được ạ, phòng học ở ngay tầng ba.', reply: { hanzi: '不用找教室，在这儿教就行！', pinyin: 'Búyòng zhǎo jiàoshì, zài zhèr jiāo jiù xíng!', meaning: 'Khỏi cần tìm phòng học, dạy ở đây là được!' } },
          { hanzi: '它叫熊猫，我也叫熊猫。', pinyin: 'Tā jiào Xióngmāo, wǒ yě jiào Xióngmāo.', meaning: 'Nó tên Gấu Trúc, cháu cũng tên Gấu Trúc.', reply: { hanzi: '我说“教”，你怎么听成“叫”了？', pinyin: 'Wǒ shuō “jiāo”, nǐ zěnme tīngchéng “jiào” le?', meaning: 'Cô nói "dạy" mà, sao cháu lại nghe thành "tên là"?' } }
        ]
      }
    ],
    souvenir: { emoji: '🤖', hanzi: '小机器人', pinyin: 'xiǎo jīqìrén', meaning: 'robot tí hon' }
  },
  {
    key: 'dinosaur',
    level: 'HSK5',
    emoji: '🦖',
    hanzi: '恐龙世界',
    pinyin: 'kǒnglóng shìjiè',
    meaning: 'Thế giới khủng long',
    sky: 'day',
    decor: ['🌋', '🌴', '🦕', '🌿', '🌴'],
    intro: 'Cỗ máy thời gian đưa gấu về thời khủng long. Nhớ về trước khi máy hết pin nhé!',
    scenes: [
      {
        who: { emoji: '🦕', hanzi: '长脖子龙', pinyin: 'chángbózi lóng', meaning: 'khủng long cổ dài' },
        say: { hanzi: '你好小！你是从哪个年代来的？', pinyin: 'Nǐ hǎo xiǎo! Nǐ shì cóng nǎ ge niándài lái de?', meaning: 'Bạn bé tí xíu! Bạn đến từ thời đại nào thế?' },
        options: [
          { hanzi: '我是从很远的未来来的。', pinyin: 'Wǒ shì cóng hěn yuǎn de wèilái lái de.', meaning: 'Mình đến từ tương lai xa lắm.', reply: { hanzi: '未来？那时候我们还在吗？', pinyin: 'Wèilái? Nà shíhou wǒmen hái zài ma?', meaning: 'Tương lai? Lúc đó tụi mình còn không?' } },
          { hanzi: '我给你带来两个面包。', pinyin: 'Wǒ gěi nǐ dàilái liǎng gè miànbāo.', meaning: 'Mình mang cho bạn hai cái bánh mì.', reply: { hanzi: '两个？我一口能吃掉一棵树！', pinyin: 'Liǎng gè? Wǒ yì kǒu néng chīdiào yì kē shù!', meaning: 'Hai cái thôi á? Mình ngoạm một phát hết cả cái cây!' } },
          { hanzi: '我还年轻，没有白头发。', pinyin: 'Wǒ hái niánqīng, méiyǒu bái tóufa.', meaning: 'Mình còn trẻ, chưa có tóc bạc.', reply: { hanzi: '可你头上的毛都是白的啊！', pinyin: 'Kě nǐ tóu shang de máo dōu shì bái de a!', meaning: 'Nhưng lông trên đầu bạn trắng hết rồi kìa!' } }
        ]
      },
      {
        who: { emoji: '🦖', hanzi: '霸王龙', pinyin: 'bàwánglóng', meaning: 'khủng long bạo chúa' },
        say: { hanzi: '背好痒！可是我手太短，怎么办？', pinyin: 'Bèi hǎo yǎng! Kěshì wǒ shǒu tài duǎn, zěnme bàn?', meaning: 'Ngứa lưng quá! Mà tay mình ngắn tũn, làm sao giờ?' },
        options: [
          { hanzi: '你趴下，我来帮你抓！', pinyin: 'Nǐ pāxià, wǒ lái bāng nǐ zhuā!', meaning: 'Bạn nằm xuống đi, mình gãi cho!', reply: { hanzi: '真舒服！以前谁见了我都跑！', pinyin: 'Zhēn shūfu! Yǐqián shéi jiànle wǒ dōu pǎo!', meaning: 'Sướng quá! Trước giờ ai thấy mình cũng chạy!' } },
          { hanzi: '头发短，那就别剪了。', pinyin: 'Tóufa duǎn, nà jiù bié jiǎn le.', meaning: 'Tóc ngắn thì đừng cắt nữa.', reply: { hanzi: '剪什么？我一根头发都没有！', pinyin: 'Jiǎn shénme? Wǒ yì gēn tóufa dōu méiyǒu!', meaning: 'Cắt gì mà cắt? Mình có sợi tóc nào đâu!' } },
          { hanzi: '手太长了，把袖子卷起来。', pinyin: 'Shǒu tài cháng le, bǎ xiùzi juǎn qǐlai.', meaning: 'Tay dài quá thì xắn tay áo lên.', reply: { hanzi: '你这是笑话我吧？我哪儿有袖子！', pinyin: 'Nǐ zhè shì xiàohua wǒ ba? Wǒ nǎr yǒu xiùzi!', meaning: 'Bạn trêu mình đấy à? Mình làm gì có tay áo!' } }
        ]
      },
      {
        who: { emoji: '🥚', hanzi: '恐龙蛋宝宝', pinyin: 'kǒnglóng dàn bǎobao', meaning: 'bé trứng khủng long' },
        say: { hanzi: '我还在蛋里呢，外面安全吗？', pinyin: 'Wǒ hái zài dàn li ne, wàimiàn ānquán ma?', meaning: 'Mình còn ở trong trứng, bên ngoài có an toàn không?' },
        options: [
          { hanzi: '很安全，你慢慢出来吧！', pinyin: 'Hěn ānquán, nǐ mànmàn chūlai ba!', meaning: 'An toàn lắm, bạn cứ từ từ chui ra!', reply: { hanzi: '好！咔！我先看你一眼！', pinyin: 'Hǎo! Kā! Wǒ xiān kàn nǐ yì yǎn!', meaning: 'Được! Rắc! Mình ngó bạn một cái đã!' } },
          { hanzi: '外面的鸡蛋八块一斤。', pinyin: 'Wàimiàn de jīdàn bā kuài yì jīn.', meaning: 'Trứng gà ngoài kia tám tệ một cân.', reply: { hanzi: '别卖我！我是恐龙，不是鸡！', pinyin: 'Bié mài wǒ! Wǒ shì kǒnglóng, bú shì jī!', meaning: 'Đừng bán mình! Mình là khủng long, không phải gà!' } },
          { hanzi: '里面很安全，你进来吧。', pinyin: 'Lǐmiàn hěn ānquán, nǐ jìnlai ba.', meaning: 'Bên trong an toàn lắm, bạn vào đi.', reply: { hanzi: '我本来就在里面啊！', pinyin: 'Wǒ běnlái jiù zài lǐmiàn a!', meaning: 'Mình vốn đang ở bên trong mà!' } }
        ]
      },
      {
        who: { emoji: '🦅', hanzi: '翼龙', pinyin: 'yìlóng', meaning: 'dực long' },
        say: { hanzi: '大家总把我当成恐龙，其实呢？', pinyin: 'Dàjiā zǒng bǎ wǒ dàngchéng kǒnglóng, qíshí ne?', meaning: 'Ai cũng tưởng mình là khủng long, thật ra thì sao?' },
        options: [
          { hanzi: '其实翼龙不是恐龙。', pinyin: 'Qíshí yìlóng bú shì kǒnglóng.', meaning: 'Thật ra dực long không phải khủng long.', reply: { hanzi: '终于有人懂我了！带你飞一圈！', pinyin: 'Zhōngyú yǒu rén dǒng wǒ le! Dài nǐ fēi yì quān!', meaning: 'Cuối cùng cũng có người hiểu mình! Chở bạn bay một vòng!' } },
          { hanzi: '总共三十五块钱。', pinyin: 'Zǒnggòng sānshíwǔ kuài qián.', meaning: 'Tổng cộng ba mươi lăm tệ.', reply: { hanzi: '怎么还要收钱？我没买东西！', pinyin: 'Zěnme hái yào shōu qián? Wǒ méi mǎi dōngxi!', meaning: 'Sao lại thu tiền? Mình có mua gì đâu!' } },
          { hanzi: '其实我不会当翻译。', pinyin: 'Qíshí wǒ bú huì dāng fānyì.', meaning: 'Thật ra mình không biết làm phiên dịch.', reply: { hanzi: '没事，咱们说的是同一种话！', pinyin: 'Méi shì, zánmen shuō de shì tóng yì zhǒng huà!', meaning: 'Không sao, tụi mình nói cùng một thứ tiếng mà!' } }
        ]
      },
      {
        who: { emoji: '🦏', hanzi: '三角龙奶奶', pinyin: 'sānjiǎolóng nǎinai', meaning: 'bà khủng long ba sừng' },
        say: { hanzi: '孩子，时间机器快没电了，还不走？', pinyin: 'Háizi, shíjiān jīqì kuài méi diàn le, hái bù zǒu?', meaning: 'Cháu ơi, máy thời gian sắp hết pin rồi, còn chưa đi à?' },
        options: [
          { hanzi: '这就走，我会想念您的！', pinyin: 'Zhè jiù zǒu, wǒ huì xiǎngniàn nín de!', meaning: 'Cháu đi ngay đây, cháu sẽ nhớ bà lắm!', reply: { hanzi: '带上这颗牙做纪念，我刚换的！', pinyin: 'Dàishàng zhè kē yá zuò jìniàn, wǒ gāng huàn de!', meaning: 'Cầm cái răng này làm kỷ niệm, bà vừa thay đấy!' } },
          { hanzi: '不急，电影还没开始呢。', pinyin: 'Bù jí, diànyǐng hái méi kāishǐ ne.', meaning: 'Không vội, phim đã chiếu đâu ạ.', reply: { hanzi: '电影？那得再等几千万年！', pinyin: 'Diànyǐng? Nà děi zài děng jǐ qiānwàn nián!', meaning: 'Phim á? Phải đợi thêm mấy chục triệu năm nữa cơ!' } },
          { hanzi: '我已经走了半天了。', pinyin: 'Wǒ yǐjīng zǒule bàntiān le.', meaning: 'Cháu đi được nửa ngày rồi ạ.', reply: { hanzi: '那现在站在我面前的是谁？', pinyin: 'Nà xiànzài zhàn zài wǒ miànqián de shì shéi?', meaning: 'Thế ai đang đứng trước mặt bà đây?' } }
        ]
      }
    ],
    souvenir: { emoji: '🦷', hanzi: '恐龙牙', pinyin: 'kǒnglóng yá', meaning: 'răng khủng long' }
  },
  {
    key: 'dragonpalace',
    level: 'HSK5',
    emoji: '🐉',
    hanzi: '海底龙宫',
    pinyin: 'hǎidǐ lónggōng',
    meaning: 'Long cung dưới biển',
    sky: 'indoor',
    decor: ['🐠', '🐟', '🐚', '🐡', '💧'],
    intro: 'Gấu ngậm viên ngọc tránh nước, lặn xuống dự tiệc sinh nhật Long Vương.',
    scenes: [
      {
        who: { emoji: '🦐', hanzi: '虾兵', pinyin: 'xiābīng', meaning: 'lính tôm' },
        say: { hanzi: '站住！你也是来借兵器的吗？', pinyin: 'Zhànzhù! Nǐ yě shì lái jiè bīngqì de ma?', meaning: 'Đứng lại! Bạn cũng đến mượn binh khí à?' },
        options: [
          { hanzi: '不是，我只是来做客的。', pinyin: 'Bú shì, wǒ zhǐshì lái zuòkè de.', meaning: 'Không, mình chỉ đến làm khách thôi.', reply: { hanzi: '那就好！上次那只猴子太可怕了！', pinyin: 'Nà jiù hǎo! Shàng cì nà zhī hóuzi tài kěpà le!', meaning: 'Thế thì tốt! Con khỉ lần trước đáng sợ lắm!' } },
          { hanzi: '对，借我一杯冰可乐。', pinyin: 'Duì, jiè wǒ yì bēi bīng kělè.', meaning: 'Đúng, cho mình mượn một cốc coca đá.', reply: { hanzi: '喝完了你怎么还啊？', pinyin: 'Hēwánle nǐ zěnme huán a?', meaning: 'Uống hết rồi bạn trả kiểu gì?' } },
          { hanzi: '我不住车站，我住山里。', pinyin: 'Wǒ bú zhù chēzhàn, wǒ zhù shān li.', meaning: 'Mình không ở nhà ga, mình ở trong núi.', reply: { hanzi: '我叫你站住，没问你住哪儿！', pinyin: 'Wǒ jiào nǐ zhànzhù, méi wèn nǐ zhù nǎr!', meaning: 'Mình bảo đứng lại, có hỏi bạn ở đâu đâu!' } }
        ]
      },
      {
        who: { emoji: '🦀', hanzi: '蟹将', pinyin: 'xièjiàng', meaning: 'tướng cua' },
        say: { hanzi: '你又不是鱼，在水里怎么呼吸？', pinyin: 'Nǐ yòu bú shì yú, zài shuǐ li zěnme hūxī?', meaning: 'Bạn có phải cá đâu, thở dưới nước kiểu gì?' },
        options: [
          { hanzi: '多亏这颗避水珠帮忙。', pinyin: 'Duōkuī zhè kē bìshuǐzhū bāngmáng.', meaning: 'Nhờ có viên ngọc tránh nước này đấy.', reply: { hanzi: '难怪你的毛一点儿都没湿！', pinyin: 'Nánguài nǐ de máo yìdiǎnr dōu méi shī!', meaning: 'Thảo nào lông bạn chẳng ướt tí nào!' } },
          { hanzi: '水里没有水，挺干的。', pinyin: 'Shuǐ li méiyǒu shuǐ, tǐng gān de.', meaning: 'Trong nước không có nước, khô lắm.', reply: { hanzi: '那我天天在什么里面游啊？', pinyin: 'Nà wǒ tiāntiān zài shénme lǐmiàn yóu a?', meaning: 'Thế ngày nào mình cũng bơi trong cái gì?' } },
          { hanzi: '鱼要红烧，不要太咸。', pinyin: 'Yú yào hóngshāo, bú yào tài xián.', meaning: 'Cá thì kho tàu nhé, đừng mặn quá.', reply: { hanzi: '嘘！我们这儿的客人都是鱼！', pinyin: 'Xū! Wǒmen zhèr de kèrén dōu shì yú!', meaning: 'Suỵt! Khách khứa ở đây toàn là cá đấy!' } }
        ]
      },
      {
        who: { emoji: '🐠', hanzi: '小鱼', pinyin: 'xiǎo yú', meaning: 'cá nhỏ' },
        say: { hanzi: '今天龙王过生日，你准备了什么？', pinyin: 'Jīntiān Lóngwáng guò shēngrì, nǐ zhǔnbèile shénme?', meaning: 'Hôm nay sinh nhật Long Vương, bạn chuẩn bị quà gì?' },
        options: [
          { hanzi: '我准备了一筐新鲜竹笋。', pinyin: 'Wǒ zhǔnbèile yì kuāng xīnxiān zhúsǔn.', meaning: 'Mình chuẩn bị một sọt măng tươi.', reply: { hanzi: '海里可没有，龙王肯定喜欢！', pinyin: 'Hǎi li kě méiyǒu, Lóngwáng kěndìng xǐhuan!', meaning: 'Dưới biển làm gì có, Long Vương thích mê cho xem!' } },
          { hanzi: '谢谢，我生日在夏天。', pinyin: 'Xièxie, wǒ shēngrì zài xiàtiān.', meaning: 'Cảm ơn, sinh nhật mình vào mùa hè.', reply: { hanzi: '今天过生日的是龙王，不是你！', pinyin: 'Jīntiān guò shēngrì de shì Lóngwáng, bú shì nǐ!', meaning: 'Hôm nay là sinh nhật Long Vương, có phải của bạn đâu!' } },
          { hanzi: '我准备过马路了。', pinyin: 'Wǒ zhǔnbèi guò mǎlù le.', meaning: 'Mình chuẩn bị qua đường rồi.', reply: { hanzi: '海底哪儿来的马路？小心鲸鱼！', pinyin: 'Hǎidǐ nǎr lái de mǎlù? Xiǎoxīn jīngyú!', meaning: 'Đáy biển lấy đâu ra đường? Coi chừng cá voi!' } }
        ]
      },
      {
        who: { emoji: '🐢', hanzi: '龟丞相', pinyin: 'guī chéngxiàng', meaning: 'thừa tướng rùa' },
        say: { hanzi: '这儿原来放着金箍棒，后来呢？', pinyin: 'Zhèr yuánlái fàngzhe jīngūbàng, hòulái ne?', meaning: 'Chỗ này vốn đặt gậy Như Ý, về sau thế nào cháu biết không?' },
        options: [
          { hanzi: '后来被孙悟空拿走了。', pinyin: 'Hòulái bèi Sūn Wùkōng názǒu le.', meaning: 'Về sau bị Tôn Ngộ Không lấy đi mất ạ.', reply: { hanzi: '唉，那天整个龙宫都在摇！', pinyin: 'Ài, nà tiān zhěnggè lónggōng dōu zài yáo!', meaning: 'Ôi, hôm đó cả long cung rung bần bật!' } },
          { hanzi: '后面没有人，您先请。', pinyin: 'Hòumiàn méiyǒu rén, nín xiān qǐng.', meaning: 'Phía sau không có ai, ông đi trước đi ạ.', reply: { hanzi: '我不排队，我在讲故事呢！', pinyin: 'Wǒ bù páiduì, wǒ zài jiǎng gùshi ne!', meaning: 'Ông có xếp hàng đâu, ông đang kể chuyện mà!' } },
          { hanzi: '原来您就是金箍棒啊！', pinyin: 'Yuánlái nín jiù shì jīngūbàng a!', meaning: 'Hoá ra ông chính là gậy Như Ý!', reply: { hanzi: '我是乌龟！我哪儿像根棒子？', pinyin: 'Wǒ shì wūguī! Wǒ nǎr xiàng gēn bàngzi?', meaning: 'Ông là rùa! Ông giống cây gậy ở chỗ nào?' } }
        ]
      },
      {
        who: { emoji: '🐲', hanzi: '龙王', pinyin: 'Lóngwáng', meaning: 'Long Vương' },
        say: { hanzi: '别人见了我都怕，你怎么不怕？', pinyin: 'Biérén jiànle wǒ dōu pà, nǐ zěnme bú pà?', meaning: 'Ai thấy ta cũng sợ, sao cháu lại không sợ?' },
        options: [
          { hanzi: '因为您笑起来特别亲切。', pinyin: 'Yīnwèi nín xiào qǐlai tèbié qīnqiè.', meaning: 'Vì ông cười lên trông hiền lắm ạ.', reply: { hanzi: '哈哈，说得好！这颗珍珠归你了！', pinyin: 'Hāhā, shuō de hǎo! Zhè kē zhēnzhū guī nǐ le!', meaning: 'Haha, nói hay lắm! Viên ngọc trai này là của cháu!' } },
          { hanzi: '因为爬山实在太累了。', pinyin: 'Yīnwèi páshān shízài tài lèi le.', meaning: 'Vì leo núi mệt quá ạ.', reply: { hanzi: '我问你怕不怕，没叫你爬！', pinyin: 'Wǒ wèn nǐ pà bu pà, méi jiào nǐ pá!', meaning: 'Ta hỏi cháu có sợ không, có bảo cháu leo đâu!' } },
          { hanzi: '因为我怕得腿都软了。', pinyin: 'Yīnwèi wǒ pà de tuǐ dōu ruǎn le.', meaning: 'Vì cháu sợ nhũn cả chân rồi ạ.', reply: { hanzi: '那不还是怕吗？快坐下歇歇！', pinyin: 'Nà bú háishi pà ma? Kuài zuòxià xiēxie!', meaning: 'Thế vẫn là sợ còn gì? Mau ngồi xuống nghỉ đi!' } }
        ]
      }
    ],
    souvenir: { emoji: '🦪', hanzi: '珍珠', pinyin: 'zhēnzhū', meaning: 'viên ngọc trai' }
  },
  {
    key: 'wuxiainn',
    level: 'HSK5',
    emoji: '⚔️',
    hanzi: '武侠客栈',
    pinyin: 'wǔxiá kèzhàn',
    meaning: 'Quán trọ võ hiệp',
    sky: 'sunset',
    decor: ['🎋', '🏮', '🍵', '🐎', '🎋'],
    intro: 'Gấu ghé quán trọ giang hồ, ai ngờ bị nhầm là đại hiệp Đen Trắng lừng danh!',
    scenes: [
      {
        who: { emoji: '🐭', hanzi: '店小二', pinyin: 'diàn xiǎo\'èr', meaning: 'tiểu nhị chuột' },
        say: { hanzi: '客官，您是打尖还是住店？', pinyin: 'Kèguān, nín shì dǎjiān háishi zhùdiàn?', meaning: 'Khách quan dùng bữa hay nghỉ trọ ạ?' },
        options: [
          { hanzi: '我住店，要一间安静的房。', pinyin: 'Wǒ zhùdiàn, yào yì jiān ānjìng de fáng.', meaning: 'Tôi nghỉ trọ, cho một phòng yên tĩnh.', reply: { hanzi: '好嘞！上房一间，楼上请！', pinyin: 'Hǎo lei! Shàngfáng yì jiān, lóushàng qǐng!', meaning: 'Có ngay! Một phòng thượng hạng, mời lên lầu!' } },
          { hanzi: '我不打架，我怕疼。', pinyin: 'Wǒ bù dǎjià, wǒ pà téng.', meaning: 'Tôi không đánh nhau đâu, tôi sợ đau.', reply: { hanzi: '您别怕，打尖就是吃顿饭！', pinyin: 'Nín bié pà, dǎjiān jiù shì chī dùn fàn!', meaning: 'Ngài đừng sợ, "đả tiêm" là ăn bữa cơm thôi!' } },
          { hanzi: '你是小二，那我是老大！', pinyin: 'Nǐ shì xiǎo\'èr, nà wǒ shì lǎodà!', meaning: 'Cậu là tiểu nhị, vậy tôi là đại ca!', reply: { hanzi: '老大，那您到底住不住啊？', pinyin: 'Lǎodà, nà nín dàodǐ zhù bu zhù a?', meaning: 'Dạ đại ca, thế rốt cuộc ngài có trọ không?' } }
        ]
      },
      {
        who: { emoji: '🦊', hanzi: '蒙面女侠', pinyin: 'méngmiàn nǚxiá', meaning: 'nữ hiệp bịt mặt' },
        say: { hanzi: '一身黑白，难道你是黑白大侠？', pinyin: 'Yì shēn hēibái, nándào nǐ shì Hēibái Dàxiá?', meaning: 'Cả người đen trắng, lẽ nào bạn là đại hiệp Đen Trắng?' },
        options: [
          { hanzi: '您认错人了，我只是熊猫。', pinyin: 'Nín rèncuò rén le, wǒ zhǐshì xióngmāo.', meaning: 'Bạn nhận nhầm rồi, mình chỉ là gấu trúc thôi.', reply: { hanzi: '真谦虚！高手都这么说！', pinyin: 'Zhēn qiānxū! Gāoshǒu dōu zhème shuō!', meaning: 'Khiêm tốn thật! Cao thủ ai cũng nói thế!' } },
          { hanzi: '这件洗了会掉颜色吗？', pinyin: 'Zhè jiàn xǐle huì diào yánsè ma?', meaning: 'Cái này giặt có phai màu không?', reply: { hanzi: '我是来找大侠的，不卖衣服！', pinyin: 'Wǒ shì lái zhǎo dàxiá de, bú mài yīfu!', meaning: 'Ta đi tìm đại hiệp, có bán quần áo đâu!' } },
          { hanzi: '大虾要蒸着吃才鲜。', pinyin: 'Dàxiā yào zhēngzhe chī cái xiān.', meaning: 'Tôm to phải hấp ăn mới ngọt.', reply: { hanzi: '大侠可不能吃！那是英雄！', pinyin: 'Dàxiá kě bù néng chī! Nà shì yīngxióng!', meaning: 'Đại hiệp đâu có ăn được! Đó là anh hùng đấy!' } }
        ]
      },
      {
        who: { emoji: '🐯', hanzi: '剑客老虎', pinyin: 'jiànkè lǎohǔ', meaning: 'kiếm khách hổ' },
        say: { hanzi: '大侠，跟我比武！你选刀还是剑？', pinyin: 'Dàxiá, gēn wǒ bǐwǔ! Nǐ xuǎn dāo háishi jiàn?', meaning: 'Đại hiệp, tỉ võ với ta! Bạn chọn đao hay kiếm?' },
        options: [
          { hanzi: '与其比武，不如比吃包子！', pinyin: 'Yǔqí bǐwǔ, bùrú bǐ chī bāozi!', meaning: 'Tỉ võ làm gì, thi ăn bánh bao đi!', reply: { hanzi: '好主意！老板，来一百个！', pinyin: 'Hǎo zhǔyi! Lǎobǎn, lái yìbǎi gè!', meaning: 'Ý hay! Chủ quán, cho một trăm cái!' } },
          { hanzi: '比五大的，那就是六。', pinyin: 'Bǐ wǔ dà de, nà jiù shì liù.', meaning: 'Lớn hơn năm thì là sáu.', reply: { hanzi: '我找你比武，你跟我算数学？', pinyin: 'Wǒ zhǎo nǐ bǐwǔ, nǐ gēn wǒ suàn shùxué?', meaning: 'Ta rủ tỉ võ mà bạn lại làm toán với ta?' } },
          { hanzi: '见过，他昨天刚走。', pinyin: 'Jiànguo, tā zuótiān gāng zǒu.', meaning: 'Gặp rồi, hôm qua anh ấy vừa đi.', reply: { hanzi: '谁走了？我问你用刀还是用剑！', pinyin: 'Shéi zǒu le? Wǒ wèn nǐ yòng dāo háishi yòng jiàn!', meaning: 'Ai đi cơ? Ta hỏi bạn dùng đao hay kiếm!' } }
        ]
      },
      {
        who: { emoji: '🐔', hanzi: '老板娘', pinyin: 'lǎobǎnniáng', meaning: 'bà chủ quán gà mái' },
        say: { hanzi: '大侠，包子全被偷了！会是谁干的？', pinyin: 'Dàxiá, bāozi quán bèi tōu le! Huì shì shéi gàn de?', meaning: 'Đại hiệp ơi, bánh bao mất sạch rồi! Ai làm thế nhỉ?' },
        options: [
          { hanzi: '地上有猴毛，多半是猴子。', pinyin: 'Dìshang yǒu hóumáo, duōbàn shì hóuzi.', meaning: 'Dưới đất có lông khỉ, chắc là khỉ rồi.', reply: { hanzi: '真在桌子底下！大侠太神了！', pinyin: 'Zhēn zài zhuōzi dǐxia! Dàxiá tài shén le!', meaning: 'Nó ở dưới gầm bàn thật! Đại hiệp tài quá!' } },
          { hanzi: '地是我昨天拖干的。', pinyin: 'Dì shì wǒ zuótiān tuōgān de.', meaning: 'Sàn là hôm qua tôi lau khô đấy.', reply: { hanzi: '谢谢，可是我要抓小偷啊！', pinyin: 'Xièxie, kěshì wǒ yào zhuā xiǎotōu a!', meaning: 'Cảm ơn nhé, nhưng tôi cần bắt trộm cơ!' } },
          { hanzi: '包子是白菜馅儿的。', pinyin: 'Bāozi shì báicài xiànr de.', meaning: 'Bánh bao nhân cải thảo.', reply: { hanzi: '我自己包的，我当然知道！', pinyin: 'Wǒ zìjǐ bāo de, wǒ dāngrán zhīdào!', meaning: 'Tôi tự gói mà, tất nhiên là tôi biết!' } }
        ]
      },
      {
        who: { emoji: '👴', hanzi: '白胡子老侠', pinyin: 'bái húzi lǎoxiá', meaning: 'lão hiệp râu bạc' },
        say: { hanzi: '你武功不高，大家却都服你，为何？', pinyin: 'Nǐ wǔgōng bù gāo, dàjiā què dōu fú nǐ, wèihé?', meaning: 'Võ công cháu không cao mà ai cũng phục, vì sao thế?' },
        options: [
          { hanzi: '也许是因为我爱交朋友。', pinyin: 'Yěxǔ shì yīnwèi wǒ ài jiāo péngyou.', meaning: 'Có lẽ vì cháu thích kết bạn ạ.', reply: { hanzi: '这才是大侠！这把木剑送给你！', pinyin: 'Zhè cái shì dàxiá! Zhè bǎ mùjiàn sòng gěi nǐ!', meaning: 'Thế mới là đại hiệp! Ông tặng cháu thanh kiếm gỗ này!' } },
          { hanzi: '因为这件衣服太小了。', pinyin: 'Yīnwèi zhè jiàn yīfu tài xiǎo le.', meaning: 'Vì cái áo này chật quá ạ.', reply: { hanzi: '那是你包子吃多了！', pinyin: 'Nà shì nǐ bāozi chī duō le!', meaning: 'Đó là do cháu ăn nhiều bánh bao quá đấy!' } },
          { hanzi: '我天天喝奶，还会长高的。', pinyin: 'Wǒ tiāntiān hē nǎi, hái huì zhǎnggāo de.', meaning: 'Ngày nào cháu cũng uống sữa, sẽ còn cao nữa ạ.', reply: { hanzi: '喝奶长个子，可长不了武功！', pinyin: 'Hē nǎi zhǎng gèzi, kě zhǎng bu liǎo wǔgōng!', meaning: 'Uống sữa thì cao người chứ có cao võ công đâu!' } }
        ]
      }
    ],
    souvenir: { emoji: '🗡️', hanzi: '木剑', pinyin: 'mùjiàn', meaning: 'kiếm gỗ' }
  },
  {
    key: 'moon',
    level: 'HSK5',
    emoji: '🌕',
    hanzi: '月球',
    pinyin: 'yuèqiú',
    meaning: 'Mặt Trăng',
    sky: 'night',
    decor: ['⭐', '🌍', '🚀', '🌠', '⭐'],
    intro: 'Tên lửa đưa gấu lên Mặt Trăng thăm chị Hằng. Nhảy nhẹ thôi kẻo bay mất!',
    scenes: [
      {
        who: { emoji: '👩‍🚀', hanzi: '宇航员', pinyin: 'yǔhángyuán', meaning: 'phi hành gia' },
        say: { hanzi: '刚到月球，你感觉身体怎么样？', pinyin: 'Gāng dào yuèqiú, nǐ gǎnjué shēntǐ zěnmeyàng?', meaning: 'Vừa tới Mặt Trăng, bạn thấy người thế nào?' },
        options: [
          { hanzi: '轻多了，我能跳得很高！', pinyin: 'Qīng duō le, wǒ néng tiào de hěn gāo!', meaning: 'Nhẹ hẳn đi, mình nhảy được cao tít luôn!', reply: { hanzi: '慢点儿！别跳回地球去了！', pinyin: 'Màn diǎnr! Bié tiàohuí dìqiú qù le!', meaning: 'Từ từ thôi! Kẻo nhảy về tận Trái Đất!' } },
          { hanzi: '祝你身体健康，万事如意！', pinyin: 'Zhù nǐ shēntǐ jiànkāng, wànshì rúyì!', meaning: 'Chúc bạn sức khoẻ dồi dào, vạn sự như ý!', reply: { hanzi: '谢谢！可今天又不是过年！', pinyin: 'Xièxie! Kě jīntiān yòu bú shì guònián!', meaning: 'Cảm ơn! Nhưng hôm nay có phải Tết đâu!' } },
          { hanzi: '重得要命，我都飘起来了。', pinyin: 'Zhòng de yàomìng, wǒ dōu piāo qǐlai le.', meaning: 'Nặng kinh khủng, mình bay lơ lửng luôn rồi.', reply: { hanzi: '那么重，怎么还飘得起来？', pinyin: 'Nàme zhòng, zěnme hái piāo de qǐlái?', meaning: 'Nặng thế thì sao lơ lửng được?' } }
        ]
      },
      {
        who: { emoji: '🤖', hanzi: '月球车', pinyin: 'yuèqiúchē', meaning: 'xe tự hành Mặt Trăng' },
        say: { hanzi: '你瞧，从这儿看，地球像什么？', pinyin: 'Nǐ qiáo, cóng zhèr kàn, dìqiú xiàng shénme?', meaning: 'Nhìn kìa, từ đây trông Trái Đất giống cái gì?' },
        options: [
          { hanzi: '像一颗蓝色的玻璃球。', pinyin: 'Xiàng yì kē lánsè de bōliqiú.', meaning: 'Giống một viên bi thuỷ tinh màu xanh.', reply: { hanzi: '真会形容！我得拍张照片！', pinyin: 'Zhēn huì xíngróng! Wǒ děi pāi zhāng zhàopiàn!', meaning: 'Tả khéo ghê! Mình phải chụp một tấm mới được!' } },
          { hanzi: '像我爸爸，特别是鼻子。', pinyin: 'Xiàng wǒ bàba, tèbié shì bízi.', meaning: 'Giống bố mình, nhất là cái mũi.', reply: { hanzi: '我放大一百倍也没找到鼻子！', pinyin: 'Wǒ fàngdà yìbǎi bèi yě méi zhǎodào bízi!', meaning: 'Mình phóng to trăm lần cũng chẳng thấy mũi đâu!' } },
          { hanzi: '我更喜欢打羽毛球。', pinyin: 'Wǒ gèng xǐhuan dǎ yǔmáoqiú.', meaning: 'Mình thích đánh cầu lông hơn.', reply: { hanzi: '在这儿打，球就飞没影了！', pinyin: 'Zài zhèr dǎ, qiú jiù fēi méi yǐng le!', meaning: 'Đánh ở đây thì cầu bay mất hút luôn!' } }
        ]
      },
      {
        who: { emoji: '🧔', hanzi: '吴刚', pinyin: 'Wú Gāng', meaning: 'chú Ngô Cương' },
        say: { hanzi: '这棵桂树一砍就长好，我怎么办？', pinyin: 'Zhè kē guìshù yì kǎn jiù zhǎnghǎo, wǒ zěnme bàn?', meaning: 'Cây quế này cứ chặt xong là liền lại, chú làm sao đây?' },
        options: [
          { hanzi: '与其生气，不如歇一会儿。', pinyin: 'Yǔqí shēngqì, bùrú xiē yíhuìr.', meaning: 'Thay vì bực mình, chú nghỉ một lát đi ạ.', reply: { hanzi: '有道理！我几千年没休息过了！', pinyin: 'Yǒu dàolǐ! Wǒ jǐ qiān nián méi xiūxiguo le!', meaning: 'Có lý! Mấy nghìn năm nay chú chưa nghỉ lần nào!' } },
          { hanzi: '头发长了就该剪。', pinyin: 'Tóufa cháng le jiù gāi jiǎn.', meaning: 'Tóc dài thì phải cắt thôi ạ.', reply: { hanzi: '我手里是斧头，可不敢剪头发！', pinyin: 'Wǒ shǒu li shì fǔtou, kě bù gǎn jiǎn tóufa!', meaning: 'Chú cầm rìu đây này, ai dám cắt tóc!' } },
          { hanzi: '恭喜，您的病终于好了！', pinyin: 'Gōngxǐ, nín de bìng zhōngyú hǎo le!', meaning: 'Chúc mừng, cuối cùng chú cũng khỏi bệnh!', reply: { hanzi: '我没生病，是树好了！', pinyin: 'Wǒ méi shēngbìng, shì shù hǎo le!', meaning: 'Chú có ốm đâu, cái cây nó lành đấy chứ!' } }
        ]
      },
      {
        who: { emoji: '🐇', hanzi: '玉兔', pinyin: 'Yùtù', meaning: 'Thỏ Ngọc' },
        say: { hanzi: '我天天捣药，你猜是什么药？', pinyin: 'Wǒ tiāntiān dǎo yào, nǐ cāi shì shénme yào?', meaning: 'Ngày nào mình cũng giã thuốc, đố bạn là thuốc gì?' },
        options: [
          { hanzi: '是不是长生不老药？', pinyin: 'Shì bu shì chángshēng bùlǎo yào?', meaning: 'Có phải thuốc trường sinh bất lão không?', reply: { hanzi: '对！可惜味道苦得不得了！', pinyin: 'Duì! Kěxī wèidào kǔ de bùdéliǎo!', meaning: 'Đúng! Tiếc là đắng ơi là đắng!' } },
          { hanzi: '天天捣乱，你太调皮了！', pinyin: 'Tiāntiān dǎoluàn, nǐ tài tiáopí le!', meaning: 'Ngày nào cũng quậy phá, bạn nghịch quá!', reply: { hanzi: '冤枉啊！我在认真工作！', pinyin: 'Yuānwang a! Wǒ zài rènzhēn gōngzuò!', meaning: 'Oan quá! Mình đang làm việc nghiêm túc mà!' } },
          { hanzi: '我要一杯热牛奶。', pinyin: 'Wǒ yào yì bēi rè niúnǎi.', meaning: 'Cho mình một cốc sữa nóng.', reply: { hanzi: '月球上没有牛，只有兔子！', pinyin: 'Yuèqiú shang méiyǒu niú, zhǐyǒu tùzi!', meaning: 'Trên Mặt Trăng không có bò, chỉ có thỏ thôi!' } }
        ]
      },
      {
        who: { emoji: '👸', hanzi: '嫦娥', pinyin: 'Cháng\'é', meaning: 'cô Hằng Nga' },
        say: { hanzi: '月宫太冷清了，你还会来看我吗？', pinyin: 'Yuègōng tài lěngqīng le, nǐ hái huì lái kàn wǒ ma?', meaning: 'Cung trăng vắng vẻ quá, cháu có lên thăm cô nữa không?' },
        options: [
          { hanzi: '一定会，还要带朋友来！', pinyin: 'Yídìng huì, hái yào dài péngyou lái!', meaning: 'Nhất định ạ, cháu còn dẫn bạn bè lên nữa!', reply: { hanzi: '说好了！这块月球石头送给你！', pinyin: 'Shuōhǎo le! Zhè kuài yuèqiú shítou sòng gěi nǐ!', meaning: 'Hứa rồi nhé! Cô tặng cháu viên đá Mặt Trăng này!' } },
          { hanzi: '冷的话，请关上空调。', pinyin: 'Lěng de huà, qǐng guānshàng kōngtiáo.', meaning: 'Lạnh thì cô tắt điều hoà đi ạ.', reply: { hanzi: '月宫只有兔子，没有空调！', pinyin: 'Yuègōng zhǐyǒu tùzi, méiyǒu kōngtiáo!', meaning: 'Cung trăng chỉ có thỏ, làm gì có điều hoà!' } },
          { hanzi: '看过了，票有点儿贵。', pinyin: 'Kànguo le, piào yǒudiǎnr guì.', meaning: 'Xem rồi ạ, vé hơi đắt.', reply: { hanzi: '看我又不用买票！', pinyin: 'Kàn wǒ yòu búyòng mǎi piào!', meaning: 'Thăm cô có phải mua vé đâu!' } }
        ]
      }
    ],
    souvenir: { emoji: '🌙', hanzi: '月球石头', pinyin: 'yuèqiú shítou', meaning: 'đá Mặt Trăng' }
  }
]

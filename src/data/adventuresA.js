// Phieu luu phan A: cho, ga tau, bo bien, quan tra, Truong Thanh.
// Quy tac soan (dap an dung dung dau, cau sai phai sai ro) xem o adventures.js.
export const ADVENTURES_A = [
  {
    key: 'market',
    level: 'HSK1',
    emoji: '🧺',
    hanzi: '菜市场',
    pinyin: 'càishìchǎng',
    meaning: 'Chợ',
    sky: 'day',
    decor: ['🍎', '🥬', '🍉', '🥕', '🍌'],
    intro: 'Tủ lạnh trống trơn rồi, gấu xách túi ra chợ mua đồ ngon.',
    scenes: [
      {
        who: { emoji: '👩', hanzi: '阿姨', pinyin: 'āyí', meaning: 'cô bán hàng' },
        say: { hanzi: '欢迎欢迎！你想买什么？', pinyin: 'Huānyíng huānyíng! Nǐ xiǎng mǎi shénme?', meaning: 'Mời vào, mời vào! Cháu muốn mua gì?' },
        options: [
          { hanzi: '我想买水果。', pinyin: 'Wǒ xiǎng mǎi shuǐguǒ.', meaning: 'Cháu muốn mua hoa quả ạ.', reply: { hanzi: '水果都在这边，来看看！', pinyin: 'Shuǐguǒ dōu zài zhèbiān, lái kànkan!', meaning: 'Hoa quả ở hết bên này, lại xem nào!' } },
          { hanzi: '我想买老师。', pinyin: 'Wǒ xiǎng mǎi lǎoshī.', meaning: 'Cháu muốn mua thầy giáo.', reply: { hanzi: '老师不卖！苹果可以卖。', pinyin: 'Lǎoshī bú mài! Píngguǒ kěyǐ mài.', meaning: 'Thầy giáo không bán đâu! Táo thì bán.' } },
          { hanzi: '我昨天很忙。', pinyin: 'Wǒ zuótiān hěn máng.', meaning: 'Hôm qua cháu bận lắm.', reply: { hanzi: '那今天呢？今天买什么？', pinyin: 'Nà jīntiān ne? Jīntiān mǎi shénme?', meaning: 'Thế hôm nay thì sao? Hôm nay mua gì nào?' } }
        ]
      },
      {
        who: { emoji: '🐵', hanzi: '小猴子', pinyin: 'xiǎo hóuzi', meaning: 'khỉ con' },
        say: { hanzi: '香蕉三块钱一斤，你要几斤？', pinyin: 'Xiāngjiāo sān kuài qián yì jīn, nǐ yào jǐ jīn?', meaning: 'Chuối ba tệ một cân (nửa ký), bạn lấy mấy cân?' },
        options: [
          { hanzi: '我要两斤。', pinyin: 'Wǒ yào liǎng jīn.', meaning: 'Cho mình hai cân.', reply: { hanzi: '好，一共六块钱！', pinyin: 'Hǎo, yígòng liù kuài qián!', meaning: 'Được, tổng cộng sáu tệ!' } },
          { hanzi: '现在两点。', pinyin: 'Xiànzài liǎng diǎn.', meaning: 'Bây giờ là hai giờ.', reply: { hanzi: '两点了？我该吃香蕉了！', pinyin: 'Liǎng diǎn le? Wǒ gāi chī xiāngjiāo le!', meaning: 'Hai giờ rồi á? Đến giờ mình ăn chuối rồi!' } },
          { hanzi: '香蕉会唱歌。', pinyin: 'Xiāngjiāo huì chàng gē.', meaning: 'Chuối biết hát.', reply: { hanzi: '真的吗？我听听……没有啊！', pinyin: 'Zhēn de ma? Wǒ tīngting… méiyǒu a!', meaning: 'Thật á? Để mình nghe thử... có thấy gì đâu!' } }
        ]
      },
      {
        who: { emoji: '🐷', hanzi: '小猪', pinyin: 'xiǎo zhū', meaning: 'heo con' },
        say: { hanzi: '你吃一口，这个西瓜甜吗？', pinyin: 'Nǐ chī yì kǒu, zhège xīguā tián ma?', meaning: 'Bạn ăn thử một miếng đi, dưa hấu này ngọt không?' },
        options: [
          { hanzi: '很甜，真好吃！', pinyin: 'Hěn tián, zhēn hǎochī!', meaning: 'Ngọt lắm, ngon thật!', reply: { hanzi: '那我们一人一半！', pinyin: 'Nà wǒmen yì rén yíbàn!', meaning: 'Vậy bọn mình mỗi đứa một nửa nhé!' } },
          { hanzi: '西瓜在看书。', pinyin: 'Xīguā zài kàn shū.', meaning: 'Dưa hấu đang đọc sách.', reply: { hanzi: '看书？它还没上学呢！', pinyin: 'Kàn shū? Tā hái méi shàngxué ne!', meaning: 'Đọc sách á? Nó đã đi học đâu!' } },
          { hanzi: '我坐飞机来的。', pinyin: 'Wǒ zuò fēijī lái de.', meaning: 'Mình đi máy bay tới.', reply: { hanzi: '坐飞机来吃西瓜？真厉害！', pinyin: 'Zuò fēijī lái chī xīguā? Zhēn lìhai!', meaning: 'Đi máy bay tới ăn dưa hấu á? Ghê thật!' } }
        ]
      },
      {
        who: { emoji: '🐑', hanzi: '羊奶奶', pinyin: 'yáng nǎinai', meaning: 'bà cừu' },
        say: { hanzi: '这些苹果十块钱，贵不贵？', pinyin: 'Zhèxiē píngguǒ shí kuài qián, guì bu guì?', meaning: 'Chỗ táo này mười tệ, có đắt không cháu?' },
        options: [
          { hanzi: '有点儿贵，八块行吗？', pinyin: 'Yǒudiǎnr guì, bā kuài xíng ma?', meaning: 'Hơi đắt ạ, tám tệ được không bà?', reply: { hanzi: '行，八块给你！', pinyin: 'Xíng, bā kuài gěi nǐ!', meaning: 'Được, bán cháu tám tệ!' } },
          { hanzi: '太贵了，二十块吧！', pinyin: 'Tài guì le, èrshí kuài ba!', meaning: 'Đắt quá, hai mươi tệ đi bà!', reply: { hanzi: '哈哈，二十块更贵啊！', pinyin: 'Hāhā, èrshí kuài gèng guì a!', meaning: 'Haha, hai mươi tệ còn đắt hơn mà!' } },
          { hanzi: '我有一个弟弟。', pinyin: 'Wǒ yǒu yí gè dìdi.', meaning: 'Cháu có một em trai.', reply: { hanzi: '弟弟也爱吃苹果吗？', pinyin: 'Dìdi yě ài chī píngguǒ ma?', meaning: 'Em cháu cũng thích ăn táo à?' } }
        ]
      },
      {
        who: { emoji: '🐘', hanzi: '大象', pinyin: 'dàxiàng', meaning: 'bạn voi' },
        say: { hanzi: '你的东西真多！我帮你拿吧？', pinyin: 'Nǐ de dōngxi zhēn duō! Wǒ bāng nǐ ná ba?', meaning: 'Bạn nhiều đồ quá! Để mình xách giúp nhé?' },
        options: [
          { hanzi: '好啊，谢谢你！', pinyin: 'Hǎo a, xièxie nǐ!', meaning: 'Hay quá, cảm ơn bạn!', reply: { hanzi: '不客气！这个篮子送给你。', pinyin: 'Bú kèqi! Zhège lánzi sòng gěi nǐ.', meaning: 'Không có gì! Tặng bạn cái giỏ này.' } },
          { hanzi: '我没买东西。', pinyin: 'Wǒ méi mǎi dōngxi.', meaning: 'Mình có mua gì đâu.', reply: { hanzi: '那这些水果是谁的？', pinyin: 'Nà zhèxiē shuǐguǒ shì shéi de?', meaning: 'Thế đống hoa quả này của ai?' } },
          { hanzi: '晚安，我睡觉了。', pinyin: 'Wǎn\'ān, wǒ shuìjiào le.', meaning: 'Ngủ ngon nhé, mình đi ngủ đây.', reply: { hanzi: '别在这儿睡，快起来！', pinyin: 'Bié zài zhèr shuì, kuài qǐlai!', meaning: 'Đừng ngủ ở đây, dậy mau!' } }
        ]
      }
    ],
    souvenir: { emoji: '🧺', hanzi: '篮子', pinyin: 'lánzi', meaning: 'cái giỏ' }
  },
  {
    key: 'train',
    level: 'HSK1',
    emoji: '🚂',
    hanzi: '火车站',
    pinyin: 'huǒchēzhàn',
    meaning: 'Ga tàu',
    sky: 'day',
    decor: ['🚉', '🧳', '🎫', '🚦', '⏰'],
    intro: 'Gấu đeo ba lô ra ga, lần đầu tiên được đi tàu hoả!',
    scenes: [
      {
        who: { emoji: '🐱', hanzi: '小猫', pinyin: 'xiǎomāo', meaning: 'mèo bán vé' },
        say: { hanzi: '你好！你要买去哪儿的票？', pinyin: 'Nǐ hǎo! Nǐ yào mǎi qù nǎr de piào?', meaning: 'Chào bạn! Bạn muốn mua vé đi đâu?' },
        options: [
          { hanzi: '我要去北京。', pinyin: 'Wǒ yào qù Běijīng.', meaning: 'Mình muốn đi Bắc Kinh.', reply: { hanzi: '好，这是你的火车票。', pinyin: 'Hǎo, zhè shì nǐ de huǒchēpiào.', meaning: 'Được, vé tàu của bạn đây.' } },
          { hanzi: '我要去昨天。', pinyin: 'Wǒ yào qù zuótiān.', meaning: 'Mình muốn đi hôm qua.', reply: { hanzi: '对不起，没有去昨天的车！', pinyin: 'Duìbuqǐ, méiyǒu qù zuótiān de chē!', meaning: 'Xin lỗi, không có tàu đi hôm qua!' } },
          { hanzi: '我爱喝牛奶。', pinyin: 'Wǒ ài hē niúnǎi.', meaning: 'Mình thích uống sữa.', reply: { hanzi: '我也爱喝！可是你去哪儿？', pinyin: 'Wǒ yě ài hē! Kěshì nǐ qù nǎr?', meaning: 'Mình cũng thích! Nhưng bạn đi đâu cơ?' } }
        ]
      },
      {
        who: { emoji: '🐶', hanzi: '小狗警察', pinyin: 'xiǎogǒu jǐngchá', meaning: 'cún cảnh sát' },
        say: { hanzi: '请等一下！你的票在哪儿？', pinyin: 'Qǐng děng yíxià! Nǐ de piào zài nǎr?', meaning: 'Đợi chút! Vé của bạn đâu?' },
        options: [
          { hanzi: '在这儿，给你看。', pinyin: 'Zài zhèr, gěi nǐ kàn.', meaning: 'Đây này, bạn xem đi.', reply: { hanzi: '没问题，请进！', pinyin: 'Méi wèntí, qǐng jìn!', meaning: 'Ổn rồi, mời vào!' } },
          { hanzi: '我的票很高兴。', pinyin: 'Wǒ de piào hěn gāoxìng.', meaning: 'Vé của mình vui lắm.', reply: { hanzi: '那我也想看看它！', pinyin: 'Nà wǒ yě xiǎng kànkan tā!', meaning: 'Thế thì mình cũng muốn gặp nó!' } },
          { hanzi: '它在医院。', pinyin: 'Tā zài yīyuàn.', meaning: 'Nó đang ở bệnh viện.', reply: { hanzi: '什么？你的票生病了？', pinyin: 'Shénme? Nǐ de piào shēngbìng le?', meaning: 'Hả? Vé của bạn bị ốm à?' } }
        ]
      },
      {
        who: { emoji: '🐤', hanzi: '小鸡', pinyin: 'xiǎo jī', meaning: 'gà con' },
        say: { hanzi: '我们的火车在左边还是右边？', pinyin: 'Wǒmen de huǒchē zài zuǒbian háishi yòubian?', meaning: 'Tàu của bọn mình ở bên trái hay bên phải?' },
        options: [
          { hanzi: '在左边，跟我走吧！', pinyin: 'Zài zuǒbian, gēn wǒ zǒu ba!', meaning: 'Bên trái, đi theo mình nhé!', reply: { hanzi: '太好了，我差点儿走错！', pinyin: 'Tài hǎo le, wǒ chàdiǎnr zǒucuò!', meaning: 'May quá, suýt nữa mình đi nhầm!' } },
          { hanzi: '在天上。', pinyin: 'Zài tiān shàng.', meaning: 'Ở trên trời.', reply: { hanzi: '天上的是飞机！', pinyin: 'Tiān shàng de shì fēijī!', meaning: 'Trên trời là máy bay mà!' } },
          { hanzi: '我两个都想吃。', pinyin: 'Wǒ liǎng gè dōu xiǎng chī.', meaning: 'Mình muốn ăn cả hai.', reply: { hanzi: '火车不能吃，小心牙！', pinyin: 'Huǒchē bù néng chī, xiǎoxīn yá!', meaning: 'Tàu hoả không ăn được, coi chừng răng!' } }
        ]
      },
      {
        who: { emoji: '🐻', hanzi: '大熊', pinyin: 'dà xióng', meaning: 'gấu lớn' },
        say: { hanzi: '你的包真大！里面有什么？', pinyin: 'Nǐ de bāo zhēn dà! Lǐmiàn yǒu shénme?', meaning: 'Ba lô bạn to thế! Bên trong có gì vậy?' },
        options: [
          { hanzi: '有衣服和面包。', pinyin: 'Yǒu yīfu hé miànbāo.', meaning: 'Có quần áo với bánh mì.', reply: { hanzi: '有面包？我们一起吃吧！', pinyin: 'Yǒu miànbāo? Wǒmen yìqǐ chī ba!', meaning: 'Có bánh mì á? Mình cùng ăn đi!' } },
          { hanzi: '里面有火车站。', pinyin: 'Lǐmiàn yǒu huǒchēzhàn.', meaning: 'Bên trong có nhà ga.', reply: { hanzi: '那我们现在在你包里？', pinyin: 'Nà wǒmen xiànzài zài nǐ bāo lǐ?', meaning: 'Vậy bọn mình đang ở trong ba lô của bạn à?' } },
          { hanzi: '外面有点儿冷。', pinyin: 'Wàimiàn yǒudiǎnr lěng.', meaning: 'Bên ngoài hơi lạnh.', reply: { hanzi: '我问的是里面，不是外面！', pinyin: 'Wǒ wèn de shì lǐmiàn, bú shì wàimiàn!', meaning: 'Mình hỏi bên trong, có hỏi bên ngoài đâu!' } }
        ]
      },
      {
        who: { emoji: '👨‍✈️', hanzi: '司机叔叔', pinyin: 'sījī shūshu', meaning: 'chú lái tàu' },
        say: { hanzi: '火车要开了！你准备好了吗？', pinyin: 'Huǒchē yào kāi le! Nǐ zhǔnbèi hǎo le ma?', meaning: 'Tàu sắp chạy rồi! Cháu sẵn sàng chưa?' },
        options: [
          { hanzi: '准备好了，走吧！', pinyin: 'Zhǔnbèi hǎo le, zǒu ba!', meaning: 'Sẵn sàng rồi, đi thôi chú!', reply: { hanzi: '真棒！这个小火车送给你。', pinyin: 'Zhēn bàng! Zhège xiǎo huǒchē sòng gěi nǐ.', meaning: 'Giỏi lắm! Tặng cháu chiếc tàu nhỏ này.' } },
          { hanzi: '好了，我不坐火车。', pinyin: 'Hǎo le, wǒ bú zuò huǒchē.', meaning: 'Rồi ạ, cháu không đi tàu đâu.', reply: { hanzi: '那你买票做什么？', pinyin: 'Nà nǐ mǎi piào zuò shénme?', meaning: 'Thế cháu mua vé làm gì?' } },
          { hanzi: '火车九点睡觉。', pinyin: 'Huǒchē jiǔ diǎn shuìjiào.', meaning: 'Tàu hoả chín giờ đi ngủ.', reply: { hanzi: '它不睡觉，它要上班！', pinyin: 'Tā bú shuìjiào, tā yào shàngbān!', meaning: 'Nó không ngủ đâu, nó phải đi làm!' } }
        ]
      }
    ],
    souvenir: { emoji: '🚂', hanzi: '小火车', pinyin: 'xiǎo huǒchē', meaning: 'tàu hoả nhỏ' }
  },
  {
    key: 'beach',
    level: 'HSK2',
    emoji: '🏖️',
    hanzi: '海边',
    pinyin: 'hǎibiān',
    meaning: 'Bờ biển',
    sky: 'sunset',
    decor: ['🌴', '🐚', '🌊', '🦀', '⛵'],
    intro: 'Chiều nay gió mát, gấu ra biển nghịch nước và ngắm hoàng hôn.',
    scenes: [
      {
        who: { emoji: '🦀', hanzi: '小螃蟹', pinyin: 'xiǎo pángxiè', meaning: 'cua nhỏ' },
        say: { hanzi: '你是第一次来海边吗？', pinyin: 'Nǐ shì dì yī cì lái hǎibiān ma?', meaning: 'Bạn ra biển lần đầu à?' },
        options: [
          { hanzi: '对，我第一次看见大海！', pinyin: 'Duì, wǒ dì yī cì kànjiàn dàhǎi!', meaning: 'Ừ, lần đầu mình thấy biển đó!', reply: { hanzi: '那我带你到处看看！', pinyin: 'Nà wǒ dài nǐ dàochù kànkan!', meaning: 'Vậy để mình dẫn bạn đi xem khắp nơi!' } },
          { hanzi: '对，我每天都来。', pinyin: 'Duì, wǒ měi tiān dōu lái.', meaning: 'Ừ, ngày nào mình cũng ra.', reply: { hanzi: '每天都来，还是第一次？', pinyin: 'Měi tiān dōu lái, háishi dì yī cì?', meaning: 'Ngày nào cũng ra mà vẫn là lần đầu á?' } },
          { hanzi: '我考试第一名。', pinyin: 'Wǒ kǎoshì dì yī míng.', meaning: 'Mình thi được hạng nhất.', reply: { hanzi: '你真棒！可是大海不考试。', pinyin: 'Nǐ zhēn bàng! Kěshì dàhǎi bù kǎoshì.', meaning: 'Bạn giỏi quá! Nhưng biển có thi cử gì đâu.' } }
        ]
      },
      {
        who: { emoji: '🐬', hanzi: '小海豚', pinyin: 'xiǎo hǎitún', meaning: 'cá heo nhỏ' },
        say: { hanzi: '水不冷，你想下来游泳吗？', pinyin: 'Shuǐ bù lěng, nǐ xiǎng xiàlai yóuyǒng ma?', meaning: 'Nước không lạnh đâu, bạn muốn xuống bơi không?' },
        options: [
          { hanzi: '想！等等我！', pinyin: 'Xiǎng! Děngdeng wǒ!', meaning: 'Muốn chứ! Đợi mình với!', reply: { hanzi: '快来，我教你游！', pinyin: 'Kuài lái, wǒ jiāo nǐ yóu!', meaning: 'Xuống mau, mình dạy bạn bơi!' } },
          { hanzi: '我把大海喝完了。', pinyin: 'Wǒ bǎ dàhǎi hēwán le.', meaning: 'Mình uống cạn biển rồi.', reply: { hanzi: '啊？那我住哪儿啊？', pinyin: 'Á? Nà wǒ zhù nǎr a?', meaning: 'Hả? Thế mình ở đâu bây giờ?' } },
          { hanzi: '超市在银行旁边。', pinyin: 'Chāoshì zài yínháng pángbiān.', meaning: 'Siêu thị ở cạnh ngân hàng.', reply: { hanzi: '我又不去超市，我是海豚！', pinyin: 'Wǒ yòu bú qù chāoshì, wǒ shì hǎitún!', meaning: 'Mình có đi siêu thị đâu, mình là cá heo mà!' } }
        ]
      },
      {
        who: { emoji: '🐢', hanzi: '海龟爷爷', pinyin: 'hǎiguī yéye', meaning: 'ông rùa biển' },
        say: { hanzi: '孩子，太阳下山了，好看吗？', pinyin: 'Háizi, tàiyáng xiàshān le, hǎokàn ma?', meaning: 'Cháu ơi, mặt trời lặn rồi, đẹp không?' },
        options: [
          { hanzi: '真好看，天都红了！', pinyin: 'Zhēn hǎokàn, tiān dōu hóng le!', meaning: 'Đẹp quá ạ, trời đỏ rực luôn!', reply: { hanzi: '我看了一百年，还没看够！', pinyin: 'Wǒ kànle yìbǎi nián, hái méi kàngòu!', meaning: 'Ông ngắm một trăm năm rồi vẫn chưa chán!' } },
          { hanzi: '我不看，太阳太贵了。', pinyin: 'Wǒ bú kàn, tàiyáng tài guì le.', meaning: 'Cháu không xem đâu, mặt trời đắt quá.', reply: { hanzi: '看太阳不要钱啊！', pinyin: 'Kàn tàiyáng bú yào qián a!', meaning: 'Ngắm mặt trời có mất tiền đâu!' } },
          { hanzi: '爷爷，早上好！', pinyin: 'Yéye, zǎoshang hǎo!', meaning: 'Cháu chào ông buổi sáng!', reply: { hanzi: '早上？太阳都要睡觉了！', pinyin: 'Zǎoshang? Tàiyáng dōu yào shuìjiào le!', meaning: 'Buổi sáng á? Mặt trời sắp đi ngủ rồi kìa!' } }
        ]
      },
      {
        who: { emoji: '👧', hanzi: '小女孩', pinyin: 'xiǎo nǚhái', meaning: 'cô bé' },
        say: { hanzi: '我的鞋不见了，你能帮我找吗？', pinyin: 'Wǒ de xié bú jiàn le, nǐ néng bāng wǒ zhǎo ma?', meaning: 'Giày của mình biến mất rồi, bạn tìm giúp mình được không?' },
        options: [
          { hanzi: '别着急，我帮你找！', pinyin: 'Bié zháojí, wǒ bāng nǐ zhǎo!', meaning: 'Đừng lo, mình tìm giúp bạn!', reply: { hanzi: '找到了！螃蟹在穿我的鞋！', pinyin: 'Zhǎodào le! Pángxiè zài chuān wǒ de xié!', meaning: 'Thấy rồi! Cua đang đi giày của mình kìa!' } },
          { hanzi: '我的鞋在找你。', pinyin: 'Wǒ de xié zài zhǎo nǐ.', meaning: 'Giày của mình đang tìm bạn.', reply: { hanzi: '你的鞋找我有什么事？', pinyin: 'Nǐ de xié zhǎo wǒ yǒu shénme shì?', meaning: 'Giày của bạn tìm mình có việc gì thế?' } },
          { hanzi: '我找到工作了。', pinyin: 'Wǒ zhǎodào gōngzuò le.', meaning: 'Mình tìm được việc làm rồi.', reply: { hanzi: '太好了！那我的鞋呢？', pinyin: 'Tài hǎo le! Nà wǒ de xié ne?', meaning: 'Hay quá! Thế còn giày của mình?' } }
        ]
      },
      {
        who: { emoji: '🐙', hanzi: '小章鱼', pinyin: 'xiǎo zhāngyú', meaning: 'bạch tuộc nhỏ' },
        say: { hanzi: '天黑了，你什么时候再来玩？', pinyin: 'Tiān hēi le, nǐ shénme shíhou zài lái wán?', meaning: 'Trời tối rồi, khi nào bạn lại ra chơi?' },
        options: [
          { hanzi: '我下个周末再来！', pinyin: 'Wǒ xià ge zhōumò zài lái!', meaning: 'Cuối tuần sau mình lại ra!', reply: { hanzi: '说好了！这个贝壳送给你。', pinyin: 'Shuōhǎo le! Zhège bèiké sòng gěi nǐ.', meaning: 'Hứa rồi nhé! Tặng bạn vỏ sò này.' } },
          { hanzi: '我上个月再来！', pinyin: 'Wǒ shàng ge yuè zài lái!', meaning: 'Tháng trước mình lại ra!', reply: { hanzi: '上个月已经过去了啊！', pinyin: 'Shàng ge yuè yǐjīng guòqu le a!', meaning: 'Tháng trước qua mất rồi còn đâu!' } },
          { hanzi: '在那棵大树下面。', pinyin: 'Zài nà kē dà shù xiàmiàn.', meaning: 'Ở dưới gốc cây to kia.', reply: { hanzi: '那是地方，不是时间！', pinyin: 'Nà shì dìfang, bú shì shíjiān!', meaning: 'Đó là chỗ, đâu phải thời gian!' } }
        ]
      }
    ],
    souvenir: { emoji: '🐚', hanzi: '贝壳', pinyin: 'bèiké', meaning: 'vỏ sò' }
  },
  {
    key: 'teahouse',
    level: 'HSK2',
    emoji: '🍵',
    hanzi: '茶馆',
    pinyin: 'cháguǎn',
    meaning: 'Quán trà',
    sky: 'indoor',
    decor: ['🏮', '🍵', '🎋', '🍪', '🏮'],
    intro: 'Trong ngõ nhỏ có quán trà thơm phức, gấu ghé vào ngồi thử.',
    scenes: [
      {
        who: { emoji: '🐰', hanzi: '兔子服务员', pinyin: 'tùzi fúwùyuán', meaning: 'thỏ phục vụ' },
        say: { hanzi: '欢迎光临！请问几位？', pinyin: 'Huānyíng guānglín! Qǐngwèn jǐ wèi?', meaning: 'Mời vào quán! Mình đi mấy người ạ?' },
        options: [
          { hanzi: '一位，就我自己。', pinyin: 'Yí wèi, jiù wǒ zìjǐ.', meaning: 'Một thôi, chỉ có mình.', reply: { hanzi: '好的，请跟我来！', pinyin: 'Hǎo de, qǐng gēn wǒ lái!', meaning: 'Vâng, mời đi theo mình!' } },
          { hanzi: '现在两点半。', pinyin: 'Xiànzài liǎng diǎn bàn.', meaning: 'Bây giờ là hai rưỡi.', reply: { hanzi: '谢谢，不过我也有手表！', pinyin: 'Xièxie, búguò wǒ yě yǒu shǒubiǎo!', meaning: 'Cảm ơn, nhưng mình cũng có đồng hồ mà!' } },
          { hanzi: '零位，我没来。', pinyin: 'Líng wèi, wǒ méi lái.', meaning: 'Không có ai, mình chưa đến.', reply: { hanzi: '那我在跟谁说话？', pinyin: 'Nà wǒ zài gēn shéi shuōhuà?', meaning: 'Thế mình đang nói chuyện với ai đây?' } }
        ]
      },
      {
        who: { emoji: '👴', hanzi: '茶爷爷', pinyin: 'chá yéye', meaning: 'ông chủ quán trà' },
        say: { hanzi: '孩子，你想喝红茶还是绿茶？', pinyin: 'Háizi, nǐ xiǎng hē hóngchá háishi lǜchá?', meaning: 'Cháu muốn uống hồng trà hay trà xanh?' },
        options: [
          { hanzi: '我想喝绿茶。', pinyin: 'Wǒ xiǎng hē lǜchá.', meaning: 'Cháu muốn uống trà xanh ạ.', reply: { hanzi: '好，来，我教你泡茶。', pinyin: 'Hǎo, lái, wǒ jiāo nǐ pào chá.', meaning: 'Được, lại đây ông dạy cháu pha trà.' } },
          { hanzi: '我想喝红绿灯。', pinyin: 'Wǒ xiǎng hē hónglǜdēng.', meaning: 'Cháu muốn uống đèn giao thông.', reply: { hanzi: '红绿灯可不能喝啊！', pinyin: 'Hónglǜdēng kě bù néng hē a!', meaning: 'Đèn giao thông thì uống sao được!' } },
          { hanzi: '我不爱穿裙子。', pinyin: 'Wǒ bú ài chuān qúnzi.', meaning: 'Cháu không thích mặc váy.', reply: { hanzi: '没关系，喝茶不用穿裙子！', pinyin: 'Méi guānxi, hē chá búyòng chuān qúnzi!', meaning: 'Không sao, uống trà đâu cần mặc váy!' } }
        ]
      },
      {
        who: { emoji: '🐢', hanzi: '乌龟奶奶', pinyin: 'wūguī nǎinai', meaning: 'bà rùa' },
        say: { hanzi: '茶还很热，应该怎么喝？', pinyin: 'Chá hái hěn rè, yīnggāi zěnme hē?', meaning: 'Trà còn nóng lắm, phải uống thế nào hả cháu?' },
        options: [
          { hanzi: '等一会儿，慢慢喝。', pinyin: 'Děng yíhuìr, mànmàn hē.', meaning: 'Đợi một lát rồi uống từ từ ạ.', reply: { hanzi: '对！我最喜欢慢慢来。', pinyin: 'Duì! Wǒ zuì xǐhuan mànmàn lái.', meaning: 'Đúng rồi! Bà thích nhất là cứ từ từ.' } },
          { hanzi: '快点儿，一口喝完！', pinyin: 'Kuài diǎnr, yì kǒu hēwán!', meaning: 'Nhanh lên, uống một hơi hết luôn!', reply: { hanzi: '不行不行，嘴会疼的！', pinyin: 'Bù xíng bù xíng, zuǐ huì téng de!', meaning: 'Không được đâu, đau miệng đấy!' } },
          { hanzi: '坐出租车喝。', pinyin: 'Zuò chūzūchē hē.', meaning: 'Đi taxi mà uống ạ.', reply: { hanzi: '茶就在桌子上，不用坐车！', pinyin: 'Chá jiù zài zhuōzi shàng, búyòng zuò chē!', meaning: 'Trà ở ngay trên bàn, cần gì đi xe!' } }
        ]
      },
      {
        who: { emoji: '🐯', hanzi: '小老虎', pinyin: 'xiǎo lǎohǔ', meaning: 'hổ con' },
        say: { hanzi: '你会下象棋吗？跟我下吧！', pinyin: 'Nǐ huì xià xiàngqí ma? Gēn wǒ xià ba!', meaning: 'Bạn biết chơi cờ tướng không? Chơi với mình đi!' },
        options: [
          { hanzi: '会一点儿，你先走吧。', pinyin: 'Huì yìdiǎnr, nǐ xiān zǒu ba.', meaning: 'Biết chút chút, bạn đi trước đi.', reply: { hanzi: '好！输了的人请喝茶！', pinyin: 'Hǎo! Shūle de rén qǐng hē chá!', meaning: 'Được! Ai thua phải mời trà nhé!' } },
          { hanzi: '今天不会下雨。', pinyin: 'Jīntiān bú huì xià yǔ.', meaning: 'Hôm nay không mưa đâu.', reply: { hanzi: '我说的是下棋，不是下雨！', pinyin: 'Wǒ shuō de shì xià qí, bú shì xià yǔ!', meaning: 'Mình nói chơi cờ, có nói trời mưa đâu!' } },
          { hanzi: '大象太大，坐不下。', pinyin: 'Dàxiàng tài dà, zuò bu xià.', meaning: 'Voi to quá, không ngồi vừa.', reply: { hanzi: '象棋里没有真的大象！', pinyin: 'Xiàngqí lǐ méiyǒu zhēn de dàxiàng!', meaning: 'Trong cờ tướng làm gì có voi thật!' } }
        ]
      },
      {
        who: { emoji: '👴', hanzi: '茶爷爷', pinyin: 'chá yéye', meaning: 'ông chủ quán trà' },
        say: { hanzi: '要走了？你觉得今天的茶怎么样？', pinyin: 'Yào zǒu le? Nǐ juéde jīntiān de chá zěnmeyàng?', meaning: 'Cháu về à? Cháu thấy trà hôm nay thế nào?' },
        options: [
          { hanzi: '很好喝，我还想再来！', pinyin: 'Hěn hǎohē, wǒ hái xiǎng zài lái!', meaning: 'Ngon lắm ạ, cháu còn muốn đến nữa!', reply: { hanzi: '欢迎再来！这个茶杯送给你。', pinyin: 'Huānyíng zài lái! Zhège chábēi sòng gěi nǐ.', meaning: 'Lại đến nhé! Tặng cháu chén trà này.' } },
          { hanzi: '茶在学习汉语。', pinyin: 'Chá zài xuéxí Hànyǔ.', meaning: 'Trà đang học tiếng Trung ạ.', reply: { hanzi: '那它的汉语一定很香！', pinyin: 'Nà tā de Hànyǔ yídìng hěn xiāng!', meaning: 'Thế thì tiếng Trung của nó chắc thơm lắm!' } },
          { hanzi: '明天是我的生日。', pinyin: 'Míngtiān shì wǒ de shēngrì.', meaning: 'Mai là sinh nhật cháu.', reply: { hanzi: '生日快乐！那茶好喝吗？', pinyin: 'Shēngrì kuàilè! Nà chá hǎohē ma?', meaning: 'Chúc mừng sinh nhật! Thế trà có ngon không?' } }
        ]
      }
    ],
    souvenir: { emoji: '🍵', hanzi: '茶杯', pinyin: 'chábēi', meaning: 'chén trà' }
  },
  {
    key: 'greatwall',
    level: 'HSK2',
    emoji: '🧱',
    hanzi: '长城',
    pinyin: 'Chángchéng',
    meaning: 'Vạn Lý Trường Thành',
    sky: 'day',
    decor: ['⛰️', '🌲', '🚩', '☁️', '🌲'],
    intro: 'Hôm nay gấu quyết tâm leo lên chỗ cao nhất của Trường Thành!',
    scenes: [
      {
        who: { emoji: '🐦', hanzi: '小鸟', pinyin: 'xiǎoniǎo', meaning: 'chim nhỏ' },
        say: { hanzi: '你好！你是怎么来长城的？', pinyin: 'Nǐ hǎo! Nǐ shì zěnme lái Chángchéng de?', meaning: 'Chào bạn! Bạn đến Trường Thành bằng gì thế?' },
        options: [
          { hanzi: '我坐公交车来的。', pinyin: 'Wǒ zuò gōngjiāochē lái de.', meaning: 'Mình đi xe buýt đến.', reply: { hanzi: '真方便！我是飞来的。', pinyin: 'Zhēn fāngbiàn! Wǒ shì fēilái de.', meaning: 'Tiện ghê! Mình thì bay đến.' } },
          { hanzi: '我坐椅子来的。', pinyin: 'Wǒ zuò yǐzi lái de.', meaning: 'Mình ngồi ghế đến.', reply: { hanzi: '哇，你的椅子会走路？', pinyin: 'Wa, nǐ de yǐzi huì zǒulù?', meaning: 'Oa, ghế của bạn biết đi á?' } },
          { hanzi: '我下午去买鞋。', pinyin: 'Wǒ xiàwǔ qù mǎi xié.', meaning: 'Chiều mình đi mua giày.', reply: { hanzi: '爬长城以前买才对啊！', pinyin: 'Pá Chángchéng yǐqián mǎi cái duì a!', meaning: 'Phải mua trước khi leo Trường Thành chứ!' } }
        ]
      },
      {
        who: { emoji: '🐐', hanzi: '小山羊', pinyin: 'xiǎo shānyáng', meaning: 'dê núi nhỏ' },
        say: { hanzi: '你累了吧？要不要休息一下？', pinyin: 'Nǐ lèi le ba? Yào bu yào xiūxi yíxià?', meaning: 'Bạn mệt rồi phải không? Có muốn nghỉ chút không?' },
        options: [
          { hanzi: '要，我的腿走不动了。', pinyin: 'Yào, wǒ de tuǐ zǒu bu dòng le.', meaning: 'Có, chân mình đi hết nổi rồi.', reply: { hanzi: '来，坐下喝点儿水吧。', pinyin: 'Lái, zuòxia hē diǎnr shuǐ ba.', meaning: 'Lại đây, ngồi xuống uống chút nước nào.' } },
          { hanzi: '太累了，快跑上去吧！', pinyin: 'Tài lèi le, kuài pǎo shàngqu ba!', meaning: 'Mệt quá, mau chạy lên thôi!', reply: { hanzi: '累了还跑？你的腿同意吗？', pinyin: 'Lèi le hái pǎo? Nǐ de tuǐ tóngyì ma?', meaning: 'Mệt mà còn chạy? Chân bạn có đồng ý không?' } },
          { hanzi: '我的电脑坏了。', pinyin: 'Wǒ de diànnǎo huài le.', meaning: 'Máy tính của mình hỏng rồi.', reply: { hanzi: '它也爬长城了吗？', pinyin: 'Tā yě pá Chángchéng le ma?', meaning: 'Nó cũng leo Trường Thành à?' } }
        ]
      },
      {
        who: { emoji: '👩', hanzi: '姐姐', pinyin: 'jiějie', meaning: 'chị du khách' },
        say: { hanzi: '你好！你能帮我拍张照片吗？', pinyin: 'Nǐ hǎo! Nǐ néng bāng wǒ pāi zhāng zhàopiàn ma?', meaning: 'Chào em! Em chụp giúp chị tấm ảnh được không?' },
        options: [
          { hanzi: '可以！一、二、三，笑！', pinyin: 'Kěyǐ! Yī, èr, sān, xiào!', meaning: 'Được ạ! Một, hai, ba, cười lên!', reply: { hanzi: '拍得真好看，谢谢你！', pinyin: 'Pāi de zhēn hǎokàn, xièxie nǐ!', meaning: 'Chụp đẹp quá, cảm ơn em!' } },
          { hanzi: '照片不好吃。', pinyin: 'Zhàopiàn bù hǎochī.', meaning: 'Ảnh không ngon đâu.', reply: { hanzi: '我不想吃，我想拍照！', pinyin: 'Wǒ bù xiǎng chī, wǒ xiǎng pāizhào!', meaning: 'Chị có muốn ăn đâu, chị muốn chụp ảnh!' } },
          { hanzi: '对不起，我结婚了。', pinyin: 'Duìbuqǐ, wǒ jiéhūn le.', meaning: 'Xin lỗi, em có gia đình rồi.', reply: { hanzi: '哈哈，我只是想拍照！', pinyin: 'Hāhā, wǒ zhǐshì xiǎng pāizhào!', meaning: 'Haha, chị chỉ muốn chụp ảnh thôi mà!' } }
        ]
      },
      {
        who: { emoji: '🗿', hanzi: '石头士兵', pinyin: 'shítou shìbīng', meaning: 'chú lính đá' },
        say: { hanzi: '别怕！你猜我在这儿站多久了？', pinyin: 'Bié pà! Nǐ cāi wǒ zài zhèr zhàn duō jiǔ le?', meaning: 'Đừng sợ! Cháu đoán xem chú đứng đây bao lâu rồi?' },
        options: [
          { hanzi: '有几百年了吧？', pinyin: 'Yǒu jǐ bǎi nián le ba?', meaning: 'Chắc mấy trăm năm rồi ạ?', reply: { hanzi: '对！我也想坐一会儿啊！', pinyin: 'Duì! Wǒ yě xiǎng zuò yíhuìr a!', meaning: 'Đúng! Chú cũng muốn ngồi một lát lắm chứ!' } },
          { hanzi: '有五公斤了吧？', pinyin: 'Yǒu wǔ gōngjīn le ba?', meaning: 'Chắc năm ký rồi ạ?', reply: { hanzi: '我是石头，没有那么轻！', pinyin: 'Wǒ shì shítou, méiyǒu nàme qīng!', meaning: 'Chú là đá, đâu có nhẹ thế!' } },
          { hanzi: '你站在我前边。', pinyin: 'Nǐ zhàn zài wǒ qiánbian.', meaning: 'Chú đứng ở trước mặt cháu.', reply: { hanzi: '我知道，我从来没动过！', pinyin: 'Wǒ zhīdào, wǒ cónglái méi dòngguo!', meaning: 'Chú biết, chú có nhúc nhích bao giờ đâu!' } }
        ]
      },
      {
        who: { emoji: '🐲', hanzi: '小龙', pinyin: 'xiǎo lóng', meaning: 'rồng nhỏ' },
        say: { hanzi: '你到最高的地方了！高兴吗？', pinyin: 'Nǐ dào zuì gāo de dìfang le! Gāoxìng ma?', meaning: 'Bạn lên tới chỗ cao nhất rồi! Vui không?' },
        options: [
          { hanzi: '太高兴了，这儿真美！', pinyin: 'Tài gāoxìng le, zhèr zhēn měi!', meaning: 'Vui quá, ở đây đẹp thật!', reply: { hanzi: '你真棒！这个奖牌送给你。', pinyin: 'Nǐ zhēn bàng! Zhège jiǎngpái sòng gěi nǐ.', meaning: 'Bạn giỏi lắm! Tặng bạn huy chương này.' } },
          { hanzi: '我还没出门呢。', pinyin: 'Wǒ hái méi chūmén ne.', meaning: 'Mình còn chưa ra khỏi nhà mà.', reply: { hanzi: '那你家也太高了吧！', pinyin: 'Nà nǐ jiā yě tài gāo le ba!', meaning: 'Thế thì nhà bạn cao quá rồi đấy!' } },
          { hanzi: '高兴是我同学。', pinyin: 'Gāo Xìng shì wǒ tóngxué.', meaning: 'Cao Hứng là bạn học của mình.', reply: { hanzi: '哈哈，我问的是你！', pinyin: 'Hāhā, wǒ wèn de shì nǐ!', meaning: 'Haha, mình hỏi bạn cơ mà!' } }
        ]
      }
    ],
    souvenir: { emoji: '🏅', hanzi: '奖牌', pinyin: 'jiǎngpái', meaning: 'huy chương' }
  }
]

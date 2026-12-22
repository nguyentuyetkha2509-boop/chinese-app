// Phieu luu cung gau, phan D: 10 chuyen thanh pho va du lich (HSK3). Quy tac noi dung xem dau file adventures.js.
export const ADVENTURES_D = [
  {
    key: 'airport',
    level: 'HSK3',
    emoji: '✈️',
    hanzi: '机场',
    pinyin: 'jīchǎng',
    meaning: 'Sân bay',
    sky: 'indoor',
    decor: ['✈️', '🧳', '🛂', '🎫', '🕐'],
    intro: 'Gấu kéo chiếc vali to đùng ra sân bay. Vali nặng quá, có gì trong đó nhỉ?',
    scenes: [
      {
        who: { emoji: '🐧', hanzi: '企鹅', pinyin: 'qǐ\'é', meaning: 'chim cánh cụt làm thủ tục' },
        say: { hanzi: '您好！您的箱子怎么这么重？', pinyin: 'Nín hǎo! Nín de xiāngzi zěnme zhème zhòng?', meaning: 'Xin chào! Vali của bạn sao nặng thế ạ?' },
        options: [
          { hanzi: '因为里面都是竹子。', pinyin: 'Yīnwèi lǐmiàn dōu shì zhúzi.', meaning: 'Vì bên trong toàn là trúc.', reply: { hanzi: '原来您把早饭都带来了！', pinyin: 'Yuánlái nín bǎ zǎofàn dōu dàilái le!', meaning: 'Hoá ra bạn mang cả bữa sáng theo!' } },
          { hanzi: '我最近胖了三斤。', pinyin: 'Wǒ zuìjìn pàngle sān jīn.', meaning: 'Dạo này mình béo thêm cân rưỡi.', reply: { hanzi: '我问的是箱子，不是您！', pinyin: 'Wǒ wèn de shì xiāngzi, bú shì nín!', meaning: 'Mình hỏi cái vali chứ có hỏi bạn đâu!' } },
          { hanzi: '我把箱子忘在家里了。', pinyin: 'Wǒ bǎ xiāngzi wàng zài jiā li le.', meaning: 'Mình để quên vali ở nhà rồi.', reply: { hanzi: '那您手里的是什么？', pinyin: 'Nà nín shǒu li de shì shénme?', meaning: 'Thế cái trong tay bạn là gì?' } }
        ]
      },
      {
        who: { emoji: '🦒', hanzi: '长颈鹿', pinyin: 'chángjǐnglù', meaning: 'hươu cao cổ xếp chỗ' },
        say: { hanzi: '您要靠窗的座位，还是靠过道的？', pinyin: 'Nín yào kào chuāng de zuòwèi, háishi kào guòdào de?', meaning: 'Bạn muốn ghế cạnh cửa sổ hay cạnh lối đi?' },
        options: [
          { hanzi: '靠窗的，我想看云。', pinyin: 'Kào chuāng de, wǒ xiǎng kàn yún.', meaning: 'Cạnh cửa sổ, mình muốn ngắm mây.', reply: { hanzi: '好！今天的云像棉花糖！', pinyin: 'Hǎo! Jīntiān de yún xiàng miánhuatáng!', meaning: 'Được! Mây hôm nay giống kẹo bông lắm!' } },
          { hanzi: '我家的窗户坏了。', pinyin: 'Wǒ jiā de chuānghu huài le.', meaning: 'Cửa sổ nhà mình hỏng rồi.', reply: { hanzi: '那您回家再修吧！', pinyin: 'Nà nín huí jiā zài xiū ba!', meaning: 'Thế bạn về nhà rồi sửa nhé!' } },
          { hanzi: '我谁也不靠，靠自己！', pinyin: 'Wǒ shéi yě bú kào, kào zìjǐ!', meaning: 'Mình chẳng dựa vào ai, dựa vào chính mình!', reply: { hanzi: '真棒！可是您坐哪儿呢？', pinyin: 'Zhēn bàng! Kěshì nín zuò nǎr ne?', meaning: 'Giỏi quá! Nhưng bạn ngồi đâu đây?' } }
        ]
      },
      {
        who: { emoji: '🐕', hanzi: '安检员', pinyin: 'ānjiǎnyuán', meaning: 'chú chó kiểm tra an ninh' },
        say: { hanzi: '等一下！你的包里有水吗？', pinyin: 'Děng yíxià! Nǐ de bāo li yǒu shuǐ ma?', meaning: 'Chờ chút! Trong túi bạn có nước không?' },
        options: [
          { hanzi: '没有，我已经喝完了。', pinyin: 'Méiyǒu, wǒ yǐjīng hēwán le.', meaning: 'Không có, mình uống hết rồi.', reply: { hanzi: '很好！你可以进去了！', pinyin: 'Hěn hǎo! Nǐ kěyǐ jìnqù le!', meaning: 'Tốt lắm! Bạn vào được rồi!' } },
          { hanzi: '水里没有包。', pinyin: 'Shuǐ li méiyǒu bāo.', meaning: 'Trong nước không có túi.', reply: { hanzi: '我说的是包里，不是水里！', pinyin: 'Wǒ shuō de shì bāo li, bú shì shuǐ li!', meaning: 'Mình nói trong túi, không phải trong nước!' } },
          { hanzi: '有，大海里有很多水。', pinyin: 'Yǒu, dàhǎi li yǒu hěn duō shuǐ.', meaning: 'Có, ngoài biển nhiều nước lắm.', reply: { hanzi: '大海放不进你的包里！', pinyin: 'Dàhǎi fàng bu jìn nǐ de bāo li!', meaning: 'Biển thì nhét sao vừa túi bạn!' } }
        ]
      },
      {
        who: { emoji: '👧', hanzi: '小女孩', pinyin: 'xiǎo nǚhái', meaning: 'cô bé' },
        say: { hanzi: '飞机晚点了，我们还要等多久？', pinyin: 'Fēijī wǎndiǎn le, wǒmen hái yào děng duō jiǔ?', meaning: 'Máy bay trễ giờ rồi, mình còn phải đợi bao lâu?' },
        options: [
          { hanzi: '大概还要等半个小时。', pinyin: 'Dàgài hái yào děng bàn gè xiǎoshí.', meaning: 'Chắc còn đợi nửa tiếng nữa.', reply: { hanzi: '那我们一起画画儿吧！', pinyin: 'Nà wǒmen yìqǐ huà huàr ba!', meaning: 'Vậy mình cùng vẽ tranh đi!' } },
          { hanzi: '我的早点是两个包子。', pinyin: 'Wǒ de zǎodiǎn shì liǎng gè bāozi.', meaning: 'Bữa sáng của mình là hai cái bánh bao.', reply: { hanzi: '我说的是晚点，不是早点！', pinyin: 'Wǒ shuō de shì wǎndiǎn, bú shì zǎodiǎn!', meaning: 'Mình nói "trễ giờ" chứ không phải "bữa sáng"!' } },
          { hanzi: '我们已经下飞机了。', pinyin: 'Wǒmen yǐjīng xià fēijī le.', meaning: 'Chúng mình xuống máy bay rồi.', reply: { hanzi: '可是我们还没上去呢！', pinyin: 'Kěshì wǒmen hái méi shàngqù ne!', meaning: 'Nhưng mình đã lên đâu!' } }
        ]
      },
      {
        who: { emoji: '👩‍✈️', hanzi: '机长', pinyin: 'jīzhǎng', meaning: 'cô cơ trưởng' },
        say: { hanzi: '快起飞了！你是第一次坐飞机吗？', pinyin: 'Kuài qǐfēi le! Nǐ shì dì yī cì zuò fēijī ma?', meaning: 'Sắp cất cánh rồi! Cháu đi máy bay lần đầu à?' },
        options: [
          { hanzi: '对，我又高兴又紧张！', pinyin: 'Duì, wǒ yòu gāoxìng yòu jǐnzhāng!', meaning: 'Vâng, cháu vừa vui vừa hồi hộp!', reply: { hanzi: '别紧张！这架小飞机送给你。', pinyin: 'Bié jǐnzhāng! Zhè jià xiǎo fēijī sòng gěi nǐ.', meaning: 'Đừng lo! Tặng cháu chiếc máy bay nhỏ này.' } },
          { hanzi: '对，我坐过一百次了。', pinyin: 'Duì, wǒ zuòguo yìbǎi cì le.', meaning: 'Vâng, cháu đi một trăm lần rồi.', reply: { hanzi: '第一次还是第一百次啊？', pinyin: 'Dì yī cì háishi dì yìbǎi cì a?', meaning: 'Lần đầu hay lần thứ một trăm thế?' } },
          { hanzi: '我坐第一排，不是第二排。', pinyin: 'Wǒ zuò dì yī pái, bú shì dì èr pái.', meaning: 'Cháu ngồi hàng một, không phải hàng hai.', reply: { hanzi: '我问第一次，没问第一排！', pinyin: 'Wǒ wèn dì yī cì, méi wèn dì yī pái!', meaning: 'Cô hỏi lần đầu, có hỏi hàng đầu đâu!' } }
        ]
      }
    ],
    souvenir: { emoji: '✈️', hanzi: '小飞机', pinyin: 'xiǎo fēijī', meaning: 'máy bay mô hình' }
  },
  {
    key: 'hotel',
    level: 'HSK3',
    emoji: '🏨',
    hanzi: '酒店',
    pinyin: 'jiǔdiàn',
    meaning: 'Khách sạn',
    sky: 'indoor',
    decor: ['🛎️', '🛏️', '🔑', '🧳', '🛁'],
    intro: 'Đêm nay gấu ngủ khách sạn. Giường êm, chăn ấm, chỉ có hàng xóm là hơi ồn...',
    scenes: [
      {
        who: { emoji: '🦉', hanzi: '猫头鹰', pinyin: 'māotóuyīng', meaning: 'cú mèo trực đêm' },
        say: { hanzi: '晚上好！请问您订房间了吗？', pinyin: 'Wǎnshang hǎo! Qǐngwèn nín dìng fángjiān le ma?', meaning: 'Chào buổi tối! Bạn đã đặt phòng chưa ạ?' },
        options: [
          { hanzi: '订了，我要住两个晚上。', pinyin: 'Dìng le, wǒ yào zhù liǎng gè wǎnshang.', meaning: 'Đặt rồi, mình ở hai đêm.', reply: { hanzi: '找到了！您的房间在八楼。', pinyin: 'Zhǎodào le! Nín de fángjiān zài bā lóu.', meaning: 'Thấy rồi! Phòng của bạn ở tầng tám.' } },
          { hanzi: '订了，我订了一个蛋糕。', pinyin: 'Dìng le, wǒ dìngle yí gè dàngāo.', meaning: 'Đặt rồi, mình đặt một cái bánh kem.', reply: { hanzi: '蛋糕里可不能住啊！', pinyin: 'Dàngāo li kě bù néng zhù a!', meaning: 'Trong bánh kem thì ở sao được!' } },
          { hanzi: '房间在我的包里。', pinyin: 'Fángjiān zài wǒ de bāo li.', meaning: 'Phòng ở trong túi mình.', reply: { hanzi: '您的包比酒店还大吗？', pinyin: 'Nín de bāo bǐ jiǔdiàn hái dà ma?', meaning: 'Túi của bạn to hơn cả khách sạn à?' } }
        ]
      },
      {
        who: { emoji: '🤖', hanzi: '机器人', pinyin: 'jīqìrén', meaning: 'robot phục vụ' },
        say: { hanzi: '毛巾送来了！您还需要别的吗？', pinyin: 'Máojīn sònglái le! Nín hái xūyào bié de ma?', meaning: 'Khăn tắm tới rồi! Bạn cần gì khác nữa không?' },
        options: [
          { hanzi: '请再给我一个枕头。', pinyin: 'Qǐng zài gěi wǒ yí gè zhěntou.', meaning: 'Cho mình thêm một cái gối nhé.', reply: { hanzi: '好的，枕头马上就到！', pinyin: 'Hǎo de, zhěntou mǎshàng jiù dào!', meaning: 'Vâng, gối tới ngay đây!' } },
          { hanzi: '毛巾不需要我。', pinyin: 'Máojīn bù xūyào wǒ.', meaning: 'Khăn tắm không cần mình.', reply: { hanzi: '别难过，它很喜欢您！', pinyin: 'Bié nánguò, tā hěn xǐhuan nín!', meaning: 'Đừng buồn, nó thích bạn lắm!' } },
          { hanzi: '别的酒店没有这么高。', pinyin: 'Bié de jiǔdiàn méiyǒu zhème gāo.', meaning: 'Khách sạn khác không cao thế này.', reply: { hanzi: '我问别的东西，不是酒店！', pinyin: 'Wǒ wèn bié de dōngxi, bú shì jiǔdiàn!', meaning: 'Tôi hỏi đồ khác, đâu hỏi khách sạn!' } }
        ]
      },
      {
        who: { emoji: '🦁', hanzi: '隔壁的狮子', pinyin: 'gébì de shīzi', meaning: 'sư tử phòng bên' },
        say: { hanzi: '早！昨晚我打呼噜，吵到你了吗？', pinyin: 'Zǎo! Zuówǎn wǒ dǎ hūlu, chǎodào nǐ le ma?', meaning: 'Chào! Tối qua mình ngáy, có làm ồn bạn không?' },
        options: [
          { hanzi: '没有，我睡得特别香。', pinyin: 'Méiyǒu, wǒ shuì de tèbié xiāng.', meaning: 'Không, mình ngủ ngon cực kỳ.', reply: { hanzi: '那就好！我怕你没睡好。', pinyin: 'Nà jiù hǎo! Wǒ pà nǐ méi shuìhǎo.', meaning: 'Vậy thì tốt! Mình cứ sợ bạn mất ngủ.' } },
          { hanzi: '你没打到我，别担心。', pinyin: 'Nǐ méi dǎdào wǒ, bié dānxīn.', meaning: 'Bạn không đánh trúng mình đâu, đừng lo.', reply: { hanzi: '我是打呼噜，不是打人！', pinyin: 'Wǒ shì dǎ hūlu, bú shì dǎ rén!', meaning: 'Mình ngáy chứ có đánh ai đâu!' } },
          { hanzi: '我炒了两个鸡蛋。', pinyin: 'Wǒ chǎole liǎng gè jīdàn.', meaning: 'Mình xào hai quả trứng.', reply: { hanzi: '是“吵”，不是“炒”！', pinyin: 'Shì "chǎo", bú shì "chǎo"!', meaning: 'Là "ồn" chứ không phải "xào"!' } }
        ]
      },
      {
        who: { emoji: '👨‍🍳', hanzi: '厨师', pinyin: 'chúshī', meaning: 'chú đầu bếp' },
        say: { hanzi: '早饭你想在餐厅吃，还是在房间吃？', pinyin: 'Zǎofàn nǐ xiǎng zài cāntīng chī, háishi zài fángjiān chī?', meaning: 'Bữa sáng cháu muốn ăn ở nhà hàng hay trong phòng?' },
        options: [
          { hanzi: '在房间吃，我还没刷牙。', pinyin: 'Zài fángjiān chī, wǒ hái méi shuā yá.', meaning: 'Ăn trong phòng ạ, cháu chưa đánh răng.', reply: { hanzi: '好，我让机器人送上去！', pinyin: 'Hǎo, wǒ ràng jīqìrén sòng shàngqù!', meaning: 'Được, chú bảo robot mang lên!' } },
          { hanzi: '我想吃餐厅，不吃房间。', pinyin: 'Wǒ xiǎng chī cāntīng, bù chī fángjiān.', meaning: 'Cháu muốn ăn nhà hàng, không ăn căn phòng.', reply: { hanzi: '别吃餐厅，桌子太硬了！', pinyin: 'Bié chī cāntīng, zhuōzi tài yìng le!', meaning: 'Đừng ăn nhà hàng, bàn cứng lắm!' } },
          { hanzi: '我昨天吃过早饭了。', pinyin: 'Wǒ zuótiān chīguo zǎofàn le.', meaning: 'Hôm qua cháu ăn sáng rồi.', reply: { hanzi: '今天也要吃早饭啊！', pinyin: 'Jīntiān yě yào chī zǎofàn a!', meaning: 'Hôm nay cũng phải ăn sáng chứ!' } }
        ]
      },
      {
        who: { emoji: '👨‍💼', hanzi: '经理', pinyin: 'jīnglǐ', meaning: 'chú quản lý' },
        say: { hanzi: '你要退房了？对我们酒店满意吗？', pinyin: 'Nǐ yào tuìfáng le? Duì wǒmen jiǔdiàn mǎnyì ma?', meaning: 'Cháu trả phòng à? Có hài lòng về khách sạn không?' },
        options: [
          { hanzi: '很满意，下次还住这儿！', pinyin: 'Hěn mǎnyì, xià cì hái zhù zhèr!', meaning: 'Hài lòng lắm, lần sau cháu lại ở đây!', reply: { hanzi: '太好了！这双拖鞋送给你。', pinyin: 'Tài hǎo le! Zhè shuāng tuōxié sòng gěi nǐ.', meaning: 'Tuyệt quá! Tặng cháu đôi dép này.' } },
          { hanzi: '很满，一个座位也没有。', pinyin: 'Hěn mǎn, yí gè zuòwèi yě méiyǒu.', meaning: 'Đầy lắm, không còn chỗ ngồi nào.', reply: { hanzi: '我问满意，不是满不满！', pinyin: 'Wǒ wèn mǎnyì, bú shì mǎn bu mǎn!', meaning: 'Chú hỏi hài lòng, không hỏi đầy hay không!' } },
          { hanzi: '我退了两步，够了吗？', pinyin: 'Wǒ tuìle liǎng bù, gòu le ma?', meaning: 'Cháu lùi hai bước rồi, đủ chưa ạ?', reply: { hanzi: '是退房，不是往后退！', pinyin: 'Shì tuìfáng, bú shì wǎng hòu tuì!', meaning: 'Là trả phòng, không phải lùi ra sau!' } }
        ]
      }
    ],
    souvenir: { emoji: '🩴', hanzi: '拖鞋', pinyin: 'tuōxié', meaning: 'đôi dép đi trong phòng' }
  },
  {
    key: 'subway',
    level: 'HSK3',
    emoji: '🚇',
    hanzi: '地铁站',
    pinyin: 'dìtiězhàn',
    meaning: 'Ga tàu điện ngầm',
    sky: 'indoor',
    decor: ['🚇', '🎫', '🚉', '🎒', '🕗'],
    intro: 'Gấu đi tàu điện mà quên ăn sáng. Đói quá, nghe gì cũng ra món ăn!',
    scenes: [
      {
        who: { emoji: '🐭', hanzi: '小老鼠', pinyin: 'xiǎo lǎoshǔ', meaning: 'chuột con' },
        say: { hanzi: '请问，去动物园坐几号线？', pinyin: 'Qǐngwèn, qù dòngwùyuán zuò jǐ hào xiàn?', meaning: 'Cho hỏi, đi sở thú thì ngồi tuyến số mấy?' },
        options: [
          { hanzi: '坐四号线就能到。', pinyin: 'Zuò sì hào xiàn jiù néng dào.', meaning: 'Ngồi tuyến số bốn là tới.', reply: { hanzi: '谢谢！我差点儿坐错了！', pinyin: 'Xièxie! Wǒ chàdiǎnr zuòcuò le!', meaning: 'Cảm ơn! Suýt nữa mình ngồi nhầm!' } },
          { hanzi: '我喜欢白菜馅的。', pinyin: 'Wǒ xǐhuan báicài xiàn de.', meaning: 'Mình thích nhân cải thảo.', reply: { hanzi: '是几号线，不是什么馅！', pinyin: 'Shì jǐ hào xiàn, bú shì shénme xiàn!', meaning: 'Là tuyến số mấy, không phải nhân gì!' } },
          { hanzi: '今天四号，明天五号。', pinyin: 'Jīntiān sì hào, míngtiān wǔ hào.', meaning: 'Hôm nay mồng bốn, mai mồng năm.', reply: { hanzi: '我问地铁，没问日期！', pinyin: 'Wǒ wèn dìtiě, méi wèn rìqī!', meaning: 'Mình hỏi tàu điện, có hỏi ngày đâu!' } }
        ]
      },
      {
        who: { emoji: '🐝', hanzi: '工作人员', pinyin: 'gōngzuò rényuán', meaning: 'bạn ong giữ trật tự' },
        say: { hanzi: '人很多，请排队！你排在谁后面？', pinyin: 'Rén hěn duō, qǐng páiduì! Nǐ pái zài shéi hòumiàn?', meaning: 'Đông quá, xếp hàng nhé! Bạn đứng sau ai?' },
        options: [
          { hanzi: '我排在那头大象后面。', pinyin: 'Wǒ pái zài nà tóu dàxiàng hòumiàn.', meaning: 'Mình đứng sau bạn voi kia.', reply: { hanzi: '难怪我刚才没看见你！', pinyin: 'Nánguài wǒ gāngcái méi kànjiàn nǐ!', meaning: 'Hèn gì nãy mình chẳng thấy bạn!' } },
          { hanzi: '排骨？请给我来一份！', pinyin: 'Páigǔ? Qǐng gěi wǒ lái yí fèn!', meaning: 'Sườn à? Cho mình một phần!', reply: { hanzi: '是排队，不是排骨！', pinyin: 'Shì páiduì, bú shì páigǔ!', meaning: 'Là xếp hàng, không phải sườn!' } },
          { hanzi: '我后面有一条小尾巴。', pinyin: 'Wǒ hòumiàn yǒu yì tiáo xiǎo wěiba.', meaning: 'Sau mình có cái đuôi nhỏ.', reply: { hanzi: '真可爱！可是请先排队！', pinyin: 'Zhēn kě\'ài! Kěshì qǐng xiān páiduì!', meaning: 'Xinh quá! Nhưng xếp hàng trước đã!' } }
        ]
      },
      {
        who: { emoji: '🐘', hanzi: '大象', pinyin: 'dàxiàng', meaning: 'bạn voi' },
        say: { hanzi: '哎呀，我踩到你的脚了！疼不疼？', pinyin: 'Āiyā, wǒ cǎidào nǐ de jiǎo le! Téng bu téng?', meaning: 'Ối, mình giẫm trúng chân bạn rồi! Có đau không?' },
        options: [
          { hanzi: '没事儿，一点儿也不疼。', pinyin: 'Méi shìr, yìdiǎnr yě bù téng.', meaning: 'Không sao, chẳng đau tí nào.', reply: { hanzi: '太好了！我会小心的！', pinyin: 'Tài hǎo le! Wǒ huì xiǎoxīn de!', meaning: 'May quá! Mình sẽ cẩn thận!' } },
          { hanzi: '饺子？我能吃三十个！', pinyin: 'Jiǎozi? Wǒ néng chī sānshí gè!', meaning: 'Sủi cảo à? Mình ăn được ba mươi cái!', reply: { hanzi: '是脚，不是饺子！', pinyin: 'Shì jiǎo, bú shì jiǎozi!', meaning: 'Là chân, không phải sủi cảo!' } },
          { hanzi: '对，是我踩了你。', pinyin: 'Duì, shì wǒ cǎile nǐ.', meaning: 'Đúng, là mình giẫm bạn.', reply: { hanzi: '不对，是我踩了你啊！', pinyin: 'Bú duì, shì wǒ cǎile nǐ a!', meaning: 'Không, là mình giẫm bạn mà!' } }
        ]
      },
      {
        who: { emoji: '🐨', hanzi: '考拉', pinyin: 'kǎolā', meaning: 'gấu túi koala' },
        say: { hanzi: '我睡过站了！去机场在哪儿换乘？', pinyin: 'Wǒ shuìguò zhàn le! Qù jīchǎng zài nǎr huànchéng?', meaning: 'Mình ngủ quên quá ga rồi! Đi sân bay đổi tàu ở đâu?' },
        options: [
          { hanzi: '在下一站换乘就行。', pinyin: 'Zài xià yí zhàn huànchéng jiù xíng.', meaning: 'Đổi tàu ở ga tiếp theo là được.', reply: { hanzi: '谢谢！这次我不睡了！', pinyin: 'Xièxie! Zhè cì wǒ bú shuì le!', meaning: 'Cảm ơn! Lần này mình không ngủ nữa!' } },
          { hanzi: '橙子换苹果？我不换。', pinyin: 'Chéngzi huàn píngguǒ? Wǒ bú huàn.', meaning: 'Đổi cam lấy táo à? Mình không đổi.', reply: { hanzi: '是换乘，不是换橙子！', pinyin: 'Shì huànchéng, bú shì huàn chéngzi!', meaning: 'Là đổi tàu, không phải đổi cam!' } },
          { hanzi: '机场里有很多飞机。', pinyin: 'Jīchǎng li yǒu hěn duō fēijī.', meaning: 'Trong sân bay có nhiều máy bay lắm.', reply: { hanzi: '我知道！可是怎么去呢？', pinyin: 'Wǒ zhīdào! Kěshì zěnme qù ne?', meaning: 'Mình biết mà! Nhưng đi thế nào cơ?' } }
        ]
      },
      {
        who: { emoji: '👮', hanzi: '站长', pinyin: 'zhànzhǎng', meaning: 'chú trưởng ga' },
        say: { hanzi: '到站了！你要从哪个口出去？', pinyin: 'Dào zhàn le! Nǐ yào cóng nǎge kǒu chūqù?', meaning: 'Tới ga rồi! Cháu ra bằng cửa số mấy?' },
        options: [
          { hanzi: '从三号口出去，谢谢！', pinyin: 'Cóng sān hào kǒu chūqù, xièxie!', meaning: 'Cháu ra cửa số ba, cháu cảm ơn!', reply: { hanzi: '往左走！这张地铁图给你。', pinyin: 'Wǎng zuǒ zǒu! Zhè zhāng dìtiětú gěi nǐ.', meaning: 'Rẽ trái nhé! Cho cháu tấm bản đồ tàu này.' } },
          { hanzi: '我一口就能吃完！', pinyin: 'Wǒ yì kǒu jiù néng chīwán!', meaning: 'Cháu ăn một miếng là hết!', reply: { hanzi: '是出口！你是不是饿了？', pinyin: 'Shì chūkǒu! Nǐ shì bu shì è le?', meaning: 'Là cửa ra! Có phải cháu đói rồi không?' } },
          { hanzi: '我还没进站呢。', pinyin: 'Wǒ hái méi jìn zhàn ne.', meaning: 'Cháu đã vào ga đâu.', reply: { hanzi: '那你现在站在哪儿啊？', pinyin: 'Nà nǐ xiànzài zhàn zài nǎr a?', meaning: 'Thế giờ cháu đang đứng ở đâu?' } }
        ]
      }
    ],
    souvenir: { emoji: '🗺️', hanzi: '地铁图', pinyin: 'dìtiětú', meaning: 'bản đồ tàu điện' }
  },
  {
    key: 'cafe',
    level: 'HSK3',
    emoji: '☕',
    hanzi: '咖啡馆',
    pinyin: 'kāfēiguǎn',
    meaning: 'Quán cà phê',
    sky: 'indoor',
    decor: ['☕', '🍰', '🥐', '📖', '🌿'],
    intro: 'Mưa lất phất, gấu ghé quán cà phê. Ai cũng tưởng gấu thức đêm vì đôi mắt thâm!',
    scenes: [
      {
        who: { emoji: '🦊', hanzi: '店员', pinyin: 'diànyuán', meaning: 'cáo phục vụ' },
        say: { hanzi: '你的黑眼圈这么重，没睡好吗？', pinyin: 'Nǐ de hēiyǎnquān zhème zhòng, méi shuìhǎo ma?', meaning: 'Quầng mắt bạn thâm thế, ngủ không ngon à?' },
        options: [
          { hanzi: '不是，我从小就这样。', pinyin: 'Bú shì, wǒ cóngxiǎo jiù zhèyàng.', meaning: 'Không phải, từ bé mình đã thế rồi.', reply: { hanzi: '哦，原来是熊猫！真酷！', pinyin: 'Ò, yuánlái shì xióngmāo! Zhēn kù!', meaning: 'Ồ, hoá ra là gấu trúc! Ngầu ghê!' } },
          { hanzi: '睡好了，我还没醒呢。', pinyin: 'Shuìhǎo le, wǒ hái méi xǐng ne.', meaning: 'Ngủ ngon rồi, mình vẫn chưa tỉnh.', reply: { hanzi: '那现在是谁在说话？', pinyin: 'Nà xiànzài shì shéi zài shuōhuà?', meaning: 'Thế ai đang nói chuyện đây?' } },
          { hanzi: '我的眼镜在桌子上。', pinyin: 'Wǒ de yǎnjìng zài zhuōzi shang.', meaning: 'Kính của mình ở trên bàn.', reply: { hanzi: '是眼圈，不是眼镜！', pinyin: 'Shì yǎnquān, bú shì yǎnjìng!', meaning: 'Là quầng mắt, không phải mắt kính!' } }
        ]
      },
      {
        who: { emoji: '🐿️', hanzi: '咖啡师', pinyin: 'kāfēishī', meaning: 'sóc pha chế' },
        say: { hanzi: '你的咖啡要加糖还是加奶？', pinyin: 'Nǐ de kāfēi yào jiā táng háishi jiā nǎi?', meaning: 'Cà phê của bạn thêm đường hay thêm sữa?' },
        options: [
          { hanzi: '多加点儿奶，不要糖。', pinyin: 'Duō jiā diǎnr nǎi, bú yào táng.', meaning: 'Cho nhiều sữa chút, không lấy đường.', reply: { hanzi: '好！又黑又白，跟你一样！', pinyin: 'Hǎo! Yòu hēi yòu bái, gēn nǐ yíyàng!', meaning: 'Được! Vừa đen vừa trắng, y như bạn!' } },
          { hanzi: '加油！你一定可以的！', pinyin: 'Jiāyóu! Nǐ yídìng kěyǐ de!', meaning: 'Cố lên! Bạn nhất định làm được!', reply: { hanzi: '谢谢！可是咖啡不能加油！', pinyin: 'Xièxie! Kěshì kāfēi bù néng jiā yóu!', meaning: 'Cảm ơn! Nhưng cà phê không thêm dầu được!' } },
          { hanzi: '奶奶今天不在家。', pinyin: 'Nǎinai jīntiān bú zài jiā.', meaning: 'Hôm nay bà không có nhà.', reply: { hanzi: '是牛奶，不是奶奶！', pinyin: 'Shì niúnǎi, bú shì nǎinai!', meaning: 'Là sữa bò, không phải bà nội!' } }
        ]
      },
      {
        who: { emoji: '🦥', hanzi: '树懒', pinyin: 'shùlǎn', meaning: 'lười' },
        say: { hanzi: '我喝了三杯，还是困，怎么办？', pinyin: 'Wǒ hēle sān bēi, háishi kùn, zěnme bàn?', meaning: 'Mình uống ba cốc rồi vẫn buồn ngủ, làm sao đây?' },
        options: [
          { hanzi: '那你回家睡一觉吧。', pinyin: 'Nà nǐ huí jiā shuì yí jiào ba.', meaning: 'Vậy bạn về nhà ngủ một giấc đi.', reply: { hanzi: '好……我明年……就能到家……', pinyin: 'Hǎo…… Wǒ míngnián…… jiù néng dào jiā……', meaning: 'Ừ... sang năm... là mình về tới nhà...' } },
          { hanzi: '有困难，就去找警察。', pinyin: 'Yǒu kùnnan, jiù qù zhǎo jǐngchá.', meaning: 'Gặp khó khăn thì đi tìm cảnh sát.', reply: { hanzi: '我是困……不是有困难……', pinyin: 'Wǒ shì kùn…… bú shì yǒu kùnnan……', meaning: 'Mình buồn ngủ... chứ có gặp khó đâu...' } },
          { hanzi: '三杯一共六十块。', pinyin: 'Sān bēi yígòng liùshí kuài.', meaning: 'Ba cốc hết sáu mươi tệ.', reply: { hanzi: '钱……我早就……付过了……', pinyin: 'Qián…… wǒ zǎo jiù…… fùguo le……', meaning: 'Tiền... mình trả... từ lâu rồi...' } }
        ]
      },
      {
        who: { emoji: '👩‍💻', hanzi: '大学生', pinyin: 'dàxuéshēng', meaning: 'chị sinh viên' },
        say: { hanzi: '我想上网，你知道这儿的密码吗？', pinyin: 'Wǒ xiǎng shàngwǎng, nǐ zhīdào zhèr de mìmǎ ma?', meaning: 'Mình muốn lên mạng, bạn biết mật khẩu ở đây không?' },
        options: [
          { hanzi: '知道，是八个八。', pinyin: 'Zhīdào, shì bā gè bā.', meaning: 'Biết, là tám số tám.', reply: { hanzi: '能上网了！你帮了大忙！', pinyin: 'Néng shàngwǎng le! Nǐ bāngle dà máng!', meaning: 'Vào mạng được rồi! Bạn giúp mình nhiều quá!' } },
          { hanzi: '我不会用网抓鱼。', pinyin: 'Wǒ bú huì yòng wǎng zhuā yú.', meaning: 'Mình không biết dùng lưới bắt cá.', reply: { hanzi: '是上网，不是抓鱼！', pinyin: 'Shì shàngwǎng, bú shì zhuā yú!', meaning: 'Là lên mạng, không phải bắt cá!' } },
          { hanzi: '知道，我一米二。', pinyin: 'Zhīdào, wǒ yì mǐ èr.', meaning: 'Biết, mình cao một mét hai.', reply: { hanzi: '我问的是密码，不是几米！', pinyin: 'Wǒ wèn de shì mìmǎ, bú shì jǐ mǐ!', meaning: 'Mình hỏi mật khẩu, đâu hỏi mấy mét!' } }
        ]
      },
      {
        who: { emoji: '🐱', hanzi: '猫老板', pinyin: 'māo lǎobǎn', meaning: 'mèo chủ quán' },
        say: { hanzi: '我在咖啡上画了你，画得像吗？', pinyin: 'Wǒ zài kāfēi shang huàle nǐ, huà de xiàng ma?', meaning: 'Mình vẽ bạn lên cà phê này, giống không?' },
        options: [
          { hanzi: '太像了，我舍不得喝！', pinyin: 'Tài xiàng le, wǒ shěbude hē!', meaning: 'Giống quá, mình chẳng nỡ uống nữa!', reply: { hanzi: '哈哈！这个杯子送给你。', pinyin: 'Hāhā! Zhège bēizi sòng gěi nǐ.', meaning: 'Haha! Tặng bạn chiếc cốc này.' } },
          { hanzi: '大象在动物园里。', pinyin: 'Dàxiàng zài dòngwùyuán li.', meaning: 'Voi ở trong sở thú.', reply: { hanzi: '是像不像，不是大象！', pinyin: 'Shì xiàng bu xiàng, bú shì dàxiàng!', meaning: 'Là giống hay không, không phải con voi!' } },
          { hanzi: '我不会画，你来画吧。', pinyin: 'Wǒ bú huì huà, nǐ lái huà ba.', meaning: 'Mình không biết vẽ, bạn vẽ đi.', reply: { hanzi: '我已经画完了，你看啊！', pinyin: 'Wǒ yǐjīng huàwán le, nǐ kàn a!', meaning: 'Mình vẽ xong rồi mà, bạn nhìn đi!' } }
        ]
      }
    ],
    souvenir: { emoji: '☕', hanzi: '咖啡杯', pinyin: 'kāfēibēi', meaning: 'cốc cà phê' }
  },
  {
    key: 'museum',
    level: 'HSK3',
    emoji: '🏛️',
    hanzi: '博物馆',
    pinyin: 'bówùguǎn',
    meaning: 'Bảo tàng',
    sky: 'indoor',
    decor: ['🏺', '🖼️', '🏛️', '📜', '🦴'],
    intro: 'Bảo tàng yên tĩnh quá. Gấu đứng im một chút là bị tưởng nhầm thành đồ trưng bày!',
    scenes: [
      {
        who: { emoji: '🐰', hanzi: '检票员', pinyin: 'jiǎnpiàoyuán', meaning: 'thỏ soát vé' },
        say: { hanzi: '请进！里面的东西不能摸，明白吗？', pinyin: 'Qǐng jìn! Lǐmiàn de dōngxi bù néng mō, míngbai ma?', meaning: 'Mời vào! Đồ bên trong không được sờ, bạn rõ chưa?' },
        options: [
          { hanzi: '明白，我只看不摸。', pinyin: 'Míngbai, wǒ zhǐ kàn bù mō.', meaning: 'Rõ rồi, mình chỉ xem, không sờ.', reply: { hanzi: '真乖！祝你玩得开心！', pinyin: 'Zhēn guāi! Zhù nǐ wán de kāixīn!', meaning: 'Ngoan quá! Chúc bạn chơi vui!' } },
          { hanzi: '明白，我先摸哪个？', pinyin: 'Míngbai, wǒ xiān mō nǎge?', meaning: 'Rõ rồi, mình sờ cái nào trước?', reply: { hanzi: '哪个都不能摸啊！', pinyin: 'Nǎge dōu bù néng mō a!', meaning: 'Cái nào cũng không được sờ!' } },
          { hanzi: '东边和西边都有门。', pinyin: 'Dōngbian hé xībian dōu yǒu mén.', meaning: 'Phía đông với phía tây đều có cửa.', reply: { hanzi: '是东西，不是东边西边！', pinyin: 'Shì dōngxi, bú shì dōngbian xībian!', meaning: 'Là đồ đạc, không phải đông với tây!' } }
        ]
      },
      {
        who: { emoji: '👧', hanzi: '小学生', pinyin: 'xiǎoxuéshēng', meaning: 'bạn học sinh nhỏ' },
        say: { hanzi: '咦，这只熊猫是真的还是假的？', pinyin: 'Yí, zhè zhī xióngmāo shì zhēn de háishi jiǎ de?', meaning: 'Ơ, con gấu trúc này là thật hay giả?' },
        options: [
          { hanzi: '真的，你看我会动！', pinyin: 'Zhēn de, nǐ kàn wǒ huì dòng!', meaning: 'Thật mà, xem mình cử động được này!', reply: { hanzi: '哇，它说话了！老师快看！', pinyin: 'Wa, tā shuōhuà le! Lǎoshī kuài kàn!', meaning: 'Oa, nó nói kìa! Cô ơi xem này!' } },
          { hanzi: '我明天开始放假。', pinyin: 'Wǒ míngtiān kāishǐ fàngjià.', meaning: 'Mai mình bắt đầu nghỉ lễ.', reply: { hanzi: '是真假，不是放假！', pinyin: 'Shì zhēnjiǎ, bú shì fàngjià!', meaning: 'Là thật giả, không phải nghỉ lễ!' } },
          { hanzi: '真便宜，买两只吧！', pinyin: 'Zhēn piányi, mǎi liǎng zhī ba!', meaning: 'Rẻ thật, mua hai con đi!', reply: { hanzi: '博物馆里的东西不卖啊！', pinyin: 'Bówùguǎn li de dōngxi bú mài a!', meaning: 'Đồ trong bảo tàng đâu có bán!' } }
        ]
      },
      {
        who: { emoji: '🦕', hanzi: '恐龙', pinyin: 'kǒnglóng', meaning: 'khủng long cổ dài' },
        say: { hanzi: '别害怕！你知道我以前吃什么吗？', pinyin: 'Bié hàipà! Nǐ zhīdào wǒ yǐqián chī shénme ma?', meaning: 'Đừng sợ! Bạn biết ngày xưa mình ăn gì không?' },
        options: [
          { hanzi: '知道，你只吃植物。', pinyin: 'Zhīdào, nǐ zhǐ chī zhíwù.', meaning: 'Biết, bạn chỉ ăn thực vật.', reply: { hanzi: '对！我们都不爱吃肉！', pinyin: 'Duì! Wǒmen dōu bú ài chī ròu!', meaning: 'Đúng rồi! Bọn mình đều chẳng mê thịt!' } },
          { hanzi: '你昨天吃了三个面包。', pinyin: 'Nǐ zuótiān chīle sān gè miànbāo.', meaning: 'Hôm qua bạn ăn ba cái bánh mì.', reply: { hanzi: '我几千万年没吃饭了！', pinyin: 'Wǒ jǐ qiānwàn nián méi chī fàn le!', meaning: 'Mấy chục triệu năm rồi mình chưa ăn gì!' } },
          { hanzi: '以前我不知道你家。', pinyin: 'Yǐqián wǒ bù zhīdào nǐ jiā.', meaning: 'Trước đây mình không biết nhà bạn.', reply: { hanzi: '这儿就是我家！那我吃什么？', pinyin: 'Zhèr jiù shì wǒ jiā! Nà wǒ chī shénme?', meaning: 'Đây là nhà mình! Thế mình ăn gì nào?' } }
        ]
      },
      {
        who: { emoji: '👩‍🏫', hanzi: '讲解员', pinyin: 'jiǎngjiěyuán', meaning: 'cô thuyết minh' },
        say: { hanzi: '这个碗比你爷爷还老！你猜它多少岁？', pinyin: 'Zhège wǎn bǐ nǐ yéye hái lǎo! Nǐ cāi tā duōshao suì?', meaning: 'Cái bát này già hơn cả ông cháu! Đoán xem mấy tuổi?' },
        options: [
          { hanzi: '我猜它有一千多岁！', pinyin: 'Wǒ cāi tā yǒu yìqiān duō suì!', meaning: 'Cháu đoán nó hơn một nghìn tuổi!', reply: { hanzi: '真聪明！它是唐朝的碗。', pinyin: 'Zhēn cōngming! Tā shì Tángcháo de wǎn.', meaning: 'Thông minh quá! Nó là bát thời Đường.' } },
          { hanzi: '我爷爷今年八十岁。', pinyin: 'Wǒ yéye jīnnián bāshí suì.', meaning: 'Ông cháu năm nay tám mươi ạ.', reply: { hanzi: '我问碗，没问你爷爷！', pinyin: 'Wǒ wèn wǎn, méi wèn nǐ yéye!', meaning: 'Cô hỏi cái bát, có hỏi ông cháu đâu!' } },
          { hanzi: '一碗不够，我要两碗。', pinyin: 'Yì wǎn bú gòu, wǒ yào liǎng wǎn.', meaning: 'Một bát không đủ, cháu muốn hai bát.', reply: { hanzi: '这个碗不能用来吃饭啊！', pinyin: 'Zhège wǎn bù néng yònglái chī fàn a!', meaning: 'Bát này đâu dùng để ăn cơm được!' } }
        ]
      },
      {
        who: { emoji: '💂', hanzi: '保安', pinyin: 'bǎo\'ān', meaning: 'chú bảo vệ' },
        say: { hanzi: '要关门了！你怎么还站着不动？', pinyin: 'Yào guānmén le! Nǐ zěnme hái zhànzhe bú dòng?', meaning: 'Sắp đóng cửa rồi! Sao cháu còn đứng im thế?' },
        options: [
          { hanzi: '我在学兵马俑呢！', pinyin: 'Wǒ zài xué bīngmǎyǒng ne!', meaning: 'Cháu đang bắt chước tượng binh mã ạ!', reply: { hanzi: '真像！这个小兵马俑送你。', pinyin: 'Zhēn xiàng! Zhège xiǎo bīngmǎyǒng sòng nǐ.', meaning: 'Giống ghê! Tặng cháu tượng binh mã nhỏ này.' } },
          { hanzi: '好，我去把门打开。', pinyin: 'Hǎo, wǒ qù bǎ mén dǎkāi.', meaning: 'Vâng, để cháu đi mở cửa ra.', reply: { hanzi: '不是开门，是关门！', pinyin: 'Bú shì kāimén, shì guānmén!', meaning: 'Không phải mở cửa, là đóng cửa!' } },
          { hanzi: '因为门比我高得多。', pinyin: 'Yīnwèi mén bǐ wǒ gāo de duō.', meaning: 'Vì cái cửa cao hơn cháu nhiều.', reply: { hanzi: '门高，你也能走出去啊！', pinyin: 'Mén gāo, nǐ yě néng zǒu chūqù a!', meaning: 'Cửa cao thì cháu vẫn đi ra được mà!' } }
        ]
      }
    ],
    souvenir: { emoji: '🗿', hanzi: '兵马俑', pinyin: 'bīngmǎyǒng', meaning: 'tượng binh mã tí hon' }
  },
  {
    key: 'gym',
    level: 'HSK3',
    emoji: '🏋️',
    hanzi: '健身房',
    pinyin: 'jiànshēnfáng',
    meaning: 'Phòng tập gym',
    sky: 'indoor',
    decor: ['🏋️', '🥊', '🚴', '💪', '🧘'],
    intro: 'Gấu quyết tâm tập thể dục! Nhưng mới bước vào cửa đã thấy hơi mệt rồi...',
    scenes: [
      {
        who: { emoji: '🦍', hanzi: '教练', pinyin: 'jiàoliàn', meaning: 'huấn luyện viên khỉ đột' },
        say: { hanzi: '欢迎！你为什么想来健身？', pinyin: 'Huānyíng! Nǐ wèi shénme xiǎng lái jiànshēn?', meaning: 'Chào mừng! Vì sao bạn muốn tập gym?' },
        options: [
          { hanzi: '我想让身体更健康。', pinyin: 'Wǒ xiǎng ràng shēntǐ gèng jiànkāng.', meaning: 'Mình muốn cơ thể khoẻ hơn.', reply: { hanzi: '很好！那我们开始吧！', pinyin: 'Hěn hǎo! Nà wǒmen kāishǐ ba!', meaning: 'Tốt lắm! Vậy mình bắt đầu nào!' } },
          { hanzi: '我想来买两条鱼。', pinyin: 'Wǒ xiǎng lái mǎi liǎng tiáo yú.', meaning: 'Mình muốn tới mua hai con cá.', reply: { hanzi: '健身房不卖鱼啊！', pinyin: 'Jiànshēnfáng bú mài yú a!', meaning: 'Phòng gym đâu có bán cá!' } },
          { hanzi: '我不想来，我想去。', pinyin: 'Wǒ bù xiǎng lái, wǒ xiǎng qù.', meaning: 'Mình không muốn tới, mình muốn đi.', reply: { hanzi: '来都来了，别走啊！', pinyin: 'Lái dōu lái le, bié zǒu a!', meaning: 'Đã tới rồi thì đừng đi chứ!' } }
        ]
      },
      {
        who: { emoji: '🐢', hanzi: '乌龟', pinyin: 'wūguī', meaning: 'rùa chạy bộ' },
        say: { hanzi: '我跑了一个小时，怎么还在这儿？', pinyin: 'Wǒ pǎole yí gè xiǎoshí, zěnme hái zài zhèr?', meaning: 'Mình chạy cả tiếng rồi, sao vẫn ở đây nhỉ?' },
        options: [
          { hanzi: '因为你在跑步机上啊！', pinyin: 'Yīnwèi nǐ zài pǎobùjī shang a!', meaning: 'Vì bạn đang trên máy chạy bộ mà!', reply: { hanzi: '难怪那棵树一直没动！', pinyin: 'Nánguài nà kē shù yìzhí méi dòng!', meaning: 'Hèn gì cái cây kia cứ đứng yên mãi!' } },
          { hanzi: '一个小时有六十分钟。', pinyin: 'Yí gè xiǎoshí yǒu liùshí fēnzhōng.', meaning: 'Một tiếng có sáu mươi phút.', reply: { hanzi: '对，可是我没上数学课！', pinyin: 'Duì, kěshì wǒ méi shàng shùxué kè!', meaning: 'Đúng, nhưng mình có học toán đâu!' } },
          { hanzi: '因为你跑得太远了。', pinyin: 'Yīnwèi nǐ pǎo de tài yuǎn le.', meaning: 'Vì bạn chạy xa quá rồi.', reply: { hanzi: '太远了？我还在门口呢！', pinyin: 'Tài yuǎn le? Wǒ hái zài ménkǒu ne!', meaning: 'Xa á? Mình vẫn ở ngay cửa đây này!' } }
        ]
      },
      {
        who: { emoji: '🐜', hanzi: '蚂蚁', pinyin: 'mǎyǐ', meaning: 'kiến lực sĩ' },
        say: { hanzi: '我能举起一块糖！你能举多少公斤？', pinyin: 'Wǒ néng jǔqǐ yí kuài táng! Nǐ néng jǔ duōshao gōngjīn?', meaning: 'Mình nâng được một viên kẹo! Bạn nâng được mấy cân?' },
        options: [
          { hanzi: '我能举二十公斤。', pinyin: 'Wǒ néng jǔ èrshí gōngjīn.', meaning: 'Mình nâng được hai mươi cân.', reply: { hanzi: '哇！那是多少块糖啊？', pinyin: 'Wa! Nà shì duōshao kuài táng a?', meaning: 'Oa! Thế là bao nhiêu viên kẹo nhỉ?' } },
          { hanzi: '我上课的时候常举手。', pinyin: 'Wǒ shàngkè de shíhou cháng jǔ shǒu.', meaning: 'Trong lớp mình hay giơ tay lắm.', reply: { hanzi: '举手太容易了，不算！', pinyin: 'Jǔ shǒu tài róngyì le, bú suàn!', meaning: 'Giơ tay dễ quá, không tính!' } },
          { hanzi: '我买了三公斤苹果。', pinyin: 'Wǒ mǎile sān gōngjīn píngguǒ.', meaning: 'Mình mua ba cân táo.', reply: { hanzi: '买苹果不是运动啊！', pinyin: 'Mǎi píngguǒ bú shì yùndòng a!', meaning: 'Mua táo đâu phải tập thể thao!' } }
        ]
      },
      {
        who: { emoji: '🦩', hanzi: '瑜伽老师', pinyin: 'yújiā lǎoshī', meaning: 'cô giáo yoga hồng hạc' },
        say: { hanzi: '跟我学，用一条腿站，站得住吗？', pinyin: 'Gēn wǒ xué, yòng yì tiáo tuǐ zhàn, zhàn de zhù ma?', meaning: 'Làm theo cô, đứng một chân, đứng vững không?' },
        options: [
          { hanzi: '站不住，我要倒了！', pinyin: 'Zhàn bu zhù, wǒ yào dǎo le!', meaning: 'Không vững, em sắp ngã rồi!', reply: { hanzi: '别怕，先扶着墙站！', pinyin: 'Bié pà, xiān fúzhe qiáng zhàn!', meaning: 'Đừng sợ, vịn tường mà đứng đã!' } },
          { hanzi: '我住在三楼。', pinyin: 'Wǒ zhù zài sān lóu.', meaning: 'Em ở tầng ba.', reply: { hanzi: '是站得住，不是住哪儿！', pinyin: 'Shì zhàn de zhù, bú shì zhù nǎr!', meaning: 'Là đứng vững, đâu phải ở đâu!' } },
          { hanzi: '车站离这儿不远。', pinyin: 'Chēzhàn lí zhèr bù yuǎn.', meaning: 'Bến xe cách đây không xa.', reply: { hanzi: '别去车站，先站好！', pinyin: 'Bié qù chēzhàn, xiān zhànhǎo!', meaning: 'Đừng ra bến xe, đứng cho vững đã!' } }
        ]
      },
      {
        who: { emoji: '🐮', hanzi: '前台', pinyin: 'qiántái', meaning: 'bò lễ tân' },
        say: { hanzi: '练得真认真！明天你还来不来？', pinyin: 'Liàn de zhēn rènzhēn! Míngtiān nǐ hái lái bu lái?', meaning: 'Tập chăm quá! Mai bạn có tới nữa không?' },
        options: [
          { hanzi: '来！我越练越喜欢！', pinyin: 'Lái! Wǒ yuè liàn yuè xǐhuan!', meaning: 'Tới chứ! Mình càng tập càng thích!', reply: { hanzi: '好样的！这块奖牌送给你。', pinyin: 'Hǎoyàng de! Zhè kuài jiǎngpái sòng gěi nǐ.', meaning: 'Giỏi lắm! Tặng bạn tấm huy chương này.' } },
          { hanzi: '来，我们昨天见！', pinyin: 'Lái, wǒmen zuótiān jiàn!', meaning: 'Tới chứ, hẹn hôm qua gặp nhé!', reply: { hanzi: '昨天已经过去了啊！', pinyin: 'Zuótiān yǐjīng guòqù le a!', meaning: 'Hôm qua trôi qua mất rồi mà!' } },
          { hanzi: '我是从四川来的。', pinyin: 'Wǒ shì cóng Sìchuān lái de.', meaning: 'Mình đến từ Tứ Xuyên.', reply: { hanzi: '我问来不来，没问从哪儿来！', pinyin: 'Wǒ wèn lái bu lái, méi wèn cóng nǎr lái!', meaning: 'Mình hỏi có tới không, đâu hỏi từ đâu tới!' } }
        ]
      }
    ],
    souvenir: { emoji: '🏅', hanzi: '奖牌', pinyin: 'jiǎngpái', meaning: 'huy chương chăm chỉ' }
  },
  {
    key: 'flowershop',
    level: 'HSK3',
    emoji: '💐',
    hanzi: '花店',
    pinyin: 'huādiàn',
    meaning: 'Tiệm hoa',
    sky: 'day',
    decor: ['💐', '🌹', '🌷', '🌻', '🌿'],
    intro: 'Sắp tới sinh nhật mẹ, gấu ghé tiệm hoa chọn một bó thật đẹp.',
    scenes: [
      {
        who: { emoji: '👩‍🌾', hanzi: '花店阿姨', pinyin: 'huādiàn āyí', meaning: 'cô bán hoa' },
        say: { hanzi: '你好！你买花想送给谁？', pinyin: 'Nǐ hǎo! Nǐ mǎi huā xiǎng sòng gěi shéi?', meaning: 'Chào cháu! Cháu mua hoa tặng ai thế?' },
        options: [
          { hanzi: '送给妈妈，她快过生日了。', pinyin: 'Sòng gěi māma, tā kuài guò shēngrì le.', meaning: 'Tặng mẹ ạ, sắp sinh nhật mẹ cháu.', reply: { hanzi: '妈妈一定会很高兴！', pinyin: 'Māma yídìng huì hěn gāoxìng!', meaning: 'Mẹ cháu chắc chắn sẽ vui lắm!' } },
          { hanzi: '我花了很多时间。', pinyin: 'Wǒ huāle hěn duō shíjiān.', meaning: 'Cháu tốn nhiều thời gian lắm.', reply: { hanzi: '是买花，不是花时间！', pinyin: 'Shì mǎi huā, bú shì huā shíjiān!', meaning: 'Là mua hoa, không phải tốn thời gian!' } },
          { hanzi: '谁送我，我就跟谁走。', pinyin: 'Shéi sòng wǒ, wǒ jiù gēn shéi zǒu.', meaning: 'Ai đưa cháu về thì cháu đi với người đó.', reply: { hanzi: '不能随便跟别人走啊！', pinyin: 'Bù néng suíbiàn gēn biérén zǒu a!', meaning: 'Không được tuỳ tiện đi theo người khác đâu!' } }
        ]
      },
      {
        who: { emoji: '🐝', hanzi: '小蜜蜂', pinyin: 'xiǎo mìfēng', meaning: 'ong nhỏ' },
        say: { hanzi: '你闻一闻，哪种花最香？', pinyin: 'Nǐ wén yi wén, nǎ zhǒng huā zuì xiāng?', meaning: 'Bạn ngửi thử xem, loại hoa nào thơm nhất?' },
        options: [
          { hanzi: '我觉得白色的最香。', pinyin: 'Wǒ juéde báisè de zuì xiāng.', meaning: 'Mình thấy loại màu trắng thơm nhất.', reply: { hanzi: '你的鼻子跟我的一样好！', pinyin: 'Nǐ de bízi gēn wǒ de yíyàng hǎo!', meaning: 'Mũi bạn thính y như mình!' } },
          { hanzi: '我没有什么要问。', pinyin: 'Wǒ méiyǒu shénme yào wèn.', meaning: 'Mình không có gì muốn hỏi.', reply: { hanzi: '是闻一闻，不是问一问！', pinyin: 'Shì wén yi wén, bú shì wèn yi wèn!', meaning: 'Là ngửi thử, không phải hỏi thử!' } },
          { hanzi: '香蕉没有苹果大。', pinyin: 'Xiāngjiāo méiyǒu píngguǒ dà.', meaning: 'Chuối không to bằng táo.', reply: { hanzi: '这里只有花，没有香蕉！', pinyin: 'Zhèlǐ zhǐ yǒu huā, méiyǒu xiāngjiāo!', meaning: 'Ở đây chỉ có hoa, không có chuối!' } }
        ]
      },
      {
        who: { emoji: '🐛', hanzi: '毛毛虫', pinyin: 'máomaochóng', meaning: 'sâu róm' },
        say: { hanzi: '你的竹叶真多，能分我一半吗？', pinyin: 'Nǐ de zhúyè zhēn duō, néng fēn wǒ yíbàn ma?', meaning: 'Bạn nhiều lá trúc thế, chia mình một nửa được không?' },
        options: [
          { hanzi: '可以，大的那一半给你。', pinyin: 'Kěyǐ, dà de nà yíbàn gěi nǐ.', meaning: 'Được, nửa to hơn cho bạn.', reply: { hanzi: '你真好！我要吃三个月！', pinyin: 'Nǐ zhēn hǎo! Wǒ yào chī sān gè yuè!', meaning: 'Bạn tốt quá! Mình ăn được ba tháng!' } },
          { hanzi: '我只考了五十分。', pinyin: 'Wǒ zhǐ kǎole wǔshí fēn.', meaning: 'Mình thi được có năm mươi điểm.', reply: { hanzi: '没关系，下次努力！叶子呢？', pinyin: 'Méi guānxi, xià cì nǔlì! Yèzi ne?', meaning: 'Không sao, lần sau cố lên! Còn lá đâu?' } },
          { hanzi: '现在是八点半。', pinyin: 'Xiànzài shì bā diǎn bàn.', meaning: 'Bây giờ là tám rưỡi.', reply: { hanzi: '我要一半，没问几点半！', pinyin: 'Wǒ yào yíbàn, méi wèn jǐ diǎn bàn!', meaning: 'Mình xin một nửa, có hỏi mấy rưỡi đâu!' } }
        ]
      },
      {
        who: { emoji: '🌵', hanzi: '仙人掌', pinyin: 'xiānrénzhǎng', meaning: 'xương rồng' },
        say: { hanzi: '别抱我！你知道我多久喝一次水吗？', pinyin: 'Bié bào wǒ! Nǐ zhīdào wǒ duō jiǔ hē yí cì shuǐ ma?', meaning: 'Đừng ôm mình! Bạn biết bao lâu mình uống nước một lần không?' },
        options: [
          { hanzi: '半个月一次就够了吧？', pinyin: 'Bàn gè yuè yí cì jiù gòu le ba?', meaning: 'Nửa tháng một lần là đủ nhỉ?', reply: { hanzi: '对！喝多了我会生病！', pinyin: 'Duì! Hēduō le wǒ huì shēngbìng!', meaning: 'Đúng! Uống nhiều là mình ốm đấy!' } },
          { hanzi: '我一天要喝三杯茶。', pinyin: 'Wǒ yì tiān yào hē sān bēi chá.', meaning: 'Mình một ngày uống ba cốc trà.', reply: { hanzi: '我说的是我，不是你！', pinyin: 'Wǒ shuō de shì wǒ, bú shì nǐ!', meaning: 'Mình nói mình cơ, không phải bạn!' } },
          { hanzi: '你昨天才九岁。', pinyin: 'Nǐ zuótiān cái jiǔ suì.', meaning: 'Hôm qua bạn mới chín tuổi.', reply: { hanzi: '我问的是多久，不是九岁！', pinyin: 'Wǒ wèn de shì duō jiǔ, bú shì jiǔ suì!', meaning: 'Mình hỏi bao lâu, không phải chín tuổi!' } }
        ]
      },
      {
        who: { emoji: '🦋', hanzi: '蝴蝶', pinyin: 'húdié', meaning: 'bướm giao hoa' },
        say: { hanzi: '花包好了！你打算怎么带回家？', pinyin: 'Huā bāohǎo le! Nǐ dǎsuàn zěnme dài huí jiā?', meaning: 'Hoa gói xong rồi! Bạn định mang về nhà thế nào?' },
        options: [
          { hanzi: '我抱着花，慢慢走。', pinyin: 'Wǒ bàozhe huā, mànmàn zǒu.', meaning: 'Mình ôm hoa rồi đi từ từ.', reply: { hanzi: '真细心！这包花种子送你。', pinyin: 'Zhēn xìxīn! Zhè bāo huā zhǒngzi sòng nǐ.', meaning: 'Cẩn thận ghê! Tặng bạn gói hạt giống hoa này.' } },
          { hanzi: '包子我已经吃完了。', pinyin: 'Bāozi wǒ yǐjīng chīwán le.', meaning: 'Bánh bao mình ăn hết rồi.', reply: { hanzi: '我包的是花，不是包子！', pinyin: 'Wǒ bāo de shì huā, bú shì bāozi!', meaning: 'Mình gói hoa chứ có gói bánh bao đâu!' } },
          { hanzi: '花会把我带回家。', pinyin: 'Huā huì bǎ wǒ dài huí jiā.', meaning: 'Hoa sẽ mang mình về nhà.', reply: { hanzi: '花没有腿，走不了啊！', pinyin: 'Huā méiyǒu tuǐ, zǒu bu liǎo a!', meaning: 'Hoa không có chân, đi sao được!' } }
        ]
      }
    ],
    souvenir: { emoji: '🌱', hanzi: '花种子', pinyin: 'huā zhǒngzi', meaning: 'gói hạt giống hoa' }
  },
  {
    key: 'petshop',
    level: 'HSK3',
    emoji: '🐾',
    hanzi: '宠物店',
    pinyin: 'chǒngwùdiàn',
    meaning: 'Tiệm thú cưng',
    sky: 'indoor',
    decor: ['🐾', '🦴', '🐟', '🧶', '🏠'],
    intro: 'Tiệm này lạ lắm: thú cưng phỏng vấn để chọn chủ! Gấu hồi hộp bước vào.',
    scenes: [
      {
        who: { emoji: '🐹', hanzi: '仓鼠', pinyin: 'cāngshǔ', meaning: 'chuột hamster thư ký' },
        say: { hanzi: '你好！你是来面试当主人的吗？', pinyin: 'Nǐ hǎo! Nǐ shì lái miànshì dāng zhǔrén de ma?', meaning: 'Chào bạn! Bạn tới phỏng vấn làm chủ à?' },
        options: [
          { hanzi: '对，我准备了一个星期！', pinyin: 'Duì, wǒ zhǔnbèile yí gè xīngqī!', meaning: 'Đúng, mình chuẩn bị cả tuần rồi!', reply: { hanzi: '真认真！请坐，马上开始！', pinyin: 'Zhēn rènzhēn! Qǐng zuò, mǎshàng kāishǐ!', meaning: 'Nghiêm túc ghê! Mời ngồi, bắt đầu ngay đây!' } },
          { hanzi: '好，给我来一碗面。', pinyin: 'Hǎo, gěi wǒ lái yì wǎn miàn.', meaning: 'Được, cho mình một bát mì.', reply: { hanzi: '是面试，不是吃面！', pinyin: 'Shì miànshì, bú shì chī miàn!', meaning: 'Là phỏng vấn, không phải ăn mì!' } },
          { hanzi: '不，我是主人的沙发。', pinyin: 'Bù, wǒ shì zhǔrén de shāfā.', meaning: 'Không, mình là ghế sofa của chủ.', reply: { hanzi: '那我能坐在你身上吗？', pinyin: 'Nà wǒ néng zuò zài nǐ shēnshang ma?', meaning: 'Thế mình ngồi lên bạn được không?' } }
        ]
      },
      {
        who: { emoji: '🐱', hanzi: '小猫', pinyin: 'xiǎomāo', meaning: 'mèo khó tính' },
        say: { hanzi: '第一题：我不理你的时候，你怎么办？', pinyin: 'Dì yī tí: wǒ bù lǐ nǐ de shíhou, nǐ zěnme bàn?', meaning: 'Câu một: lúc mình lơ bạn thì bạn làm sao?' },
        options: [
          { hanzi: '我会安静地等你。', pinyin: 'Wǒ huì ānjìng de děng nǐ.', meaning: 'Mình sẽ im lặng chờ bạn.', reply: { hanzi: '不错，你很了解猫！', pinyin: 'Búcuò, nǐ hěn liǎojiě māo!', meaning: 'Khá đấy, bạn rất hiểu mèo!' } },
          { hanzi: '我上个月刚理过发。', pinyin: 'Wǒ shàng gè yuè gāng lǐguo fà.', meaning: 'Tháng trước mình mới cắt tóc.', reply: { hanzi: '是不理你，不是不理发！', pinyin: 'Shì bù lǐ nǐ, bú shì bù lǐfà!', meaning: 'Là lơ bạn, không phải không cắt tóc!' } },
          { hanzi: '这道题我不会写。', pinyin: 'Zhè dào tí wǒ bú huì xiě.', meaning: 'Câu này mình không biết viết.', reply: { hanzi: '不用写，用嘴说就行！', pinyin: 'Bú yòng xiě, yòng zuǐ shuō jiù xíng!', meaning: 'Không cần viết, nói bằng miệng là được!' } }
        ]
      },
      {
        who: { emoji: '🐶', hanzi: '小狗', pinyin: 'xiǎogǒu', meaning: 'cún hiếu động' },
        say: { hanzi: '第二题：你每天带我散步几次？', pinyin: 'Dì èr tí: nǐ měi tiān dài wǒ sànbù jǐ cì?', meaning: 'Câu hai: mỗi ngày bạn dắt mình đi dạo mấy lần?' },
        options: [
          { hanzi: '早上一次，晚上一次。', pinyin: 'Zǎoshang yí cì, wǎnshang yí cì.', meaning: 'Sáng một lần, tối một lần.', reply: { hanzi: '太棒了！我给你一百分！', pinyin: 'Tài bàng le! Wǒ gěi nǐ yìbǎi fēn!', meaning: 'Tuyệt vời! Mình cho bạn một trăm điểm!' } },
          { hanzi: '我去过两次上海。', pinyin: 'Wǒ qùguo liǎng cì Shànghǎi.', meaning: 'Mình đi Thượng Hải hai lần rồi.', reply: { hanzi: '太远了，在楼下走走就行！', pinyin: 'Tài yuǎn le, zài lóuxià zǒuzou jiù xíng!', meaning: 'Xa quá, đi loanh quanh dưới nhà là được!' } },
          { hanzi: '你带我，我就不用走了。', pinyin: 'Nǐ dài wǒ, wǒ jiù bú yòng zǒu le.', meaning: 'Bạn đưa mình thì mình khỏi phải đi.', reply: { hanzi: '等等，谁是主人啊？', pinyin: 'Děngdeng, shéi shì zhǔrén a?', meaning: 'Khoan, ai mới là chủ đây?' } }
        ]
      },
      {
        who: { emoji: '🦜', hanzi: '鹦鹉', pinyin: 'yīngwǔ', meaning: 'vẹt nhại lời' },
        say: { hanzi: '第三题：我总是学你说话，你生气吗？', pinyin: 'Dì sān tí: wǒ zǒngshì xué nǐ shuōhuà, nǐ shēngqì ma?', meaning: 'Câu ba: mình cứ nhại lời bạn thì bạn có giận không?' },
        options: [
          { hanzi: '不生气，多好玩儿啊！', pinyin: 'Bù shēngqì, duō hǎowánr a!', meaning: 'Không giận, vui thế còn gì!', reply: { hanzi: '多好玩儿啊！多好玩儿啊！', pinyin: 'Duō hǎowánr a! Duō hǎowánr a!', meaning: 'Vui thế còn gì! Vui thế còn gì!' } },
          { hanzi: '天气不错，不冷也不热。', pinyin: 'Tiānqì búcuò, bù lěng yě bú rè.', meaning: 'Thời tiết đẹp, không lạnh cũng không nóng.', reply: { hanzi: '是生气，不是天气！天气！', pinyin: 'Shì shēngqì, bú shì tiānqì! Tiānqì!', meaning: 'Là giận, không phải thời tiết! Thời tiết!' } },
          { hanzi: '生气！我高兴极了！', pinyin: 'Shēngqì! Wǒ gāoxìng jí le!', meaning: 'Giận chứ! Mình vui cực kỳ!', reply: { hanzi: '高兴还生气？奇怪！奇怪！', pinyin: 'Gāoxìng hái shēngqì? Qíguài! Qíguài!', meaning: 'Vui mà còn giận? Lạ ghê! Lạ ghê!' } }
        ]
      },
      {
        who: { emoji: '🐢', hanzi: '乌龟老板', pinyin: 'wūguī lǎobǎn', meaning: 'ông chủ rùa' },
        say: { hanzi: '大家都选了你！你以后会常来吗？', pinyin: 'Dàjiā dōu xuǎnle nǐ! Nǐ yǐhòu huì cháng lái ma?', meaning: 'Cả nhà đều chọn cháu! Sau này cháu có hay tới không?' },
        options: [
          { hanzi: '会，我每个星期都来！', pinyin: 'Huì, wǒ měi gè xīngqī dōu lái!', meaning: 'Có ạ, tuần nào cháu cũng tới!', reply: { hanzi: '说好了！这个小铃铛给你。', pinyin: 'Shuōhǎo le! Zhège xiǎo língdang gěi nǐ.', meaning: 'Hứa rồi nhé! Cho cháu cái chuông nhỏ này.' } },
          { hanzi: '会，我再也不来了。', pinyin: 'Huì, wǒ zài yě bù lái le.', meaning: 'Có ạ, cháu không bao giờ tới nữa.', reply: { hanzi: '来还是不来？我头都晕了！', pinyin: 'Lái háishi bù lái? Wǒ tóu dōu yūn le!', meaning: 'Tới hay không tới? Ông chóng cả mặt!' } },
          { hanzi: '我的手没有你的长。', pinyin: 'Wǒ de shǒu méiyǒu nǐ de cháng.', meaning: 'Tay cháu không dài bằng tay ông.', reply: { hanzi: '是常来，不是长短！', pinyin: 'Shì cháng lái, bú shì chángduǎn!', meaning: 'Là hay tới, không phải dài ngắn!' } }
        ]
      }
    ],
    souvenir: { emoji: '🔔', hanzi: '铃铛', pinyin: 'língdang', meaning: 'chiếc chuông nhỏ' }
  },
  {
    key: 'hotspring',
    level: 'HSK3',
    emoji: '♨️',
    hanzi: '温泉',
    pinyin: 'wēnquán',
    meaning: 'Suối nước nóng',
    sky: 'snow',
    decor: ['♨️', '❄️', '🏔️', '🌲', '🍵'],
    intro: 'Tuyết rơi trắng núi mà suối vẫn bốc khói. Gấu quấn khăn đi ngâm mình!',
    scenes: [
      {
        who: { emoji: '🐵', hanzi: '猴子', pinyin: 'hóuzi', meaning: 'khỉ gác suối' },
        say: { hanzi: '水有四十度，你怕不怕烫？', pinyin: 'Shuǐ yǒu sìshí dù, nǐ pà bu pà tàng?', meaning: 'Nước bốn mươi độ đấy, bạn sợ nóng không?' },
        options: [
          { hanzi: '有点儿怕，我慢慢下去。', pinyin: 'Yǒudiǎnr pà, wǒ mànmàn xiàqù.', meaning: 'Hơi sợ, mình xuống từ từ.', reply: { hanzi: '对，先把脚放进去！', pinyin: 'Duì, xiān bǎ jiǎo fàng jìnqù!', meaning: 'Đúng rồi, cho chân xuống trước đã!' } },
          { hanzi: '四十度？我没发烧啊！', pinyin: 'Sìshí dù? Wǒ méi fāshāo a!', meaning: 'Bốn mươi độ? Mình có sốt đâu!', reply: { hanzi: '是水四十度，不是你！', pinyin: 'Shì shuǐ sìshí dù, bú shì nǐ!', meaning: 'Là nước bốn mươi độ, không phải bạn!' } },
          { hanzi: '我最爱吃糖，越甜越好。', pinyin: 'Wǒ zuì ài chī táng, yuè tián yuè hǎo.', meaning: 'Mình mê kẹo nhất, càng ngọt càng tốt.', reply: { hanzi: '是烫，不是糖！', pinyin: 'Shì tàng, bú shì táng!', meaning: 'Là nóng bỏng, không phải kẹo!' } }
        ]
      },
      {
        who: { emoji: '🐻‍❄️', hanzi: '北极熊', pinyin: 'běijíxióng', meaning: 'gấu Bắc Cực' },
        say: { hanzi: '太热了！我把冰箱搬过来，行吗？', pinyin: 'Tài rè le! Wǒ bǎ bīngxiāng bān guòlái, xíng ma?', meaning: 'Nóng quá! Mình khiêng tủ lạnh tới nhé, được không?' },
        options: [
          { hanzi: '不行，水会变凉的！', pinyin: 'Bùxíng, shuǐ huì biànliáng de!', meaning: 'Không được, nước nguội mất!', reply: { hanzi: '好吧，那我去雪里躺会儿！', pinyin: 'Hǎo ba, nà wǒ qù xuě li tǎng huìr!', meaning: 'Thôi được, vậy mình ra tuyết nằm tí!' } },
          { hanzi: '我的行李在房间里。', pinyin: 'Wǒ de xíngli zài fángjiān li.', meaning: 'Hành lý của mình ở trong phòng.', reply: { hanzi: '我问行不行，没问行李！', pinyin: 'Wǒ wèn xíng bu xíng, méi wèn xíngli!', meaning: 'Mình hỏi được không, có hỏi hành lý đâu!' } },
          { hanzi: '冰箱里的鱼不新鲜。', pinyin: 'Bīngxiāng li de yú bù xīnxiān.', meaning: 'Cá trong tủ lạnh không tươi.', reply: { hanzi: '什么？谁动了我的鱼？', pinyin: 'Shénme? Shéi dòngle wǒ de yú?', meaning: 'Gì cơ? Ai động vào cá của mình?' } }
        ]
      },
      {
        who: { emoji: '🦛', hanzi: '河马', pinyin: 'hémǎ', meaning: 'hà mã' },
        say: { hanzi: '我一坐下，水怎么就变少了？', pinyin: 'Wǒ yí zuòxià, shuǐ zěnme jiù biànshǎo le?', meaning: 'Mình vừa ngồi xuống, sao nước vơi đi thế?' },
        options: [
          { hanzi: '水都被你挤出去了！', pinyin: 'Shuǐ dōu bèi nǐ jǐ chūqù le!', meaning: 'Nước bị bạn đẩy tràn ra hết rồi!', reply: { hanzi: '对不起，我只坐一半吧！', pinyin: 'Duìbuqǐ, wǒ zhǐ zuò yíbàn ba!', meaning: 'Xin lỗi, mình ngồi một nửa thôi vậy!' } },
          { hanzi: '水果都被我吃了。', pinyin: 'Shuǐguǒ dōu bèi wǒ chī le.', meaning: 'Hoa quả mình ăn hết rồi.', reply: { hanzi: '是水，不是水果！', pinyin: 'Shì shuǐ, bú shì shuǐguǒ!', meaning: 'Là nước, không phải hoa quả!' } },
          { hanzi: '因为你一直站着。', pinyin: 'Yīnwèi nǐ yìzhí zhànzhe.', meaning: 'Vì bạn cứ đứng suốt.', reply: { hanzi: '我不是坐着吗？你看看！', pinyin: 'Wǒ bú shì zuòzhe ma? Nǐ kànkan!', meaning: 'Mình đang ngồi mà? Bạn nhìn xem!' } }
        ]
      },
      {
        who: { emoji: '👴', hanzi: '老爷爷', pinyin: 'lǎoyéye', meaning: 'ông cụ' },
        say: { hanzi: '小家伙，你泡了多久了？头晕吗？', pinyin: 'Xiǎojiāhuo, nǐ pàole duō jiǔ le? Tóuyūn ma?', meaning: 'Nhóc ơi, cháu ngâm bao lâu rồi? Chóng mặt không?' },
        options: [
          { hanzi: '半个小时，有点儿晕。', pinyin: 'Bàn gè xiǎoshí, yǒudiǎnr yūn.', meaning: 'Nửa tiếng ạ, cháu hơi chóng mặt.', reply: { hanzi: '快上来，喝杯水休息一下！', pinyin: 'Kuài shànglái, hē bēi shuǐ xiūxi yíxià!', meaning: 'Lên mau, uống cốc nước nghỉ một lát!' } },
          { hanzi: '我泡了一碗方便面。', pinyin: 'Wǒ pàole yì wǎn fāngbiànmiàn.', meaning: 'Cháu úp một bát mì gói.', reply: { hanzi: '在温泉里可不能泡面！', pinyin: 'Zài wēnquán li kě bù néng pào miàn!', meaning: 'Trong suối nóng không được úp mì đâu!' } },
          { hanzi: '我的头比帽子大。', pinyin: 'Wǒ de tóu bǐ màozi dà.', meaning: 'Đầu cháu to hơn cái mũ.', reply: { hanzi: '我问头晕不晕，不是大不大！', pinyin: 'Wǒ wèn tóu yūn bu yūn, bú shì dà bu dà!', meaning: 'Ông hỏi có chóng mặt không, đâu hỏi to không!' } }
        ]
      },
      {
        who: { emoji: '👩', hanzi: '老板娘', pinyin: 'lǎobǎnniáng', meaning: 'cô chủ suối' },
        say: { hanzi: '泡完温泉以后，你感觉怎么样？', pinyin: 'Pàowán wēnquán yǐhòu, nǐ gǎnjué zěnmeyàng?', meaning: 'Ngâm suối nóng xong cháu thấy thế nào?' },
        options: [
          { hanzi: '舒服极了，一点儿也不冷！', pinyin: 'Shūfu jí le, yìdiǎnr yě bù lěng!', meaning: 'Dễ chịu cực kỳ, chẳng lạnh tí nào!', reply: { hanzi: '那就好！这个小木桶送你。', pinyin: 'Nà jiù hǎo! Zhège xiǎo mùtǒng sòng nǐ.', meaning: 'Vậy thì tốt! Tặng cháu cái xô gỗ nhỏ này.' } },
          { hanzi: '以后我想当医生。', pinyin: 'Yǐhòu wǒ xiǎng dāng yīshēng.', meaning: 'Sau này cháu muốn làm bác sĩ.', reply: { hanzi: '真棒！可是我问的是现在！', pinyin: 'Zhēn bàng! Kěshì wǒ wèn de shì xiànzài!', meaning: 'Giỏi quá! Nhưng cô hỏi bây giờ cơ!' } },
          { hanzi: '我还没来温泉呢。', pinyin: 'Wǒ hái méi lái wēnquán ne.', meaning: 'Cháu đã tới suối nóng đâu.', reply: { hanzi: '那你身上的水是哪儿来的？', pinyin: 'Nà nǐ shēnshang de shuǐ shì nǎr lái de?', meaning: 'Thế nước trên người cháu ở đâu ra?' } }
        ]
      }
    ],
    souvenir: { emoji: '🪣', hanzi: '小木桶', pinyin: 'xiǎo mùtǒng', meaning: 'xô gỗ nhỏ' }
  },
  {
    key: 'camping',
    level: 'HSK3',
    emoji: '🏕️',
    hanzi: '露营地',
    pinyin: 'lùyíngdì',
    meaning: 'Khu cắm trại',
    sky: 'night',
    decor: ['⛺', '🌲', '🔥', '🌌', '🌲'],
    intro: 'Đêm cắm trại đầy sao. Bỗng có tiếng kêu: ai đó ăn vụng bánh mì!',
    scenes: [
      {
        who: { emoji: '🦫', hanzi: '河狸', pinyin: 'hélí', meaning: 'hải ly' },
        say: { hanzi: '天黑了，你的帐篷搭好了吗？', pinyin: 'Tiān hēi le, nǐ de zhàngpeng dāhǎo le ma?', meaning: 'Trời tối rồi, bạn dựng lều xong chưa?' },
        options: [
          { hanzi: '还没有，你能帮帮我吗？', pinyin: 'Hái méiyǒu, nǐ néng bāngbang wǒ ma?', meaning: 'Chưa xong, bạn giúp mình được không?', reply: { hanzi: '当然！我最会盖房子了！', pinyin: 'Dāngrán! Wǒ zuì huì gài fángzi le!', meaning: 'Tất nhiên! Mình xây nhà giỏi nhất mà!' } },
          { hanzi: '我是搭朋友的车来的。', pinyin: 'Wǒ shì dā péngyou de chē lái de.', meaning: 'Mình đi nhờ xe bạn tới đây.', reply: { hanzi: '是搭帐篷，不是搭车！', pinyin: 'Shì dā zhàngpeng, bú shì dā chē!', meaning: 'Là dựng lều, không phải đi nhờ xe!' } },
          { hanzi: '天是黑的，我是白的。', pinyin: 'Tiān shì hēi de, wǒ shì bái de.', meaning: 'Trời thì đen, mình thì trắng.', reply: { hanzi: '你也有黑的地方啊！', pinyin: 'Nǐ yě yǒu hēi de dìfang a!', meaning: 'Bạn cũng có chỗ đen mà!' } }
        ]
      },
      {
        who: { emoji: '🦝', hanzi: '浣熊', pinyin: 'huànxióng', meaning: 'gấu mèo' },
        say: { hanzi: '谁把我的面包吃了？是你吗？', pinyin: 'Shéi bǎ wǒ de miànbāo chī le? Shì nǐ ma?', meaning: 'Ai ăn mất bánh mì của mình rồi? Bạn à?' },
        options: [
          { hanzi: '不是我，我只爱吃竹子。', pinyin: 'Bú shì wǒ, wǒ zhǐ ài chī zhúzi.', meaning: 'Không phải mình, mình chỉ mê trúc thôi.', reply: { hanzi: '那小偷是谁呢？帮我找找！', pinyin: 'Nà xiǎotōu shì shéi ne? Bāng wǒ zhǎozhao!', meaning: 'Thế kẻ trộm là ai? Tìm giúp mình với!' } },
          { hanzi: '是我，可是我没吃。', pinyin: 'Shì wǒ, kěshì wǒ méi chī.', meaning: 'Là mình, nhưng mình không ăn.', reply: { hanzi: '到底吃了还是没吃？', pinyin: 'Dàodǐ chīle háishi méi chī?', meaning: 'Rốt cuộc là ăn hay không ăn?' } },
          { hanzi: '面包比蛋糕便宜。', pinyin: 'Miànbāo bǐ dàngāo piányi.', meaning: 'Bánh mì rẻ hơn bánh kem.', reply: { hanzi: '我不买面包，我找面包！', pinyin: 'Wǒ bù mǎi miànbāo, wǒ zhǎo miànbāo!', meaning: 'Mình không mua bánh, mình tìm bánh!' } }
        ]
      },
      {
        who: { emoji: '🦉', hanzi: '猫头鹰', pinyin: 'māotóuyīng', meaning: 'cú mèo nhân chứng' },
        say: { hanzi: '小偷有条大尾巴！你看见他了吗？', pinyin: 'Xiǎotōu yǒu tiáo dà wěiba! Nǐ kànjiàn tā le ma?', meaning: 'Kẻ trộm có cái đuôi to! Bạn thấy nó không?' },
        options: [
          { hanzi: '看见了，他跑到树上去了！', pinyin: 'Kànjiàn le, tā pǎodào shù shang qù le!', meaning: 'Thấy rồi, nó chạy lên cây rồi!', reply: { hanzi: '快，我们一起去找他！', pinyin: 'Kuài, wǒmen yìqǐ qù zhǎo tā!', meaning: 'Nhanh, mình cùng đi tìm nó!' } },
          { hanzi: '我的头不小，很大。', pinyin: 'Wǒ de tóu bù xiǎo, hěn dà.', meaning: 'Đầu mình không nhỏ, to lắm.', reply: { hanzi: '是小偷，不是小头！', pinyin: 'Shì xiǎotōu, bú shì xiǎo tóu!', meaning: 'Là kẻ trộm, không phải đầu nhỏ!' } },
          { hanzi: '尾巴看见我了。', pinyin: 'Wěiba kànjiàn wǒ le.', meaning: 'Cái đuôi thấy mình rồi.', reply: { hanzi: '尾巴上没有眼睛啊！', pinyin: 'Wěiba shang méiyǒu yǎnjing a!', meaning: 'Trên đuôi làm gì có mắt!' } }
        ]
      },
      {
        who: { emoji: '🐿️', hanzi: '小松鼠', pinyin: 'xiǎo sōngshǔ', meaning: 'sóc con' },
        say: { hanzi: '是我吃的，我太饿了！我该怎么办？', pinyin: 'Shì wǒ chī de, wǒ tài è le! Wǒ gāi zěnme bàn?', meaning: 'Là mình ăn, mình đói quá! Mình phải làm sao đây?' },
        options: [
          { hanzi: '去跟他说对不起吧。', pinyin: 'Qù gēn tā shuō duìbuqǐ ba.', meaning: 'Đi xin lỗi bạn ấy đi.', reply: { hanzi: '好，我再送他一包花生！', pinyin: 'Hǎo, wǒ zài sòng tā yì bāo huāshēng!', meaning: 'Ừ, mình tặng bạn ấy thêm gói lạc nữa!' } },
          { hanzi: '把他也吃了吧！', pinyin: 'Bǎ tā yě chī le ba!', meaning: 'Ăn luôn cả bạn ấy đi!', reply: { hanzi: '不行不行，他是我朋友！', pinyin: 'Bùxíng bùxíng, tā shì wǒ péngyou!', meaning: 'Không được đâu, bạn ấy là bạn mình!' } },
          { hanzi: '我没吃，我不饿。', pinyin: 'Wǒ méi chī, wǒ bú è.', meaning: 'Mình không ăn, mình không đói.', reply: { hanzi: '我知道，是我吃的啊！', pinyin: 'Wǒ zhīdào, shì wǒ chī de a!', meaning: 'Mình biết, là mình ăn mà!' } }
        ]
      },
      {
        who: { emoji: '🦝', hanzi: '浣熊', pinyin: 'huànxióng', meaning: 'gấu mèo' },
        say: { hanzi: '没事了，大家一起吃吧！你带什么了？', pinyin: 'Méi shì le, dàjiā yìqǐ chī ba! Nǐ dài shénme le?', meaning: 'Ổn rồi, cả nhà cùng ăn nhé! Bạn mang gì theo?' },
        options: [
          { hanzi: '我带了竹笋，烤着吃吧！', pinyin: 'Wǒ dàile zhúsǔn, kǎozhe chī ba!', meaning: 'Mình mang măng, nướng ăn đi!', reply: { hanzi: '真香！这个手电筒送给你。', pinyin: 'Zhēn xiāng! Zhège shǒudiàntǒng sòng gěi nǐ.', meaning: 'Thơm quá! Tặng bạn chiếc đèn pin này.' } },
          { hanzi: '我带弟弟去过公园。', pinyin: 'Wǒ dài dìdi qùguo gōngyuán.', meaning: 'Mình từng dẫn em trai đi công viên.', reply: { hanzi: '是带吃的，不是带弟弟！', pinyin: 'Shì dài chī de, bú shì dài dìdi!', meaning: 'Là mang đồ ăn, không phải dẫn em!' } },
          { hanzi: '我一天吃三顿饭。', pinyin: 'Wǒ yì tiān chī sān dùn fàn.', meaning: 'Một ngày mình ăn ba bữa.', reply: { hanzi: '那这一顿你带了什么？', pinyin: 'Nà zhè yí dùn nǐ dàile shénme?', meaning: 'Thế bữa này bạn mang gì nào?' } }
        ]
      }
    ],
    souvenir: { emoji: '🔦', hanzi: '手电筒', pinyin: 'shǒudiàntǒng', meaning: 'đèn pin' }
  }
]

// Phieu luu cung gau, phan E: 10 chuyen gau tap su lam moi gioi nha dat (HSK3-4), ke thanh mot mach truyen
// (chu Ha Ma mua nha cua ba Rua). Thuat ngu can nguoi biet nghe doc lai. Quy tac noi dung xem dau file adventures.js.
export const ADVENTURES_E = [
  {
    key: 'salesoffice',
    level: 'HSK3',
    emoji: '🏗️',
    hanzi: '售楼处',
    pinyin: 'shòulóuchù',
    meaning: 'Phòng bán hàng dự án',
    sky: 'day',
    decor: ['🏢', '🏗️', '📋', '🌳', '☕'],
    intro: 'Ngày đầu làm môi giới thực tập, gấu ra phòng bán hàng dự án học nghề.',
    scenes: [
      {
        who: { emoji: '🦊', hanzi: '狐狸经理', pinyin: 'húli jīnglǐ', meaning: 'cô Cáo quản lý' },
        say: { hanzi: '你是新来的实习生吧？几点到的？', pinyin: 'Nǐ shì xīn lái de shíxíshēng ba? Jǐ diǎn dào de?', meaning: 'Cháu là thực tập sinh mới hả? Đến lúc mấy giờ thế?' },
        options: [
          { hanzi: '八点就到了，我怕迟到。', pinyin: 'Bā diǎn jiù dào le, wǒ pà chídào.', meaning: 'Tám giờ cháu đến rồi, cháu sợ muộn ạ.', reply: { hanzi: '真早！我们九点才上班！', pinyin: 'Zhēn zǎo! Wǒmen jiǔ diǎn cái shàngbān!', meaning: 'Sớm thế! Chín giờ mới vào làm cơ mà!' } },
          { hanzi: '点心很好吃，谢谢！', pinyin: 'Diǎnxin hěn hǎochī, xièxie!', meaning: 'Bánh ngon lắm, cháu cảm ơn!', reply: { hanzi: '我说的是几点，不是点心！', pinyin: 'Wǒ shuō de shì jǐ diǎn, bú shì diǎnxin!', meaning: 'Cô hỏi mấy giờ, có mời bánh đâu!' } },
          { hanzi: '我到过三次北京。', pinyin: 'Wǒ dàoguo sān cì Běijīng.', meaning: 'Cháu từng đến Bắc Kinh ba lần.', reply: { hanzi: '那你今天是从北京来的？', pinyin: 'Nà nǐ jīntiān shì cóng Běijīng lái de?', meaning: 'Thế hôm nay cháu từ Bắc Kinh đến à?' } }
        ]
      },
      {
        who: { emoji: '🐰', hanzi: '兔子销售', pinyin: 'tùzi xiāoshòu', meaning: 'bạn Thỏ bán hàng' },
        say: { hanzi: '欢迎！您是来买房的客人吗？', pinyin: 'Huānyíng! Nín shì lái mǎi fáng de kèrén ma?', meaning: 'Xin chào! Bạn là khách đến mua nhà ạ?' },
        options: [
          { hanzi: '不是，我是中介实习生。', pinyin: 'Bú shì, wǒ shì zhōngjiè shíxíshēng.', meaning: 'Không, mình là môi giới thực tập.', reply: { hanzi: '那我们是同行！快请进！', pinyin: 'Nà wǒmen shì tóngháng! Kuài qǐng jìn!', meaning: 'Thế là cùng nghề rồi! Mời vào!' } },
          { hanzi: '是，我把房子吃完了。', pinyin: 'Shì, wǒ bǎ fángzi chīwán le.', meaning: 'Vâng, mình ăn hết căn nhà rồi.', reply: { hanzi: '那您今天晚上住哪儿啊？', pinyin: 'Nà nín jīntiān wǎnshang zhù nǎr a?', meaning: 'Thế tối nay bạn ở đâu?' } },
          { hanzi: '不是，我是一张沙发。', pinyin: 'Bú shì, wǒ shì yì zhāng shāfā.', meaning: 'Không, mình là một chiếc sofa.', reply: { hanzi: '沙发怎么自己走进来了？', pinyin: 'Shāfā zěnme zìjǐ zǒu jìnlái le?', meaning: 'Sao sofa lại tự đi vào đây được?' } }
        ]
      },
      {
        who: { emoji: '🦛', hanzi: '河马先生', pinyin: 'hémǎ xiānsheng', meaning: 'chú Hà Mã' },
        say: { hanzi: '你看这个沙盘，哪座楼离地铁最近？', pinyin: 'Nǐ kàn zhège shāpán, nǎ zuò lóu lí dìtiě zuì jìn?', meaning: 'Cháu xem sa bàn này, toà nào gần tàu điện ngầm nhất?' },
        options: [
          { hanzi: '东门那座，走路五分钟。', pinyin: 'Dōngmén nà zuò, zǒulù wǔ fēnzhōng.', meaning: 'Toà ở cổng đông ạ, đi bộ năm phút.', reply: { hanzi: '好，我把它记在本子上！', pinyin: 'Hǎo, wǒ bǎ tā jì zài běnzi shang!', meaning: 'Được, chú ghi vào sổ đây!' } },
          { hanzi: '地铁里的人最多。', pinyin: 'Dìtiě li de rén zuì duō.', meaning: 'Trong tàu điện ngầm đông người nhất ạ.', reply: { hanzi: '我不是来数人的，我找楼！', pinyin: 'Wǒ bú shì lái shǔ rén de, wǒ zhǎo lóu!', meaning: 'Chú có đến đếm người đâu, chú tìm toà nhà!' } },
          { hanzi: '楼比地铁高多了。', pinyin: 'Lóu bǐ dìtiě gāo duō le.', meaning: 'Toà nhà cao hơn tàu điện ngầm nhiều.', reply: { hanzi: '那当然，地铁在地下啊！', pinyin: 'Nà dāngrán, dìtiě zài dìxià a!', meaning: 'Tất nhiên, tàu chạy dưới lòng đất mà!' } }
        ]
      },
      {
        who: { emoji: '🐹', hanzi: '小仓鼠', pinyin: 'xiǎo cāngshǔ', meaning: 'chuột hamster' },
        say: { hanzi: '这座小房子真漂亮！我能住进去吗？', pinyin: 'Zhè zuò xiǎo fángzi zhēn piàoliang! Wǒ néng zhù jìnqù ma?', meaning: 'Căn nhà bé này đẹp quá! Mình dọn vào ở được không?' },
        options: [
          { hanzi: '这是模型，不能住。', pinyin: 'Zhè shì móxíng, bù néng zhù.', meaning: 'Đây là mô hình, không ở được đâu.', reply: { hanzi: '太可惜了，大小正合适！', pinyin: 'Tài kěxī le, dàxiǎo zhèng héshì!', meaning: 'Tiếc quá, vừa khít mình luôn!' } },
          { hanzi: '你的鞋子有点儿小。', pinyin: 'Nǐ de xiézi yǒudiǎnr xiǎo.', meaning: 'Giày của bạn hơi nhỏ.', reply: { hanzi: '我问房子，没问鞋子！', pinyin: 'Wǒ wèn fángzi, méi wèn xiézi!', meaning: 'Mình hỏi nhà, có hỏi giày đâu!' } },
          { hanzi: '我昨天住在朋友家。', pinyin: 'Wǒ zuótiān zhù zài péngyou jiā.', meaning: 'Hôm qua mình ngủ ở nhà bạn mình.', reply: { hanzi: '你朋友的家也这么小吗？', pinyin: 'Nǐ péngyou de jiā yě zhème xiǎo ma?', meaning: 'Nhà bạn ấy cũng bé xíu thế này à?' } }
        ]
      },
      {
        who: { emoji: '👩‍💼', hanzi: '王经理', pinyin: 'Wáng jīnglǐ', meaning: 'cô Vương quản lý' },
        say: { hanzi: '客人都走了。你今天学会什么了？', pinyin: 'Kèrén dōu zǒu le. Nǐ jīntiān xuéhuì shénme le?', meaning: 'Khách về hết rồi. Hôm nay cháu học được gì nào?' },
        options: [
          { hanzi: '学会了看沙盘和户型图。', pinyin: 'Xuéhuì le kàn shāpán hé hùxíngtú.', meaning: 'Cháu biết xem sa bàn và bản vẽ căn hộ ạ.', reply: { hanzi: '不错！这个小房子送给你！', pinyin: 'Búcuò! Zhège xiǎo fángzi sòng gěi nǐ!', meaning: 'Giỏi! Tặng cháu ngôi nhà nhỏ này!' } },
          { hanzi: '我的学校离这儿很远。', pinyin: 'Wǒ de xuéxiào lí zhèr hěn yuǎn.', meaning: 'Trường của cháu cách đây xa lắm.', reply: { hanzi: '我没问学校，我问你学了什么！', pinyin: 'Wǒ méi wèn xuéxiào, wǒ wèn nǐ xué le shénme!', meaning: 'Cô không hỏi trường, cô hỏi cháu học được gì!' } },
          { hanzi: '我走了，客人没走。', pinyin: 'Wǒ zǒu le, kèrén méi zǒu.', meaning: 'Cháu về rồi, còn khách chưa về.', reply: { hanzi: '那现在跟我说话的是谁？', pinyin: 'Nà xiànzài gēn wǒ shuōhuà de shì shéi?', meaning: 'Thế ai đang nói chuyện với cô đây?' } }
        ]
      }
    ],
    souvenir: { emoji: '🏠', hanzi: '房子模型', pinyin: 'fángzi móxíng', meaning: 'mô hình ngôi nhà' }
  },
  {
    key: 'showflat',
    level: 'HSK3',
    emoji: '🛋️',
    hanzi: '样板间',
    pinyin: 'yàngbǎnjiān',
    meaning: 'Căn hộ mẫu',
    sky: 'indoor',
    decor: ['🛋️', '🪟', '🍎', '🛏️', '🖼️'],
    intro: 'Chú Hà Mã muốn xem căn hộ mẫu. Ở đây cái gì cũng đẹp, mà hình như có gì đó giả giả...',
    scenes: [
      {
        who: { emoji: '🦢', hanzi: '天鹅小姐', pinyin: 'tiān\'é xiǎojie', meaning: 'cô Thiên Nga' },
        say: { hanzi: '进去以前要穿鞋套，你需要几只？', pinyin: 'Jìnqù yǐqián yào chuān xiétào, nǐ xūyào jǐ zhī?', meaning: 'Trước khi vào phải đi bọc giày, cháu cần mấy chiếc?' },
        options: [
          { hanzi: '两只就够了，谢谢！', pinyin: 'Liǎng zhī jiù gòu le, xièxie!', meaning: 'Hai chiếc là đủ rồi ạ, cháu cảm ơn!', reply: { hanzi: '好的，请进，慢慢看！', pinyin: 'Hǎo de, qǐng jìn, mànmàn kàn!', meaning: 'Được, mời vào, cứ thong thả xem nhé!' } },
          { hanzi: '我不喜欢穿裙子。', pinyin: 'Wǒ bù xǐhuan chuān qúnzi.', meaning: 'Cháu không thích mặc váy.', reply: { hanzi: '是鞋套，不是裙子啊！', pinyin: 'Shì xiétào, bú shì qúnzi a!', meaning: 'Là bọc giày, có phải váy đâu!' } },
          { hanzi: '鞋套需要一只熊猫。', pinyin: 'Xiétào xūyào yì zhī xióngmāo.', meaning: 'Bọc giày cần một con gấu trúc.', reply: { hanzi: '哈哈，那你来得正好！', pinyin: 'Hāhā, nà nǐ lái de zhènghǎo!', meaning: 'Haha, thế thì cháu đến đúng lúc quá!' } }
        ]
      },
      {
        who: { emoji: '🦛', hanzi: '河马先生', pinyin: 'hémǎ xiānsheng', meaning: 'chú Hà Mã' },
        say: { hanzi: '这张床真软！我能躺一会儿吗？', pinyin: 'Zhè zhāng chuáng zhēn ruǎn! Wǒ néng tǎng yíhuìr ma?', meaning: 'Giường này êm ghê! Chú nằm một lát được không?' },
        options: [
          { hanzi: '对不起，这里只能看。', pinyin: 'Duìbuqǐ, zhèlǐ zhǐ néng kàn.', meaning: 'Xin lỗi chú, ở đây chỉ được xem thôi ạ.', reply: { hanzi: '好吧，那我站着看床！', pinyin: 'Hǎo ba, nà wǒ zhànzhe kàn chuáng!', meaning: 'Thôi được, vậy chú đứng ngắm giường!' } },
          { hanzi: '床太重了，我拿不动。', pinyin: 'Chuáng tài zhòng le, wǒ ná bu dòng.', meaning: 'Giường nặng quá, cháu không bê nổi.', reply: { hanzi: '我想躺，没想把它带走！', pinyin: 'Wǒ xiǎng tǎng, méi xiǎng bǎ tā dàizǒu!', meaning: 'Chú muốn nằm, có định khuân về đâu!' } },
          { hanzi: '我昨天躺着写作业。', pinyin: 'Wǒ zuótiān tǎngzhe xiě zuòyè.', meaning: 'Hôm qua cháu nằm làm bài tập.', reply: { hanzi: '那你的字一定很难看！', pinyin: 'Nà nǐ de zì yídìng hěn nánkàn!', meaning: 'Thế chữ cháu chắc xấu lắm!' } }
        ]
      },
      {
        who: { emoji: '🐒', hanzi: '小猴子', pinyin: 'xiǎo hóuzi', meaning: 'khỉ con' },
        say: { hanzi: '桌子上的苹果，我怎么咬不动啊？', pinyin: 'Zhuōzi shang de píngguǒ, wǒ zěnme yǎo bu dòng a?', meaning: 'Táo trên bàn này sao mình cắn mãi không được nhỉ?' },
        options: [
          { hanzi: '因为它们都是假的。', pinyin: 'Yīnwèi tāmen dōu shì jiǎ de.', meaning: 'Vì chúng toàn là đồ giả đấy.', reply: { hanzi: '啊？我的牙都咬疼了！', pinyin: 'Á? Wǒ de yá dōu yǎoténg le!', meaning: 'Hả? Mình cắn đau cả răng rồi!' } },
          { hanzi: '因为苹果不喜欢运动。', pinyin: 'Yīnwèi píngguǒ bù xǐhuan yùndòng.', meaning: 'Vì táo không thích vận động.', reply: { hanzi: '我又没让它去跑步！', pinyin: 'Wǒ yòu méi ràng tā qù pǎobù!', meaning: 'Mình có bắt nó chạy bộ đâu!' } },
          { hanzi: '因为桌子比苹果大。', pinyin: 'Yīnwèi zhuōzi bǐ píngguǒ dà.', meaning: 'Vì cái bàn to hơn quả táo.', reply: { hanzi: '可是我咬的不是桌子啊！', pinyin: 'Kěshì wǒ yǎo de bú shì zhuōzi a!', meaning: 'Nhưng mình có cắn cái bàn đâu!' } }
        ]
      },
      {
        who: { emoji: '🐨', hanzi: '考拉阿姨', pinyin: 'kǎolā āyí', meaning: 'cô Koala' },
        say: { hanzi: '如果我买这套房，家具也送吗？', pinyin: 'Rúguǒ wǒ mǎi zhè tào fáng, jiājù yě sòng ma?', meaning: 'Nếu cô mua căn này thì có tặng luôn nội thất không?' },
        options: [
          { hanzi: '不送，家具只是样品。', pinyin: 'Bú sòng, jiājù zhǐ shì yàngpǐn.', meaning: 'Không ạ, nội thất chỉ là hàng trưng bày.', reply: { hanzi: '那我得自己买大床了！', pinyin: 'Nà wǒ děi zìjǐ mǎi dà chuáng le!', meaning: 'Thế cô phải tự mua giường to rồi!' } },
          { hanzi: '送，我把您送到车站。', pinyin: 'Sòng, wǒ bǎ nín sòngdào chēzhàn.', meaning: 'Có ạ, cháu tiễn cô ra bến xe.', reply: { hanzi: '我问家具，你怎么送我走？', pinyin: 'Wǒ wèn jiājù, nǐ zěnme sòng wǒ zǒu?', meaning: 'Cô hỏi nội thất, sao cháu lại tiễn cô về?' } },
          { hanzi: '家具自己会走回家。', pinyin: 'Jiājù zìjǐ huì zǒu huí jiā.', meaning: 'Nội thất tự biết đi bộ về nhà ạ.', reply: { hanzi: '那我就不用找车搬了！', pinyin: 'Nà wǒ jiù búyòng zhǎo chē bān le!', meaning: 'Thế cô khỏi phải gọi xe chở rồi!' } }
        ]
      },
      {
        who: { emoji: '🐧', hanzi: '企鹅经理', pinyin: 'qǐ\'é jīnglǐ', meaning: 'chú Cánh Cụt quản lý' },
        say: { hanzi: '看完了？你觉得这个户型怎么样？', pinyin: 'Kànwán le? Nǐ juéde zhège hùxíng zěnmeyàng?', meaning: 'Xem xong rồi à? Cháu thấy kiểu căn hộ này thế nào?' },
        options: [
          { hanzi: '客厅很大，但是厨房小了点儿。', pinyin: 'Kètīng hěn dà, dànshì chúfáng xiǎo le diǎnr.', meaning: 'Phòng khách rộng, nhưng bếp hơi nhỏ ạ.', reply: { hanzi: '你真专业！这个假苹果给你！', pinyin: 'Nǐ zhēn zhuānyè! Zhège jiǎ píngguǒ gěi nǐ!', meaning: 'Chuyên nghiệp quá! Tặng cháu quả táo giả này!' } },
          { hanzi: '看完了，故事很有意思。', pinyin: 'Kànwán le, gùshi hěn yǒu yìsi.', meaning: 'Xem xong rồi, câu chuyện hay lắm ạ.', reply: { hanzi: '你看的是房子，不是电影！', pinyin: 'Nǐ kàn de shì fángzi, bú shì diànyǐng!', meaning: 'Cháu xem nhà chứ có xem phim đâu!' } },
          { hanzi: '我觉得外面的风很大。', pinyin: 'Wǒ juéde wàimiàn de fēng hěn dà.', meaning: 'Cháu thấy gió ngoài kia to lắm.', reply: { hanzi: '那就关上窗，再说说房子！', pinyin: 'Nà jiù guānshang chuāng, zài shuōshuo fángzi!', meaning: 'Thế đóng cửa sổ lại rồi nói về căn hộ đi!' } }
        ]
      }
    ],
    souvenir: { emoji: '🍎', hanzi: '假苹果', pinyin: 'jiǎ píngguǒ', meaning: 'quả táo giả' }
  },
  {
    key: 'resale',
    level: 'HSK3',
    emoji: '🏡',
    hanzi: '二手房',
    pinyin: 'èrshǒufáng',
    meaning: 'Nhà thứ cấp',
    sky: 'day',
    decor: ['🏘️', '🚲', '🌳', '📷', '🌼'],
    intro: 'Bà Rùa muốn bán căn nhà cũ. Gấu tới giúp bà chụp ảnh và dẫn khách xem nhà.',
    scenes: [
      {
        who: { emoji: '🐢', hanzi: '乌龟奶奶', pinyin: 'wūguī nǎinai', meaning: 'bà Rùa' },
        say: { hanzi: '这就是我家。你看，房子旧不旧？', pinyin: 'Zhè jiù shì wǒ jiā. Nǐ kàn, fángzi jiù bu jiù?', meaning: 'Đây là nhà bà. Cháu xem, nhà có cũ không?' },
        options: [
          { hanzi: '虽然有点儿旧，但是很干净。', pinyin: 'Suīrán yǒudiǎnr jiù, dànshì hěn gānjìng.', meaning: 'Tuy hơi cũ nhưng sạch sẽ lắm ạ.', reply: { hanzi: '你真会说话！快进来坐！', pinyin: 'Nǐ zhēn huì shuōhuà! Kuài jìnlái zuò!', meaning: 'Cháu khéo nói quá! Mau vào ngồi đi!' } },
          { hanzi: '九点，我吃过早饭了。', pinyin: 'Jiǔ diǎn, wǒ chīguo zǎofàn le.', meaning: 'Chín giờ ạ, cháu ăn sáng rồi.', reply: { hanzi: '我说“旧”，没说“九”！', pinyin: 'Wǒ shuō "jiù", méi shuō "jiǔ"!', meaning: 'Bà nói "cũ" chứ có nói "chín" đâu!' } },
          { hanzi: '很旧，您昨天才买的。', pinyin: 'Hěn jiù, nín zuótiān cái mǎi de.', meaning: 'Cũ lắm, hôm qua bà mới mua mà.', reply: { hanzi: '昨天？我住了三十年了！', pinyin: 'Zuótiān? Wǒ zhù le sānshí nián le!', meaning: 'Hôm qua? Bà ở đây ba mươi năm rồi!' } }
        ]
      },
      {
        who: { emoji: '🐱', hanzi: '小猫同事', pinyin: 'xiǎomāo tóngshì', meaning: 'bạn Mèo đồng nghiệp' },
        say: { hanzi: '我要拍照了，你能把灯打开吗？', pinyin: 'Wǒ yào pāizhào le, nǐ néng bǎ dēng dǎkāi ma?', meaning: 'Mình sắp chụp ảnh đây, bạn bật đèn giúp mình nhé?' },
        options: [
          { hanzi: '没问题，这样更亮！', pinyin: 'Méi wèntí, zhèyàng gèng liàng!', meaning: 'Được thôi, thế này sáng hơn!', reply: { hanzi: '好极了！房子真漂亮！', pinyin: 'Hǎo jí le! Fángzi zhēn piàoliang!', meaning: 'Tuyệt quá! Căn nhà đẹp thật!' } },
          { hanzi: '能，我把照片吃了。', pinyin: 'Néng, wǒ bǎ zhàopiàn chī le.', meaning: 'Được, mình ăn tấm ảnh rồi.', reply: { hanzi: '别吃！客户还没看呢！', pinyin: 'Bié chī! Kèhù hái méi kàn ne!', meaning: 'Đừng ăn! Khách đã xem đâu!' } },
          { hanzi: '灯不想和我拍照。', pinyin: 'Dēng bù xiǎng hé wǒ pāizhào.', meaning: 'Đèn không muốn chụp ảnh với mình.', reply: { hanzi: '那你们俩吵架了吗？', pinyin: 'Nà nǐmen liǎ chǎojià le ma?', meaning: 'Thế hai bạn giận nhau rồi à?' } }
        ]
      },
      {
        who: { emoji: '🦛', hanzi: '河马先生', pinyin: 'hémǎ xiānsheng', meaning: 'chú Hà Mã' },
        say: { hanzi: '什么叫二手房？房子有两只手吗？', pinyin: 'Shénme jiào èrshǒufáng? Fángzi yǒu liǎng zhī shǒu ma?', meaning: '"Nhà hai tay" là gì? Nhà mà có hai cái tay à?' },
        options: [
          { hanzi: '不是，是业主再卖的房子。', pinyin: 'Bú shì, shì yèzhǔ zài mài de fángzi.', meaning: 'Không ạ, là nhà chủ cũ bán lại.', reply: { hanzi: '哦！我找了半天它的手！', pinyin: 'Ò! Wǒ zhǎo le bàntiān tā de shǒu!', meaning: 'Ồ! Chú tìm tay của nó nãy giờ!' } },
          { hanzi: '有，它还会写字呢。', pinyin: 'Yǒu, tā hái huì xiě zì ne.', meaning: 'Có ạ, nó còn biết viết chữ nữa.', reply: { hanzi: '那让它给我写封信吧！', pinyin: 'Nà ràng tā gěi wǒ xiě fēng xìn ba!', meaning: 'Thế bảo nó viết cho chú lá thư đi!' } },
          { hanzi: '没有，它有三只手。', pinyin: 'Méiyǒu, tā yǒu sān zhī shǒu.', meaning: 'Không, nó có ba tay cơ.', reply: { hanzi: '“三只手”？那是小偷啊！', pinyin: '"Sān zhī shǒu"? Nà shì xiǎotōu a!', meaning: '"Ba tay"? Tiếng lóng đó là kẻ trộm mà!' } }
        ]
      },
      {
        who: { emoji: '🦉', hanzi: '猫头鹰叔叔', pinyin: 'māotóuyīng shūshu', meaning: 'chú Cú Mèo' },
        say: { hanzi: '这里真安静！附近有菜市场吗？', pinyin: 'Zhèlǐ zhēn ānjìng! Fùjìn yǒu càishìchǎng ma?', meaning: 'Ở đây yên tĩnh thật! Gần đây có chợ không?' },
        options: [
          { hanzi: '有，过了马路就是。', pinyin: 'Yǒu, guò le mǎlù jiù shì.', meaning: 'Có ạ, qua đường là tới.', reply: { hanzi: '很好！我睡醒了就去买菜！', pinyin: 'Hěn hǎo! Wǒ shuìxǐng le jiù qù mǎi cài!', meaning: 'Tốt quá! Ngủ dậy chú đi chợ ngay!' } },
          { hanzi: '有，菜已经洗干净了。', pinyin: 'Yǒu, cài yǐjīng xǐ gānjìng le.', meaning: 'Có ạ, rau rửa sạch rồi.', reply: { hanzi: '你怎么开始做饭了？', pinyin: 'Nǐ zěnme kāishǐ zuòfàn le?', meaning: 'Sao cháu lại chuyển sang nấu cơm rồi?' } },
          { hanzi: '没有，走两分钟就到。', pinyin: 'Méiyǒu, zǒu liǎng fēnzhōng jiù dào.', meaning: 'Không có, đi hai phút là tới.', reply: { hanzi: '没有的话，走到哪儿去？', pinyin: 'Méiyǒu de huà, zǒudào nǎr qù?', meaning: 'Không có thì đi tới đâu?' } }
        ]
      },
      {
        who: { emoji: '🐢', hanzi: '乌龟奶奶', pinyin: 'wūguī nǎinai', meaning: 'bà Rùa' },
        say: { hanzi: '房子卖了以后，我想它怎么办？', pinyin: 'Fángzi mài le yǐhòu, wǒ xiǎng tā zěnme bàn?', meaning: 'Bán nhà rồi, bà nhớ nó thì làm sao?' },
        options: [
          { hanzi: '我陪您回来看看！', pinyin: 'Wǒ péi nín huílái kànkan!', meaning: 'Cháu sẽ đưa bà về thăm nó!', reply: { hanzi: '好孩子！门口的风铃送给你！', pinyin: 'Hǎo háizi! Ménkǒu de fēnglíng sòng gěi nǐ!', meaning: 'Cháu ngoan quá! Tặng cháu chuông gió ở cửa!' } },
          { hanzi: '您家有几口人？', pinyin: 'Nín jiā yǒu jǐ kǒu rén?', meaning: 'Nhà bà có mấy người ạ?', reply: { hanzi: '我都要哭了，你还问这个？', pinyin: 'Wǒ dōu yào kū le, nǐ hái wèn zhège?', meaning: 'Bà sắp khóc rồi mà cháu còn hỏi thế?' } },
          { hanzi: '房子想把您卖了。', pinyin: 'Fángzi xiǎng bǎ nín mài le.', meaning: 'Căn nhà muốn bán bà đi ạ.', reply: { hanzi: '它敢！我天天给它扫地呢！', pinyin: 'Tā gǎn! Wǒ tiāntiān gěi tā sǎodì ne!', meaning: 'Nó dám! Ngày nào bà cũng quét dọn cho nó đấy!' } }
        ]
      }
    ],
    souvenir: { emoji: '🎐', hanzi: '风铃', pinyin: 'fēnglíng', meaning: 'chuông gió' }
  },
  {
    key: 'office',
    level: 'HSK3',
    emoji: '🏢',
    hanzi: '办公楼',
    pinyin: 'bàngōnglóu',
    meaning: 'Toà nhà văn phòng',
    sky: 'day',
    decor: ['🏢', '💼', '☕', '🖨️', '🪴'],
    intro: 'Ông chủ Voi cần thuê văn phòng. Gấu phải tìm chỗ vừa cả công ty, vừa cả ông chủ!',
    scenes: [
      {
        who: { emoji: '🦏', hanzi: '犀牛保安', pinyin: 'xīniú bǎo\'ān', meaning: 'chú Tê Giác bảo vệ' },
        say: { hanzi: '你好！请先登记。你找哪家公司？', pinyin: 'Nǐ hǎo! Qǐng xiān dēngjì. Nǐ zhǎo nǎ jiā gōngsī?', meaning: 'Chào cháu! Đăng ký trước nhé. Cháu tìm công ty nào?' },
        options: [
          { hanzi: '我是中介，带客户来看房。', pinyin: 'Wǒ shì zhōngjiè, dài kèhù lái kàn fáng.', meaning: 'Cháu là môi giới, đưa khách đến xem ạ.', reply: { hanzi: '明白了，在这儿写名字吧！', pinyin: 'Míngbai le, zài zhèr xiě míngzi ba!', meaning: 'Hiểu rồi, ghi tên vào đây nhé!' } },
          { hanzi: '我每天都去公园。', pinyin: 'Wǒ měi tiān dōu qù gōngyuán.', meaning: 'Ngày nào cháu cũng ra công viên.', reply: { hanzi: '公园里可没有办公室！', pinyin: 'Gōngyuán li kě méiyǒu bàngōngshì!', meaning: 'Công viên làm gì có văn phòng!' } },
          { hanzi: '我在找我的帽子。', pinyin: 'Wǒ zài zhǎo wǒ de màozi.', meaning: 'Cháu đang tìm cái mũ của cháu.', reply: { hanzi: '你的帽子在这儿上班吗？', pinyin: 'Nǐ de màozi zài zhèr shàngbān ma?', meaning: 'Mũ của cháu làm việc ở đây à?' } }
        ]
      },
      {
        who: { emoji: '🐘', hanzi: '大象老板', pinyin: 'dàxiàng lǎobǎn', meaning: 'ông chủ Voi' },
        say: { hanzi: '我有二十个员工，这间够大吗？', pinyin: 'Wǒ yǒu èrshí gè yuángōng, zhè jiān gòu dà ma?', meaning: 'Ta có hai mươi nhân viên, phòng này đủ rộng không?' },
        options: [
          { hanzi: '够大，有两百平方米。', pinyin: 'Gòu dà, yǒu liǎngbǎi píngfāngmǐ.', meaning: 'Đủ ạ, rộng hai trăm mét vuông.', reply: { hanzi: '好，那我转身也没问题了！', pinyin: 'Hǎo, nà wǒ zhuǎnshēn yě méi wèntí le!', meaning: 'Tốt, thế ta xoay người cũng thoải mái!' } },
          { hanzi: '不够，再来一碗面吧。', pinyin: 'Bú gòu, zài lái yì wǎn miàn ba.', meaning: 'Chưa đủ, cho thêm bát mì nữa đi.', reply: { hanzi: '我问的是房间，不是面！', pinyin: 'Wǒ wèn de shì fángjiān, bú shì miàn!', meaning: 'Ta hỏi căn phòng, có hỏi mì đâu!' } },
          { hanzi: '员工比房间大两岁。', pinyin: 'Yuángōng bǐ fángjiān dà liǎng suì.', meaning: 'Nhân viên lớn hơn căn phòng hai tuổi.', reply: { hanzi: '房间也要过生日吗？', pinyin: 'Fángjiān yě yào guò shēngrì ma?', meaning: 'Phòng cũng tổ chức sinh nhật à?' } }
        ]
      },
      {
        who: { emoji: '🐭', hanzi: '老鼠秘书', pinyin: 'lǎoshǔ mìshū', meaning: 'bạn Chuột thư ký' },
        say: { hanzi: '早上九点，这里的电梯挤不挤？', pinyin: 'Zǎoshang jiǔ diǎn, zhèlǐ de diàntī jǐ bu jǐ?', meaning: 'Chín giờ sáng, thang máy ở đây có chen chúc không?' },
        options: [
          { hanzi: '有点儿挤，最好早点儿来。', pinyin: 'Yǒudiǎnr jǐ, zuìhǎo zǎo diǎnr lái.', meaning: 'Hơi chen đấy, tốt nhất nên đến sớm.', reply: { hanzi: '那我请老板走楼梯！', pinyin: 'Nà wǒ qǐng lǎobǎn zǒu lóutī!', meaning: 'Thế mình mời sếp Voi đi thang bộ!' } },
          { hanzi: '很挤，里面没有人。', pinyin: 'Hěn jǐ, lǐmiàn méiyǒu rén.', meaning: 'Chen lắm, bên trong không có ai cả.', reply: { hanzi: '那是谁在挤啊？', pinyin: 'Nà shì shéi zài jǐ a?', meaning: 'Thế ai đang chen vậy?' } },
          { hanzi: '不急，我们慢慢聊。', pinyin: 'Bù jí, wǒmen mànmàn liáo.', meaning: 'Không vội, mình cứ từ từ nói chuyện.', reply: { hanzi: '我也不急，我问挤不挤！', pinyin: 'Wǒ yě bù jí, wǒ wèn jǐ bu jǐ!', meaning: 'Mình cũng có vội đâu, mình hỏi có chen không mà!' } }
        ]
      },
      {
        who: { emoji: '🦝', hanzi: '浣熊会计', pinyin: 'huànxióng kuàijì', meaning: 'bạn Gấu Mèo kế toán' },
        say: { hanzi: '请问，租金包括物业费吗？', pinyin: 'Qǐngwèn, zūjīn bāokuò wùyèfèi ma?', meaning: 'Cho mình hỏi, tiền thuê đã gồm phí quản lý chưa?' },
        options: [
          { hanzi: '不包括，物业费另外算。', pinyin: 'Bù bāokuò, wùyèfèi lìngwài suàn.', meaning: 'Chưa gồm, phí quản lý tính riêng.', reply: { hanzi: '好，我把数字都记下来！', pinyin: 'Hǎo, wǒ bǎ shùzì dōu jì xiàlái!', meaning: 'Được, mình ghi hết con số lại!' } },
          { hanzi: '包里只有一个面包。', pinyin: 'Bāo li zhǐ yǒu yí gè miànbāo.', meaning: 'Trong túi chỉ có một cái bánh mì.', reply: { hanzi: '面包不能当租金啊！', pinyin: 'Miànbāo bù néng dāng zūjīn a!', meaning: 'Bánh mì đâu có thay tiền thuê được!' } },
          { hanzi: '物业费住在三楼。', pinyin: 'Wùyèfèi zhù zài sān lóu.', meaning: 'Phí quản lý sống ở tầng ba.', reply: { hanzi: '那我上去跟它打个招呼！', pinyin: 'Nà wǒ shàngqù gēn tā dǎ ge zhāohu!', meaning: 'Thế để mình lên chào nó một tiếng!' } }
        ]
      },
      {
        who: { emoji: '🐘', hanzi: '大象老板', pinyin: 'dàxiàng lǎobǎn', meaning: 'ông chủ Voi' },
        say: { hanzi: '就租这里！公司什么时候能搬进来？', pinyin: 'Jiù zū zhèlǐ! Gōngsī shénme shíhou néng bān jìnlái?', meaning: 'Thuê chỗ này luôn! Bao giờ công ty ta dọn vào được?' },
        options: [
          { hanzi: '签完合同，下周就可以。', pinyin: 'Qiānwán hétong, xià zhōu jiù kěyǐ.', meaning: 'Ký xong hợp đồng, tuần sau là được ạ.', reply: { hanzi: '太好了！这盆竹子送你，别吃！', pinyin: 'Tài hǎo le! Zhè pén zhúzi sòng nǐ, bié chī!', meaning: 'Tuyệt! Tặng cháu chậu trúc này, đừng ăn nhé!' } },
          { hanzi: '从右边的门搬进来。', pinyin: 'Cóng yòubian de mén bān jìnlái.', meaning: 'Dọn vào bằng cửa bên phải ạ.', reply: { hanzi: '门我看见了，那是哪天呢？', pinyin: 'Mén wǒ kànjiàn le, nà shì nǎ tiān ne?', meaning: 'Cửa thì ta thấy rồi, nhưng là hôm nào?' } },
          { hanzi: '我上周搬了一把椅子。', pinyin: 'Wǒ shàng zhōu bān le yì bǎ yǐzi.', meaning: 'Tuần trước cháu bê một cái ghế.', reply: { hanzi: '一把哪儿够？我有二十个员工！', pinyin: 'Yì bǎ nǎr gòu? Wǒ yǒu èrshí gè yuángōng!', meaning: 'Một cái sao đủ? Ta có hai mươi nhân viên!' } }
        ]
      }
    ],
    souvenir: { emoji: '🪴', hanzi: '小竹子', pinyin: 'xiǎo zhúzi', meaning: 'chậu trúc nhỏ' }
  },
  {
    key: 'moving',
    level: 'HSK3',
    emoji: '🚚',
    hanzi: '搬家',
    pinyin: 'bānjiā',
    meaning: 'Chuyển nhà',
    sky: 'day',
    decor: ['📦', '🚚', '🛋️', '🧹', '🪑'],
    intro: 'Bà Rùa dọn sang nhà con gái, gấu đến phụ một tay. Có một chiếc thùng bí mật...',
    scenes: [
      {
        who: { emoji: '🐂', hanzi: '牛师傅', pinyin: 'Niú shīfu', meaning: 'chú Trâu chuyển nhà' },
        say: { hanzi: '箱子都在这儿了，先搬哪个？', pinyin: 'Xiāngzi dōu zài zhèr le, xiān bān nǎge?', meaning: 'Thùng ở cả đây rồi, bê cái nào trước?' },
        options: [
          { hanzi: '先搬重的，再搬轻的。', pinyin: 'Xiān bān zhòng de, zài bān qīng de.', meaning: 'Bê cái nặng trước, cái nhẹ sau ạ.', reply: { hanzi: '好，重的都交给我！', pinyin: 'Hǎo, zhòng de dōu jiāo gěi wǒ!', meaning: 'Được, cái nặng cứ để chú!' } },
          { hanzi: '先生，您贵姓？', pinyin: 'Xiānsheng, nín guìxìng?', meaning: 'Thưa chú, chú họ gì ạ?', reply: { hanzi: '我姓牛！快说，先搬哪个？', pinyin: 'Wǒ xìng Niú! Kuài shuō, xiān bān nǎge?', meaning: 'Chú họ Ngưu! Nói mau, bê cái nào trước?' } },
          { hanzi: '先搬完，再开始搬。', pinyin: 'Xiān bānwán, zài kāishǐ bān.', meaning: 'Bê xong trước, rồi mới bắt đầu bê ạ.', reply: { hanzi: '都搬完了，还搬什么啊？', pinyin: 'Dōu bānwán le, hái bān shénme a?', meaning: 'Bê xong hết rồi thì còn bê gì nữa?' } }
        ]
      },
      {
        who: { emoji: '🐜', hanzi: '小蚂蚁', pinyin: 'xiǎo mǎyǐ', meaning: 'kiến nhỏ' },
        say: { hanzi: '箱子上写着“小心”，里面是什么？', pinyin: 'Xiāngzi shang xiězhe "xiǎoxīn", lǐmiàn shì shénme?', meaning: 'Trên thùng ghi "Cẩn thận", bên trong là gì thế?' },
        options: [
          { hanzi: '是奶奶的碗，别打破了。', pinyin: 'Shì nǎinai de wǎn, bié dǎpò le.', meaning: 'Là bát của bà, đừng làm vỡ nhé.', reply: { hanzi: '好，我们一百只蚂蚁一起搬！', pinyin: 'Hǎo, wǒmen yìbǎi zhī mǎyǐ yìqǐ bān!', meaning: 'Được, một trăm bạn kiến cùng khiêng!' } },
          { hanzi: '里面是外面。', pinyin: 'Lǐmiàn shì wàimiàn.', meaning: 'Bên trong là bên ngoài.', reply: { hanzi: '等等，我的头都晕了！', pinyin: 'Děngdeng, wǒ de tóu dōu yūn le!', meaning: 'Khoan, mình chóng cả mặt rồi!' } },
          { hanzi: '“小心”是我的同学。', pinyin: '"Xiǎoxīn" shì wǒ de tóngxué.', meaning: '"Cẩn Thận" là bạn cùng lớp của mình.', reply: { hanzi: '那快让他从箱子里出来！', pinyin: 'Nà kuài ràng tā cóng xiāngzi li chūlái!', meaning: 'Thế mau bảo bạn ấy chui ra khỏi thùng đi!' } }
        ]
      },
      {
        who: { emoji: '🦒', hanzi: '长颈鹿师傅', pinyin: 'chángjǐnglù shīfu', meaning: 'chú Hươu Cao Cổ' },
        say: { hanzi: '沙发太大了，出不了门，怎么办？', pinyin: 'Shāfā tài dà le, chū bu liǎo mén, zěnme bàn?', meaning: 'Sofa to quá, không ra khỏi cửa được, làm sao đây?' },
        options: [
          { hanzi: '先把沙发腿拿下来吧。', pinyin: 'Xiān bǎ shāfā tuǐ ná xiàlái ba.', meaning: 'Mình tháo chân sofa ra trước đi ạ.', reply: { hanzi: '好办法！你看，出来了！', pinyin: 'Hǎo bànfǎ! Nǐ kàn, chūlái le!', meaning: 'Cách hay! Nhìn này, ra được rồi!' } },
          { hanzi: '那就别让它出门玩儿。', pinyin: 'Nà jiù bié ràng tā chūmén wánr.', meaning: 'Thế thì đừng cho nó ra ngoài chơi.', reply: { hanzi: '它不是去玩儿，是去新家！', pinyin: 'Tā bú shì qù wánr, shì qù xīn jiā!', meaning: 'Nó có đi chơi đâu, nó về nhà mới!' } },
          { hanzi: '让沙发多吃点儿饭。', pinyin: 'Ràng shāfā duō chī diǎnr fàn.', meaning: 'Cho sofa ăn thêm cơm đi ạ.', reply: { hanzi: '再吃就更胖了！', pinyin: 'Zài chī jiù gèng pàng le!', meaning: 'Ăn nữa thì nó càng béo ra!' } }
        ]
      },
      {
        who: { emoji: '🐔', hanzi: '邻居大妈', pinyin: 'línjū dàmā', meaning: 'bác Gà hàng xóm' },
        say: { hanzi: '乌龟奶奶要搬到哪儿去啊？', pinyin: 'Wūguī nǎinai yào bāndào nǎr qù a?', meaning: 'Bà Rùa dọn đi đâu thế cháu?' },
        options: [
          { hanzi: '搬到女儿家，离这儿不远。', pinyin: 'Bāndào nǚ\'ér jiā, lí zhèr bù yuǎn.', meaning: 'Sang nhà con gái ạ, cách đây không xa.', reply: { hanzi: '那我周末给她送鸡蛋去！', pinyin: 'Nà wǒ zhōumò gěi tā sòng jīdàn qù!', meaning: 'Thế cuối tuần bác mang trứng sang cho bà!' } },
          { hanzi: '冰箱已经搬到车上了。', pinyin: 'Bīngxiāng yǐjīng bāndào chē shang le.', meaning: 'Tủ lạnh đã chuyển lên xe rồi ạ.', reply: { hanzi: '我问奶奶，没问冰箱！', pinyin: 'Wǒ wèn nǎinai, méi wèn bīngxiāng!', meaning: 'Bác hỏi bà Rùa, có hỏi tủ lạnh đâu!' } },
          { hanzi: '奶奶下午三点搬。', pinyin: 'Nǎinai xiàwǔ sān diǎn bān.', meaning: 'Ba giờ chiều bà chuyển ạ.', reply: { hanzi: '时间我知道了，地方呢？', pinyin: 'Shíjiān wǒ zhīdào le, dìfang ne?', meaning: 'Giờ thì bác biết rồi, còn chỗ nào?' } }
        ]
      },
      {
        who: { emoji: '🐢', hanzi: '乌龟奶奶', pinyin: 'wūguī nǎinai', meaning: 'bà Rùa' },
        say: { hanzi: '这是最后一个箱子，猜猜给谁的？', pinyin: 'Zhè shì zuìhòu yí gè xiāngzi, cāicai gěi shéi de?', meaning: 'Đây là chiếc thùng cuối cùng, đoán xem cho ai nào?' },
        options: [
          { hanzi: '不会是给我的吧？', pinyin: 'Bú huì shì gěi wǒ de ba?', meaning: 'Chẳng lẽ là cho cháu ạ?', reply: { hanzi: '就是你！这个老茶壶送给你！', pinyin: 'Jiù shì nǐ! Zhège lǎo cháhú sòng gěi nǐ!', meaning: 'Chính là cháu! Tặng cháu ấm trà cũ này!' } },
          { hanzi: '给我一杯咖啡，谢谢。', pinyin: 'Gěi wǒ yì bēi kāfēi, xièxie.', meaning: 'Cho cháu một ly cà phê, cảm ơn.', reply: { hanzi: '你当我是服务员啊？', pinyin: 'Nǐ dāng wǒ shì fúwùyuán a?', meaning: 'Cháu tưởng bà là phục vụ à?' } },
          { hanzi: '给我搬到五楼去。', pinyin: 'Gěi wǒ bāndào wǔ lóu qù.', meaning: 'Bê lên tầng năm cho cháu.', reply: { hanzi: '我走到五楼，天都黑了！', pinyin: 'Wǒ zǒudào wǔ lóu, tiān dōu hēi le!', meaning: 'Bà bò lên tới tầng năm thì trời tối mất!' } }
        ]
      }
    ],
    souvenir: { emoji: '🫖', hanzi: '茶壶', pinyin: 'cháhú', meaning: 'ấm trà' }
  },
  {
    key: 'bank',
    level: 'HSK4',
    emoji: '🏦',
    hanzi: '银行',
    pinyin: 'yínháng',
    meaning: 'Ngân hàng',
    sky: 'indoor',
    decor: ['🏦', '💳', '💰', '🧾', '💵'],
    intro: 'Chú Hà Mã muốn hỏi vay mua nhà mà run quá, gấu đi cùng cho chú vững bụng.',
    scenes: [
      {
        who: { emoji: '🐶', hanzi: '大堂经理', pinyin: 'dàtáng jīnglǐ', meaning: 'bạn Cún đón khách ở sảnh' },
        say: { hanzi: '您好！请先取号，您办什么业务？', pinyin: 'Nín hǎo! Qǐng xiān qǔ hào, nín bàn shénme yèwù?', meaning: 'Xin chào! Mời lấy số trước, bạn cần làm thủ tục gì ạ?' },
        options: [
          { hanzi: '我们想了解一下房贷。', pinyin: 'Wǒmen xiǎng liǎojiě yíxià fángdài.', meaning: 'Chúng mình muốn tìm hiểu vay mua nhà.', reply: { hanzi: '好的，请坐，马上就到您！', pinyin: 'Hǎo de, qǐng zuò, mǎshàng jiù dào nín!', meaning: 'Vâng, mời ngồi, sắp đến lượt bạn rồi!' } },
          { hanzi: '我只吃竹叶，不吃别的。', pinyin: 'Wǒ zhǐ chī zhúyè, bù chī biéde.', meaning: 'Mình chỉ ăn lá trúc, không ăn thứ khác.', reply: { hanzi: '是业务，不是竹叶！', pinyin: 'Shì yèwù, bú shì zhúyè!', meaning: 'Là "yèwù" (thủ tục), không phải "zhúyè" (lá trúc)!' } },
          { hanzi: '我的手机号码换了。', pinyin: 'Wǒ de shǒujī hàomǎ huàn le.', meaning: 'Mình đổi số điện thoại rồi.', reply: { hanzi: '我说的是排队的号！', pinyin: 'Wǒ shuō de shì páiduì de hào!', meaning: 'Mình nói số xếp hàng cơ mà!' } }
        ]
      },
      {
        who: { emoji: '🦛', hanzi: '河马先生', pinyin: 'hémǎ xiānsheng', meaning: 'chú Hà Mã' },
        say: { hanzi: '我越来越紧张，手都出汗了，怎么办？', pinyin: 'Wǒ yuèláiyuè jǐnzhāng, shǒu dōu chū hàn le, zěnme bàn?', meaning: 'Chú càng lúc càng hồi hộp, tay toát cả mồ hôi, làm sao đây?' },
        options: [
          { hanzi: '别担心，我陪您一起问。', pinyin: 'Bié dānxīn, wǒ péi nín yìqǐ wèn.', meaning: 'Chú đừng lo, cháu cùng hỏi với chú.', reply: { hanzi: '有你在，我就放心多了！', pinyin: 'Yǒu nǐ zài, wǒ jiù fàngxīn duō le!', meaning: 'Có cháu ở đây, chú yên tâm hơn nhiều!' } },
          { hanzi: '那您应该跑得越来越快。', pinyin: 'Nà nín yīnggāi pǎo de yuèláiyuè kuài.', meaning: 'Thế thì chú phải chạy càng lúc càng nhanh.', reply: { hanzi: '我是来银行，不是来比赛！', pinyin: 'Wǒ shì lái yínháng, bú shì lái bǐsài!', meaning: 'Chú đến ngân hàng chứ có đi thi chạy đâu!' } },
          { hanzi: '没关系，把银行搬回家吧。', pinyin: 'Méi guānxi, bǎ yínháng bān huí jiā ba.', meaning: 'Không sao, khuân ngân hàng về nhà đi ạ.', reply: { hanzi: '那我更紧张了，太重了！', pinyin: 'Nà wǒ gèng jǐnzhāng le, tài zhòng le!', meaning: 'Thế chú càng run hơn, nặng lắm!' } }
        ]
      },
      {
        who: { emoji: '🦉', hanzi: '信贷员', pinyin: 'xìndàiyuán', meaning: 'cô Cú chuyên viên tín dụng' },
        say: { hanzi: '你这位客户的收入稳定吗？', pinyin: 'Nǐ zhè wèi kèhù de shōurù wěndìng ma?', meaning: 'Khách này của cháu thu nhập có ổn định không?' },
        options: [
          { hanzi: '很稳定，他工作十几年了。', pinyin: 'Hěn wěndìng, tā gōngzuò shíjǐ nián le.', meaning: 'Ổn định lắm ạ, chú ấy đi làm hơn mười năm rồi.', reply: { hanzi: '好，那请他准备收入证明。', pinyin: 'Hǎo, nà qǐng tā zhǔnbèi shōurù zhèngmíng.', meaning: 'Tốt, vậy nhờ chú ấy chuẩn bị giấy xác nhận thu nhập.' } },
          { hanzi: '他站得很稳，不会摔倒。', pinyin: 'Tā zhàn de hěn wěn, bú huì shuāidǎo.', meaning: 'Chú ấy đứng vững lắm, không ngã đâu ạ.', reply: { hanzi: '我问的是收入，不是腿！', pinyin: 'Wǒ wèn de shì shōurù, bú shì tuǐ!', meaning: 'Cô hỏi thu nhập, có hỏi chân đâu!' } },
          { hanzi: '很稳定，他每天换工作。', pinyin: 'Hěn wěndìng, tā měi tiān huàn gōngzuò.', meaning: 'Ổn định lắm, ngày nào chú ấy cũng đổi việc.', reply: { hanzi: '天天换，还叫稳定吗？', pinyin: 'Tiāntiān huàn, hái jiào wěndìng ma?', meaning: 'Ngày nào cũng đổi mà gọi là ổn định à?' } }
        ]
      },
      {
        who: { emoji: '🦔', hanzi: '刺猬职员', pinyin: 'cìwei zhíyuán', meaning: 'bạn Nhím nhân viên' },
        say: { hanzi: '贷款要按月还，他打算贷多少年？', pinyin: 'Dàikuǎn yào àn yuè huán, tā dǎsuàn dài duōshao nián?', meaning: 'Khoản vay trả theo tháng, chú ấy định vay bao nhiêu năm?' },
        options: [
          { hanzi: '他打算贷二十年。', pinyin: 'Tā dǎsuàn dài èrshí nián.', meaning: 'Chú ấy định vay hai mươi năm.', reply: { hanzi: '好，我来算一下每月还多少。', pinyin: 'Hǎo, wǒ lái suàn yíxià měi yuè huán duōshao.', meaning: 'Được, để mình tính xem mỗi tháng trả bao nhiêu.' } },
          { hanzi: '他二十年没洗澡了。', pinyin: 'Tā èrshí nián méi xǐzǎo le.', meaning: 'Chú ấy hai mươi năm chưa tắm rồi.', reply: { hanzi: '什么？还是先洗澡再贷款吧！', pinyin: 'Shénme? Háishi xiān xǐzǎo zài dàikuǎn ba!', meaning: 'Hả? Thôi tắm trước rồi hãy vay nhé!' } },
          { hanzi: '他还戴着一顶大帽子。', pinyin: 'Tā hái dàizhe yì dǐng dà màozi.', meaning: 'Chú ấy còn đội một cái mũ to.', reply: { hanzi: '是贷款，不是戴帽子！', pinyin: 'Shì dàikuǎn, bú shì dài màozi!', meaning: 'Là vay tiền, có phải đội mũ đâu!' } }
        ]
      },
      {
        who: { emoji: '🐷', hanzi: '小猪行长', pinyin: 'xiǎozhū hángzhǎng', meaning: 'chú Heo giám đốc' },
        say: { hanzi: '材料都交了，你还有别的问题吗？', pinyin: 'Cáiliào dōu jiāo le, nǐ hái yǒu biéde wèntí ma?', meaning: 'Nộp đủ giấy tờ rồi, cháu còn câu hỏi nào khác không?' },
        options: [
          { hanzi: '请问，大概多久有结果？', pinyin: 'Qǐngwèn, dàgài duōjiǔ yǒu jiéguǒ?', meaning: 'Cho cháu hỏi, khoảng bao lâu có kết quả ạ?', reply: { hanzi: '我们会通知的。存钱罐送给你！', pinyin: 'Wǒmen huì tōngzhī de. Cúnqiánguàn sòng gěi nǐ!', meaning: 'Ngân hàng sẽ báo nhé. Tặng cháu chú heo đất!' } },
          { hanzi: '别的熊猫都在家呢。', pinyin: 'Biéde xióngmāo dōu zài jiā ne.', meaning: 'Những bạn gấu trúc khác đều ở nhà ạ.', reply: { hanzi: '我没有找别的熊猫啊！', pinyin: 'Wǒ méiyǒu zhǎo biéde xióngmāo a!', meaning: 'Chú có tìm gấu trúc nào khác đâu!' } },
          { hanzi: '材料很香，再来一盘吧。', pinyin: 'Cáiliào hěn xiāng, zài lái yì pán ba.', meaning: 'Giấy tờ thơm quá, cho thêm một đĩa ạ.', reply: { hanzi: '难道你把材料吃了？！', pinyin: 'Nándào nǐ bǎ cáiliào chī le?!', meaning: 'Chẳng lẽ cháu ăn mất giấy tờ rồi?!' } }
        ]
      }
    ],
    souvenir: { emoji: '🐷', hanzi: '存钱罐', pinyin: 'cúnqiánguàn', meaning: 'heo đất' }
  },
  {
    key: 'contract',
    level: 'HSK4',
    emoji: '📝',
    hanzi: '签合同',
    pinyin: 'qiān hétong',
    meaning: 'Ký hợp đồng',
    sky: 'indoor',
    decor: ['📝', '🤝', '📄', '🏠', '☕'],
    intro: 'Chú Hà Mã chốt mua nhà của bà Rùa! Hôm nay hai bên ký hợp đồng, mà bà Rùa thì... rất từ tốn.',
    scenes: [
      {
        who: { emoji: '🦊', hanzi: '狐狸经理', pinyin: 'húli jīnglǐ', meaning: 'cô Cáo quản lý' },
        say: { hanzi: '今天签合同，双方的证件都带齐了吗？', pinyin: 'Jīntiān qiān hétong, shuāngfāng de zhèngjiàn dōu dàiqí le ma?', meaning: 'Hôm nay ký hợp đồng, giấy tờ hai bên mang đủ chưa?' },
        options: [
          { hanzi: '都带齐了，我检查了两遍。', pinyin: 'Dōu dàiqí le, wǒ jiǎnchá le liǎng biàn.', meaning: 'Đủ cả rồi ạ, cháu kiểm tra hai lượt rồi.', reply: { hanzi: '真仔细！请大家坐下吧！', pinyin: 'Zhēn zǐxì! Qǐng dàjiā zuòxià ba!', meaning: 'Cẩn thận lắm! Mời mọi người ngồi!' } },
          { hanzi: '带了，一共两双袜子。', pinyin: 'Dài le, yígòng liǎng shuāng wàzi.', meaning: 'Mang rồi ạ, tổng cộng hai đôi tất.', reply: { hanzi: '我要证件，袜子你自己穿！', pinyin: 'Wǒ yào zhèngjiàn, wàzi nǐ zìjǐ chuān!', meaning: 'Cô cần giấy tờ, tất thì cháu tự đi nhé!' } },
          { hanzi: '他们站得非常整齐。', pinyin: 'Tāmen zhàn de fēicháng zhěngqí.', meaning: 'Họ đứng thẳng hàng lắm ạ.', reply: { hanzi: '是来签字，又不是来做操！', pinyin: 'Shì lái qiānzì, yòu bú shì lái zuòcāo!', meaning: 'Đến ký tên, có phải tập thể dục đâu!' } }
        ]
      },
      {
        who: { emoji: '🐢', hanzi: '乌龟奶奶', pinyin: 'wūguī nǎinai', meaning: 'bà Rùa' },
        say: { hanzi: '合同上的字太小，我看不清怎么办？', pinyin: 'Hétong shang de zì tài xiǎo, wǒ kàn bu qīng zěnme bàn?', meaning: 'Chữ trên hợp đồng nhỏ quá, bà nhìn không rõ thì sao?' },
        options: [
          { hanzi: '别着急，我一条一条念给您听。', pinyin: 'Bié zháojí, wǒ yì tiáo yì tiáo niàn gěi nín tīng.', meaning: 'Bà đừng vội, cháu đọc từng điều cho bà nghe.', reply: { hanzi: '好，慢慢念，我从来不着急！', pinyin: 'Hǎo, mànmàn niàn, wǒ cónglái bù zháojí!', meaning: 'Được, đọc từ từ, bà có vội bao giờ đâu!' } },
          { hanzi: '没事，小字会长大的。', pinyin: 'Méi shì, xiǎo zì huì zhǎngdà de.', meaning: 'Không sao, chữ nhỏ rồi sẽ lớn ạ.', reply: { hanzi: '等它长大，我都两百岁了！', pinyin: 'Děng tā zhǎngdà, wǒ dōu liǎngbǎi suì le!', meaning: 'Đợi nó lớn thì bà hai trăm tuổi mất!' } },
          { hanzi: '那您把眼睛闭上再看。', pinyin: 'Nà nín bǎ yǎnjing bìshang zài kàn.', meaning: 'Thế bà nhắm mắt lại rồi xem.', reply: { hanzi: '闭上眼睛，连你都看不见了！', pinyin: 'Bìshang yǎnjing, lián nǐ dōu kàn bu jiàn le!', meaning: 'Nhắm mắt thì đến cháu bà cũng chẳng thấy!' } }
        ]
      },
      {
        who: { emoji: '🦛', hanzi: '河马先生', pinyin: 'hémǎ xiānsheng', meaning: 'chú Hà Mã' },
        say: { hanzi: '签字以前，我应该注意什么？', pinyin: 'Qiānzì yǐqián, wǒ yīnggāi zhùyì shénme?', meaning: 'Trước khi ký tên, chú nên chú ý điều gì?' },
        options: [
          { hanzi: '先看清楚，不懂就问。', pinyin: 'Xiān kàn qīngchu, bù dǒng jiù wèn.', meaning: 'Xem kỹ trước, chỗ nào không hiểu thì hỏi ạ.', reply: { hanzi: '那我先问：定金写在哪儿了？', pinyin: 'Nà wǒ xiān wèn: dìngjīn xiě zài nǎr le?', meaning: 'Vậy chú hỏi luôn: tiền đặt cọc ghi ở đâu?' } },
          { hanzi: '签完字以后再看合同。', pinyin: 'Qiānwán zì yǐhòu zài kàn hétong.', meaning: 'Ký xong rồi hãy đọc hợp đồng.', reply: { hanzi: '你说反了！先看再签！', pinyin: 'Nǐ shuōfǎn le! Xiān kàn zài qiān!', meaning: 'Cháu nói ngược rồi! Đọc trước, ký sau!' } },
          { hanzi: '请注意，火车马上进站。', pinyin: 'Qǐng zhùyì, huǒchē mǎshàng jìn zhàn.', meaning: 'Xin chú ý, tàu sắp vào ga.', reply: { hanzi: '这里是办公室，哪儿来的火车？', pinyin: 'Zhèlǐ shì bàngōngshì, nǎr lái de huǒchē?', meaning: 'Đây là văn phòng, tàu ở đâu ra?' } }
        ]
      },
      {
        who: { emoji: '🐐', hanzi: '山羊律师', pinyin: 'shānyáng lǜshī', meaning: 'luật sư Dê' },
        say: { hanzi: '万一有人违约，合同里写清楚了吗？', pinyin: 'Wànyī yǒu rén wéiyuē, hétong li xiě qīngchu le ma?', meaning: 'Lỡ có bên vi phạm hợp đồng, trong hợp đồng ghi rõ chưa?' },
        options: [
          { hanzi: '写清楚了，在第八条。', pinyin: 'Xiě qīngchu le, zài dì bā tiáo.', meaning: 'Ghi rõ rồi ạ, ở điều tám.', reply: { hanzi: '很好，写清楚大家都放心。', pinyin: 'Hěn hǎo, xiě qīngchu dàjiā dōu fàngxīn.', meaning: 'Tốt lắm, ghi rõ thì ai cũng yên tâm.' } },
          { hanzi: '一万个人？坐不下吧！', pinyin: 'Yíwàn gè rén? Zuò bu xià ba!', meaning: 'Một vạn người ạ? Không đủ chỗ ngồi đâu!', reply: { hanzi: '我说“万一”，不是“一万”！', pinyin: 'Wǒ shuō "wànyī", bú shì "yíwàn"!', meaning: 'Bác nói "lỡ như", có nói "một vạn" đâu!' } },
          { hanzi: '合同的字写得比我好看。', pinyin: 'Hétong de zì xiě de bǐ wǒ hǎokàn.', meaning: 'Chữ hợp đồng viết đẹp hơn chữ cháu.', reply: { hanzi: '那是打印的，当然好看！', pinyin: 'Nà shì dǎyìn de, dāngrán hǎokàn!', meaning: 'Chữ in mà, tất nhiên là đẹp!' } }
        ]
      },
      {
        who: { emoji: '🐢', hanzi: '乌龟奶奶', pinyin: 'wūguī nǎinai', meaning: 'bà Rùa' },
        say: { hanzi: '我终于签完字了！你等得着急了吧？', pinyin: 'Wǒ zhōngyú qiānwán zì le! Nǐ děng de zháojí le ba?', meaning: 'Cuối cùng bà cũng ký xong! Cháu đợi sốt ruột rồi phải không?' },
        options: [
          { hanzi: '一点儿也不急，恭喜您！', pinyin: 'Yìdiǎnr yě bù jí, gōngxǐ nín!', meaning: 'Không sốt ruột chút nào ạ, chúc mừng bà!', reply: { hanzi: '你真有耐心！这支钢笔送给你！', pinyin: 'Nǐ zhēn yǒu nàixīn! Zhè zhī gāngbǐ sòng gěi nǐ!', meaning: 'Cháu kiên nhẫn thật! Tặng cháu cây bút máy này!' } },
          { hanzi: '那您快开始签字吧。', pinyin: 'Nà nín kuài kāishǐ qiānzì ba.', meaning: 'Thế bà mau bắt đầu ký đi ạ.', reply: { hanzi: '刚签完！你想等到明天吗？', pinyin: 'Gāng qiānwán! Nǐ xiǎng děngdào míngtiān ma?', meaning: 'Vừa ký xong mà! Cháu muốn đợi tới mai à?' } },
          { hanzi: '对，公共汽车还没来。', pinyin: 'Duì, gōnggòng qìchē hái méi lái.', meaning: 'Vâng, xe buýt vẫn chưa đến ạ.', reply: { hanzi: '原来你等的不是我啊！', pinyin: 'Yuánlái nǐ děng de bú shì wǒ a!', meaning: 'Hoá ra cháu có đợi bà đâu!' } }
        ]
      }
    ],
    souvenir: { emoji: '🖋️', hanzi: '钢笔', pinyin: 'gāngbǐ', meaning: 'bút máy' }
  },
  {
    key: 'renovation',
    level: 'HSK4',
    emoji: '🔨',
    hanzi: '装修',
    pinyin: 'zhuāngxiū',
    meaning: 'Sửa sang nhà',
    sky: 'indoor',
    decor: ['🔨', '🪜', '🎨', '🧱', '🪟'],
    intro: 'Nhà mới của chú Hà Mã đang sửa sang. Chú chỉ có một ước mơ: bồn tắm thật to!',
    scenes: [
      {
        who: { emoji: '🦫', hanzi: '海狸师傅', pinyin: 'hǎilí shīfu', meaning: 'chú thợ Hải Ly' },
        say: { hanzi: '河马先生想把墙刷成什么颜色？', pinyin: 'Hémǎ xiānsheng xiǎng bǎ qiáng shuāchéng shénme yánsè?', meaning: 'Chú Hà Mã muốn sơn tường màu gì?' },
        options: [
          { hanzi: '浅蓝色，看起来像河水。', pinyin: 'Qiǎnlánsè, kàn qǐlái xiàng héshuǐ.', meaning: 'Xanh nhạt ạ, trông như nước sông.', reply: { hanzi: '果然是河马，在家也想着河！', pinyin: 'Guǒrán shì hémǎ, zài jiā yě xiǎngzhe hé!', meaning: 'Đúng là hà mã, ở nhà cũng nhớ sông!' } },
          { hanzi: '他每天刷两次牙。', pinyin: 'Tā měi tiān shuā liǎng cì yá.', meaning: 'Mỗi ngày chú ấy đánh răng hai lần.', reply: { hanzi: '好习惯！不过我刷的是墙！', pinyin: 'Hǎo xíguàn! Búguò wǒ shuā de shì qiáng!', meaning: 'Thói quen tốt! Nhưng chú quét sơn tường cơ!' } },
          { hanzi: '他想把我刷成绿色。', pinyin: 'Tā xiǎng bǎ wǒ shuāchéng lǜsè.', meaning: 'Chú ấy muốn sơn cháu thành màu xanh lá.', reply: { hanzi: '那可不行，你黑白的最好看！', pinyin: 'Nà kě bùxíng, nǐ hēibái de zuì hǎokàn!', meaning: 'Không được, cháu đen trắng là đẹp nhất!' } }
        ]
      },
      {
        who: { emoji: '🦛', hanzi: '河马先生', pinyin: 'hémǎ xiānsheng', meaning: 'chú Hà Mã' },
        say: { hanzi: '我想把这面墙拆掉，行不行？', pinyin: 'Wǒ xiǎng bǎ zhè miàn qiáng chāidiào, xíng bu xíng?', meaning: 'Chú muốn đập bức tường này đi, được không?' },
        options: [
          { hanzi: '先问问师傅是不是承重墙。', pinyin: 'Xiān wènwen shīfu shì bu shì chéngzhòngqiáng.', meaning: 'Hỏi thợ xem có phải tường chịu lực không đã ạ.', reply: { hanzi: '对，安全第一，我去问问！', pinyin: 'Duì, ānquán dì yī, wǒ qù wènwen!', meaning: 'Đúng, an toàn là trên hết, để chú đi hỏi!' } },
          { hanzi: '行，这碗面我帮您吃。', pinyin: 'Xíng, zhè wǎn miàn wǒ bāng nín chī.', meaning: 'Được, bát mì này cháu ăn giúp chú.', reply: { hanzi: '是一面墙，不是一碗面！', pinyin: 'Shì yí miàn qiáng, bú shì yì wǎn miàn!', meaning: 'Là một bức tường, không phải một bát mì!' } },
          { hanzi: '不行，墙说它怕疼。', pinyin: 'Bùxíng, qiáng shuō tā pà téng.', meaning: 'Không được, bức tường bảo nó sợ đau.', reply: { hanzi: '你什么时候学会墙的语言了？', pinyin: 'Nǐ shénme shíhou xuéhuì qiáng de yǔyán le?', meaning: 'Cháu học được tiếng tường từ bao giờ thế?' } }
        ]
      },
      {
        who: { emoji: '🦩', hanzi: '设计师', pinyin: 'shèjìshī', meaning: 'bạn Hồng Hạc thiết kế' },
        say: { hanzi: '浴缸比床还大，你不觉得奇怪吗？', pinyin: 'Yùgāng bǐ chuáng hái dà, nǐ bù juéde qíguài ma?', meaning: 'Bồn tắm còn to hơn cái giường, bạn không thấy lạ à?' },
        options: [
          { hanzi: '不奇怪，因为他是河马啊！', pinyin: 'Bù qíguài, yīnwèi tā shì hémǎ a!', meaning: 'Không lạ, vì chú ấy là hà mã mà!', reply: { hanzi: '也对！那就按他的意思做！', pinyin: 'Yě duì! Nà jiù àn tā de yìsi zuò!', meaning: 'Cũng đúng! Vậy cứ làm theo ý chú ấy!' } },
          { hanzi: '奇怪，床怎么比浴缸大？', pinyin: 'Qíguài, chuáng zěnme bǐ yùgāng dà?', meaning: 'Lạ thật, sao giường lại to hơn bồn tắm?', reply: { hanzi: '你是不是把图拿反了？', pinyin: 'Nǐ shì bu shì bǎ tú náfǎn le?', meaning: 'Có phải bạn cầm ngược bản vẽ không đấy?' } },
          { hanzi: '不奇怪，碗我都洗好了。', pinyin: 'Bù qíguài, wǎn wǒ dōu xǐhǎo le.', meaning: 'Không lạ, bát mình rửa xong hết rồi.', reply: { hanzi: '你在浴缸里洗碗？！', pinyin: 'Nǐ zài yùgāng li xǐ wǎn?!', meaning: 'Bạn rửa bát trong bồn tắm á?!' } }
        ]
      },
      {
        who: { emoji: '🐓', hanzi: '公鸡邻居', pinyin: 'gōngjī línjū', meaning: 'bác Gà Trống hàng xóm' },
        say: { hanzi: '你们装修太吵了！几点能停？', pinyin: 'Nǐmen zhuāngxiū tài chǎo le! Jǐ diǎn néng tíng?', meaning: 'Sửa nhà ồn quá! Mấy giờ mới ngừng được?' },
        options: [
          { hanzi: '真抱歉，我们十二点就停。', pinyin: 'Zhēn bàoqiàn, wǒmen shí\'èr diǎn jiù tíng.', meaning: 'Cháu xin lỗi bác, mười hai giờ là ngừng ạ.', reply: { hanzi: '那好，我要睡午觉，明早还得打鸣！', pinyin: 'Nà hǎo, wǒ yào shuì wǔjiào, míngzǎo hái děi dǎmíng!', meaning: 'Được, bác còn ngủ trưa, sáng mai phải gáy nữa!' } },
          { hanzi: '停车场在地下一层。', pinyin: 'Tíngchēchǎng zài dìxià yī céng.', meaning: 'Bãi đỗ xe ở tầng hầm một ạ.', reply: { hanzi: '我没有车，我只有翅膀！', pinyin: 'Wǒ méiyǒu chē, wǒ zhǐ yǒu chìbǎng!', meaning: 'Bác không có xe, bác chỉ có cánh thôi!' } },
          { hanzi: '谢谢，我也觉得很好听。', pinyin: 'Xièxie, wǒ yě juéde hěn hǎotīng.', meaning: 'Cảm ơn bác, cháu cũng thấy hay lắm.', reply: { hanzi: '我说很吵，没说好听！', pinyin: 'Wǒ shuō hěn chǎo, méi shuō hǎotīng!', meaning: 'Bác bảo ồn, có khen hay đâu!' } }
        ]
      },
      {
        who: { emoji: '🦫', hanzi: '海狸师傅', pinyin: 'hǎilí shīfu', meaning: 'chú thợ Hải Ly' },
        say: { hanzi: '终于装修完了！你检查得怎么样？', pinyin: 'Zhōngyú zhuāngxiū wán le! Nǐ jiǎnchá de zěnmeyàng?', meaning: 'Cuối cùng cũng sửa xong! Cháu kiểm tra thấy thế nào?' },
        options: [
          { hanzi: '质量很好，连窗户都擦亮了！', pinyin: 'Zhìliàng hěn hǎo, lián chuānghu dōu cāliàng le!', meaning: 'Chất lượng tốt lắm, đến cửa sổ cũng lau sáng bóng!', reply: { hanzi: '你满意就好！这把刷子送给你！', pinyin: 'Nǐ mǎnyì jiù hǎo! Zhè bǎ shuāzi sòng gěi nǐ!', meaning: 'Cháu hài lòng là tốt rồi! Tặng cháu cây cọ này!' } },
          { hanzi: '医生说我很健康。', pinyin: 'Yīshēng shuō wǒ hěn jiànkāng.', meaning: 'Bác sĩ bảo cháu rất khoẻ ạ.', reply: { hanzi: '是检查房子，不是检查身体！', pinyin: 'Shì jiǎnchá fángzi, bú shì jiǎnchá shēntǐ!', meaning: 'Kiểm tra nhà, có phải khám sức khoẻ đâu!' } },
          { hanzi: '很好，那什么时候开始装修？', pinyin: 'Hěn hǎo, nà shénme shíhou kāishǐ zhuāngxiū?', meaning: 'Tốt ạ, thế bao giờ bắt đầu sửa?', reply: { hanzi: '啊？那我这两个月在干什么？', pinyin: 'Á? Nà wǒ zhè liǎng gè yuè zài gàn shénme?', meaning: 'Hả? Thế hai tháng nay chú làm gì ở đây?' } }
        ]
      }
    ],
    souvenir: { emoji: '🖌️', hanzi: '刷子', pinyin: 'shuāzi', meaning: 'cây cọ sơn' }
  },
  {
    key: 'propertymgmt',
    level: 'HSK4',
    emoji: '🔧',
    hanzi: '物业中心',
    pinyin: 'wùyè zhōngxīn',
    meaning: 'Ban quản lý toà nhà',
    sky: 'day',
    decor: ['🏢', '🔧', '📦', '🚪', '🌧️'],
    intro: 'Chú Hà Mã dọn vào nhà mới, tắm một trận đã đời. Rồi tầng dưới bỗng... mưa trong nhà!',
    scenes: [
      {
        who: { emoji: '🦭', hanzi: '海豹前台', pinyin: 'hǎibào qiántái', meaning: 'bạn Hải Cẩu lễ tân' },
        say: { hanzi: '您好，物业中心！需要帮您做什么？', pinyin: 'Nín hǎo, wùyè zhōngxīn! Xūyào bāng nín zuò shénme?', meaning: 'Xin chào, ban quản lý toà nhà đây! Bạn cần giúp gì ạ?' },
        options: [
          { hanzi: '我想帮业主办一张停车卡。', pinyin: 'Wǒ xiǎng bāng yèzhǔ bàn yì zhāng tíngchēkǎ.', meaning: 'Mình muốn làm thẻ đỗ xe giúp chủ nhà.', reply: { hanzi: '没问题，请先填一下表。', pinyin: 'Méi wèntí, qǐng xiān tián yíxià biǎo.', meaning: 'Được ạ, mời bạn điền mẫu đơn trước.' } },
          { hanzi: '好，我帮你把午饭吃了。', pinyin: 'Hǎo, wǒ bāng nǐ bǎ wǔfàn chī le.', meaning: 'Được, mình ăn bữa trưa giúp bạn nhé.', reply: { hanzi: '谢谢，午饭不需要帮忙！', pinyin: 'Xièxie, wǔfàn bù xūyào bāngmáng!', meaning: 'Cảm ơn, bữa trưa thì không cần giúp đâu!' } },
          { hanzi: '中心在圆的最中间。', pinyin: 'Zhōngxīn zài yuán de zuì zhōngjiān.', meaning: 'Trung tâm nằm chính giữa hình tròn.', reply: { hanzi: '你是来上数学课的吗？', pinyin: 'Nǐ shì lái shàng shùxuékè de ma?', meaning: 'Bạn đến học toán đấy à?' } }
        ]
      },
      {
        who: { emoji: '🐸', hanzi: '青蛙住户', pinyin: 'qīngwā zhùhù', meaning: 'bạn Ếch tầng dưới' },
        say: { hanzi: '楼上漏水，我家快变成河了，怎么办？', pinyin: 'Lóushàng lòu shuǐ, wǒ jiā kuài biànchéng hé le, zěnme bàn?', meaning: 'Tầng trên dột nước, nhà mình sắp thành sông rồi, làm sao đây?' },
        options: [
          { hanzi: '别着急，我马上找人来修。', pinyin: 'Bié zháojí, wǒ mǎshàng zhǎo rén lái xiū.', meaning: 'Đừng lo, mình gọi người đến sửa ngay.', reply: { hanzi: '其实……不用太快，挺舒服的！', pinyin: 'Qíshí…… búyòng tài kuài, tǐng shūfu de!', meaning: 'Thật ra... không cần gấp đâu, cũng dễ chịu lắm!' } },
          { hanzi: '谢谢，我现在不渴。', pinyin: 'Xièxie, wǒ xiànzài bù kě.', meaning: 'Cảm ơn, giờ mình không khát.', reply: { hanzi: '我不是请你喝水啊！', pinyin: 'Wǒ bú shì qǐng nǐ hē shuǐ a!', meaning: 'Mình có mời bạn uống nước đâu!' } },
          { hanzi: '恭喜！祝您天天漏水！', pinyin: 'Gōngxǐ! Zhù nín tiāntiān lòu shuǐ!', meaning: 'Chúc mừng! Chúc bạn ngày nào cũng dột!', reply: { hanzi: '这种祝福，还是留给你吧！', pinyin: 'Zhè zhǒng zhùfú, háishi liú gěi nǐ ba!', meaning: 'Lời chúc kiểu này thì bạn giữ lấy đi!' } }
        ]
      },
      {
        who: { emoji: '🦛', hanzi: '河马先生', pinyin: 'hémǎ xiānsheng', meaning: 'chú Hà Mã' },
        say: { hanzi: '难道是因为我洗澡时放水太多？', pinyin: 'Nándào shì yīnwèi wǒ xǐzǎo shí fàng shuǐ tài duō?', meaning: 'Chẳng lẽ là do lúc tắm chú xả nhiều nước quá?' },
        options: [
          { hanzi: '恐怕是，下次少放一点儿吧。', pinyin: 'Kǒngpà shì, xià cì shǎo fàng yìdiǎnr ba.', meaning: 'E là vậy, lần sau chú xả ít thôi ạ.', reply: { hanzi: '真不好意思，我去跟邻居道歉！', pinyin: 'Zhēn bù hǎoyìsi, wǒ qù gēn línjū dàoqiàn!', meaning: 'Ngại quá, để chú đi xin lỗi hàng xóm!' } },
          { hanzi: '不是，您放的盐太多了。', pinyin: 'Bú shì, nín fàng de yán tài duō le.', meaning: 'Không phải, chú cho nhiều muối quá.', reply: { hanzi: '我在洗澡，又不是在做汤！', pinyin: 'Wǒ zài xǐzǎo, yòu bú shì zài zuò tāng!', meaning: 'Chú tắm chứ có nấu canh đâu!' } },
          { hanzi: '对，所以下次要多放点儿。', pinyin: 'Duì, suǒyǐ xià cì yào duō fàng diǎnr.', meaning: 'Vâng, nên lần sau phải xả nhiều hơn.', reply: { hanzi: '再多放，整座楼都能游泳了！', pinyin: 'Zài duō fàng, zhěng zuò lóu dōu néng yóuyǒng le!', meaning: 'Xả nữa thì cả toà nhà bơi được luôn!' } }
        ]
      },
      {
        who: { emoji: '🐙', hanzi: '章鱼师傅', pinyin: 'zhāngyú shīfu', meaning: 'chú thợ Bạch Tuộc' },
        say: { hanzi: '水管修好了！还有什么坏了吗？', pinyin: 'Shuǐguǎn xiūhǎo le! Hái yǒu shénme huài le ma?', meaning: 'Sửa xong ống nước rồi! Còn gì hỏng nữa không?' },
        options: [
          { hanzi: '三楼的灯也不亮了。', pinyin: 'Sān lóu de dēng yě bú liàng le.', meaning: 'Đèn tầng ba cũng không sáng nữa ạ.', reply: { hanzi: '交给我吧，我有八只手！', pinyin: 'Jiāo gěi wǒ ba, wǒ yǒu bā zhī shǒu!', meaning: 'Cứ giao cho chú, chú có tám tay cơ mà!' } },
          { hanzi: '我不坏，我是好熊猫。', pinyin: 'Wǒ bú huài, wǒ shì hǎo xióngmāo.', meaning: 'Cháu không xấu, cháu là gấu trúc tốt.', reply: { hanzi: '哈哈，没有人说你是坏蛋！', pinyin: 'Hāhā, méiyǒu rén shuō nǐ shì huàidàn!', meaning: 'Haha, có ai bảo cháu là kẻ xấu đâu!' } },
          { hanzi: '有，昨天的天气坏极了。', pinyin: 'Yǒu, zuótiān de tiānqì huài jí le.', meaning: 'Có ạ, thời tiết hôm qua tệ hết chỗ nói.', reply: { hanzi: '天气我可修不好！', pinyin: 'Tiānqì wǒ kě xiū bu hǎo!', meaning: 'Thời tiết thì chú chịu, không sửa được!' } }
        ]
      },
      {
        who: { emoji: '🦜', hanzi: '鹦鹉经理', pinyin: 'yīngwǔ jīnglǐ', meaning: 'cô Vẹt quản lý' },
        say: { hanzi: '外面突然下起大雨，你带伞了吗？', pinyin: 'Wàimiàn tūrán xiàqǐ dàyǔ, nǐ dài sǎn le ma?', meaning: 'Bên ngoài bỗng mưa to, cháu có mang ô không?' },
        options: [
          { hanzi: '糟糕，我把伞忘在公司了！', pinyin: 'Zāogāo, wǒ bǎ sǎn wàng zài gōngsī le!', meaning: 'Chết rồi, cháu để quên ô ở công ty!', reply: { hanzi: '没关系，这把新伞送给你！', pinyin: 'Méi guānxi, zhè bǎ xīn sǎn sòng gěi nǐ!', meaning: 'Không sao, tặng cháu chiếc ô mới này!' } },
          { hanzi: '带了三个，都很甜。', pinyin: 'Dài le sān gè, dōu hěn tián.', meaning: 'Cháu mang ba quả, quả nào cũng ngọt.', reply: { hanzi: '我说“伞”，不是“三”！', pinyin: 'Wǒ shuō "sǎn", bú shì "sān"!', meaning: 'Cô nói "ô" chứ có nói "ba" đâu!' } },
          { hanzi: '没有，雨从来不带伞。', pinyin: 'Méiyǒu, yǔ cónglái bú dài sǎn.', meaning: 'Không ạ, mưa có mang ô bao giờ đâu.', reply: { hanzi: '雨当然不带，我问的是你！', pinyin: 'Yǔ dāngrán bú dài, wǒ wèn de shì nǐ!', meaning: 'Mưa thì tất nhiên, cô hỏi cháu cơ mà!' } }
        ]
      }
    ],
    souvenir: { emoji: '☂️', hanzi: '雨伞', pinyin: 'yǔsǎn', meaning: 'chiếc ô' }
  },
  {
    key: 'housingfair',
    level: 'HSK4',
    emoji: '🎪',
    hanzi: '房展会',
    pinyin: 'fángzhǎnhuì',
    meaning: 'Hội chợ nhà đất',
    sky: 'day',
    decor: ['🏘️', '🎈', '📢', '🏙️', '🎤'],
    intro: 'Ngày thực tập cuối cùng, gấu được giao trông cả gian hàng ở hội chợ nhà đất!',
    scenes: [
      {
        who: { emoji: '🐱', hanzi: '小猫同事', pinyin: 'xiǎomāo tóngshì', meaning: 'bạn Mèo đồng nghiệp' },
        say: { hanzi: '客人马上就来，我们的展位准备好了吗？', pinyin: 'Kèrén mǎshàng jiù lái, wǒmen de zhǎnwèi zhǔnbèi hǎo le ma?', meaning: 'Khách sắp tới rồi, gian hàng của mình chuẩn bị xong chưa?' },
        options: [
          { hanzi: '好了，资料都摆在桌上了。', pinyin: 'Hǎo le, zīliào dōu bǎi zài zhuō shang le.', meaning: 'Xong rồi, tài liệu bày hết trên bàn.', reply: { hanzi: '太棒了！这次别当竹子吃了！', pinyin: 'Tài bàng le! Zhè cì bié dāng zhúzi chī le!', meaning: 'Tuyệt! Lần này đừng tưởng là trúc mà ăn nhé!' } },
          { hanzi: '不用座位，我站着就行。', pinyin: 'Búyòng zuòwèi, wǒ zhànzhe jiù xíng.', meaning: 'Không cần chỗ ngồi, mình đứng cũng được.', reply: { hanzi: '是展位，不是座位啊！', pinyin: 'Shì zhǎnwèi, bú shì zuòwèi a!', meaning: 'Là gian hàng, không phải chỗ ngồi!' } },
          { hanzi: '准备好了，我们下班吧。', pinyin: 'Zhǔnbèi hǎo le, wǒmen xiàbān ba.', meaning: 'Xong rồi, mình tan làm thôi.', reply: { hanzi: '客人还没来，你就想走？', pinyin: 'Kèrén hái méi lái, nǐ jiù xiǎng zǒu?', meaning: 'Khách còn chưa tới mà bạn đã đòi về?' } }
        ]
      },
      {
        who: { emoji: '🦘', hanzi: '袋鼠妈妈', pinyin: 'dàishǔ māma', meaning: 'cô Chuột Túi' },
        say: { hanzi: '我预算不高，有离学校近的房子吗？', pinyin: 'Wǒ yùsuàn bù gāo, yǒu lí xuéxiào jìn de fángzi ma?', meaning: 'Ngân sách của cô không cao, có nhà nào gần trường không?' },
        options: [
          { hanzi: '有，这套两居室又近又便宜。', pinyin: 'Yǒu, zhè tào liǎngjūshì yòu jìn yòu piányi.', meaning: 'Có ạ, căn hai phòng ngủ này vừa gần vừa rẻ.', reply: { hanzi: '太好了，孩子能多睡一会儿！', pinyin: 'Tài hǎo le, háizi néng duō shuì yíhuìr!', meaning: 'Tuyệt quá, con cô được ngủ thêm một lát!' } },
          { hanzi: '有，这套不但贵，而且远。', pinyin: 'Yǒu, zhè tào búdàn guì, érqiě yuǎn.', meaning: 'Có ạ, căn này không những đắt mà còn xa.', reply: { hanzi: '你跟我的钱包有什么仇啊？', pinyin: 'Nǐ gēn wǒ de qiánbāo yǒu shénme chóu a?', meaning: 'Cháu có thù gì với ví tiền của cô à?' } },
          { hanzi: '学校不高，只有三层。', pinyin: 'Xuéxiào bù gāo, zhǐ yǒu sān céng.', meaning: 'Trường không cao, chỉ có ba tầng ạ.', reply: { hanzi: '我是说我的预算不高！', pinyin: 'Wǒ shì shuō wǒ de yùsuàn bù gāo!', meaning: 'Ý cô là ngân sách của cô không cao!' } }
        ]
      },
      {
        who: { emoji: '🦓', hanzi: '斑马记者', pinyin: 'bānmǎ jìzhě', meaning: 'phóng viên Ngựa Vằn' },
        say: { hanzi: '你觉得做中介，什么最重要？', pinyin: 'Nǐ juéde zuò zhōngjiè, shénme zuì zhòngyào?', meaning: 'Theo bạn, làm môi giới thì điều gì quan trọng nhất?' },
        options: [
          { hanzi: '诚实，把客户当朋友。', pinyin: 'Chéngshí, bǎ kèhù dāng péngyou.', meaning: 'Trung thực, coi khách hàng như bạn bè.', reply: { hanzi: '说得真好，我要写进新闻里！', pinyin: 'Shuō de zhēn hǎo, wǒ yào xiějìn xīnwén li!', meaning: 'Nói hay lắm, mình phải đưa vào bản tin!' } },
          { hanzi: '最重的是大象老板。', pinyin: 'Zuì zhòng de shì dàxiàng lǎobǎn.', meaning: 'Nặng nhất là ông chủ Voi.', reply: { hanzi: '小声点儿，他就在你后面！', pinyin: 'Xiǎoshēng diǎnr, tā jiù zài nǐ hòumiàn!', meaning: 'Nói nhỏ thôi, ông ấy ở ngay sau bạn kìa!' } },
          { hanzi: '你说得对，非常重要。', pinyin: 'Nǐ shuō de duì, fēicháng zhòngyào.', meaning: 'Bạn nói đúng, rất quan trọng.', reply: { hanzi: '可是我什么都还没说啊！', pinyin: 'Kěshì wǒ shénme dōu hái méi shuō a!', meaning: 'Nhưng mình đã nói gì đâu!' } }
        ]
      },
      {
        who: { emoji: '🦛', hanzi: '河马先生', pinyin: 'hémǎ xiānsheng', meaning: 'chú Hà Mã' },
        say: { hanzi: '我朋友也想买房，能介绍给你吗？', pinyin: 'Wǒ péngyou yě xiǎng mǎi fáng, néng jièshào gěi nǐ ma?', meaning: 'Bạn chú cũng muốn mua nhà, chú giới thiệu cho cháu nhé?' },
        options: [
          { hanzi: '当然能，谢谢您的信任！', pinyin: 'Dāngrán néng, xièxie nín de xìnrèn!', meaning: 'Tất nhiên rồi, cảm ơn chú đã tin tưởng!', reply: { hanzi: '不客气！他也要一个大浴缸！', pinyin: 'Bú kèqi! Tā yě yào yí gè dà yùgāng!', meaning: 'Có gì đâu! Bạn ấy cũng cần bồn tắm to!' } },
          { hanzi: '对不起，我不想买朋友。', pinyin: 'Duìbuqǐ, wǒ bù xiǎng mǎi péngyou.', meaning: 'Xin lỗi chú, cháu không muốn mua bạn ạ.', reply: { hanzi: '他要买房，我不卖朋友！', pinyin: 'Tā yào mǎi fáng, wǒ bú mài péngyou!', meaning: 'Bạn chú mua nhà, chú có bán bạn đâu!' } },
          { hanzi: '我介绍一下，我叫熊猫。', pinyin: 'Wǒ jièshào yíxià, wǒ jiào Xióngmāo.', meaning: 'Xin tự giới thiệu, cháu tên là Gấu Trúc.', reply: { hanzi: '我们都认识这么久了！', pinyin: 'Wǒmen dōu rènshi zhème jiǔ le!', meaning: 'Chú cháu mình quen nhau lâu thế rồi mà!' } }
        ]
      },
      {
        who: { emoji: '🦊', hanzi: '狐狸经理', pinyin: 'húli jīnglǐ', meaning: 'cô Cáo quản lý' },
        say: { hanzi: '实习结束了，你愿意留下来工作吗？', pinyin: 'Shíxí jiéshù le, nǐ yuànyì liú xiàlái gōngzuò ma?', meaning: 'Hết kỳ thực tập rồi, cháu muốn ở lại làm việc không?' },
        options: [
          { hanzi: '愿意！我越来越爱这份工作了！', pinyin: 'Yuànyì! Wǒ yuèláiyuè ài zhè fèn gōngzuò le!', meaning: 'Muốn ạ! Cháu càng ngày càng yêu nghề này!', reply: { hanzi: '欢迎你！这是你的新名片！', pinyin: 'Huānyíng nǐ! Zhè shì nǐ de xīn míngpiàn!', meaning: 'Chào mừng cháu! Đây là danh thiếp mới của cháu!' } },
          { hanzi: '愿意，那我明天就不来了。', pinyin: 'Yuànyì, nà wǒ míngtiān jiù bù lái le.', meaning: 'Muốn ạ, vậy mai cháu không đến nữa.', reply: { hanzi: '那到底是留下还是走啊？', pinyin: 'Nà dàodǐ shì liúxià háishi zǒu a?', meaning: 'Thế rốt cuộc là ở lại hay đi đây?' } },
          { hanzi: '不用给我留，我吃饱了。', pinyin: 'Búyòng gěi wǒ liú, wǒ chībǎo le.', meaning: 'Không cần phần cháu đâu, cháu no rồi.', reply: { hanzi: '我要留你，不是留饭！', pinyin: 'Wǒ yào liú nǐ, bú shì liú fàn!', meaning: 'Cô giữ cháu lại, có để phần cơm đâu!' } }
        ]
      }
    ],
    souvenir: { emoji: '📇', hanzi: '名片', pinyin: 'míngpiàn', meaning: 'danh thiếp' }
  }
]

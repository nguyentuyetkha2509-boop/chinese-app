// Phieu luu cung gau, phan F: 10 dia danh noi tieng Trung Quoc (HSK4). Quy tac noi dung xem dau file adventures.js.
export const ADVENTURES_F = [
  {
    key: 'bund',
    level: 'HSK4',
    emoji: '🌃',
    hanzi: '上海外滩',
    pinyin: 'Shànghǎi Wàitān',
    meaning: 'Bến Thượng Hải',
    sky: 'night',
    decor: ['🏙️', '🌉', '🚢', '✨', '🏛️'],
    intro: 'Gấu muốn có một tấm ảnh đêm thật đẹp ở Bến Thượng Hải, mà chỗ này đông ơi là đông!',
    scenes: [
      {
        who: { emoji: '🐦', hanzi: '小海鸥', pinyin: 'xiǎo hǎi\'ōu', meaning: 'hải âu nhỏ' },
        say: { hanzi: '外滩这么多人，你是来拍照的吗？', pinyin: 'Wàitān zhème duō rén, nǐ shì lái pāizhào de ma?', meaning: 'Bến Thượng Hải đông thế này, bạn đến chụp ảnh à?' },
        options: [
          { hanzi: '对，我想把夜景拍下来。', pinyin: 'Duì, wǒ xiǎng bǎ yèjǐng pāi xiàlai.', meaning: 'Ừ, mình muốn chụp lại cảnh đêm.', reply: { hanzi: '那你得先挤到前面去！', pinyin: 'Nà nǐ děi xiān jǐ dào qiánmiàn qù!', meaning: 'Thế thì bạn phải chen lên phía trước đã!' } },
          { hanzi: '我没拍你的肩膀啊。', pinyin: 'Wǒ méi pāi nǐ de jiānbǎng a.', meaning: 'Mình có vỗ vai bạn đâu.', reply: { hanzi: '我说的是拍照，不是拍肩膀！', pinyin: 'Wǒ shuō de shì pāizhào, bú shì pāi jiānbǎng!', meaning: 'Mình nói chụp ảnh, có nói vỗ vai đâu!' } },
          { hanzi: '这么多人都姓王。', pinyin: 'Zhème duō rén dōu xìng Wáng.', meaning: 'Đông thế này mà ai cũng họ Vương.', reply: { hanzi: '你一个一个都问过了？', pinyin: 'Nǐ yí gè yí gè dōu wènguo le?', meaning: 'Bạn đi hỏi từng người một rồi á?' } }
        ]
      },
      {
        who: { emoji: '👴', hanzi: '老船长', pinyin: 'lǎo chuánzhǎng', meaning: 'ông thuyền trưởng' },
        say: { hanzi: '你知道对面那座塔叫什么吗？', pinyin: 'Nǐ zhīdào duìmiàn nà zuò tǎ jiào shénme ma?', meaning: 'Cháu có biết ngọn tháp đối diện tên là gì không?' },
        options: [
          { hanzi: '知道，叫东方明珠。', pinyin: 'Zhīdào, jiào Dōngfāng Míngzhū.', meaning: 'Cháu biết ạ, là tháp Minh Châu Phương Đông.', reply: { hanzi: '没错！黄浦江那边就是浦东。', pinyin: 'Méi cuò! Huángpǔ Jiāng nàbiān jiù shì Pǔdōng.', meaning: 'Đúng rồi! Bên kia sông Hoàng Phố là Phố Đông đấy.' } },
          { hanzi: '知道，它叫得特别大声。', pinyin: 'Zhīdào, tā jiào de tèbié dàshēng.', meaning: 'Cháu biết ạ, nó kêu to lắm.', reply: { hanzi: '塔不会叫，叫的是我的船！', pinyin: 'Tǎ bú huì jiào, jiào de shì wǒ de chuán!', meaning: 'Tháp có biết kêu đâu, thuyền của ông kêu đấy!' } },
          { hanzi: '对面的人我都不认识。', pinyin: 'Duìmiàn de rén wǒ dōu bú rènshi.', meaning: 'Người bên kia cháu chẳng quen ai cả.', reply: { hanzi: '我问的是塔，它又高又亮！', pinyin: 'Wǒ wèn de shì tǎ, tā yòu gāo yòu liàng!', meaning: 'Ông hỏi cái tháp cơ, nó vừa cao vừa sáng kìa!' } }
        ]
      },
      {
        who: { emoji: '🐻', hanzi: '小熊导游', pinyin: 'xiǎoxióng dǎoyóu', meaning: 'gấu nâu hướng dẫn viên' },
        say: { hanzi: '外滩的老楼大多是什么时候建的？', pinyin: 'Wàitān de lǎolóu dàduō shì shénme shíhou jiàn de?', meaning: 'Nhà cổ ở bến này phần lớn xây từ bao giờ?' },
        options: [
          { hanzi: '大概是一百年前建的。', pinyin: 'Dàgài shì yìbǎi nián qián jiàn de.', meaning: 'Chắc là xây từ khoảng một trăm năm trước.', reply: { hanzi: '对，而且每座楼都不一样！', pinyin: 'Duì, érqiě měi zuò lóu dōu bù yíyàng!', meaning: 'Đúng, mà mỗi tòa lại một kiểu khác nhau nữa!' } },
          { hanzi: '是在江边建的。', pinyin: 'Shì zài jiāngbiān jiàn de.', meaning: 'Xây ở bên bờ sông.', reply: { hanzi: '江就在我脚边，年代呢？', pinyin: 'Jiāng jiù zài wǒ jiǎobiān, niándài ne?', meaning: 'Sông ngay sát chân mình đây, còn năm tháng thì sao?' } },
          { hanzi: '明年才能建好。', pinyin: 'Míngnián cái néng jiànhǎo.', meaning: 'Sang năm mới xây xong.', reply: { hanzi: '那你后面的楼是我的梦吗？', pinyin: 'Nà nǐ hòumiàn de lóu shì wǒ de mèng ma?', meaning: 'Thế mấy tòa nhà sau lưng bạn là mình nằm mơ à?' } }
        ]
      },
      {
        who: { emoji: '🦒', hanzi: '长颈鹿', pinyin: 'chángjǐnglù', meaning: 'hươu cao cổ' },
        say: { hanzi: '不好意思，我把风景挡住了吧？', pinyin: 'Bù hǎoyìsi, wǒ bǎ fēngjǐng dǎngzhù le ba?', meaning: 'Ngại quá, mình che mất cảnh của bạn rồi phải không?' },
        options: [
          { hanzi: '没关系，你低一下头就行。', pinyin: 'Méi guānxi, nǐ dī yíxià tóu jiù xíng.', meaning: 'Không sao, bạn cúi đầu xuống chút là được.', reply: { hanzi: '低了！哎呀，碰到你的头了！', pinyin: 'Dī le! Āiyā, pèngdào nǐ de tóu le!', meaning: 'Cúi rồi nè! Ối, cụng trúng đầu bạn rồi!' } },
          { hanzi: '对，请你再站高一点儿。', pinyin: 'Duì, qǐng nǐ zài zhàn gāo yìdiǎnr.', meaning: 'Đúng rồi, bạn đứng cao thêm chút nữa đi.', reply: { hanzi: '再高，我就能跟月亮聊天儿了！', pinyin: 'Zài gāo, wǒ jiù néng gēn yuèliang liáotiānr le!', meaning: 'Cao nữa là mình tán gẫu được với mặt trăng luôn!' } },
          { hanzi: '风景不好吃，太咸了。', pinyin: 'Fēngjǐng bù hǎochī, tài xián le.', meaning: 'Phong cảnh không ngon, mặn quá.', reply: { hanzi: '你是不是喝了一口江水？', pinyin: 'Nǐ shì bu shì hēle yì kǒu jiāngshuǐ?', meaning: 'Có phải bạn vừa uống một ngụm nước sông không?' } }
        ]
      },
      {
        who: { emoji: '👩', hanzi: '摄影师阿姨', pinyin: 'shèyǐngshī āyí', meaning: 'cô thợ chụp ảnh' },
        say: { hanzi: '我帮你拍了一张照片，满意吗？', pinyin: 'Wǒ bāng nǐ pāile yì zhāng zhàopiàn, mǎnyì ma?', meaning: 'Cô chụp giúp cháu một tấm rồi, có ưng không?' },
        options: [
          { hanzi: '太满意了，我的脸真圆！', pinyin: 'Tài mǎnyì le, wǒ de liǎn zhēn yuán!', meaning: 'Ưng lắm ạ, mặt cháu tròn xoe luôn!', reply: { hanzi: '哈哈，这张照片就送给你吧！', pinyin: 'Hāhā, zhè zhāng zhàopiàn jiù sòng gěi nǐ ba!', meaning: 'Haha, vậy cô tặng cháu tấm ảnh này nhé!' } },
          { hanzi: '满了，再也坐不下了。', pinyin: 'Mǎn le, zài yě zuò bu xià le.', meaning: 'Đầy rồi ạ, không ngồi thêm được nữa.', reply: { hanzi: '是“满意”，不是“坐满了”！', pinyin: 'Shì “mǎnyì”, bú shì “zuòmǎn le”!', meaning: 'Là “hài lòng”, đâu phải “kín chỗ”!' } },
          { hanzi: '我帮你把照片吃完了。', pinyin: 'Wǒ bāng nǐ bǎ zhàopiàn chīwán le.', meaning: 'Cháu ăn hết tấm ảnh giúp cô rồi.', reply: { hanzi: '别吃！照片里的竹子也不行！', pinyin: 'Bié chī! Zhàopiàn li de zhúzi yě bùxíng!', meaning: 'Đừng ăn! Trúc trong ảnh cũng không được!' } }
        ]
      }
    ],
    souvenir: { emoji: '🌃', hanzi: '照片', pinyin: 'zhàopiàn', meaning: 'tấm ảnh Bến Thượng Hải về đêm' }
  },
  {
    key: 'westlake',
    level: 'HSK4',
    emoji: '🛶',
    hanzi: '杭州西湖',
    pinyin: 'Hángzhōu Xīhú',
    meaning: 'Tây Hồ Hàng Châu',
    sky: 'day',
    decor: ['🌿', '🌉', '🛶', '🌸', '🍵'],
    intro: 'Gấu mê chuyện Bạch Xà nên mang theo một chiếc ô, mong gặp được nàng rắn trắng bên hồ.',
    scenes: [
      {
        who: { emoji: '🦆', hanzi: '鸭子船长', pinyin: 'yāzi chuánzhǎng', meaning: 'vịt lái thuyền' },
        say: { hanzi: '上船吧！你想先去哪个景点？', pinyin: 'Shàng chuán ba! Nǐ xiǎng xiān qù nǎge jǐngdiǎn?', meaning: 'Lên thuyền thôi! Bạn muốn đi điểm nào trước?' },
        options: [
          { hanzi: '先去断桥，我要找白蛇。', pinyin: 'Xiān qù Duànqiáo, wǒ yào zhǎo báishé.', meaning: 'Tới Đoạn Kiều trước, mình muốn tìm rắn trắng.', reply: { hanzi: '坐稳了！白蛇可不一定在家！', pinyin: 'Zuòwěn le! Báishé kě bù yídìng zài jiā!', meaning: 'Ngồi vững nhé! Rắn trắng chưa chắc có nhà đâu!' } },
          { hanzi: '先刷牙，再洗脸。', pinyin: 'Xiān shuā yá, zài xǐ liǎn.', meaning: 'Đánh răng trước, rồi rửa mặt.', reply: { hanzi: '那是你的早上，不是景点！', pinyin: 'Nà shì nǐ de zǎoshang, bú shì jǐngdiǎn!', meaning: 'Đó là buổi sáng của bạn, đâu phải điểm tham quan!' } },
          { hanzi: '我的船还没长大呢。', pinyin: 'Wǒ de chuán hái méi zhǎngdà ne.', meaning: 'Thuyền của mình còn chưa lớn.', reply: { hanzi: '船又不是小鸭子，不会长大！', pinyin: 'Chuán yòu bú shì xiǎo yāzi, bú huì zhǎngdà!', meaning: 'Thuyền có phải vịt con đâu mà lớn!' } }
        ]
      },
      {
        who: { emoji: '🐟', hanzi: '小鲤鱼', pinyin: 'xiǎo lǐyú', meaning: 'cá chép nhỏ' },
        say: { hanzi: '这座桥叫断桥，它真的断了吗？', pinyin: 'Zhè zuò qiáo jiào Duànqiáo, tā zhēn de duàn le ma?', meaning: 'Cầu này tên là “Cầu Gãy”, nó gãy thật à?' },
        options: [
          { hanzi: '没断，我刚从上面走过来。', pinyin: 'Méi duàn, wǒ gāng cóng shàngmiàn zǒu guòlai.', meaning: 'Không gãy, mình vừa đi qua trên đó mà.', reply: { hanzi: '对，听说下雪时它才像断了！', pinyin: 'Duì, tīngshuō xià xuě shí tā cái xiàng duàn le!', meaning: 'Đúng, nghe nói lúc tuyết rơi trông nó mới như bị gãy!' } },
          { hanzi: '断了，所以我走得很稳。', pinyin: 'Duàn le, suǒyǐ wǒ zǒu de hěn wěn.', meaning: 'Gãy rồi, cho nên mình đi rất vững.', reply: { hanzi: '断了还走得稳？你会飞吧！', pinyin: 'Duàn le hái zǒu de wěn? Nǐ huì fēi ba!', meaning: 'Gãy mà vẫn đi vững? Chắc bạn biết bay!' } },
          { hanzi: '我的筷子断了。', pinyin: 'Wǒ de kuàizi duàn le.', meaning: 'Đũa của mình gãy rồi.', reply: { hanzi: '我问的是桥，不是筷子！', pinyin: 'Wǒ wèn de shì qiáo, bú shì kuàizi!', meaning: 'Mình hỏi cây cầu, có hỏi đôi đũa đâu!' } }
        ]
      },
      {
        who: { emoji: '👵', hanzi: '茶农奶奶', pinyin: 'chánóng nǎinai', meaning: 'bà trồng chè' },
        say: { hanzi: '这是龙井茶，你觉得味道怎么样？', pinyin: 'Zhè shì Lóngjǐng chá, nǐ juéde wèidào zěnmeyàng?', meaning: 'Đây là trà Long Tỉnh, cháu thấy vị thế nào?' },
        options: [
          { hanzi: '真香，我越喝越喜欢！', pinyin: 'Zhēn xiāng, wǒ yuè hē yuè xǐhuan!', meaning: 'Thơm quá, cháu càng uống càng thích!', reply: { hanzi: '杭州的龙井最有名，多喝点儿！', pinyin: 'Hángzhōu de Lóngjǐng zuì yǒumíng, duō hē diǎnr!', meaning: 'Long Tỉnh Hàng Châu nổi tiếng nhất đấy, uống thêm đi!' } },
          { hanzi: '井太深了，我不敢跳。', pinyin: 'Jǐng tài shēn le, wǒ bù gǎn tiào.', meaning: 'Giếng sâu quá, cháu không dám nhảy.', reply: { hanzi: '傻孩子，龙井是茶，不用跳！', pinyin: 'Shǎ háizi, Lóngjǐng shì chá, búyòng tiào!', meaning: 'Ngốc ạ, Long Tỉnh là trà, không cần nhảy!' } },
          { hanzi: '茶觉得我的味道不错。', pinyin: 'Chá juéde wǒ de wèidào búcuò.', meaning: 'Trà thấy vị của cháu cũng được ạ.', reply: { hanzi: '是你喝茶，还是茶喝你呀？', pinyin: 'Shì nǐ hē chá, háishi chá hē nǐ ya?', meaning: 'Cháu uống trà hay trà uống cháu vậy?' } }
        ]
      },
      {
        who: { emoji: '👦', hanzi: '小学生', pinyin: 'xiǎoxuéshēng', meaning: 'cậu học trò' },
        say: { hanzi: '一块钱纸币的背面画的是哪儿？', pinyin: 'Yí kuài qián zhǐbì de bèimiàn huà de shì nǎr?', meaning: 'Mặt sau tờ một tệ vẽ cảnh ở đâu thế?' },
        options: [
          { hanzi: '就是西湖的三潭印月！', pinyin: 'Jiù shì Xīhú de Sāntán Yìnyuè!', meaning: 'Chính là cảnh Tam Đàm Ấn Nguyệt ở Tây Hồ!', reply: { hanzi: '对！快把钱拿出来比一比！', pinyin: 'Duì! Kuài bǎ qián ná chūlai bǐ yi bǐ!', meaning: 'Đúng! Mau lấy tiền ra so thử nào!' } },
          { hanzi: '背面画的是一百块钱。', pinyin: 'Bèimiàn huà de shì yìbǎi kuài qián.', meaning: 'Mặt sau vẽ một trăm tệ.', reply: { hanzi: '太好了，那我不是赚了吗？', pinyin: 'Tài hǎo le, nà wǒ bú shì zhuàn le ma?', meaning: 'Tuyệt, thế chẳng phải mình lãi to à?' } },
          { hanzi: '我的后背有点儿痒。', pinyin: 'Wǒ de hòubèi yǒudiǎnr yǎng.', meaning: 'Lưng mình hơi ngứa.', reply: { hanzi: '是钱的背面，不是你的后背！', pinyin: 'Shì qián de bèimiàn, bú shì nǐ de hòubèi!', meaning: 'Mặt sau tờ tiền cơ, không phải lưng bạn!' } }
        ]
      },
      {
        who: { emoji: '🐍', hanzi: '小白蛇', pinyin: 'xiǎo báishé', meaning: 'bé rắn trắng' },
        say: { hanzi: '下雨了，能把你的伞借给我吗？', pinyin: 'Xià yǔ le, néng bǎ nǐ de sǎn jiè gěi wǒ ma?', meaning: 'Mưa rồi, bạn cho mình mượn ô được không?' },
        options: [
          { hanzi: '当然能，我们一起打吧！', pinyin: 'Dāngrán néng, wǒmen yìqǐ dǎ ba!', meaning: 'Được chứ, mình che chung nhé!', reply: { hanzi: '你真好！我送你一把油纸伞。', pinyin: 'Nǐ zhēn hǎo! Wǒ sòng nǐ yì bǎ yóuzhǐsǎn.', meaning: 'Bạn tốt quá! Mình tặng bạn một chiếc ô giấy dầu.' } },
          { hanzi: '能，我借给你三块钱。', pinyin: 'Néng, wǒ jiè gěi nǐ sān kuài qián.', meaning: 'Được, mình cho bạn mượn ba tệ.', reply: { hanzi: '是“伞”，不是“三”！我都湿了！', pinyin: 'Shì “sǎn”, bú shì “sān”! Wǒ dōu shī le!', meaning: 'Là “sǎn” (ô), đâu phải “sān” (ba)! Mình ướt hết rồi!' } },
          { hanzi: '雨已经把你借走了。', pinyin: 'Yǔ yǐjīng bǎ nǐ jièzǒu le.', meaning: 'Mưa đã mượn bạn đi mất rồi.', reply: { hanzi: '那现在跟你说话的是谁？', pinyin: 'Nà xiànzài gēn nǐ shuōhuà de shì shéi?', meaning: 'Thế ai đang nói chuyện với bạn đây?' } }
        ]
      }
    ],
    souvenir: { emoji: '☂️', hanzi: '油纸伞', pinyin: 'yóuzhǐsǎn', meaning: 'ô giấy dầu' }
  },
  {
    key: 'forbiddencity',
    level: 'HSK4',
    emoji: '🏯',
    hanzi: '故宫',
    pinyin: 'Gùgōng',
    meaning: 'Cố Cung',
    sky: 'day',
    decor: ['🏯', '🐉', '🏮', '🦁', '👑'],
    intro: 'Hôm nay gấu muốn thử làm hoàng đế một ngày. Cố Cung ơi, trẫm tới đây!',
    scenes: [
      {
        who: { emoji: '👮', hanzi: '检票员叔叔', pinyin: 'jiǎnpiàoyuán shūshu', meaning: 'chú soát vé' },
        say: { hanzi: '故宫很大，你打算从哪个门进去？', pinyin: 'Gùgōng hěn dà, nǐ dǎsuàn cóng nǎge mén jìnqu?', meaning: 'Cố Cung rộng lắm, cháu định vào từ cổng nào?' },
        options: [
          { hanzi: '从南边的午门进去。', pinyin: 'Cóng nánbian de Wǔmén jìnqu.', meaning: 'Cháu vào từ Ngọ Môn ở phía nam ạ.', reply: { hanzi: '对！进去以后可别走丢了！', pinyin: 'Duì! Jìnqu yǐhòu kě bié zǒudiū le!', meaning: 'Đúng rồi! Vào trong đừng để lạc nhé!' } },
          { hanzi: '从去年春天开始进去。', pinyin: 'Cóng qùnián chūntiān kāishǐ jìnqu.', meaning: 'Cháu bắt đầu vào từ mùa xuân năm ngoái.', reply: { hanzi: '一年多了，你还在门口呢！', pinyin: 'Yì nián duō le, nǐ hái zài ménkǒu ne!', meaning: 'Hơn một năm rồi mà cháu vẫn ở cổng này!' } },
          { hanzi: '这个门比我大两岁。', pinyin: 'Zhège mén bǐ wǒ dà liǎng suì.', meaning: 'Cái cổng này hơn cháu hai tuổi.', reply: { hanzi: '故宫都六百多岁了！', pinyin: 'Gùgōng dōu liùbǎi duō suì le!', meaning: 'Cố Cung hơn sáu trăm tuổi rồi cháu ơi!' } }
        ]
      },
      {
        who: { emoji: '🐈', hanzi: '故宫的猫', pinyin: 'Gùgōng de māo', meaning: 'mèo Cố Cung' },
        say: { hanzi: '我在这儿抓老鼠，你来干什么？', pinyin: 'Wǒ zài zhèr zhuā lǎoshǔ, nǐ lái gàn shénme?', meaning: 'Ta ở đây bắt chuột, còn bạn đến làm gì?' },
        options: [
          { hanzi: '我来看看皇帝住的地方。', pinyin: 'Wǒ lái kànkan huángdì zhù de dìfang.', meaning: 'Mình đến xem chỗ ở của hoàng đế.', reply: { hanzi: '皇帝早就不在了，现在听我的！', pinyin: 'Huángdì zǎo jiù bú zài le, xiànzài tīng wǒ de!', meaning: 'Hoàng đế hết từ lâu rồi, giờ nghe lời ta!' } },
          { hanzi: '我的衣服已经干了。', pinyin: 'Wǒ de yīfu yǐjīng gān le.', meaning: 'Quần áo mình khô rồi.', reply: { hanzi: '我问“干什么”，没问“干没干”！', pinyin: 'Wǒ wèn “gàn shénme”, méi wèn “gān méi gān”!', meaning: 'Ta hỏi “làm gì”, có hỏi “khô chưa” đâu!' } },
          { hanzi: '老鼠是来抓皇帝的。', pinyin: 'Lǎoshǔ shì lái zhuā huángdì de.', meaning: 'Chuột đến để bắt hoàng đế.', reply: { hanzi: '这么厉害的老鼠，我不敢抓！', pinyin: 'Zhème lìhai de lǎoshǔ, wǒ bù gǎn zhuā!', meaning: 'Chuột ghê gớm thế thì ta chẳng dám bắt!' } }
        ]
      },
      {
        who: { emoji: '🕊️', hanzi: '鸽子导游', pinyin: 'gēzi dǎoyóu', meaning: 'bồ câu hướng dẫn viên' },
        say: { hanzi: '这里的屋顶为什么大多是黄色的？', pinyin: 'Zhèlǐ de wūdǐng wèi shénme dàduō shì huángsè de?', meaning: 'Vì sao mái nhà ở đây phần lớn màu vàng?' },
        options: [
          { hanzi: '因为黄色代表皇帝。', pinyin: 'Yīnwèi huángsè dàibiǎo huángdì.', meaning: 'Vì màu vàng tượng trưng cho hoàng đế.', reply: { hanzi: '没错！那时候别人不能随便用！', pinyin: 'Méi cuò! Nà shíhou biérén bù néng suíbiàn yòng!', meaning: 'Chuẩn! Hồi đó người khác không được tùy tiện dùng!' } },
          { hanzi: '因为屋顶爱吃香蕉。', pinyin: 'Yīnwèi wūdǐng ài chī xiāngjiāo.', meaning: 'Vì mái nhà thích ăn chuối.', reply: { hanzi: '那它吃了草莓，会变红吗？', pinyin: 'Nà tā chīle cǎoméi, huì biàn hóng ma?', meaning: 'Thế nó ăn dâu tây thì có hóa đỏ không?' } },
          { hanzi: '因为它们都是绿色的。', pinyin: 'Yīnwèi tāmen dōu shì lǜsè de.', meaning: 'Vì chúng đều màu xanh lá.', reply: { hanzi: '绿色？你是不是戴着太阳镜啊？', pinyin: 'Lǜsè? Nǐ shì bu shì dàizhe tàiyángjìng a?', meaning: 'Xanh á? Bạn đang đeo kính râm phải không?' } }
        ]
      },
      {
        who: { emoji: '🐢', hanzi: '老乌龟', pinyin: 'lǎo wūguī', meaning: 'cụ rùa' },
        say: { hanzi: '你知道这里住过多少位皇帝吗？', pinyin: 'Nǐ zhīdào zhèlǐ zhùguo duōshao wèi huángdì ma?', meaning: 'Cháu có biết bao nhiêu vị hoàng đế từng ở đây không?' },
        options: [
          { hanzi: '听说一共有二十四位。', pinyin: 'Tīngshuō yígòng yǒu èrshísì wèi.', meaning: 'Nghe nói có tất cả hai mươi tư vị ạ.', reply: { hanzi: '对，明朝十四位，清朝十位！', pinyin: 'Duì, Míngcháo shísì wèi, Qīngcháo shí wèi!', meaning: 'Đúng, nhà Minh mười bốn vị, nhà Thanh mười vị!' } },
          { hanzi: '皇帝住在二十四楼。', pinyin: 'Huángdì zhù zài èrshísì lóu.', meaning: 'Hoàng đế ở tầng hai mươi tư ạ.', reply: { hanzi: '古代可没有电梯，多累啊！', pinyin: 'Gǔdài kě méiyǒu diàntī, duō lèi a!', meaning: 'Thời xưa làm gì có thang máy, mệt lắm!' } },
          { hanzi: '都没住过，他们住宾馆。', pinyin: 'Dōu méi zhùguo, tāmen zhù bīnguǎn.', meaning: 'Chưa ai ở cả, họ ở khách sạn ạ.', reply: { hanzi: '那这么大的家是给我住的吗？', pinyin: 'Nà zhème dà de jiā shì gěi wǒ zhù de ma?', meaning: 'Thế cái nhà to này để cho ta ở chắc?' } }
        ]
      },
      {
        who: { emoji: '👨', hanzi: '照相馆叔叔', pinyin: 'zhàoxiàngguǎn shūshu', meaning: 'chú tiệm chụp ảnh' },
        say: { hanzi: '你穿上皇帝的衣服，感觉怎么样？', pinyin: 'Nǐ chuānshang huángdì de yīfu, gǎnjué zěnmeyàng?', meaning: 'Mặc đồ hoàng đế vào, cháu thấy thế nào?' },
        options: [
          { hanzi: '很神气，就是肚子有点儿紧！', pinyin: 'Hěn shénqì, jiù shì dùzi yǒudiǎnr jǐn!', meaning: 'Oai lắm ạ, chỉ hơi chật bụng thôi!', reply: { hanzi: '皇上，这只小猫玩偶送给您！', pinyin: 'Huángshang, zhè zhī xiǎomāo wán\'ǒu sòng gěi nín!', meaning: 'Tâu bệ hạ, xin tặng ngài chú mèo bông này!' } },
          { hanzi: '我没感冒，不用吃药。', pinyin: 'Wǒ méi gǎnmào, búyòng chī yào.', meaning: 'Cháu có cảm cúm đâu, không cần uống thuốc.', reply: { hanzi: '我问的是感觉，不是感冒！', pinyin: 'Wǒ wèn de shì gǎnjué, bú shì gǎnmào!', meaning: 'Chú hỏi cảm giác, không phải cảm cúm!' } },
          { hanzi: '皇帝正穿着我呢。', pinyin: 'Huángdì zhèng chuānzhe wǒ ne.', meaning: 'Hoàng đế đang mặc cháu trên người.', reply: { hanzi: '那皇帝一定觉得很暖和！', pinyin: 'Nà huángdì yídìng juéde hěn nuǎnhuo!', meaning: 'Thế chắc hoàng đế thấy ấm lắm!' } }
        ]
      }
    ],
    souvenir: { emoji: '🐱', hanzi: '故宫小猫', pinyin: 'Gùgōng xiǎomāo', meaning: 'mèo bông Cố Cung' }
  },
  {
    key: 'guilin',
    level: 'HSK4',
    emoji: '⛰️',
    hanzi: '桂林',
    pinyin: 'Guìlín',
    meaning: 'Quế Lâm',
    sky: 'day',
    decor: ['⛰️', '🎋', '🛶', '🌿', '⛰️'],
    intro: 'Nghe nói ở Quế Lâm có chú voi khổng lồ uống nước sông mãi không no, gấu bèn mang theo một giỏ chuối.',
    scenes: [
      {
        who: { emoji: '🐘', hanzi: '小象', pinyin: 'xiǎoxiàng', meaning: 'voi con' },
        say: { hanzi: '你带了这么多香蕉，是给谁的？', pinyin: 'Nǐ dàile zhème duō xiāngjiāo, shì gěi shéi de?', meaning: 'Bạn mang nhiều chuối thế, cho ai vậy?' },
        options: [
          { hanzi: '给江边那头大象的！', pinyin: 'Gěi jiāngbiān nà tóu dàxiàng de!', meaning: 'Cho chú voi to bên bờ sông ấy!', reply: { hanzi: '那是象鼻山，是一座石头山！', pinyin: 'Nà shì Xiàngbí Shān, shì yí zuò shítou shān!', meaning: 'Đó là núi Vòi Voi, một ngọn núi đá mà!' } },
          { hanzi: '是上个星期买的。', pinyin: 'Shì shàng gè xīngqī mǎi de.', meaning: 'Mua từ tuần trước.', reply: { hanzi: '都一个星期了？快给我吃吧！', pinyin: 'Dōu yí gè xīngqī le? Kuài gěi wǒ chī ba!', meaning: 'Cả tuần rồi á? Mau đưa mình ăn đi!' } },
          { hanzi: '是香蕉带我来的。', pinyin: 'Shì xiāngjiāo dài wǒ lái de.', meaning: 'Là chuối dẫn mình đến.', reply: { hanzi: '香蕉也会当导游吗？', pinyin: 'Xiāngjiāo yě huì dāng dǎoyóu ma?', meaning: 'Chuối cũng biết làm hướng dẫn viên à?' } }
        ]
      },
      {
        who: { emoji: '👨‍🌾', hanzi: '船夫叔叔', pinyin: 'chuánfū shūshu', meaning: 'chú chèo bè' },
        say: { hanzi: '坐竹筏游漓江，你会害怕吗？', pinyin: 'Zuò zhúfá yóu Lí Jiāng, nǐ huì hàipà ma?', meaning: 'Ngồi bè tre dạo sông Ly, cháu có sợ không?' },
        options: [
          { hanzi: '有点儿怕，请慢一点儿。', pinyin: 'Yǒudiǎnr pà, qǐng màn yìdiǎnr.', meaning: 'Cháu hơi sợ, chú đi chậm chút ạ.', reply: { hanzi: '放心，这儿的水既清又静！', pinyin: 'Fàngxīn, zhèr de shuǐ jì qīng yòu jìng!', meaning: 'Yên tâm, nước ở đây vừa trong vừa êm!' } },
          { hanzi: '会，我会把竹筏吃光！', pinyin: 'Huì, wǒ huì bǎ zhúfá chīguāng!', meaning: 'Có, cháu sẽ ăn sạch cái bè tre!', reply: { hanzi: '别吃！吃光了我们就得游泳了！', pinyin: 'Bié chī! Chīguāng le wǒmen jiù děi yóuyǒng le!', meaning: 'Đừng! Ăn hết thì chú cháu mình phải bơi đấy!' } },
          { hanzi: '漓江坐着我去旅游。', pinyin: 'Lí Jiāng zuòzhe wǒ qù lǚyóu.', meaning: 'Sông Ly ngồi lên cháu đi du lịch.', reply: { hanzi: '那你可得背得动一条江！', pinyin: 'Nà nǐ kě děi bēi de dòng yì tiáo jiāng!', meaning: 'Thế cháu phải cõng nổi cả một con sông!' } }
        ]
      },
      {
        who: { emoji: '🐃', hanzi: '老水牛', pinyin: 'lǎo shuǐniú', meaning: 'bác trâu già' },
        say: { hanzi: '人们说桂林山水甲天下，你同意吗？', pinyin: 'Rénmen shuō Guìlín shānshuǐ jiǎ tiānxià, nǐ tóngyì ma?', meaning: 'Người ta nói non nước Quế Lâm nhất thiên hạ, cháu đồng ý không?' },
        options: [
          { hanzi: '同意，这儿美得像一幅画。', pinyin: 'Tóngyì, zhèr měi de xiàng yì fú huà.', meaning: 'Đồng ý ạ, ở đây đẹp như tranh.', reply: { hanzi: '那我就是天天在画里吃草！', pinyin: 'Nà wǒ jiù shì tiāntiān zài huà li chī cǎo!', meaning: 'Thế là bác ngày nào cũng gặm cỏ trong tranh!' } },
          { hanzi: '天下雨了，快收衣服！', pinyin: 'Tiān xià yǔ le, kuài shōu yīfu!', meaning: 'Trời mưa rồi, mau thu quần áo!', reply: { hanzi: '是“天下”，不是“天下雨”！', pinyin: 'Shì “tiānxià”, bú shì “tiān xià yǔ”!', meaning: 'Là “thiên hạ”, có phải “trời đổ mưa” đâu!' } },
          { hanzi: '同一个颜色，我不要。', pinyin: 'Tóng yí gè yánsè, wǒ bú yào.', meaning: 'Cùng một màu thì cháu không lấy.', reply: { hanzi: '我不卖东西，我问你同不同意！', pinyin: 'Wǒ bú mài dōngxi, wǒ wèn nǐ tóng bu tóngyì!', meaning: 'Bác có bán gì đâu, bác hỏi cháu đồng ý không mà!' } }
        ]
      },
      {
        who: { emoji: '👩‍🍳', hanzi: '米粉店阿姨', pinyin: 'mǐfěndiàn āyí', meaning: 'cô bán bún gạo' },
        say: { hanzi: '桂林米粉来啦！要加点儿辣椒吗？', pinyin: 'Guìlín mǐfěn lái la! Yào jiā diǎnr làjiāo ma?', meaning: 'Bún gạo Quế Lâm tới đây! Có thêm ớt không cháu?' },
        options: [
          { hanzi: '加一点儿吧，别太辣。', pinyin: 'Jiā yìdiǎnr ba, bié tài là.', meaning: 'Cho cháu một chút thôi, đừng cay quá ạ.', reply: { hanzi: '行！我保证你一碗不够吃！', pinyin: 'Xíng! Wǒ bǎozhèng nǐ yì wǎn bú gòu chī!', meaning: 'Được! Cô đảm bảo cháu ăn một bát không đủ!' } },
          { hanzi: '我加了你的微信。', pinyin: 'Wǒ jiāle nǐ de Wēixìn.', meaning: 'Cháu kết bạn WeChat với cô rồi.', reply: { hanzi: '先加辣椒，再加微信！', pinyin: 'Xiān jiā làjiāo, zài jiā Wēixìn!', meaning: 'Thêm ớt trước đã, thêm WeChat sau!' } },
          { hanzi: '辣椒今天要加班。', pinyin: 'Làjiāo jīntiān yào jiābān.', meaning: 'Hôm nay ớt phải tăng ca.', reply: { hanzi: '哈哈，难道我得给它发工资？', pinyin: 'Hāhā, nándào wǒ děi gěi tā fā gōngzī?', meaning: 'Haha, chẳng lẽ cô phải trả lương cho nó?' } }
        ]
      },
      {
        who: { emoji: '👴', hanzi: '渔夫爷爷', pinyin: 'yúfū yéye', meaning: 'ông lão đánh cá' },
        say: { hanzi: '石头大象不吃香蕉，你怎么办？', pinyin: 'Shítou dàxiàng bù chī xiāngjiāo, nǐ zěnme bàn?', meaning: 'Voi đá không ăn chuối, cháu tính sao đây?' },
        options: [
          { hanzi: '那就把香蕉分给大家吃！', pinyin: 'Nà jiù bǎ xiāngjiāo fēn gěi dàjiā chī!', meaning: 'Thế thì cháu chia chuối cho mọi người ăn!', reply: { hanzi: '真大方！这包桂花茶送给你。', pinyin: 'Zhēn dàfang! Zhè bāo guìhuāchá sòng gěi nǐ.', meaning: 'Hào phóng quá! Ông tặng cháu gói trà hoa quế này.' } },
          { hanzi: '我去银行办一张卡。', pinyin: 'Wǒ qù yínháng bàn yì zhāng kǎ.', meaning: 'Cháu ra ngân hàng làm cái thẻ.', reply: { hanzi: '你想把香蕉存在银行里？', pinyin: 'Nǐ xiǎng bǎ xiāngjiāo cún zài yínháng li?', meaning: 'Cháu định gửi chuối vào ngân hàng à?' } },
          { hanzi: '石头打算明天搬家。', pinyin: 'Shítou dǎsuàn míngtiān bānjiā.', meaning: 'Tảng đá định mai chuyển nhà.', reply: { hanzi: '它要是走了，谁来喝江水？', pinyin: 'Tā yàoshi zǒu le, shéi lái hē jiāngshuǐ?', meaning: 'Nó mà đi thì ai uống nước sông đây?' } }
        ]
      }
    ],
    souvenir: { emoji: '🌼', hanzi: '桂花茶', pinyin: 'guìhuāchá', meaning: 'trà hoa quế' }
  },
  {
    key: 'terracotta',
    level: 'HSK4',
    emoji: '🏺',
    hanzi: '兵马俑',
    pinyin: 'Bīngmǎyǒng',
    meaning: 'Tượng binh mã ở Tây An',
    sky: 'indoor',
    decor: ['🏺', '🐎', '🛡️', '🏹', '🏺'],
    intro: 'Nghe nói mỗi chiến binh đất nung có một khuôn mặt riêng, gấu quyết tìm cho ra người giống mình.',
    scenes: [
      {
        who: { emoji: '🦉', hanzi: '猫头鹰导游', pinyin: 'māotóuyīng dǎoyóu', meaning: 'cú mèo hướng dẫn viên' },
        say: { hanzi: '你猜这些兵马俑有多少年历史了？', pinyin: 'Nǐ cāi zhèxiē bīngmǎyǒng yǒu duōshao nián lìshǐ le?', meaning: 'Đố bạn mấy bức tượng này có lịch sử bao nhiêu năm rồi?' },
        options: [
          { hanzi: '大概有两千多年了。', pinyin: 'Dàgài yǒu liǎngqiān duō nián le.', meaning: 'Chắc hơn hai nghìn năm rồi.', reply: { hanzi: '对，那时候的皇帝是秦始皇！', pinyin: 'Duì, nà shíhou de huángdì shì Qín Shǐhuáng!', meaning: 'Đúng, hoàng đế thời đó là Tần Thủy Hoàng!' } },
          { hanzi: '历史课八点开始。', pinyin: 'Lìshǐkè bā diǎn kāishǐ.', meaning: 'Tám giờ bắt đầu môn lịch sử.', reply: { hanzi: '那你迟到了两千多年！', pinyin: 'Nà nǐ chídàole liǎngqiān duō nián!', meaning: 'Thế thì bạn đi học muộn hơn hai nghìn năm rồi!' } },
          { hanzi: '他们看起来才两岁。', pinyin: 'Tāmen kàn qǐlai cái liǎng suì.', meaning: 'Trông họ mới có hai tuổi.', reply: { hanzi: '两岁就有胡子了吗？', pinyin: 'Liǎng suì jiù yǒu húzi le ma?', meaning: 'Hai tuổi mà đã có râu rồi à?' } }
        ]
      },
      {
        who: { emoji: '👨‍🌾', hanzi: '农民伯伯', pinyin: 'nóngmín bóbo', meaning: 'bác nông dân' },
        say: { hanzi: '你知道兵马俑是怎么被发现的吗？', pinyin: 'Nǐ zhīdào bīngmǎyǒng shì zěnme bèi fāxiàn de ma?', meaning: 'Cháu có biết người ta tìm ra tượng binh mã thế nào không?' },
        options: [
          { hanzi: '是农民打井时发现的。', pinyin: 'Shì nóngmín dǎ jǐng shí fāxiàn de.', meaning: 'Nông dân đào giếng thì phát hiện ra ạ.', reply: { hanzi: '对，一九七四年，本来想找水！', pinyin: 'Duì, yī jiǔ qī sì nián, běnlái xiǎng zhǎo shuǐ!', meaning: 'Đúng, năm 1974, vốn chỉ định tìm nước thôi!' } },
          { hanzi: '是他们打电话说的。', pinyin: 'Shì tāmen dǎ diànhuà shuō de.', meaning: 'Họ gọi điện báo ạ.', reply: { hanzi: '两千年前的电话？真厉害！', pinyin: 'Liǎngqiān nián qián de diànhuà? Zhēn lìhai!', meaning: 'Điện thoại từ hai nghìn năm trước á? Ghê thật!' } },
          { hanzi: '我发现我的鞋不见了。', pinyin: 'Wǒ fāxiàn wǒ de xié bú jiàn le.', meaning: 'Cháu phát hiện giày cháu mất rồi.', reply: { hanzi: '熊猫什么时候开始穿鞋了？', pinyin: 'Xióngmāo shénme shíhou kāishǐ chuān xié le?', meaning: 'Gấu trúc đi giày từ bao giờ thế?' } }
        ]
      },
      {
        who: { emoji: '🐴', hanzi: '小陶马', pinyin: 'xiǎo táomǎ', meaning: 'ngựa đất nung' },
        say: { hanzi: '你一直看士兵的脸，在找什么？', pinyin: 'Nǐ yìzhí kàn shìbīng de liǎn, zài zhǎo shénme?', meaning: 'Bạn cứ nhìn mặt mấy chú lính mãi, tìm gì thế?' },
        options: [
          { hanzi: '在找一张像我的脸。', pinyin: 'Zài zhǎo yì zhāng xiàng wǒ de liǎn.', meaning: 'Mình tìm một khuôn mặt giống mình.', reply: { hanzi: '每张脸都不同，慢慢找吧！', pinyin: 'Měi zhāng liǎn dōu bù tóng, mànmàn zhǎo ba!', meaning: 'Mỗi khuôn mặt một khác, cứ từ từ tìm nhé!' } },
          { hanzi: '往前走，然后左转。', pinyin: 'Wǎng qián zǒu, ránhòu zuǒ zhuǎn.', meaning: 'Đi thẳng rồi rẽ trái.', reply: { hanzi: '我没问路，我又不能走！', pinyin: 'Wǒ méi wèn lù, wǒ yòu bù néng zǒu!', meaning: 'Mình có hỏi đường đâu, mình có đi được đâu!' } },
          { hanzi: '我的脸洗过三遍了。', pinyin: 'Wǒ de liǎn xǐguo sān biàn le.', meaning: 'Mặt mình rửa ba lần rồi.', reply: { hanzi: '可是眼睛旁边还是黑的！', pinyin: 'Kěshì yǎnjing pángbiān háishi hēi de!', meaning: 'Nhưng quanh mắt vẫn còn đen kìa!' } }
        ]
      },
      {
        who: { emoji: '👦', hanzi: '小男孩', pinyin: 'xiǎo nánhái', meaning: 'cậu bé' },
        say: { hanzi: '你怎么一动不动，也不说话？', pinyin: 'Nǐ zěnme yí dòng bú dòng, yě bù shuōhuà?', meaning: 'Sao bạn đứng im re, cũng chẳng nói gì?' },
        options: [
          { hanzi: '嘘，我在学兵马俑呢！', pinyin: 'Xū, wǒ zài xué bīngmǎyǒng ne!', meaning: 'Suỵt, mình đang bắt chước tượng binh mã!', reply: { hanzi: '真像！我差点儿被你骗了！', pinyin: 'Zhēn xiàng! Wǒ chàdiǎnr bèi nǐ piàn le!', meaning: 'Giống ghê! Suýt nữa mình bị bạn lừa!' } },
          { hanzi: '动物园五点关门。', pinyin: 'Dòngwùyuán wǔ diǎn guānmén.', meaning: 'Sở thú năm giờ đóng cửa.', reply: { hanzi: '是“不动”，不是“动物”！', pinyin: 'Shì “bú dòng”, bú shì “dòngwù”!', meaning: 'Là “không động đậy”, đâu phải “động vật”!' } },
          { hanzi: '因为我一直在大声唱歌。', pinyin: 'Yīnwèi wǒ yìzhí zài dàshēng chànggē.', meaning: 'Vì mình đang hát thật to nãy giờ.', reply: { hanzi: '难道是我的耳朵坏了？', pinyin: 'Nándào shì wǒ de ěrduo huài le?', meaning: 'Chẳng lẽ tai mình hỏng rồi?' } }
        ]
      },
      {
        who: { emoji: '👩‍🔬', hanzi: '修复师阿姨', pinyin: 'xiūfùshī āyí', meaning: 'cô phục chế tượng' },
        say: { hanzi: '兵马俑以前是彩色的，你信吗？', pinyin: 'Bīngmǎyǒng yǐqián shì cǎisè de, nǐ xìn ma?', meaning: 'Ngày xưa tượng binh mã có nhiều màu đấy, cháu tin không?' },
        options: [
          { hanzi: '信，后来颜色都掉了吧？', pinyin: 'Xìn, hòulái yánsè dōu diào le ba?', meaning: 'Cháu tin, về sau màu bong hết phải không ạ?', reply: { hanzi: '真聪明！这个小陶俑送给你。', pinyin: 'Zhēn cōngming! Zhège xiǎo táoyǒng sòng gěi nǐ.', meaning: 'Thông minh quá! Cô tặng cháu bức tượng nhỏ này.' } },
          { hanzi: '信还没寄，我忘了。', pinyin: 'Xìn hái méi jì, wǒ wàng le.', meaning: 'Thư vẫn chưa gửi, cháu quên mất.', reply: { hanzi: '是“相信”的“信”，不是“写信”！', pinyin: 'Shì “xiāngxìn” de “xìn”, bú shì “xiě xìn”!', meaning: '“Tin” trong “tin tưởng”, đâu phải “viết thư”!' } },
          { hanzi: '我以前是一只小鸟。', pinyin: 'Wǒ yǐqián shì yì zhī xiǎoniǎo.', meaning: 'Ngày xưa cháu là một con chim nhỏ.', reply: { hanzi: '那你的翅膀被谁借走了？', pinyin: 'Nà nǐ de chìbǎng bèi shéi jièzǒu le?', meaning: 'Thế đôi cánh của cháu bị ai mượn mất rồi?' } }
        ]
      }
    ],
    souvenir: { emoji: '🏺', hanzi: '小陶俑', pinyin: 'xiǎo táoyǒng', meaning: 'tượng lính đất nung nhỏ' }
  },
  {
    key: 'lijiang',
    level: 'HSK4',
    emoji: '🏘️',
    hanzi: '丽江古城',
    pinyin: 'Lìjiāng Gǔchéng',
    meaning: 'Phố cổ Lệ Giang',
    sky: 'sunset',
    decor: ['🏔️', '🏮', '🌉', '🌺', '🐎'],
    intro: 'Phố cổ Lệ Giang ngõ nào cũng giống ngõ nào. Gấu tự tin không cần bản đồ, để xem được mấy phút!',
    scenes: [
      {
        who: { emoji: '🐶', hanzi: '客栈小狗', pinyin: 'kèzhàn xiǎogǒu', meaning: 'cún con nhà trọ' },
        say: { hanzi: '你怎么又走回来了？迷路了吧？', pinyin: 'Nǐ zěnme yòu zǒu huílai le? Mílù le ba?', meaning: 'Sao bạn lại vòng về đây rồi? Lạc đường hả?' },
        options: [
          { hanzi: '是啊，每条小路都差不多！', pinyin: 'Shì a, měi tiáo xiǎolù dōu chàbuduō!', meaning: 'Ừ, ngõ nào trông cũng na ná nhau!', reply: { hanzi: '别急，我第一天转了八圈！', pinyin: 'Bié jí, wǒ dì yī tiān zhuànle bā quān!', meaning: 'Đừng lo, hôm đầu mình đi vòng tám lượt cơ!' } },
          { hanzi: '没有，麋鹿在动物园里。', pinyin: 'Méiyǒu, mílù zài dòngwùyuán li.', meaning: 'Không, hươu Mi Lộc ở trong sở thú mà.', reply: { hanzi: '是“迷路”，不是“麋鹿”！', pinyin: 'Shì “mílù”, bú shì “mílù”!', meaning: 'Mình nói “lạc đường”, có nói hươu nào đâu!' } },
          { hanzi: '迷路多少钱一斤？', pinyin: 'Mílù duōshao qián yì jīn?', meaning: 'Lạc đường bao nhiêu tiền một cân?', reply: { hanzi: '不要钱！你想迷几次都行！', pinyin: 'Bú yào qián! Nǐ xiǎng mí jǐ cì dōu xíng!', meaning: 'Miễn phí! Bạn muốn lạc mấy lần cũng được!' } }
        ]
      },
      {
        who: { emoji: '👵', hanzi: '纳西奶奶', pinyin: 'Nàxī nǎinai', meaning: 'bà cụ người Nạp Tây' },
        say: { hanzi: '你想回大水车，知道怎么走吗？', pinyin: 'Nǐ xiǎng huí dà shuǐchē, zhīdào zěnme zǒu ma?', meaning: 'Cháu muốn về chỗ guồng nước lớn, biết đi thế nào không?' },
        options: [
          { hanzi: '知道，沿着小河往上走。', pinyin: 'Zhīdào, yánzhe xiǎohé wǎng shàng zǒu.', meaning: 'Biết ạ, cứ men theo suối đi ngược lên.', reply: { hanzi: '对，沿着水走就不会迷路！', pinyin: 'Duì, yánzhe shuǐ zǒu jiù bú huì mílù!', meaning: 'Đúng rồi, cứ men theo dòng nước là không lạc!' } },
          { hanzi: '知道，水车要加汽油。', pinyin: 'Zhīdào, shuǐchē yào jiā qìyóu.', meaning: 'Biết ạ, guồng nước phải đổ xăng.', reply: { hanzi: '它不是汽车，有水就能转！', pinyin: 'Tā bú shì qìchē, yǒu shuǐ jiù néng zhuàn!', meaning: 'Nó có phải ô tô đâu, có nước là quay!' } },
          { hanzi: '水走累了，想坐车。', pinyin: 'Shuǐ zǒu lèi le, xiǎng zuò chē.', meaning: 'Nước đi mệt rồi, muốn ngồi xe.', reply: { hanzi: '水跑了几百年，从来不喊累！', pinyin: 'Shuǐ pǎole jǐ bǎi nián, cónglái bù hǎn lèi!', meaning: 'Nước chảy mấy trăm năm có kêu mệt bao giờ đâu!' } }
        ]
      },
      {
        who: { emoji: '👨‍🏫', hanzi: '东巴老师', pinyin: 'Dōngbā lǎoshī', meaning: 'thầy dạy chữ Đông Ba' },
        say: { hanzi: '这个东巴字有两只角，你猜是什么？', pinyin: 'Zhège Dōngbāzì yǒu liǎng zhī jiǎo, nǐ cāi shì shénme?', meaning: 'Chữ Đông Ba này có hai cái sừng, đố cháu là chữ gì?' },
        options: [
          { hanzi: '是牛吧？这字像画儿一样！', pinyin: 'Shì niú ba? Zhè zì xiàng huàr yíyàng!', meaning: 'Là con bò ạ? Chữ này giống tranh vẽ ghê!', reply: { hanzi: '猜对了！很多东巴字都像画！', pinyin: 'Cāiduì le! Hěn duō Dōngbāzì dōu xiàng huà!', meaning: 'Đoán đúng rồi! Nhiều chữ Đông Ba giống tranh lắm!' } },
          { hanzi: '两只脚？我有四只！', pinyin: 'Liǎng zhī jiǎo? Wǒ yǒu sì zhī!', meaning: 'Hai cái chân ạ? Cháu có tận bốn cái!', reply: { hanzi: '是头上的“角”，不是“脚”！', pinyin: 'Shì tóu shang de “jiǎo”, bú shì “jiǎo”!', meaning: 'Là “sừng” trên đầu, không phải “chân”!' } },
          { hanzi: '两角钱，买不到东西。', pinyin: 'Liǎng jiǎo qián, mǎi bu dào dōngxi.', meaning: 'Hai hào thì chẳng mua được gì.', reply: { hanzi: '这个角长在头上，不能花！', pinyin: 'Zhège jiǎo zhǎng zài tóu shang, bù néng huā!', meaning: '“Giác” này mọc trên đầu, không tiêu được đâu!' } }
        ]
      },
      {
        who: { emoji: '🐴', hanzi: '老马', pinyin: 'lǎomǎ', meaning: 'bác ngựa già' },
        say: { hanzi: '以前我们把茶运到哪儿，你知道吗？', pinyin: 'Yǐqián wǒmen bǎ chá yùn dào nǎr, nǐ zhīdào ma?', meaning: 'Ngày xưa bọn bác thồ trà đi đâu, cháu biết không?' },
        options: [
          { hanzi: '运到西藏，路可远了！', pinyin: 'Yùn dào Xīzàng, lù kě yuǎn le!', meaning: 'Thồ tới Tây Tạng ạ, đường xa ơi là xa!', reply: { hanzi: '对，那条路叫茶马古道！', pinyin: 'Duì, nà tiáo lù jiào Chámǎ Gǔdào!', meaning: 'Đúng, con đường đó gọi là Trà Mã cổ đạo!' } },
          { hanzi: '是用马运的。', pinyin: 'Shì yòng mǎ yùn de.', meaning: 'Thồ bằng ngựa ạ.', reply: { hanzi: '马就在你面前！我问去哪儿！', pinyin: 'Mǎ jiù zài nǐ miànqián! Wǒ wèn qù nǎr!', meaning: 'Ngựa ngay trước mặt cháu đây! Bác hỏi đi đâu cơ!' } },
          { hanzi: '茶把你们运到茶杯里。', pinyin: 'Chá bǎ nǐmen yùn dào chábēi li.', meaning: 'Trà thồ các bác vào chén trà.', reply: { hanzi: '这么小的杯子，我进不去！', pinyin: 'Zhème xiǎo de bēizi, wǒ jìn bu qù!', meaning: 'Cái chén bé tí, bác chui sao lọt!' } }
        ]
      },
      {
        who: { emoji: '👩', hanzi: '客栈老板', pinyin: 'kèzhàn lǎobǎn', meaning: 'cô chủ nhà trọ' },
        say: { hanzi: '远处的玉龙雪山，你看见了吗？', pinyin: 'Yuǎnchù de Yùlóng Xuěshān, nǐ kànjiàn le ma?', meaning: 'Núi tuyết Ngọc Long ở đằng xa, cháu thấy chưa?' },
        options: [
          { hanzi: '看见了，像一条白龙！', pinyin: 'Kànjiàn le, xiàng yì tiáo báilóng!', meaning: 'Thấy rồi ạ, giống con rồng trắng!', reply: { hanzi: '送你一个马铃，别再迷路了！', pinyin: 'Sòng nǐ yí gè mǎlíng, bié zài mílù le!', meaning: 'Cô tặng cháu cái chuông ngựa, đừng lạc nữa nhé!' } },
          { hanzi: '没看见，它又白又高。', pinyin: 'Méi kànjiàn, tā yòu bái yòu gāo.', meaning: 'Cháu không thấy, nó vừa trắng vừa cao.', reply: { hanzi: '没看见，怎么知道它是白的？', pinyin: 'Méi kànjiàn, zěnme zhīdào tā shì bái de?', meaning: 'Không thấy sao biết nó trắng?' } },
          { hanzi: '雪山没看见我。', pinyin: 'Xuěshān méi kànjiàn wǒ.', meaning: 'Núi tuyết không thấy cháu.', reply: { hanzi: '你躲在门后边，它怎么看？', pinyin: 'Nǐ duǒ zài mén hòubian, tā zěnme kàn?', meaning: 'Cháu nấp sau cửa thì nó nhìn kiểu gì?' } }
        ]
      }
    ],
    souvenir: { emoji: '🔔', hanzi: '马铃', pinyin: 'mǎlíng', meaning: 'chuông ngựa' }
  },
  {
    key: 'harbin',
    level: 'HSK4',
    emoji: '🧊',
    hanzi: '哈尔滨冰雪节',
    pinyin: 'Hā\'ěrbīn Bīngxuějié',
    meaning: 'Lễ hội băng tuyết Cáp Nhĩ Tân',
    sky: 'snow',
    decor: ['🧊', '❄️', '🏰', '⛄', '🎆'],
    intro: 'Cáp Nhĩ Tân lạnh dưới âm hai mươi độ. Gấu mặc hết áo trong tủ rồi mới dám ra cửa!',
    scenes: [
      {
        who: { emoji: '🐯', hanzi: '东北虎', pinyin: 'dōngběihǔ', meaning: 'hổ Đông Bắc' },
        say: { hanzi: '零下二十五度，你怎么越走越慢？', pinyin: 'Língxià èrshíwǔ dù, nǐ zěnme yuè zǒu yuè màn?', meaning: 'Âm hai mươi lăm độ mà sao bạn càng đi càng chậm?' },
        options: [
          { hanzi: '因为我穿得太厚了！', pinyin: 'Yīnwèi wǒ chuān de tài hòu le!', meaning: 'Tại mình mặc dày quá!', reply: { hanzi: '哈哈，像一床会走路的被子！', pinyin: 'Hāhā, xiàng yì chuáng huì zǒulù de bèizi!', meaning: 'Haha, trông như cái chăn bông biết đi!' } },
          { hanzi: '楼下没有，楼上有一个。', pinyin: 'Lóuxià méiyǒu, lóushàng yǒu yí gè.', meaning: 'Dưới lầu không có, trên lầu có một cái.', reply: { hanzi: '是“零下”，不是“楼下”！', pinyin: 'Shì “língxià”, bú shì “lóuxià”!', meaning: 'Là “âm độ”, đâu phải “dưới lầu”!' } },
          { hanzi: '因为我跑得最快。', pinyin: 'Yīnwèi wǒ pǎo de zuì kuài.', meaning: 'Vì mình chạy nhanh nhất.', reply: { hanzi: '可是雪人都走到你前面了！', pinyin: 'Kěshì xuěrén dōu zǒu dào nǐ qiánmiàn le!', meaning: 'Nhưng người tuyết còn vượt lên trước bạn kìa!' } }
        ]
      },
      {
        who: { emoji: '👷', hanzi: '采冰工人', pinyin: 'cǎibīng gōngrén', meaning: 'chú thợ lấy băng' },
        say: { hanzi: '你知道这些冰是从哪儿来的吗？', pinyin: 'Nǐ zhīdào zhèxiē bīng shì cóng nǎr lái de ma?', meaning: 'Cháu có biết chỗ băng này từ đâu ra không?' },
        options: [
          { hanzi: '是从松花江里取来的。', pinyin: 'Shì cóng Sōnghuā Jiāng li qǔ lái de.', meaning: 'Lấy từ sông Tùng Hoa lên ạ.', reply: { hanzi: '对！春天它们又会变成水。', pinyin: 'Duì! Chūntiān tāmen yòu huì biànchéng shuǐ.', meaning: 'Đúng rồi! Sang xuân chúng lại tan thành nước.' } },
          { hanzi: '是去年十二月来的。', pinyin: 'Shì qùnián shí\'èr yuè lái de.', meaning: 'Tới từ tháng mười hai năm ngoái ạ.', reply: { hanzi: '我问的是地方，它没买车票！', pinyin: 'Wǒ wèn de shì dìfang, tā méi mǎi chēpiào!', meaning: 'Chú hỏi chỗ nào cơ, nó có mua vé xe đâu!' } },
          { hanzi: '病了就要去医院。', pinyin: 'Bìng le jiù yào qù yīyuàn.', meaning: 'Ốm thì phải đi bệnh viện ạ.', reply: { hanzi: '是“冰”，不是“病”！', pinyin: 'Shì “bīng”, bú shì “bìng”!', meaning: 'Là “bīng” (băng), đâu phải “bìng” (bệnh)!' } }
        ]
      },
      {
        who: { emoji: '👩', hanzi: '冰棍儿阿姨', pinyin: 'bīnggùnr āyí', meaning: 'cô bán kem que' },
        say: { hanzi: '天气这么冷，你敢吃冰棍儿吗？', pinyin: 'Tiānqì zhème lěng, nǐ gǎn chī bīnggùnr ma?', meaning: 'Trời lạnh thế này, cháu dám ăn kem không?' },
        options: [
          { hanzi: '敢！这儿的人冬天也爱吃！', pinyin: 'Gǎn! Zhèr de rén dōngtiān yě ài chī!', meaning: 'Dám ạ! Người ở đây mùa đông cũng mê kem mà!', reply: { hanzi: '对，放在外面也不会化！', pinyin: 'Duì, fàng zài wàimiàn yě bú huì huà!', meaning: 'Đúng, để ngoài trời cũng chẳng chảy!' } },
          { hanzi: '赶不上了，车已经开了。', pinyin: 'Gǎn bu shàng le, chē yǐjīng kāi le.', meaning: 'Không kịp nữa rồi, xe chạy mất rồi ạ.', reply: { hanzi: '我说“敢吃”，没说“赶车”！', pinyin: 'Wǒ shuō “gǎn chī”, méi shuō “gǎn chē”!', meaning: 'Cô nói “dám ăn”, có nói “đuổi theo xe” đâu!' } },
          { hanzi: '冰棍儿敢吃我吗？', pinyin: 'Bīnggùnr gǎn chī wǒ ma?', meaning: 'Kem que có dám ăn cháu không ạ?', reply: { hanzi: '它看见你，吓得更冷了！', pinyin: 'Tā kànjiàn nǐ, xià de gèng lěng le!', meaning: 'Nó thấy cháu, sợ đến lạnh hơn rồi kìa!' } }
        ]
      },
      {
        who: { emoji: '⛄', hanzi: '小雪人', pinyin: 'xiǎo xuěrén', meaning: 'người tuyết nhỏ' },
        say: { hanzi: '冰滑梯快得像飞一样，准备好了吗？', pinyin: 'Bīng huátī kuài de xiàng fēi yíyàng, zhǔnbèi hǎo le ma?', meaning: 'Cầu trượt băng nhanh như bay, bạn sẵn sàng chưa?' },
        options: [
          { hanzi: '准备好了，你千万别推我！', pinyin: 'Zhǔnbèi hǎo le, nǐ qiānwàn bié tuī wǒ!', meaning: 'Sẵn sàng rồi, bạn nhớ đừng có đẩy mình!', reply: { hanzi: '我没推，是风推的！出发！', pinyin: 'Wǒ méi tuī, shì fēng tuī de! Chūfā!', meaning: 'Mình có đẩy đâu, gió đẩy đấy! Xuất phát!' } },
          { hanzi: '准备了饺子，还没煮。', pinyin: 'Zhǔnbèile jiǎozi, hái méi zhǔ.', meaning: 'Chuẩn bị sủi cảo rồi, chưa luộc thôi.', reply: { hanzi: '先滑冰，饺子又不会跑！', pinyin: 'Xiān huá bīng, jiǎozi yòu bú huì pǎo!', meaning: 'Trượt trước đã, sủi cảo có chạy mất đâu!' } },
          { hanzi: '太慢了，我等公共汽车。', pinyin: 'Tài màn le, wǒ děng gōnggòng qìchē.', meaning: 'Chậm quá, mình đợi xe buýt.', reply: { hanzi: '公共汽车可不能从上面滑！', pinyin: 'Gōnggòng qìchē kě bù néng cóng shàngmiàn huá!', meaning: 'Xe buýt đâu có trượt từ trên này xuống được!' } }
        ]
      },
      {
        who: { emoji: '👴', hanzi: '冰灯爷爷', pinyin: 'bīngdēng yéye', meaning: 'ông làm đèn băng' },
        say: { hanzi: '冰灯做好了！你看它像谁？', pinyin: 'Bīngdēng zuòhǎo le! Nǐ kàn tā xiàng shéi?', meaning: 'Đèn băng xong rồi! Cháu xem nó giống ai nào?' },
        options: [
          { hanzi: '像我！连黑眼圈都有！', pinyin: 'Xiàng wǒ! Lián hēiyǎnquān dōu yǒu!', meaning: 'Giống cháu! Có cả quầng mắt đen luôn!', reply: { hanzi: '送给你！千万别放在火旁边！', pinyin: 'Sòng gěi nǐ! Qiānwàn bié fàng zài huǒ pángbiān!', meaning: 'Tặng cháu đấy! Nhớ đừng để cạnh lửa nhé!' } },
          { hanzi: '不是我，我没偷吃！', pinyin: 'Bú shì wǒ, wǒ méi tōu chī!', meaning: 'Không phải cháu, cháu không ăn vụng!', reply: { hanzi: '我没问这个，你嘴边是什么？', pinyin: 'Wǒ méi wèn zhège, nǐ zuǐbiān shì shénme?', meaning: 'Ông có hỏi chuyện đó đâu, mép cháu dính gì kia?' } },
          { hanzi: '谁忘了关灯？真浪费！', pinyin: 'Shéi wàngle guān dēng? Zhēn làngfèi!', meaning: 'Ai quên tắt đèn thế? Phí quá!', reply: { hanzi: '冰灯关了，大家看什么呀？', pinyin: 'Bīngdēng guān le, dàjiā kàn shénme ya?', meaning: 'Tắt đèn băng thì mọi người xem gì?' } }
        ]
      }
    ],
    souvenir: { emoji: '🧊', hanzi: '小冰灯', pinyin: 'xiǎo bīngdēng', meaning: 'đèn băng nhỏ' }
  },
  {
    key: 'zhangjiajie',
    level: 'HSK4',
    emoji: '🌄',
    hanzi: '张家界',
    pinyin: 'Zhāngjiājiè',
    meaning: 'Trương Gia Giới',
    sky: 'day',
    decor: ['⛰️', '☁️', '🌲', '🚡', '☁️'],
    intro: 'Gấu sợ độ cao mà lại mê núi. Hít một hơi thật sâu, giấu kỹ gói măng trong túi rồi leo thôi!',
    scenes: [
      {
        who: { emoji: '🐒', hanzi: '小猴子', pinyin: 'xiǎo hóuzi', meaning: 'khỉ con' },
        say: { hanzi: '你的包里有什么好吃的吗？', pinyin: 'Nǐ de bāo li yǒu shénme hǎochī de ma?', meaning: 'Trong túi bạn có gì ngon không?' },
        options: [
          { hanzi: '没有，只有一瓶水。', pinyin: 'Méiyǒu, zhǐyǒu yì píng shuǐ.', meaning: 'Không có, chỉ có chai nước thôi.', reply: { hanzi: '骗人！我都闻到竹笋了！', pinyin: 'Piàn rén! Wǒ dōu wéndào zhúsǔn le!', meaning: 'Xạo! Mình ngửi thấy mùi măng rồi nha!' } },
          { hanzi: '有，里面有三座大山。', pinyin: 'Yǒu, lǐmiàn yǒu sān zuò dàshān.', meaning: 'Có, trong đó có ba quả núi to.', reply: { hanzi: '山可不好吃，快放回去！', pinyin: 'Shān kě bù hǎochī, kuài fàng huíqu!', meaning: 'Núi có ngon đâu, mau trả về chỗ cũ đi!' } },
          { hanzi: '包子是昨天做的。', pinyin: 'Bāozi shì zuótiān zuò de.', meaning: 'Bánh bao làm hôm qua.', reply: { hanzi: '我说的是“包里”，不是“包子”！', pinyin: 'Wǒ shuō de shì “bāo li”, bú shì “bāozi”!', meaning: 'Mình nói “trong túi”, đâu phải “bánh bao”!' } }
        ]
      },
      {
        who: { emoji: '🧑', hanzi: '导游姐姐', pinyin: 'dǎoyóu jiějie', meaning: 'chị hướng dẫn viên' },
        say: { hanzi: '你看，这些山像不像电影里的？', pinyin: 'Nǐ kàn, zhèxiē shān xiàng bu xiàng diànyǐng li de?', meaning: 'Em xem, mấy ngọn núi này có giống trong phim không?' },
        options: [
          { hanzi: '像，好像飘在云里一样！', pinyin: 'Xiàng, hǎoxiàng piāo zài yún li yíyàng!', meaning: 'Giống ạ, cứ như đang trôi trong mây!', reply: { hanzi: '很多人都说像《阿凡达》！', pinyin: 'Hěn duō rén dōu shuō xiàng “Āfándá”!', meaning: 'Nhiều người bảo giống phim “Avatar” đấy!' } },
          { hanzi: '不像，它们一模一样。', pinyin: 'Bú xiàng, tāmen yì mú yí yàng.', meaning: 'Không giống, chúng y hệt nhau.', reply: { hanzi: '一模一样，还说不像？', pinyin: 'Yì mú yí yàng, hái shuō bú xiàng?', meaning: 'Y hệt nhau mà còn bảo không giống?' } },
          { hanzi: '电影七点半开始。', pinyin: 'Diànyǐng qī diǎn bàn kāishǐ.', meaning: 'Phim bảy rưỡi bắt đầu ạ.', reply: { hanzi: '别看表，先看山！', pinyin: 'Bié kàn biǎo, xiān kàn shān!', meaning: 'Đừng nhìn đồng hồ, nhìn núi trước đã!' } }
        ]
      },
      {
        who: { emoji: '🦅', hanzi: '老鹰', pinyin: 'lǎoyīng', meaning: 'đại bàng' },
        say: { hanzi: '百龙电梯有三百多米高，你敢坐吗？', pinyin: 'Bǎilóng Diàntī yǒu sānbǎi duō mǐ gāo, nǐ gǎn zuò ma?', meaning: 'Thang máy Bách Long cao hơn ba trăm mét, bạn dám đi không?' },
        options: [
          { hanzi: '敢，不过我得闭上眼睛。', pinyin: 'Gǎn, búguò wǒ děi bìshang yǎnjing.', meaning: 'Dám, nhưng mình phải nhắm mắt lại.', reply: { hanzi: '那多可惜！外面全是风景！', pinyin: 'Nà duō kěxī! Wàimiàn quán shì fēngjǐng!', meaning: 'Thế thì tiếc lắm! Bên ngoài toàn cảnh đẹp!' } },
          { hanzi: '三百碗米饭，我吃不完。', pinyin: 'Sānbǎi wǎn mǐfàn, wǒ chī bu wán.', meaning: 'Ba trăm bát cơm, mình ăn không hết.', reply: { hanzi: '是三百多米，不是三百碗米饭！', pinyin: 'Shì sānbǎi duō mǐ, bú shì sānbǎi wǎn mǐfàn!', meaning: 'Là hơn ba trăm mét, không phải ba trăm bát cơm!' } },
          { hanzi: '一百条龙，太挤了吧？', pinyin: 'Yìbǎi tiáo lóng, tài jǐ le ba?', meaning: 'Một trăm con rồng, chật lắm nhỉ?', reply: { hanzi: '龙不坐电梯，它们自己会飞！', pinyin: 'Lóng bú zuò diàntī, tāmen zìjǐ huì fēi!', meaning: 'Rồng không đi thang máy, chúng tự bay được!' } }
        ]
      },
      {
        who: { emoji: '🐐', hanzi: '山羊伯伯', pinyin: 'shānyáng bóbo', meaning: 'bác dê núi' },
        say: { hanzi: '玻璃桥到了，你怎么坐在地上？', pinyin: 'Bōli qiáo dào le, nǐ zěnme zuò zài dìshang?', meaning: 'Tới cầu kính rồi, sao cháu lại ngồi bệt xuống đất?' },
        options: [
          { hanzi: '太高了，我吓得站不起来！', pinyin: 'Tài gāo le, wǒ xià de zhàn bu qǐlái!', meaning: 'Cao quá, cháu sợ đến không đứng dậy nổi!', reply: { hanzi: '别往下看，看着我的胡子走！', pinyin: 'Bié wǎng xià kàn, kànzhe wǒ de húzi zǒu!', meaning: 'Đừng nhìn xuống, cứ nhìn râu bác mà đi!' } },
          { hanzi: '我是坐出租车来的。', pinyin: 'Wǒ shì zuò chūzūchē lái de.', meaning: 'Cháu đi taxi đến ạ.', reply: { hanzi: '车可上不了桥，快站起来！', pinyin: 'Chē kě shàng bu liǎo qiáo, kuài zhàn qǐlai!', meaning: 'Taxi đâu có lên cầu được, mau đứng dậy nào!' } },
          { hanzi: '玻璃杯被我打破了。', pinyin: 'Bōlibēi bèi wǒ dǎpò le.', meaning: 'Cháu làm vỡ cái cốc thủy tinh rồi.', reply: { hanzi: '别吓我！桥没破就好！', pinyin: 'Bié xià wǒ! Qiáo méi pò jiù hǎo!', meaning: 'Đừng dọa bác! Cầu không vỡ là được rồi!' } }
        ]
      },
      {
        who: { emoji: '🐵', hanzi: '猴妈妈', pinyin: 'hóu māma', meaning: 'khỉ mẹ' },
        say: { hanzi: '我的孩子拿了你的竹笋，你生气吗？', pinyin: 'Wǒ de háizi nále nǐ de zhúsǔn, nǐ shēngqì ma?', meaning: 'Con cô lấy măng của cháu, cháu có giận không?' },
        options: [
          { hanzi: '不生气，就送给他吃吧。', pinyin: 'Bù shēngqì, jiù sòng gěi tā chī ba.', meaning: 'Cháu không giận đâu, cho bạn ấy ăn luôn ạ.', reply: { hanzi: '你人真好！这个背篓送给你。', pinyin: 'Nǐ rén zhēn hǎo! Zhège bēilǒu sòng gěi nǐ.', meaning: 'Cháu tốt bụng quá! Cô tặng cháu cái gùi này.' } },
          { hanzi: '我的生日是八月八号。', pinyin: 'Wǒ de shēngrì shì bāyuè bā hào.', meaning: 'Sinh nhật cháu là mùng tám tháng tám.', reply: { hanzi: '我问的是生气，不是生日！', pinyin: 'Wǒ wèn de shì shēngqì, bú shì shēngrì!', meaning: 'Cô hỏi giận không, có hỏi sinh nhật đâu!' } },
          { hanzi: '竹笋把孩子拿走了。', pinyin: 'Zhúsǔn bǎ háizi názǒu le.', meaning: 'Măng lấy mất đứa bé rồi.', reply: { hanzi: '孩子在树上呢，嘴里全是笋！', pinyin: 'Háizi zài shù shang ne, zuǐ li quán shì sǔn!', meaning: 'Nó ở trên cây kìa, mồm đầy măng!' } }
        ]
      }
    ],
    souvenir: { emoji: '🎒', hanzi: '背篓', pinyin: 'bēilǒu', meaning: 'cái gùi' }
  },
  {
    key: 'dunhuang',
    level: 'HSK4',
    emoji: '🐫',
    hanzi: '敦煌',
    pinyin: 'Dūnhuáng',
    meaning: 'Đôn Hoàng',
    sky: 'sunset',
    decor: ['🏜️', '🐫', '🌙', '🎨', '🏜️'],
    intro: 'Xem tranh thấy các nàng phi thiên bay lượn, gấu lặn lội đến Đôn Hoàng xin học bay.',
    scenes: [
      {
        who: { emoji: '🐫', hanzi: '老骆驼', pinyin: 'lǎo luòtuo', meaning: 'bác lạc đà' },
        say: { hanzi: '沙漠又干又热，你带够水了吗？', pinyin: 'Shāmò yòu gān yòu rè, nǐ dàigòu shuǐ le ma?', meaning: 'Sa mạc vừa khô vừa nóng, cháu mang đủ nước chưa?' },
        options: [
          { hanzi: '带了三大瓶，够喝了。', pinyin: 'Dàile sān dà píng, gòu hē le.', meaning: 'Cháu mang ba chai to, đủ uống rồi ạ.', reply: { hanzi: '我好几天不喝水也没事！', pinyin: 'Wǒ hǎo jǐ tiān bù hē shuǐ yě méi shì!', meaning: 'Bác thì mấy ngày liền không uống cũng chẳng sao!' } },
          { hanzi: '水太高了，我够不着。', pinyin: 'Shuǐ tài gāo le, wǒ gòu bu zháo.', meaning: 'Nước cao quá, cháu với không tới.', reply: { hanzi: '瓶子不是在你手里吗？', pinyin: 'Píngzi bú shì zài nǐ shǒu li ma?', meaning: 'Chai nước chẳng phải trong tay cháu à?' } },
          { hanzi: '带够了，三瓶都是沙子。', pinyin: 'Dàigòu le, sān píng dōu shì shāzi.', meaning: 'Đủ rồi ạ, ba chai toàn cát.', reply: { hanzi: '这儿最不缺的就是沙子！', pinyin: 'Zhèr zuì bù quē de jiù shì shāzi!', meaning: 'Ở đây thứ không thiếu nhất chính là cát!' } }
        ]
      },
      {
        who: { emoji: '👩‍🏫', hanzi: '讲解员', pinyin: 'jiǎngjiěyuán', meaning: 'cô thuyết minh' },
        say: { hanzi: '莫高窟的壁画，你知道有多老吗？', pinyin: 'Mògāokū de bìhuà, nǐ zhīdào yǒu duō lǎo ma?', meaning: 'Tranh tường hang Mạc Cao, cháu biết cổ đến mức nào không?' },
        options: [
          { hanzi: '有的已经一千多岁了！', pinyin: 'Yǒude yǐjīng yìqiān duō suì le!', meaning: 'Có bức đã hơn một nghìn tuổi rồi ạ!', reply: { hanzi: '对，所以里面不能拍照。', pinyin: 'Duì, suǒyǐ lǐmiàn bù néng pāizhào.', meaning: 'Đúng rồi, nên bên trong không được chụp ảnh.' } },
          { hanzi: '我的裤子不老，刚买的。', pinyin: 'Wǒ de kùzi bù lǎo, gāng mǎi de.', meaning: 'Quần cháu không cũ đâu, mới mua mà.', reply: { hanzi: '是莫高“窟”，不是“裤”！', pinyin: 'Shì Mògāo “kū”, bú shì “kù”!', meaning: 'Là hang “kū” Mạc Cao, đâu phải “kù” (quần)!' } },
          { hanzi: '壁画比我矮一点儿。', pinyin: 'Bìhuà bǐ wǒ ǎi yìdiǎnr.', meaning: 'Tranh tường thấp hơn cháu một chút.', reply: { hanzi: '我没让你跟画儿比个子！', pinyin: 'Wǒ méi ràng nǐ gēn huàr bǐ gèzi!', meaning: 'Cô có bảo cháu đọ chiều cao với tranh đâu!' } }
        ]
      },
      {
        who: { emoji: '🧚', hanzi: '飞天姐姐', pinyin: 'fēitiān jiějie', meaning: 'chị phi thiên' },
        say: { hanzi: '你一直看着我，是想学什么？', pinyin: 'Nǐ yìzhí kànzhe wǒ, shì xiǎng xué shénme?', meaning: 'Em nhìn chị mãi, muốn học gì à?' },
        options: [
          { hanzi: '想学飞，你教教我吧！', pinyin: 'Xiǎng xué fēi, nǐ jiāojiao wǒ ba!', meaning: 'Em muốn học bay, chị dạy em với!', reply: { hanzi: '先拿好彩带，再轻轻一跳！', pinyin: 'Xiān náhǎo cǎidài, zài qīngqīng yí tiào!', meaning: 'Cầm chắc dải lụa, rồi nhún nhẹ một cái!' } },
          { hanzi: '我想你了，妈妈！', pinyin: 'Wǒ xiǎng nǐ le, māma!', meaning: 'Con nhớ mẹ quá, mẹ ơi!', reply: { hanzi: '我是飞天，不是你妈妈呀！', pinyin: 'Wǒ shì fēitiān, bú shì nǐ māma ya!', meaning: 'Chị là phi thiên, có phải mẹ em đâu!' } },
          { hanzi: '学校放假了，没人。', pinyin: 'Xuéxiào fàngjià le, méi rén.', meaning: 'Trường nghỉ rồi, chẳng có ai ạ.', reply: { hanzi: '没关系，我一千年前就毕业了！', pinyin: 'Méi guānxi, wǒ yìqiān nián qián jiù bìyè le!', meaning: 'Không sao, chị tốt nghiệp từ nghìn năm trước rồi!' } }
        ]
      },
      {
        who: { emoji: '🦊', hanzi: '沙漠狐狸', pinyin: 'shāmò húli', meaning: 'cáo sa mạc' },
        say: { hanzi: '你从沙山上飞下来，摔疼了吗？', pinyin: 'Nǐ cóng shāshān shang fēi xiàlai, shuāiténg le ma?', meaning: 'Bạn bay từ đồi cát xuống, ngã có đau không?' },
        options: [
          { hanzi: '不疼，沙子软软的。', pinyin: 'Bù téng, shāzi ruǎnruǎn de.', meaning: 'Không đau, cát mềm mềm mà.', reply: { hanzi: '你那不是飞，是滚下来的！', pinyin: 'Nǐ nà bú shì fēi, shì gǔn xiàlai de!', meaning: 'Thế đâu phải bay, là lăn xuống đấy chứ!' } },
          { hanzi: '糖在我的口袋里。', pinyin: 'Táng zài wǒ de kǒudai li.', meaning: 'Kẹo ở trong túi mình.', reply: { hanzi: '我问疼不疼，不过也给我一块！', pinyin: 'Wǒ wèn téng bu téng, búguò yě gěi wǒ yí kuài!', meaning: 'Mình hỏi đau không mà, nhưng cho mình một viên với!' } },
          { hanzi: '沙山疼，我替它哭。', pinyin: 'Shāshān téng, wǒ tì tā kū.', meaning: 'Đồi cát đau, mình khóc hộ nó.', reply: { hanzi: '沙山没事，你的屁股呢？', pinyin: 'Shāshān méi shì, nǐ de pìgu ne?', meaning: 'Đồi cát không sao, còn cái mông bạn thì sao?' } }
        ]
      },
      {
        who: { emoji: '👴', hanzi: '牵骆驼的爷爷', pinyin: 'qiān luòtuo de yéye', meaning: 'ông dắt lạc đà' },
        say: { hanzi: '你看沙漠里的月牙泉，它像什么？', pinyin: 'Nǐ kàn shāmò li de Yuèyáquán, tā xiàng shénme?', meaning: 'Cháu nhìn suối Nguyệt Nha giữa sa mạc kìa, nó giống gì?' },
        options: [
          { hanzi: '像掉在沙漠里的月亮。', pinyin: 'Xiàng diào zài shāmò li de yuèliang.', meaning: 'Giống mặt trăng rơi xuống sa mạc ạ.', reply: { hanzi: '说得真美！这条彩带送给你。', pinyin: 'Shuō de zhēn měi! Zhè tiáo cǎidài sòng gěi nǐ.', meaning: 'Nói hay quá! Ông tặng cháu dải lụa này.' } },
          { hanzi: '大象不住在沙漠里。', pinyin: 'Dàxiàng bú zhù zài shāmò li.', meaning: 'Voi không sống ở sa mạc.', reply: { hanzi: '我问“像”什么，没问“大象”！', pinyin: 'Wǒ wèn “xiàng” shénme, méi wèn “dàxiàng”!', meaning: 'Ông hỏi “giống” cái gì, có hỏi “con voi” đâu!' } },
          { hanzi: '月牙该去刷牙了。', pinyin: 'Yuèyá gāi qù shuā yá le.', meaning: 'Trăng khuyết đến giờ đánh răng rồi.', reply: { hanzi: '月牙没有牙，不用刷！', pinyin: 'Yuèyá méiyǒu yá, búyòng shuā!', meaning: 'Trăng khuyết làm gì có răng mà đánh!' } }
        ]
      }
    ],
    souvenir: { emoji: '🎀', hanzi: '飞天彩带', pinyin: 'fēitiān cǎidài', meaning: 'dải lụa phi thiên' }
  },
  {
    key: 'suzhou',
    level: 'HSK4',
    emoji: '🌸',
    hanzi: '苏州园林',
    pinyin: 'Sūzhōu yuánlín',
    meaning: 'Vườn cảnh Tô Châu',
    sky: 'day',
    decor: ['🌸', '🌉', '🐟', '🎋', '🌿'],
    intro: 'Nghe nói vườn Tô Châu phải đi thật chậm mới thấy hết cái đẹp. Hôm nay gấu quyết làm người tao nhã!',
    scenes: [
      {
        who: { emoji: '🐌', hanzi: '小蜗牛', pinyin: 'xiǎo wōniú', meaning: 'ốc sên nhỏ' },
        say: { hanzi: '逛园林要慢慢走，你着急吗？', pinyin: 'Guàng yuánlín yào mànmàn zǒu, nǐ zháojí ma?', meaning: 'Dạo vườn phải đi thong thả, bạn có vội không?' },
        options: [
          { hanzi: '不着急，我有一整天呢。', pinyin: 'Bù zháojí, wǒ yǒu yì zhěng tiān ne.', meaning: 'Không vội, mình có cả ngày mà.', reply: { hanzi: '太好了，终于有人陪我散步了！', pinyin: 'Tài hǎo le, zhōngyú yǒu rén péi wǒ sànbù le!', meaning: 'Hay quá, cuối cùng cũng có người dạo cùng mình!' } },
          { hanzi: '着火了？快拿水来！', pinyin: 'Zháohuǒ le? Kuài ná shuǐ lái!', meaning: 'Cháy rồi á? Mau mang nước tới!', reply: { hanzi: '是“着急”，不是“着火”！', pinyin: 'Shì “zháojí”, bú shì “zháohuǒ”!', meaning: 'Là “vội”, có phải “cháy” đâu!' } },
          { hanzi: '园林走得比我快。', pinyin: 'Yuánlín zǒu de bǐ wǒ kuài.', meaning: 'Khu vườn đi nhanh hơn mình.', reply: { hanzi: '它没有腿，一直在等你呢！', pinyin: 'Tā méiyǒu tuǐ, yìzhí zài děng nǐ ne!', meaning: 'Nó làm gì có chân, nó vẫn đợi bạn đấy!' } }
        ]
      },
      {
        who: { emoji: '👩‍🎨', hanzi: '画家姐姐', pinyin: 'huàjiā jiějie', meaning: 'chị họa sĩ' },
        say: { hanzi: '从这扇窗看出去，为什么像画儿？', pinyin: 'Cóng zhè shàn chuāng kàn chūqu, wèi shénme xiàng huàr?', meaning: 'Nhìn qua ô cửa này, sao lại giống như tranh nhỉ?' },
        options: [
          { hanzi: '因为窗外的风景太美了。', pinyin: 'Yīnwèi chuāng wài de fēngjǐng tài měi le.', meaning: 'Vì cảnh ngoài cửa sổ đẹp quá ạ.', reply: { hanzi: '对，走几步就换一幅画儿！', pinyin: 'Duì, zǒu jǐ bù jiù huàn yì fú huàr!', meaning: 'Đúng, đi vài bước là đổi sang bức tranh khác!' } },
          { hanzi: '因为画家住在窗户上。', pinyin: 'Yīnwèi huàjiā zhù zài chuānghu shang.', meaning: 'Vì họa sĩ sống trên cửa sổ.', reply: { hanzi: '我有家，不用挂在窗户上！', pinyin: 'Wǒ yǒu jiā, búyòng guà zài chuānghu shang!', meaning: 'Chị có nhà mà, đâu phải treo trên cửa sổ!' } },
          { hanzi: '因为我的话太多了。', pinyin: 'Yīnwèi wǒ de huà tài duō le.', meaning: 'Vì em nói nhiều quá.', reply: { hanzi: '是“画儿”，不是“说话”的“话”！', pinyin: 'Shì “huàr”, bú shì “shuōhuà” de “huà”!', meaning: 'Là “huà” bức tranh, không phải “huà” lời nói!' } }
        ]
      },
      {
        who: { emoji: '🦔', hanzi: '小刺猬', pinyin: 'xiǎo cìwei', meaning: 'nhím con' },
        say: { hanzi: '你怎么在假山的洞里出不来了？', pinyin: 'Nǐ zěnme zài jiǎshān de dòng li chū bu lái le?', meaning: 'Sao bạn lại kẹt trong hang hòn non bộ thế?' },
        options: [
          { hanzi: '早饭吃得太多，洞太小了！', pinyin: 'Zǎofàn chī de tài duō, dòng tài xiǎo le!', meaning: 'Mình ăn sáng nhiều quá, mà hang thì bé!', reply: { hanzi: '别动，我来推你！一、二、三！', pinyin: 'Bié dòng, wǒ lái tuī nǐ! Yī, èr, sān!', meaning: 'Đứng yên, để mình đẩy! Một, hai, ba!' } },
          { hanzi: '因为我已经出来了。', pinyin: 'Yīnwèi wǒ yǐjīng chūlai le.', meaning: 'Vì mình ra ngoài rồi.', reply: { hanzi: '那洞里的屁股是谁的？', pinyin: 'Nà dòng li de pìgu shì shéi de?', meaning: 'Thế cái mông trong hang là của ai?' } },
          { hanzi: '因为放假了，不上班。', pinyin: 'Yīnwèi fàngjià le, bú shàngbān.', meaning: 'Vì được nghỉ lễ, không đi làm.', reply: { hanzi: '是“假山”，不是“放假”！', pinyin: 'Shì “jiǎshān”, bú shì “fàngjià”!', meaning: 'Là “non bộ”, đâu phải “nghỉ lễ”!' } }
        ]
      },
      {
        who: { emoji: '👵', hanzi: '唱评弹的奶奶', pinyin: 'chàng píngtán de nǎinai', meaning: 'bà hát Bình đàn' },
        say: { hanzi: '我用苏州话唱歌，你听得懂吗？', pinyin: 'Wǒ yòng Sūzhōuhuà chànggē, nǐ tīng de dǒng ma?', meaning: 'Bà hát bằng tiếng Tô Châu, cháu nghe có hiểu không?' },
        options: [
          { hanzi: '听不懂，可是真好听！', pinyin: 'Tīng bu dǒng, kěshì zhēn hǎotīng!', meaning: 'Cháu không hiểu, nhưng hay lắm ạ!', reply: { hanzi: '这叫评弹，我再唱一段！', pinyin: 'Zhè jiào píngtán, wǒ zài chàng yí duàn!', meaning: 'Cái này gọi là Bình đàn, để bà hát thêm một đoạn!' } },
          { hanzi: '不冷，我的耳朵没冻坏。', pinyin: 'Bù lěng, wǒ de ěrduo méi dònghuài.', meaning: 'Không lạnh ạ, tai cháu chưa cóng.', reply: { hanzi: '是听得“懂”，不是“冻”！', pinyin: 'Shì tīng de “dǒng”, bú shì “dòng”!', meaning: 'Là nghe “dǒng” (hiểu), đâu phải “dòng” (cóng)!' } },
          { hanzi: '苏州话听不懂我。', pinyin: 'Sūzhōuhuà tīng bu dǒng wǒ.', meaning: 'Tiếng Tô Châu nghe không hiểu cháu.', reply: { hanzi: '那我替它听，你慢慢说！', pinyin: 'Nà wǒ tì tā tīng, nǐ mànmàn shuō!', meaning: 'Thế để bà nghe hộ nó, cháu cứ từ từ nói!' } }
        ]
      },
      {
        who: { emoji: '👩', hanzi: '绣花阿姨', pinyin: 'xiùhuā āyí', meaning: 'cô thợ thêu' },
        say: { hanzi: '你看我绣的鱼，像不像真的？', pinyin: 'Nǐ kàn wǒ xiù de yú, xiàng bu xiàng zhēn de?', meaning: 'Cháu xem con cá cô thêu có giống thật không?' },
        options: [
          { hanzi: '像，好像马上要游走了！', pinyin: 'Xiàng, hǎoxiàng mǎshàng yào yóuzǒu le!', meaning: 'Giống ạ, như sắp bơi đi mất luôn!', reply: { hanzi: '你真会说！这幅苏绣送给你。', pinyin: 'Nǐ zhēn huì shuō! Zhè fú Sūxiù sòng gěi nǐ.', meaning: 'Khéo nói ghê! Cô tặng cháu bức thêu Tô Châu này.' } },
          { hanzi: '好吃，就是盐放少了。', pinyin: 'Hǎochī, jiù shì yán fàngshǎo le.', meaning: 'Ngon ạ, chỉ hơi thiếu muối.', reply: { hanzi: '别咬！这条鱼是用线做的！', pinyin: 'Bié yǎo! Zhè tiáo yú shì yòng xiàn zuò de!', meaning: 'Đừng cắn! Con cá này làm bằng chỉ đấy!' } },
          { hanzi: '鱼说我不像真的。', pinyin: 'Yú shuō wǒ bú xiàng zhēn de.', meaning: 'Con cá bảo cháu không giống thật.', reply: { hanzi: '你这么可爱，是有点儿像玩具！', pinyin: 'Nǐ zhème kě\'ài, shì yǒudiǎnr xiàng wánjù!', meaning: 'Cháu đáng yêu thế, đúng là hơi giống đồ chơi!' } }
        ]
      }
    ],
    souvenir: { emoji: '🐠', hanzi: '苏绣', pinyin: 'Sūxiù', meaning: 'tranh thêu Tô Châu' }
  }
]

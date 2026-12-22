// Phieu luu cung gau, phan B: 6 chuyen sau (HSK2-3). Quy tac noi dung xem dau file adventures.js.
export const ADVENTURES_B = [
  {
    key: 'hotpot',
    level: 'HSK2',
    emoji: '🍲',
    hanzi: '火锅店',
    pinyin: 'huǒguōdiàn',
    meaning: 'Quán lẩu',
    sky: 'indoor',
    decor: ['🍲', '🥬', '🍄', '🥢', '🏮'],
    intro: 'Trời se lạnh, bụng gấu réo ùng ục. Đi ăn lẩu thôi!',
    scenes: [
      {
        who: { emoji: '🐱', hanzi: '小猫服务员', pinyin: 'xiǎomāo fúwùyuán', meaning: 'mèo phục vụ' },
        say: { hanzi: '欢迎光临！请问几位？', pinyin: 'Huānyíng guānglín! Qǐngwèn jǐ wèi?', meaning: 'Kính chào quý khách! Cho hỏi mình đi mấy người ạ?' },
        options: [
          { hanzi: '就我一个人。', pinyin: 'Jiù wǒ yí gè rén.', meaning: 'Chỉ có một mình mình thôi.', reply: { hanzi: '好的，请跟我来！', pinyin: 'Hǎo de, qǐng gēn wǒ lái!', meaning: 'Vâng, mời bạn đi theo mình!' } },
          { hanzi: '我八岁了。', pinyin: 'Wǒ bā suì le.', meaning: 'Mình tám tuổi rồi.', reply: { hanzi: '我问几位，不是几岁！', pinyin: 'Wǒ wèn jǐ wèi, bú shì jǐ suì!', meaning: 'Mình hỏi mấy người, có hỏi mấy tuổi đâu!' } },
          { hanzi: '我坐火车。', pinyin: 'Wǒ zuò huǒchē.', meaning: 'Mình đi tàu hỏa.', reply: { hanzi: '火车不能开进来啊！', pinyin: 'Huǒchē bù néng kāi jìnlai a!', meaning: 'Tàu hỏa không chạy vào quán được đâu!' } }
        ]
      },
      {
        who: { emoji: '🐷', hanzi: '小猪厨师', pinyin: 'xiǎozhū chúshī', meaning: 'heo đầu bếp' },
        say: { hanzi: '我们的火锅很辣，你能吃辣吗？', pinyin: 'Wǒmen de huǒguō hěn là, nǐ néng chī là ma?', meaning: 'Lẩu quán mình cay lắm, bạn ăn cay được không?' },
        options: [
          { hanzi: '不能，我怕辣。', pinyin: 'Bù néng, wǒ pà là.', meaning: 'Không được, mình sợ cay lắm.', reply: { hanzi: '那给你做不辣的！', pinyin: 'Nà gěi nǐ zuò bú là de!', meaning: 'Vậy mình nấu nồi không cay cho bạn!' } },
          { hanzi: '我能看见你。', pinyin: 'Wǒ néng kànjiàn nǐ.', meaning: 'Mình nhìn thấy bạn.', reply: { hanzi: '我也能看见你！那辣呢？', pinyin: 'Wǒ yě néng kànjiàn nǐ! Nà là ne?', meaning: 'Mình cũng thấy bạn nè! Thế còn cay thì sao?' } },
          { hanzi: '辣椒很能吃。', pinyin: 'Làjiāo hěn néng chī.', meaning: 'Quả ớt ăn khỏe lắm.', reply: { hanzi: '辣椒比你还能吃吗？', pinyin: 'Làjiāo bǐ nǐ hái néng chī ma?', meaning: 'Ớt còn ăn khỏe hơn cả bạn á?' } }
        ]
      },
      {
        who: { emoji: '🦊', hanzi: '小狐狸服务员', pinyin: 'xiǎo húli fúwùyuán', meaning: 'cáo phục vụ' },
        say: { hanzi: '这是菜单，你想点什么菜？', pinyin: 'Zhè shì càidān, nǐ xiǎng diǎn shénme cài?', meaning: 'Thực đơn đây, bạn muốn gọi món gì?' },
        options: [
          { hanzi: '来一盘竹笋，谢谢。', pinyin: 'Lái yì pán zhúsǔn, xièxie.', meaning: 'Cho mình một đĩa măng, cảm ơn nhé.', reply: { hanzi: '好的，竹笋马上来！', pinyin: 'Hǎo de, zhúsǔn mǎshàng lái!', meaning: 'Vâng, măng ra ngay đây!' } },
          { hanzi: '我想点一首歌。', pinyin: 'Wǒ xiǎng diǎn yì shǒu gē.', meaning: 'Mình muốn chọn một bài hát.', reply: { hanzi: '我们这儿不唱歌，只吃饭！', pinyin: 'Wǒmen zhèr bú chànggē, zhǐ chī fàn!', meaning: 'Ở đây không hát hò, chỉ ăn thôi!' } },
          { hanzi: '我不想洗菜。', pinyin: 'Wǒ bù xiǎng xǐ cài.', meaning: 'Mình không muốn rửa rau đâu.', reply: { hanzi: '放心，不用你洗菜！', pinyin: 'Fàngxīn, búyòng nǐ xǐ cài!', meaning: 'Yên tâm, không bắt bạn rửa rau đâu!' } }
        ]
      },
      {
        who: { emoji: '🐻', hanzi: '小熊', pinyin: 'xiǎoxióng', meaning: 'gấu nâu bàn bên' },
        say: { hanzi: '你吃了这么多，吃饱了吗？', pinyin: 'Nǐ chīle zhème duō, chībǎo le ma?', meaning: 'Bạn ăn nhiều thế, no chưa?' },
        options: [
          { hanzi: '吃饱了，真好吃！', pinyin: 'Chībǎo le, zhēn hǎochī!', meaning: 'No rồi, ngon thật đấy!', reply: { hanzi: '你的肚子都圆了！', pinyin: 'Nǐ de dùzi dōu yuán le!', meaning: 'Bụng bạn tròn xoe rồi kìa!' } },
          { hanzi: '我还没起床。', pinyin: 'Wǒ hái méi qǐchuáng.', meaning: 'Mình còn chưa ngủ dậy.', reply: { hanzi: '那你在梦里吃火锅吗？', pinyin: 'Nà nǐ zài mèng li chī huǒguō ma?', meaning: 'Thế bạn đang ăn lẩu trong mơ à?' } },
          { hanzi: '书包在椅子上。', pinyin: 'Shūbāo zài yǐzi shang.', meaning: 'Cặp sách ở trên ghế.', reply: { hanzi: '书包也吃饱了吗？', pinyin: 'Shūbāo yě chībǎo le ma?', meaning: 'Cặp sách cũng ăn no rồi à?' } }
        ]
      },
      {
        who: { emoji: '👨‍🍳', hanzi: '老板', pinyin: 'lǎobǎn', meaning: 'chú chủ quán' },
        say: { hanzi: '一共六十块，你怎么付钱？', pinyin: 'Yígòng liùshí kuài, nǐ zěnme fù qián?', meaning: 'Tổng cộng sáu mươi tệ, cháu trả bằng gì?' },
        options: [
          { hanzi: '我用手机付。', pinyin: 'Wǒ yòng shǒujī fù.', meaning: 'Cháu trả bằng điện thoại ạ.', reply: { hanzi: '收到了！这双筷子送给你。', pinyin: 'Shōudào le! Zhè shuāng kuàizi sòng gěi nǐ.', meaning: 'Chú nhận được rồi! Tặng cháu đôi đũa này.' } },
          { hanzi: '我坐地铁来的。', pinyin: 'Wǒ zuò dìtiě lái de.', meaning: 'Cháu đi tàu điện ngầm đến ạ.', reply: { hanzi: '我问付钱，没问坐车！', pinyin: 'Wǒ wèn fù qián, méi wèn zuò chē!', meaning: 'Chú hỏi trả tiền, có hỏi đi xe gì đâu!' } },
          { hanzi: '六十块在睡觉。', pinyin: 'Liùshí kuài zài shuìjiào.', meaning: 'Sáu mươi tệ đang ngủ ạ.', reply: { hanzi: '那快叫它起床啊！', pinyin: 'Nà kuài jiào tā qǐchuáng a!', meaning: 'Thế mau gọi nó dậy đi chứ!' } }
        ]
      }
    ],
    souvenir: { emoji: '🥢', hanzi: '筷子', pinyin: 'kuàizi', meaning: 'đôi đũa' }
  },
  {
    key: 'snow',
    level: 'HSK2',
    emoji: '🏔️',
    hanzi: '雪山',
    pinyin: 'xuěshān',
    meaning: 'Núi tuyết',
    sky: 'snow',
    decor: ['🏔️', '🌲', '⛄', '🎿', '🌲'],
    intro: 'Gấu nghe nói trên núi có tuyết trắng xóa, phải đi xem mới được!',
    scenes: [
      {
        who: { emoji: '🐺', hanzi: '小狼', pinyin: 'xiǎoláng', meaning: 'sói con' },
        say: { hanzi: '山上很冷，你穿得多吗？', pinyin: 'Shān shang hěn lěng, nǐ chuān de duō ma?', meaning: 'Trên núi lạnh lắm, bạn mặc nhiều áo không?' },
        options: [
          { hanzi: '多，我穿了三件毛衣。', pinyin: 'Duō, wǒ chuānle sān jiàn máoyī.', meaning: 'Nhiều, mình mặc ba cái áo len luôn.', reply: { hanzi: '哈哈，你像一个大球！', pinyin: 'Hāhā, nǐ xiàng yí gè dà qiú!', meaning: 'Haha, bạn giống quả bóng to ghê!' } },
          { hanzi: '我吃得很多。', pinyin: 'Wǒ chī de hěn duō.', meaning: 'Mình ăn nhiều lắm.', reply: { hanzi: '吃得多也会冷啊！', pinyin: 'Chī de duō yě huì lěng a!', meaning: 'Ăn nhiều thì vẫn lạnh chứ!' } },
          { hanzi: '山穿得很少。', pinyin: 'Shān chuān de hěn shǎo.', meaning: 'Núi mặc ít lắm.', reply: { hanzi: '山不用穿衣服！', pinyin: 'Shān búyòng chuān yīfu!', meaning: 'Núi đâu cần mặc quần áo!' } }
        ]
      },
      {
        who: { emoji: '👧', hanzi: '小妹妹', pinyin: 'xiǎo mèimei', meaning: 'em gái nhỏ' },
        say: { hanzi: '雪人没有鼻子，用什么做呢？', pinyin: 'Xuěrén méiyǒu bízi, yòng shénme zuò ne?', meaning: 'Người tuyết chưa có mũi, lấy gì làm mũi bây giờ?' },
        options: [
          { hanzi: '用胡萝卜做吧！', pinyin: 'Yòng húluóbo zuò ba!', meaning: 'Lấy cà rốt làm đi!', reply: { hanzi: '真好看！雪人笑了！', pinyin: 'Zhēn hǎokàn! Xuěrén xiào le!', meaning: 'Đẹp quá! Người tuyết cười rồi kìa!' } },
          { hanzi: '我用眼睛看书。', pinyin: 'Wǒ yòng yǎnjing kàn shū.', meaning: 'Mình đọc sách bằng mắt.', reply: { hanzi: '我说的是鼻子，不是眼睛！', pinyin: 'Wǒ shuō de shì bízi, bú shì yǎnjing!', meaning: 'Em nói cái mũi, không phải con mắt!' } },
          { hanzi: '雪人不用上班。', pinyin: 'Xuěrén búyòng shàngbān.', meaning: 'Người tuyết không cần đi làm.', reply: { hanzi: '对，可是它要一个鼻子！', pinyin: 'Duì, kěshì tā yào yí gè bízi!', meaning: 'Đúng, nhưng nó cần một cái mũi!' } }
        ]
      },
      {
        who: { emoji: '🐧', hanzi: '小企鹅', pinyin: 'xiǎo qǐ\'é', meaning: 'chim cánh cụt' },
        say: { hanzi: '我在滑雪！你会滑雪吗？', pinyin: 'Wǒ zài huáxuě! Nǐ huì huáxuě ma?', meaning: 'Mình đang trượt tuyết nè! Bạn biết trượt không?' },
        options: [
          { hanzi: '不会，你教教我吧！', pinyin: 'Bú huì, nǐ jiāojiao wǒ ba!', meaning: 'Không biết, bạn dạy mình đi!', reply: { hanzi: '别怕，跟我慢慢滑！', pinyin: 'Bié pà, gēn wǒ mànmàn huá!', meaning: 'Đừng sợ, trượt từ từ theo mình nhé!' } },
          { hanzi: '会，可是我不会。', pinyin: 'Huì, kěshì wǒ bú huì.', meaning: 'Biết, nhưng mà mình không biết.', reply: { hanzi: '你是会还是不会啊？', pinyin: 'Nǐ shì huì háishi bú huì a?', meaning: 'Rốt cuộc là biết hay không biết vậy?' } },
          { hanzi: '雪是白色的。', pinyin: 'Xuě shì báisè de.', meaning: 'Tuyết màu trắng.', reply: { hanzi: '对，我的肚子也是白的！', pinyin: 'Duì, wǒ de dùzi yě shì bái de!', meaning: 'Đúng rồi, bụng mình cũng trắng nè!' } }
        ]
      },
      {
        who: { emoji: '🦌', hanzi: '小鹿', pinyin: 'xiǎolù', meaning: 'hươu con' },
        say: { hanzi: '你滑了一个下午，累不累？', pinyin: 'Nǐ huále yí gè xiàwǔ, lèi bu lèi?', meaning: 'Bạn trượt cả buổi chiều rồi, mệt không?' },
        options: [
          { hanzi: '有点儿累，想休息。', pinyin: 'Yǒudiǎnr lèi, xiǎng xiūxi.', meaning: 'Hơi mệt, mình muốn nghỉ chút.', reply: { hanzi: '来，喝杯热茶吧！', pinyin: 'Lái, hē bēi rè chá ba!', meaning: 'Lại đây uống cốc trà nóng nào!' } },
          { hanzi: '太贵了，我不买。', pinyin: 'Tài guì le, wǒ bù mǎi.', meaning: 'Đắt quá, mình không mua đâu.', reply: { hanzi: '我没卖东西啊！', pinyin: 'Wǒ méi mài dōngxi a!', meaning: 'Mình có bán gì đâu!' } },
          { hanzi: '下午没有滑我。', pinyin: 'Xiàwǔ méiyǒu huá wǒ.', meaning: 'Buổi chiều đâu có trượt mình.', reply: { hanzi: '你累得不会说话了！', pinyin: 'Nǐ lèi de bú huì shuōhuà le!', meaning: 'Bạn mệt đến nói lộn xộn rồi!' } }
        ]
      },
      {
        who: { emoji: '👴', hanzi: '爷爷', pinyin: 'yéye', meaning: 'ông cụ' },
        say: { hanzi: '小熊猫，今天玩得怎么样？', pinyin: 'Xiǎo xióngmāo, jīntiān wán de zěnmeyàng?', meaning: 'Gấu trúc nhỏ, hôm nay chơi thế nào?' },
        options: [
          { hanzi: '玩得很开心，爷爷！', pinyin: 'Wán de hěn kāixīn, yéye!', meaning: 'Cháu chơi vui lắm ông ạ!', reply: { hanzi: '真好！这条围巾送给你。', pinyin: 'Zhēn hǎo! Zhè tiáo wéijīn sòng gěi nǐ.', meaning: 'Tốt quá! Ông tặng cháu chiếc khăn này.' } },
          { hanzi: '我不认识今天。', pinyin: 'Wǒ bú rènshi jīntiān.', meaning: 'Cháu không quen Hôm Nay ạ.', reply: { hanzi: '哈哈，今天也不认识你！', pinyin: 'Hāhā, jīntiān yě bú rènshi nǐ!', meaning: 'Haha, Hôm Nay cũng đâu có quen cháu!' } },
          { hanzi: '爷爷，我在洗澡。', pinyin: 'Yéye, wǒ zài xǐzǎo.', meaning: 'Ông ơi, cháu đang tắm.', reply: { hanzi: '在雪里洗澡？快穿衣服！', pinyin: 'Zài xuě li xǐzǎo? Kuài chuān yīfu!', meaning: 'Tắm trong tuyết á? Mau mặc áo vào!' } }
        ]
      }
    ],
    souvenir: { emoji: '🧣', hanzi: '围巾', pinyin: 'wéijīn', meaning: 'khăn quàng cổ' }
  },
  {
    key: 'newhome',
    level: 'HSK3',
    emoji: '🏠',
    hanzi: '看房子',
    pinyin: 'kàn fángzi',
    meaning: 'Đi xem nhà',
    sky: 'day',
    decor: ['🏢', '🌳', '🏠', '🚪', '🌳'],
    intro: 'Gấu muốn có một tổ ấm thật xinh, hôm nay hẹn môi giới đi xem nhà.',
    scenes: [
      {
        who: { emoji: '🐿️', hanzi: '松鼠中介', pinyin: 'sōngshǔ zhōngjiè', meaning: 'sóc môi giới' },
        say: { hanzi: '您好！您想租几个房间的房子？', pinyin: 'Nín hǎo! Nín xiǎng zū jǐ gè fángjiān de fángzi?', meaning: 'Xin chào! Bạn muốn thuê nhà mấy phòng ạ?' },
        options: [
          { hanzi: '两室一厅就够了。', pinyin: 'Liǎng shì yì tīng jiù gòu le.', meaning: 'Hai phòng ngủ một phòng khách là đủ rồi.', reply: { hanzi: '正好有一套，我带您去看！', pinyin: 'Zhènghǎo yǒu yí tào, wǒ dài nín qù kàn!', meaning: 'Vừa hay có một căn, mình dẫn bạn đi xem!' } },
          { hanzi: '我骑过三次马。', pinyin: 'Wǒ qíguo sān cì mǎ.', meaning: 'Mình từng cưỡi ngựa ba lần.', reply: { hanzi: '马可不能住在客厅里！', pinyin: 'Mǎ kě bù néng zhù zài kètīng li!', meaning: 'Ngựa thì không ở trong phòng khách được đâu!' } },
          { hanzi: '房间想吃竹子。', pinyin: 'Fángjiān xiǎng chī zhúzi.', meaning: 'Căn phòng muốn ăn trúc.', reply: { hanzi: '是房间饿了，还是您饿了？', pinyin: 'Shì fángjiān è le, háishi nín è le?', meaning: 'Phòng đói hay là bạn đói vậy?' } }
        ]
      },
      {
        who: { emoji: '🐢', hanzi: '小乌龟', pinyin: 'xiǎo wūguī', meaning: 'rùa con' },
        say: { hanzi: '房子在十八楼，我们怎么上去？', pinyin: 'Fángzi zài shíbā lóu, wǒmen zěnme shàngqu?', meaning: 'Nhà ở tầng mười tám, mình lên bằng gì đây?' },
        options: [
          { hanzi: '我们坐电梯上去吧。', pinyin: 'Wǒmen zuò diàntī shàngqu ba.', meaning: 'Mình đi thang máy lên nhé.', reply: { hanzi: '太好了，我最怕爬楼梯！', pinyin: 'Tài hǎo le, wǒ zuì pà pá lóutī!', meaning: 'May quá, mình sợ leo thang bộ nhất đời!' } },
          { hanzi: '我们坐船上去吧。', pinyin: 'Wǒmen zuò chuán shàngqu ba.', meaning: 'Mình đi thuyền lên nhé.', reply: { hanzi: '楼里哪儿有河啊？', pinyin: 'Lóu li nǎr yǒu hé a?', meaning: 'Trong tòa nhà làm gì có sông?' } },
          { hanzi: '我今年十八岁。', pinyin: 'Wǒ jīnnián shíbā suì.', meaning: 'Năm nay mình mười tám tuổi.', reply: { hanzi: '十八楼也是十八岁吗？', pinyin: 'Shíbā lóu yě shì shíbā suì ma?', meaning: 'Thế tầng mười tám cũng mười tám tuổi à?' } }
        ]
      },
      {
        who: { emoji: '🐦', hanzi: '小鸟', pinyin: 'xiǎoniǎo', meaning: 'chim nhỏ ở ban công' },
        say: { hanzi: '这套房子朝南，你觉得怎么样？', pinyin: 'Zhè tào fángzi cháo nán, nǐ juéde zěnmeyàng?', meaning: 'Căn này hướng nam, bạn thấy sao?' },
        options: [
          { hanzi: '真不错，阳光很好！', pinyin: 'Zhēn búcuò, yángguāng hěn hǎo!', meaning: 'Tuyệt đấy, nắng đẹp ghê!', reply: { hanzi: '对，冬天也很暖和！', pinyin: 'Duì, dōngtiān yě hěn nuǎnhuo!', meaning: 'Đúng rồi, mùa đông cũng ấm áp!' } },
          { hanzi: '好，我们往南走。', pinyin: 'Hǎo, wǒmen wǎng nán zǒu.', meaning: 'Được, mình đi về hướng nam.', reply: { hanzi: '别走！是房子朝南！', pinyin: 'Bié zǒu! Shì fángzi cháo nán!', meaning: 'Đừng đi! Là căn nhà hướng nam mà!' } },
          { hanzi: '我觉得头发太长。', pinyin: 'Wǒ juéde tóufa tài cháng.', meaning: 'Mình thấy tóc dài quá.', reply: { hanzi: '房子没有头发啊！', pinyin: 'Fángzi méiyǒu tóufa a!', meaning: 'Nhà làm gì có tóc!' } }
        ]
      },
      {
        who: { emoji: '🐶', hanzi: '邻居小狗', pinyin: 'línjū xiǎogǒu', meaning: 'cún con hàng xóm' },
        say: { hanzi: '我住在隔壁，你要搬来吗？', pinyin: 'Wǒ zhù zài gébì, nǐ yào bān lái ma?', meaning: 'Mình ở ngay bên cạnh, bạn sắp dọn đến à?' },
        options: [
          { hanzi: '对，我想当你的邻居！', pinyin: 'Duì, wǒ xiǎng dāng nǐ de línjū!', meaning: 'Ừ, mình muốn làm hàng xóm của bạn!', reply: { hanzi: '欢迎！我晚上一定不叫！', pinyin: 'Huānyíng! Wǒ wǎnshang yídìng bú jiào!', meaning: 'Hoan nghênh! Buổi tối mình hứa không sủa!' } },
          { hanzi: '我搬不动你。', pinyin: 'Wǒ bān bu dòng nǐ.', meaning: 'Mình không bê nổi bạn đâu.', reply: { hanzi: '别搬我，搬你的床！', pinyin: 'Bié bān wǒ, bān nǐ de chuáng!', meaning: 'Đừng bê mình, bê giường của bạn ấy!' } },
          { hanzi: '昨天的面条很咸。', pinyin: 'Zuótiān de miàntiáo hěn xián.', meaning: 'Mì hôm qua mặn lắm.', reply: { hanzi: '那你搬家要带点儿糖！', pinyin: 'Nà nǐ bānjiā yào dài diǎnr táng!', meaning: 'Thế lúc dọn nhà nhớ mang theo ít đường!' } }
        ]
      },
      {
        who: { emoji: '👩', hanzi: '房东阿姨', pinyin: 'fángdōng āyí', meaning: 'cô chủ nhà' },
        say: { hanzi: '房租一个月三千块，可以吗？', pinyin: 'Fángzū yí gè yuè sānqiān kuài, kěyǐ ma?', meaning: 'Tiền thuê một tháng ba nghìn tệ, được không cháu?' },
        options: [
          { hanzi: '有点儿贵，便宜点儿吧！', pinyin: 'Yǒudiǎnr guì, piányi diǎnr ba!', meaning: 'Hơi đắt ạ, cô bớt chút đi!', reply: { hanzi: '好吧，两千八！给你钥匙！', pinyin: 'Hǎo ba, liǎngqiān bā! Gěi nǐ yàoshi!', meaning: 'Thôi được, hai nghìn tám! Chìa khóa của cháu đây!' } },
          { hanzi: '我三月去旅游。', pinyin: 'Wǒ sānyuè qù lǚyóu.', meaning: 'Tháng ba cháu đi du lịch.', reply: { hanzi: '我说的是三千，不是三月！', pinyin: 'Wǒ shuō de shì sānqiān, bú shì sānyuè!', meaning: 'Cô nói ba nghìn, không phải tháng ba!' } },
          { hanzi: '很好吃，再来一碗！', pinyin: 'Hěn hǎochī, zài lái yì wǎn!', meaning: 'Ngon lắm, cho cháu thêm bát nữa!', reply: { hanzi: '房租可不能吃啊！', pinyin: 'Fángzū kě bù néng chī a!', meaning: 'Tiền nhà đâu có ăn được!' } }
        ]
      }
    ],
    souvenir: { emoji: '🔑', hanzi: '钥匙', pinyin: 'yàoshi', meaning: 'chìa khóa nhà mới' }
  },
  {
    key: 'library',
    level: 'HSK3',
    emoji: '📚',
    hanzi: '图书馆',
    pinyin: 'túshūguǎn',
    meaning: 'Thư viện',
    sky: 'indoor',
    decor: ['📚', '📖', '💡', '🌿', '📚'],
    intro: 'Gấu muốn tìm một cuốn truyện thật hay. Suỵt, vào thư viện nhớ đi nhẹ nói khẽ!',
    scenes: [
      {
        who: { emoji: '🦉', hanzi: '猫头鹰', pinyin: 'māotóuyīng', meaning: 'cú mèo gác cửa' },
        say: { hanzi: '你好！你带借书证了吗？', pinyin: 'Nǐ hǎo! Nǐ dài jièshūzhèng le ma?', meaning: 'Chào bạn! Bạn có mang thẻ mượn sách không?' },
        options: [
          { hanzi: '带了，在我包里。', pinyin: 'Dài le, zài wǒ bāo li.', meaning: 'Có chứ, trong túi mình đây.', reply: { hanzi: '好的，请进！小声点儿！', pinyin: 'Hǎo de, qǐng jìn! Xiǎoshēng diǎnr!', meaning: 'Được, mời vào! Nói khẽ thôi nhé!' } },
          { hanzi: '带了，这是我的雨伞。', pinyin: 'Dài le, zhè shì wǒ de yǔsǎn.', meaning: 'Có chứ, đây là ô của mình.', reply: { hanzi: '雨伞不能借书啊！', pinyin: 'Yǔsǎn bù néng jiè shū a!', meaning: 'Ô thì đâu có mượn sách được!' } },
          { hanzi: '我不喜欢跳舞。', pinyin: 'Wǒ bù xǐhuan tiàowǔ.', meaning: 'Mình không thích nhảy múa.', reply: { hanzi: '放心，这里没人跳舞！', pinyin: 'Fàngxīn, zhèlǐ méi rén tiàowǔ!', meaning: 'Yên tâm, ở đây không ai nhảy múa cả!' } }
        ]
      },
      {
        who: { emoji: '🐭', hanzi: '小老鼠', pinyin: 'xiǎo lǎoshǔ', meaning: 'chuột nhắt' },
        say: { hanzi: '这里书真多！你想借什么书？', pinyin: 'Zhèlǐ shū zhēn duō! Nǐ xiǎng jiè shénme shū?', meaning: 'Ở đây nhiều sách ghê! Bạn muốn mượn sách gì?' },
        options: [
          { hanzi: '我想借一本故事书。', pinyin: 'Wǒ xiǎng jiè yì běn gùshishū.', meaning: 'Mình muốn mượn một cuốn truyện.', reply: { hanzi: '故事书在二楼，跟我来！', pinyin: 'Gùshishū zài èr lóu, gēn wǒ lái!', meaning: 'Sách truyện ở tầng hai, đi theo mình!' } },
          { hanzi: '我想借你的耳朵。', pinyin: 'Wǒ xiǎng jiè nǐ de ěrduo.', meaning: 'Mình muốn mượn đôi tai của bạn.', reply: { hanzi: '不借！我还要用呢！', pinyin: 'Bú jiè! Wǒ hái yào yòng ne!', meaning: 'Không cho mượn! Mình còn phải dùng mà!' } },
          { hanzi: '书想借我三天。', pinyin: 'Shū xiǎng jiè wǒ sān tiān.', meaning: 'Sách muốn mượn mình ba ngày.', reply: { hanzi: '那书会带你回家吗？', pinyin: 'Nà shū huì dài nǐ huí jiā ma?', meaning: 'Thế sách có đưa bạn về nhà không?' } }
        ]
      },
      {
        who: { emoji: '🐨', hanzi: '小考拉', pinyin: 'xiǎo kǎolā', meaning: 'gấu túi' },
        say: { hanzi: '请问，你旁边有人坐吗？', pinyin: 'Qǐngwèn, nǐ pángbiān yǒu rén zuò ma?', meaning: 'Cho mình hỏi, cạnh bạn có ai ngồi chưa?' },
        options: [
          { hanzi: '没有人，请坐吧。', pinyin: 'Méiyǒu rén, qǐng zuò ba.', meaning: 'Chưa có ai, bạn ngồi đi.', reply: { hanzi: '谢谢！我只睡一会儿！', pinyin: 'Xièxie! Wǒ zhǐ shuì yíhuìr!', meaning: 'Cảm ơn! Mình chỉ ngủ một lát thôi!' } },
          { hanzi: '椅子有四条腿。', pinyin: 'Yǐzi yǒu sì tiáo tuǐ.', meaning: 'Cái ghế có bốn chân.', reply: { hanzi: '我也有！那我能坐吗？', pinyin: 'Wǒ yě yǒu! Nà wǒ néng zuò ma?', meaning: 'Mình cũng thế! Vậy mình ngồi được chưa?' } },
          { hanzi: '我是坐飞机来的。', pinyin: 'Wǒ shì zuò fēijī lái de.', meaning: 'Mình đi máy bay đến.', reply: { hanzi: '飞机停在哪儿了？', pinyin: 'Fēijī tíng zài nǎr le?', meaning: 'Máy bay đỗ ở đâu rồi?' } }
        ]
      },
      {
        who: { emoji: '🐰', hanzi: '兔子同学', pinyin: 'tùzi tóngxué', meaning: 'bạn học thỏ' },
        say: { hanzi: '你笑得太大声了，能小声点儿吗？', pinyin: 'Nǐ xiào de tài dàshēng le, néng xiǎoshēng diǎnr ma?', meaning: 'Bạn cười to quá, khẽ chút được không?' },
        options: [
          { hanzi: '对不起，我会小声的。', pinyin: 'Duìbuqǐ, wǒ huì xiǎoshēng de.', meaning: 'Xin lỗi, mình sẽ khẽ thôi.', reply: { hanzi: '没关系，我们一起看吧！', pinyin: 'Méi guānxi, wǒmen yìqǐ kàn ba!', meaning: 'Không sao, mình cùng đọc nhé!' } },
          { hanzi: '好，我大声唱首歌！', pinyin: 'Hǎo, wǒ dàshēng chàng shǒu gē!', meaning: 'Được, để mình hát thật to một bài!', reply: { hanzi: '别唱！大家都在看书！', pinyin: 'Bié chàng! Dàjiā dōu zài kàn shū!', meaning: 'Đừng hát! Mọi người đang đọc sách mà!' } },
          { hanzi: '我的声音是红色的。', pinyin: 'Wǒ de shēngyīn shì hóngsè de.', meaning: 'Giọng của mình màu đỏ.', reply: { hanzi: '红色的声音？我没见过！', pinyin: 'Hóngsè de shēngyīn? Wǒ méi jiànguo!', meaning: 'Giọng màu đỏ á? Mình chưa thấy bao giờ!' } }
        ]
      },
      {
        who: { emoji: '👩', hanzi: '图书馆阿姨', pinyin: 'túshūguǎn āyí', meaning: 'cô thủ thư' },
        say: { hanzi: '这本书你打算什么时候还？', pinyin: 'Zhè běn shū nǐ dǎsuàn shénme shíhou huán?', meaning: 'Cuốn này cháu định bao giờ trả?' },
        options: [
          { hanzi: '下星期一还，阿姨。', pinyin: 'Xià xīngqīyī huán, āyí.', meaning: 'Thứ hai tuần sau cháu trả ạ.', reply: { hanzi: '好的！这个书签送给你。', pinyin: 'Hǎo de! Zhège shūqiān sòng gěi nǐ.', meaning: 'Được rồi! Cô tặng cháu cái kẹp sách này.' } },
          { hanzi: '还在桌子上呢。', pinyin: 'Hái zài zhuōzi shang ne.', meaning: 'Vẫn đang ở trên bàn ạ.', reply: { hanzi: '我问的是时间，不是地方！', pinyin: 'Wǒ wèn de shì shíjiān, bú shì dìfang!', meaning: 'Cô hỏi thời gian, có hỏi chỗ nào đâu!' } },
          { hanzi: '我去年就还了。', pinyin: 'Wǒ qùnián jiù huán le.', meaning: 'Cháu trả từ năm ngoái rồi ạ.', reply: { hanzi: '可是你今天才借啊！', pinyin: 'Kěshì nǐ jīntiān cái jiè a!', meaning: 'Nhưng hôm nay cháu mới mượn mà!' } }
        ]
      }
    ],
    souvenir: { emoji: '🔖', hanzi: '书签', pinyin: 'shūqiān', meaning: 'kẹp sách' }
  },
  {
    key: 'nightmarket',
    level: 'HSK3',
    emoji: '🍢',
    hanzi: '夜市',
    pinyin: 'yèshì',
    meaning: 'Chợ đêm',
    sky: 'night',
    decor: ['🏮', '🍢', '🎪', '🌽', '🏮'],
    intro: 'Đèn lồng sáng rực, mùi đồ nướng thơm lừng. Gấu đi chợ đêm đây!',
    scenes: [
      {
        who: { emoji: '🐯', hanzi: '小老虎', pinyin: 'xiǎo lǎohǔ', meaning: 'hổ con' },
        say: { hanzi: '夜市真热闹！我们先去哪儿？', pinyin: 'Yèshì zhēn rènao! Wǒmen xiān qù nǎr?', meaning: 'Chợ đêm nhộn nhịp ghê! Mình đi đâu trước đây?' },
        options: [
          { hanzi: '先去吃小吃吧！', pinyin: 'Xiān qù chī xiǎochī ba!', meaning: 'Đi ăn vặt trước đi!', reply: { hanzi: '好主意，我早就饿了！', pinyin: 'Hǎo zhǔyi, wǒ zǎo jiù è le!', meaning: 'Ý hay đó, mình đói từ lâu rồi!' } },
          { hanzi: '先有鸡，后有蛋。', pinyin: 'Xiān yǒu jī, hòu yǒu dàn.', meaning: 'Có gà trước, có trứng sau.', reply: { hanzi: '这个问题太难了吧！', pinyin: 'Zhège wèntí tài nán le ba!', meaning: 'Câu đó khó quá đi mất!' } },
          { hanzi: '这里一个人也没有。', pinyin: 'Zhèlǐ yí gè rén yě méiyǒu.', meaning: 'Ở đây chẳng có một ai.', reply: { hanzi: '你看，到处都是人啊！', pinyin: 'Nǐ kàn, dàochù dōu shì rén a!', meaning: 'Bạn nhìn kìa, chỗ nào cũng toàn người!' } }
        ]
      },
      {
        who: { emoji: '🐮', hanzi: '牛老板', pinyin: 'Niú lǎobǎn', meaning: 'chú Bò bán ngô' },
        say: { hanzi: '烤玉米五块钱一根，要几根？', pinyin: 'Kǎo yùmǐ wǔ kuài qián yì gēn, yào jǐ gēn?', meaning: 'Ngô nướng năm tệ một bắp, cháu lấy mấy bắp?' },
        options: [
          { hanzi: '我要两根，谢谢。', pinyin: 'Wǒ yào liǎng gēn, xièxie.', meaning: 'Cho cháu hai bắp, cảm ơn chú.', reply: { hanzi: '给你！小心，很烫！', pinyin: 'Gěi nǐ! Xiǎoxīn, hěn tàng!', meaning: 'Của cháu đây, cẩn thận nóng nhé!' } },
          { hanzi: '玉米今年几岁？', pinyin: 'Yùmǐ jīnnián jǐ suì?', meaning: 'Ngô năm nay mấy tuổi ạ?', reply: { hanzi: '它很年轻，昨天才来！', pinyin: 'Tā hěn niánqīng, zuótiān cái lái!', meaning: 'Nó còn trẻ lắm, hôm qua mới đến!' } },
          { hanzi: '我家住在五楼。', pinyin: 'Wǒ jiā zhù zài wǔ lóu.', meaning: 'Nhà cháu ở tầng năm.', reply: { hanzi: '住五楼也能吃玉米！', pinyin: 'Zhù wǔ lóu yě néng chī yùmǐ!', meaning: 'Ở tầng năm thì vẫn ăn ngô được mà!' } }
        ]
      },
      {
        who: { emoji: '🦝', hanzi: '小浣熊', pinyin: 'xiǎo huànxióng', meaning: 'gấu mèo' },
        say: { hanzi: '这个游戏很好玩，你想试试吗？', pinyin: 'Zhège yóuxì hěn hǎowán, nǐ xiǎng shìshi ma?', meaning: 'Trò này vui lắm, bạn muốn thử không?' },
        options: [
          { hanzi: '想！这个游戏怎么玩？', pinyin: 'Xiǎng! Zhège yóuxì zěnme wán?', meaning: 'Muốn chứ! Trò này chơi thế nào?', reply: { hanzi: '把球扔进去！哇，你真棒！', pinyin: 'Bǎ qiú rēng jìnqu! Wā, nǐ zhēn bàng!', meaning: 'Ném bóng vào đây! Oa, bạn đỉnh quá!' } },
          { hanzi: '这条裤子太长了。', pinyin: 'Zhè tiáo kùzi tài cháng le.', meaning: 'Cái quần này dài quá.', reply: { hanzi: '是试游戏，不是试裤子！', pinyin: 'Shì shì yóuxì, bú shì shì kùzi!', meaning: 'Là thử trò chơi, không phải thử quần!' } },
          { hanzi: '游戏想睡觉了。', pinyin: 'Yóuxì xiǎng shuìjiào le.', meaning: 'Trò chơi buồn ngủ rồi.', reply: { hanzi: '不会吧？它才起床！', pinyin: 'Bú huì ba? Tā cái qǐchuáng!', meaning: 'Không phải chứ? Nó vừa mới dậy mà!' } }
        ]
      },
      {
        who: { emoji: '🐥', hanzi: '小鸡', pinyin: 'xiǎojī', meaning: 'gà con đi lạc' },
        say: { hanzi: '呜呜，我找不到妈妈了！', pinyin: 'Wūwū, wǒ zhǎo bu dào māma le!', meaning: 'Hu hu, mình không tìm thấy mẹ đâu cả!' },
        options: [
          { hanzi: '别哭，我帮你找！', pinyin: 'Bié kū, wǒ bāng nǐ zhǎo!', meaning: 'Đừng khóc, mình tìm giúp bạn!', reply: { hanzi: '妈妈在那儿！谢谢你！', pinyin: 'Māma zài nàr! Xièxie nǐ!', meaning: 'Mẹ kia rồi! Cảm ơn bạn nhé!' } },
          { hanzi: '太好了，祝你快乐！', pinyin: 'Tài hǎo le, zhù nǐ kuàilè!', meaning: 'Tuyệt quá, chúc bạn vui vẻ!', reply: { hanzi: '我一点儿也不快乐！', pinyin: 'Wǒ yìdiǎnr yě bú kuàilè!', meaning: 'Mình chẳng vui tí nào!' } },
          { hanzi: '我找到我的鞋了。', pinyin: 'Wǒ zhǎodào wǒ de xié le.', meaning: 'Mình tìm thấy giày của mình rồi.', reply: { hanzi: '可是我要妈妈，不要鞋！', pinyin: 'Kěshì wǒ yào māma, bú yào xié!', meaning: 'Nhưng mình cần mẹ, không cần giày!' } }
        ]
      },
      {
        who: { emoji: '👵', hanzi: '灯笼奶奶', pinyin: 'dēnglong nǎinai', meaning: 'bà bán đèn lồng' },
        say: { hanzi: '这么多灯笼，你最喜欢哪个？', pinyin: 'Zhème duō dēnglong, nǐ zuì xǐhuan nǎge?', meaning: 'Nhiều đèn lồng thế này, cháu thích cái nào nhất?' },
        options: [
          { hanzi: '我最喜欢红色的。', pinyin: 'Wǒ zuì xǐhuan hóngsè de.', meaning: 'Cháu thích cái màu đỏ nhất ạ.', reply: { hanzi: '你真会选！送给你吧！', pinyin: 'Nǐ zhēn huì xuǎn! Sòng gěi nǐ ba!', meaning: 'Cháu khéo chọn quá! Bà tặng cháu đấy!' } },
          { hanzi: '灯笼最喜欢我。', pinyin: 'Dēnglong zuì xǐhuan wǒ.', meaning: 'Đèn lồng thích cháu nhất ạ.', reply: { hanzi: '哈哈，它跟你说的吗？', pinyin: 'Hāhā, tā gēn nǐ shuō de ma?', meaning: 'Haha, nó nói với cháu thế à?' } },
          { hanzi: '奶奶，我不会游泳。', pinyin: 'Nǎinai, wǒ bú huì yóuyǒng.', meaning: 'Bà ơi, cháu không biết bơi.', reply: { hanzi: '没关系，灯笼也不会！', pinyin: 'Méi guānxi, dēnglong yě bú huì!', meaning: 'Không sao, đèn lồng cũng có biết bơi đâu!' } }
        ]
      }
    ],
    souvenir: { emoji: '🏮', hanzi: '灯笼', pinyin: 'dēnglong', meaning: 'đèn lồng đỏ' }
  },
  {
    key: 'chengdu',
    level: 'HSK3',
    emoji: '🐼',
    hanzi: '成都',
    pinyin: 'Chéngdū',
    meaning: 'Thành Đô, quê gấu trúc',
    sky: 'sunset',
    decor: ['🎋', '🍵', '🏯', '🌸', '🎋'],
    intro: 'Đi khắp nơi rồi, gấu nhớ nhà quá. Về Thành Đô, quê hương gấu trúc thôi!',
    scenes: [
      {
        who: { emoji: '🚕', hanzi: '司机叔叔', pinyin: 'sījī shūshu', meaning: 'chú tài xế' },
        say: { hanzi: '欢迎来成都！你要去哪儿？', pinyin: 'Huānyíng lái Chéngdū! Nǐ yào qù nǎr?', meaning: 'Chào mừng đến Thành Đô! Cháu muốn đi đâu?' },
        options: [
          { hanzi: '我要回熊猫基地。', pinyin: 'Wǒ yào huí xióngmāo jīdì.', meaning: 'Cháu về khu bảo tồn gấu trúc ạ.', reply: { hanzi: '原来你是回家！上车吧！', pinyin: 'Yuánlái nǐ shì huí jiā! Shàng chē ba!', meaning: 'Hóa ra là cháu về nhà! Lên xe nào!' } },
          { hanzi: '我从来不喝咖啡。', pinyin: 'Wǒ cónglái bù hē kāfēi.', meaning: 'Cháu không bao giờ uống cà phê.', reply: { hanzi: '好，那我们也不去咖啡店！', pinyin: 'Hǎo, nà wǒmen yě bú qù kāfēidiàn!', meaning: 'Được, vậy mình cũng không đến quán cà phê!' } },
          { hanzi: '车想去吃火锅。', pinyin: 'Chē xiǎng qù chī huǒguō.', meaning: 'Cái xe muốn đi ăn lẩu.', reply: { hanzi: '我的车只喝油！', pinyin: 'Wǒ de chē zhǐ hē yóu!', meaning: 'Xe của chú chỉ uống xăng thôi!' } }
        ]
      },
      {
        who: { emoji: '🐵', hanzi: '小猴子', pinyin: 'xiǎo hóuzi', meaning: 'khỉ con, bạn cũ' },
        say: { hanzi: '好久不见！你过得好吗？', pinyin: 'Hǎojiǔ bú jiàn! Nǐ guò de hǎo ma?', meaning: 'Lâu quá không gặp! Bạn sống có tốt không?' },
        options: [
          { hanzi: '很好，就是很想家。', pinyin: 'Hěn hǎo, jiùshì hěn xiǎngjiā.', meaning: 'Tốt lắm, chỉ là nhớ nhà ghê.', reply: { hanzi: '我们也都很想你！', pinyin: 'Wǒmen yě dōu hěn xiǎng nǐ!', meaning: 'Bọn mình cũng nhớ bạn lắm!' } },
          { hanzi: '我们明天见过了。', pinyin: 'Wǒmen míngtiān jiànguo le.', meaning: 'Ngày mai mình gặp nhau rồi mà.', reply: { hanzi: '明天还没到呢！', pinyin: 'Míngtiān hái méi dào ne!', meaning: 'Ngày mai đã tới đâu!' } },
          { hanzi: '香蕉过马路了。', pinyin: 'Xiāngjiāo guò mǎlù le.', meaning: 'Quả chuối sang đường rồi.', reply: { hanzi: '在哪儿？快帮我追！', pinyin: 'Zài nǎr? Kuài bāng wǒ zhuī!', meaning: 'Đâu đâu? Mau đuổi theo giúp mình!' } }
        ]
      },
      {
        who: { emoji: '👩‍🌾', hanzi: '饲养员阿姨', pinyin: 'sìyǎngyuán āyí', meaning: 'cô chăm gấu' },
        say: { hanzi: '你长这么大了！还记得我吗？', pinyin: 'Nǐ zhǎng zhème dà le! Hái jìde wǒ ma?', meaning: 'Cháu lớn thế này rồi! Còn nhớ cô không?' },
        options: [
          { hanzi: '记得，您教过我爬树！', pinyin: 'Jìde, nín jiāoguo wǒ pá shù!', meaning: 'Nhớ chứ, cô từng dạy cháu trèo cây mà!', reply: { hanzi: '对！那时候你才这么小！', pinyin: 'Duì! Nà shíhou nǐ cái zhème xiǎo!', meaning: 'Đúng rồi! Hồi đó cháu bé tí thế này thôi!' } },
          { hanzi: '记得，您是大冰箱！', pinyin: 'Jìde, nín shì dà bīngxiāng!', meaning: 'Nhớ chứ, cô là cái tủ lạnh to!', reply: { hanzi: '我哪儿像冰箱啊？', pinyin: 'Wǒ nǎr xiàng bīngxiāng a?', meaning: 'Cô giống tủ lạnh ở chỗ nào hả?' } },
          { hanzi: '今天比昨天热。', pinyin: 'Jīntiān bǐ zuótiān rè.', meaning: 'Hôm nay nóng hơn hôm qua.', reply: { hanzi: '天气我知道，那我是谁？', pinyin: 'Tiānqì wǒ zhīdào, nà wǒ shì shéi?', meaning: 'Thời tiết thì cô biết rồi, thế cô là ai nào?' } }
        ]
      },
      {
        who: { emoji: '🐼', hanzi: '熊猫妹妹', pinyin: 'xióngmāo mèimei', meaning: 'em gái gấu trúc' },
        say: { hanzi: '你回来了！你都去过哪儿？', pinyin: 'Nǐ huílai le! Nǐ dōu qùguo nǎr?', meaning: 'Về đến nhà rồi! Đã đi được những đâu thế?' },
        options: [
          { hanzi: '我去过雪山和夜市。', pinyin: 'Wǒ qùguo xuěshān hé yèshì.', meaning: 'Đã đi núi tuyết với chợ đêm nè.', reply: { hanzi: '真好！下次带我去吧！', pinyin: 'Zhēn hǎo! Xià cì dài wǒ qù ba!', meaning: 'Thích thế! Lần sau cho em đi với!' } },
          { hanzi: '我最怕打针。', pinyin: 'Wǒ zuì pà dǎzhēn.', meaning: 'Mình sợ tiêm nhất.', reply: { hanzi: '别怕，我没有针！', pinyin: 'Bié pà, wǒ méiyǒu zhēn!', meaning: 'Đừng sợ, em có kim tiêm đâu!' } },
          { hanzi: '雪山来过我家。', pinyin: 'Xuěshān láiguo wǒ jiā.', meaning: 'Núi tuyết từng đến nhà mình.', reply: { hanzi: '真的？它坐在哪儿了？', pinyin: 'Zhēn de? Tā zuò zài nǎr le?', meaning: 'Thật á? Thế nó ngồi chỗ nào?' } }
        ]
      },
      {
        who: { emoji: '🐼', hanzi: '熊猫妈妈', pinyin: 'xióngmāo māma', meaning: 'mẹ gấu trúc' },
        say: { hanzi: '宝贝，饿了吧？想吃什么？', pinyin: 'Bǎobèi, è le ba? Xiǎng chī shénme?', meaning: 'Con yêu, đói rồi phải không? Muốn ăn gì nào?' },
        options: [
          { hanzi: '想吃妈妈做的饭！', pinyin: 'Xiǎng chī māma zuò de fàn!', meaning: 'Con thèm cơm mẹ nấu!', reply: { hanzi: '马上做！这张全家福给你。', pinyin: 'Mǎshàng zuò! Zhè zhāng quánjiāfú gěi nǐ.', meaning: 'Mẹ nấu ngay! Tặng con tấm ảnh cả nhà mình này.' } },
          { hanzi: '我想吃爸爸的沙发。', pinyin: 'Wǒ xiǎng chī bàba de shāfā.', meaning: 'Con muốn ăn ghế sofa của bố.', reply: { hanzi: '不行，爸爸还要坐呢！', pinyin: 'Bùxíng, bàba hái yào zuò ne!', meaning: 'Không được, bố còn phải ngồi chứ!' } },
          { hanzi: '妈妈，我不是饺子。', pinyin: 'Māma, wǒ bú shì jiǎozi.', meaning: 'Mẹ ơi, con không phải sủi cảo.', reply: { hanzi: '放心，妈妈不吃你！', pinyin: 'Fàngxīn, māma bù chī nǐ!', meaning: 'Yên tâm, mẹ không ăn thịt con đâu!' } }
        ]
      }
    ],
    souvenir: { emoji: '🖼️', hanzi: '全家福', pinyin: 'quánjiāfú', meaning: 'ảnh gia đình' }
  }
]

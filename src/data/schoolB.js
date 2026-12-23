// Bai doc lop 3 (HSK3) va lop 4 (HSK4). Dinh dang mo ta o school.js.
// Cac bai nghe moi gioi: g3-viewing, g3-chat, g4-listing, g4-review. Can nguoi biet nghe doc lai.
export const GRADE_3 = [
  {
    key: 'g3-viewing', emoji: '🏢', hanzi: '第一次带客户看房', pinyin: 'Dì yī cì dài kèhù kàn fáng', meaning: 'Lần đầu dẫn khách xem nhà', kind: 'story',
    lines: [
      ['今天是我第一次带客户看房，我特别紧张。', 'Jīntiān shì wǒ dì yī cì dài kèhù kàn fáng, wǒ tèbié jǐnzhāng.', 'Hôm nay là lần đầu mình dẫn khách xem nhà, mình rất hồi hộp.'],
      ['我提前半个小时到了，把窗户都打开，让房间更亮。', 'Wǒ tíqián bàn gè xiǎoshí dào le, bǎ chuānghu dōu dǎkāi, ràng fángjiān gèng liàng.', 'Mình đến sớm nửa tiếng, mở hết cửa sổ để phòng sáng hơn.'],
      ['客户是一对年轻夫妻，他们最关心的是附近有没有学校。', 'Kèhù shì yí duì niánqīng fūqī, tāmen zuì guānxīn de shì fùjìn yǒu méiyǒu xuéxiào.', 'Khách là một cặp vợ chồng trẻ, điều họ quan tâm nhất là gần đó có trường học không.'],
      ['我告诉他们，走路十分钟就有一所小学。', 'Wǒ gàosu tāmen, zǒulù shí fēnzhōng jiù yǒu yì suǒ xiǎoxué.', 'Mình cho họ biết đi bộ mười phút là có một trường tiểu học.'],
      ['虽然他们没有马上决定，但是说下个星期还想再来看一次。', 'Suīrán tāmen méiyǒu mǎshàng juédìng, dànshì shuō xià gè xīngqī hái xiǎng zài lái kàn yí cì.', 'Tuy họ chưa quyết định ngay, nhưng nói tuần sau vẫn muốn đến xem lần nữa.']
    ],
    quiz: [
      ['“我”为什么打开窗户？', '“Wǒ” wèishénme dǎkāi chuānghu?', 'Vì sao “mình” mở cửa sổ?', 1, ['让房间更亮', '房间里太热', '客户要求的']],
      ['客户最关心什么？', 'Kèhù zuì guānxīn shénme?', 'Khách quan tâm nhất điều gì?', 2, ['附近的学校', '房子的价格', '窗户的大小']],
      ['客户最后决定了吗？', 'Kèhù zuìhòu juédìng le ma?', 'Cuối cùng khách đã quyết định chưa?', 4, ['还没有，想再看一次', '决定买了', '决定不买了']]
    ]
  },
  {
    key: 'g3-library', emoji: '📚', hanzi: '图书馆的规定', pinyin: 'Túshūguǎn de guīdìng', meaning: 'Nội quy thư viện', kind: 'notice',
    lines: [
      ['图书馆从早上九点开到晚上八点，星期一休息。', 'Túshūguǎn cóng zǎoshang jiǔ diǎn kāidào wǎnshang bā diǎn, xīngqīyī xiūxi.', 'Thư viện mở từ chín giờ sáng đến tám giờ tối, thứ hai nghỉ.'],
      ['每个人一次最多可以借五本书。', 'Měi gè rén yí cì zuì duō kěyǐ jiè wǔ běn shū.', 'Mỗi người một lần được mượn nhiều nhất năm quyển sách.'],
      ['书要在三个星期以内还回来。', 'Shū yào zài sān gè xīngqī yǐnèi huán huílái.', 'Sách phải trả lại trong vòng ba tuần.'],
      ['请不要在图书馆里吃东西，喝水没问题。', 'Qǐng bú yào zài túshūguǎn li chī dōngxi, hē shuǐ méi wèntí.', 'Xin đừng ăn trong thư viện, uống nước thì không sao.'],
      ['打电话请到外面去。', 'Dǎ diànhuà qǐng dào wàimiàn qù.', 'Gọi điện thoại xin ra bên ngoài.']
    ],
    quiz: [
      ['哪一天图书馆不开门？', 'Nǎ yì tiān túshūguǎn bù kāimén?', 'Hôm nào thư viện không mở cửa?', 0, ['星期一', '星期天', '星期六']],
      ['书可以借多长时间？', 'Shū kěyǐ jiè duō cháng shíjiān?', 'Sách được mượn trong bao lâu?', 2, ['三个星期', '五个星期', '一个月']],
      ['在图书馆里可以做什么？', 'Zài túshūguǎn li kěyǐ zuò shénme?', 'Trong thư viện được làm gì?', 3, ['喝水', '吃面包', '打电话']]
    ]
  },
  {
    key: 'g3-chat', emoji: '💬', hanzi: '客户的微信', pinyin: 'Kèhù de Wēixìn', meaning: 'Tin nhắn của khách', kind: 'chat',
    lines: [
      ['你好，我是昨天看房的王先生。', 'Nǐ hǎo, wǒ shì zuótiān kàn fáng de Wáng xiānsheng.', 'Chào em, anh là anh Vương xem nhà hôm qua.'],
      ['我太太很喜欢那套房子，就是觉得厨房有点儿小。', 'Wǒ tàitai hěn xǐhuan nà tào fángzi, jiùshì juéde chúfáng yǒudiǎnr xiǎo.', 'Vợ anh rất thích căn nhà đó, chỉ thấy bếp hơi nhỏ.'],
      ['另外，价格能不能再便宜一点儿？', 'Lìngwài, jiàgé néng bu néng zài piányi yìdiǎnr?', 'Ngoài ra, giá có thể bớt thêm một chút không?'],
      ['如果房主同意，我们这个月就可以签合同。', 'Rúguǒ fángzhǔ tóngyì, wǒmen zhège yuè jiù kěyǐ qiān hétong.', 'Nếu chủ nhà đồng ý thì tháng này anh chị ký hợp đồng được ngay.'],
      ['我下午要开会，请你晚上七点以后给我打电话。', 'Wǒ xiàwǔ yào kāihuì, qǐng nǐ wǎnshang qī diǎn yǐhòu gěi wǒ dǎ diànhuà.', 'Buổi chiều anh phải họp, em gọi cho anh sau bảy giờ tối nhé.']
    ],
    quiz: [
      ['他太太觉得哪儿不太好？', 'Tā tàitai juéde nǎr bú tài hǎo?', 'Vợ anh ấy thấy chỗ nào chưa ổn?', 1, ['厨房小', '客厅小', '楼层高']],
      ['王先生想要什么？', 'Wáng xiānsheng xiǎng yào shénme?', 'Anh Vương muốn gì?', 2, ['价格便宜一点儿', '再看一套房子', '换一个厨房']],
      ['什么时候可以给他打电话？', 'Shénme shíhou kěyǐ gěi tā dǎ diànhuà?', 'Khi nào có thể gọi cho anh ấy?', 4, ['晚上八点', '下午三点', '下午五点']]
    ]
  },
  {
    key: 'g3-umbrella', emoji: '☂️', hanzi: '两把雨伞', pinyin: 'Liǎng bǎ yǔsǎn', meaning: 'Hai chiếc ô', kind: 'story',
    lines: [
      ['小李每次下雨都忘记带伞，所以他买了两把，一把放家里，一把放公司。', 'Xiǎo Lǐ měi cì xià yǔ dōu wàngjì dài sǎn, suǒyǐ tā mǎile liǎng bǎ, yì bǎ fàng jiā li, yì bǎ fàng gōngsī.', 'Tiểu Lý lần nào mưa cũng quên mang ô, nên anh mua hai chiếc, một để ở nhà, một để ở công ty.'],
      ['星期一早上下雨，他从家里带了一把伞去公司。', 'Xīngqīyī zǎoshang xià yǔ, tā cóng jiā li dàile yì bǎ sǎn qù gōngsī.', 'Sáng thứ hai trời mưa, anh mang một chiếc ô từ nhà đến công ty.'],
      ['下班的时候天晴了，他就把伞留在了公司。', 'Xiàbān de shíhou tiān qíng le, tā jiù bǎ sǎn liú zàile gōngsī.', 'Lúc tan làm trời tạnh, anh để luôn ô lại công ty.'],
      ['星期二早上又下大雨，可是家里一把伞也没有了！', 'Xīngqī’èr zǎoshang yòu xià dàyǔ, kěshì jiā li yì bǎ sǎn yě méiyǒu le!', 'Sáng thứ ba lại mưa to, nhưng ở nhà chẳng còn chiếc ô nào!'],
      ['小李看着窗外说：“看来我需要三把伞。”', 'Xiǎo Lǐ kànzhe chuāng wài shuō: “Kànlái wǒ xūyào sān bǎ sǎn.”', 'Tiểu Lý nhìn ra ngoài cửa sổ nói: “Xem ra mình cần ba chiếc ô.”']
    ],
    quiz: [
      ['小李为什么买两把伞？', 'Xiǎo Lǐ wèishénme mǎi liǎng bǎ sǎn?', 'Vì sao Tiểu Lý mua hai chiếc ô?', 0, ['他常常忘记带伞', '伞很便宜', '要送给朋友一把']],
      ['星期一下班时天气怎么样？', 'Xīngqīyī xiàbān shí tiānqì zěnmeyàng?', 'Lúc tan làm thứ hai thời tiết thế nào?', 2, ['晴天', '下大雨', '下雪']],
      ['星期二早上两把伞都在哪儿？', 'Xīngqī’èr zǎoshang liǎng bǎ sǎn dōu zài nǎr?', 'Sáng thứ ba cả hai chiếc ô ở đâu?', 3, ['公司', '家里', '车上']]
    ]
  },
  {
    key: 'g3-moving', emoji: '📦', hanzi: '搬家', pinyin: 'Bānjiā', meaning: 'Chuyển nhà', kind: 'story',
    lines: [
      ['上个周末我搬家了，因为以前的房子离公司太远。', 'Shàng gè zhōumò wǒ bānjiā le, yīnwèi yǐqián de fángzi lí gōngsī tài yuǎn.', 'Cuối tuần trước mình chuyển nhà, vì nhà cũ xa công ty quá.'],
      ['三个朋友来帮忙，我们从早上一直搬到下午。', 'Sān gè péngyou lái bāngmáng, wǒmen cóng zǎoshang yìzhí bāndào xiàwǔ.', 'Ba người bạn đến giúp, bọn mình chuyển từ sáng đến tận chiều.'],
      ['最难搬的不是冰箱，而是我的书，一共有二十箱！', 'Zuì nán bān de bú shì bīngxiāng, ér shì wǒ de shū, yígòng yǒu èrshí xiāng!', 'Khó chuyển nhất không phải tủ lạnh mà là sách của mình, tổng cộng hai mươi thùng!'],
      ['新邻居是一位老奶奶，她送给我们一大盘饺子。', 'Xīn línjū shì yí wèi lǎo nǎinai, tā sòng gěi wǒmen yí dà pán jiǎozi.', 'Hàng xóm mới là một bà cụ, bà tặng bọn mình một đĩa sủi cảo to.'],
      ['我觉得，有好邻居比有大房子更重要。', 'Wǒ juéde, yǒu hǎo línjū bǐ yǒu dà fángzi gèng zhòngyào.', 'Mình thấy có hàng xóm tốt quan trọng hơn có nhà to.']
    ],
    quiz: [
      ['“我”为什么搬家？', '“Wǒ” wèishénme bānjiā?', 'Vì sao “mình” chuyển nhà?', 0, ['离公司太远', '房子太小', '邻居不好']],
      ['什么东西最难搬？', 'Shénme dōngxi zuì nán bān?', 'Thứ gì khó chuyển nhất?', 2, ['书', '冰箱', '床']],
      ['饺子是谁送的？', 'Jiǎozi shì shéi sòng de?', 'Sủi cảo do ai tặng?', 3, ['新邻居', '三个朋友', '公司同事']]
    ]
  },
  {
    key: 'g3-recipe', emoji: '🍳', hanzi: '西红柿炒鸡蛋', pinyin: 'Xīhóngshì chǎo jīdàn', meaning: 'Trứng xào cà chua', kind: 'notice',
    lines: [
      ['先准备两个西红柿和三个鸡蛋。', 'Xiān zhǔnbèi liǎng gè xīhóngshì hé sān gè jīdàn.', 'Đầu tiên chuẩn bị hai quả cà chua và ba quả trứng gà.'],
      ['把西红柿洗干净，切成小块。', 'Bǎ xīhóngshì xǐ gānjìng, qiēchéng xiǎo kuài.', 'Rửa sạch cà chua, cắt thành miếng nhỏ.'],
      ['先炒鸡蛋，炒好以后放在盘子里。', 'Xiān chǎo jīdàn, chǎohǎo yǐhòu fàng zài pánzi li.', 'Xào trứng trước, xào xong để ra đĩa.'],
      ['然后炒西红柿，三分钟以后再把鸡蛋放进去。', 'Ránhòu chǎo xīhóngshì, sān fēnzhōng yǐhòu zài bǎ jīdàn fàng jìnqù.', 'Sau đó xào cà chua, ba phút sau thì cho trứng vào.'],
      ['最后放一点儿盐和糖，就可以吃了。', 'Zuìhòu fàng yìdiǎnr yán hé táng, jiù kěyǐ chī le.', 'Cuối cùng cho chút muối và đường là ăn được rồi.']
    ],
    quiz: [
      ['需要几个鸡蛋？', 'Xūyào jǐ gè jīdàn?', 'Cần mấy quả trứng?', 0, ['三个', '两个', '五个']],
      ['先炒什么？', 'Xiān chǎo shénme?', 'Xào gì trước?', 2, ['鸡蛋', '西红柿', '盐和糖']],
      ['什么时候放盐？', 'Shénme shíhou fàng yán?', 'Cho muối lúc nào?', 4, ['最后', '洗西红柿以前', '炒鸡蛋以前']]
    ]
  },
  {
    key: 'g3-exam', emoji: '😴', hanzi: '考试那天', pinyin: 'Kǎoshì nà tiān', meaning: 'Hôm thi', kind: 'story',
    lines: [
      ['考试前一天晚上，小熊猫复习到很晚。', 'Kǎoshì qián yì tiān wǎnshang, xiǎo xióngmāo fùxí dào hěn wǎn.', 'Tối trước hôm thi, gấu trúc nhỏ ôn bài đến khuya.'],
      ['第二天早上，它听见闹钟响了，马上跑去学校。', 'Dì èr tiān zǎoshang, tā tīngjiàn nàozhōng xiǎng le, mǎshàng pǎoqù xuéxiào.', 'Sáng hôm sau, nó nghe chuông báo thức reo, lập tức chạy đến trường.'],
      ['奇怪的是，教室里一个人都没有。', 'Qíguài de shì, jiàoshì li yí gè rén dōu méiyǒu.', 'Lạ là trong lớp chẳng có một ai.'],
      ['它打开手机一看，原来今天是星期六！', 'Tā dǎkāi shǒujī yí kàn, yuánlái jīntiān shì xīngqīliù!', 'Nó mở điện thoại ra xem, hóa ra hôm nay là thứ bảy!'],
      ['小熊猫不但没生气，反而很高兴，因为它还能再复习两天。', 'Xiǎo xióngmāo búdàn méi shēngqì, fǎn’ér hěn gāoxìng, yīnwèi tā hái néng zài fùxí liǎng tiān.', 'Gấu trúc nhỏ không những không giận mà còn vui, vì nó được ôn thêm hai ngày nữa.']
    ],
    quiz: [
      ['小熊猫昨天晚上做了什么？', 'Xiǎo xióngmāo zuótiān wǎnshang zuòle shénme?', 'Tối qua gấu trúc nhỏ đã làm gì?', 0, ['复习', '看电影', '早早睡觉']],
      ['为什么教室里没有人？', 'Wèishénme jiàoshì li méiyǒu rén?', 'Vì sao trong lớp không có ai?', 3, ['那天是周末', '大家都迟到了', '考试已经结束了']],
      ['小熊猫为什么高兴？', 'Xiǎo xióngmāo wèishénme gāoxìng?', 'Vì sao gấu trúc nhỏ vui?', 4, ['有更多时间复习', '不用考试了', '考了一百分']]
    ]
  }
]

export const GRADE_4 = [
  {
    key: 'g4-listing', emoji: '🏘️', hanzi: '一则卖房广告', pinyin: 'Yì zé mài fáng guǎnggào', meaning: 'Một tin rao bán nhà', kind: 'notice',
    lines: [
      ['三室一厅，建筑面积九十八平方米，南北通透，阳光充足。', 'Sān shì yì tīng, jiànzhù miànjī jiǔshíbā píngfāngmǐ, nánběi tōngtòu, yángguāng chōngzú.', 'Ba phòng ngủ một phòng khách, diện tích xây dựng chín mươi tám mét vuông, thông gió hai mặt nam bắc, nhiều ánh nắng.'],
      ['房子是去年重新装修的，家具全部留给买家。', 'Fángzi shì qùnián chóngxīn zhuāngxiū de, jiājù quánbù liú gěi mǎijiā.', 'Nhà sửa lại năm ngoái, toàn bộ nội thất để lại cho người mua.'],
      ['小区环境安静，附近有超市、医院和地铁站。', 'Xiǎoqū huánjìng ānjìng, fùjìn yǒu chāoshì, yīyuàn hé dìtiězhàn.', 'Khu dân cư yên tĩnh, gần đó có siêu thị, bệnh viện và ga tàu điện ngầm.'],
      ['房主因为要出国工作，所以急着卖，价格可以商量。', 'Fángzhǔ yīnwèi yào chūguó gōngzuò, suǒyǐ jízhe mài, jiàgé kěyǐ shāngliang.', 'Chủ nhà sắp ra nước ngoài làm việc nên bán gấp, giá có thể thương lượng.'],
      ['唯一的缺点是没有停车位，开车的朋友请考虑清楚。', 'Wéiyī de quēdiǎn shì méiyǒu tíngchēwèi, kāichē de péngyou qǐng kǎolǜ qīngchu.', 'Nhược điểm duy nhất là không có chỗ đỗ xe, bạn nào đi ô tô xin cân nhắc kỹ.']
    ],
    quiz: [
      ['家具怎么处理？', 'Jiājù zěnme chǔlǐ?', 'Nội thất xử lý thế nào?', 1, ['留给买家', '房主带走', '全部卖掉']],
      ['房主为什么卖房？', 'Fángzhǔ wèishénme mài fáng?', 'Vì sao chủ nhà bán nhà?', 3, ['要出国工作', '房子太旧', '想换大房子']],
      ['这套房子不太适合谁？', 'Zhè tào fángzi bú tài shìhé shéi?', 'Căn nhà này không hợp với ai lắm?', 4, ['每天开车的人', '坐地铁上班的人', '喜欢安静的人']]
    ]
  },
  {
    key: 'g4-honest', emoji: '👛', hanzi: '出租车上的钱包', pinyin: 'Chūzūchē shang de qiánbāo', meaning: 'Chiếc ví trên taxi', kind: 'story',
    lines: [
      ['一天晚上，出租车司机老张在后座发现了一个钱包。', 'Yì tiān wǎnshang, chūzūchē sījī Lǎo Zhāng zài hòuzuò fāxiànle yí gè qiánbāo.', 'Một buổi tối, bác tài taxi lão Trương phát hiện một chiếc ví ở ghế sau.'],
      ['里面有不少现金，还有一张去北京的火车票。', 'Lǐmiàn yǒu bùshǎo xiànjīn, hái yǒu yì zhāng qù Běijīng de huǒchēpiào.', 'Trong đó có khá nhiều tiền mặt và một tấm vé tàu đi Bắc Kinh.'],
      ['老张看了看时间，离火车开车只剩下四十分钟。', 'Lǎo Zhāng kàn le kàn shíjiān, lí huǒchē kāichē zhǐ shèngxià sìshí fēnzhōng.', 'Lão Trương xem giờ, chỉ còn bốn mươi phút nữa là tàu chạy.'],
      ['他没有再拉客人，直接开到火车站，终于在门口找到了着急的失主。', 'Tā méiyǒu zài lā kèren, zhíjiē kāidào huǒchēzhàn, zhōngyú zài ménkǒu zhǎodàole zháojí de shīzhǔ.', 'Bác không chở khách nữa, lái thẳng đến ga, cuối cùng tìm được người mất ví đang cuống cuồng ở cửa.'],
      ['失主要给他五百块表示感谢，老张却只收了平时的车费。', 'Shīzhǔ yào gěi tā wǔbǎi kuài biǎoshì gǎnxiè, Lǎo Zhāng què zhǐ shōule píngshí de chēfèi.', 'Người mất ví muốn đưa bác năm trăm tệ để cảm ơn, nhưng lão Trương chỉ nhận tiền xe như bình thường.']
    ],
    quiz: [
      ['老张怎么知道应该去火车站？', 'Lǎo Zhāng zěnme zhīdào yīnggāi qù huǒchēzhàn?', 'Sao lão Trương biết nên đến ga tàu?', 1, ['钱包里有火车票', '失主打来电话', '警察告诉他的']],
      ['当时时间怎么样？', 'Dāngshí shíjiān zěnmeyàng?', 'Lúc đó thời gian thế nào?', 2, ['比较紧张', '非常充足', '火车已经开了']],
      ['老张收了多少钱？', 'Lǎo Zhāng shōule duōshao qián?', 'Lão Trương nhận bao nhiêu tiền?', 4, ['平时的车费', '五百块', '一分钱也没收']]
    ]
  },
  {
    key: 'g4-review', emoji: '⭐', hanzi: '客户的评价', pinyin: 'Kèhù de píngjià', meaning: 'Đánh giá của khách', kind: 'chat',
    lines: [
      ['我找房子找了三个月，见过五六个中介，最后选择了小阮。', 'Wǒ zhǎo fángzi zhǎole sān gè yuè, jiànguo wǔ-liù gè zhōngjiè, zuìhòu xuǎnzéle Xiǎo Ruǎn.', 'Tôi tìm nhà ba tháng, gặp năm sáu người môi giới, cuối cùng chọn Tiểu Nguyễn.'],
      ['她不是只说优点，连楼上漏过水也主动告诉了我。', 'Tā bú shì zhǐ shuō yōudiǎn, lián lóushàng lòuguo shuǐ yě zhǔdòng gàosule wǒ.', 'Cô ấy không chỉ nói ưu điểm, đến chuyện tầng trên từng rò nước cũng chủ động cho tôi biết.'],
      ['签合同以前，她陪我一条一条地看，直到我完全明白。', 'Qiān hétong yǐqián, tā péi wǒ yì tiáo yì tiáo de kàn, zhídào wǒ wánquán míngbai.', 'Trước khi ký hợp đồng, cô ấy cùng tôi xem từng điều khoản đến khi tôi hiểu hẳn.'],
      ['虽然中介费不算便宜，但是我觉得很值得。', 'Suīrán zhōngjièfèi bú suàn piányi, dànshì wǒ juéde hěn zhídé.', 'Tuy phí môi giới không rẻ, nhưng tôi thấy rất đáng.'],
      ['我已经把她介绍给两个同事了。', 'Wǒ yǐjīng bǎ tā jièshào gěi liǎng gè tóngshì le.', 'Tôi đã giới thiệu cô ấy cho hai đồng nghiệp rồi.']
    ],
    quiz: [
      ['从哪儿能看出小阮很诚实？', 'Cóng nǎr néng kànchū Xiǎo Ruǎn hěn chéngshí?', 'Từ đâu thấy được Tiểu Nguyễn thật thà?', 1, ['她说了房子的问题', '她只说优点', '她不收中介费']],
      ['签合同以前小阮做了什么？', 'Qiān hétong yǐqián Xiǎo Ruǎn zuòle shénme?', 'Trước khi ký hợp đồng Tiểu Nguyễn đã làm gì?', 2, ['陪客户看合同', '请客户吃饭', '修好了楼上的水管']],
      ['客户觉得中介费怎么样？', 'Kèhù juéde zhōngjièfèi zěnmeyàng?', 'Khách thấy phí môi giới thế nào?', 3, ['不便宜，但是值得', '太贵了，不值得', '特别便宜']]
    ]
  },
  {
    key: 'g4-habit', emoji: '📱', hanzi: '没有手机的一天', pinyin: 'Méiyǒu shǒujī de yì tiān', meaning: 'Một ngày không điện thoại', kind: 'story',
    lines: [
      ['为了休息眼睛，我决定星期天一整天都不看手机。', 'Wèile xiūxi yǎnjing, wǒ juédìng xīngqītiān yì zhěng tiān dōu bú kàn shǒujī.', 'Để mắt được nghỉ, mình quyết định cả ngày chủ nhật không xem điện thoại.'],
      ['刚开始我很不习惯，总觉得好像丢了什么东西。', 'Gāng kāishǐ wǒ hěn bù xíguàn, zǒng juéde hǎoxiàng diūle shénme dōngxi.', 'Lúc đầu mình rất không quen, cứ thấy như bị mất thứ gì đó.'],
      ['后来我去公园散步，跟一位下棋的老人聊了两个小时。', 'Hòulái wǒ qù gōngyuán sànbù, gēn yí wèi xiàqí de lǎorén liáole liǎng gè xiǎoshí.', 'Sau đó mình ra công viên đi dạo, trò chuyện hai tiếng với một cụ già chơi cờ.'],
      ['晚上我把那本买了半年的小说读完了。', 'Wǎnshang wǒ bǎ nà běn mǎile bàn nián de xiǎoshuō dúwán le.', 'Buổi tối mình đọc xong cuốn tiểu thuyết mua từ nửa năm trước.'],
      ['第二天打开手机，除了广告，其实没有什么重要的消息。', 'Dì èr tiān dǎkāi shǒujī, chúle guǎnggào, qíshí méiyǒu shénme zhòngyào de xiāoxi.', 'Hôm sau mở điện thoại lên, ngoài quảng cáo ra thật ra chẳng có tin gì quan trọng.']
    ],
    quiz: [
      ['“我”为什么不看手机？', '“Wǒ” wèishénme bú kàn shǒujī?', 'Vì sao “mình” không xem điện thoại?', 0, ['想让眼睛休息', '手机坏了', '手机丢了']],
      ['在公园里“我”做了什么？', 'Zài gōngyuán li “wǒ” zuòle shénme?', 'Ở công viên “mình” đã làm gì?', 2, ['跟老人聊天儿', '跟老人下棋', '读小说']],
      ['这段话想告诉我们什么？', 'Zhè duàn huà xiǎng gàosu wǒmen shénme?', 'Đoạn này muốn nói với ta điều gì?', 4, ['不看手机也没关系', '手机广告很有用', '每天都应该看手机']]
    ]
  },
  {
    key: 'g4-delivery', emoji: '📦', hanzi: '取快递', pinyin: 'Qǔ kuàidì', meaning: 'Lấy hàng chuyển phát', kind: 'notice',
    lines: [
      ['您的快递已到达小区门口的三号柜，取件码是六二八五。', 'Nín de kuàidì yǐ dàodá xiǎoqū ménkǒu de sān hào guì, qǔjiànmǎ shì liù èr bā wǔ.', 'Bưu kiện của bạn đã đến tủ số ba ở cổng khu nhà, mã lấy hàng là 6285.'],
      ['请在二十四小时以内取走，超过时间每天收费一元。', 'Qǐng zài èrshísì xiǎoshí yǐnèi qǔzǒu, chāoguò shíjiān měi tiān shōufèi yì yuán.', 'Vui lòng lấy trong vòng hai mươi bốn giờ, quá giờ mỗi ngày thu một tệ.'],
      ['如果包装破了，请先拍照，再联系客服。', 'Rúguǒ bāozhuāng pò le, qǐng xiān pāizhào, zài liánxì kèfú.', 'Nếu bao bì bị rách, hãy chụp ảnh trước rồi liên hệ chăm sóc khách hàng.'],
      ['不方便自己取的话，可以把取件码发给家人。', 'Bù fāngbiàn zìjǐ qǔ dehuà, kěyǐ bǎ qǔjiànmǎ fā gěi jiārén.', 'Nếu không tiện tự lấy, có thể gửi mã lấy hàng cho người nhà.'],
      ['请注意：千万不要把取件码告诉陌生人。', 'Qǐng zhùyì: qiānwàn bú yào bǎ qǔjiànmǎ gàosu mòshēngrén.', 'Lưu ý: tuyệt đối đừng nói mã lấy hàng cho người lạ.']
    ],
    quiz: [
      ['超过二十四小时会怎么样？', 'Chāoguò èrshísì xiǎoshí huì zěnmeyàng?', 'Quá hai mươi bốn giờ thì sao?', 1, ['要交钱', '快递会被退回', '换一个密码']],
      ['包装破了应该先做什么？', 'Bāozhuāng pò le yīnggāi xiān zuò shénme?', 'Bao bì rách thì nên làm gì trước?', 2, ['拍照', '联系客服', '取走快递']],
      ['可以让谁帮忙取？', 'Kěyǐ ràng shéi bāngmáng qǔ?', 'Có thể nhờ ai lấy giúp?', 3, ['家人', '陌生人', '谁都可以']]
    ]
  },
  {
    key: 'g4-bamboo', emoji: '🎋', hanzi: '竹子的秘密', pinyin: 'Zhúzi de mìmì', meaning: 'Bí mật của cây trúc', kind: 'story',
    lines: [
      ['有一种竹子，种下以后的前四年几乎看不出变化。', 'Yǒu yì zhǒng zhúzi, zhòngxià yǐhòu de qián sì nián jīhū kàn bu chū biànhuà.', 'Có một loại trúc, bốn năm đầu sau khi trồng gần như không thấy thay đổi gì.'],
      ['很多人没有耐心，以为它已经死了。', 'Hěn duō rén méiyǒu nàixīn, yǐwéi tā yǐjīng sǐ le.', 'Nhiều người không kiên nhẫn, tưởng nó chết rồi.'],
      ['其实这几年里，它一直在土里长根。', 'Qíshí zhè jǐ nián li, tā yìzhí zài tǔ li zhǎng gēn.', 'Thật ra mấy năm đó, nó vẫn luôn mọc rễ trong đất.'],
      ['到了第五年，它只用六个星期就能长到十五米高。', 'Dàole dì wǔ nián, tā zhǐ yòng liù gè xīngqī jiù néng zhǎngdào shíwǔ mǐ gāo.', 'Đến năm thứ năm, chỉ trong sáu tuần nó có thể cao tới mười lăm mét.'],
      ['学习语言也是这样，看不见进步的时候，别放弃。', 'Xuéxí yǔyán yě shì zhèyàng, kàn bu jiàn jìnbù de shíhou, bié fàngqì.', 'Học ngoại ngữ cũng vậy, những lúc chưa thấy tiến bộ thì đừng bỏ cuộc.']
    ],
    quiz: [
      ['前四年竹子在做什么？', 'Qián sì nián zhúzi zài zuò shénme?', 'Bốn năm đầu cây trúc làm gì?', 2, ['在土里长根', '长得很高', '已经死了']],
      ['第五年竹子怎么样？', 'Dì wǔ nián zhúzi zěnmeyàng?', 'Năm thứ năm cây trúc thế nào?', 3, ['长得非常快', '还是没有变化', '开始长根']],
      ['作者想说什么？', 'Zuòzhě xiǎng shuō shénme?', 'Tác giả muốn nói gì?', 4, ['学语言要坚持', '竹子很难种', '学语言只要六个星期']]
    ]
  },
  {
    key: 'g4-tea', emoji: '🍵', hanzi: '倒茶', pinyin: 'Dào chá', meaning: 'Rót trà', kind: 'story',
    lines: [
      ['在中国南方，别人给你倒茶时，你可以用手指轻轻敲两下桌子。', 'Zài Zhōngguó nánfāng, biéren gěi nǐ dào chá shí, nǐ kěyǐ yòng shǒuzhǐ qīngqīng qiāo liǎng xià zhuōzi.', 'Ở miền nam Trung Quốc, khi người khác rót trà cho bạn, bạn có thể dùng ngón tay gõ nhẹ hai cái xuống bàn.'],
      ['这个动作的意思是“谢谢”。', 'Zhège dòngzuò de yìsi shì “xièxie”.', 'Động tác này có nghĩa là “cảm ơn”.'],
      ['倒茶的时候不能倒得太满，七八分满就好。', 'Dào chá de shíhou bù néng dào de tài mǎn, qī-bā fēn mǎn jiù hǎo.', 'Khi rót trà không nên rót đầy quá, bảy tám phần là vừa.'],
      ['因为茶太满容易烫手，会让客人觉得不受欢迎。', 'Yīnwèi chá tài mǎn róngyì tàng shǒu, huì ràng kèren juéde bú shòu huānyíng.', 'Vì trà đầy quá dễ bỏng tay, khiến khách thấy mình không được chào đón.'],
      ['倒酒却正好相反，倒满才表示热情。', 'Dào jiǔ què zhènghǎo xiāngfǎn, dàomǎn cái biǎoshì rèqíng.', 'Rót rượu thì ngược lại, rót đầy mới thể hiện sự nhiệt tình.']
    ],
    quiz: [
      ['敲两下桌子是什么意思？', 'Qiāo liǎng xià zhuōzi shì shénme yìsi?', 'Gõ bàn hai cái nghĩa là gì?', 1, ['谢谢', '不要了', '快一点儿']],
      ['倒茶应该倒多少？', 'Dào chá yīnggāi dào duōshao?', 'Rót trà nên rót bao nhiêu?', 2, ['七八分满', '倒满', '一半']],
      ['什么要倒满？', 'Shénme yào dàomǎn?', 'Thứ gì phải rót đầy?', 4, ['酒', '茶', '水']]
    ]
  }
]

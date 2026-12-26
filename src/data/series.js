// Phim bo nhieu tap: nguoi hoc la nhan vat chinh ("wo"), nhin moi chuyen bang mat minh.
//
// Luat soan:
// - Moi tap mot danh sach canh (beats), mot canh mot cau ngan. Tu theo HSK 3.0 cap `level`, tu vuot cap
//   chi dung khi hinh tren man da noi ho nghia.
// - Trang thai san khau DON TU canh truoc: scene (doi canh thi nguoi va do vat tu mat), on: nguoi dang dung
//   truoc mat (null la di), prop: do vat cam tren tay (null la cat). mood va sfx chi thuoc canh do.
// - who bo trong la loi ke, 'me' la nguoi hoc.
// - choice: moi lua chon deu hop ly, khong co dung sai; chon khac thi chuyen khac (then), set ghi lai de
//   canh sau dung `if`. Phai co 2 lua chon.
// - Cau do: code (ma so), find (cham dung cho trong canh, key o SPOTS), order (xep cau, dap an la thu tu ghi).
//   Loi giai luon nam trong cau tieng Trung vua nghe.
// - Cuoi tap phai dung o cho khien nguoi xem muon mo tap sau. Tap cuoi phan thi go het bi mat cu, chi he mo chuyen moi.
import { LETTER_LATE } from './seriesLetter2'

const say = (who) => (hanzi, pinyin, meaning, more) => ({ who, line: [hanzi, pinyin, meaning], ...more })
const tell = say(null)
const me = say('me')
const granny = say('granny')
const man = say('man')
const yu = say('yu')
const chen = say('chen')

export const SERIES = {
  key: 'thu-cua-ba',
  level: 1,
  title: ['奶奶的信', 'Nǎinai de xìn', 'Lá thư của bà'],
  cast: {
    granny: ['奶奶', 'Bà'],
    man: ['黑衣人', 'Người áo đen'],
    yu: ['小雨', 'Tiểu Vũ'],
    chen: ['老陈', 'Ông Trần'],
    bro: ['大陈', 'Anh trai ông Trần'],
    dad: ['小雨爸爸', 'Bố Tiểu Vũ'],
    aunt: ['阿姨', 'Cô áo đỏ']
  },
  episodes: [
    {
      title: ['半张地图', 'Bàn zhāng dìtú', 'Nửa tấm bản đồ'], cover: 'room',
      beats: [
        tell('晚上十点，外面下雨了。', 'Wǎnshang shí diǎn, wàimiàn xià yǔ le.', 'Mười giờ tối, bên ngoài trời mưa.', { scene: 'room', sfx: 'rain' }),
        tell('我一个人在奶奶的房间里。', 'Wǒ yí gè rén zài nǎinai de fángjiān li.', 'Tôi ở một mình trong phòng của bà.'),
        tell('桌子上有一个小盒子。', 'Zhuōzi shang yǒu yí gè xiǎo hézi.', 'Trên bàn có một chiếc hộp nhỏ.', { prop: 'box' }),
        me('这是什么？我没见过。', 'Zhè shì shénme? Wǒ méi jiànguo.', 'Đây là gì? Mình chưa thấy bao giờ.'),
        tell('盒子上写着：奶奶的生日。', 'Hézi shang xiězhe: nǎinai de shēngrì.', 'Trên hộp viết: sinh nhật của bà.'),
        me('奶奶的生日是八月十五号！', 'Nǎinai de shēngrì shì bā yuè shíwǔ hào!', 'Sinh nhật bà là ngày mười lăm tháng tám!'),
        { code: '0815', prop: 'box', line: ['奶奶的生日是八月十五号。', 'Nǎinai de shēngrì shì bā yuè shíwǔ hào.', 'Sinh nhật bà là ngày mười lăm tháng tám.'], hint: ['月', '日'] },
        me('开了！里面有一封信！', 'Kāi le! Lǐmiàn yǒu yì fēng xìn!', 'Mở rồi! Bên trong có một lá thư!', { prop: 'open', sfx: 'magic' }),
        granny('孩子，你好！我不在家了。', 'Háizi, nǐ hǎo! Wǒ bú zài jiā le.', 'Cháu à, chào cháu! Bà không còn ở nhà nữa.', { prop: 'letter' }),
        granny('请你去水乡，找一个人。他姓陈。', 'Qǐng nǐ qù Shuǐxiāng, zhǎo yí gè rén. Tā xìng Chén.', 'Cháu hãy đến Thủy Hương tìm một người. Ông ấy họ Trần.'),
        granny('这是半张地图，还有半张在他那儿。', 'Zhè shì bàn zhāng dìtú, hái yǒu bàn zhāng zài tā nàr.', 'Đây là nửa tấm bản đồ, còn nửa kia ở chỗ ông ấy.', { prop: 'half' }),
        me('地图？奶奶在找什么？', 'Dìtú? Nǎinai zài zhǎo shénme?', 'Bản đồ? Bà đang tìm thứ gì?'),
        tell('这时候，外面有人！', 'Zhè shíhou, wàimiàn yǒu rén!', 'Đúng lúc đó, bên ngoài có người!', { scene: 'door', sfx: 'knock' }),
        {
          choice: [
            { line: ['请问，你是谁？', 'Qǐngwèn, nǐ shì shéi?', 'Cho hỏi, ông là ai?'], set: 'asked', then: [
              man('我是你奶奶的朋友。请开门。', 'Wǒ shì nǐ nǎinai de péngyou. Qǐng kāi mén.', 'Tôi là bạn của bà cậu. Mở cửa đi.'),
              me('奶奶的朋友？你叫什么名字？', 'Nǎinai de péngyou? Nǐ jiào shénme míngzi?', 'Bạn của bà? Ông tên gì?'),
              man('我的名字不重要。地图在哪儿？', 'Wǒ de míngzi bú zhòngyào. Dìtú zài nǎr?', 'Tên tôi không quan trọng. Bản đồ ở đâu?')
            ] },
            { line: ['我不说话，关了灯。', 'Wǒ bù shuōhuà, guānle dēng.', 'Tôi im lặng, tắt đèn.'], set: 'quiet', then: [
              tell('外面的人也不说话。', 'Wàimiàn de rén yě bù shuōhuà.', 'Người bên ngoài cũng im lặng.'),
              tell('一分钟，两分钟……', 'Yì fēnzhōng, liǎng fēnzhōng…', 'Một phút, hai phút…', { sfx: 'heart' }),
              man('我知道你在里面。地图在哪儿？', 'Wǒ zhīdào nǐ zài lǐmiàn. Dìtú zài nǎr?', 'Tôi biết cậu ở bên trong. Bản đồ ở đâu?', { sfx: 'knock' })
            ] }
          ]
        },
        me('他怎么知道地图？', 'Tā zěnme zhīdào dìtú?', 'Sao hắn biết tấm bản đồ?', { sfx: 'thunder' }),
        me('快！地图要放在椅子下面！', 'Kuài! Dìtú yào fàng zài yǐzi xiàmiàn!', 'Nhanh! Phải giấu bản đồ dưới ghế!', { scene: 'room' }),
        { find: 'chair', line: ['地图要放在椅子下面。', 'Dìtú yào fàng zài yǐzi xiàmiàn.', 'Phải giấu bản đồ dưới ghế.'] },
        tell('我开了门。外面没有人。', 'Wǒ kāile mén. Wàimiàn méiyǒu rén.', 'Tôi mở cửa. Bên ngoài không có ai.', { scene: 'empty', sfx: 'door' }),
        tell('地上有一张老照片。', 'Dì shang yǒu yì zhāng lǎo zhàopiàn.', 'Dưới đất có một tấm ảnh cũ.', { prop: 'photo' }),
        me('这是奶奶！她旁边的人是谁？', 'Zhè shì nǎinai! Tā pángbiān de rén shì shéi?', 'Đây là bà! Người bên cạnh bà là ai?'),
        tell('照片后面写着：他姓陈。', 'Zhàopiàn hòumiàn xiězhe: tā xìng Chén.', 'Mặt sau tấm ảnh viết: ông ta họ Trần.', { prop: 'back1' }),
        tell('“他不是好人！”', '“Tā bú shì hǎorén!”', '“Ông ta không phải người tốt!”', { prop: 'back2', sfx: 'thunder' })
      ],
      words: [['地图', 'dìtú', 'bản đồ'], ['生日', 'shēngrì', 'sinh nhật'], ['外面', 'wàimiàn', 'bên ngoài'], ['下面', 'xiàmiàn', 'bên dưới'], ['旁边', 'pángbiān', 'bên cạnh'], ['姓', 'xìng', 'họ']]
    },
    {
      title: ['水乡的茶馆', 'Shuǐxiāng de cháguǎn', 'Quán trà ở Thủy Hương'], cover: 'town',
      beats: [
        tell('第二天早上，我坐上了火车。', 'Dì-èr tiān zǎoshang, wǒ zuòshàngle huǒchē.', 'Sáng hôm sau, tôi lên tàu hỏa.', { scene: 'train' }),
        yu('你好！请问，这儿有人吗？', 'Nǐ hǎo! Qǐngwèn, zhèr yǒu rén ma?', 'Chào bạn! Cho hỏi, chỗ này có ai ngồi chưa?', { on: 'yu' }),
        me('没有人，请坐。', 'Méiyǒu rén, qǐng zuò.', 'Chưa có ai, mời ngồi.'),
        yu('谢谢！我叫小雨，我家在水乡。', 'Xièxie! Wǒ jiào Xiǎoyǔ, wǒ jiā zài Shuǐxiāng.', 'Cảm ơn! Mình tên Tiểu Vũ, nhà mình ở Thủy Hương.', { mood: 'happy' }),
        yu('你去水乡做什么？', 'Nǐ qù Shuǐxiāng zuò shénme?', 'Bạn đến Thủy Hương làm gì?'),
        {
          choice: [
            { line: ['我去找一个姓陈的人。', 'Wǒ qù zhǎo yí gè xìng Chén de rén.', 'Mình đi tìm một người họ Trần.'], set: 'told', then: [
              yu('姓陈？……你找他做什么？', 'Xìng Chén? … Nǐ zhǎo tā zuò shénme?', 'Họ Trần?… Bạn tìm ông ấy làm gì?', { mood: 'shock' }),
              me('他认识我奶奶。', 'Tā rènshi wǒ nǎinai.', 'Ông ấy quen bà mình.'),
              yu('我知道他在哪儿。我和你一起去！', 'Wǒ zhīdào tā zài nǎr. Wǒ hé nǐ yìqǐ qù!', 'Mình biết ông ấy ở đâu. Mình đi cùng bạn!')
            ] },
            { line: ['我去玩儿。', 'Wǒ qù wánr.', 'Mình đi chơi.'], set: 'hid', then: [
              yu('去玩儿？下雨天去玩儿？', 'Qù wánr? Xià yǔ tiān qù wánr?', 'Đi chơi? Trời mưa mà đi chơi?', { mood: 'think' }),
              me('我……我喜欢下雨。', 'Wǒ… wǒ xǐhuan xià yǔ.', 'Mình… mình thích mưa.'),
              yu('哈哈！那我们去喝茶吧。', 'Hāhā! Nà wǒmen qù hē chá ba.', 'Ha ha! Vậy tụi mình đi uống trà nhé.', { mood: 'happy' })
            ] }
          ]
        },
        tell('小雨看了看手机，不笑了。', 'Xiǎoyǔ kànle kàn shǒujī, bú xiào le.', 'Tiểu Vũ nhìn điện thoại, nụ cười biến mất.', { mood: 'shock', sfx: 'heart' }),
        me('怎么了？', 'Zěnme le?', 'Sao vậy?', { mood: 'think' }),
        yu('没事，没事。我们到了！', 'Méi shì, méi shì. Wǒmen dào le!', 'Không sao, không sao. Tụi mình đến rồi!', { mood: 'happy' }),
        tell('晚上的水乡真好看！', 'Wǎnshang de Shuǐxiāng zhēn hǎokàn!', 'Thủy Hương về đêm đẹp thật!', { scene: 'town', sfx: 'magic' }),
        yu('茶馆在桥的右边，门口有三个灯。', 'Cháguǎn zài qiáo de yòubian, ménkǒu yǒu sān gè dēng.', 'Quán trà ở bên phải cây cầu, trước cửa có ba chiếc đèn.', { on: 'yu' }),
        { find: 'right3', on: null, line: ['茶馆在桥的右边，门口有三个灯。', 'Cháguǎn zài qiáo de yòubian, ménkǒu yǒu sān gè dēng.', 'Quán trà ở bên phải cây cầu, trước cửa có ba chiếc đèn.'] },
        chen('你来了。我等了你很多年。', 'Nǐ lái le. Wǒ děngle nǐ hěn duō nián.', 'Cháu đến rồi. Ông đợi cháu nhiều năm rồi.', { scene: 'tea', on: 'chen', sfx: 'door' }),
        me('您认识我？', 'Nín rènshi wǒ?', 'Ông biết cháu ạ?'),
        chen('我认识你奶奶。我就是老陈。', 'Wǒ rènshi nǐ nǎinai. Wǒ jiù shì Lǎo Chén.', 'Ông quen bà cháu. Ông chính là lão Trần.'),
        {
          choice: [
            { line: ['奶奶说，您不是好人！', 'Nǎinai shuō, nín bú shì hǎorén!', 'Bà nói ông không phải người tốt!'], set: 'brave', then: [
              chen('哈哈哈！她还在生气！', 'Hāhāhā! Tā hái zài shēngqì!', 'Ha ha ha! Bà ấy vẫn còn giận!', { mood: 'happy' }),
              chen('那年，我吃了她的包子。', 'Nà nián, wǒ chīle tā de bāozi.', 'Năm đó, ông ăn mất cái bánh bao của bà ấy.', { prop: 'bun' }),
              me('包子？！', 'Bāozi?!', 'Bánh bao?!')
            ] },
            { line: ['我想先喝一杯茶。', 'Wǒ xiǎng xiān hē yì bēi chá.', 'Cháu muốn uống một chén trà trước.'], set: 'calm', then: [
              chen('好！这是你奶奶最爱喝的茶。', 'Hǎo! Zhè shì nǐ nǎinai zuì ài hē de chá.', 'Được! Đây là loại trà bà cháu thích nhất.', { prop: 'tea', mood: 'happy' }),
              me('她的照片上，也有这个杯子！', 'Tā de zhàopiàn shang, yě yǒu zhège bēizi!', 'Trong ảnh của bà cũng có cái chén này!'),
              chen('你很会看。你奶奶也是。', 'Nǐ hěn huì kàn. Nǐ nǎinai yě shì.', 'Cháu tinh mắt lắm. Bà cháu cũng vậy.')
            ] }
          ]
        },
        chen('这是地图的那一半。你看！', 'Zhè shì dìtú de nà yíbàn. Nǐ kàn!', 'Đây là nửa kia của bản đồ. Cháu xem!', { prop: 'map', sfx: 'magic' }),
        me('地图上有字！', 'Dìtú shang yǒu zì!', 'Trên bản đồ có chữ!'),
        { order: ['东西', '在', '山上的', '老房子里'], prop: 'map', line: ['东西在山上的老房子里。', 'Dōngxi zài shān shang de lǎo fángzi li.', 'Món đồ ở trong ngôi nhà cũ trên núi.'] },
        chen('对。我们明天去……', 'Duì. Wǒmen míngtiān qù…', 'Đúng rồi. Ngày mai chúng ta đi…', { prop: null }),
        tell('灯关了！', 'Dēng guān le!', 'Đèn tắt phụt!', { on: null, dark: true, sfx: 'thunder' }),
        chen('谁？谁在那儿？', 'Shéi? Shéi zài nàr?', 'Ai? Ai ở đó?', { sfx: 'heart' }),
        tell('灯开了。地图不见了。', 'Dēng kāi le. Dìtú bú jiàn le.', 'Đèn sáng lại. Bản đồ biến mất.', { dark: false, on: 'chen', mood: 'shock' }),
        { if: 'told', ...me('小雨呢？我什么都告诉她了！', 'Xiǎoyǔ ne? Wǒ shénme dōu gàosu tā le!', 'Tiểu Vũ đâu? Mình đã kể hết cho cô ấy rồi!') },
        { if: 'hid', ...me('小雨呢？她怎么带我来这儿？', 'Xiǎoyǔ ne? Tā zěnme dài wǒ lái zhèr?', 'Tiểu Vũ đâu? Sao cô ấy lại dẫn mình tới đây?') },
        tell('小雨也不见了。', 'Xiǎoyǔ yě bú jiàn le.', 'Tiểu Vũ cũng biến mất.', { scene: 'town', sfx: 'thunder' })
      ],
      words: [['火车', 'huǒchē', 'tàu hỏa'], ['认识', 'rènshi', 'quen, biết'], ['茶', 'chá', 'trà'], ['右边', 'yòubian', 'bên phải'], ['生气', 'shēngqì', 'tức giận'], ['一半', 'yíbàn', 'một nửa']]
    },
    {
      title: ['山上的老房子', 'Shān shang de lǎo fángzi', 'Ngôi nhà cũ trên núi'], cover: 'hill',
      beats: [
        tell('早上五点，我和老陈上山。', 'Zǎoshang wǔ diǎn, wǒ hé Lǎo Chén shàng shān.', 'Năm giờ sáng, tôi và ông Trần lên núi.', { scene: 'hill' }),
        chen('地图没有了，可是我记得路。', 'Dìtú méiyǒu le, kěshì wǒ jìde lù.', 'Bản đồ mất rồi, nhưng ông nhớ đường.', { on: 'chen' }),
        tell('我的手机响了。是小雨！', 'Wǒ de shǒujī xiǎng le. Shì Xiǎoyǔ!', 'Điện thoại tôi reo. Là Tiểu Vũ!', { on: null, prop: 'phone', sfx: 'ring' }),
        {
          choice: [
            { line: ['喂？你在哪儿？', 'Wéi? Nǐ zài nǎr?', 'Alô? Bạn ở đâu?'], set: 'answered', then: [
              yu('对不起！地图不是我拿的！', 'Duìbuqǐ! Dìtú bú shì wǒ ná de!', 'Xin lỗi! Bản đồ không phải mình lấy!'),
              yu('我在老房子。你快来！', 'Wǒ zài lǎo fángzi. Nǐ kuài lái!', 'Mình đang ở ngôi nhà cũ. Bạn mau đến đi!')
            ] },
            { line: ['我不想接她的电话。', 'Wǒ bù xiǎng jiē tā de diànhuà.', 'Mình không muốn nghe điện thoại của cô ấy.'], set: 'ignored', then: [
              tell('她写了三个字：对不起。', 'Tā xiěle sān gè zì: duìbuqǐ.', 'Cô ấy viết ba chữ: xin lỗi.', { prop: 'sorry' }),
              me('对不起？地图是她拿的吗？', 'Duìbuqǐ? Dìtú shì tā ná de ma?', 'Xin lỗi? Bản đồ là cô ấy lấy sao?')
            ] }
          ]
        },
        tell('我们到了。老房子有四个门。', 'Wǒmen dào le. Lǎo fángzi yǒu sì gè mén.', 'Chúng tôi đến nơi. Ngôi nhà cũ có bốn cánh cửa.', { scene: 'house' }),
        yu('你们来了！我在找那个黑衣人。', 'Nǐmen lái le! Wǒ zài zhǎo nàge hēiyīrén.', 'Mọi người đến rồi! Mình đang tìm người áo đen kia.', { on: 'yu', mood: 'shock' }),
        { if: 'ignored', ...yu('你怎么不接我的电话？', 'Nǐ zěnme bù jiē wǒ de diànhuà?', 'Sao bạn không nghe điện thoại của mình?', { mood: 'think' }) },
        me('你认识他吗？', 'Nǐ rènshi tā ma?', 'Bạn quen ông ta à?'),
        yu('他……他是我爸爸。', 'Tā… tā shì wǒ bàba.', 'Ông ấy… ông ấy là bố mình.', { mood: 'sad', sfx: 'heart' }),
        chen('他也是我的儿子！', 'Tā yě shì wǒ de érzi!', 'Nó cũng là con trai ông!', { on: 'chen', mood: 'shock', sfx: 'thunder' }),
        yu('爷爷，他在左边第二个门里。', 'Yéye, tā zài zuǒbian dì-èr gè mén li.', 'Ông ơi, bố ở trong cánh cửa thứ hai từ bên trái.', { on: 'yu', mood: 'sad' }),
        { find: 'door2', on: null, line: ['他在左边第二个门里。', 'Tā zài zuǒbian dì-èr gè mén li.', 'Ông ấy ở trong cánh cửa thứ hai từ bên trái.'] },
        man('这个盒子打不开！里面是钱吗？', 'Zhège hézi dǎ bu kāi! Lǐmiàn shì qián ma?', 'Cái hộp này không mở được! Bên trong là tiền phải không?', { scene: 'attic', on: 'man', sfx: 'door' }),
        chen('你想知道，就听我说。', 'Nǐ xiǎng zhīdào, jiù tīng wǒ shuō.', 'Con muốn biết thì nghe cha nói.', { on: 'chen' }),
        chen('那年，我二十三岁，她十九岁。', 'Nà nián, wǒ èrshísān suì, tā shíjiǔ suì.', 'Năm đó, cha hai mươi ba tuổi, bà ấy mười chín tuổi.', { prop: 'photo' }),
        { code: '2319', prop: 'chest', line: ['那年，我二十三岁，她十九岁。', 'Nà nián, wǒ èrshísān suì, tā shíjiǔ suì.', 'Năm đó, cha hai mươi ba tuổi, bà ấy mười chín tuổi.'], hint: ['我', '她'] },
        man('没有钱？只有照片！', 'Méiyǒu qián? Zhǐyǒu zhàopiàn!', 'Không có tiền? Chỉ có ảnh!', { prop: 'chestOpen', on: 'man', sfx: 'magic' }),
        me('你们看！这张照片是昨天的！', 'Nǐmen kàn! Zhè zhāng zhàopiàn shì zuótiān de!', 'Mọi người nhìn này! Tấm ảnh này chụp hôm qua!', { prop: 'today', on: null, sfx: 'heart' }),
        tell('我的手机又响了。', 'Wǒ de shǒujī yòu xiǎng le.', 'Điện thoại tôi lại reo.', { prop: 'call', sfx: 'ring' }),
        granny('喂？孩子，东西找到了吗？', 'Wéi? Háizi, dōngxi zhǎodào le ma?', 'Alô? Cháu à, tìm thấy đồ chưa?'),
        me('奶奶？！您在哪儿？', 'Nǎinai?! Nín zài nǎr?', 'Bà?! Bà đang ở đâu?', { sfx: 'heart' }),
        granny('我说了，我不在家。我在北京！', 'Wǒ shuō le, wǒ bú zài jiā. Wǒ zài Běijīng!', 'Bà nói rồi mà, bà không ở nhà. Bà đang ở Bắc Kinh!'),
        granny('快来！别告诉老陈！', 'Kuài lái! Bié gàosu Lǎo Chén!', 'Đến mau! Đừng nói cho lão Trần biết!', { sfx: 'thunder' })
      ],
      words: [['记得', 'jìde', 'nhớ'], ['电话', 'diànhuà', 'điện thoại, cuộc gọi'], ['左边', 'zuǒbian', 'bên trái'], ['岁', 'suì', 'tuổi'], ['照片', 'zhàopiàn', 'tấm ảnh'], ['告诉', 'gàosu', 'nói cho biết']]
    },
    ...LETTER_LATE
  ]
}

// Phim Hoa Moc Lan: ke lai 木兰诗 (Nhac phu, khuyet danh, het ban quyen) bang tieng Trung de, 3 tap.
// Tho (poem) theo van ban sach giao khoa hien nay: 旦辞, 双兔 (Nhac phu thi tap co ban ghi 朝辞, 两兔).
// Moc Lan co hai khoa hinh (con gai ml-lan, mac giap ml-giap) chung mot giong; em trai co ban nho ml-em va ban lon ml-em2 sau 12 nam.
// Cung nguoi khac khoa: ml-lan0 da mat bong hoa cai toc, ml-kiem cam kiem. ml-ngua:play la dang ngam bong hoa do.
import { poem, say } from './kit'

const n = say(undefined)
const [lan, giap, kiem, cha, me, chi, em, em2, vua, tuong, trau, thach] =
  ['ml-lan', 'ml-giap', 'ml-kiem', 'ml-cha', 'ml-me', 'ml-chi', 'ml-em', 'ml-em2', 'ml-vua', 'ml-tuong', 'ml-trau', 'ml-thach'].map(say)

export const MOC_LAN = {
  key: 'moc-lan',
  title: ['花木兰', 'Huā Mùlán', 'Hoa Mộc Lan'],
  hero: 'ml-giap',
  poster: 'ml-tuyet',
  voices: {
    'ml-lan': 'woman', 'ml-giap': 'woman', 'ml-kiem': 'woman', 'ml-cha': 'grandpa', 'ml-me': 'aunt', 'ml-chi': 'girl', 'ml-em': 'kidboy', 'ml-em2': 'boy',
    'ml-vua': 'uncle', 'ml-tuong': 'hero', 'ml-trau': 'youngman', 'ml-thach': 'boy'
  },
  cast: {
    'ml-lan': ['木兰', 'Mộc Lan'], 'ml-giap': ['木兰', 'Mộc Lan'], 'ml-kiem': ['木兰', 'Mộc Lan'], 'ml-cha': ['爸爸', 'Cha'], 'ml-me': ['妈妈', 'Mẹ'], 'ml-chi': ['姐姐', 'Chị gái'],
    'ml-em': ['弟弟', 'Em trai'], 'ml-em2': ['弟弟', 'Em trai'], 'ml-vua': ['皇帝', 'Nhà vua'], 'ml-tuong': ['将军', 'Tướng quân'],
    'ml-trau': ['大牛', 'Đại Ngưu'], 'ml-thach': ['小石', 'Tiểu Thạch'], 'ml-ngua': ['小马', 'Ngựa con']
  },
  episodes: [
    {
      title: ['我替爸爸去', 'Wǒ tì bàba qù', 'Con đi thay cha'], cover: 'ml-nha',
      shots: [
        n('很多年以前，有个女孩儿叫花木兰。', 'Hěn duō nián yǐqián, yǒu gè nǚháir jiào Huā Mùlán.', 'Rất nhiều năm về trước, có cô gái tên là Hoa Mộc Lan.', { scene: 'ml-nha', on: 'ml-lan:c:happy', music: 'warm' }),
        poem(['唧唧复唧唧，', '木兰当户织。'], ['Jī jī fù jī jī,', 'Mùlán dāng hù zhī.'], 'Lách cách rồi lách cách, Mộc Lan ngồi dệt bên cửa.', { on: 'ml-lan:c:sad' }),
        me('木兰，你怎么不高兴？', 'Mùlán, nǐ zěnme bù gāoxìng?', 'Mộc Lan, sao con không vui?', { on: 'ml-lan:l:sad ml-me:r:think' }),
        lan('要打仗了，名单上有爸爸的名字！', 'Yào dǎzhàng le, míngdān shang yǒu bàba de míngzi!', 'Sắp đánh trận rồi, trong danh sách có tên cha!', { on: 'ml-lan:l:sad ml-me:r:shock', music: 'sad' }),
        cha('没关系，我去。我以前也是军人。', 'Méi guānxi, wǒ qù. Wǒ yǐqián yě shì jūnrén.', 'Không sao, để cha đi. Ngày trước cha cũng là lính mà.', { on: 'ml-lan:l:shock ml-cha:r:calm' }),
        lan('爸爸，您老了，身体也不好！', 'Bàba, nín lǎo le, shēntǐ yě bù hǎo!', 'Cha ơi, cha già rồi, lại không được khỏe!', { on: 'ml-lan:l:sad ml-cha:r:sad' }),
        em('我去！我八岁了，我不怕！', 'Wǒ qù! Wǒ bā suì le, wǒ bú pà!', 'Để em đi! Em tám tuổi rồi, em không sợ!', { on: 'ml-lan:l:shock ml-em:r:happy' }),
        lan('不行，你还没有刀高呢！', 'Bù xíng, nǐ hái méiyǒu dāo gāo ne!', 'Không được, em còn chưa cao bằng thanh đao nữa kìa!', { on: 'ml-lan:l:happy ml-em:r:sad' }),
        lan('有了！我穿男人的衣服，我去！', 'Yǒu le! Wǒ chuān nánrén de yīfu, wǒ qù!', 'Nghĩ ra rồi! Con mặc đồ con trai, con đi!', { on: 'ml-lan:c:happy', sfx: 'magic' }),
        chi('妹妹，你是女孩子啊！', 'Mèimei, nǐ shì nǚháizi a!', 'Em ơi, em là con gái mà!', { on: 'ml-lan:l:calm ml-chi:r:shock' }),
        n('第二天，木兰去买了一匹马。', 'Dì èr tiān, Mùlán qù mǎi le yì pǐ mǎ.', 'Hôm sau, Mộc Lan đi mua một con ngựa.', { scene: 'ml-cho', on: 'ml-lan:l:happy ml-ngua:r:calm', music: 'warm' }),
        n('小马很喜欢她，吃了她头上的花。', 'Xiǎo mǎ hěn xǐhuan tā, chī le tā tóu shang de huā.', 'Chú ngựa quý nàng lắm, ăn luôn bông hoa trên tóc nàng.', { on: 'ml-lan0:l:shock ml-ngua:r:happy:play' }),
        em('姐姐，你走路要像男人一样！', 'Jiějie, nǐ zǒulù yào xiàng nánrén yíyàng!', 'Chị ơi, chị phải đi đứng cho giống con trai chứ!', { scene: 'ml-nha', night: true, on: 'ml-giap:l:think ml-em:r:happy' }),
        cha('木兰，你一定要回来啊。', 'Mùlán, nǐ yídìng yào huílái a.', 'Mộc Lan, con nhất định phải trở về nhé.', { on: 'ml-giap:l:sad ml-cha:r:sad', music: 'sad' }),
        poem(['旦辞爷娘去，', '暮宿黄河边。'], ['Dàn cí yé niáng qù,', 'mù sù Huánghé biān.'], 'Sớm từ biệt mẹ cha, tối ngủ bên bờ Hoàng Hà.', { scene: 'ml-song', night: true, on: 'ml-giap:c:sad' }),
        giap('水的声音真大，我听不见妈妈叫我了。', 'Shuǐ de shēngyīn zhēn dà, wǒ tīngbujiàn māma jiào wǒ le.', 'Tiếng nước lớn quá, con không nghe thấy mẹ gọi nữa rồi.', { on: 'ml-giap:l:sad ml-ngua:r:sad' }),
        tuong('谁在那儿？你是男的还是女的？', 'Shéi zài nàr? Nǐ shì nán de háishi nǚ de?', 'Ai ở đó? Ngươi là nam hay là nữ?', { on: 'ml-giap:l:shock ml-tuong:r:think', sfx: 'heart' })
      ],
      quiz: [
        { q: ['木兰为什么不高兴？', 'Mùlán wèi shénme bù gāoxìng?', 'Vì sao Mộc Lan không vui?'], options: [['爸爸要去打仗', 'bàba yào qù dǎzhàng', 'cha phải đi đánh trận'], ['她没有衣服', 'tā méiyǒu yīfu', 'nàng không có quần áo'], ['她想买马', 'tā xiǎng mǎi mǎ', 'nàng muốn mua ngựa']] },
        { q: ['弟弟几岁了？', 'Dìdi jǐ suì le?', 'Em trai mấy tuổi?'], options: [['八岁', 'bā suì', 'tám tuổi'], ['十岁', 'shí suì', 'mười tuổi'], ['六岁', 'liù suì', 'sáu tuổi']] },
        { q: ['小马吃了什么？', 'Xiǎo mǎ chī le shénme?', 'Chú ngựa ăn mất cái gì?'], options: [['木兰的花', 'Mùlán de huā', 'bông hoa của Mộc Lan'], ['木兰的饭', 'Mùlán de fàn', 'cơm của Mộc Lan'], ['弟弟的书', 'dìdi de shū', 'sách của em trai']] }
      ]
    },
    {
      title: ['十二年', "Shí'èr nián", 'Mười hai năm'], cover: 'ml-tran',
      shots: [
        giap('我……我是男的！我叫木兰！', 'Wǒ... Wǒ shì nán de! Wǒ jiào Mùlán!', 'Tôi... tôi là nam! Tôi tên Mộc Lan!', { scene: 'ml-song', night: true, on: 'ml-giap:l:shock ml-tuong:r:think', music: 'sad' }),
        trau('木兰？这是女孩子的名字吧！', 'Mùlán? Zhè shì nǚháizi de míngzi ba!', 'Mộc Lan? Tên con gái mà!', { night: false, on: 'ml-giap:l:shock ml-trau:r:happy', music: 'warm' }),
        giap('你叫大牛，那你是牛吗？', 'Nǐ jiào Dàniú, nà nǐ shì niú ma?', 'Cậu tên Đại Ngưu, vậy cậu là trâu à?', { on: 'ml-giap:l:happy ml-trau:r:shock' }),
        trau('哈哈！天真热，我们去洗澡吧！', 'Hāha! Tiān zhēn rè, wǒmen qù xǐzǎo ba!', 'Ha ha! Trời nóng quá, tụi mình đi tắm đi!', { on: 'ml-giap:l:shock ml-trau:r:happy', sfx: 'heart' }),
        giap('我……我不洗！我有点儿冷！', 'Wǒ... Wǒ bù xǐ! Wǒ yǒudiǎnr lěng!', 'Tớ... tớ không tắm! Tớ hơi lạnh!', { on: 'ml-giap:l:shock ml-trau:r:think' }),
        thach('你的耳朵上怎么有个小洞？', 'Nǐ de ěrduo shang zěnme yǒu gè xiǎo dòng?', 'Sao tai cậu lại có cái lỗ nhỏ thế?', { on: 'ml-giap:l:shock ml-thach:r:think' }),
        giap('啊……是小虫子咬的！', 'A... Shì xiǎo chóngzi yǎo de!', 'À... bị con bọ cắn đấy!', { on: 'ml-giap:l:think ml-thach:r:shock' }),
        poem(['万里赴戎机，', '关山度若飞。'], ['Wàn lǐ fù róngjī,', 'guān shān dù ruò fēi.'], 'Vạn dặm ra chiến trường, vượt ải vượt núi như bay.', { scene: 'ml-tuyet', on: 'ml-giap:c:calm' }),
        thach('雪太大了，我走不动了……', 'Xuě tài dà le, wǒ zǒubudòng le...', 'Tuyết lớn quá, tớ đi hết nổi rồi...', { on: 'ml-giap:l:shock ml-thach:r:sad', music: 'sad' }),
        giap('我们是朋友！来，上我的马！', 'Wǒmen shì péngyou! Lái, shàng wǒ de mǎ!', 'Mình là bạn mà! Nào, lên ngựa của tớ!', { on: 'ml-giap:l:happy ml-thach:r:happy' }),
        tuong('敌人来了！大家跟我来！', 'Dírén lái le! Dàjiā gēn wǒ lái!', 'Quân địch đến rồi! Mọi người theo ta!', { scene: 'ml-tran', on: 'ml-tuong:c:shock', sfx: 'thunder' }),
        kiem('别怕！我们一起去，一起回家！', 'Bié pà! Wǒmen yìqǐ qù, yìqǐ huí jiā!', 'Đừng sợ! Mình cùng đi, rồi cùng về nhà!', { on: 'ml-kiem:l:calm ml-trau:r:shock' }),
        poem(['将军百战死，', '壮士十年归。'], ['Jiāngjūn bǎi zhàn sǐ,', 'zhuàngshì shí nián guī.'], 'Trăm trận, có người nằm lại; mười năm, tráng sĩ mới về.', { on: 'ml-kiem:c:calm' }),
        n('木兰又聪明又勇敢，他们赢了！', 'Mùlán yòu cōngming yòu yǒnggǎn, tāmen yíng le!', 'Mộc Lan vừa thông minh vừa dũng cảm, họ thắng rồi!', { on: 'ml-kiem:l:happy ml-trau:r:happy', music: 'warm' }),
        n('一年又一年，十二年过去了。', "Yì nián yòu yì nián, shí'èr nián guòqù le.", 'Hết năm này sang năm khác, mười hai năm trôi qua.', { scene: 'ml-tuyet', night: true, on: 'ml-giap:c:sad' }),
        tuong('木兰，皇帝要见你，现在就去！', 'Mùlán, huángdì yào jiàn nǐ, xiànzài jiù qù!', 'Mộc Lan, nhà vua muốn gặp ngươi, đi ngay bây giờ!', { on: 'ml-giap:l:shock ml-tuong:r:calm' }),
        giap('他知道我是女的了吗？', 'Tā zhīdào wǒ shì nǚ de le ma?', 'Chẳng lẽ vua biết mình là con gái rồi?', { on: 'ml-giap:c:shock', sfx: 'heart', music: 'sad' })
      ],
      quiz: [
        { q: ['大牛想去做什么？', 'Dàniú xiǎng qù zuò shénme?', 'Đại Ngưu rủ đi làm gì?'], options: [['洗澡', 'xǐzǎo', 'đi tắm'], ['吃饭', 'chī fàn', 'ăn cơm'], ['睡觉', 'shuìjiào', 'đi ngủ']] },
        { q: ['小石走不动了，木兰怎么帮他？', 'Xiǎoshí zǒubudòng le, Mùlán zěnme bāng tā?', 'Tiểu Thạch đi hết nổi, Mộc Lan giúp thế nào?'], options: [['让他上马', 'ràng tā shàng mǎ', 'cho cậu lên ngựa'], ['给他买鞋', 'gěi tā mǎi xié', 'mua giày cho cậu'], ['让他回家', 'ràng tā huí jiā', 'cho cậu về nhà']] },
        { q: ['木兰打仗打了多少年？', 'Mùlán dǎzhàng dǎ le duōshao nián?', 'Mộc Lan đi đánh trận bao nhiêu năm?'], options: [['十二年', "shí'èr nián", 'mười hai năm'], ['两年', 'liǎng nián', 'hai năm'], ['二十年', 'èrshí nián', 'hai mươi năm']] }
      ]
    },
    {
      title: ['我是木兰', 'Wǒ shì Mùlán', 'Tôi là Mộc Lan'], cover: 'ml-san',
      shots: [
        n('木兰去见皇帝。她的心跳得很快。', 'Mùlán qù jiàn huángdì. Tā de xīn tiào de hěn kuài.', 'Mộc Lan vào gặp vua. Tim nàng đập thình thịch.', { scene: 'ml-cung', on: 'ml-giap:c:shock', music: 'sad', sfx: 'heart' }),
        vua('你真了不起！你要什么，我都给你！', 'Nǐ zhēn liǎobuqǐ! Nǐ yào shénme, wǒ dōu gěi nǐ!', 'Ngươi giỏi lắm! Muốn gì trẫm cũng ban cho!', { on: 'ml-giap:l:shock ml-vua:r:happy', music: 'warm' }),
        giap('我不做官，也不要钱，只要一匹好马。', 'Wǒ bú zuò guān, yě bú yào qián, zhǐ yào yì pǐ hǎo mǎ.', 'Thần không làm quan, cũng không cần tiền, chỉ xin một con ngựa tốt.', { on: 'ml-giap:l:calm ml-vua:r:shock' }),
        giap('我想回家看爸爸妈妈！', 'Wǒ xiǎng huí jiā kàn bàba māma!', 'Thần muốn về nhà thăm cha mẹ!', { on: 'ml-giap:l:happy ml-vua:r:happy' }),
        em2('姐姐回来了！我去杀猪！猪呢？', 'Jiějie huílái le! Wǒ qù shā zhū! Zhū ne?', 'Chị về rồi! Em đi mổ heo đây! Ủa, heo đâu?', { scene: 'ml-san', on: 'ml-em2:c:happy' }),
        chi('猪听见你的话，跑了！', 'Zhū tīngjiàn nǐ de huà, pǎo le!', 'Heo nghe em nói thế, chạy mất rồi!', { on: 'ml-em2:l:shock ml-chi:r:happy' }),
        me('木兰！你瘦了！快让妈妈看看！', 'Mùlán! Nǐ shòu le! Kuài ràng māma kànkan!', 'Mộc Lan! Con gầy đi rồi! Mau cho mẹ ngắm con nào!', { on: 'ml-giap:l:happy ml-me:r:sad' }),
        cha('好孩子，回家就好，回家就好！', 'Hǎo háizi, huí jiā jiù hǎo, huí jiā jiù hǎo!', 'Con ngoan, về nhà là tốt rồi, về là tốt rồi!', { on: 'ml-giap:l:happy ml-cha:r:happy' }),
        poem(['当窗理云鬓，', '对镜帖花黄。'], ['Dāng chuāng lǐ yúnbìn,', 'duì jìng tiē huāhuáng.'], 'Bên cửa sổ chải mái tóc mây, soi gương dán hoa vàng lên trán.', { scene: 'ml-nha', on: 'ml-lan:c:happy' }),
        trau('木兰在家吗？我们来看他了！', 'Mùlán zài jiā ma? Wǒmen lái kàn tā le!', 'Mộc Lan có nhà không? Tụi tôi đến thăm cậu ấy đây!', { scene: 'ml-san', on: 'ml-trau:l:happy ml-thach:r:happy', sfx: 'knock' }),
        lan('大牛！小石！好久不见！', 'Dàniú! Xiǎoshí! Hǎojiǔ bú jiàn!', 'Đại Ngưu! Tiểu Thạch! Lâu quá không gặp!', { on: 'ml-lan:c:happy' }),
        trau('你……你是木兰？你是女的？！', 'Nǐ... Nǐ shì Mùlán? Nǐ shì nǚ de?!', 'Cô... cô là Mộc Lan á? Cô là con gái?!', { on: 'ml-lan:l:happy ml-trau:r:shock', sfx: 'magic' }),
        poem(['同行十二年，', '不知木兰是女郎。'], ["Tóngxíng shí'èr nián,", 'bù zhī Mùlán shì nǚláng.'], 'Mười hai năm đi cùng nhau, chẳng ai biết Mộc Lan là con gái.', { on: 'ml-trau:l:shock ml-thach:r:shock' }),
        thach('所以你从来不跟我们一起洗澡！', 'Suǒyǐ nǐ cónglái bù gēn wǒmen yìqǐ xǐzǎo!', 'Thảo nào cậu chẳng bao giờ đi tắm với tụi này!', { on: 'ml-lan:l:happy ml-thach:r:shock' }),
        lan('两只兔子一起跑，哪只是女孩子？', 'Liǎng zhī tùzi yìqǐ pǎo, nǎ zhī shì nǚháizi?', 'Hai con thỏ cùng chạy, đố cậu con nào là con gái?', { on: 'ml-lan:l:happy ml-thach:r:think' }),
        poem(['双兔傍地走，', '安能辨我是雄雌？'], ['Shuāng tù bàng dì zǒu,', 'ān néng biàn wǒ shì xióng cí?'], 'Đôi thỏ chạy sát bên nhau, sao phân được ta là đực hay cái?', { on: 'ml-lan:c:happy' }),
        n('大家都笑了。木兰真的回家了。', 'Dàjiā dōu xiào le. Mùlán zhēn de huí jiā le.', 'Mọi người cùng cười vang. Mộc Lan đã thật sự về nhà.', { on: 'ml-lan:l:happy ml-trau:r:happy' })
      ],
      quiz: [
        { q: ['木兰想要什么？', 'Mùlán xiǎng yào shénme?', 'Mộc Lan muốn xin gì?'], options: [['一匹马', 'yì pǐ mǎ', 'một con ngựa'], ['很多钱', 'hěn duō qián', 'thật nhiều tiền'], ['一个大房子', 'yí gè dà fángzi', 'một ngôi nhà lớn']] },
        { q: ['猪为什么跑了？', 'Zhū wèi shénme pǎo le?', 'Vì sao con heo chạy mất?'], options: [['弟弟要杀它', 'dìdi yào shā tā', 'em trai định mổ nó'], ['它想吃饭', 'tā xiǎng chī fàn', 'nó muốn ăn'], ['它不喜欢木兰', 'tā bù xǐhuan Mùlán', 'nó không thích Mộc Lan']] },
        { q: ['大牛以前知道木兰是女的吗？', 'Dàniú yǐqián zhīdào Mùlán shì nǚ de ma?', 'Trước đây Đại Ngưu có biết Mộc Lan là con gái không?'], options: [['不知道', 'bù zhīdào', 'không biết'], ['知道', 'zhīdào', 'biết'], ['他问了皇帝', 'tā wèn le huángdì', 'cậu ấy đã hỏi nhà vua']] }
      ]
    }
  ]
}

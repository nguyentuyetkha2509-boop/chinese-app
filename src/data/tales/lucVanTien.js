// Phim Luc Van Tien: ke lai truyen tho cua Nguyen Dinh Chieu bang tieng Trung de, 6 tap.
// Tho (verse) chep tu ban Quoc ngu 2082 cau tren Wikisource, rieng doan danh cuop va doan Ngu ong theo cach ghi cua sach Ngu van 9.
// Van Tien co ba khoa hinh (thu sinh, mu mat, trang nguyen), Nguyet Nga co them ao cuoi, deu chung mot giong.
// Doan Nguyet Nga tren song ke that nhe: gio lon, roi xuong nuoc roi duoc Phat Ba cuu ngay.
import { say, verse } from './kit'

const n = say(undefined)
const [tien, mu, trang, nga, dong, minh, ham, lai, ngu, ba, ong, loan, dad, phat, cop] =
  ['lv-tien', 'lv-mu', 'lv-trang', 'lv-nga', 'lv-dong', 'lv-minh', 'lv-ham', 'lv-lai', 'lv-ngu', 'lv-ba', 'lv-ong', 'lv-loan', 'lv-dad', 'lv-phat', 'lv-cop'].map(say)

export const LUC_VAN_TIEN = {
  key: 'luc-van-tien',
  title: ['陆云仙', 'Lù Yúnxiān', 'Lục Vân Tiên'],
  hero: 'lv-tien',
  poster: 'lv-road',
  voices: {
    'lv-tien': 'boy', 'lv-mu': 'boy', 'lv-trang': 'boy', 'lv-nga': 'woman', 'lv-dau': 'woman', 'lv-dong': 'kidboy', 'lv-minh': 'hero', 'lv-ham': 'youngman', 'lv-lai': 'man',
    'lv-ngu': 'uncle', 'lv-ba': 'granny', 'lv-ong': 'grandpa', 'lv-loan': 'lady', 'lv-dad': 'uncle', 'lv-phat': 'aunt', 'lv-cop': 'man'
  },
  cast: {
    'lv-tien': ['陆云仙', 'Lục Vân Tiên'], 'lv-mu': ['陆云仙', 'Lục Vân Tiên'], 'lv-trang': ['陆云仙', 'Lục Vân Tiên'], 'lv-nga': ['乔月娥', 'Kiều Nguyệt Nga'], 'lv-dau': ['乔月娥', 'Kiều Nguyệt Nga'],
    'lv-dong': ['小童', 'Tiểu đồng'], 'lv-minh': ['汉明', 'Hớn Minh'], 'lv-ham': ['郑歆', 'Trịnh Hâm'], 'lv-lai': ['风来', 'Phong Lai'], 'lv-ngu': ['渔翁', 'Ngư ông'], 'lv-ba': ['奶奶', 'Bà lão'],
    'lv-ong': ['仙人', 'Tiên ông'], 'lv-loan': ['武小姐', 'Võ Thể Loan'], 'lv-dad': ['爸爸', 'Kiều công'], 'lv-phat': ['观音', 'Phật Bà'], 'lv-cop': ['老虎', 'Cọp'], 'lv-long': ['小龙', 'Giao long']
  },
  episodes: [
    {
      title: ['路上的坏人', 'Lùshang de huàirén', 'Đánh cướp giữa đường'], cover: 'lv-road',
      shots: [
        n('陆云仙是一个年轻人。他要去考试。', 'Lù Yúnxiān shì yí gè niánqīngrén. Tā yào qù kǎoshì.', 'Lục Vân Tiên là một chàng trai trẻ. Chàng đang trên đường đi thi.', { scene: 'lv-road', on: 'lv-tien:c:happy', music: 'warm' }),
        nga('救命啊！谁来帮帮我们！', 'Jiùmìng a! Shéi lái bāngbang wǒmen!', 'Cứu với! Ai đến giúp chúng tôi với!', { on: 'lv-nga:c:shock', music: 'sad', sfx: 'heart' }),
        lai('哈哈！这辆车是我的了！', 'Hāha! Zhè liàng chē shì wǒ de le!', 'Ha ha! Chiếc xe này là của ta rồi!', { on: 'lv-nga:l:shock lv-lai:r:happy' }),
        tien('住手！你们为什么拿别人的东西？', 'Zhùshǒu! Nǐmen wèi shénme ná biérén de dōngxi?', 'Dừng tay! Sao các ngươi lại lấy đồ của người khác?', { on: 'lv-tien:l:think lv-lai:r:shock' }),
        lai('你只有一个人，你不怕我吗？', 'Nǐ zhǐ yǒu yí gè rén, nǐ bú pà wǒ ma?', 'Ngươi chỉ có một mình, không sợ ta sao?', { on: 'lv-tien:l:calm lv-lai:r:happy' }),
        tien('我不怕！坏人才怕我！', 'Wǒ bú pà! Huàirén cái pà wǒ!', 'Ta không sợ! Kẻ xấu mới phải sợ ta!', { on: 'lv-tien:l:calm lv-lai:r:think' }),
        verse('Vân Tiên ghé lại bên đàng,', 'Bẻ cây làm gậy nhằm làng xông vô.', { on: 'lv-tien:c:calm:play' }),
        n('他用一根木头，打跑了所有的坏人。', 'Tā yòng yì gēn mùtou, dǎpǎo le suǒyǒu de huàirén.', 'Chỉ với một khúc cây, chàng đánh cho bọn cướp chạy sạch.', { on: 'lv-tien:l:calm:play lv-lai:r:shock', sfx: 'thunder' }),
        lai('别打了！我走，我走！', 'Bié dǎ le! Wǒ zǒu, wǒ zǒu!', 'Đừng đánh nữa! Ta đi, ta đi đây!', { on: 'lv-lai:c:sad' }),
        tien('别怕，坏人都跑了。你叫什么名字？', 'Bié pà, huàirén dōu pǎo le. Nǐ jiào shénme míngzi?', 'Nàng đừng sợ, kẻ xấu chạy hết rồi. Nàng tên là gì?', { on: 'lv-tien:l:calm lv-nga:r:calm', music: 'warm' }),
        nga("我叫乔月娥。谢谢你救了我！", "Wǒ jiào Qiáo Yuè'é. Xièxie nǐ jiù le wǒ!", 'Em là Kiều Nguyệt Nga. Cảm ơn chàng đã cứu em!', { on: 'lv-tien:l:happy lv-nga:r:happy' }),
        nga('请你去我家，我要好好儿谢谢你。', 'Qǐng nǐ qù wǒ jiā, wǒ yào hǎohāor xièxie nǐ.', 'Mời chàng ghé nhà, để em được trả ơn cho phải.'),
        tien('哈哈，不用谢！我帮你，不是为了钱。', 'Hāha, búyòng xiè! Wǒ bāng nǐ, bú shì wèile qián.', 'Ha ha, ơn nghĩa gì đâu! Ta giúp nàng đâu phải vì tiền.', { on: 'lv-tien:l:happy lv-nga:r:shock' }),
        verse('Nhớ câu kiến ngãi bất vi,', 'Làm người thế ấy cũng phi anh hùng.', { on: 'lv-tien:l:calm lv-nga:r:happy' }),
        n('那天晚上，月娥画了一张画儿，是云仙。', "Nà tiān wǎnshang, Yuè'é huà le yì zhāng huàr, shì Yúnxiān.", 'Đêm đó, Nguyệt Nga vẽ một bức hình. Đó là Vân Tiên.', { scene: 'lv-room', night: true, on: 'lv-nga:c:happy:play' }),
        nga('你现在在哪儿？我们还能见面吗？', 'Nǐ xiànzài zài nǎr? Wǒmen hái néng jiànmiàn ma?', 'Giờ này chàng ở đâu? Mình còn gặp lại nhau không?', { on: 'lv-nga:c:think:play' })
      ],
      quiz: [
        { q: ['云仙要去做什么？', 'Yúnxiān yào qù zuò shénme?', 'Vân Tiên đang đi làm gì?'], options: [['考试', 'kǎoshì', 'đi thi'], ['买车', 'mǎi chē', 'mua xe'], ['看朋友', 'kàn péngyou', 'thăm bạn']] },
        { q: ['云仙用什么打坏人？', 'Yúnxiān yòng shénme dǎ huàirén?', 'Vân Tiên đánh kẻ xấu bằng gì?'], options: [['一根木头', 'yì gēn mùtou', 'một khúc cây'], ['一本书', 'yì běn shū', 'một quyển sách'], ['一个杯子', 'yí gè bēizi', 'một cái cốc']] },
        { q: ['晚上，月娥画了谁？', "Wǎnshang, Yuè'é huà le shéi?", 'Buổi tối, Nguyệt Nga vẽ ai?'], options: [['云仙', 'Yúnxiān', 'Vân Tiên'], ['爸爸', 'bàba', 'cha nàng'], ['坏人', 'huàirén', 'kẻ xấu']] }
      ]
    },
    {
      title: ['家里的信', 'Jiā li de xìn', 'Lá thư nhà'], cover: 'lv-school',
      shots: [
        n('考试的前一天，云仙认识了几个朋友。', 'Kǎoshì de qián yì tiān, Yúnxiān rènshi le jǐ gè péngyou.', 'Trước ngày thi, Vân Tiên quen được mấy người bạn.', { scene: 'lv-school', on: 'lv-tien:c:happy', music: 'warm' }),
        minh('你好！我叫汉明。我们一起考试吧！', 'Nǐ hǎo! Wǒ jiào Hànmíng. Wǒmen yìqǐ kǎoshì ba!', 'Chào anh! Tôi là Hớn Minh. Mình cùng đi thi nhé!', { on: 'lv-tien:l:happy lv-minh:r:happy' }),
        tien('好啊！你真高！你一天吃多少饭？', 'Hǎo a! Nǐ zhēn gāo! Nǐ yì tiān chī duōshao fàn?', 'Hay quá! Anh cao thật! Một ngày anh ăn bao nhiêu cơm?', { on: 'lv-tien:l:shock lv-minh:r:happy' }),
        minh('不多，不多，只吃十碗！', 'Bù duō, bù duō, zhǐ chī shí wǎn!', 'Ít thôi, ít thôi, có mười chén à!', { on: 'lv-tien:l:happy lv-minh:r:happy' }),
        ham('我叫郑歆。听说你很会写诗？', 'Wǒ jiào Zhèng Xīn. Tīngshuō nǐ hěn huì xiě shī?', 'Tôi là Trịnh Hâm. Nghe nói anh giỏi làm thơ lắm?', { on: 'lv-tien:l:calm lv-ham:r:think' }),
        n('他们一起写诗。云仙写得又快又好。', 'Tāmen yìqǐ xiě shī. Yúnxiān xiě de yòu kuài yòu hǎo.', 'Họ cùng làm thơ. Vân Tiên viết vừa nhanh vừa hay.', { on: 'lv-tien:l:happy lv-ham:r:shock' }),
        ham('有他在，我一定不是第一名！', 'Yǒu tā zài, wǒ yídìng bú shì dì yī míng!', 'Có hắn ở đây, mình chắc chắn không đỗ đầu được!', { on: 'lv-ham:c:think', music: 'sad' }),
        n('第二天早上，考试要开始了。', 'Dì èr tiān zǎoshang, kǎoshì yào kāishǐ le.', 'Sáng hôm sau, sắp đến giờ vào thi.', { on: 'lv-tien:c:calm', sfx: 'ring' }),
        dong('先生！先生！家里来信了！', 'Xiānsheng! Xiānsheng! Jiā li lái xìn le!', 'Thầy ơi! Thầy ơi! Nhà mình có thư ạ!', { on: 'lv-tien:l:shock lv-dong:r:sad' }),
        verse('Vân Tiên vừa bước chơn ra,', 'Bỗng đâu xảy gặp tin nhà gởi thơ.', { on: 'lv-tien:l:calm lv-dong:r:sad' }),
        tien('妈妈……我妈妈不在了！', 'Māma... Wǒ māma bú zài le!', 'Mẹ ơi... Mẹ tôi mất rồi!', { on: 'lv-tien:l:sad lv-dong:r:sad' }),
        minh('那你怎么办？你不考试了吗？', 'Nà nǐ zěnme bàn? Nǐ bù kǎoshì le ma?', 'Vậy anh tính sao? Anh không thi nữa à?', { on: 'lv-tien:l:sad lv-minh:r:shock' }),
        tien('不考了。妈妈更重要，我要回家。', 'Bù kǎo le. Māma gèng zhòngyào, wǒ yào huí jiā.', 'Không thi nữa. Mẹ quan trọng hơn, tôi phải về nhà.', { on: 'lv-tien:l:sad lv-minh:r:sad' }),
        n('路上，他每天都哭。他的眼睛病了。', 'Lùshang, tā měi tiān dōu kū. Tā de yǎnjing bìng le.', 'Trên đường, ngày nào chàng cũng khóc. Đôi mắt chàng đổ bệnh.', { scene: 'lv-forest', night: true, on: 'lv-tien:c:sad' }),
        tien('小童，天怎么还没亮？', 'Xiǎotóng, tiān zěnme hái méi liàng?', 'Tiểu đồng ơi, sao trời mãi chưa sáng?', { night: false, on: 'lv-tien:l:think lv-dong:r:calm' }),
        dong('先生……现在是白天啊！', 'Xiānsheng... Xiànzài shì báitiān a!', 'Thầy ơi... bây giờ đang là ban ngày mà!', { on: 'lv-tien:l:shock lv-dong:r:shock', sfx: 'heart' })
      ],
      quiz: [
        { q: ['汉明一天吃几碗饭？', 'Hànmíng yì tiān chī jǐ wǎn fàn?', 'Một ngày Hớn Minh ăn mấy chén cơm?'], options: [['十碗', 'shí wǎn', 'mười chén'], ['一碗', 'yì wǎn', 'một chén'], ['三碗', 'sān wǎn', 'ba chén']] },
        { q: ['云仙为什么不考试了？', 'Yúnxiān wèi shénme bù kǎoshì le?', 'Vì sao Vân Tiên bỏ thi?'], options: [['妈妈不在了', 'māma bú zài le', 'mẹ mất rồi'], ['考试太难了', 'kǎoshì tài nán le', 'bài thi khó quá'], ['他起晚了', 'tā qǐ wǎn le', 'chàng dậy muộn']] },
        { q: ['云仙怎么了？', 'Yúnxiān zěnme le?', 'Vân Tiên bị làm sao?'], options: [['他看不见了', 'tā kànbujiàn le', 'chàng không nhìn thấy nữa'], ['他不想回家', 'tā bù xiǎng huí jiā', 'chàng không muốn về nhà'], ['他饿了', 'tā è le', 'chàng đói bụng']] }
      ]
    },
    {
      title: ['晚上的船', 'Wǎnshang de chuán', 'Con thuyền trong đêm'], cover: 'lv-river',
      shots: [
        dong('先生，我是您的眼睛。慢慢走。', 'Xiānsheng, wǒ shì nín de yǎnjing. Mànmàn zǒu.', 'Thầy ơi, con là đôi mắt của thầy. Thầy đi từ từ thôi.', { scene: 'lv-forest', on: 'lv-mu:l:calm:play lv-dong:r:calm', music: 'sad' }),
        ham('云仙，是你吗？我送你回家！', 'Yúnxiān, shì nǐ ma? Wǒ sòng nǐ huí jiā!', 'Vân Tiên đấy à? Để tôi đưa anh về nhà!', { on: 'lv-mu:l:happy:play lv-ham:r:happy' }),
        ham('小童，你跟我去找药吧。', 'Xiǎotóng, nǐ gēn wǒ qù zhǎo yào ba.', 'Tiểu đồng, cháu đi tìm thuốc với ta nhé.', { on: 'lv-dong:l:calm lv-ham:r:happy' }),
        dong('你做什么？快放开我！', 'Nǐ zuò shénme? Kuài fàngkāi wǒ!', 'Ông làm gì vậy? Mau thả tôi ra!', { on: 'lv-dong:l:shock:play lv-ham:r:happy', sfx: 'heart' }),
        ham('别着急，老虎会来陪你玩儿！', 'Bié zháojí, lǎohǔ huì lái péi nǐ wánr!', 'Đừng sốt ruột, cọp sẽ đến chơi với mày!'),
        cop('别哭，别哭。我不吃好孩子。', 'Bié kū, bié kū. Wǒ bù chī hǎo háizi.', 'Nín đi, nín đi. Ta không ăn thịt trẻ ngoan đâu.', { night: true, on: 'lv-dong:l:shock:play lv-cop:r:happy', music: 'warm' }),
        dong('谢谢你，大老虎！先生，等等我！', 'Xièxie nǐ, dà lǎohǔ! Xiānsheng, děngdeng wǒ!', 'Cảm ơn cọp nhé! Thầy ơi, đợi con với!', { on: 'lv-dong:l:happy lv-cop:r:happy' }),
        verse('Đêm khuya lặng lẽ như tờ,', 'Nghinh ngang sao mọc mịt mờ sương bay.', { scene: 'lv-river', on: 'lv-mu:c:calm', music: 'sad' }),
        mu('郑歆，小童在哪儿？', 'Zhèng Xīn, Xiǎotóng zài nǎr?', 'Trịnh Hâm, tiểu đồng đâu rồi?', { on: 'lv-mu:l:think lv-ham:r:calm' }),
        ham('他不在了。你也再见吧！', 'Tā bú zài le. Nǐ yě zàijiàn ba!', 'Nó không còn nữa. Anh cũng tạm biệt luôn đi!', { on: 'lv-mu:l:shock lv-ham:r:happy' }),
        n('郑歆把他推到水里。一条小龙来救他！', 'Zhèng Xīn bǎ tā tuīdào shuǐ li. Yì tiáo xiǎo lóng lái jiù tā!', 'Trịnh Hâm đẩy chàng xuống nước. Một con giao long đến cứu chàng!', { on: 'lv-long:c:happy', sfx: 'magic', music: 'warm' }),
        ngu('快，快！快生火！他太冷了！', 'Kuài, kuài! Kuài shēng huǒ! Tā tài lěng le!', 'Mau, mau! Mau nhóm lửa lên! Cậu ấy lạnh cóng rồi!', { scene: 'lv-fisher', on: 'lv-ngu:l:shock lv-mu:r:sad' }),
        verse('Hối con vầy lửa một giờ,', 'Ông hơ bụng dạ, mụ hơ mặt mày.', { on: 'lv-ngu:l:calm lv-mu:r:calm' }),
        ngu('喝点儿热汤吧。你可以住在我家。', 'Hē diǎnr rè tāng ba. Nǐ kěyǐ zhù zài wǒ jiā.', 'Uống chút canh nóng đi. Con cứ ở lại nhà ta.', { on: 'lv-ngu:l:happy lv-mu:r:happy' }),
        mu('谢谢您。可是，武小姐在等我结婚。', 'Xièxie nín. Kěshì, Wǔ xiǎojiě zài děng wǒ jiéhūn.', 'Con cảm ơn ông. Nhưng cô Võ còn đợi con về cưới.', { on: 'lv-ngu:l:shock lv-mu:r:happy' }),
        ngu('孩子，人的心比河水更深啊。', 'Háizi, rén de xīn bǐ héshuǐ gèng shēn a.', 'Con ơi, lòng người còn sâu hơn nước sông đó.', { on: 'lv-ngu:l:think lv-mu:r:think' })
      ],
      quiz: [
        { q: ['谁帮了小童？', 'Shéi bāng le Xiǎotóng?', 'Ai đã giúp tiểu đồng?'], options: [['老虎', 'lǎohǔ', 'con cọp'], ['郑歆', 'Zhèng Xīn', 'Trịnh Hâm'], ['汉明', 'Hànmíng', 'Hớn Minh']] },
        { q: ['郑歆是好人吗？', 'Zhèng Xīn shì hǎorén ma?', 'Trịnh Hâm có phải người tốt không?'], options: [['不是，他很坏。', 'Bú shì, tā hěn huài.', 'Không, hắn rất xấu.'], ['是，他很好。', 'Shì, tā hěn hǎo.', 'Phải, hắn rất tốt.'], ['是，他送云仙回家了。', 'Shì, tā sòng Yúnxiān huí jiā le.', 'Phải, hắn đưa Vân Tiên về nhà rồi.']] },
        { q: ['渔翁请云仙喝什么？', 'Yúwēng qǐng Yúnxiān hē shénme?', 'Ngư ông mời Vân Tiên uống gì?'], options: [['热汤', 'rè tāng', 'canh nóng'], ['牛奶', 'niúnǎi', 'sữa'], ['咖啡', 'kāfēi', 'cà phê']] }
      ]
    },
    {
      title: ['山里的仙人', 'Shān li de xiānrén', 'Ông tiên trong núi'], cover: 'lv-cave',
      shots: [
        loan('你是谁？你的眼睛怎么了？', 'Nǐ shì shéi? Nǐ de yǎnjing zěnme le?', 'Anh là ai? Mắt anh làm sao thế kia?', { scene: 'lv-room', on: 'lv-mu:l:happy:play lv-loan:r:shock', music: 'warm' }),
        mu('武小姐，我是云仙。我看不见了。', 'Wǔ xiǎojiě, wǒ shì Yúnxiān. Wǒ kànbujiàn le.', 'Cô Võ, tôi là Vân Tiên. Tôi không nhìn thấy nữa rồi.', { on: 'lv-mu:l:calm:play lv-loan:r:shock' }),
        loan('我才不要看不见的丈夫呢！', 'Wǒ cái bú yào kànbujiàn de zhàngfu ne!', 'Mình chẳng thèm lấy ông chồng mù đâu!', { on: 'lv-loan:c:think', music: 'sad' }),
        loan('来，上船吧。我们送你回家。', 'Lái, shàng chuán ba. Wǒmen sòng nǐ huí jiā.', 'Nào, chàng lên thuyền đi. Nhà em đưa chàng về.', { on: 'lv-mu:l:happy:play lv-loan:r:happy' }),
        n('可是，他们把他送到了山洞里！', 'Kěshì, tāmen bǎ tā sòngdào le shāndòng li!', 'Nhưng họ lại đưa chàng vào một hang núi!', { scene: 'lv-cave', on: 'lv-mu:c:shock:play', sfx: 'door' }),
        mu('有人吗？这是哪儿？好冷啊！', 'Yǒu rén ma? Zhè shì nǎr? Hǎo lěng a!', 'Có ai không? Đây là đâu? Lạnh quá!', { on: 'lv-mu:c:sad:play' }),
        verse('Ngẫm mình tai nạn biết bao,', 'Mới lên khỏi biển lại vào trong hang.'),
        mu('我不怕。爸爸还在家等我。', 'Wǒ bú pà. Bàba hái zài jiā děng wǒ.', 'Mình không sợ. Cha vẫn đang đợi mình ở nhà.', { on: 'lv-mu:c:calm:play' }),
        ong('孩子，你是好人。跟我走吧。', 'Háizi, nǐ shì hǎorén. Gēn wǒ zǒu ba.', 'Con là người tốt. Đi theo ta nào.', { on: 'lv-mu:l:shock lv-ong:r:happy', sfx: 'magic', music: 'warm' }),
        minh('云仙？是你吗？我是汉明啊！', 'Yúnxiān? Shì nǐ ma? Wǒ shì Hànmíng a!', 'Vân Tiên? Có phải anh không? Tôi là Hớn Minh đây!', { scene: 'lv-road', on: 'lv-mu:l:shock:play lv-minh:r:shock' }),
        mu('汉明！你还是一天吃十碗饭吗？', 'Hànmíng! Nǐ háishi yì tiān chī shí wǎn fàn ma?', 'Hớn Minh! Anh vẫn ngày ăn mười chén cơm chứ?', { on: 'lv-mu:l:happy:play lv-minh:r:happy' }),
        minh('今天我吃五碗，你吃五碗！', 'Jīntiān wǒ chī wǔ wǎn, nǐ chī wǔ wǎn!', 'Hôm nay tôi ăn năm chén, anh ăn năm chén!'),
        verse('Nửa đêm nằm thấy ông tiên,', 'Đem cho chén thuốc mắt liền sáng ra.', { scene: 'lv-forest', night: true, on: 'lv-mu:l:calm lv-ong:r:happy:play', sfx: 'magic' }),
        ong('喝了这个药，你就能看见了。', 'Hē le zhège yào, nǐ jiù néng kànjiàn le.', 'Uống thuốc này đi, con sẽ nhìn thấy được.', { on: 'lv-mu:l:happy lv-ong:r:happy:play' }),
        tien('我看见了！天真蓝，树真绿！', 'Wǒ kànjiàn le! Tiān zhēn lán, shù zhēn lǜ!', 'Tôi thấy rồi! Trời xanh quá, cây xanh quá!', { night: false, on: 'lv-tien:c:happy' }),
        minh('云仙，我听说月娥家出事了！', "Yúnxiān, wǒ tīngshuō Yuè'é jiā chūshì le!", 'Vân Tiên, tôi nghe nói nhà Nguyệt Nga gặp chuyện rồi!', { on: 'lv-tien:l:shock lv-minh:r:sad', sfx: 'heart', music: 'sad' })
      ],
      quiz: [
        { q: ['武小姐为什么不要云仙？', 'Wǔ xiǎojiě wèi shénme bú yào Yúnxiān?', 'Vì sao cô Võ không cần Vân Tiên nữa?'], options: [['他看不见了', 'tā kànbujiàn le', 'chàng không nhìn thấy nữa'], ['他太高了', 'tā tài gāo le', 'chàng cao quá'], ['他不会写字', 'tā bú huì xiě zì', 'chàng không biết viết chữ']] },
        { q: ['他们把云仙送到了哪儿？', 'Tāmen bǎ Yúnxiān sòngdào le nǎr?', 'Họ đưa Vân Tiên đến đâu?'], options: [['山洞里', 'shāndòng li', 'trong hang núi'], ['他家里', 'tā jiā li', 'nhà chàng'], ['学校里', 'xuéxiào li', 'trong trường học']] },
        { q: ['谁给云仙药？', 'Shéi gěi Yúnxiān yào?', 'Ai cho Vân Tiên thuốc?'], options: [['仙人', 'xiānrén', 'ông tiên'], ['武小姐', 'Wǔ xiǎojiě', 'cô Võ'], ['小童', 'Xiǎotóng', 'tiểu đồng']] }
      ]
    },
    {
      title: ['河边的花园', 'Hé biān de huāyuán', 'Vườn hoa bên sông'], cover: 'lv-garden',
      shots: [
        verse('Vơi vơi đất rộng trời dài,', 'Hỡi ai nỡ để cho ai đeo phiền.', { scene: 'lv-room', night: true, on: 'lv-nga:c:sad:play', music: 'sad' }),
        nga('好几年了。云仙，你在哪儿？', 'Hǎo jǐ nián le. Yúnxiān, nǐ zài nǎr?', 'Mấy năm rồi. Vân Tiên ơi, chàng ở đâu?', { on: 'lv-nga:c:think:play' }),
        dad('女儿，有人说，云仙不在了。', "Nǚ'ér, yǒu rén shuō, Yúnxiān bú zài le.", 'Con ơi, người ta nói Vân Tiên mất rồi.', { night: false, on: 'lv-nga:l:shock lv-dad:r:sad' }),
        nga('我不信！我会一直等他。', 'Wǒ bú xìn! Wǒ huì yìzhí děng tā.', 'Con không tin! Con sẽ đợi chàng mãi.', { on: 'lv-nga:l:sad:play lv-dad:r:sad' }),
        n('那时候，乌戈国要来打仗。', 'Nà shíhou, Wūgē guó yào lái dǎzhàng.', 'Khi ấy, nước Ô Qua sắp kéo quân sang đánh.', { on: 'lv-dad:c:shock', sfx: 'thunder' }),
        dad('你去做王后，他们就不打仗了。', 'Nǐ qù zuò wánghòu, tāmen jiù bù dǎzhàng le.', 'Con sang làm hoàng hậu thì họ mới thôi đánh.', { on: 'lv-nga:l:shock lv-dad:r:sad' }),
        nga('爸爸，别哭。为了大家，我去。', 'Bàba, bié kū. Wèile dàjiā, wǒ qù.', 'Cha đừng khóc. Vì mọi người, con sẽ đi.', { on: 'lv-nga:l:calm lv-dad:r:sad' }),
        n('船走了。月娥只带着那张画儿。', "Chuán zǒu le. Yuè'é zhǐ dàizhe nà zhāng huàr.", 'Thuyền đi rồi. Nguyệt Nga chỉ mang theo bức hình ấy.', { scene: 'lv-river', on: 'lv-nga:c:sad:play' }),
        n('晚上风很大，月娥掉到水里了！', "Wǎnshang fēng hěn dà, Yuè'é diàodào shuǐ li le!", 'Đêm ấy gió rất to, Nguyệt Nga rơi xuống nước!', { on: 'lv-nga:c:shock:play', sfx: 'thunder' }),
        verse('Quan Âm thương đấng thảo ngay,', 'Bèn đem nàng lại bỏ rày vườn hoa.', { scene: 'lv-garden', night: true, on: 'lv-phat:c:happy', sfx: 'magic', music: 'warm' }),
        phat('好孩子，别怕。你们会再见面的。', 'Hǎo háizi, bié pà. Nǐmen huì zài jiànmiàn de.', 'Con ngoan, đừng sợ. Hai con sẽ gặp lại nhau.', { on: 'lv-nga:l:calm lv-phat:r:happy' }),
        ba('哎呀！我的花园里怎么有个姑娘？', 'Āiyā! Wǒ de huāyuán li zěnme yǒu gè gūniang?', 'Ôi chao! Sao trong vườn hoa của bà lại có một cô nương?', { night: false, on: 'lv-nga:l:calm lv-ba:r:shock' }),
        nga('奶奶，我不能回家了……', 'Nǎinai, wǒ bù néng huí jiā le...', 'Bà ơi, con không về nhà được nữa rồi...', { on: 'lv-nga:l:sad lv-ba:r:calm' }),
        ba('那就住我家！我做的饭可香了！', 'Nà jiù zhù wǒ jiā! Wǒ zuò de fàn kě xiāng le!', 'Vậy thì ở nhà bà! Bà nấu cơm thơm lắm đó!', { on: 'lv-nga:l:happy lv-ba:r:happy' }),
        n('月娥住在树林里，每天看着画儿。', "Yuè'é zhù zài shùlín li, měi tiān kànzhe huàr.", 'Nguyệt Nga sống giữa rừng, ngày ngày ngắm bức hình.', { scene: 'lv-hut', on: 'lv-nga:l:happy' }),
        n('一天晚上，有人来敲门……', 'Yì tiān wǎnshang, yǒu rén lái qiāo mén...', 'Một đêm nọ, có người đến gõ cửa...', { on: 'lv-nga:l:shock lv-ba:r:shock', sfx: 'knock' })
      ],
      quiz: [
        { q: ['月娥带着什么上船？', "Yuè'é dàizhe shénme shàng chuán?", 'Nguyệt Nga mang gì lên thuyền?'], options: [['一张画儿', 'yì zhāng huàr', 'một bức hình'], ['很多钱', 'hěn duō qián', 'nhiều tiền'], ['一只猫', 'yì zhī māo', 'một con mèo']] },
        { q: ['奶奶在哪儿看见月娥？', "Nǎinai zài nǎr kànjiàn Yuè'é?", 'Bà lão thấy Nguyệt Nga ở đâu?'], options: [['花园里', 'huāyuán li', 'trong vườn hoa'], ['商店里', 'shāngdiàn li', 'trong cửa hàng'], ['船上', 'chuán shang', 'trên thuyền']] },
        { q: ['月娥现在住在哪儿？', "Yuè'é xiànzài zhù zài nǎr?", 'Bây giờ Nguyệt Nga sống ở đâu?'], options: [['奶奶家', 'nǎinai jiā', 'nhà bà lão'], ['爸爸家', 'bàba jiā', 'nhà cha'], ['云仙家', 'Yúnxiān jiā', 'nhà Vân Tiên']] }
      ]
    },
    {
      title: ['画儿里的人', 'Huàr li de rén', 'Người trong tranh'], cover: 'lv-wedding',
      shots: [
        n('眼睛好了，云仙去考试，得了第一名！', 'Yǎnjing hǎo le, Yúnxiān qù kǎoshì, dé le dì yī míng!', 'Mắt sáng lại, Vân Tiên đi thi và đỗ trạng nguyên!', { scene: 'lv-school', on: 'lv-trang:c:happy', music: 'warm' }),
        n('后来，他和汉明去打仗，打赢了。', 'Hòulái, tā hé Hànmíng qù dǎzhàng, dǎyíng le.', 'Sau đó, chàng cùng Hớn Minh đi đánh giặc và thắng trận.', { scene: 'lv-camp', on: 'lv-trang:l:calm lv-minh:r:happy', sfx: 'thunder' }),
        verse('Ôi thôi bốn phía đều rừng,', 'Trời đà tối mịt lạc chừng gần xa.', { scene: 'lv-forest', night: true, on: 'lv-trang:c:think', music: 'sad' }),
        trang('有人吗？我找不到路了。', 'Yǒu rén ma? Wǒ zhǎobudào lù le.', 'Có ai không? Tôi bị lạc đường rồi.', { scene: 'lv-hut', on: 'lv-trang:l:calm lv-ba:r:shock', sfx: 'knock' }),
        ba('快进来，先喝杯茶吧。', 'Kuài jìnlái, xiān hē bēi chá ba.', 'Mau vào đi, uống chén trà đã.', { on: 'lv-trang:l:happy lv-ba:r:happy' }),
        trang('奶奶，画儿里的人……怎么是我？', 'Nǎinai, huàr li de rén... zěnme shì wǒ?', 'Bà ơi, người trong tranh... sao lại là tôi?', { on: 'lv-trang:l:shock lv-ba:r:calm', sfx: 'heart' }),
        ba('不对，不对！那是我女儿的丈夫。', "Bú duì, bú duì! Nà shì wǒ nǚ'ér de zhàngfu.", 'Không phải đâu! Đó là chồng của con gái tôi mà.', { on: 'lv-trang:l:shock lv-ba:r:think' }),
        trang('月娥！我就是云仙！', "Yuè'é! Wǒ jiù shì Yúnxiān!", 'Nguyệt Nga! Ta chính là Vân Tiên đây!', { on: 'lv-trang:l:happy lv-nga:r:shock', music: 'warm' }),
        nga('真的？那天，你用什么打坏人？', 'Zhēn de? Nà tiān, nǐ yòng shénme dǎ huàirén?', 'Thật không? Hôm ấy, chàng đánh kẻ xấu bằng gì?', { on: 'lv-trang:l:calm lv-nga:r:think' }),
        trang('一根木头！我还说，不用谢！', 'Yì gēn mùtou! Wǒ hái shuō, búyòng xiè!', 'Một khúc cây! Ta còn nói, ơn nghĩa gì đâu!', { on: 'lv-trang:l:happy lv-nga:r:shock' }),
        verse('Vân Tiên vốn thiệt là tôi,', 'Gặp nhau nay đã phỉ rồi ước mơ.', { on: 'lv-trang:l:happy lv-nga:r:happy', sfx: 'magic' }),
        dong('先生！您的眼睛好了！', 'Xiānsheng! Nín de yǎnjing hǎo le!', 'Thầy ơi! Mắt thầy khỏi rồi!', { scene: 'lv-road', on: 'lv-trang:l:happy lv-dong:r:happy' }),
        ham('对不起，我错了。别打我！', 'Duìbuqǐ, wǒ cuò le. Bié dǎ wǒ!', 'Tôi xin lỗi, tôi sai rồi. Đừng đánh tôi!', { on: 'lv-trang:l:think lv-ham:r:sad' }),
        trang('你走吧。以后做一个好人。', 'Nǐ zǒu ba. Yǐhòu zuò yí gè hǎorén.', 'Ngươi đi đi. Từ nay hãy làm người tốt.', { on: 'lv-trang:l:calm lv-ham:r:shock' }),
        n('云仙和月娥结婚了。大家都来了！', "Yúnxiān hé Yuè'é jiéhūn le. Dàjiā dōu lái le!", 'Vân Tiên và Nguyệt Nga nên vợ nên chồng. Mọi người đều đến chung vui!', { scene: 'lv-wedding', on: 'lv-trang:l:happy lv-dau:r:happy' }),
        minh('太好了！今天我要吃二十碗饭！', 'Tài hǎo le! Jīntiān wǒ yào chī èrshí wǎn fàn!', 'Tuyệt quá! Hôm nay tôi phải ăn hai mươi chén cơm!', { on: 'lv-minh:c:happy' })
      ],
      quiz: [
        { q: ['画儿里的人是谁？', 'Huàr li de rén shì shéi?', 'Người trong tranh là ai?'], options: [['云仙', 'Yúnxiān', 'Vân Tiên'], ['汉明', 'Hànmíng', 'Hớn Minh'], ['渔翁', 'yúwēng', 'Ngư ông']] },
        { q: ['云仙对郑歆说什么？', 'Yúnxiān duì Zhèng Xīn shuō shénme?', 'Vân Tiên nói gì với Trịnh Hâm?'], options: [['以后做一个好人。', 'Yǐhòu zuò yí gè hǎorén.', 'Từ nay hãy làm người tốt.'], ['我要打你！', 'Wǒ yào dǎ nǐ!', 'Ta phải đánh ngươi!'], ['我们一起吃饭吧。', 'Wǒmen yìqǐ chī fàn ba.', 'Mình cùng ăn cơm nhé.']] },
        { q: ['最后，云仙和谁结婚了？', 'Zuìhòu, Yúnxiān hé shéi jiéhūn le?', 'Cuối cùng, Vân Tiên cưới ai?'], options: [['月娥', "Yuè'é", 'Nguyệt Nga'], ['武小姐', 'Wǔ xiǎojiě', 'cô Võ'], ['他没有结婚', 'tā méiyǒu jiéhūn', 'chàng không cưới ai']] }
      ]
    }
  ]
}

// Phim Nhi Do Mai: ke lai truyen tho Nom khuyet danh (goc truyen Trung Quoc 二度梅, nha Duong) bang tieng Trung de, 6 tap.
// Tho (verse) chep tu ban Quoc ngu tren Wikisource, chi bo dau gach noi kieu cu. Tho Duong (poem): Ly Bach, Manh Giao.
// Luong Ngoc co hai khoa hinh (thu sinh, trang nguyen), Hanh Nguyen co ba (o nha, ao choang di xa, ao cuoi), Lu Ky them ban bi hoc tro danh.
// Doan Hanh Nguyen tren nui ke that nhe: gio lon, roi xuong roi duoc Chieu Quan cuu ngay. Hi Dong chi ke la bi dan di.
import { poem, say, verse } from './kit'

const n = say(undefined)
const [ngoc, trang, yuan, dau, cha, chen, lu, lu2, xi, sheng, zhao, zou] =
  ['nm-ngoc', 'nm-trang', 'nm-yuan', 'nm-dau', 'nm-cha', 'nm-chen', 'nm-lu', 'nm-lu2', 'nm-xi', 'nm-sheng', 'nm-zhao', 'nm-zou'].map(say)
const yuanDo = say('nm-yuan-do')

export const NHI_DO_MAI = {
  key: 'nhi-do-mai',
  title: ['二度梅', 'Èr Dù Méi', 'Nhị Độ Mai'],
  hero: 'nm-yuan',
  poster: 'nm-bloom',
  voices: {
    'nm-ngoc': 'boy', 'nm-trang': 'boy', 'nm-yuan': 'woman', 'nm-yuan-do': 'woman', 'nm-dau': 'woman', 'nm-cha': 'hero', 'nm-chen': 'uncle',
    'nm-lu': 'man', 'nm-lu2': 'man', 'nm-xi': 'kidboy', 'nm-sheng': 'youngman', 'nm-zhao': 'girl', 'nm-zou': 'aunt'
  },
  cast: {
    'nm-ngoc': ['梅良玉', 'Mai Lương Ngọc'], 'nm-trang': ['梅良玉', 'Mai Lương Ngọc'], 'nm-yuan': ['陈杏元', 'Trần Hạnh Nguyên'], 'nm-yuan-do': ['陈杏元', 'Trần Hạnh Nguyên'], 'nm-dau': ['陈杏元', 'Trần Hạnh Nguyên'],
    'nm-cha': ['梅伯高', 'Mai Bá Cao'], 'nm-chen': ['陈东初', 'Trần Đông Sơ'], 'nm-lu': ['卢杞', 'Lư Kỷ'], 'nm-lu2': ['卢杞', 'Lư Kỷ'], 'nm-xi': ['喜童', 'Hỉ Đồng'],
    'nm-sheng': ['陈春生', 'Trần Xuân Sinh'], 'nm-zhao': ['王昭君', 'Vương Chiêu Quân'], 'nm-zou': ['邹夫人', 'Châu phu nhân']
  },
  episodes: [
    {
      title: ['梅家出事了', 'Méi jiā chūshì le', 'Nhà họ Mai gặp nạn'], cover: 'nm-feast',
      shots: [
        verse('Truyện ngoài xem "Nhị Độ Mai",', 'Nhà Đường truyền vị đến đời Đức Tông.', { scene: 'nm-garden', on: 'nm-ngoc:c:calm', music: 'warm' }),
        n('梅良玉爱看书，也爱梅花。', 'Méi Liángyù ài kàn shū, yě ài méihuā.', 'Mai Lương Ngọc yêu sách, cũng yêu hoa mai.', { on: 'nm-ngoc:c:happy' }),
        cha('良玉，明天我去长安做官。', "Liángyù, míngtiān wǒ qù Cháng'ān zuòguān.", 'Lương Ngọc, ngày mai cha lên Trường An làm quan.', { on: 'nm-ngoc:l:happy nm-cha:r:calm' }),
        ngoc('爸爸，那儿有个大坏人，叫卢杞！', 'Bàba, nàr yǒu gè dà huàirén, jiào Lú Qǐ!', 'Cha ơi, ở đó có một kẻ rất xấu tên là Lư Kỷ!', { on: 'nm-ngoc:l:shock nm-cha:r:calm' }),
        cha('我不怕他。我只做对的事。', 'Wǒ bú pà tā. Wǒ zhǐ zuò duì de shì.', 'Cha không sợ hắn. Cha chỉ làm điều đúng.', { on: 'nm-ngoc:l:calm nm-cha:r:happy' }),
        n('卢杞六十岁生日，大家都送他大礼。', 'Lú Qǐ liùshí suì shēngrì, dàjiā dōu sòng tā dà lǐ.', 'Lư Kỷ mừng thọ sáu mươi, ai cũng mang quà thật to.', { scene: 'nm-feast', on: 'nm-lu:c:happy' }),
        lu('梅大人，你送我什么？', 'Méi dàren, nǐ sòng wǒ shénme?', 'Mai đại nhân, ông tặng ta thứ gì đây?', { on: 'nm-lu:l:happy nm-cha:r:calm' }),
        cha('几斤面条，祝您长寿！', 'Jǐ jīn miàntiáo, zhù nín chángshòu!', 'Mấy cân mì sợi, chúc ngài sống lâu!', { on: 'nm-lu:l:shock nm-cha:r:happy' }),
        lu('面条？！好，你等着！', 'Miàntiáo?! Hǎo, nǐ děngzhe!', 'Mì sợi?! Được, ngươi cứ đợi đấy!', { on: 'nm-lu:c:shock', music: 'sad' }),
        lu('皇上，梅伯高帮敌人！', 'Huángshang, Méi Bógāo bāng dírén!', 'Tâu bệ hạ, Mai Bá Cao giúp giặc!', { scene: 'nm-court', on: 'nm-lu:l:calm nm-cha:r:shock' }),
        n('皇帝信了。梅伯高再也没有回家。', 'Huángdì xìn le. Méi Bógāo zài yě méiyǒu huí jiā.', 'Vua tin lời hắn. Mai Bá Cao không bao giờ về nhà nữa.', { on: 'nm-cha:c:sad', sfx: 'thunder' }),
        xi('公子！不好了！他们来抓你了！', 'Gōngzǐ! Bù hǎo le! Tāmen lái zhuā nǐ le!', 'Công tử! Nguy rồi! Họ đến bắt cậu đấy!', { scene: 'nm-garden', night: true, on: 'nm-ngoc:l:sad nm-xi:r:shock', sfx: 'knock' }),
        xi('快！你穿我的衣服，我穿你的！', 'Kuài! Nǐ chuān wǒ de yīfu, wǒ chuān nǐ de!', 'Mau lên! Cậu mặc áo của con, con mặc áo của cậu!', { on: 'nm-ngoc:l:shock nm-xi:r:calm' }),
        ngoc('可是……你的衣服太小了！', 'Kěshì... nǐ de yīfu tài xiǎo le!', 'Nhưng mà... áo của em bé xíu!', { on: 'nm-ngoc:l:think nm-xi:r:happy' }),
        verse('Lạ lùng lẫn lộn hèn sang,', 'Hỉ Đồng đi trước, để chàng theo sau.', { scene: 'nm-river', night: true, on: 'nm-xi:l:calm nm-ngoc:r:sad' }),
        xi('你们找梅良玉吗？我就是！', 'Nǐmen zhǎo Méi Liángyù ma? Wǒ jiù shì!', 'Các ông tìm Mai Lương Ngọc à? Chính là tôi!', { on: 'nm-xi:l:calm officer:r:shock', sfx: 'heart' })
      ],
      quiz: [
        { q: ['良玉爱什么花？', 'Liángyù ài shénme huā?', 'Lương Ngọc yêu hoa gì?'], options: [['梅花', 'méihuā', 'hoa mai'], ['菊花', 'júhuā', 'hoa cúc'], ['荷花', 'héhuā', 'hoa sen']] },
        { q: ['梅伯高送卢杞什么？', 'Méi Bógāo sòng Lú Qǐ shénme?', 'Mai Bá Cao tặng Lư Kỷ cái gì?'], options: [['面条', 'miàntiáo', 'mì sợi'], ['很多钱', 'hěn duō qián', 'nhiều tiền'], ['一匹马', 'yì pǐ mǎ', 'một con ngựa']] },
        { q: ['良玉穿了谁的衣服？', 'Liángyù chuān le shéi de yīfu?', 'Lương Ngọc mặc áo của ai?'], options: [['喜童的', 'Xǐtóng de', 'của Hỉ Đồng'], ['爸爸的', 'bàba de', 'của cha'], ['卢杞的', 'Lú Qǐ de', 'của Lư Kỷ']] }
      ]
    },
    {
      title: ['梅花又开了', 'Méihuā yòu kāi le', 'Hoa mai nở lại'], cover: 'nm-bloom',
      shots: [
        n('喜童被带走了。良玉一个人跑了很远。', 'Xǐtóng bèi dàizǒu le. Liángyù yí gè rén pǎo le hěn yuǎn.', 'Hỉ Đồng bị dẫn đi. Lương Ngọc một mình chạy thật xa.', { scene: 'nm-river', night: true, on: 'nm-ngoc:c:sad', music: 'sad' }),
        chen('孩子，你叫什么？你会做什么？', 'Háizi, nǐ jiào shénme? Nǐ huì zuò shénme?', 'Cháu tên gì? Cháu biết làm gì nào?', { scene: 'nm-garden', on: 'nm-ngoc:l:calm nm-chen:r:happy', music: 'warm' }),
        ngoc('我叫……喜童。我会种花。', 'Wǒ jiào... Xǐtóng. Wǒ huì zhònghuā.', 'Cháu tên là... Hỉ Đồng. Cháu biết trồng hoa.', { on: 'nm-ngoc:l:think nm-chen:r:happy' }),
        verse('Người đâu trong ngọc trắng ngà,', 'Mặt vành vạnh nguyệt, tóc ngà ngà mây.', { on: 'nm-yuan:c:happy' }),
        yuan('这些花是你种的吗？真好看！', 'Zhèxiē huā shì nǐ zhòng de ma? Zhēn hǎokàn!', 'Hoa này do anh trồng à? Đẹp quá!', { on: 'nm-ngoc:l:shock nm-yuan:r:happy' }),
        ngoc('小姐……花没有你好看。', 'Xiǎojiě... huā méiyǒu nǐ hǎokàn.', 'Tiểu thư... hoa không đẹp bằng nàng.', { on: 'nm-ngoc:l:happy nm-yuan:r:shock' }),
        chen('我的好朋友梅伯高，走了一年了。', 'Wǒ de hǎo péngyou Méi Bógāo, zǒu le yì nián le.', 'Bạn tốt của ta, Mai Bá Cao, mất đã một năm rồi.', { on: 'nm-ngoc:l:sad nm-chen:r:sad', music: 'sad' }),
        n('那天晚上，风雨很大。花都掉了。', 'Nà tiān wǎnshang, fēngyǔ hěn dà. Huā dōu diào le.', 'Đêm ấy mưa to gió lớn. Hoa rụng hết cả.', { scene: 'nm-storm', on: 'nm-chen:c:shock', sfx: 'rain' }),
        chen('花没了，好人也没了。我要做和尚！', 'Huā méi le, hǎorén yě méi le. Wǒ yào zuò héshang!', 'Hoa không còn, người tốt cũng không còn. Ta đi tu đây!', { on: 'nm-yuan:l:shock nm-chen:r:sad' }),
        yuan('爸爸，等三天！花会再开的！', 'Bàba, děng sān tiān! Huā huì zài kāi de!', 'Cha ơi, đợi ba ngày thôi! Hoa sẽ nở lại mà!', { on: 'nm-yuan:l:calm nm-chen:r:think' }),
        n('第三天早上，梅花真的又开了！', 'Dì sān tiān zǎoshang, méihuā zhēn de yòu kāi le!', 'Sáng ngày thứ ba, hoa mai nở lại thật!', { scene: 'nm-bloom', on: 'nm-yuan:l:happy nm-ngoc:r:happy', sfx: 'magic', music: 'warm' }),
        verse('Hương đâu phưng phức tứ bề,', 'Hoa đâu san sát đầy khê một vườn.'),
        chen('这首诗是你写的？你到底是谁？', 'Zhè shǒu shī shì nǐ xiě de? Nǐ dàodǐ shì shéi?', 'Bài thơ này cháu viết à? Rốt cuộc cháu là ai?', { on: 'nm-ngoc:l:shock nm-chen:r:think' }),
        ngoc('我是梅良玉。梅伯高是我爸爸。', 'Wǒ shì Méi Liángyù. Méi Bógāo shì wǒ bàba.', 'Cháu là Mai Lương Ngọc. Mai Bá Cao là cha cháu.', { on: 'nm-ngoc:l:sad nm-chen:r:shock', sfx: 'heart' }),
        chen('好孩子！和我女儿结婚吧！', "Hǎo háizi! Hé wǒ nǚ'ér jiéhūn ba!", 'Con ngoan! Con cưới con gái ta nhé!', { on: 'nm-ngoc:l:shock nm-chen:r:happy' }),
        n('可是这时候，卢杞来敲门了……', 'Kěshì zhè shíhou, Lú Qǐ lái qiāo mén le...', 'Nhưng đúng lúc ấy, Lư Kỷ đến gõ cửa...', { on: 'nm-lu:c:happy', sfx: 'knock', music: 'sad' })
      ],
      quiz: [
        { q: ['良玉在陈家做什么？', 'Liángyù zài Chén jiā zuò shénme?', 'Lương Ngọc làm gì ở nhà họ Trần?'], options: [['种花', 'zhònghuā', 'trồng hoa'], ['做饭', 'zuò fàn', 'nấu cơm'], ['开车', 'kāi chē', 'lái xe']] },
        { q: ['花为什么掉了？', 'Huā wèi shénme diào le?', 'Vì sao hoa rụng?'], options: [['风雨很大', 'fēngyǔ hěn dà', 'mưa to gió lớn'], ['天气太热', 'tiānqì tài rè', 'trời nóng quá'], ['没有人看', 'méiyǒu rén kàn', 'không ai ngắm']] },
        { q: ['梅花第几天又开了？', 'Méihuā dì jǐ tiān yòu kāi le?', 'Hoa mai nở lại vào ngày thứ mấy?'], options: [['第三天', 'dì sān tiān', 'ngày thứ ba'], ['第一天', 'dì yī tiān', 'ngày đầu tiên'], ['第十天', 'dì shí tiān', 'ngày thứ mười']] }
      ]
    },
    {
      title: ['重台分别', 'Chóngtái fēnbié', 'Chia tay ở Trùng Đài'], cover: 'nm-tower',
      shots: [
        lu('北边要打仗。送个姑娘，就不打了。', 'Běibian yào dǎzhàng. Sòng gè gūniang, jiù bù dǎ le.', 'Phía bắc sắp đánh nhau. Gửi một cô nương sang là yên.', { scene: 'nm-bloom', on: 'nm-lu:l:calm nm-chen:r:shock', music: 'sad' }),
        lu('陈小姐最漂亮，她去吧！', 'Chén xiǎojiě zuì piàoliang, tā qù ba!', 'Trần tiểu thư đẹp nhất, cho cô ấy đi!', { on: 'nm-lu:l:happy nm-yuan:r:shock' }),
        yuan('这么多男人，没有一个会打仗吗？', 'Zhème duō nánrén, méiyǒu yí gè huì dǎzhàng ma?', 'Bao nhiêu đàn ông mà không ai biết đánh giặc sao?', { on: 'nm-lu:l:shock nm-yuan:r:calm' }),
        lu('你……你……两天后就走！', 'Nǐ... nǐ... liǎng tiān hòu jiù zǒu!', 'Ngươi... ngươi... hai ngày nữa phải đi ngay!', { on: 'nm-lu:l:think nm-yuan:r:calm' }),
        chen('孩子，你们本来要结婚的……', 'Háizi, nǐmen běnlái yào jiéhūn de...', 'Các con ơi, đáng lẽ hai đứa sắp thành thân...', { on: 'nm-ngoc:l:sad nm-chen:r:sad' }),
        sheng('姐姐！我和梅大哥送你去！', 'Jiějie! Wǒ hé Méi dàgē sòng nǐ qù!', 'Chị ơi! Em với anh Mai đi tiễn chị!', { on: 'nm-yuan:l:sad nm-sheng:r:calm' }),
        n('他们走了很远，到了重台。', 'Tāmen zǒu le hěn yuǎn, dào le Chóngtái.', 'Họ đi rất xa rồi đến Trùng Đài.', { scene: 'nm-tower', on: 'nm-ngoc:l:sad nm-yuan-do:r:sad' }),
        verse('Bắc, Nam ai kéo đôi đàng,', 'Ải quan ai khéo chia đường biệt ly.'),
        sheng('风真大！我……我去看看马。', 'Fēng zhēn dà! Wǒ... wǒ qù kànkan mǎ.', 'Gió to thật! Em... em đi xem mấy con ngựa đây.', { on: 'nm-ngoc:l:think nm-sheng:r:happy' }),
        yuanDo('站在这儿，还能看见家。', 'Zhàn zài zhèr, hái néng kànjiàn jiā.', 'Đứng ở đây vẫn còn nhìn thấy quê nhà.', { on: 'nm-ngoc:l:sad nm-yuan-do:r:sad' }),
        ngoc('杏元，我不会和别人结婚。', 'Xìngyuán, wǒ bú huì hé biérén jiéhūn.', 'Hạnh Nguyên, ta sẽ không cưới ai khác.', { on: 'nm-ngoc:l:calm nm-yuan-do:r:sad' }),
        yuanDo('这个给你。看见它，就是看见我。', 'Zhège gěi nǐ. Kànjiàn tā, jiù shì kànjiàn wǒ.', 'Cây trâm này tặng chàng. Thấy nó cũng như thấy em.', { on: 'nm-ngoc:l:sad nm-yuan-do:r:happy:play' }),
        verse('Rồi đây kẻ bắc, người nam,', 'Cành thoa xin tặng để làm của tin.', { on: 'nm-ngoc:l:sad:play nm-yuan-do:r:sad' }),
        ngoc('等我！我一定带你回家！', 'Děng wǒ! Wǒ yídìng dài nǐ huí jiā!', 'Đợi ta! Ta nhất định đưa nàng về nhà!', { on: 'nm-ngoc:l:sad:play nm-yuan-do:r:happy' }),
        poem(['昭君拂玉鞍，', '上马啼红颊。'], ['Zhāojūn fú yù ān,', 'shàng mǎ tí hóng jiá.'], 'Chiêu Quân khẽ phủi yên ngọc, lên ngựa mà má hồng đẫm lệ.', { on: 'nm-yuan-do:c:sad' }),
        n('晚上，她走到一座高山上。风来了！', 'Wǎnshang, tā zǒudào yí zuò gāoshān shang. Fēng lái le!', 'Đêm đến, nàng lên một ngọn núi cao. Gió nổi lên rồi!', { scene: 'nm-cliff', on: 'nm-yuan-do:c:shock', sfx: 'thunder' })
      ],
      quiz: [
        { q: ['卢杞要送谁去北边？', 'Lú Qǐ yào sòng shéi qù běibian?', 'Lư Kỷ muốn đưa ai lên phía bắc?'], options: [['陈杏元', 'Chén Xìngyuán', 'Trần Hạnh Nguyên'], ['陈春生', 'Chén Chūnshēng', 'Trần Xuân Sinh'], ['他的女儿', "tā de nǚ'ér", 'con gái hắn']] },
        { q: ['春生去看什么？', 'Chūnshēng qù kàn shénme?', 'Xuân Sinh nói đi xem gì?'], options: [['马', 'mǎ', 'ngựa'], ['花', 'huā', 'hoa'], ['电影', 'diànyǐng', 'phim']] },
        { q: ['良玉说了什么？', 'Liángyù shuō le shénme?', 'Lương Ngọc đã nói gì?'], options: [['我一定带你回家', 'wǒ yídìng dài nǐ huí jiā', 'ta nhất định đưa nàng về nhà'], ['我不认识你', 'wǒ bú rènshi nǐ', 'ta không quen nàng'], ['我饿了', 'wǒ è le', 'ta đói rồi']] }
      ]
    },
    {
      title: ['昭君来了', 'Zhāojūn lái le', 'Chiêu Quân hiển linh'], cover: 'nm-cliff',
      shots: [
        n('风太大了，杏元从山上掉下来了！', 'Fēng tài dà le, Xìngyuán cóng shān shang diào xiàlái le!', 'Gió to quá, Hạnh Nguyên rơi từ trên núi xuống!', { scene: 'nm-cliff', on: 'nm-yuan-do:c:shock', sfx: 'thunder', music: 'sad' }),
        verse('Ào ào tiếng gió lay rừng,', 'Giữa trời vũ giá vân đằng đem đi.', { on: 'nm-zhao:c:calm', sfx: 'magic', music: 'warm' }),
        zhao('别怕，我接住你了。我是王昭君。', 'Bié pà, wǒ jiēzhù nǐ le. Wǒ shì Wáng Zhāojūn.', 'Đừng sợ, ta đỡ được em rồi. Ta là Vương Chiêu Quân.', { on: 'nm-yuan-do:l:shock nm-zhao:r:happy' }),
        zhao('很久以前，我也走过这条路。', 'Hěn jiǔ yǐqián, wǒ yě zǒuguo zhè tiáo lù.', 'Rất lâu về trước, ta cũng từng đi con đường này.', { on: 'nm-yuan-do:l:calm nm-zhao:r:think' }),
        yuanDo('我还能见到良玉吗？', 'Wǒ hái néng jiàndào Liángyù ma?', 'Em còn gặp lại Lương Ngọc được không?', { on: 'nm-yuan-do:l:sad nm-zhao:r:calm' }),
        zhao('能！走，我送你回去！', 'Néng! Zǒu, wǒ sòng nǐ huíqù!', 'Được chứ! Đi nào, ta đưa em về!', { on: 'nm-yuan-do:l:happy nm-zhao:r:happy' }),
        n('一会儿，她就到了一个大花园。', 'Yíhuìr, tā jiù dào le yí gè dà huāyuán.', 'Chỉ một lát, nàng đã ở trong một khu vườn lớn.', { scene: 'nm-zou', night: true, on: 'nm-yuan-do:c:shock' }),
        zou('谁？你是人，还是狐狸？', 'Shéi? Nǐ shì rén, háishi húli?', 'Ai đó? Cô là người hay là cáo?', { on: 'nm-yuan-do:l:shock nm-zou:r:shock' }),
        yuanDo('我是人！我叫陈杏元。', 'Wǒ shì rén! Wǒ jiào Chén Xìngyuán.', 'Cháu là người mà! Cháu tên Trần Hạnh Nguyên.', { on: 'nm-yuan-do:l:calm nm-zou:r:shock' }),
        zou('好孩子，你做我的女儿吧！', "Hǎo háizi, nǐ zuò wǒ de nǚ'ér ba!", 'Bé ngoan, con làm con gái bác nhé!', { on: 'nm-yuan-do:l:happy nm-zou:r:happy' }),
        n('卢杞抓了陈东初，还要抓良玉和春生。', 'Lú Qǐ zhuā le Chén Dōngchū, hái yào zhuā Liángyù hé Chūnshēng.', 'Lư Kỷ bắt Trần Đông Sơ, còn muốn bắt cả Lương Ngọc và Xuân Sinh.', { scene: 'nm-river', night: true, on: 'nm-ngoc:l:shock nm-sheng:r:shock', music: 'sad' }),
        sheng('他们来了！我们分开跑！', 'Tāmen lái le! Wǒmen fēnkāi pǎo!', 'Chúng đến rồi! Mình chia nhau chạy đi!', { on: 'nm-ngoc:l:shock nm-sheng:r:calm', sfx: 'heart' }),
        ngoc('春生！春生！你在哪儿？', 'Chūnshēng! Chūnshēng! Nǐ zài nǎr?', 'Xuân Sinh! Xuân Sinh! Em ở đâu?', { on: 'nm-ngoc:c:sad' }),
        n('后来，良玉找到了工作，住在邹家。', 'Hòulái, Liángyù zhǎodào le gōngzuò, zhù zài Zōu jiā.', 'Về sau, Lương Ngọc tìm được việc, ở ngay nhà họ Châu.', { scene: 'nm-zou', on: 'nm-ngoc:l:calm nm-zou:r:happy', music: 'warm' }),
        verse('Càng đau đớn nỗi Hạnh Nguyên,', 'Nhớ câu thơ biệt ở trên trùng đài.', { night: true, on: 'nm-ngoc:c:sad:play', music: 'sad' }),
        n('两个人在一个家里，可是都不知道！', 'Liǎng gè rén zài yí gè jiā li, kěshì dōu bù zhīdào!', 'Hai người ở chung một nhà mà chẳng ai hay biết!', { on: 'nm-ngoc:l:sad:play nm-yuan:r:sad', sfx: 'heart' })
      ],
      quiz: [
        { q: ['谁救了杏元？', 'Shéi jiù le Xìngyuán?', 'Ai đã cứu Hạnh Nguyên?'], options: [['王昭君', 'Wáng Zhāojūn', 'Vương Chiêu Quân'], ['卢杞', 'Lú Qǐ', 'Lư Kỷ'], ['春生', 'Chūnshēng', 'Xuân Sinh']] },
        { q: ['邹夫人以为杏元是什么？', 'Zōu fūren yǐwéi Xìngyuán shì shénme?', 'Châu phu nhân tưởng Hạnh Nguyên là gì?'], options: [['狐狸', 'húli', 'con cáo'], ['小猫', 'xiǎo māo', 'mèo con'], ['老师', 'lǎoshī', 'cô giáo']] },
        { q: ['良玉后来住在哪儿？', 'Liángyù hòulái zhù zài nǎr?', 'Về sau Lương Ngọc ở đâu?'], options: [['邹家', 'Zōu jiā', 'nhà họ Châu'], ['山上', 'shān shang', 'trên núi'], ['船上', 'chuán shang', 'trên thuyền']] }
      ]
    },
    {
      title: ['两个病人', 'Liǎng gè bìngrén', 'Hai người ốm'], cover: 'nm-zou',
      shots: [
        ngoc('她送我的发钗呢？不见了！', 'Tā sòng wǒ de fàchāi ne? Bú jiàn le!', 'Cây trâm nàng tặng ta đâu? Mất rồi!', { scene: 'nm-zou', on: 'nm-ngoc:c:shock', music: 'sad', sfx: 'heart' }),
        zou('女儿，你看，这个真漂亮！', "Nǚ'ér, nǐ kàn, zhège zhēn piàoliang!", 'Con gái, xem này, cái này đẹp ghê!', { on: 'nm-yuan:l:calm nm-zou:r:happy:play' }),
        yuan('这是我的！他……他怎么了？', 'Zhè shì wǒ de! Tā... tā zěnme le?', 'Đây là của con! Chàng... chàng làm sao rồi?', { on: 'nm-yuan:l:shock:play nm-zou:r:shock' }),
        n('两个人都病了。一个在东，一个在西。', 'Liǎng gè rén dōu bìng le. Yí gè zài dōng, yí gè zài xī.', 'Cả hai cùng đổ bệnh. Người phòng đông, kẻ phòng tây.', { night: true, on: 'nm-yuan:l:sad nm-ngoc:r:sad' }),
        verse('Hai phòng bệnh cũng một đường,', 'Mê rồi lại tỉnh, mơ màng lăng nhăng.'),
        zou('一个看发钗哭，一个找发钗哭……啊！', 'Yí gè kàn fàchāi kū, yí gè zhǎo fàchāi kū... A!', 'Đứa nhìn trâm thì khóc, đứa tìm trâm cũng khóc... A!', { night: false, on: 'nm-zou:c:shock', sfx: 'ring', music: 'warm' }),
        zou('你们两个，都给我出来！', 'Nǐmen liǎng gè, dōu gěi wǒ chūlái!', 'Hai đứa, ra đây hết cho ta!', { on: 'nm-zou:c:happy' }),
        ngoc('杏元？！我在做梦吗？', 'Xìngyuán?! Wǒ zài zuòmèng ma?', 'Hạnh Nguyên?! Ta đang mơ sao?', { on: 'nm-yuan:l:shock nm-ngoc:r:shock' }),
        yuan('良玉！不是梦！真的是我！', 'Liángyù! Bú shì mèng! Zhēn de shì wǒ!', 'Lương Ngọc! Không phải mơ! Là em thật đây!', { on: 'nm-yuan:l:happy nm-ngoc:r:sad' }),
        verse('Rõ mười còn tưởng mơ màng,', 'Mừng mừng, tủi tủi, khóc than một hồi.', { on: 'nm-yuan:l:sad nm-ngoc:r:happy' }),
        zou('好了好了！不吃药了，吃饭！', 'Hǎo le hǎo le! Bù chī yào le, chīfàn!', 'Thôi thôi! Khỏi uống thuốc nữa, ăn cơm!', { on: 'nm-ngoc:l:happy nm-zou:r:happy' }),
        yuan('去考试吧！爸爸在等我们救他。', 'Qù kǎoshì ba! Bàba zài děng wǒmen jiù tā.', 'Chàng đi thi đi! Cha đang đợi chúng ta cứu.', { on: 'nm-yuan:l:calm nm-ngoc:r:calm' }),
        n('考试那天，有个人一直看着他。', 'Kǎoshì nà tiān, yǒu gè rén yìzhí kànzhe tā.', 'Hôm thi, có một người cứ nhìn chàng mãi.', { scene: 'nm-exam', on: 'nm-ngoc:l:think nm-sheng:r:shock', sfx: 'ring' }),
        sheng('梅大哥！是我！我吃了一年的鱼！', 'Méi dàgē! Shì wǒ! Wǒ chī le yì nián de yú!', 'Anh Mai! Em đây! Em ở nhờ nhà chài, ăn cá suốt một năm!', { on: 'nm-ngoc:l:happy nm-sheng:r:happy' }),
        poem(['春风得意马蹄疾，', '一日看尽长安花。'], ['Chūnfēng déyì mǎtí jí,', "yí rì kàn jìn Cháng'ān huā."], 'Gió xuân hớn hở vó ngựa bay, một ngày ngắm hết hoa Trường An.', { on: 'nm-trang:c:happy' }),
        n('良玉第一，春生第二！卢杞也来了……', 'Liángyù dì yī, Chūnshēng dì èr! Lú Qǐ yě lái le...', 'Lương Ngọc đỗ đầu, Xuân Sinh đỗ nhì! Lư Kỷ cũng đến...', { on: 'nm-sheng:l:shock nm-lu:r:happy', sfx: 'heart', music: 'sad' })
      ],
      quiz: [
        { q: ['什么东西不见了？', 'Shénme dōngxi bú jiàn le?', 'Vật gì bị mất?'], options: [['发钗', 'fàchāi', 'cây trâm'], ['书', 'shū', 'sách'], ['手机', 'shǒujī', 'điện thoại']] },
        { q: ['春生一年都吃什么？', 'Chūnshēng yì nián dōu chī shénme?', 'Xuân Sinh ăn gì suốt một năm?'], options: [['鱼', 'yú', 'cá'], ['面条', 'miàntiáo', 'mì sợi'], ['苹果', 'píngguǒ', 'táo']] },
        { q: ['谁考了第一？', 'Shéi kǎo le dì yī?', 'Ai thi đỗ đầu?'], options: [['良玉', 'Liángyù', 'Lương Ngọc'], ['春生', 'Chūnshēng', 'Xuân Sinh'], ['卢杞', 'Lú Qǐ', 'Lư Kỷ']] }
      ]
    },
    {
      title: ['回家看梅花', 'Huí jiā kàn méihuā', 'Về nhà ngắm hoa mai'], cover: 'nm-wedding',
      shots: [
        lu('春生，和我的女儿结婚吧！', "Chūnshēng, hé wǒ de nǚ'ér jiéhūn ba!", 'Xuân Sinh, cưới con gái ta đi!', { scene: 'nm-feast', on: 'nm-sheng:l:shock nm-lu:r:happy', music: 'sad' }),
        sheng('不行！我有喜欢的人了！', 'Bù xíng! Wǒ yǒu xǐhuan de rén le!', 'Không được! Tôi có người thương rồi!', { on: 'nm-sheng:l:calm nm-lu:r:shock' }),
        lu('不行？来人，抓住他！', 'Bù xíng? Lái rén, zhuāzhù tā!', 'Không được à? Người đâu, bắt lấy nó!', { on: 'nm-sheng:l:shock nm-lu:r:think', sfx: 'heart' }),
        n('学生们很生气。晚上，他们打了卢杞！', 'Xuéshengmen hěn shēngqì. Wǎnshang, tāmen dǎ le Lú Qǐ!', 'Đám học trò nổi giận. Đêm ấy, họ cho Lư Kỷ một trận!', { scene: 'nm-exam', night: true, on: 'nm-lu2:c:shock', sfx: 'thunder', music: 'warm' }),
        verse('Mới hay nhất quỉ nhì ma,', 'Học trò đến bực thứ ba thực là.', { on: 'nm-lu2:c:sad' }),
        lu2('皇上！他们打我！好疼啊！', 'Huángshang! Tāmen dǎ wǒ! Hǎo téng a!', 'Bệ hạ ơi! Chúng nó đánh thần! Đau quá!', { scene: 'nm-court', on: 'nm-lu2:c:sad' }),
        n('皇帝问：他们为什么打你？', 'Huángdì wèn: Tāmen wèi shénme dǎ nǐ?', 'Vua hỏi: Vì sao họ đánh ngươi?', { on: 'nm-lu2:c:shock' }),
        trang('他害了很多好人！我是梅伯高的儿子！', 'Tā hài le hěn duō hǎorén! Wǒ shì Méi Bógāo de érzi!', 'Hắn hại bao người tốt! Tôi là con trai Mai Bá Cao!', { on: 'nm-trang:l:calm nm-lu2:r:shock', sfx: 'heart' }),
        n('皇帝明白了。卢杞再也不能害人了。', 'Huángdì míngbai le. Lú Qǐ zài yě bù néng hài rén le.', 'Vua đã hiểu ra. Lư Kỷ không còn hại ai được nữa.', { on: 'nm-trang:l:calm nm-lu2:r:sad' }),
        verse('Gian thần chưa chắc nẩy chồi,', 'Núi băng khi thấy mặt trời hẳn tan.', { on: 'nm-trang:c:calm' }),
        chen('女儿！我回来了！', "Nǚ'ér! Wǒ huílái le!", 'Con gái! Cha về rồi đây!', { scene: 'nm-garden', on: 'nm-yuan:l:shock nm-chen:r:happy' }),
        trang('爸爸，喜童，你们看见了吗？', 'Bàba, Xǐtóng, nǐmen kànjiàn le ma?', 'Cha ơi, Hỉ Đồng ơi, hai người có thấy không?', { on: 'nm-trang:c:sad' }),
        n('春天到了，良玉和杏元结婚了！', 'Chūntiān dào le, Liángyù hé Xìngyuán jiéhūn le!', 'Mùa xuân về, Lương Ngọc và Hạnh Nguyên thành thân!', { scene: 'nm-wedding', on: 'nm-trang:l:happy nm-dau:r:happy', sfx: 'magic' }),
        zou('两个病人，现在都好了！', 'Liǎng gè bìngrén, xiànzài dōu hǎo le!', 'Hai con bệnh nay khỏi cả rồi!', { on: 'nm-sheng:l:happy nm-zou:r:happy' }),
        sheng('今天吃什么？别吃鱼了！', 'Jīntiān chī shénme? Bié chī yú le!', 'Hôm nay ăn gì thế? Đừng ăn cá nữa nhé!', { on: 'nm-sheng:l:think nm-zou:r:happy' }),
        dau('花开了两次。我们不会再分开了。', 'Huā kāi le liǎng cì. Wǒmen bú huì zài fēnkāi le.', 'Hoa đã nở hai lần. Mình sẽ không xa nhau nữa.', { on: 'nm-trang:l:happy nm-dau:r:happy' })
      ],
      quiz: [
        { q: ['春生为什么说不行？', 'Chūnshēng wèi shénme shuō bù xíng?', 'Vì sao Xuân Sinh nói không được?'], options: [['他有喜欢的人了', 'tā yǒu xǐhuan de rén le', 'chàng có người thương rồi'], ['他没有钱', 'tā méiyǒu qián', 'chàng không có tiền'], ['他想睡觉', 'tā xiǎng shuìjiào', 'chàng muốn ngủ']] },
        { q: ['谁打了卢杞？', 'Shéi dǎ le Lú Qǐ?', 'Ai đánh Lư Kỷ?'], options: [['学生们', 'xuéshengmen', 'đám học trò'], ['皇帝', 'huángdì', 'nhà vua'], ['邹夫人', 'Zōu fūren', 'Châu phu nhân']] },
        { q: ['春生不想吃什么？', 'Chūnshēng bù xiǎng chī shénme?', 'Xuân Sinh không muốn ăn gì?'], options: [['鱼', 'yú', 'cá'], ['饭', 'fàn', 'cơm'], ['水果', 'shuǐguǒ', 'hoa quả']] }
      ]
    }
  ]
}

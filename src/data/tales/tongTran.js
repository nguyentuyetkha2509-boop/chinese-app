// Phim Tong Tran Cuc Hoa: ke lai truyen tho Nom khuyet danh bang tieng Trung de, 6 tap.
// Tho (verse) chi lay cau doi chieu duoc: Bui Thuc Phuoc (Truyen Nom khuyet danh, NXB Hoi nha van 2012), Tong tap van hoc Viet Nam tap 10,
// ban AB.217 qua bai cua Le Thi Huyen (2021), bai ve truyen Nom binh dan tren tap chi DHSP TPHCM, va ban luoc truyen o tongtran.com.
// Hai nguoi deu da truong thanh (nguyen tac con nho). Pho tuong bang che lam lay tu than tich den Tong Tran (Hung Yen), xu kien nhanh da co trong truyen.
// Bo doan cong chua nuoc Tan sang lam vo thu. Tong Tran co ba khoa hinh, Cuc Hoa hai khoa, chung mot giong.
// O canh tt-temple, night nghia la "da an het tuong".
import { say, verse } from './kit'

const n = say(undefined)
const [ngheo, trang, xin, cuc, det, me, dad, vua, princess, tan, dinh, cop, ma, thuc] =
  ['tt-ngheo', 'tt-trang', 'tt-xin', 'tt-cuc', 'tt-det', 'tt-me', 'tt-dad', 'tt-vua', 'tt-princess', 'tt-tan', 'tt-dinh', 'tt-cop', 'ma', 'thuc'].map(say)

export const TONG_TRAN = {
  key: 'tong-tran',
  title: ['宋珍和菊花', 'Sòng Zhēn hé Júhuā', 'Tống Trân Cúc Hoa'],
  hero: 'tt-det',
  poster: 'tt-hut',
  voices: {
    'tt-ngheo': 'boy', 'tt-trang': 'boy', 'tt-xin': 'boy', 'tt-cuc': 'woman', 'tt-det': 'woman', 'tt-me': 'granny', 'tt-dad': 'uncle', 'tt-vua': 'grandpa', 'tt-princess': 'girl',
    'tt-tan': 'man', 'tt-dinh': 'youngman', 'tt-cop': 'hero', ma: 'uncle', thuc: 'youngman'
  },
  cast: {
    'tt-ngheo': ['宋珍', 'Tống Trân'], 'tt-trang': ['宋珍', 'Tống Trân'], 'tt-xin': ['宋珍', 'Tống Trân'], 'tt-cuc': ['菊花', 'Cúc Hoa'], 'tt-det': ['菊花', 'Cúc Hoa'],
    'tt-me': ['妈妈', 'Mẹ Tống Trân'], 'tt-dad': ['爸爸', 'Trưởng giả'], 'tt-vua': ['国王', 'Nhà vua'], 'tt-princess': ['公主', 'Công chúa'], 'tt-tan': ['秦王', 'Vua Tần'],
    'tt-dinh': ['亭长', 'Đình trưởng'], 'tt-cop': ['老虎', 'Cọp'], ma: ['商人', 'Lái buôn'], thuc: ['客人', 'Người mất tiền']
  },
  episodes: [
    {
      title: ['门口的一碗米', 'Ménkǒu de yì wǎn mǐ', 'Bát gạo trước cổng'], cover: 'tt-gate',
      shots: [
        n('宋珍家很穷。他带着妈妈去要饭。', 'Sòng Zhēn jiā hěn qióng. Tā dàizhe māma qù yào fàn.', 'Nhà Tống Trân rất nghèo. Chàng dắt mẹ đi xin ăn.', { scene: 'tt-road', on: 'tt-ngheo:l:calm tt-me:r:sad', music: 'sad' }),
        me('孩子，我走不动了……', 'Háizi, wǒ zǒubudòng le...', 'Con ơi, mẹ đi hết nổi rồi...'),
        ngheo('妈妈，您坐一会儿。我去敲门。', 'Māma, nín zuò yíhuìr. Wǒ qù qiāo mén.', 'Mẹ ngồi nghỉ một lát. Để con đi gõ cửa.', { scene: 'tt-gate', on: 'tt-ngheo:l:think tt-me:r:sad', sfx: 'knock' }),
        ngheo('小姐，请给我妈妈一点儿饭吧。', 'Xiǎojiě, qǐng gěi wǒ māma yìdiǎnr fàn ba.', 'Thưa cô, xin cô cho mẹ tôi chút cơm.', { on: 'tt-ngheo:l:sad tt-cuc:r:shock', sfx: 'door' }),
        cuc('只给妈妈？你自己不饿吗？', 'Zhǐ gěi māma? Nǐ zìjǐ bú è ma?', 'Chỉ cho mẹ thôi à? Còn anh không đói sao?', { on: 'tt-ngheo:l:calm tt-cuc:r:think' }),
        ngheo('我不饿！我吃过了……前天吃的。', 'Wǒ bú è! Wǒ chīguo le... Qiántiān chī de.', 'Tôi không đói! Tôi ăn rồi mà... ăn hôm kia.', { on: 'tt-ngheo:l:happy tt-cuc:r:shock' }),
        verse('Giờ lâu tỏ mặt người hiền', 'Động lòng mới giở gót sen vào nhà', { on: 'tt-cuc:c:calm', music: 'warm' }),
        cuc('这碗米给你。快拿着！', 'Zhè wǎn mǐ gěi nǐ. Kuài názhe!', 'Bát gạo này cho anh. Cầm lấy mau!', { on: 'tt-ngheo:l:happy tt-cuc:r:happy:play' }),
        dad('菊花！那是我的米！', 'Júhuā! Nà shì wǒ de mǐ!', 'Cúc Hoa! Gạo đó là của tao!', { on: 'tt-cuc:l:shock:play tt-dad:r:shock', sfx: 'thunder', music: 'sad' }),
        cuc('爸爸，他是个好人。我喜欢他。', 'Bàba, tā shì gè hǎorén. Wǒ xǐhuan tā.', 'Cha ơi, anh ấy là người tốt. Con mến anh ấy.', { on: 'tt-cuc:l:calm tt-dad:r:think' }),
        verse('Con nay mộ đứa ăn mày,', 'Thôi tao cũng gả cho mày tiếc chi.', { on: 'tt-dad:c:think' }),
        dad('你跟他走吧！别再回来！', 'Nǐ gēn tā zǒu ba! Bié zài huílái!', 'Mày đi theo nó đi! Đừng có về nữa!', { on: 'tt-cuc:l:sad tt-dad:r:think', sfx: 'door' }),
        ngheo('小姐，我什么都没有。', 'Xiǎojiě, wǒ shénme dōu méiyǒu.', 'Cô ơi, tôi chẳng có gì cả.', { on: 'tt-ngheo:l:sad tt-cuc:r:sad' }),
        cuc('你有一颗好心。我跟你走！', 'Nǐ yǒu yì kē hǎoxīn. Wǒ gēn nǐ zǒu!', 'Anh có một tấm lòng tốt. Em đi với anh!', { on: 'tt-ngheo:l:shock tt-cuc:r:happy', music: 'warm' }),
        n('晚上，菊花第一次看见他的家……', 'Wǎnshang, Júhuā dì yī cì kànjiàn tā de jiā...', 'Tối đến, Cúc Hoa lần đầu nhìn thấy nhà chàng...', { scene: 'tt-hut', night: true, on: 'tt-cuc:c:shock', sfx: 'door' })
      ],
      quiz: [
        { q: ['宋珍为谁要饭？', 'Sòng Zhēn wèi shéi yào fàn?', 'Tống Trân xin cơm cho ai?'], options: [['为妈妈', 'wèi māma', 'cho mẹ'], ['为朋友', 'wèi péngyou', 'cho bạn'], ['为老师', 'wèi lǎoshī', 'cho thầy']] },
        { q: ['菊花给他什么？', 'Júhuā gěi tā shénme?', 'Cúc Hoa cho chàng cái gì?'], options: [['一碗米', 'yì wǎn mǐ', 'một bát gạo'], ['一本书', 'yì běn shū', 'một quyển sách'], ['一件衣服', 'yí jiàn yīfu', 'một cái áo']] },
        { q: ['爸爸让菊花做什么？', 'Bàba ràng Júhuā zuò shénme?', 'Người cha bắt Cúc Hoa làm gì?'], options: [['离开家', 'líkāi jiā', 'rời khỏi nhà'], ['去睡觉', 'qù shuìjiào', 'đi ngủ'], ['做饭', 'zuò fàn', 'nấu cơm']] }
      ]
    },
    {
      title: ['月亮下织布', 'Yuèliang xià zhī bù', 'Dệt vải dưới trăng'], cover: 'tt-hut',
      shots: [
        ngheo('对不起。下雨的时候，家里也下雨。', 'Duìbuqǐ. Xiàyǔ de shíhou, jiā li yě xiàyǔ.', 'Xin lỗi em. Hễ trời mưa thì trong nhà cũng mưa.', { scene: 'tt-hut', night: true, on: 'tt-ngheo:l:sad tt-cuc:r:shock', music: 'sad' }),
        cuc('那很好啊！洗手不用出门！', 'Nà hěn hǎo a! Xǐ shǒu búyòng chūmén!', 'Thế thì tốt quá! Rửa tay khỏi phải ra ngoài!', { on: 'tt-ngheo:l:shock tt-cuc:r:happy', music: 'warm' }),
        me('好孩子，今天你们就结婚吧！', 'Hǎo háizi, jīntiān nǐmen jiù jiéhūn ba!', 'Con ngoan, hôm nay hai đứa làm lễ cưới luôn nhé!', { on: 'tt-cuc:l:happy tt-me:r:happy' }),
        n('从那天起，菊花每天晚上织布。', 'Cóng nà tiān qǐ, Júhuā měi tiān wǎnshang zhī bù.', 'Từ hôm đó, đêm nào Cúc Hoa cũng ngồi dệt vải.', { on: 'tt-det:c:calm:play' }),
        det('我织布，你看书。以后你去考试！', 'Wǒ zhī bù, nǐ kàn shū. Yǐhòu nǐ qù kǎoshì!', 'Em dệt vải, chàng đọc sách. Sau này chàng đi thi!', { on: 'tt-ngheo:l:calm tt-det:r:happy:play' }),
        ngheo('可是，请老师要很多钱。', 'Kěshì, qǐng lǎoshī yào hěn duō qián.', 'Nhưng mời thầy dạy tốn nhiều tiền lắm.', { on: 'tt-ngheo:l:sad tt-det:r:think' }),
        det('别担心，我有妈妈给的金子！', 'Bié dānxīn, wǒ yǒu māma gěi de jīnzi!', 'Chàng đừng lo, em có vàng mẹ em cho!', { on: 'tt-ngheo:l:shock tt-det:r:happy' }),
        verse('Một ngày ba bữa chẳng rời,', 'Nuôi thầy, nuôi mẹ lại nuôi cả chồng.', { on: 'tt-det:c:calm:play' }),
        n('一天，宋珍看见菊花的碗是空的。', 'Yì tiān, Sòng Zhēn kànjiàn Júhuā de wǎn shì kōng de.', 'Một hôm, Tống Trân thấy bát của Cúc Hoa trống không.', { night: false, on: 'tt-ngheo:l:shock tt-det:r:calm', music: 'sad' }),
        ngheo('你怎么不吃饭？', 'Nǐ zěnme bù chī fàn?', 'Sao em không ăn cơm?', { on: 'tt-ngheo:l:sad tt-det:r:calm' }),
        det('我不饿！我吃过了……前天吃的。', 'Wǒ bú è! Wǒ chīguo le... Qiántiān chī de.', 'Em không đói! Em ăn rồi mà... ăn hôm kia.', { on: 'tt-ngheo:l:shock tt-det:r:happy' }),
        ngheo('这是我的话！来，我们一人一半。', 'Zhè shì wǒ de huà! Lái, wǒmen yì rén yí bàn.', 'Câu đó là của anh mà! Nào, mình mỗi người một nửa.', { on: 'tt-ngheo:l:happy tt-det:r:happy', music: 'warm' }),
        det('明天就考试了。别怕，你一定行！', 'Míngtiān jiù kǎoshì le. Bié pà, nǐ yídìng xíng!', 'Mai là thi rồi. Đừng sợ, chàng nhất định làm được!', { night: true, on: 'tt-ngheo:l:think tt-det:r:happy' }),
        verse('Một mai, có gặp rồng mây', 'Bảng vàng may được tỏ bày họ tên', { on: 'tt-ngheo:l:calm tt-det:r:calm' }),
        n('五千个人考试！第一名会是谁？', 'Wǔqiān gè rén kǎoshì! Dì yī míng huì shì shéi?', 'Năm nghìn người đi thi! Ai sẽ đỗ đầu đây?', { scene: 'tt-exam', on: 'tt-ngheo:c:shock', sfx: 'heart' })
      ],
      quiz: [
        { q: ['菊花每天晚上做什么？', 'Júhuā měi tiān wǎnshang zuò shénme?', 'Mỗi tối Cúc Hoa làm gì?'], options: [['织布', 'zhī bù', 'dệt vải'], ['唱歌', 'chànggē', 'ca hát'], ['跳舞', 'tiàowǔ', 'nhảy múa']] },
        { q: ['菊花的碗里有什么？', 'Júhuā de wǎn li yǒu shénme?', 'Trong bát của Cúc Hoa có gì?'], options: [['什么都没有', 'shénme dōu méiyǒu', 'chẳng có gì'], ['很多肉', 'hěn duō ròu', 'nhiều thịt'], ['两个鸡蛋', 'liǎng gè jīdàn', 'hai quả trứng']] },
        { q: ['多少人去考试？', 'Duōshao rén qù kǎoshì?', 'Bao nhiêu người đi thi?'], options: [['五千个人', 'wǔqiān gè rén', 'năm nghìn người'], ['五个人', 'wǔ gè rén', 'năm người'], ['五十个人', 'wǔshí gè rén', 'năm mươi người']] }
      ]
    },
    {
      title: ['第一名', 'Dì yī míng', 'Trạng nguyên'], cover: 'tt-vinhquy',
      shots: [
        n('第一名是……宋珍！他是状元了！', 'Dì yī míng shì... Sòng Zhēn! Tā shì zhuàngyuan le!', 'Người đỗ đầu là... Tống Trân! Chàng là trạng nguyên rồi!', { scene: 'tt-exam', on: 'tt-trang:c:happy', music: 'warm', sfx: 'ring' }),
        vua('你真聪明！跟我女儿结婚吧！', "Nǐ zhēn cōngming! Gēn wǒ nǚ'ér jiéhūn ba!", 'Khanh thông minh thật! Lấy con gái trẫm nhé!', { scene: 'tt-court', on: 'tt-trang:l:shock tt-vua:r:happy' }),
        princess('他很好看。爸爸，我同意！', 'Tā hěn hǎokàn. Bàba, wǒ tóngyì!', 'Chàng đẹp trai quá. Cha ơi, con đồng ý!', { on: 'tt-princess:l:happy tt-vua:r:happy' }),
        trang('谢谢国王。可是，我有妻子了。', 'Xièxie guówáng. Kěshì, wǒ yǒu qīzi le.', 'Tạ ơn bệ hạ. Nhưng thần đã có vợ rồi.', { on: 'tt-trang:l:calm tt-vua:r:shock' }),
        princess('什么？他不要我？', 'Shénme? Tā bú yào wǒ?', 'Cái gì? Chàng không cần ta ư?', { on: 'tt-princess:c:shock', sfx: 'thunder' }),
        trang('没有菊花，就没有今天的我。', 'Méiyǒu Júhuā, jiù méiyǒu jīntiān de wǒ.', 'Không có Cúc Hoa thì không có thần hôm nay.', { on: 'tt-trang:l:calm tt-princess:r:sad' }),
        n('宋珍骑着白马回家。真热闹！', 'Sòng Zhēn qízhe bái mǎ huí jiā. Zhēn rènao!', 'Tống Trân cưỡi ngựa trắng về nhà. Đông vui quá!', { scene: 'tt-vinhquy', on: 'tt-trang:l:happy', sfx: 'ring' }),
        me('你找谁啊？我儿子去考试了。', 'Nǐ zhǎo shéi a? Wǒ érzi qù kǎoshì le.', 'Cậu tìm ai? Con trai tôi đi thi rồi.', { on: 'tt-trang:l:shock tt-me:r:think' }),
        trang('妈妈，我就是您的儿子啊！', 'Māma, wǒ jiù shì nín de érzi a!', 'Mẹ ơi, con chính là con trai mẹ đây!', { on: 'tt-trang:l:happy tt-me:r:shock' }),
        det('你的帽子真大！能放一只鸡！', 'Nǐ de màozi zhēn dà! Néng fàng yì zhī jī!', 'Mũ chàng to thật! Nhét vừa một con gà!', { on: 'tt-trang:l:happy tt-det:r:happy' }),
        verse('Trước là sạch nợ bút nghiên', 'Sau là thiếp cũng được yên lòng này', { on: 'tt-trang:l:happy tt-det:r:happy' }),
        princess('爸爸，让他去很远的地方！', 'Bàba, ràng tā qù hěn yuǎn de dìfang!', 'Cha ơi, bắt chàng đi thật xa cho con!', { scene: 'tt-court', on: 'tt-princess:l:think tt-vua:r:sad', music: 'sad' }),
        verse('Ai ngờ chiếu vua cửu trùng', 'Bắt đi sứ sự mười đông sẽ về', { scene: 'tt-hut', on: 'tt-trang:c:sad' }),
        trang('我要去秦国，十年才能回来。', 'Wǒ yào qù Qínguó, shí nián cái néng huílái.', 'Ta phải sang nước Tần, mười năm mới được về.', { on: 'tt-trang:l:sad tt-det:r:shock', sfx: 'heart' }),
        det('十年，我也等你。你一定要回来！', 'Shí nián, wǒ yě děng nǐ. Nǐ yídìng yào huílái!', 'Mười năm em cũng đợi. Chàng nhất định phải về nhé!', { scene: 'tt-road', on: 'tt-trang:l:sad tt-det:r:sad' })
      ],
      quiz: [
        { q: ['考试的第一名是谁？', 'Kǎoshì de dì yī míng shì shéi?', 'Ai đỗ đầu kỳ thi?'], options: [['宋珍', 'Sòng Zhēn', 'Tống Trân'], ['国王', 'guówáng', 'nhà vua'], ['公主', 'gōngzhǔ', 'công chúa']] },
        { q: ['宋珍为什么不要公主？', 'Sòng Zhēn wèi shénme bú yào gōngzhǔ?', 'Vì sao Tống Trân không lấy công chúa?'], options: [['他有妻子了', 'tā yǒu qīzi le', 'chàng đã có vợ'], ['公主不好看', 'gōngzhǔ bù hǎokàn', 'công chúa không đẹp'], ['他很忙', 'tā hěn máng', 'chàng bận lắm']] },
        { q: ['宋珍要去秦国多少年？', 'Sòng Zhēn yào qù Qínguó duōshao nián?', 'Tống Trân phải sang nước Tần bao nhiêu năm?'], options: [['十年', 'shí nián', 'mười năm'], ['一年', 'yì nián', 'một năm'], ['两年', 'liǎng nián', 'hai năm']] }
      ]
    },
    {
      title: ['甜甜的佛像', 'Tiántián de fóxiàng', 'Pho tượng ngọt'], cover: 'tt-temple',
      shots: [
        tan('你们国家那么小，你能做什么？', 'Nǐmen guójiā nàme xiǎo, nǐ néng zuò shénme?', 'Nước ngươi bé tí thế, ngươi làm được trò gì?', { scene: 'tt-qin', on: 'tt-trang:l:calm tt-tan:r:think', music: 'sad' }),
        tan('去庙里住一百天吧！没有饭！', 'Qù miào li zhù yìbǎi tiān ba! Méiyǒu fàn!', 'Vào chùa ở một trăm ngày đi! Không có cơm đâu!', { on: 'tt-trang:l:shock tt-tan:r:happy' }),
        n('门关了。庙里只有水和佛像。', 'Mén guān le. Miào li zhǐ yǒu shuǐ hé fóxiàng.', 'Cửa đóng lại. Trong chùa chỉ có nước và tượng Phật.', { scene: 'tt-temple', on: 'tt-trang:l:shock', sfx: 'door' }),
        trang('有水喝，就一定有吃的……', 'Yǒu shuǐ hē, jiù yídìng yǒu chī de...', 'Đã có nước uống thì ắt phải có cái ăn...', { on: 'tt-trang:l:think' }),
        trang('啊！这个佛像是米糕做的！', 'A! Zhège fóxiàng shì mǐgāo zuò de!', 'A! Pho tượng này làm bằng chè lam!', { on: 'tt-trang:l:happy', sfx: 'magic', music: 'warm' }),
        trang('对不起，今天我先吃一只手。', 'Duìbuqǐ, jīntiān wǒ xiān chī yì zhī shǒu.', 'Con xin lỗi ạ, hôm nay con xin ăn một bàn tay trước.'),
        tan('一百天了！你怎么胖了？佛像呢？', 'Yìbǎi tiān le! Nǐ zěnme pàng le? Fóxiàng ne?', 'Một trăm ngày rồi! Sao ngươi lại béo ra? Tượng đâu?', { night: true, on: 'tt-trang:l:happy tt-tan:r:shock', sfx: 'door' }),
        trang('在我肚子里。谢谢您，真好吃！', 'Zài wǒ dùzi li. Xièxie nín, zhēn hǎochī!', 'Trong bụng thần ạ. Tạ ơn bệ hạ, ngon thật!'),
        thuc('我在大树下借给他钱，他说没有！', 'Wǒ zài dà shù xià jiè gěi tā qián, tā shuō méiyǒu!', 'Tôi cho hắn mượn tiền dưới gốc đa, hắn chối là không có!', { scene: 'tt-qin', on: 'thuc:l:sad ma:r:calm' }),
        ma('什么大树？我没见过！', 'Shénme dà shù? Wǒ méi jiànguo!', 'Cây đa nào? Tôi chưa thấy bao giờ!', { on: 'thuc:l:shock ma:r:happy' }),
        trang('你去那棵树下，拿一根树枝来。', 'Nǐ qù nà kē shù xià, ná yì gēn shùzhī lái.', 'Anh ra gốc đa đó, bẻ một cành mang về đây.', { on: 'tt-trang:l:think thuc:r:calm' }),
        trang('他怎么还没回来？', 'Tā zěnme hái méi huílái?', 'Sao anh ta mãi chưa về nhỉ?', { on: 'tt-trang:l:think ma:r:calm' }),
        ma('那棵树很远，他还没到呢！', 'Nà kē shù hěn yuǎn, tā hái méi dào ne!', 'Cây đa đó xa lắm, hắn chưa tới nơi đâu!', { on: 'tt-trang:l:calm ma:r:happy' }),
        trang('你没见过，怎么知道很远？', 'Nǐ méi jiànguo, zěnme zhīdào hěn yuǎn?', 'Ngươi chưa thấy bao giờ, sao biết là xa?', { on: 'tt-trang:l:happy ma:r:shock', sfx: 'ring' }),
        tan('太聪明了！跟我女儿结婚吧！', "Tài cōngming le! Gēn wǒ nǚ'ér jiéhūn ba!", 'Thông minh quá! Lấy con gái trẫm nhé!', { on: 'tt-trang:l:shock tt-tan:r:happy' }),
        verse('Tôi là hàn sĩ học trò,', 'Tôi đâu dám sánh con vua ngọc lành.', { on: 'tt-trang:l:calm tt-tan:r:shock' })
      ],
      quiz: [
        { q: ['佛像是什么做的？', 'Fóxiàng shì shénme zuò de?', 'Pho tượng làm bằng gì?'], options: [['米糕', 'mǐgāo', 'chè lam'], ['木头', 'mùtou', 'gỗ'], ['金子', 'jīnzi', 'vàng']] },
        { q: ['一百天以后，宋珍怎么样了？', 'Yìbǎi tiān yǐhòu, Sòng Zhēn zěnmeyàng le?', 'Sau một trăm ngày, Tống Trân thế nào?'], options: [['他胖了', 'tā pàng le', 'chàng béo ra'], ['他病了', 'tā bìng le', 'chàng bị ốm'], ['他走了', 'tā zǒu le', 'chàng đi mất']] },
        { q: ['商人说错了什么？', 'Shāngrén shuōcuò le shénme?', 'Lái buôn lỡ lời câu gì?'], options: [['树很远', 'shù hěn yuǎn', 'cây ở xa lắm'], ['树很小', 'shù hěn xiǎo', 'cây nhỏ lắm'], ['树很贵', 'shù hěn guì', 'cây đắt lắm']] }
      ]
    },
    {
      title: ['老虎送信', 'Lǎohǔ sòng xìn', 'Cọp đưa thư'], cover: 'tt-forest',
      shots: [
        dad('七年了！他不回来了！你跟我回家！', 'Qī nián le! Tā bù huílái le! Nǐ gēn wǒ huí jiā!', 'Bảy năm rồi! Nó không về nữa đâu! Mày theo tao về nhà!', { scene: 'tt-hut', on: 'tt-det:l:shock tt-dad:r:think', music: 'sad' }),
        dinh('菊花，跟我结婚吧！我有三十头牛！', 'Júhuā, gēn wǒ jiéhūn ba! Wǒ yǒu sānshí tóu niú!', 'Cúc Hoa, lấy anh đi! Anh có ba mươi con trâu!', { scene: 'tt-gate', on: 'tt-det:l:shock tt-dinh:r:happy', music: 'warm' }),
        det('那你跟牛结婚吧！', 'Nà nǐ gēn niú jiéhūn ba!', 'Thế thì ông lấy trâu đi!', { on: 'tt-det:l:think tt-dinh:r:shock' }),
        dad('你不听话，她就去跟牛一起住！', 'Nǐ bù tīnghuà, tā jiù qù gēn niú yìqǐ zhù!', 'Mày không nghe lời thì bà ấy xuống ở chung với trâu!', { on: 'tt-me:l:sad tt-dad:r:think', sfx: 'thunder', music: 'sad' }),
        verse('Cơm thời để nuôi mẹ chồng,', 'Kính hiếu một lòng trời đất xét cho.', { scene: 'tt-shed', on: 'tt-det:l:sad tt-me:r:sad' }),
        det('妈妈，您先吃。我去找人送信。', 'Māma, nín xiān chī. Wǒ qù zhǎo rén sòng xìn.', 'Mẹ ăn trước đi ạ. Con đi tìm người đưa thư.', { on: 'tt-det:l:calm tt-me:r:calm' }),
        det('山这么高，谁能帮我送信？', 'Shān zhème gāo, shéi néng bāng wǒ sòng xìn?', 'Núi cao thế này, ai đưa thư giúp tôi được?', { scene: 'tt-forest', night: true, on: 'tt-det:c:sad' }),
        cop('我！我跑得最快！', 'Wǒ! Wǒ pǎo de zuì kuài!', 'Ta! Ta chạy nhanh nhất!', { on: 'tt-cop:c:happy', sfx: 'heart' }),
        det('老……老虎！你会说话？', 'Lǎo... lǎohǔ! Nǐ huì shuōhuà?', 'Cọ... cọp! Ông biết nói à?', { on: 'tt-det:l:shock tt-cop:r:calm' }),
        cop('会啊！我还会送信，不要钱！', 'Huì a! Wǒ hái huì sòng xìn, bú yào qián!', 'Biết chứ! Ta còn biết đưa thư nữa, không lấy tiền!', { on: 'tt-det:l:shock tt-cop:r:happy', music: 'warm' }),
        n('老虎跑过大山，跑过大河……', 'Lǎohǔ pǎoguò dà shān, pǎoguò dà hé...', 'Cọp chạy qua núi cao, chạy qua sông lớn...', { scene: 'tt-road', on: 'tt-cop:c:happy:play' }),
        tan('救命！老虎来了！', 'Jiùmìng! Lǎohǔ lái le!', 'Cứu với! Cọp đến!', { scene: 'tt-qin', on: 'tt-tan:l:shock tt-cop:r:calm:play', sfx: 'thunder' }),
        cop('你好！谁是宋珍？有你的信。', 'Nǐ hǎo! Shéi shì Sòng Zhēn? Yǒu nǐ de xìn.', 'Xin chào! Ai là Tống Trân? Anh có thư.', { on: 'tt-trang:l:shock tt-cop:r:happy:play' }),
        trang('是菊花的信！她还在等我！', 'Shì Júhuā de xìn! Tā hái zài děng wǒ!', 'Là thư của Cúc Hoa! Nàng vẫn đang đợi ta!', { on: 'tt-trang:c:sad:play' }),
        tan('你的妻子真好。快回家吧！', 'Nǐ de qīzi zhēn hǎo. Kuài huí jiā ba!', 'Vợ khanh tốt quá. Mau về nhà đi!', { on: 'tt-trang:l:happy tt-tan:r:sad' }),
        cop('快走！过几天，她就要结婚了！', 'Kuài zǒu! Guò jǐ tiān, tā jiù yào jiéhūn le!', 'Đi mau! Mấy ngày nữa nàng phải lấy chồng rồi!', { on: 'tt-trang:l:shock tt-cop:r:shock', sfx: 'heart', music: 'sad' })
      ],
      quiz: [
        { q: ['亭长有多少头牛？', 'Tíngzhǎng yǒu duōshao tóu niú?', 'Đình trưởng có bao nhiêu con trâu?'], options: [['三十头', 'sānshí tóu', 'ba mươi con'], ['三头', 'sān tóu', 'ba con'], ['一百头', 'yìbǎi tóu', 'một trăm con']] },
        { q: ['谁帮菊花送信？', 'Shéi bāng Júhuā sòng xìn?', 'Ai đưa thư giúp Cúc Hoa?'], options: [['老虎', 'lǎohǔ', 'con cọp'], ['爸爸', 'bàba', 'người cha'], ['公主', 'gōngzhǔ', 'công chúa']] },
        { q: ['老虎送信要多少钱？', 'Lǎohǔ sòng xìn yào duōshao qián?', 'Cọp đưa thư lấy bao nhiêu tiền?'], options: [['不要钱', 'bú yào qián', 'không lấy tiền'], ['十块钱', 'shí kuài qián', 'mười đồng'], ['很多钱', 'hěn duō qián', 'nhiều tiền']] }
      ]
    },
    {
      title: ['门口的客人', 'Ménkǒu de kèrén', 'Người khách trước cổng'], cover: 'tt-wedding',
      shots: [
        n('菊花今天要结婚。门口来了一个人。', 'Júhuā jīntiān yào jiéhūn. Ménkǒu lái le yí gè rén.', 'Hôm nay Cúc Hoa phải làm đám cưới. Trước cổng có một người đến.', { scene: 'tt-wedding', on: 'tt-xin:c:think', music: 'sad' }),
        xin('先生，我三天没吃饭了……', 'Xiānsheng, wǒ sān tiān méi chī fàn le...', 'Ông ơi, ba ngày nay tôi chưa ăn gì...', { on: 'tt-xin:l:sad:play tt-dad:r:think' }),
        dad('又是要饭的！去跟牛一起吃吧！', 'Yòu shì yào fàn de! Qù gēn niú yìqǐ chī ba!', 'Lại ăn mày! Xuống mà ăn chung với trâu!', { on: 'tt-xin:l:shock tt-dad:r:think' }),
        me('孩子，你饿吗？这半碗饭给你。', 'Háizi, nǐ è ma? Zhè bàn wǎn fàn gěi nǐ.', 'Con ơi, con đói à? Nửa bát cơm này cho con.', { scene: 'tt-shed', on: 'tt-xin:l:sad tt-me:r:happy:play' }),
        verse('Khó nghèo có mẹ có con,', 'Ít nhiều gạn sẻ vẹn tròn cho nhau', { on: 'tt-xin:l:sad tt-me:r:calm:play' }),
        xin('妈妈，是我！我回来了！', 'Māma, shì wǒ! Wǒ huílái le!', 'Mẹ ơi, con đây! Con về rồi!', { on: 'tt-xin:l:happy tt-me:r:shock', sfx: 'heart', music: 'warm' }),
        me('珍儿！别哭了，快去找菊花！', "Zhēn'ér! Bié kū le, kuài qù zhǎo Júhuā!", 'Trân ơi! Đừng khóc nữa, mau đi tìm Cúc Hoa!', { on: 'tt-xin:l:sad tt-me:r:happy' }),
        cuc('你饿了吧？这碗米给你。', 'Nǐ è le ba? Zhè wǎn mǐ gěi nǐ.', 'Chắc anh đói rồi? Bát gạo này cho anh.', { scene: 'tt-wedding', on: 'tt-xin:l:calm tt-cuc:r:sad:play' }),
        xin('小姐，你自己不饿吗？', 'Xiǎojiě, nǐ zìjǐ bú è ma?', 'Cô ơi, còn cô không đói sao?', { on: 'tt-xin:l:think tt-cuc:r:sad:play' }),
        cuc('我不饿，我吃过了……', 'Wǒ bú è, wǒ chīguo le...', 'Tôi không đói, tôi ăn rồi...', { on: 'tt-xin:l:calm tt-cuc:r:calm:play' }),
        xin('是前天吃的吧？', 'Shì qiántiān chī de ba?', 'Ăn hôm kia phải không?', { on: 'tt-xin:l:happy tt-cuc:r:shock', sfx: 'heart' }),
        cuc('宋珍！是你！你回来了！', 'Sòng Zhēn! Shì nǐ! Nǐ huílái le!', 'Tống Trân! Là chàng! Chàng về rồi!', { on: 'tt-xin:l:happy tt-cuc:r:happy' }),
        trang('我是宋珍，她是我的妻子！', 'Wǒ shì Sòng Zhēn, tā shì wǒ de qīzi!', 'Ta là Tống Trân, nàng là vợ ta!', { on: 'tt-trang:l:calm tt-dinh:r:shock', sfx: 'thunder' }),
        dinh('状元？那……我还是跟牛结婚吧！', 'Zhuàngyuan? Nà... wǒ háishi gēn niú jiéhūn ba!', 'Trạng nguyên á? Thế thì... thôi tôi lấy trâu vậy!', { on: 'tt-trang:l:happy tt-dinh:r:sad' }),
        dad('对不起，我错了。请原谅我！', 'Duìbuqǐ, wǒ cuò le. Qǐng yuánliàng wǒ!', 'Cha xin lỗi, cha sai rồi. Hãy tha thứ cho cha!', { on: 'tt-cuc:l:calm tt-dad:r:sad' }),
        verse('Vườn xuân cây phúc nở hoa,', 'Bút nghiên lại nối khôi khoa bảng rồng.', { scene: 'tt-vinhquy', on: 'tt-trang:l:happy tt-cuc:r:happy' })
      ],
      quiz: [
        { q: ['谁给宋珍半碗饭？', 'Shéi gěi Sòng Zhēn bàn wǎn fàn?', 'Ai cho Tống Trân nửa bát cơm?'], options: [['妈妈', 'māma', 'mẹ chàng'], ['亭长', 'tíngzhǎng', 'đình trưởng'], ['老虎', 'lǎohǔ', 'con cọp']] },
        { q: ['宋珍穿什么衣服来？', 'Sòng Zhēn chuān shénme yīfu lái?', 'Tống Trân mặc đồ gì đến?'], options: [['很旧的衣服', 'hěn jiù de yīfu', 'áo quần cũ rách'], ['红色的衣服', 'hóngsè de yīfu', 'áo quần màu đỏ'], ['国王的衣服', 'guówáng de yīfu', 'áo của vua']] },
        { q: ['亭长说他要跟谁结婚？', 'Tíngzhǎng shuō tā yào gēn shéi jiéhūn?', 'Đình trưởng nói sẽ cưới ai?'], options: [['牛', 'niú', 'con trâu'], ['公主', 'gōngzhǔ', 'công chúa'], ['菊花', 'Júhuā', 'Cúc Hoa']] }
      ]
    }
  ]
}

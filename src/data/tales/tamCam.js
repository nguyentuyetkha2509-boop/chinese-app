// Phim Tam Cam: ke nhe nhang cho moi lua tuoi. Bo doan tra thu, me con Cam xin loi roi di.
// Tam co ba khoa hinh (ao thuong, ao di hoi, ao hoang hau), them chim vang anh va khung cui, deu chung mot giong.
import { say, verse } from './kit'

const n = say(undefined)
const [tam, fest, bird, loom, cam, camq, mom, but, king, granny, fish, hen, sparrow] =
  ['tc-tam', 'tc-fest', 'tc-bird', 'tc-loom', 'tc-cam', 'tc-camq', 'tc-mom', 'tc-but', 'tc-king', 'tc-granny', 'tc-fish', 'tc-hen', 'tc-sparrow'].map(say)

export const TAM_CAM = {
  key: 'tam-cam',
  title: ['阿碎和阿糠', 'Ā Suì hé Ā Kāng', 'Tấm Cám'],
  hero: 'tc-fest',
  poster: 'tc-fair',
  cast: {
    'tc-tam': ['阿碎', 'Tấm'], 'tc-fest': ['阿碎', 'Tấm'], 'tc-queen': ['阿碎', 'Tấm'], 'tc-bird': ['小鸟', 'Vàng anh'], 'tc-loom': ['织布机', 'Khung cửi'],
    'tc-cam': ['阿糠', 'Cám'], 'tc-camq': ['阿糠', 'Cám'], 'tc-mom': ['妈妈', 'Dì ghẻ'], 'tc-but': ['神仙爷爷', 'Ông Bụt'], 'tc-king': ['国王', 'Nhà vua'],
    'tc-granny': ['奶奶', 'Bà lão'], 'tc-fish': ['小鱼', 'Cá bống'], 'tc-hen': ['小鸡', 'Gà'], 'tc-sparrow': ['小鸟', 'Chim sẻ']
  },
  voices: {
    'tc-tam': 'woman', 'tc-fest': 'woman', 'tc-queen': 'woman', 'tc-bird': 'woman', 'tc-loom': 'woman', 'tc-cam': 'girl', 'tc-camq': 'girl', 'tc-mom': 'lady', 'tc-but': 'grandpa',
    'tc-king': 'boy', 'tc-granny': 'granny', 'tc-fish': 'tiny', 'tc-hen': 'tot', 'tc-sparrow': 'kidgirl'
  },
  episodes: [
    {
      title: ['井里的小鱼', 'Jǐng li de xiǎo yú', 'Con cá trong giếng'], cover: 'tc-well',
      shots: [
        n('从前，有两个姐妹，阿碎和阿糠。', 'Cóngqián, yǒu liǎng gè jiěmèi, Ā Suì hé Ā Kāng.', 'Ngày xưa, có hai chị em tên là Tấm và Cám.', { scene: 'tc-field', on: 'tc-tam:l:happy tc-cam:r:happy', music: 'warm' }),
        mom('去抓小虾！谁抓得多，红衣服就给谁！', 'Qù zhuā xiǎo xiā! Shéi zhuā de duō, hóng yīfu jiù gěi shéi!', 'Đi bắt tép đi! Đứa nào bắt được nhiều thì được cái yếm đỏ!', { on: 'tc-mom:c:happy:play' }),
        tam('你看，我抓了这么多！', 'Nǐ kàn, wǒ zhuā le zhème duō!', 'Em xem này, chị bắt được bao nhiêu là tép!', { on: 'tc-tam:l:happy:play tc-cam:r:shock' }),
        cam('姐姐，你的头发很脏，快去洗洗！', 'Jiějie, nǐ de tóufa hěn zāng, kuài qù xǐxi!', 'Chị ơi, tóc chị lấm hết rồi, mau đi gội đi!', { on: 'tc-tam:l:shock:play tc-cam:r:happy' }),
        verse('Chị Tấm ơi, chị Tấm! Đầu chị lấm,', 'Chị hụp cho sâu, kẻo về dì mắng.'),
        cam('哈哈！这些小虾都是我的了！', 'Hāha! Zhèxiē xiǎo xiā dōu shì wǒ de le!', 'Ha ha! Chỗ tép này là của em hết!', { on: 'tc-cam:c:happy:play' }),
        tam('我的小虾呢？都没有了！', 'Wǒ de xiǎo xiā ne? Dōu méiyǒu le!', 'Tép của mình đâu? Mất hết rồi!', { on: 'tc-tam:c:sad', music: 'sad' }),
        but('孩子，你为什么哭？', 'Háizi, nǐ wèi shénme kū?', 'Làm sao con khóc?', { on: 'tc-tam:l:shock tc-but:r:calm', sfx: 'magic' }),
        but('别哭。你看，还有一条小鱼呢！', 'Bié kū. Nǐ kàn, hái yǒu yì tiáo xiǎo yú ne!', 'Đừng khóc nữa. Con xem, vẫn còn một con cá bống đấy!', { on: 'tc-tam:l:happy tc-but:r:happy', music: 'warm' }),
        but('把它放到井里，每天给它饭吃。', 'Bǎ tā fàng dào jǐng li, měi tiān gěi tā fàn chī.', 'Con thả nó xuống giếng, ngày ngày cho nó ăn cơm.'),
        verse('Bống bống bang bang, lên\u00a0ăn\u00a0cơm\u00a0vàng\u00a0cơm\u00a0bạc\u00a0nhà\u00a0ta,', 'Chớ ăn cơm hẩm cháo hoa nhà người.', { scene: 'tc-well', on: 'tc-tam:l:happy tc-fish:r:happy' }),
        fish('姐姐，我来了！你做的饭真好吃！', 'Jiějie, wǒ lái le! Nǐ zuò de fàn zhēn hǎochī!', 'Chị ơi, em đây! Cơm chị nấu ngon quá!'),
        n('可是，阿糠什么都看见了。', 'Kěshì, Ā Kāng shénme dōu kànjiàn le.', 'Nhưng Cám đã nhìn thấy hết.', { on: 'tc-cam:c:think', music: 'sad' }),
        mom('明天，你去很远的地方放牛！', 'Míngtiān, nǐ qù hěn yuǎn de dìfang fàng niú!', 'Mai con đi chăn trâu ở đồng xa nhé!', { scene: 'tc-yard', on: 'tc-tam:l:think tc-mom:r:happy' }),
        n('晚上，阿碎回来了。井里没有声音。', 'Wǎnshang, Ā Suì huílái le. Jǐng li méiyǒu shēngyīn.', 'Tối đến, Tấm trở về. Dưới giếng im ắng lạ thường.', { scene: 'tc-well', night: true, on: 'tc-tam:c:think' }),
        tam('小鱼？小鱼！你在哪儿？', 'Xiǎo yú? Xiǎo yú! Nǐ zài nǎr?', 'Bống ơi? Bống ơi! Em đâu rồi?', { on: 'tc-tam:c:shock', sfx: 'heart' })
      ],
      quiz: [
        { q: ['谁拿走了阿碎的小虾？', 'Shéi ná zǒu le Ā Suì de xiǎo xiā?', 'Ai đã lấy tép của Tấm?'], options: [['阿糠', 'Ā Kāng', 'Cám'], ['神仙爷爷', 'shénxiān yéye', 'ông Bụt'], ['小鱼', 'xiǎo yú', 'cá bống']] },
        { q: ['小鱼住在哪儿？', 'Xiǎo yú zhù zài nǎr?', 'Cá bống sống ở đâu?'], options: [['井里', 'jǐng li', 'trong giếng'], ['树上', 'shù shang', 'trên cây'], ['床下', 'chuáng xià', 'dưới gầm giường']] },
        { q: ['阿碎每天给小鱼什么？', 'Ā Suì měi tiān gěi xiǎo yú shénme?', 'Mỗi ngày Tấm cho cá bống cái gì?'], options: [['饭', 'fàn', 'cơm'], ['衣服', 'yīfu', 'quần áo'], ['钱', 'qián', 'tiền']] }
      ]
    },
    {
      title: ['一只新鞋', 'Yì zhī xīn xié', 'Chiếc hài xinh'], cover: 'tc-fair',
      shots: [
        but('小鱼不在了。找到它的骨头，放在床下。', 'Xiǎo yú bú zài le. Zhǎodào tā de gǔtou, fàng zài chuáng xià.', 'Bống không còn nữa. Con tìm xương nó, đem đặt dưới gầm giường.', { scene: 'tc-well', night: true, on: 'tc-tam:l:sad tc-but:r:calm', sfx: 'magic', music: 'sad' }),
        verse('Cục ta cục tác! Cho ta nắm thóc,', 'Ta bới xương cho.', { scene: 'tc-yard', on: 'tc-hen:c:happy', music: 'warm' }),
        hen('给我一点儿米，我帮你找！', 'Gěi wǒ yìdiǎnr mǐ, wǒ bāng nǐ zhǎo!', 'Cho em ít thóc, em tìm giúp chị!', { on: 'tc-tam:l:happy tc-hen:r:happy' }),
        n('春天到了，国王请大家去玩儿。', 'Chūntiān dào le, guówáng qǐng dàjiā qù wánr.', 'Xuân đến, nhà vua mở hội, mời mọi người đi chơi.', { on: 'tc-mom:l:happy tc-cam:r:happy' }),
        mom('你也想去？先把稻谷和大米分开！', 'Nǐ yě xiǎng qù? Xiān bǎ dàogǔ hé dàmǐ fēnkāi!', 'Con cũng muốn đi à? Nhặt riêng thóc với gạo ra đã!', { on: 'tc-tam:l:shock tc-mom:r:happy' }),
        tam('这么多！我去不了了……', 'Zhème duō! Wǒ qù bu liǎo le...', 'Nhiều thế này! Mình không đi hội được rồi...', { night: true, on: 'tc-tam:c:sad', music: 'sad' }),
        sparrow('姐姐别哭，我们来帮你！', 'Jiějie bié kū, wǒmen lái bāng nǐ!', 'Chị đừng khóc, chúng em đến giúp chị đây!', { on: 'tc-tam:l:happy tc-sparrow:r:happy', sfx: 'magic', music: 'warm' }),
        tam('都做完了！可是，我没有新衣服。', 'Dōu zuò wán le! Kěshì, wǒ méiyǒu xīn yīfu.', 'Xong hết rồi! Nhưng mình không có quần áo mới.', { on: 'tc-tam:l:think tc-sparrow:r:happy' }),
        n('床下有漂亮的衣服，还有一双新鞋！', 'Chuáng xià yǒu piàoliang de yīfu, hái yǒu yì shuāng xīn xié!', 'Dưới gầm giường có quần áo thật đẹp, lại có cả đôi hài mới!', { on: 'tc-jar:c:happy', sfx: 'magic' }),
        n('阿碎走得太快，一只鞋掉到水里了。', 'Ā Suì zǒu de tài kuài, yì zhī xié diào dào shuǐ li le.', 'Tấm đi vội quá, một chiếc hài rơi xuống nước.', { scene: 'tc-field', on: 'tc-shoe:c:happy' }),
        king('谁能穿这只鞋，我就和谁结婚！', 'Shéi néng chuān zhè zhī xié, wǒ jiù hé shéi jiéhūn!', 'Ai đi vừa chiếc hài này, ta sẽ cưới người ấy!', { scene: 'tc-fair', on: 'tc-king:c:happy:play' }),
        cam('我来！我来！……怎么穿不上？', 'Wǒ lái! Wǒ lái!... Zěnme chuān bu shàng?', 'Để tôi! Để tôi!... Sao xỏ mãi không vừa?', { on: 'tc-cam:l:shock tc-king:r:think:play' }),
        fest('我可以试试吗？', 'Wǒ kěyǐ shìshi ma?', 'Tôi thử được không ạ?', { on: 'tc-fest:l:calm tc-king:r:shock:play', sfx: 'heart' }),
        king('太好了！这是你的鞋！跟我走吧！', 'Tài hǎo le! Zhè shì nǐ de xié! Gēn wǒ zǒu ba!', 'Tốt quá! Đây là hài của nàng! Đi cùng ta nhé!', { on: 'tc-fest:l:happy tc-king:r:happy' }),
        n('阿碎做了王后，每天都很快乐。', 'Ā Suì zuò le wánghòu, měi tiān dōu hěn kuàilè.', 'Tấm trở thành hoàng hậu, ngày nào cũng vui vẻ.', { scene: 'tc-palace', on: 'tc-queen:l:happy tc-king:r:happy' }),
        mom('别着急，女儿。我有办法……', "Bié zháojí, nǚ'ér. Wǒ yǒu bànfǎ...", 'Đừng sốt ruột, con gái. Mẹ có cách rồi...', { scene: 'tc-yard', night: true, on: 'tc-cam:l:sad tc-mom:r:happy', music: 'sad', sfx: 'thunder' })
      ],
      quiz: [
        { q: ['谁帮阿碎分开稻谷和大米？', 'Shéi bāng Ā Suì fēnkāi dàogǔ hé dàmǐ?', 'Ai giúp Tấm nhặt thóc với gạo?'], options: [['小鸟', 'xiǎo niǎo', 'chim sẻ'], ['国王', 'guówáng', 'nhà vua'], ['阿糠', 'Ā Kāng', 'Cám']] },
        { q: ['什么掉到水里了？', 'Shénme diào dào shuǐ li le?', 'Cái gì rơi xuống nước?'], options: [['一只鞋', 'yì zhī xié', 'một chiếc hài'], ['一本书', 'yì běn shū', 'một quyển sách'], ['一件衣服', 'yí jiàn yīfu', 'một bộ quần áo']] },
        { q: ['谁能穿这只鞋？', 'Shéi néng chuān zhè zhī xié?', 'Ai đi vừa chiếc hài?'], options: [['阿碎', 'Ā Suì', 'Tấm'], ['阿糠', 'Ā Kāng', 'Cám'], ['妈妈', 'māma', 'dì ghẻ']] }
      ]
    },
    {
      title: ['果子里的姑娘', 'Guǒzi li de gūniang', 'Cô gái trong quả thị'], cover: 'tc-shop',
      shots: [
        n('那天，阿碎回家看妈妈，没有再回来。', 'Nà tiān, Ā Suì huí jiā kàn māma, méiyǒu zài huílái.', 'Hôm ấy Tấm về thăm nhà, rồi không trở lại nữa.', { scene: 'tc-yard', on: 'tc-queen:c:calm', music: 'sad' }),
        camq('姐姐不回来了。我做王后，好吗？', 'Jiějie bù huílái le. Wǒ zuò wánghòu, hǎo ma?', 'Chị em không về nữa đâu. Để em làm hoàng hậu, nhé?', { scene: 'tc-palace', on: 'tc-camq:l:happy tc-king:r:sad' }),
        bird('是我！我变成小鸟，来找你了！', 'Shì wǒ! Wǒ biànchéng xiǎo niǎo, lái zhǎo nǐ le!', 'Thiếp đây! Thiếp hóa thành chim, về tìm chàng đây!', { scene: 'tc-garden', on: 'tc-king:l:shock tc-bird:r:happy', sfx: 'magic', music: 'warm' }),
        verse('Vàng ảnh vàng anh, có phải vợ anh,', 'Chui vào tay áo.', { on: 'tc-king:l:happy tc-bird:r:happy' }),
        camq('又是姐姐？！走开！走开！', 'Yòu shì jiějie?! Zǒukāi! Zǒukāi!', 'Lại là chị à?! Đi đi! Đi đi!', { on: 'tc-camq:l:shock tc-bird:r:shock' }),
        n('小鸟不见了。那儿长出了两棵大树。', 'Xiǎo niǎo bú jiàn le. Nàr zhǎng chū le liǎng kē dà shù.', 'Chim biến mất. Chỗ ấy mọc lên hai cây xoan đào.', { on: 'tc-king:c:calm' }),
        n('阿糠用树做了一台织布机。', 'Ā Kāng yòng shù zuò le yì tái zhībùjī.', 'Cám lấy gỗ cây đóng một chiếc khung cửi.', { scene: 'tc-weave', on: 'tc-camq:r:happy', music: 'sad' }),
        loom('阿糠，阿糠，他是我的先生！', 'Ā Kāng, Ā Kāng, tā shì wǒ de xiānsheng!', 'Cám ơi, Cám ơi, chàng là chồng của chị!', { on: 'tc-camq:r:shock', sfx: 'thunder' }),
        n('在很远的地方，有一个香香的果子。', 'Zài hěn yuǎn de dìfang, yǒu yí gè xiāngxiāng de guǒzi.', 'Ở một nơi rất xa, có một quả thị thơm lừng.', { scene: 'tc-shop', on: 'tc-fruit:c:happy', music: 'warm' }),
        verse('Thị ơi thị rụng bị bà,', 'Bà để bà ngửi chứ bà không ăn.', { on: 'tc-granny:c:happy:play' }),
        granny('奇怪！谁每天给我做饭？', 'Qíguài! Shéi měi tiān gěi wǒ zuò fàn?', 'Lạ thật! Ai ngày nào cũng nấu cơm cho mình thế nhỉ?', { on: 'tc-granny:c:think' }),
        granny('是你！别走，做我的女儿吧！', "Shì nǐ! Bié zǒu, zuò wǒ de nǚ'ér ba!", 'Thì ra là con! Đừng đi, ở lại làm con gái bà nhé!', { on: 'tc-tam:l:shock tc-granny:r:happy', sfx: 'magic' }),
        king('这是谁做的？和阿碎做的一样！', 'Zhè shì shéi zuò de? Hé Ā Suì zuò de yíyàng!', 'Miếng trầu này ai têm? Giống hệt trầu Tấm têm!', { on: 'tc-betel:c:happy', sfx: 'heart' }),
        tam('是我。我一直在等你。', 'Shì wǒ. Wǒ yìzhí zài děng nǐ.', 'Là thiếp đây. Thiếp vẫn luôn đợi chàng.', { on: 'tc-tam:l:happy tc-king:r:shock' }),
        cam('姐姐，对不起！我们错了。', 'Jiějie, duìbuqǐ! Wǒmen cuò le.', 'Chị ơi, em xin lỗi! Mẹ con em sai rồi.', { scene: 'tc-yard', on: 'tc-cam:l:sad tc-mom:r:sad' }),
        n('她们走了。阿碎和国王永远在一起。', 'Tāmen zǒu le. Ā Suì hé guówáng yǒngyuǎn zài yìqǐ.', 'Hai mẹ con bỏ đi xa. Tấm và nhà vua mãi mãi bên nhau.', { scene: 'tc-palace', night: true, on: 'tc-queen:l:happy tc-king:r:happy' })
      ],
      quiz: [
        { q: ['阿碎先变成了什么？', 'Ā Suì xiān biànchéng le shénme?', 'Đầu tiên Tấm hóa thành gì?'], options: [['小鸟', 'xiǎo niǎo', 'con chim'], ['果子', 'guǒzi', 'quả thị'], ['小鱼', 'xiǎo yú', 'con cá']] },
        { q: ['谁每天给奶奶做饭？', 'Shéi měi tiān gěi nǎinai zuò fàn?', 'Ai ngày nào cũng nấu cơm cho bà lão?'], options: [['阿碎', 'Ā Suì', 'Tấm'], ['阿糠', 'Ā Kāng', 'Cám'], ['国王', 'guówáng', 'nhà vua']] },
        { q: ['最后，阿糠说什么？', 'Zuìhòu, Ā Kāng shuō shénme?', 'Cuối cùng, Cám nói gì?'], options: [['对不起', 'duìbuqǐ', 'xin lỗi'], ['谢谢', 'xièxie', 'cảm ơn'], ['你好', 'nǐ hǎo', 'xin chào']] }
      ]
    }
  ]
}

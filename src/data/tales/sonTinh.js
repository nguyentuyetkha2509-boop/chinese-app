// Phim Son Tinh Thuy Tinh, truyen thuyet Viet Nam. Luat soan ghi o dau file kieu.js.
// Tho trich: "Son Tinh, Thuy Tinh" cua Nguyen Nhuoc Phap va ca dao; chep dung, khong sua chu.
import { say, verse } from './kit'

const n = say(undefined)
const [son, thuy, mi, vua, hau, dan, voi, ga] = ['son', 'thuy', 'mi', 'vua', 'hau', 'dan', 'voi', 'ga'].map((k) => say(`st-${k}`))

export const SON_TINH = {
  key: 'son-tinh',
  title: ['山精和水精', 'Shānjīng hé Shuǐjīng', 'Sơn Tinh Thủy Tinh'],
  hero: 'st-son',
  poster: 'st-battle',
  voices: {
    'st-son': 'hero', 'st-thuy': 'man', 'st-mi': 'woman', 'st-vua': 'grandpa', 'st-hau': 'kidgirl', 'st-dan': 'uncle', 'st-voi': 'uncle', 'st-ga': 'tiny'
  },
  cast: {
    'st-son': ['山精', 'Sơn Tinh'], 'st-thuy': ['水精', 'Thủy Tinh'], 'st-mi': ['媚娘', 'Mị Nương'], 'st-vua': ['雄王', 'Vua Hùng'], 'st-hau': ['小妹', 'Bé hầu'],
    'st-dan': ['村里人', 'Bác nông dân'], 'st-voi': ['大象', 'Voi chín ngà'], 'st-ga': ['大公鸡', 'Gà chín cựa']
  },
  episodes: [
    {
      title: ['两个客人', 'Liǎng gè kèrén', 'Hai vị khách'], cover: 'st-mount',
      shots: [
        verse('Ngày xưa, khi rừng mây u ám,', 'Sông núi còn vang um tiếng thần,', { scene: 'st-palace', music: 'warm' }),
        n('雄王有一个漂亮的女儿，叫媚娘。', "Xióng Wáng yǒu yí gè piàoliang de nǚ'ér, jiào Mèiniáng.", 'Vua Hùng có một cô con gái xinh đẹp, tên là Mị Nương.', { on: 'st-vua:l:happy st-mi:r:happy' }),
        vua('女儿，你长大了。我给你找个好先生！', "Nǚ'ér, nǐ zhǎngdà le. Wǒ gěi nǐ zhǎo gè hǎo xiānsheng!", 'Con gái, con lớn rồi. Cha tìm cho con một tấm chồng tốt nhé!'),
        mi('好。可是，他要会做饭！', 'Hǎo. Kěshì, tā yào huì zuò fàn!', 'Vâng ạ. Nhưng chàng phải biết nấu cơm cơ!', { on: 'st-vua:l:calm st-mi:r:think' }),
        vua('你自己也不会做饭啊！', 'Nǐ zìjǐ yě bú huì zuò fàn a!', 'Chính con cũng có biết nấu cơm đâu!', { on: 'st-vua:l:shock st-mi:r:happy' }),
        hau('大王！来了两个人，很奇怪的人！', 'Dàwáng! Lái le liǎng gè rén, hěn qíguài de rén!', 'Tâu vua! Có hai người đến, lạ lắm ạ!', { on: 'st-vua:l:calm st-hau:r:shock', sfx: 'knock' }),
        son('我叫山精。那些大山，都是我的家！', 'Wǒ jiào Shānjīng. Nàxiē dà shān, dōu shì wǒ de jiā!', 'Ta là Sơn Tinh. Những ngọn núi lớn kia đều là nhà ta!', { on: 'st-son:c:happy' }),
        thuy('我叫水精。大海里，我最大！', 'Wǒ jiào Shuǐjīng. Dàhǎi li, wǒ zuì dà!', 'Ta là Thủy Tinh. Dưới biển cả, ta lớn nhất!', { on: 'st-thuy:c:calm' }),
        verse('Sơn Tinh có một mắt ở trán,', 'Thủy Tinh râu ria quăn xanh rì.', { on: 'st-son:l:calm st-thuy:r:calm' }),
        vua('你们会做什么？给我看看！', 'Nǐmen huì zuò shénme? Gěi wǒ kànkan!', 'Hai chàng biết làm gì? Cho ta xem nào!', { on: 'st-vua:c:think' }),
        son('大山，都过来！', 'Dà shān, dōu guòlái!', 'Núi ơi, lại cả đây!', { scene: 'st-mount', on: 'st-son:c:calm', sfx: 'magic' }),
        n('山真的走过来了！一个，两个，三个！', 'Shān zhēn de zǒu guòlái le! Yí gè, liǎng gè, sān gè!', 'Núi đi lại thật kìa! Một ngọn, hai ngọn, ba ngọn!', { on: '' }),
        thuy('现在看我的！风，来！雨，来！', 'Xiànzài kàn wǒ de! Fēng, lái! Yǔ, lái!', 'Giờ thì xem ta đây! Gió, đến! Mưa, đến!', { scene: 'st-storm', on: 'st-thuy:c:calm', sfx: 'thunder', music: 'sad' }),
        hau('别下了！我今天刚洗的衣服！', 'Bié xià le! Wǒ jīntiān gāng xǐ de yīfu!', 'Đừng mưa nữa! Quần áo em mới giặt hôm nay mà!', { on: 'st-hau:l:sad st-thuy:r:happy', sfx: 'rain' }),
        mi('爸爸，两个人都很厉害，怎么办？', 'Bàba, liǎng gè rén dōu hěn lìhai, zěnme bàn?', 'Cha ơi, cả hai đều giỏi quá, làm sao đây?', { scene: 'st-palace', night: true, on: 'st-vua:l:think st-mi:r:think' }),
        vua('我只有一个女儿……啊，我知道了！', "Wǒ zhǐ yǒu yí gè nǚ'ér... À, wǒ zhīdào le!", 'Ta chỉ có một cô con gái... A, ta biết rồi!', { on: 'st-vua:c:shock', sfx: 'heart' })
      ],
      quiz: [
        { q: ['媚娘是谁的女儿？', "Mèiniáng shì shéi de nǚ'ér?", 'Mị Nương là con gái ai?'], options: [['雄王', 'Xióng Wáng', 'Vua Hùng'], ['山精', 'Shānjīng', 'Sơn Tinh'], ['水精', 'Shuǐjīng', 'Thủy Tinh']] },
        { q: ['山精会做什么？', 'Shānjīng huì zuò shénme?', 'Sơn Tinh biết làm gì?'], options: [['让山走过来', 'ràng shān zǒu guòlái', 'bắt núi đi lại gần'], ['叫风和雨来', 'jiào fēng hé yǔ lái', 'gọi gió và mưa đến'], ['洗衣服', 'xǐ yīfu', 'giặt quần áo']] },
        { q: ['水精的家在哪儿？', 'Shuǐjīng de jiā zài nǎr?', 'Nhà của Thủy Tinh ở đâu?'], options: [['大海里', 'dàhǎi li', 'dưới biển'], ['山上', 'shān shang', 'trên núi'], ['学校里', 'xuéxiào li', 'trong trường học']] }
      ]
    },
    {
      title: ['谁先来？', 'Shéi xiān lái?', 'Ai đến trước?'], cover: 'st-dawn',
      shots: [
        vua('明天早上，谁先来，谁就是她的先生！', 'Míngtiān zǎoshang, shéi xiān lái, shéi jiù shì tā de xiānsheng!', 'Sáng mai, ai đến trước, người đó là chồng của con gái ta!', { scene: 'st-palace', night: true, on: 'st-vua:c:happy', music: 'warm' }),
        vua('礼物是：九颗牙的大象，九个爪子的鸡。', 'Lǐwù shì: jiǔ kē yá de dàxiàng, jiǔ gè zhuǎzi de jī.', 'Lễ vật là: voi chín ngà, gà chín cựa.', { on: 'st-vua:c:calm' }),
        vua('还有，九条红毛的马！', 'Hái yǒu, jiǔ tiáo hóng máo de mǎ!', 'Còn nữa, ngựa chín hồng mao!'),
        thuy('什么？海里没有大象！', 'Shénme? Hǎi li méiyǒu dàxiàng!', 'Cái gì? Dưới biển làm gì có voi!', { on: 'st-son:l:happy st-thuy:r:shock' }),
        hau('公主，大王更喜欢山精吧？', 'Gōngzhǔ, dàwáng gèng xǐhuan Shānjīng ba?', 'Công chúa ơi, vua thích Sơn Tinh hơn phải không?', { on: 'st-hau:l:happy st-mi:r:calm' }),
        mi('别说出去！我……我也是。', 'Bié shuō chūqù! Wǒ... Wǒ yě shì.', 'Đừng nói ra ngoài! Ta... ta cũng thế.', { on: 'st-hau:l:shock st-mi:r:happy' }),
        n('晚上，山精在山里找礼物。', 'Wǎnshang, Shānjīng zài shān li zhǎo lǐwù.', 'Đêm ấy, Sơn Tinh vào núi tìm lễ vật.', { scene: 'st-forest', on: 'st-son:c:think' }),
        son('大象，明天我结婚，你来吗？', 'Dàxiàng, míngtiān wǒ jiéhūn, nǐ lái ma?', 'Voi ơi, mai ta cưới vợ, ngươi đến không?', { on: 'st-son:l:happy st-voi:r:calm' }),
        voi('有好吃的吗？有，我就去！', 'Yǒu hǎochī de ma? Yǒu, wǒ jiù qù!', 'Có gì ngon không? Có là tôi đi!', { on: 'st-son:l:happy st-voi:r:happy' }),
        ga('先说好，我是礼物，不是菜！', 'Xiān shuō hǎo, wǒ shì lǐwù, bú shì cài!', 'Nói trước nhé, tôi là quà, không phải món ăn!', { on: 'st-son:l:shock st-ga:r:calm' }),
        thuy('鱼，鱼，还是鱼！马在哪儿？', 'Yú, yú, háishi yú! Mǎ zài nǎr?', 'Cá, cá, lại vẫn là cá! Ngựa ở đâu?', { scene: 'st-deep', on: 'st-thuy:c:shock', music: 'sad' }),
        n('天刚亮，山精就到了！', 'Tiān gāng liàng, Shānjīng jiù dào le!', 'Trời vừa sáng, Sơn Tinh đã đến!', { scene: 'st-dawn', on: 'st-son:l:happy st-ngua:r:happy', music: 'warm', sfx: 'ring' }),
        vua('你先来！我的女儿跟你走吧。', "Nǐ xiān lái! Wǒ de nǚ'ér gēn nǐ zǒu ba.", 'Con đến trước! Con gái ta sẽ đi cùng con.', { on: 'st-vua:l:happy st-son:r:happy' }),
        mi('爸爸，我会常常回来看您。', 'Bàba, wǒ huì chángcháng huílái kàn nín.', 'Cha ơi, con sẽ thường về thăm cha.', { on: 'st-vua:l:sad st-mi:r:sad' }),
        verse('Công cha như núi Thái Sơn,', 'Nghĩa mẹ như nước trong nguồn chảy ra.', { on: 'st-son:l:happy st-mi:r:happy' }),
        thuy('我来晚了？不！媚娘是我的！', 'Wǒ lái wǎn le? Bù! Mèiniáng shì wǒ de!', 'Ta đến muộn rồi ư? Không! Mị Nương là của ta!', { scene: 'st-storm', on: 'st-thuy:c:calm', sfx: 'thunder', music: 'sad' })
      ],
      quiz: [
        { q: ['雄王要什么？', 'Xióng Wáng yào shénme?', 'Vua Hùng đòi gì?'], options: [['大象、鸡和马', 'dàxiàng, jī hé mǎ', 'voi, gà và ngựa'], ['鱼', 'yú', 'cá'], ['很多钱', 'hěn duō qián', 'thật nhiều tiền']] },
        { q: ['谁先到？', 'Shéi xiān dào?', 'Ai đến trước?'], options: [['山精', 'Shānjīng', 'Sơn Tinh'], ['水精', 'Shuǐjīng', 'Thủy Tinh'], ['一起到', 'yìqǐ dào', 'đến cùng lúc']] },
        { q: ['大公鸡说什么？', 'Dà gōngjī shuō shénme?', 'Chú gà trống nói gì?'], options: [['我不是菜！', 'Wǒ bú shì cài!', 'Tôi không phải món ăn!'], ['我想睡觉！', 'Wǒ xiǎng shuìjiào!', 'Tôi muốn ngủ!'], ['我不想去！', 'Wǒ bù xiǎng qù!', 'Tôi không muốn đi!']] }
      ]
    },
    {
      title: ['水高，山更高', 'Shuǐ gāo, shān gèng gāo', 'Nước cao, núi càng cao'], cover: 'st-battle',
      shots: [
        n('水精很生气。大水来了！', 'Shuǐjīng hěn shēngqì. Dà shuǐ lái le!', 'Thủy Tinh nổi giận. Nước lớn dâng lên rồi!', { scene: 'st-battle', sfx: 'thunder', music: 'sad' }),
        thuy('大水，跟我上山！', 'Dà shuǐ, gēn wǒ shàng shān!', 'Nước lớn, theo ta lên núi!', { on: 'st-thuy:c:calm' }),
        mi('水这么高了！我们怎么办？', 'Shuǐ zhème gāo le! Wǒmen zěnme bàn?', 'Nước cao thế này rồi! Mình làm sao đây?', { on: 'st-son:l:calm st-mi:r:shock' }),
        son('别怕。水高，山更高！', 'Bié pà. Shuǐ gāo, shān gèng gāo!', 'Đừng sợ. Nước cao thì núi càng cao!', { on: 'st-son:l:happy st-mi:r:calm' }),
        son('大山，起来！再高一点儿！', 'Dà shān, qǐlái! Zài gāo yìdiǎnr!', 'Núi ơi, dâng lên! Cao thêm chút nữa!', { on: 'st-son:c:calm', sfx: 'magic' }),
        n('水高一米，山也高一米。', 'Shuǐ gāo yì mǐ, shān yě gāo yì mǐ.', 'Nước cao một thước, núi cũng cao một thước.', { on: '' }),
        dan('大家快来！我们一起帮山精！', 'Dàjiā kuài lái! Wǒmen yìqǐ bāng Shānjīng!', 'Bà con mau ra đây! Ta cùng giúp Sơn Tinh nào!', { scene: 'st-village', night: true, on: 'st-dan:c:calm', sfx: 'rain' }),
        verse('Một cây làm chẳng nên non,', 'Ba cây chụm lại nên hòn núi cao.'),
        mi('饭来了！这是我第一次做饭。', 'Fàn lái le! Zhè shì wǒ dì yī cì zuò fàn.', 'Cơm đến rồi đây! Lần đầu tiên ta nấu cơm đấy.', { on: 'st-dan:l:happy st-mi:r:happy', music: 'warm' }),
        dan('好……好吃！请给我点儿水。', 'Hǎo... Hǎochī! Qǐng gěi wǒ diǎnr shuǐ.', 'Ng... ngon lắm! Cho tôi xin ngụm nước.', { on: 'st-dan:l:shock st-mi:r:happy' }),
        n('打了很多天，水精没有力气了。', 'Dǎ le hěn duō tiān, Shuǐjīng méiyǒu lìqi le.', 'Đánh nhau nhiều ngày, Thủy Tinh cạn sức rồi.', { scene: 'st-battle', on: 'st-son:l:calm st-thuy:r:sad', music: 'sad' }),
        thuy('我累了，我走。可是，明年我再来！', 'Wǒ lèi le, wǒ zǒu. Kěshì, míngnián wǒ zài lái!', 'Ta mệt rồi, ta đi. Nhưng sang năm ta lại đến!', { on: 'st-son:l:happy st-thuy:r:calm' }),
        vua('女儿，水走了。我想你做的饭！', "Nǚ'ér, shuǐ zǒu le. Wǒ xiǎng nǐ zuò de fàn!", 'Con gái, nước rút rồi. Cha thèm cơm con nấu!', { scene: 'st-village', on: 'st-vua:l:happy st-mi:r:happy', music: 'warm' }),
        son('今天我做饭！你们都坐下。', 'Jīntiān wǒ zuò fàn! Nǐmen dōu zuòxià.', 'Hôm nay để con nấu! Mọi người ngồi cả đi.', { on: 'st-son:l:happy st-mi:r:shock' }),
        n('每年，大水还会来。可是，大家不怕了。', 'Měi nián, dà shuǐ hái huì lái. Kěshì, dàjiā bú pà le.', 'Năm nào nước lớn cũng về. Nhưng mọi người không còn sợ nữa.', { on: 'st-son:l:happy st-mi:r:happy' }),
        verse('Thủy Tinh năm năm dâng nước bể,', 'Đục núi hò reo đòi Mị Nương.')
      ],
      quiz: [
        { q: ['水高了，山怎么样？', 'Shuǐ gāo le, shān zěnmeyàng?', 'Nước dâng cao thì núi thế nào?'], options: [['山更高', 'shān gèng gāo', 'núi càng cao'], ['山走了', 'shān zǒu le', 'núi đi mất'], ['山小了', 'shān xiǎo le', 'núi nhỏ lại']] },
        { q: ['谁帮山精？', 'Shéi bāng Shānjīng?', 'Ai giúp Sơn Tinh?'], options: [['村里的人', 'cūn li de rén', 'dân làng'], ['大海里的鱼', 'dàhǎi li de yú', 'cá dưới biển'], ['水精', 'Shuǐjīng', 'Thủy Tinh']] },
        { q: ['水精什么时候再来？', 'Shuǐjīng shénme shíhou zài lái?', 'Bao giờ Thủy Tinh lại đến?'], options: [['明年', 'míngnián', 'sang năm'], ['今天晚上', 'jīntiān wǎnshang', 'tối nay'], ['他不来了', 'tā bù lái le', 'chàng không đến nữa']] }
      ]
    }
  ]
}

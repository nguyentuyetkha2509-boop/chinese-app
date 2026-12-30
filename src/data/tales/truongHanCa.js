// Phim Truong han ca: ke lai bai tho cua Bach Cu Di (het ban quyen) bang tieng Trung de, 3 tap.
// Tho (poem) doi chieu nguyen van voi Wikisource tieng Trung, doi sang chu gian the.
// Doan Ma Ngoi ke that nhe: nang o lai, khong di tiep nua. Khong ta, khong noi ro hon.
// Vua co hai khoa hinh (luc tre, luc gia), Quy Phi co ba (trong cung, an vai, tien nu), moi nguoi chung mot giong.
import { poem, say } from './kit'

const n = say(undefined)
const [vua, gia, phi, an, tien, cao, tuong, linh, dao, tieu] =
  ['th-vua', 'th-gia', 'th-phi', 'th-an', 'th-tien', 'th-cao', 'th-tuong', 'th-linh', 'th-dao', 'th-tieu'].map(say)

export const TRUONG_HAN_CA = {
  key: 'truong-han-ca',
  title: ['长恨歌', 'Cháng Hèn Gē', 'Trường hận ca'],
  hero: 'th-phi',
  poster: 'th-palace',
  voices: {
    'th-vua': 'hero', 'th-gia': 'hero', 'th-phi': 'woman', 'th-an': 'woman', 'th-tien': 'woman', 'th-cao': 'youngman', 'th-tuong': 'man',
    'th-linh': 'boy', 'th-dao': 'grandpa', 'th-tieu': 'kidgirl'
  },
  cast: {
    'th-vua': ['唐明皇', 'Đường Minh Hoàng'], 'th-gia': ['唐明皇', 'Đường Minh Hoàng'], 'th-phi': ['杨贵妃', 'Dương Quý Phi'], 'th-an': ['杨贵妃', 'Dương Quý Phi'],
    'th-tien': ['太真仙子', 'Tiên nữ Thái Chân'], 'th-cao': ['高力士', 'Cao Lực Sĩ'], 'th-tuong': ['将军', 'Tướng quân'], 'th-linh': ['士兵', 'Người lính'],
    'th-dao': ['道士', 'Đạo sĩ'], 'th-tieu': ['小仙女', 'Tiểu tiên nữ'], 'th-chim': ['比翼鸟', 'Chim liền cánh']
  },
  episodes: [
    {
      title: ['月亮下的舞', 'Yuèliang xià de wǔ', 'Điệu múa dưới trăng'], cover: 'th-feast',
      shots: [
        n('一千多年前，有一位皇帝，叫唐明皇。', 'Yìqiān duō nián qián, yǒu yí wèi huángdì, jiào Táng Mínghuáng.', 'Hơn một nghìn năm trước, có một vị vua tên là Đường Minh Hoàng.', { scene: 'th-palace', on: 'th-vua:c:calm', music: 'warm' }),
        cao('皇上，您看！那边来了一位姑娘！', 'Huángshang, nín kàn! Nàbiān lái le yí wèi gūniang!', 'Bệ hạ nhìn kìa! Đằng kia có một cô nương vừa đến!', { on: 'th-vua:l:think th-cao:r:happy' }),
        poem(['回眸一笑百媚生，', '六宫粉黛无颜色。'], ['Huí móu yí xiào bǎi mèi shēng,', 'liù gōng fěn dài wú yán sè.'], 'Nàng ngoảnh lại cười, trăm vẻ đẹp nở; bao người đẹp trong cung bỗng nhạt màu.', { on: 'th-phi:c:happy' }),
        vua('你……你叫什么名字？', 'Nǐ... Nǐ jiào shénme míngzi?', 'Nàng... nàng tên là gì?', { on: 'th-vua:l:shock th-phi:r:happy', sfx: 'heart' }),
        phi('我姓杨。皇上，您的帽子没戴好！', 'Wǒ xìng Yáng. Huángshang, nín de màozi méi dàihǎo!', 'Thiếp họ Dương. Bệ hạ ơi, mũ của người đội lệch rồi!', { on: 'th-vua:l:shock th-phi:r:happy' }),
        n('皇帝很爱她。大家都叫她杨贵妃。', 'Huángdì hěn ài tā. Dàjiā dōu jiào tā Yáng Guìfēi.', 'Vua yêu nàng lắm. Mọi người gọi nàng là Dương Quý Phi.', { on: 'th-vua:l:happy th-phi:r:happy' }),
        vua('这支舞真美！它叫什么？', 'Zhè zhī wǔ zhēn měi! Tā jiào shénme?', 'Điệu múa này đẹp quá! Nó tên là gì?', { scene: 'th-feast', on: 'th-vua:l:happy th-phi:r:happy:play' }),
        phi('它叫霓裳羽衣，是天上的舞。', 'Tā jiào Nícháng Yǔyī, shì tiānshàng de wǔ.', 'Đây là khúc Nghê Thường Vũ Y, điệu múa của cõi trời.', { on: 'th-phi:c:happy:play' }),
        phi('皇上，我想吃南方的荔枝！', 'Huángshang, wǒ xiǎng chī nánfāng de lìzhī!', 'Bệ hạ ơi, thiếp thèm vải thiều phương Nam!', { on: 'th-vua:l:happy th-phi:r:happy' }),
        linh('快让开！荔枝来了！一个也不能坏！', 'Kuài ràngkāi! Lìzhī lái le! Yí gè yě bù néng huài!', 'Tránh đường mau! Vải thiều đến đây! Không được hỏng quả nào!', { scene: 'th-road', on: 'th-linh:c:shock' }),
        cao('跑几千里路，就为了吃水果？', 'Pǎo jǐ qiān lǐ lù, jiù wèile chī shuǐguǒ?', 'Chạy mấy nghìn dặm, chỉ để ăn trái cây thôi sao?', { on: 'th-cao:l:shock th-linh:r:sad' }),
        linh('是啊，我的马比我还累！', 'Shì a, wǒ de mǎ bǐ wǒ hái lèi!', 'Vâng, con ngựa của tôi còn mệt hơn cả tôi!', { on: 'th-cao:l:happy th-linh:r:sad' }),
        an('真甜！皇上，您也吃一个！', 'Zhēn tián! Huángshang, nín yě chī yí gè!', 'Ngọt quá! Bệ hạ cũng ăn một quả đi!', { scene: 'th-palace', on: 'th-vua:l:happy th-an:r:happy' }),
        cao('皇上，大家都在等您上班呢！', 'Huángshang, dàjiā dōu zài děng nín shàngbān ne!', 'Bệ hạ ơi, cả triều đang đợi người đi làm đấy ạ!', { on: 'th-vua:l:shock th-cao:r:think' }),
        vua('明天吧，明天吧！今天我们听歌！', 'Míngtiān ba, míngtiān ba! Jīntiān wǒmen tīng gē!', 'Để mai, để mai! Hôm nay chúng ta nghe hát đã!', { on: 'th-vua:l:happy th-cao:r:sad' }),
        poem(['渔阳鼙鼓动地来，', '惊破霓裳羽衣曲。'], ['Yú yáng pí gǔ dòng dì lái,', 'jīng pò ní cháng yǔ yī qǔ.'], 'Trống trận Ngư Dương rung đất dội về, khúc Nghê Thường giật mình tan vỡ.', { scene: 'th-feast', on: 'th-phi:c:shock:play', sfx: 'thunder', music: 'sad' }),
        tuong('皇上，敌人来了！快离开长安！', "Huángshang, dírén lái le! Kuài líkāi Cháng'ān!", 'Bệ hạ, quân giặc đến rồi! Mau rời khỏi Trường An!', { on: 'th-vua:l:shock th-tuong:r:shock', sfx: 'heart' })
      ],
      quiz: [
        { q: ['贵妃想吃什么？', 'Guìfēi xiǎng chī shénme?', 'Quý Phi thèm ăn gì?'], options: [['荔枝', 'lìzhī', 'vải thiều'], ['苹果', 'píngguǒ', 'táo'], ['面条儿', 'miàntiáor', 'mì sợi']] },
        { q: ['谁送来了荔枝？', 'Shéi sònglái le lìzhī?', 'Ai mang vải thiều đến?'], options: [['一个骑马的士兵', 'yí gè qí mǎ de shìbīng', 'một người lính cưỡi ngựa'], ['高力士', 'Gāo Lìshì', 'Cao Lực Sĩ'], ['皇帝', 'huángdì', 'nhà vua']] },
        { q: ['为什么要快离开长安？', "Wèi shénme yào kuài líkāi Cháng'ān?", 'Vì sao phải mau rời Trường An?'], options: [['敌人来了', 'dírén lái le', 'quân giặc đến'], ['天气太热了', 'tiānqì tài rè le', 'trời nóng quá'], ['他们想去玩儿', 'tāmen xiǎng qù wánr', 'họ muốn đi chơi']] }
      ]
    },
    {
      title: ['花还开着', 'Huā hái kāi zhe', 'Hoa vẫn nở'], cover: 'th-autumn',
      shots: [
        n('晚上，皇帝带着贵妃离开了长安。', "Wǎnshang, huángdì dài zhe Guìfēi líkāi le Cháng'ān.", 'Vua đưa Quý Phi rời Trường An ngay trong đêm.', { scene: 'th-road', night: true, on: 'th-vua:l:shock th-phi:r:shock', music: 'sad' }),
        phi('皇上，我们还能回家吗？', 'Huángshang, wǒmen hái néng huí jiā ma?', 'Bệ hạ ơi, mình còn về nhà được không?', { on: 'th-vua:l:calm th-phi:r:sad' }),
        n('走到马嵬坡，军队不走了。', 'Zǒudào Mǎwéi Pō, jūnduì bù zǒu le.', 'Đến dốc Mã Ngôi, quân lính không chịu đi nữa.', { on: 'th-tuong:c:calm', sfx: 'knock' }),
        tuong('皇上，大家又累又饿，都很生气！', 'Huángshang, dàjiā yòu lèi yòu è, dōu hěn shēngqì!', 'Bệ hạ, ai cũng vừa mệt vừa đói, đều đang tức giận!', { on: 'th-vua:l:shock th-tuong:r:think' }),
        tuong('他们说，贵妃不离开，就不走！', 'Tāmen shuō, Guìfēi bù líkāi, jiù bù zǒu!', 'Họ nói, Quý Phi chưa rời đi thì họ không đi!', { on: 'th-vua:l:shock th-tuong:r:sad', sfx: 'heart' }),
        vua('不行！我不能没有她！', 'Bù xíng! Wǒ bù néng méiyǒu tā!', 'Không được! Ta không thể thiếu nàng!', { on: 'th-vua:l:sad th-tuong:r:sad' }),
        phi('皇上，我留下吧。您带大家走。', 'Huángshang, wǒ liúxià ba. Nín dài dàjiā zǒu.', 'Bệ hạ, để thiếp ở lại. Người đưa mọi người đi đi.', { on: 'th-vua:l:shock th-phi:r:calm' }),
        vua('你忘了吗？我们说好一直在一起！', 'Nǐ wàng le ma? Wǒmen shuōhǎo yìzhí zài yìqǐ!', 'Nàng quên rồi sao? Mình đã hẹn mãi mãi bên nhau!', { on: 'th-vua:l:sad th-phi:r:sad' }),
        phi('我没忘。看见花开，您就想我吧。', 'Wǒ méi wàng. Kànjiàn huā kāi, nín jiù xiǎng wǒ ba.', 'Thiếp không quên. Khi thấy hoa nở, người hãy nhớ đến thiếp.', { on: 'th-vua:l:sad th-phi:r:happy' }),
        n('从那天起，贵妃没有再往前走。', 'Cóng nà tiān qǐ, Guìfēi méiyǒu zài wǎng qián zǒu.', 'Từ hôm ấy, nàng không đi tiếp nữa.', { on: 'th-vua:c:sad' }),
        n('后来，皇帝回来了。他老了很多。', 'Hòulái, huángdì huílái le. Tā lǎo le hěn duō.', 'Về sau, nhà vua trở lại cung. Ông già đi nhiều.', { scene: 'th-autumn', on: 'th-gia:c:sad' }),
        gia('花还开着，你怎么不在了？', 'Huā hái kāi zhe, nǐ zěnme bú zài le?', 'Hoa vẫn còn nở, sao nàng không còn ở đây?'),
        poem(['芙蓉如面柳如眉，', '对此如何不泪垂。'], ['Fú róng rú miàn liǔ rú méi,', 'duì cǐ rú hé bú lèi chuí.'], 'Hoa sen như gương mặt, lá liễu như nét mày; nhìn cảnh ấy, sao không rơi lệ.'),
        cao('皇上，荔枝来了，您吃一个吧。', 'Huángshang, lìzhī lái le, nín chī yí gè ba.', 'Bệ hạ, có vải thiều đây, người ăn một quả nhé.', { on: 'th-gia:l:sad th-cao:r:sad' }),
        gia('她不在，荔枝也不甜了。', 'Tā bú zài, lìzhī yě bù tián le.', 'Vắng nàng, vải thiều cũng chẳng còn ngọt.'),
        poem(['夕殿萤飞思悄然，', '孤灯挑尽未成眠。'], ['Xī diàn yíng fēi sī qiǎo rán,', 'gū dēng tiǎo jìn wèi chéng mián.'], 'Đom đóm bay trong điện tối, lòng lặng nhớ; ngọn đèn lẻ đã cạn mà chưa ngủ được.', { night: true, on: 'th-gia:c:sad' }),
        dao('皇上，别哭。我能帮您找到她！', 'Huángshang, bié kū. Wǒ néng bāng nín zhǎodào tā!', 'Bệ hạ đừng khóc. Bần đạo có thể giúp người tìm thấy nàng!', { on: 'th-gia:l:shock th-dao:r:happy', sfx: 'magic', music: 'warm' })
      ],
      quiz: [
        { q: ['军队为什么生气？', 'Jūnduì wèi shénme shēngqì?', 'Vì sao quân lính tức giận?'], options: [['又累又饿', 'yòu lèi yòu è', 'vừa mệt vừa đói'], ['没有马', 'méiyǒu mǎ', 'không có ngựa'], ['下雨了', 'xià yǔ le', 'trời mưa']] },
        { q: ['谁留下了？', 'Shéi liúxià le?', 'Ai đã ở lại?'], options: [['贵妃', 'Guìfēi', 'Quý Phi'], ['皇帝', 'huángdì', 'nhà vua'], ['将军', 'jiāngjūn', 'tướng quân']] },
        { q: ['皇帝为什么说荔枝不甜？', 'Huángdì wèi shénme shuō lìzhī bù tián?', 'Vì sao vua nói vải thiều không ngọt?'], options: [['他很想贵妃', 'tā hěn xiǎng Guìfēi', 'ông rất nhớ Quý Phi'], ['荔枝坏了', 'lìzhī huài le', 'vải bị hỏng'], ['他不饿', 'tā bú è', 'ông không đói']] }
      ]
    },
    {
      title: ['天上的两只鸟', 'Tiānshàng de liǎng zhī niǎo', 'Đôi chim trên trời'], cover: 'th-isle',
      shots: [
        dao('我先去天上找，再去地下找！', 'Wǒ xiān qù tiānshàng zhǎo, zài qù dìxià zhǎo!', 'Ta lên trời tìm trước, rồi xuống lòng đất tìm sau!', { scene: 'th-clouds', on: 'th-dao:c:happy:play', music: 'warm' }),
        poem(['上穷碧落下黄泉，', '两处茫茫皆不见。'], ['Shàng qióng bì luò xià huáng quán,', 'liǎng chù máng máng jiē bú jiàn.'], 'Trên tận trời xanh, dưới tận suối vàng, cả hai nơi mênh mang chẳng thấy nàng.', { on: 'th-dao:c:think:play' }),
        dao('天上没有，地下也没有。累死我了！', 'Tiānshàng méiyǒu, dìxià yě méiyǒu. Lèi sǐ wǒ le!', 'Trên trời không có, dưới đất cũng không. Mệt quá đi mất!', { on: 'th-dao:c:sad:play' }),
        poem(['忽闻海上有仙山，', '山在虚无缥缈间。'], ['Hū wén hǎi shàng yǒu xiān shān,', 'shān zài xū wú piāo miǎo jiān.'], 'Chợt nghe ngoài biển có núi tiên, núi ẩn hiện giữa khoảng mây mờ.', { scene: 'th-isle', on: '', sfx: 'magic' }),
        tieu('你是谁？这儿是仙山，不能进！', 'Nǐ shì shéi? Zhèr shì xiānshān, bù néng jìn!', 'Ông là ai? Đây là núi tiên, không được vào!', { on: 'th-dao:l:shock th-tieu:r:think' }),
        dao('小妹妹，杨贵妃在这儿吗？', 'Xiǎo mèimei, Yáng Guìfēi zài zhèr ma?', 'Cô bé ơi, Dương Quý Phi có ở đây không?', { on: 'th-dao:l:happy th-tieu:r:calm' }),
        tieu('别叫我小妹妹！我三百岁了！', 'Bié jiào wǒ xiǎo mèimei! Wǒ sānbǎi suì le!', 'Đừng gọi ta là cô bé! Ta ba trăm tuổi rồi!', { on: 'th-dao:l:shock th-tieu:r:think' }),
        tien('是谁从长安来？', "Shì shéi cóng Cháng'ān lái?", 'Ai từ Trường An đến vậy?', { on: 'th-tien:c:shock', sfx: 'heart', music: 'sad' }),
        dao('太真仙子，皇上每天都在想您。', 'Tàizhēn xiānzǐ, huángshang měi tiān dōu zài xiǎng nín.', 'Thưa tiên nữ Thái Chân, ngày nào nhà vua cũng nhớ nàng.', { on: 'th-dao:l:calm th-tien:r:sad' }),
        tien('他老了吗？他有没有好好儿吃饭？', 'Tā lǎo le ma? Tā yǒu méiyǒu hǎohāor chīfàn?', 'Chàng già đi chưa? Chàng có ăn uống tử tế không?', { on: 'th-dao:l:sad th-tien:r:sad' }),
        tien('请把这一半金钗带给他。', 'Qǐng bǎ zhè yíbàn jīnchāi dàigěi tā.', 'Xin mang nửa chiếc trâm vàng này về cho chàng.', { on: 'th-dao:l:calm th-tien:r:calm:play' }),
        tien('七月七日晚上，我们说过一句话。', 'Qī yuè qī rì wǎnshang, wǒmen shuōguo yí jù huà.', 'Đêm mồng bảy tháng bảy, chúng ta từng nói với nhau một lời.', { scene: 'th-tanabata', on: 'th-vua:l:happy th-phi:r:happy', music: 'warm' }),
        poem(['在天愿作比翼鸟，', '在地愿为连理枝。'], ['Zài tiān yuàn zuò bǐ yì niǎo,', 'zài dì yuàn wéi lián lǐ zhī.'], 'Trên trời nguyện làm chim liền cánh, dưới đất nguyện làm cây liền cành.'),
        gia('是她！这句话，只有我们知道！', 'Shì tā! Zhè jù huà, zhǐyǒu wǒmen zhīdào!', 'Đúng là nàng! Lời này chỉ hai chúng ta biết!', { scene: 'th-autumn', on: 'th-gia:l:happy:play th-dao:r:happy' }),
        gia('等我，我们一定会再见。', 'Děng wǒ, wǒmen yídìng huì zàijiàn.', 'Đợi ta, chúng ta nhất định sẽ gặp lại.', { on: 'th-gia:c:happy:play' }),
        poem(['天长地久有时尽，', '此恨绵绵无绝期。'], ['Tiān cháng dì jiǔ yǒu shí jìn,', 'cǐ hèn mián mián wú jué qī.'], 'Trời đất dài lâu rồi cũng có lúc hết, nỗi nhớ tiếc này mãi chẳng cùng.', { night: true, on: 'th-gia:c:sad:play', music: 'sad' }),
        n('天上，两只鸟一起飞，再也不分开。', 'Tiānshàng, liǎng zhī niǎo yìqǐ fēi, zài yě bù fēnkāi.', 'Trên trời, đôi chim bay bên nhau, chẳng bao giờ xa nữa.', { scene: 'th-clouds', night: true, on: 'th-chim:c:happy', music: 'warm', sfx: 'magic' })
      ],
      quiz: [
        { q: ['道士在哪儿找到了贵妃？', 'Dàoshì zài nǎr zhǎodào le Guìfēi?', 'Đạo sĩ tìm thấy Quý Phi ở đâu?'], options: [['海上的仙山', 'hǎi shàng de xiānshān', 'núi tiên trên biển'], ['天上', 'tiānshàng', 'trên trời'], ['地下', 'dìxià', 'dưới đất']] },
        { q: ['小仙女多大了？', 'Xiǎo xiānnǚ duō dà le?', 'Tiểu tiên nữ bao nhiêu tuổi?'], options: [['三百岁', 'sānbǎi suì', 'ba trăm tuổi'], ['十三岁', 'shísān suì', 'mười ba tuổi'], ['三十岁', 'sānshí suì', 'ba mươi tuổi']] },
        { q: ['仙子请道士带什么回去？', 'Xiānzǐ qǐng dàoshì dài shénme huíqù?', 'Tiên nữ nhờ đạo sĩ mang gì về?'], options: [['一半金钗', 'yíbàn jīnchāi', 'nửa chiếc trâm vàng'], ['一朵花', 'yì duǒ huā', 'một bông hoa'], ['一封信', 'yì fēng xìn', 'một lá thư']] }
      ]
    }
  ]
}

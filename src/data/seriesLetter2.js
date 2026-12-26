// Tap 4-6 cua "La thu cua ba", ket thuc phan 1. Luat soan ghi o dau series.js
const say = (who) => (hanzi, pinyin, meaning, more) => ({ who, line: [hanzi, pinyin, meaning], ...more })
const tell = say(null)
const me = say('me')
const granny = say('granny')
const dad = say('dad')
const yu = say('yu')
const chen = say('chen')
const bro = say('bro')
const aunt = say('aunt')

export const LETTER_LATE = [
  {
    title: ['奶奶在北京', 'Nǎinai zài Běijīng', 'Bà ở Bắc Kinh'], cover: 'square',
    beats: [
      chen('是谁的电话？', 'Shì shéi de diànhuà?', 'Điện thoại của ai vậy?', { scene: 'attic', on: 'chen', mood: 'think' }),
      {
        choice: [
          { line: ['是奶奶！她在北京！', 'Shì nǎinai! Tā zài Běijīng!', 'Là bà! Bà đang ở Bắc Kinh!'], set: 'honest', then: [
            chen('什么？她不在家，是去玩儿了？', 'Shénme? Tā bú zài jiā, shì qù wánr le?', 'Cái gì? Bà ấy không ở nhà là vì đi chơi à?', { mood: 'shock' }),
            me('对！她还不让我告诉您。', 'Duì! Tā hái bú ràng wǒ gàosu nín.', 'Đúng ạ! Bà còn không cho cháu nói với ông.')
          ] },
          { line: ['是我的朋友。', 'Shì wǒ de péngyou.', 'Là bạn cháu ạ.'], set: 'lied', then: [
            chen('你的朋友叫你“孩子”？', 'Nǐ de péngyou jiào nǐ “háizi”?', 'Bạn cháu mà gọi cháu là “cháu à”?', { mood: 'think' }),
            me('……好吧，是奶奶。她在北京。', '… Hǎo ba, shì nǎinai. Tā zài Běijīng.', '… Thôi được, là bà ạ. Bà đang ở Bắc Kinh.')
          ] }
        ]
      },
      chen('快走！我们去北京！', 'Kuài zǒu! Wǒmen qù Běijīng!', 'Đi mau! Chúng ta đến Bắc Kinh!', { mood: 'happy' }),
      tell('我们四个人坐上了火车。', 'Wǒmen sì gè rén zuòshàngle huǒchē.', 'Bốn người chúng tôi lên tàu hỏa.', { scene: 'train' }),
      yu('对不起。我爸爸不是坏人。', 'Duìbuqǐ. Wǒ bàba bú shì huàirén.', 'Xin lỗi bạn. Bố mình không phải người xấu.', { on: 'yu', mood: 'sad' }),
      yu('茶馆没有钱了，要关门了。', 'Cháguǎn méiyǒu qián le, yào guān mén le.', 'Quán trà hết tiền rồi, sắp phải đóng cửa.', { mood: 'sad' }),
      me('所以，他在找钱。', 'Suǒyǐ, tā zài zhǎo qián.', 'Cho nên bố bạn đi tìm tiền.'),
      tell('下午三点，我们到了北京！', 'Xiàwǔ sān diǎn, wǒmen dàole Běijīng!', 'Ba giờ chiều, chúng tôi đến Bắc Kinh!', { scene: 'square', sfx: 'magic' }),
      granny('喂？孩子，我看见你了！', 'Wéi? Háizi, wǒ kànjiàn nǐ le!', 'Alô? Cháu à, bà nhìn thấy cháu rồi!', { prop: 'call', sfx: 'ring' }),
      me('人太多了！您穿什么衣服？', 'Rén tài duō le! Nín chuān shénme yīfu?', 'Đông người quá! Bà mặc đồ gì ạ?'),
      granny('我穿红色的衣服，手里有花。', 'Wǒ chuān hóngsè de yīfu, shǒu li yǒu huā.', 'Bà mặc áo đỏ, trên tay có hoa.'),
      { find: 'lady3', prop: null, line: ['我穿红色的衣服，手里有花。', 'Wǒ chuān hóngsè de yīfu, shǒu li yǒu huā.', 'Bà mặc áo đỏ, trên tay có hoa.'] },
      me('奶奶！我来了！', 'Nǎinai! Wǒ lái le!', 'Bà ơi! Cháu đến rồi!'),
      aunt('你是谁？我不是你奶奶！', 'Nǐ shì shéi? Wǒ bú shì nǐ nǎinai!', 'Cậu là ai? Tôi có phải bà cậu đâu!', { on: 'aunt', mood: 'shock', sfx: 'thunder' }),
      me('对不起！我看错了！', 'Duìbuqǐ! Wǒ kàncuò le!', 'Xin lỗi! Cháu nhìn nhầm ạ!'),
      aunt('没关系。有人让我给你这个。', 'Méi guānxi. Yǒu rén ràng wǒ gěi nǐ zhège.', 'Không sao. Có người nhờ tôi đưa cậu cái này.', { mood: 'happy', prop: 'note' }),
      { order: ['今天晚上', '八点', '在长城', '见'], prop: 'note', line: ['今天晚上八点在长城见。', 'Jīntiān wǎnshang bā diǎn zài Chángchéng jiàn.', 'Tám giờ tối nay gặp ở Trường Thành.'] },
      yu('你看那边！奶奶在车上！', 'Nǐ kàn nàbiān! Nǎinai zài chē shang!', 'Bạn nhìn kìa! Bà ở trên xe!', { on: 'yu', prop: 'car', mood: 'shock', sfx: 'heart' }),
      me('她旁边的人……是老陈！', 'Tā pángbiān de rén… shì Lǎo Chén!', 'Người bên cạnh bà… là ông Trần!'),
      yu('不对。我爷爷在这儿！', 'Bú duì. Wǒ yéye zài zhèr!', 'Không đúng. Ông mình ở đây mà!', { prop: null, mood: 'shock', sfx: 'thunder' }),
      tell('那，车上的人是谁？', 'Nà, chē shang de rén shì shéi?', 'Vậy, người trên xe là ai?', { on: 'chen', mood: 'shock', sfx: 'heart' })
    ],
    words: [['穿', 'chuān', 'mặc'], ['红色', 'hóngsè', 'màu đỏ'], ['花', 'huā', 'hoa'], ['看见', 'kànjiàn', 'nhìn thấy'], ['晚上', 'wǎnshang', 'buổi tối'], ['见', 'jiàn', 'gặp']]
  },
  {
    title: ['两个老陈', 'Liǎng gè Lǎo Chén', 'Hai ông Trần'], cover: 'wall',
    beats: [
      tell('晚上八点，我们到了长城。', 'Wǎnshang bā diǎn, wǒmen dàole Chángchéng.', 'Tám giờ tối, chúng tôi đến Trường Thành.', { scene: 'wall' }),
      chen('这儿真冷。她在哪儿？', 'Zhèr zhēn lěng. Tā zài nǎr?', 'Ở đây lạnh thật. Bà ấy đâu?', { on: 'chen', mood: 'think' }),
      tell('前边有一个人！', 'Qiánbian yǒu yí gè rén!', 'Phía trước có một người!', { on: null, sfx: 'heart' }),
      {
        choice: [
          { line: ['你们等我，我去看看。', 'Nǐmen děng wǒ, wǒ qù kànkan.', 'Mọi người đợi nhé, cháu đi xem thử.'], set: 'alone', then: [
            bro('你好！想喝咖啡吗？', 'Nǐ hǎo! Xiǎng hē kāfēi ma?', 'Chào cháu! Uống cà phê không?', { on: 'bro', mood: 'happy' }),
            me('老陈？您怎么在这儿？', 'Lǎo Chén? Nín zěnme zài zhèr?', 'Ông Trần? Sao ông lại ở đây?'),
            bro('哈哈！你再看看！', 'Hāhā! Nǐ zài kànkan!', 'Ha ha! Cháu nhìn kỹ lại xem!')
          ] },
          { line: ['我们一起去吧！', 'Wǒmen yìqǐ qù ba!', 'Chúng ta cùng đi nhé!'], set: 'together', then: [
            yu('好，我走在你后边。', 'Hǎo, wǒ zǒu zài nǐ hòubian.', 'Được, mình đi sau bạn.', { on: 'yu', mood: 'sad' }),
            tell('灯关了！', 'Dēng guān le!', 'Đèn tắt phụt!', { on: null, dark: true, sfx: 'thunder' }),
            yu('爷爷？爷爷，你在哪儿？', 'Yéye? Yéye, nǐ zài nǎr?', 'Ông ơi? Ông ơi, ông đâu rồi?', { sfx: 'heart' })
          ] }
        ]
      },
      tell('灯开了。我看见两个老陈！', 'Dēng kāi le. Wǒ kànjiàn liǎng gè Lǎo Chén!', 'Đèn sáng. Tôi nhìn thấy hai ông Trần!', { scene: 'twins', sfx: 'thunder' }),
      bro('我是老陈！', 'Wǒ shì Lǎo Chén!', 'Tôi là lão Trần!'),
      chen('不对！我是老陈！', 'Bú duì! Wǒ shì Lǎo Chén!', 'Sai rồi! Tôi mới là lão Trần!'),
      yu('我爷爷爱喝茶，不喝咖啡！', 'Wǒ yéye ài hē chá, bù hē kāfēi!', 'Ông mình thích uống trà, không uống cà phê!'),
      { find: 'teaman', line: ['我爷爷爱喝茶，不喝咖啡！', 'Wǒ yéye ài hē chá, bù hē kāfēi!', 'Ông mình thích uống trà, không uống cà phê!'] },
      chen('对！我是真的。他是我哥哥！', 'Duì! Wǒ shì zhēn de. Tā shì wǒ gēge!', 'Đúng! Ta là thật. Ông ấy là anh trai ta!', { scene: 'wall', on: 'chen', mood: 'happy' }),
      bro('弟弟，我们三十年没说话了。', 'Dìdi, wǒmen sānshí nián méi shuōhuà le.', 'Em à, ba mươi năm rồi mình không nói chuyện.', { on: 'bro', mood: 'sad' }),
      me('三十年？为什么？', 'Sānshí nián? Wèi shénme?', 'Ba mươi năm? Vì sao ạ?'),
      bro('因为……那个包子。', 'Yīnwèi… nàge bāozi.', 'Vì… cái bánh bao đó.', { prop: 'bun', mood: 'sad' }),
      chen('她说是我吃的。不是我！', 'Tā shuō shì wǒ chī de. Bú shì wǒ!', 'Bà ấy nói là ta ăn. Đâu phải ta!', { on: 'chen', prop: null, mood: 'sad' }),
      bro('是我吃的。对不起。', 'Shì wǒ chī de. Duìbuqǐ.', 'Là anh ăn đấy. Xin lỗi em.', { on: 'bro', mood: 'sad', sfx: 'heart' }),
      chen('什么？！她生了我五十年的气！', 'Shénme?! Tā shēngle wǒ wǔshí nián de qì!', 'Cái gì?! Bà ấy giận em năm mươi năm rồi!', { on: 'chen', mood: 'shock', sfx: 'thunder' }),
      granny('你们说完了吗？我很冷！', 'Nǐmen shuōwán le ma? Wǒ hěn lěng!', 'Mấy người nói xong chưa? Tôi lạnh lắm rồi!', { on: null, prop: 'lock', sfx: 'knock' }),
      me('奶奶在门里边！', 'Nǎinai zài mén lǐbian!', 'Bà ở bên trong cánh cửa!'),
      granny('看看现在几点！八点四十五分！', 'Kànkan xiànzài jǐ diǎn! Bā diǎn sìshíwǔ fēn!', 'Xem bây giờ mấy giờ! Tám giờ bốn mươi lăm phút!'),
      { code: '0845', prop: 'lock', line: ['现在八点四十五分。', 'Xiànzài bā diǎn sìshíwǔ fēn.', 'Bây giờ là tám giờ bốn mươi lăm phút.'], hint: ['点', '分'] },
      me('奶奶！真的是您！', 'Nǎinai! Zhēn de shì nín!', 'Bà ơi! Đúng là bà rồi!', { scene: 'tower', on: 'granny', sfx: 'door' }),
      granny('孩子！你们都来了，太好了！', 'Háizi! Nǐmen dōu lái le, tài hǎo le!', 'Cháu ơi! Mọi người đến cả rồi, tốt quá!', { mood: 'happy' }),
      granny('我有一件事，要告诉你们。', 'Wǒ yǒu yí jiàn shì, yào gàosu nǐmen.', 'Bà có một chuyện muốn nói với mọi người.', { mood: 'think', sfx: 'heart' }),
      granny('明天，我要结婚了！', 'Míngtiān, wǒ yào jiéhūn le!', 'Ngày mai, bà sẽ kết hôn!', { mood: 'happy', sfx: 'magic' }),
      chen('什么？！和谁？！', 'Shénme?! Hé shéi?!', 'Cái gì?! Với ai?!', { on: 'chen', mood: 'shock', sfx: 'thunder' })
    ],
    words: [['前边', 'qiánbian', 'phía trước'], ['哥哥', 'gēge', 'anh trai'], ['弟弟', 'dìdi', 'em trai'], ['真的', 'zhēn de', 'thật'], ['冷', 'lěng', 'lạnh'], ['现在', 'xiànzài', 'bây giờ']]
  },
  {
    title: ['五十年', 'Wǔshí nián', 'Năm mươi năm'], cover: 'wed',
    beats: [
      tell('第二天，老房子里都是红色。', 'Dì-èr tiān, lǎo fángzi li dōu shì hóngsè.', 'Hôm sau, ngôi nhà cũ ngập sắc đỏ.', { scene: 'wed', sfx: 'magic' }),
      yu('真好看！可是，奶奶和谁结婚？', 'Zhēn hǎokàn! Kěshì, nǎinai hé shéi jiéhūn?', 'Đẹp thật! Nhưng mà bà kết hôn với ai?', { on: 'yu', mood: 'think' }),
      me('我也不知道。老陈呢？', 'Wǒ yě bù zhīdào. Lǎo Chén ne?', 'Mình cũng không biết. Ông Trần đâu?'),
      tell('老陈一个人坐着，不说话。', 'Lǎo Chén yí gè rén zuòzhe, bù shuōhuà.', 'Ông Trần ngồi một mình, không nói gì.', { on: 'chen', mood: 'sad' }),
      chen('我喜欢她，五十年了。', 'Wǒ xǐhuan tā, wǔshí nián le.', 'Ông thích bà ấy, năm mươi năm rồi.', { mood: 'sad', sfx: 'heart' }),
      chen('可是，我没有告诉她。', 'Kěshì, wǒ méiyǒu gàosu tā.', 'Nhưng mà ông chưa từng nói với bà ấy.', { mood: 'sad' }),
      {
        choice: [
          { line: ['您现在就去说！', 'Nín xiànzài jiù qù shuō!', 'Ông đi nói ngay bây giờ đi!'], set: 'gonow', then: [
            chen('现在？我……我怎么说？', 'Xiànzài? Wǒ… wǒ zěnme shuō?', 'Bây giờ? Ông… ông nói thế nào?', { mood: 'shock' }),
            me('您想说什么，就说什么。', 'Nín xiǎng shuō shénme, jiù shuō shénme.', 'Ông muốn nói gì thì cứ nói cái đó.')
          ] },
          { line: ['您给她写一封信吧！', 'Nín gěi tā xiě yì fēng xìn ba!', 'Ông viết cho bà một lá thư đi!'], set: 'write', then: [
            chen('写信？好！她最喜欢写信。', 'Xiě xìn? Hǎo! Tā zuì xǐhuan xiě xìn.', 'Viết thư? Được! Bà ấy thích viết thư nhất.', { mood: 'happy' }),
            me('写一个您最想说的。', 'Xiě yí gè nín zuì xiǎng shuō de.', 'Ông viết điều ông muốn nói nhất đi ạ.')
          ] }
        ]
      },
      { order: ['我', '想', '和你', '在一起'], prop: 'paper', line: ['我想和你在一起。', 'Wǒ xiǎng hé nǐ zài yìqǐ.', 'Tôi muốn ở bên bà.'] },
      tell('奶奶来了。没有人说话。', 'Nǎinai lái le. Méiyǒu rén shuōhuà.', 'Bà bước ra. Không ai nói gì.', { on: 'granny', prop: null, sfx: 'heart' }),
      granny('老陈，你想说什么？', 'Lǎo Chén, nǐ xiǎng shuō shénme?', 'Lão Trần, ông muốn nói gì?', { mood: 'think' }),
      chen('我……我想和你在一起！', 'Wǒ… wǒ xiǎng hé nǐ zài yìqǐ!', 'Tôi… tôi muốn ở bên bà!', { on: 'chen', mood: 'shock', sfx: 'heart' }),
      tell('奶奶看着他，看了很长时间。', 'Nǎinai kànzhe tā, kànle hěn cháng shíjiān.', 'Bà nhìn ông, nhìn thật lâu.', { on: 'granny' }),
      granny('你说这个，我等了五十年！', 'Nǐ shuō zhège, wǒ děngle wǔshí nián!', 'Tôi đợi ông nói câu này năm mươi năm rồi!', { mood: 'happy', sfx: 'magic' }),
      me('奶奶，您今天和谁结婚？', 'Nǎinai, nín jīntiān hé shéi jiéhūn?', 'Bà ơi, hôm nay bà kết hôn với ai ạ?'),
      granny('和他啊！他不说，我怎么办？', 'Hé tā a! Tā bù shuō, wǒ zěnme bàn?', 'Với ông ấy chứ ai! Ông ấy không nói thì bà biết làm sao?', { mood: 'happy' }),
      granny('等一下儿！先给我一个包子！', 'Děng yíxiàr! Xiān gěi wǒ yí gè bāozi!', 'Khoan đã! Đưa tôi một cái bánh bao trước đã!', { mood: 'think' }),
      bro('包子在茶和苹果的中间！', 'Bāozi zài chá hé píngguǒ de zhōngjiān!', 'Bánh bao ở giữa trà và táo!', { on: 'bro', mood: 'happy' }),
      { find: 'bun', scene: 'feast', line: ['包子在茶和苹果的中间。', 'Bāozi zài chá hé píngguǒ de zhōngjiān.', 'Bánh bao ở giữa trà và táo.'] },
      granny('真好吃！我不生气了！', 'Zhēn hǎochī! Wǒ bù shēngqì le!', 'Ngon quá! Tôi hết giận rồi!', { scene: 'wed', on: 'granny', mood: 'happy' }),
      dad('对不起，地图是我拿的。', 'Duìbuqǐ, dìtú shì wǒ ná de.', 'Con xin lỗi, bản đồ là con lấy.', { on: 'dad', mood: 'sad' }),
      bro('没关系！茶馆不关门。', 'Méi guānxi! Cháguǎn bù guān mén.', 'Không sao! Quán trà sẽ không đóng cửa.', { on: 'bro', mood: 'happy' }),
      bro('你们卖茶，我卖咖啡！', 'Nǐmen mài chá, wǒ mài kāfēi!', 'Mọi người bán trà, bác bán cà phê!', { mood: 'happy' }),
      yu('大家看这儿！一、二、三！', 'Dàjiā kàn zhèr! Yī, èr, sān!', 'Mọi người nhìn vào đây! Một, hai, ba!', { on: null, prop: 'family', sfx: 'magic' }),
      me('奶奶，您怎么不打电话告诉我？', 'Nǎinai, nín zěnme bù dǎ diànhuà gàosu wǒ?', 'Bà ơi, sao bà không gọi điện nói cho cháu?', { on: 'granny', prop: null }),
      granny('打电话？那你怎么学中文！', 'Dǎ diànhuà? Nà nǐ zěnme xué Zhōngwén!', 'Gọi điện á? Vậy thì cháu học tiếng Trung kiểu gì!', { mood: 'happy' }),
      tell('晚上，我回到家。门口有一封信。', 'Wǎnshang, wǒ huídào jiā. Ménkǒu yǒu yì fēng xìn.', 'Buổi tối, tôi về đến nhà. Trước cửa có một lá thư.', { scene: 'empty', prop: 'mail', sfx: 'heart' }),
      tell('“我在西安。快来！”', '“Wǒ zài Xī’ān. Kuài lái!”', '“Tôi ở Tây An. Đến mau!”', { sfx: 'thunder' }),
      me('这不是奶奶写的。是谁？', 'Zhè bú shì nǎinai xiě de. Shì shéi?', 'Đây không phải chữ bà viết. Là ai?', { sfx: 'knock' })
    ],
    words: [['喜欢', 'xǐhuan', 'thích'], ['一起', 'yìqǐ', 'cùng nhau'], ['等', 'děng', 'đợi'], ['中间', 'zhōngjiān', 'ở giữa'], ['包子', 'bāozi', 'bánh bao'], ['卖', 'mài', 'bán']]
  }
]

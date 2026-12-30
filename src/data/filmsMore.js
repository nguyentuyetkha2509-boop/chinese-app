// Phim HSK4-6 cho rap phim cua gau. Luat soan ghi o dau films.js, khung canh va do mac dung chung.
// Nhan vat khai lai o day de khong import vong voi films.js.
const NAMES = {
  panda: ['小熊猫', 'Xiǎo Xióngmāo', 'Gấu Trúc'],
  puppy: ['小狗', 'Xiǎogǒu', 'Cún'],
  kitten: ['小猫', 'Xiǎomāo', 'Mèo'],
  duckling: ['小鸭', 'Xiǎoyā', 'Vịt'],
  snowman: ['雪人', 'Xuěrén', 'Người Tuyết'],
  robot: ['机器人', 'Jīqìrén', 'Rô-bốt'],
  babydragon: ['小龙', 'Xiǎolóng', 'Rồng Con'],
  redpanda: ['小红', 'Xiǎohóng', 'Tiểu Hồng'],
  owl: ['猫头鹰', 'Māotóuyīng', 'Cú Mèo']
}
const cast = (...keys) => Object.fromEntries(keys.map((k) => [k, { art: k, name: NAMES[k] }]))

export const FILMS_MORE = [
  {
    // Meo duoc dat ngoai man hinh tu canh dau de luon ve sau lung gau, luc can chi lo cai duoi
    key: 'diet', level: 4, title: ['小熊猫减肥', 'Xiǎo Xióngmāo jiǎnféi', 'Gấu Trúc giảm cân'], cover: '🏃', cast: cast('kitten', 'panda', 'duckling'),
    shots: [
      { room: 'bedroom', put: { kitten: { x: -30 }, panda: { x: 50, mood: 'sad' } }, feel: 'sad', line: ['小熊猫发现，去年的裤子已经穿不上了。', 'Xiǎo Xióngmāo fāxiàn, qùnián de kùzi yǐjīng chuān bu shàng le.', 'Gấu Trúc phát hiện cái quần năm ngoái đã mặc không vừa nữa.'] },
      { put: { panda: { mood: 'open', do: 'pet-jump' } }, who: 'panda', line: ['从今天开始减肥！不瘦十斤，我就不吃蛋糕！', 'Cóng jīntiān kāishǐ jiǎnféi! Bú shòu shí jīn, wǒ jiù bù chī dàngāo!', 'Từ hôm nay bắt đầu giảm cân! Chưa gầy đi năm ký thì mình không ăn bánh kem!'] },
      { room: 'garden', put: { panda: { x: 30, mood: 'happy', worn: { head: 'ballcap' } }, duckling: { x: 74, do: 'pet-jump' } }, who: 'duckling', line: ['减肥的关键是坚持，每天先跑五公里！', 'Jiǎnféi de guānjiàn shì jiānchí, měi tiān xiān pǎo wǔ gōnglǐ!', 'Giảm cân quan trọng nhất là kiên trì, mỗi ngày cứ chạy năm cây số trước đã!'] },
      { room: 'greatwall', put: { panda: { x: 38, mood: 'open', do: 'pet-walk' }, duckling: { x: 80, do: 'pet-walk' }, rain: { emoji: '🌧️', x: 54, y: 60, h: 28, do: 'pet-drift' } }, line: ['不管刮风还是下雨，他都坚持跑步。', 'Bùguǎn guā fēng háishi xià yǔ, tā dōu jiānchí pǎobù.', 'Bất kể gió hay mưa, bạn ấy đều kiên trì chạy bộ.'] },
      { room: 'kitchen', put: { rain: null, duckling: null, panda: { x: 60, mood: 'sad', worn: { neck: 'bib' } }, leaf: { emoji: '🥬', x: 28, h: 18 } }, feel: 'sad', who: 'panda', line: ['晚上只能吃菜叶，我连做梦都梦见面包。', 'Wǎnshang zhǐ néng chī càiyè, wǒ lián zuòmèng dōu mèngjiàn miànbāo.', 'Buổi tối chỉ được ăn lá rau, đến nằm mơ mình cũng thấy bánh mì.'] },
      { room: 'bedroom', put: { leaf: null, kitten: { x: 59 }, panda: { x: 48, y: 6, mood: 'open', worn: {}, do: 'pet-shiver' }, scale: { emoji: '⚖️', x: 20, h: 18 } }, feel: 'open', line: ['一个星期后，他不但没瘦，反而重了三斤！', 'Yí gè xīngqī hòu, tā búdàn méi shòu, fǎn\'ér zhòngle sān jīn!', 'Một tuần sau, bạn ấy không những không gầy mà còn nặng thêm một ký rưỡi!'] },
      { who: 'panda', put: { panda: { mood: 'sad' } }, line: ['怎么可能？难道喝水也会变胖吗？', 'Zěnme kěnéng? Nándào hē shuǐ yě huì biàn pàng ma?', 'Sao có thể chứ? Chẳng lẽ uống nước cũng béo lên à?'] },
      { put: { duckling: { x: 90, do: 'pet-walk' } }, who: 'duckling', line: ['等一下，你后面怎么有一条尾巴？', 'Děng yíxià, nǐ hòumiàn zěnme yǒu yì tiáo wěiba?', 'Khoan đã, sao sau lưng bạn lại có cái đuôi?'] },
      { put: { kitten: { x: 70, do: 'pet-shiver' }, panda: { x: 42, y: 0, mood: 'open' } }, feel: 'open', who: 'duckling', line: ['小猫！原来是你一直偷偷踩着体重秤！', 'Xiǎomāo! Yuánlái shì nǐ yìzhí tōutōu cǎizhe tǐzhòngchèng!', 'Mèo! Hóa ra bạn cứ lén giẫm chân lên cái cân!'] },
      { put: { kitten: { x: 68 } }, who: 'kitten', feel: 'sad', line: ['对不起，我担心他真的会瘦下来。', 'Duìbuqǐ, wǒ dānxīn tā zhēnde huì shòu xiàlái.', 'Xin lỗi, mình lo bạn ấy gầy đi thật.'] },
      { put: { kitten: { x: 62, do: 'pet-wiggle' }, panda: { mood: 'love' } }, who: 'kitten', feel: 'love', line: ['你的肚子又软又暖和，是世界上最好的枕头！', 'Nǐ de dùzi yòu ruǎn yòu nuǎnhuo, shì shìjiè shang zuì hǎo de zhěntou!', 'Bụng bạn vừa mềm vừa ấm, là cái gối tuyệt nhất trên đời!'] },
      { put: { scale: null, panda: { do: 'pet-jump' }, cake: { emoji: '🍰', x: 18, h: 20, do: 'pet-bubble' } }, feel: 'love', who: 'panda', line: ['既然我这么重要，那就先吃块蛋糕吧！', 'Jìrán wǒ zhème zhòngyào, nà jiù xiān chī kuài dàngāo ba!', 'Mình đã quan trọng thế này thì ăn miếng bánh kem trước đã!'] }
    ],
    quiz: [
      { q: ['小熊猫为什么要减肥？', 'Xiǎo Xióngmāo wèi shénme yào jiǎnféi?', 'Vì sao Gấu Trúc muốn giảm cân?'], options: [['去年的裤子穿不上了', 'qùnián de kùzi chuān bu shàng le', 'quần năm ngoái mặc không vừa nữa'], ['医生让他减肥', 'yīshēng ràng tā jiǎnféi', 'bác sĩ bảo bạn ấy giảm cân'], ['他想参加跑步比赛', 'tā xiǎng cānjiā pǎobù bǐsài', 'bạn ấy muốn thi chạy']] },
      { q: ['为什么他的体重增加了？', 'Wèi shénme tā de tǐzhòng zēngjiā le?', 'Vì sao cân nặng của bạn ấy lại tăng?'], options: [['小猫偷偷踩着秤', 'Xiǎomāo tōutōu cǎizhe chèng', 'Mèo lén giẫm lên cân'], ['他晚上偷吃面包', 'tā wǎnshang tōu chī miànbāo', 'buổi tối bạn ấy ăn vụng bánh mì'], ['他喝了太多水', 'tā hēle tài duō shuǐ', 'bạn ấy uống nhiều nước quá']] },
      { q: ['小猫担心什么？', 'Xiǎomāo dānxīn shénme?', 'Mèo lo điều gì?'], options: [['没有这么软的枕头了', 'méiyǒu zhème ruǎn de zhěntou le', 'không còn cái gối mềm thế này nữa'], ['小熊猫会生病', 'Xiǎo Xióngmāo huì shēngbìng', 'Gấu Trúc sẽ bị ốm'], ['没有人陪她跑步', 'méiyǒu rén péi tā pǎobù', 'không ai chạy bộ cùng bạn ấy']] }
    ]
  },
  {
    key: 'dayoff', level: 4, title: ['机器人放假了', 'Jīqìrén fàngjià le', 'Rô-bốt được nghỉ phép'], cover: '🤖', cast: cast('robot', 'panda', 'kitten'),
    shots: [
      { room: 'kitchen', put: { robot: { x: 40, do: 'pet-wiggle' }, dish: { emoji: '🍽️', x: 66, h: 16 } }, line: ['机器人每天做家务，从来没请过假。', 'Jīqìrén měi tiān zuò jiāwù, cónglái méi qǐngguo jià.', 'Ngày nào Rô-bốt cũng làm việc nhà, chưa từng xin nghỉ.'] },
      { put: { dish: null, robot: { x: 28 }, panda: { x: 72, mood: 'love' } }, who: 'panda', line: ['你太辛苦了！明天放你一天假，好好儿放松放松！', 'Nǐ tài xīnkǔ le! Míngtiān fàng nǐ yì tiān jià, hǎohāor fàngsōng fàngsōng!', 'Bạn vất vả quá rồi! Mai cho bạn nghỉ một ngày, thư giãn cho đã nhé!'] },
      { put: { robot: { do: 'pet-shiver' }, panda: { mood: 'open' } }, who: 'robot', line: ['放松？请问，放松有说明书吗？', 'Fàngsōng? Qǐngwèn, fàngsōng yǒu shuōmíngshū ma?', 'Thư giãn? Cho hỏi, thư giãn có sách hướng dẫn không?'] },
      { room: 'beach', put: { panda: null, robot: { x: 46 }, sun: { emoji: '⛱️', x: 70, h: 40 } }, line: ['第二天，机器人按照计划来到海边。', 'Dì èr tiān, jīqìrén ànzhào jìhuà láidào hǎibiān.', 'Hôm sau, Rô-bốt ra bờ biển đúng theo kế hoạch.'] },
      { who: 'robot', line: ['八点，看大海。八点零五分，看完了。', 'Bā diǎn, kàn dàhǎi. Bā diǎn líng wǔ fēn, kànwán le.', 'Tám giờ, ngắm biển. Tám giờ năm phút, ngắm xong.'] },
      { room: 'funpark', put: { sun: null, robot: { x: 50, do: 'pet-spin' } }, line: ['才九点，一天的计划就全部完成了。', 'Cái jiǔ diǎn, yì tiān de jìhuà jiù quánbù wánchéng le.', 'Mới chín giờ mà kế hoạch cả ngày đã làm xong hết.'] },
      { room: 'sakura', put: { robot: { x: 30 } }, feel: 'sad', who: 'robot', line: ['任务完成了，可是心里为什么空空的？', 'Rènwu wánchéng le, kěshì xīnli wèi shénme kōngkōng de?', 'Nhiệm vụ đã hoàn thành, sao trong lòng lại trống trải thế này?'] },
      { room: 'kitchen', put: { robot: { x: 14 }, panda: { x: 74, mood: 'open', worn: { head: 'chefhat' }, do: 'pet-shiver' }, kitten: { x: 48, do: 'pet-jump' }, smoke: { emoji: '💨', x: 58, y: 48, h: 18, do: 'pet-drift' } }, feel: 'open', who: 'panda', line: ['你怎么提前回来了？别进来，千万别看！', 'Nǐ zěnme tíqián huílái le? Bié jìnlái, qiānwàn bié kàn!', 'Sao bạn về sớm thế? Đừng vào, tuyệt đối đừng nhìn!'] },
      { put: { smoke: null, robot: { x: 20, do: 'pet-wiggle' }, pot: { emoji: '🍳', x: 34, h: 14 } }, who: 'robot', line: ['检查结果：锅黑了，地湿了，蛋糕是平的。', 'Jiǎnchá jiéguǒ: guō hēi le, dì shī le, dàngāo shì píng de.', 'Kết quả kiểm tra: nồi cháy đen, sàn ướt, bánh kem thì xẹp lép.'] },
      { put: { pot: null, kitten: { x: 46, do: 'pet-jump' }, panda: { mood: 'sad' } }, who: 'kitten', line: ['我们想给你一个惊喜，没想到做家务这么难！', 'Wǒmen xiǎng gěi nǐ yí gè jīngxǐ, méi xiǎngdào zuò jiāwù zhème nán!', 'Tụi mình muốn làm bạn bất ngờ, không ngờ việc nhà lại khó thế!'] },
      { put: { robot: { x: 26 }, panda: { mood: 'love' }, h1: { emoji: '💗', x: 26, y: 46, h: 14, do: 'pet-bubble' } }, feel: 'love', who: 'robot', line: ['我终于明白了，跟你们在一起才叫放松。', 'Wǒ zhōngyú míngbai le, gēn nǐmen zài yìqǐ cái jiào fàngsōng.', 'Cuối cùng mình đã hiểu, ở bên các bạn mới gọi là thư giãn.'] },
      { put: { h1: null, robot: { do: 'pet-spin' }, kitten: { x: 50, do: 'pet-jump' }, panda: { do: 'pet-wiggle' }, cake: { emoji: '🥞', x: 36, h: 16 } }, feel: 'love', who: 'robot', line: ['现在请允许我加班：把这个平蛋糕吃光！', 'Xiànzài qǐng yǔnxǔ wǒ jiābān: bǎ zhège píng dàngāo chīguāng!', 'Giờ xin cho phép mình tăng ca: ăn sạch cái bánh xẹp này!'] }
    ],
    quiz: [
      { q: ['小熊猫为什么给机器人放假？', 'Xiǎo Xióngmāo wèi shénme gěi jīqìrén fàngjià?', 'Vì sao Gấu Trúc cho Rô-bốt nghỉ?'], options: [['觉得他太辛苦', 'juéde tā tài xīnkǔ', 'thấy bạn ấy vất vả quá'], ['他生病了', 'tā shēngbìng le', 'bạn ấy bị ốm'], ['家里没有家务了', 'jiā li méiyǒu jiāwù le', 'nhà hết việc rồi']] },
      { q: ['机器人的计划几点就完成了？', 'Jīqìrén de jìhuà jǐ diǎn jiù wánchéng le?', 'Kế hoạch của Rô-bốt xong lúc mấy giờ?'], options: [['九点', 'jiǔ diǎn', 'chín giờ'], ['八点', 'bā diǎn', 'tám giờ'], ['晚上十点', 'wǎnshang shí diǎn', 'mười giờ tối']] },
      { q: ['最后，机器人觉得什么是放松？', 'Zuìhòu, jīqìrén juéde shénme shì fàngsōng?', 'Cuối cùng Rô-bốt thấy thế nào là thư giãn?'], options: [['跟朋友们在一起', 'gēn péngyoumen zài yìqǐ', 'ở bên bạn bè'], ['一个人看大海', 'yí gè rén kàn dàhǎi', 'một mình ngắm biển'], ['按照计划做事', 'ànzhào jìhuà zuòshì', 'làm việc theo kế hoạch']] }
    ]
  },
  {
    key: 'regret', level: 5, title: ['后悔药', 'Hòuhuǐyào', 'Thuốc hối hận'], cover: '💊', cast: cast('puppy', 'kitten', 'owl', 'panda'),
    shots: [
      { room: 'garden', put: { puppy: { x: 30, do: 'pet-shiver' }, kitten: { x: 70, do: 'pet-shiver' }, angry: { emoji: '💢', x: 50, y: 42, h: 16, do: 'pet-bubble' } }, feel: 'open', line: ['为了一件小事，小狗跟小猫大吵了一架。', 'Wèile yí jiàn xiǎoshì, Xiǎogǒu gēn Xiǎomāo dà chǎole yí jià.', 'Chỉ vì một chuyện nhỏ, Cún cãi nhau to với Mèo.'] },
      { put: { angry: null, kitten: { x: 86 } }, who: 'kitten', feel: 'sad', line: ['你太让我失望了，我再也不想理你了！', 'Nǐ tài ràng wǒ shīwàng le, wǒ zài yě bù xiǎng lǐ nǐ le!', 'Bạn làm mình thất vọng quá, mình chẳng thèm chơi với bạn nữa!'] },
      { room: 'bedroom', dark: true, put: { kitten: null, puppy: { x: 50 } }, feel: 'sad', who: 'puppy', line: ['我当时太冲动了，要是能重新来一次就好了。', 'Wǒ dāngshí tài chōngdòng le, yàoshi néng chóngxīn lái yí cì jiù hǎo le.', 'Lúc đó mình nóng nảy quá, giá mà làm lại được một lần.'] },
      { room: 'nightmarket', dark: false, put: { puppy: { x: 24, do: 'pet-walk' } }, line: ['据说夜市里有一家神秘的店，什么药都卖。', 'Jùshuō yèshì li yǒu yì jiā shénmì de diàn, shénme yào dōu mài.', 'Nghe nói chợ đêm có một tiệm bí ẩn, thuốc gì cũng bán.'] },
      { put: { puppy: { x: 32, do: 'pet-jump' }, owl: { x: 74 } }, who: 'puppy', line: ['老板，有后悔药吗？多贵我都买！', 'Lǎobǎn, yǒu hòuhuǐyào ma? Duō guì wǒ dōu mǎi!', 'Ông chủ ơi, có thuốc hối hận không? Đắt mấy cháu cũng mua!'] },
      { put: { pill: { emoji: '💊', x: 54, y: 12, h: 14, do: 'pet-bubble' } }, who: 'owl', line: ['还剩最后一颗。不过，吃法很特殊。', 'Hái shèng zuìhòu yì kē. Búguò, chīfǎ hěn tèshū.', 'Còn đúng một viên cuối. Có điều, cách uống rất đặc biệt.'] },
      { who: 'owl', put: { owl: { do: 'pet-wiggle' } }, line: ['必须当着对方的面吃，而且要先说三个字。', 'Bìxū dāngzhe duìfāng de miàn chī, érqiě yào xiān shuō sān gè zì.', 'Phải uống ngay trước mặt người ta, mà trước đó phải nói ba chữ.'] },
      { room: 'garden', put: { owl: null, puppy: { x: 28, do: 'pet-shiver' }, kitten: { x: 74 }, pill: { x: 40, y: 14 } }, who: 'puppy', feel: 'sad', line: ['对不起！那天是我不对，我不该对你发脾气。', 'Duìbuqǐ! Nà tiān shì wǒ bú duì, wǒ bù gāi duì nǐ fā píqi.', 'Xin lỗi! Hôm đó mình sai, mình không nên nổi nóng với bạn.'] },
      { put: { kitten: { x: 58 } }, who: 'kitten', feel: 'love', line: ['其实我也有责任。这颗药，咱们一人一半吧。', 'Qíshí wǒ yě yǒu zérèn. Zhè kē yào, zánmen yì rén yíbàn ba.', 'Thật ra mình cũng có lỗi. Viên thuốc này, tụi mình mỗi đứa một nửa đi.'] },
      { put: { pill: null, puppy: { x: 34, do: 'pet-jump' }, kitten: { do: 'pet-jump' }, candy: { emoji: '🍓', x: 46, y: 46, h: 16, do: 'pet-bubble' } }, feel: 'love', who: 'puppy', line: ['咦，怎么是甜的？这不就是草莓糖吗！', 'Yí, zěnme shì tián de? Zhè bú jiùshì cǎoméi táng ma!', 'Ơ, sao lại ngọt? Đây chẳng phải là kẹo dâu à!'] },
      { room: 'nightmarket', put: { candy: null, puppy: null, kitten: null, owl: { x: 72 }, panda: { x: 28, mood: 'love' }, jar: { emoji: '🍬', x: 52, h: 14 } }, who: 'panda', line: ['爷爷，“最后一颗”您今天都卖了二十回了！', 'Yéye, “zuìhòu yì kē” nín jīntiān dōu màile èrshí huí le!', 'Ông ơi, “viên cuối cùng” mà hôm nay ông bán tới hai mươi lần rồi!'] },
      { put: { owl: { do: 'pet-jump' }, panda: { mood: 'happy' } }, feel: 'love', who: 'owl', line: ['世上哪儿有后悔药？真正管用的，是那三个字。', 'Shìshàng nǎr yǒu hòuhuǐyào? Zhēnzhèng guǎnyòng de, shì nà sān gè zì.', 'Trên đời làm gì có thuốc hối hận? Thứ thật sự hiệu nghiệm là ba chữ kia.'] }
    ],
    quiz: [
      { q: ['小狗为什么想买后悔药？', 'Xiǎogǒu wèi shénme xiǎng mǎi hòuhuǐyào?', 'Vì sao Cún muốn mua thuốc hối hận?'], options: [['他跟小猫吵架了', 'tā gēn Xiǎomāo chǎojià le', 'bạn ấy cãi nhau với Mèo'], ['他感冒了', 'tā gǎnmào le', 'bạn ấy bị cảm'], ['他把钱丢了', 'tā bǎ qián diū le', 'bạn ấy làm mất tiền']] },
      { q: ['吃药以前要说哪三个字？', 'Chī yào yǐqián yào shuō nǎ sān gè zì?', 'Trước khi uống thuốc phải nói ba chữ nào?'], options: [['对不起', 'duìbuqǐ', 'xin lỗi'], ['没关系', 'méi guānxi', 'không sao'], ['太贵了', 'tài guì le', 'đắt quá']] },
      { q: ['后悔药其实是什么？', 'Hòuhuǐyào qíshí shì shénme?', 'Thuốc hối hận thật ra là gì?'], options: [['草莓糖', 'cǎoméi táng', 'kẹo dâu'], ['感冒药', 'gǎnmàoyào', 'thuốc cảm'], ['巧克力', 'qiǎokèlì', 'sô-cô-la']] }
    ]
  },
  {
    key: 'livestream', level: 5, title: ['只有一个观众', 'Zhǐyǒu yí gè guānzhòng', 'Chỉ có một người xem'], cover: '📱', cast: cast('babydragon', 'panda', 'snowman'),
    shots: [
      { room: 'kitchen', put: { babydragon: { x: 34, do: 'pet-jump' }, food: { emoji: '🥟', x: 56, h: 18 }, phone: { emoji: '📱', x: 80, h: 28 } }, who: 'babydragon', line: ['欢迎来到小龙的直播间！今天现场包饺子！', 'Huānyíng láidào Xiǎolóng de zhíbōjiān! Jīntiān xiànchǎng bāo jiǎozi!', 'Chào mừng đến buổi phát trực tiếp của Rồng Con! Hôm nay gói sủi cảo tại chỗ!'] },
      { put: { babydragon: { do: 'pet-shiver' }, one: { emoji: '👤', x: 80, y: 34, h: 14, do: 'pet-bubble' } }, feel: 'sad', line: ['可是屏幕上显示，观众人数只有一个。', 'Kěshì píngmù shang xiǎnshì, guānzhòng rénshù zhǐyǒu yí gè.', 'Nhưng màn hình hiện số người xem chỉ có một.'] },
      { put: { one: null }, who: 'babydragon', line: ['没关系，哪怕只有一位观众，我也要认真包！', 'Méi guānxi, nǎpà zhǐyǒu yí wèi guānzhòng, wǒ yě yào rènzhēn bāo!', 'Không sao, dù chỉ có một khán giả mình cũng phải gói thật cẩn thận!'] },
      { put: { box: { emoji: '📦', x: 56, y: 22, h: 18, do: 'pet-bubble' } }, line: ['奇怪的是，这位观众每天都下单买两盒。', 'Qíguài de shì, zhè wèi guānzhòng měi tiān dōu xiàdān mǎi liǎng hé.', 'Lạ một điều, ngày nào vị khán giả này cũng đặt mua hai hộp.'] },
      { put: { food: null, box: null, phone: null, babydragon: { x: 28 }, panda: { x: 70, mood: 'open' } }, who: 'panda', line: ['一个人怎么吃得了那么多？咱们亲自去瞧瞧！', 'Yí gè rén zěnme chī de liǎo nàme duō? Zánmen qīnzì qù qiáoqiao!', 'Một người sao ăn hết ngần ấy? Tụi mình đích thân đi xem thử!'] },
      { room: 'snow', put: { babydragon: { x: 30, do: 'pet-walk' }, panda: { x: 64, mood: 'happy', worn: { body: 'downjacket', head: 'beanie' }, do: 'pet-walk' } }, line: ['他们按照地址，找到了一座遥远的雪山。', 'Tāmen ànzhào dìzhǐ, zhǎodàole yí zuò yáoyuǎn de xuěshān.', 'Hai bạn theo địa chỉ tìm đến một ngọn núi tuyết xa xôi.'] },
      { put: { panda: { x: 16 }, babydragon: { x: 42 }, snowman: { x: 78, do: 'pet-jump' } }, feel: 'love', who: 'snowman', line: ['你是小龙？你本人比屏幕上还可爱！', "Nǐ shì Xiǎolóng? Nǐ běnrén bǐ píngmù shang hái kě'ài!", 'Cháu là Rồng Con à? Ngoài đời còn đáng yêu hơn trên màn hình!'] },
      { room: 'icecity', put: { b1: { emoji: '📦', x: 52, h: 18 }, b2: { emoji: '📦', x: 64, h: 18 }, b3: { emoji: '📦', x: 58, y: 16, h: 18 }, babydragon: { x: 38 }, snowman: { x: 84 } }, feel: 'open', line: ['屋里整整齐齐摆着上百盒饺子，一盒也没打开。', 'Wū li zhěngzhěngqíqí bǎizhe shàng bǎi hé jiǎozi, yì hé yě méi dǎkāi.', 'Trong nhà xếp ngay ngắn cả trăm hộp sủi cảo, chưa mở hộp nào.'] },
      { put: { babydragon: { do: 'pet-shiver' }, panda: { mood: 'sad' } }, feel: 'sad', who: 'babydragon', line: ['您怎么一个都没尝？是我包得不好吗？', 'Nín zěnme yí gè dōu méi cháng? Shì wǒ bāo de bù hǎo ma?', 'Sao bác chưa nếm cái nào? Tại cháu gói không ngon ạ?'] },
      { who: 'snowman', feel: 'sad', line: ['哪儿的话！我一碰热的就会化。', 'Nǎr de huà! Wǒ yí pèng rè de jiù huì huà.', 'Đâu có! Bác cứ đụng vào đồ nóng là tan mất.'] },
      { put: { snowman: { do: 'pet-sway' }, h1: { emoji: '💗', x: 84, y: 42, h: 12, do: 'pet-bubble' } }, who: 'snowman', feel: 'love', line: ['山里太寂寞了，我只是想听你说说话。', 'Shān li tài jìmò le, wǒ zhǐshì xiǎng tīng nǐ shuōshuo huà.', 'Trên núi buồn quá, bác chỉ muốn nghe cháu nói chuyện thôi.'] },
      { put: { h1: null, panda: { x: 20, mood: 'open', do: 'pet-jump' } }, feel: 'open', who: 'panda', line: ['等等！冻了两个月，这饺子居然一点儿都没坏！', 'Děngdeng! Dòngle liǎng gè yuè, zhè jiǎozi jūrán yìdiǎnr dōu méi huài!', 'Khoan! Đông lạnh hai tháng mà sủi cảo này chẳng hỏng chút nào!'] },
      { put: { panda: { mood: 'love' }, babydragon: { do: 'pet-jump' }, snowman: { do: 'pet-wiggle' }, h2: { emoji: '🎉', x: 58, y: 48, h: 18, do: 'pet-bubble' } }, feel: 'love', line: ['从此，“雪山冻饺子”一上直播就被抢光了！', 'Cóngcǐ, “Xuěshān Dòng Jiǎozi” yí shàng zhíbō jiù bèi qiǎngguāng le!', 'Từ đó, “Sủi cảo đông lạnh Núi Tuyết” hễ lên sóng là bị mua sạch!'] }
    ],
    quiz: [
      { q: ['那位观众每天买几盒饺子？', 'Nà wèi guānzhòng měi tiān mǎi jǐ hé jiǎozi?', 'Vị khán giả đó mỗi ngày mua mấy hộp sủi cảo?'], options: [['两盒', 'liǎng hé', 'hai hộp'], ['一盒', 'yì hé', 'một hộp'], ['一百盒', 'yìbǎi hé', 'một trăm hộp']] },
      { q: ['雪人为什么不吃饺子？', 'Xuěrén wèi shénme bù chī jiǎozi?', 'Vì sao Người Tuyết không ăn sủi cảo?'], options: [['他碰到热的会化', 'tā pèngdào rè de huì huà', 'đụng đồ nóng là bác ấy tan'], ['他觉得不好吃', 'tā juéde bù hǎochī', 'bác ấy thấy không ngon'], ['他想卖给别人', 'tā xiǎng mài gěi biérén', 'bác ấy muốn bán cho người khác']] },
      { q: ['雪人为什么天天看直播？', 'Xuěrén wèi shénme tiāntiān kàn zhíbō?', 'Vì sao ngày nào Người Tuyết cũng xem phát trực tiếp?'], options: [['他很寂寞，想听小龙说话', 'tā hěn jìmò, xiǎng tīng Xiǎolóng shuōhuà', 'bác ấy cô đơn, muốn nghe Rồng Con nói chuyện'], ['他想学包饺子', 'tā xiǎng xué bāo jiǎozi', 'bác ấy muốn học gói sủi cảo'], ['他想认识小熊猫', 'tā xiǎng rènshi Xiǎo Xióngmāo', 'bác ấy muốn làm quen với Gấu Trúc']] }
    ]
  },
  {
    key: 'badreview', level: 6, title: ['五十条差评', 'Wǔshí tiáo chàpíng', 'Năm mươi lời chê'], cover: '⭐', cast: cast('panda', 'redpanda', 'owl'),
    shots: [
      { room: 'kitchen', put: { panda: { x: 50, mood: 'love', worn: { head: 'chefhat' }, do: 'pet-jump' } }, line: ['小熊猫辞掉工作，用全部积蓄开了一家小餐馆。', 'Xiǎo Xióngmāo cídiào gōngzuò, yòng quánbù jīxù kāile yì jiā xiǎo cānguǎn.', 'Gấu Trúc bỏ việc, dồn hết tiền tiết kiệm mở một quán ăn nhỏ.'] },
      { put: { panda: { x: 70, mood: 'open' }, redpanda: { x: 26, do: 'pet-shiver' }, star: { emoji: '⭐', x: 46, y: 40, h: 14, do: 'pet-bubble' } }, feel: 'open', who: 'redpanda', line: ['老板，不好了！网上又有人给咱们打了一星！', 'Lǎobǎn, bù hǎo le! Wǎngshàng yòu yǒu rén gěi zánmen dǎle yì xīng!', 'Sếp ơi, nguy rồi! Trên mạng lại có người chấm quán mình một sao!'] },
      { put: { star: null }, who: 'redpanda', line: ['“汤淡得像洗碗水，服务员慢得像蜗牛。”', '“Tāng dàn de xiàng xǐwǎnshuǐ, fúwùyuán màn de xiàng wōniú.”', '“Canh nhạt như nước rửa bát, phục vụ chậm như ốc sên.”'] },
      { put: { panda: { mood: 'open', do: 'pet-shiver' }, fire: { emoji: '💢', x: 84, y: 50, h: 14, do: 'pet-bubble' } }, feel: 'open', who: 'panda', line: ['太过分了！这分明是有人故意捣乱！', 'Tài guòfèn le! Zhè fēnmíng shì yǒu rén gùyì dǎoluàn!', 'Quá đáng thật! Rõ ràng là có người cố ý phá mình!'] },
      { dark: true, put: { fire: null, redpanda: null, panda: { x: 60, mood: 'happy' }, pot: { emoji: '🍲', x: 32, h: 22, do: 'pet-bubble' } }, line: ['气归气，夜深人静时，他还是把汤重新熬了一遍。', 'Qì guī qì, yèshēn-rénjìng shí, tā háishi bǎ tāng chóngxīn áole yí biàn.', 'Giận thì giận, đêm khuya thanh vắng, bạn ấy vẫn hầm lại nồi canh từ đầu.'] },
      { dark: false, room: 'nightmarket', put: { pot: null, panda: { x: 72, do: 'pet-walk' }, redpanda: { x: 30, do: 'pet-walk' } }, line: ['他每改正一个毛病，第二天必定冒出一条新差评。', 'Tā měi gǎizhèng yí gè máobìng, dì èr tiān bìdìng màochū yì tiáo xīn chàpíng.', 'Cứ sửa xong một tật thì hôm sau y như rằng lại mọc ra một lời chê mới.'] },
      { put: { redpanda: { do: 'pet-jump' }, panda: { mood: 'love' }, cup: { emoji: '🏆', x: 50, y: 14, h: 22, do: 'pet-bubble' } }, feel: 'love', who: 'redpanda', line: ['挨了五十条差评，咱们竟然被评为最佳餐馆！', 'Áile wǔshí tiáo chàpíng, zánmen jìngrán bèi píngwéi zuìjiā cānguǎn!', 'Ăn đủ năm mươi lời chê, vậy mà quán mình lại được bình chọn là quán ngon nhất!'] },
      { room: 'kitchen', put: { cup: null, owl: { x: 14 }, soup: { emoji: '🥣', x: 27, h: 12 }, redpanda: { x: 50 }, panda: { x: 80, mood: 'open' } }, who: 'redpanda', line: ['写差评的就是角落那位！每次喝得一滴不剩。', 'Xiě chàpíng de jiùshì jiǎoluò nà wèi! Měi cì hē de yì dī bú shèng.', 'Người viết lời chê chính là vị ngồi góc kia! Lần nào cũng uống không sót một giọt.'] },
      { put: { redpanda: { x: 86 }, panda: { x: 56, mood: 'sad' } }, who: 'panda', line: ['老先生，您既然这么不满意，何必天天来呢？', 'Lǎo xiānsheng, nín jìrán zhème bù mǎnyì, hébì tiāntiān lái ne?', 'Thưa cụ, cụ đã không hài lòng như thế, việc gì phải ngày nào cũng đến ạ?'] },
      { feel: 'sad', who: 'owl', line: ['从前这家店是我的。没人肯跟我说实话，最后倒闭了。', 'Cóngqián zhè jiā diàn shì wǒ de. Méi rén kěn gēn wǒ shuō shíhuà, zuìhòu dǎobì le.', 'Ngày xưa quán này là của ta. Chẳng ai chịu nói thật với ta, cuối cùng phải đóng cửa.'] },
      { put: { owl: { do: 'pet-wiggle' } }, who: 'owl', line: ['好话听着舒服，难听的实话才能救一家店。', 'Hǎohuà tīngzhe shūfu, nántīng de shíhuà cái néng jiù yì jiā diàn.', 'Lời khen nghe êm tai, nhưng lời thật khó nghe mới cứu được một cái quán.'] },
      { put: { panda: { x: 44, mood: 'love', do: 'pet-jump' }, redpanda: { do: 'pet-jump' } }, feel: 'love', who: 'panda', line: ['那我正式聘请您当顾问，专门负责挑毛病！', 'Nà wǒ zhèngshì pìnqǐng nín dāng gùwèn, zhuānmén fùzé tiāo máobìng!', 'Vậy cháu chính thức mời cụ làm cố vấn, chuyên phụ trách bới lỗi!'] },
      { put: { stars: { emoji: '🌟', x: 28, y: 50, h: 18, do: 'pet-bubble' }, soup: { do: 'pet-bubble' } }, feel: 'love', line: ['当晚出现了第一条好评：“汤很鲜，可惜被我的眼泪弄咸了。”', 'Dàngwǎn chūxiànle dì yī tiáo hǎopíng: “Tāng hěn xiān, kěxī bèi wǒ de yǎnlèi nòng xián le.”', 'Tối đó xuất hiện lời khen đầu tiên: “Canh rất ngọt, tiếc là bị nước mắt của ta làm mặn mất.”'] }
    ],
    quiz: [
      { q: ['看到差评以后，小熊猫是怎么做的？', 'Kàndào chàpíng yǐhòu, Xiǎo Xióngmāo shì zěnme zuò de?', 'Đọc lời chê xong, Gấu Trúc đã làm gì?'], options: [['虽然生气，还是改正了', 'suīrán shēngqì, háishi gǎizhèng le', 'tuy giận nhưng vẫn sửa'], ['在网上跟顾客吵架', 'zài wǎngshàng gēn gùkè chǎojià', 'cãi nhau với khách trên mạng'], ['把餐馆关掉了', 'bǎ cānguǎn guāndiào le', 'đóng cửa quán']] },
      { q: ['猫头鹰的店当年为什么倒闭？', 'Māotóuyīng de diàn dāngnián wèi shénme dǎobì?', 'Vì sao quán của Cú Mèo năm xưa phải đóng cửa?'], options: [['没有人对他说实话', 'méiyǒu rén duì tā shuō shíhuà', 'không ai nói thật với cụ'], ['网上差评太多', 'wǎngshàng chàpíng tài duō', 'trên mạng nhiều lời chê quá'], ['他把钱都花光了', 'tā bǎ qián dōu huāguāng le', 'cụ tiêu hết sạch tiền']] },
      { q: ['最后，小熊猫请猫头鹰做什么？', 'Zuìhòu, Xiǎo Xióngmāo qǐng Māotóuyīng zuò shénme?', 'Cuối cùng Gấu Trúc mời Cú Mèo làm gì?'], options: [['当专门挑毛病的顾问', 'dāng zhuānmén tiāo máobìng de gùwèn', 'làm cố vấn chuyên bới lỗi'], ['当厨师熬汤', 'dāng chúshī áo tāng', 'làm đầu bếp hầm canh'], ['以后别再来了', 'yǐhòu bié zài lái le', 'từ nay đừng đến nữa']] }
    ]
  }
]

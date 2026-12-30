// Hoi thoai tap noi di theo bai hoc HSK2, noi tiep dialoguesPath.js va theo dung luat o dau file do:
// chi dung tu HSK1 va tu HSK2 da hoc den het bai `unit`. `voices` la giong thu san cua tung vai (voiceCast.js).
export const PATH_DIALOGUES_2 = [
  {
    key: 'lt2-xe-dap-cu',
    icon: '🚲',
    title: 'Mua xe đạp cũ',
    level: 'HSK2',
    group: 'path',
    unit: 5,
    roles: { A: 'Người bán', B: 'Người mua' },
    voices: { A: 'uncle', B: 'girl' },
    lines: [
      { speaker: 'A', hanzi: '你好，欢迎！这些自行车都是我卖的。', pinyin: 'Nǐ hǎo, huānyíng! Zhèxiē zìxíngchē dōu shì wǒ mài de.', meaning: 'Chào cháu, mời vào! Mấy chiếc xe đạp này đều là chú bán đấy.' },
      { speaker: 'B', hanzi: '这个多少钱？', pinyin: 'Zhège duōshao qián?', meaning: 'Chiếc này bao nhiêu tiền ạ?' },
      { speaker: 'A', hanzi: '一千块。', pinyin: 'Yìqiān kuài.', meaning: 'Một nghìn tệ.' },
      { speaker: 'B', hanzi: '太贵了！能便宜一点儿吗？', pinyin: 'Tài guì le! Néng piányi yìdiǎnr ma?', meaning: 'Đắt quá! Bớt một chút được không chú?' },
      { speaker: 'A', hanzi: '你家离公司远吗？', pinyin: 'Nǐ jiā lí gōngsī yuǎn ma?', meaning: 'Nhà cháu cách công ty có xa không?' },
      { speaker: 'B', hanzi: '很近，但是我不喜欢坐公共汽车，人太多了。', pinyin: 'Hěn jìn, dànshì wǒ bù xǐhuan zuò gōnggòng qìchē, rén tài duō le.', meaning: 'Gần lắm ạ, nhưng cháu không thích đi xe buýt, đông người quá.' },
      { speaker: 'A', hanzi: '好，八百块，行吗？', pinyin: 'Hǎo, bābǎi kuài, xíng ma?', meaning: 'Thôi được, tám trăm nhé?' },
      { speaker: 'B', hanzi: '行！……不好意思，我的钱包还在公司！', pinyin: 'Xíng!... Bù hǎoyìsi, wǒ de qiánbāo hái zài gōngsī!', meaning: 'Được ạ! Ôi, ngại quá, ví cháu còn để ở công ty!' },
      { speaker: 'A', hanzi: '没关系，公司很近，我等你！', pinyin: 'Méi guānxi, gōngsī hěn jìn, wǒ děng nǐ!', meaning: 'Không sao, công ty gần mà, chú đợi!' }
    ]
  },
  {
    key: 'lt2-ngay-dau-di-lam',
    icon: '💼',
    title: 'Ngày đầu đi làm về',
    level: 'HSK2',
    group: 'path',
    unit: 10,
    roles: { A: 'Vợ', B: 'Chồng' },
    voices: { A: 'lady', B: 'man' },
    lines: [
      { speaker: 'A', hanzi: '你回来了！第一天上班，累不累？', pinyin: 'Nǐ huílai le! Dì-yī tiān shàngbān, lèi bu lèi?', meaning: 'Anh về rồi à! Ngày đầu đi làm có mệt không?' },
      { speaker: 'B', hanzi: '还好。新同事都很热情，常常帮助我。', pinyin: 'Hái hǎo. Xīn tóngshì dōu hěn rèqíng, chángcháng bāngzhù wǒ.', meaning: 'Cũng ổn. Đồng nghiệp mới nhiệt tình lắm, hay giúp anh.' },
      { speaker: 'A', hanzi: '那我就放心了。经理呢？', pinyin: 'Nà wǒ jiù fàngxīn le. Jīnglǐ ne?', meaning: 'Vậy thì em yên tâm rồi. Còn giám đốc?' },
      { speaker: 'B', hanzi: '经理很年轻，也很关心我们。', pinyin: 'Jīnglǐ hěn niánqīng, yě hěn guānxīn wǒmen.', meaning: 'Giám đốc còn trẻ, cũng rất quan tâm mọi người.' },
      { speaker: 'A', hanzi: '你的脚怎么了？', pinyin: 'Nǐ de jiǎo zěnme le?', meaning: 'Chân anh sao thế kia?' },
      { speaker: 'B', hanzi: '没事儿。路上有雪，我走得太快了。', pinyin: 'Méi shìr. Lùshang yǒu xuě, wǒ zǒu de tài kuài le.', meaning: 'Không sao. Đường có tuyết mà anh đi nhanh quá.' },
      { speaker: 'A', hanzi: '下次要小心！坐下，我看看。舒服一点儿了吗？', pinyin: 'Xià cì yào xiǎoxīn! Zuòxia, wǒ kànkan. Shūfu yìdiǎnr le ma?', meaning: 'Lần sau phải cẩn thận! Ngồi xuống em xem nào. Dễ chịu hơn chưa?' },
      { speaker: 'B', hanzi: '舒服多了！有你照顾，我非常满意。', pinyin: 'Shūfu duō le! Yǒu nǐ zhàogù, wǒ fēicháng mǎnyì.', meaning: 'Dễ chịu hơn nhiều! Được em chăm sóc, anh hài lòng lắm.' },
      { speaker: 'A', hanzi: '满意了？那今天你做晚饭吧！', pinyin: 'Mǎnyì le? Nà jīntiān nǐ zuò wǎnfàn ba!', meaning: 'Hài lòng rồi hả? Vậy hôm nay anh nấu cơm tối nhé!' }
    ]
  },
  {
    key: 'lt2-chim-nho',
    icon: '🐦',
    title: 'Chú chim nhỏ trong vườn',
    level: 'HSK2',
    group: 'path',
    unit: 15,
    roles: { A: 'Cháu gái', B: 'Ông' },
    me: 'A',
    voices: { A: 'kidgirl', B: 'grandpa' },
    lines: [
      { speaker: 'A', hanzi: '爷爷，花园里有一只小鸟！它一直在叫。', pinyin: 'Yéye, huāyuán li yǒu yì zhī xiǎo niǎo! Tā yìzhí zài jiào.', meaning: 'Ông ơi, trong vườn có một con chim nhỏ! Nó cứ kêu mãi.' },
      { speaker: 'B', hanzi: '我看看。它的腿疼，所以不能飞了。', pinyin: 'Wǒ kànkan. Tā de tuǐ téng, suǒyǐ bù néng fēi le.', meaning: 'Để ông xem. Chân nó đau nên không bay được.' },
      { speaker: 'A', hanzi: '它刚才是不是哭了？', pinyin: 'Tā gāngcái shì bu shì kū le?', meaning: 'Lúc nãy có phải nó khóc không ông?' },
      { speaker: 'B', hanzi: '小鸟不会哭，它是饿了。你去拿一点儿米饭。', pinyin: 'Xiǎo niǎo bú huì kū, tā shì è le. Nǐ qù ná yìdiǎnr mǐfàn.', meaning: 'Chim không biết khóc đâu, nó đói đấy. Cháu đi lấy ít cơm lại đây.' },
      { speaker: 'A', hanzi: '爷爷，它吃饱了！我来照顾它，好吗？', pinyin: 'Yéye, tā chībǎo le! Wǒ lái zhàogù tā, hǎo ma?', meaning: 'Ông ơi, nó ăn no rồi! Để cháu chăm nó được không ạ?' },
      { speaker: 'B', hanzi: '好，但是它好了以后，一定要让它回家。', pinyin: 'Hǎo, dànshì tā hǎo le yǐhòu, yídìng yào ràng tā huí jiā.', meaning: 'Được, nhưng khi nó khỏi rồi thì phải cho nó về nhà.' },
      { speaker: 'A', hanzi: '我不愿意！它是我的朋友。', pinyin: 'Wǒ bú yuànyì! Tā shì wǒ de péngyou.', meaning: 'Cháu không chịu đâu! Nó là bạn cháu mà.' },
      { speaker: 'B', hanzi: '你看，树上还有两只大鸟，那是它的爸爸妈妈。', pinyin: 'Nǐ kàn, shù shang hái yǒu liǎng zhī dà niǎo, nà shì tā de bàba māma.', meaning: 'Cháu nhìn kìa, trên cây còn hai con chim lớn, bố mẹ nó đấy.' },
      { speaker: 'A', hanzi: '那好吧。小鸟，以后要经常来看我！', pinyin: 'Nà hǎo ba. Xiǎo niǎo, yǐhòu yào jīngcháng lái kàn wǒ!', meaning: 'Vậy thôi được ạ. Chim nhỏ ơi, sau này nhớ đến thăm chị thường xuyên nhé!' }
    ]
  },
  {
    key: 'lt2-hoc-bang-nhac',
    icon: '🎵',
    title: 'Học từ bằng cách nghe nhạc',
    level: 'HSK2',
    group: 'path',
    unit: 20,
    roles: { A: 'Bạn học giỏi', B: 'Bạn' },
    voices: { A: 'girl', B: 'boy' },
    lines: [
      { speaker: 'A', hanzi: '明天考汉语，你复习了吗？', pinyin: 'Míngtiān kǎo Hànyǔ, nǐ fùxí le ma?', meaning: 'Mai thi tiếng Trung rồi, cậu ôn bài chưa?' },
      { speaker: 'B', hanzi: '复习了，但是我的成绩一直不好。', pinyin: 'Fùxí le, dànshì wǒ de chéngjì yìzhí bù hǎo.', meaning: 'Ôn rồi, nhưng điểm của tớ lúc nào cũng kém.' },
      { speaker: 'A', hanzi: '我有一个好办法。你喜欢听音乐吗？', pinyin: 'Wǒ yǒu yí gè hǎo bànfǎ. Nǐ xǐhuan tīng yīnyuè ma?', meaning: 'Tớ có một cách hay. Cậu có thích nghe nhạc không?' },
      { speaker: 'B', hanzi: '喜欢。听音乐能提高水平吗？', pinyin: 'Xǐhuan. Tīng yīnyuè néng tígāo shuǐpíng ma?', meaning: 'Thích chứ. Nghe nhạc mà giỏi lên được à?' },
      { speaker: 'A', hanzi: '能！你听中文歌，记住词语，再写几个句子。', pinyin: 'Néng! Nǐ tīng Zhōngwén gē, jìzhu cíyǔ, zài xiě jǐ gè jùzi.', meaning: 'Được! Cậu nghe bài hát tiếng Trung, nhớ từ, rồi viết vài câu.' },
      { speaker: 'B', hanzi: '好，我现在就听！', pinyin: 'Hǎo, wǒ xiànzài jiù tīng!', meaning: 'Được, tớ nghe ngay đây!' },
      { speaker: 'A', hanzi: '两个小时了，你记住了几个词语？', pinyin: 'Liǎng gè xiǎoshí le, nǐ jìzhu le jǐ gè cíyǔ?', meaning: 'Hai tiếng rồi, cậu nhớ được mấy từ?' },
      { speaker: 'B', hanzi: '一个都没记住。音乐太好听，我睡了两个小时！', pinyin: 'Yí gè dōu méi jìzhu. Yīnyuè tài hǎotīng, wǒ shuì le liǎng gè xiǎoshí!', meaning: 'Chẳng nhớ từ nào. Nhạc hay quá, tớ ngủ mất hai tiếng!' }
    ]
  },
  {
    key: 'lt2-toc-ngan',
    icon: '💇',
    title: 'Hôm nay tớ có gì khác?',
    level: 'HSK2',
    group: 'path',
    unit: 25,
    roles: { A: 'Bạn gái mới cắt tóc', B: 'Bạn' },
    voices: { A: 'girl', B: 'youngman' },
    lines: [
      { speaker: 'A', hanzi: '你发现了吗？我今天跟以前不一样。', pinyin: 'Nǐ fāxiàn le ma? Wǒ jīntiān gēn yǐqián bù yíyàng.', meaning: 'Cậu nhận ra chưa? Hôm nay tớ khác mọi khi đấy.' },
      { speaker: 'B', hanzi: '你换手机了？', pinyin: 'Nǐ huàn shǒujī le?', meaning: 'Cậu đổi điện thoại à?' },
      { speaker: 'A', hanzi: '不是！你再看清楚一点儿。', pinyin: 'Bú shì! Nǐ zài kàn qīngchu yìdiǎnr.', meaning: 'Không phải! Nhìn kỹ lại xem.' },
      { speaker: 'B', hanzi: '啊，你的衣服是新的！', pinyin: 'À, nǐ de yīfu shì xīn de!', meaning: 'À, áo cậu là áo mới!' },
      { speaker: 'A', hanzi: '衣服是去年买的。你看我的头发！', pinyin: 'Yīfu shì qùnián mǎi de. Nǐ kàn wǒ de tóufa!', meaning: 'Áo mua từ năm ngoái rồi. Cậu nhìn tóc tớ này!' },
      { speaker: 'B', hanzi: '头发短了！特别好看，更年轻了，像大学生。', pinyin: 'Tóufa duǎn le! Tèbié hǎokàn, gèng niánqīng le, xiàng dàxuéshēng.', meaning: 'Tóc ngắn đi rồi! Đẹp lắm, trẻ hơn nữa, trông như sinh viên.' },
      { speaker: 'A', hanzi: '我自己就是大学生啊！', pinyin: 'Wǒ zìjǐ jiù shì dàxuéshēng a!', meaning: 'Thì tớ là sinh viên mà!' },
      { speaker: 'B', hanzi: '不好意思，不好意思！我请你吃饭！', pinyin: 'Bù hǎoyìsi, bù hǎoyìsi! Wǒ qǐng nǐ chīfàn!', meaning: 'Xin lỗi, xin lỗi! Tớ mời cậu đi ăn nhé!' }
    ]
  },
  {
    key: 'lt2-nham-huong',
    icon: '🚇',
    title: 'Đi nhầm hướng tàu điện ngầm',
    level: 'HSK2',
    group: 'path',
    unit: 30,
    roles: { A: 'Bạn', B: 'Người bên cạnh' },
    me: 'A',
    voices: { A: 'boy', B: 'lady' },
    lines: [
      { speaker: 'A', hanzi: '请问，去火车站是往这个方向坐吗？', pinyin: 'Qǐngwèn, qù huǒchēzhàn shì wǎng zhège fāngxiàng zuò ma?', meaning: 'Chị ơi, đi ga tàu thì ngồi theo hướng này phải không ạ?' },
      { speaker: 'B', hanzi: '不是，正好错了。你要去那边坐。', pinyin: 'Bú shì, zhènghǎo cuò le. Nǐ yào qù nàbiān zuò.', meaning: 'Không, ngược hướng rồi. Em phải sang bên kia.' },
      { speaker: 'A', hanzi: '谢谢！我来这儿才三天，经常走错路。', pinyin: 'Xièxie! Wǒ lái zhèr cái sān tiān, jīngcháng zǒucuò lù.', meaning: 'Cảm ơn chị! Em mới đến đây ba ngày, hay đi nhầm đường lắm.' },
      { speaker: 'B', hanzi: '没关系，以前我也到处走错。', pinyin: 'Méi guānxi, yǐqián wǒ yě dàochù zǒucuò.', meaning: 'Không sao, trước đây chị cũng đi đâu nhầm đấy.' },
      { speaker: 'A', hanzi: '到火车站要坐几站？', pinyin: 'Dào huǒchēzhàn yào zuò jǐ zhàn?', meaning: 'Đến ga tàu thì đi mấy trạm ạ?' },
      { speaker: 'B', hanzi: '六站。你先看见一座大楼，入口就在旁边。', pinyin: 'Liù zhàn. Nǐ xiān kànjiàn yí zuò dà lóu, rùkǒu jiù zài pángbiān.', meaning: 'Sáu trạm. Em sẽ thấy một tòa nhà lớn trước, lối vào ở ngay bên cạnh.' },
      { speaker: 'A', hanzi: '您去哪儿？', pinyin: 'Nín qù nǎr?', meaning: 'Chị đi đâu ạ?' },
      { speaker: 'B', hanzi: '我也去火车站……啊！原来我也坐错方向了！', pinyin: 'Wǒ yě qù huǒchēzhàn... À! Yuánlái wǒ yě zuòcuò fāngxiàng le!', meaning: 'Chị cũng ra ga tàu... Á! Hóa ra chị cũng ngồi nhầm hướng rồi!' },
      { speaker: 'A', hanzi: '那我们一起走吧！', pinyin: 'Nà wǒmen yìqǐ zǒu ba!', meaning: 'Vậy chị em mình cùng đi thôi!' }
    ]
  },
  {
    key: 'lt2-muon-co-cho',
    icon: '🐶',
    title: 'Con muốn có một chú chó',
    level: 'HSK2',
    group: 'path',
    unit: 35,
    roles: { A: 'Con trai', B: 'Mẹ' },
    me: 'A',
    voices: { A: 'kidboy', B: 'aunt' },
    lines: [
      { speaker: 'A', hanzi: '妈妈，我想要一只狗！', pinyin: 'Māma, wǒ xiǎng yào yì zhī gǒu!', meaning: 'Mẹ ơi, con muốn có một chú chó!' },
      { speaker: 'B', hanzi: '有了狗，生活就不一样了。谁带它出去玩儿？', pinyin: 'Yǒu le gǒu, shēnghuó jiù bù yíyàng le. Shéi dài tā chūqu wánr?', meaning: 'Có chó thì cuộc sống sẽ khác đấy. Ai dắt nó đi chơi?' },
      { speaker: 'A', hanzi: '我！我有计划：早上六点起床，带它出去走走。', pinyin: 'Wǒ! Wǒ yǒu jìhuà: zǎoshang liù diǎn qǐchuáng, dài tā chūqu zǒuzou.', meaning: 'Con! Con có kế hoạch rồi: sáu giờ sáng dậy, dắt nó đi dạo.' },
      { speaker: 'B', hanzi: '你今天是几点起床的？', pinyin: 'Nǐ jīntiān shì jǐ diǎn qǐchuáng de?', meaning: 'Hôm nay con dậy lúc mấy giờ?' },
      { speaker: 'A', hanzi: '八点……但是有了狗，我一定能起来！', pinyin: 'Bā diǎn... Dànshì yǒu le gǒu, wǒ yídìng néng qǐlai!', meaning: 'Tám giờ... Nhưng có chó rồi thì nhất định con dậy được!' },
      { speaker: 'B', hanzi: '那先试试。明天六点，你自己出去走走。', pinyin: 'Nà xiān shìshi. Míngtiān liù diǎn, nǐ zìjǐ chūqu zǒuzou.', meaning: 'Vậy thử trước đã. Sáu giờ sáng mai, con tự ra ngoài đi dạo nhé.' },
      { speaker: 'A', hanzi: '没有狗，我跟谁去啊？', pinyin: 'Méiyǒu gǒu, wǒ gēn shéi qù a?', meaning: 'Không có chó thì con đi với ai ạ?' },
      { speaker: 'B', hanzi: '跟我啊！走一个月，我就带你去看小狗。', pinyin: 'Gēn wǒ a! Zǒu yí gè yuè, wǒ jiù dài nǐ qù kàn xiǎo gǒu.', meaning: 'Đi với mẹ chứ ai! Đi đủ một tháng, mẹ sẽ đưa con đi xem chó con.' }
    ]
  },
  {
    key: 'lt2-mua-giay',
    icon: '👟',
    title: 'Đôi giày mua trên mạng',
    level: 'HSK2',
    group: 'path',
    unit: 40,
    roles: { A: 'Chị', B: 'Em' },
    voices: { A: 'woman', B: 'girl' },
    lines: [
      { speaker: 'A', hanzi: '你看，我在网上买的鞋到了！', pinyin: 'Nǐ kàn, wǒ zài wǎngshàng mǎi de xié dào le!', meaning: 'Em xem này, giày chị mua trên mạng đến rồi!' },
      { speaker: 'B', hanzi: '网站上的照片是黄的，实际呢？', pinyin: 'Wǎngzhàn shang de zhàopiàn shì huáng de, shíjì ne?', meaning: 'Ảnh trên trang web màu vàng, còn thực tế thì sao?' },
      { speaker: 'A', hanzi: '实际颜色也是黄的，但是鞋太小了！', pinyin: 'Shíjì yánsè yě shì huáng de, dànshì xié tài xiǎo le!', meaning: 'Màu thật cũng vàng, nhưng giày nhỏ quá!' },
      { speaker: 'B', hanzi: '那就换大一点儿的吧。', pinyin: 'Nà jiù huàn dà yìdiǎnr de ba.', meaning: 'Vậy đổi đôi to hơn đi chị.' },
      { speaker: 'A', hanzi: '换鞋要十天，星期六我就要去公园玩儿了。', pinyin: 'Huàn xié yào shí tiān, xīngqīliù wǒ jiù yào qù gōngyuán wánr le.', meaning: 'Đổi giày mất mười ngày, mà thứ bảy chị đi công viên chơi rồi.' },
      { speaker: 'B', hanzi: '你走慢一点儿，脚就不疼了。', pinyin: 'Nǐ zǒu màn yìdiǎnr, jiǎo jiù bù téng le.', meaning: 'Chị đi chậm một chút là chân không đau đâu.' },
      { speaker: 'A', hanzi: '这是什么想法！你的脚大不大？', pinyin: 'Zhè shì shénme xiǎngfǎ! Nǐ de jiǎo dà bu dà?', meaning: 'Nghĩ kiểu gì thế! Chân em có to không?' },
      { speaker: 'B', hanzi: '比你的小一点儿。怎么了？', pinyin: 'Bǐ nǐ de xiǎo yìdiǎnr. Zěnme le?', meaning: 'Nhỏ hơn chân chị một chút. Sao thế ạ?' },
      { speaker: 'A', hanzi: '太好了！这就是你的生日礼物！', pinyin: 'Tài hǎo le! Zhè jiù shì nǐ de shēngrì lǐwù!', meaning: 'Tốt quá! Đây chính là quà sinh nhật của em!' }
    ]
  },
  {
    key: 'lt2-quen-may-anh',
    icon: '📷',
    title: 'Để quên máy ảnh trên taxi',
    level: 'HSK2',
    group: 'path',
    unit: 45,
    roles: { A: 'Bạn', B: 'Bác tài' },
    me: 'A',
    voices: { A: 'woman', B: 'uncle' },
    lines: [
      { speaker: 'A', hanzi: '您好！您是刚才那位出租车司机吗？我的相机忘在您车上了！', pinyin: 'Nín hǎo! Nín shì gāngcái nà wèi chūzūchē sījī ma? Wǒ de xiàngjī wàng zài nín chē shang le!', meaning: 'Chào bác! Bác là bác tài taxi lúc nãy phải không ạ? Cháu để quên máy ảnh trên xe bác rồi!' },
      { speaker: 'B', hanzi: '是什么颜色的？', pinyin: 'Shì shénme yánsè de?', meaning: 'Màu gì thế cháu?' },
      { speaker: 'A', hanzi: '黑色的，大小跟一本小说一样。', pinyin: 'Hēisè de, dàxiǎo gēn yì běn xiǎoshuō yíyàng.', meaning: 'Màu đen, to bằng một quyển tiểu thuyết ạ.' },
      { speaker: 'B', hanzi: '里边有什么照片？', pinyin: 'Lǐbian yǒu shénme zhàopiàn?', meaning: 'Trong đó có ảnh gì?' },
      { speaker: 'A', hanzi: '有湖，有花，还有我和一只白色的狗。', pinyin: 'Yǒu hú, yǒu huā, hái yǒu wǒ hé yì zhī báisè de gǒu.', meaning: 'Có hồ, có hoa, còn có cháu với một con chó trắng ạ.' },
      { speaker: 'B', hanzi: '对了，就是你的！我现在给你送过去。', pinyin: 'Duì le, jiù shì nǐ de! Wǒ xiànzài gěi nǐ sòng guòqu.', meaning: 'Đúng rồi, của cháu đấy! Bác mang tới cho cháu ngay.' },
      { speaker: 'A', hanzi: '太谢谢您了！您真是好人！我给您车钱。', pinyin: 'Tài xièxie nín le! Nín zhēn shì hǎorén! Wǒ gěi nín chēqián.', meaning: 'Cảm ơn bác nhiều lắm! Bác tốt quá! Cháu gửi bác tiền xe.' },
      { speaker: 'B', hanzi: '不用。你的狗真可爱，下次带它坐我的车吧！', pinyin: 'Bú yòng. Nǐ de gǒu zhēn kě\'ài, xià cì dài tā zuò wǒ de chē ba!', meaning: 'Không cần đâu. Con chó của cháu dễ thương thật, lần sau dắt nó đi xe bác nhé!' }
    ]
  },
  {
    key: 'lt2-ngam-sao',
    icon: '🌟',
    title: 'Ngồi ngoài sân ngắm sao',
    level: 'HSK2',
    group: 'path',
    unit: 50,
    roles: { A: 'Bà hàng xóm', B: 'Ông Vương' },
    voices: { A: 'granny', B: 'grandpa' },
    lines: [
      { speaker: 'A', hanzi: '老王，你坐在院子里干什么？', pinyin: 'Lǎo Wáng, nǐ zuò zài yuànzi li gàn shénme?', meaning: 'Ông Vương, ông ngồi ngoài sân làm gì thế?' },
      { speaker: 'B', hanzi: '看星星。你也坐吧，这儿有椅子。', pinyin: 'Kàn xīngxing. Nǐ yě zuò ba, zhèr yǒu yǐzi.', meaning: 'Ngắm sao. Bà cũng ngồi đi, có ghế đây.' },
      { speaker: 'A', hanzi: '今天气温很低，你的大衣呢？', pinyin: 'Jīntiān qìwēn hěn dī, nǐ de dàyī ne?', meaning: 'Hôm nay lạnh lắm, áo khoác ông đâu?' },
      { speaker: 'B', hanzi: '在洗衣机里。', pinyin: 'Zài xǐyījī li.', meaning: 'Trong máy giặt.' },
      { speaker: 'A', hanzi: '你太太让你在外边坐着？', pinyin: 'Nǐ tàitai ràng nǐ zài wàibian zuòzhe?', meaning: 'Bà nhà bắt ông ngồi ngoài này à?' },
      { speaker: 'B', hanzi: '对，因为我洗衣服的时候没检查。', pinyin: 'Duì, yīnwèi wǒ xǐ yīfu de shíhou méi jiǎnchá.', meaning: 'Ừ, vì lúc giặt đồ tôi không kiểm tra.' },
      { speaker: 'A', hanzi: '没检查什么？', pinyin: 'Méi jiǎnchá shénme?', meaning: 'Không kiểm tra cái gì?' },
      { speaker: 'B', hanzi: '大衣里有她的手机！', pinyin: 'Dàyī li yǒu tā de shǒujī!', meaning: 'Trong áo khoác có điện thoại của bà ấy!' },
      { speaker: 'A', hanzi: '老朋友，那你今天晚上就一直看星星吧！', pinyin: 'Lǎo péngyou, nà nǐ jīntiān wǎnshang jiù yìzhí kàn xīngxing ba!', meaning: 'Ông bạn già ơi, thế thì đêm nay ông cứ ngắm sao tiếp đi!' }
    ]
  },
  {
    key: 'lt2-lam-sui-cao',
    icon: '🥟',
    title: 'Lần đầu gói sủi cảo',
    level: 'HSK2',
    group: 'path',
    unit: 55,
    roles: { A: 'Mẹ của bạn', B: 'Du học sinh' },
    voices: { A: 'aunt', B: 'boy' },
    lines: [
      { speaker: 'A', hanzi: '来，今天我教你包饺子。你以前包过吗？', pinyin: 'Lái, jīntiān wǒ jiāo nǐ bāo jiǎozi. Nǐ yǐqián bāoguo ma?', meaning: 'Lại đây, hôm nay cô dạy cháu gói sủi cảo. Trước đây cháu gói bao giờ chưa?' },
      { speaker: 'B', hanzi: '没有，但是我吃过很多！', pinyin: 'Méiyǒu, dànshì wǒ chīguo hěn duō!', meaning: 'Chưa ạ, nhưng cháu ăn thì nhiều rồi!' },
      { speaker: 'A', hanzi: '菜不能加太多，加多了就不好包了。', pinyin: 'Cài bù néng jiā tài duō, jiāduō le jiù bù hǎo bāo le.', meaning: 'Đừng cho nhiều nhân quá, nhiều là khó gói đấy.' },
      { speaker: 'B', hanzi: '您看，我的饺子像不像一只小鸟？', pinyin: 'Nín kàn, wǒ de jiǎozi xiàng bu xiàng yì zhī xiǎo niǎo?', meaning: 'Cô xem, cái sủi cảo của cháu có giống con chim nhỏ không ạ?' },
      { speaker: 'A', hanzi: '像！它可能马上就要飞了！', pinyin: 'Xiàng! Tā kěnéng mǎshàng jiù yào fēi le!', meaning: 'Giống! Khéo nó sắp bay mất rồi!' },
      { speaker: 'B', hanzi: '做完了！我应该先吃哪个？', pinyin: 'Zuòwán le! Wǒ yīnggāi xiān chī nǎge?', meaning: 'Xong rồi! Cháu nên ăn cái nào trước ạ?' },
      { speaker: 'A', hanzi: '我包的我吃，你包的你吃。', pinyin: 'Wǒ bāo de wǒ chī, nǐ bāo de nǐ chī.', meaning: 'Cái cô gói thì cô ăn, cái cháu gói thì cháu ăn.' },
      { speaker: 'B', hanzi: '啊？我认为……您包的更好吃！', pinyin: 'Á? Wǒ rènwéi... nín bāo de gèng hǎochī!', meaning: 'Ơ? Cháu thấy là... cái cô gói ngon hơn ạ!' }
    ]
  },
  {
    key: 'lt2-nhan-nham-qua',
    icon: '🍊',
    title: 'Thùng trái cây giao nhầm',
    level: 'HSK2',
    group: 'path',
    unit: 60,
    roles: { A: 'Bạn', B: 'Chú tầng dưới' },
    me: 'A',
    voices: { A: 'woman', B: 'uncle' },
    lines: [
      { speaker: 'A', hanzi: '您好！我住在八楼。您收到我的东西了吗？', pinyin: 'Nín hǎo! Wǒ zhù zài bā lóu. Nín shōudào wǒ de dōngxi le ma?', meaning: 'Chào chú! Cháu ở tầng tám. Chú có nhận được đồ của cháu không ạ?' },
      { speaker: 'B', hanzi: '你姓什么？', pinyin: 'Nǐ xìng shénme?', meaning: 'Cháu họ gì?' },
      { speaker: 'A', hanzi: '我姓李。里边应该是十公斤水果。', pinyin: 'Wǒ xìng Lǐ. Lǐbian yīnggāi shì shí gōngjīn shuǐguǒ.', meaning: 'Cháu họ Lý. Trong đó chắc là mười cân trái cây.' },
      { speaker: 'B', hanzi: '水果？啊，我以为是我儿子送来的！', pinyin: 'Shuǐguǒ? À, wǒ yǐwéi shì wǒ érzi sònglai de!', meaning: 'Trái cây à? Ôi, chú cứ tưởng con trai chú gửi về!' },
      { speaker: 'A', hanzi: '您不会吃了吧？', pinyin: 'Nín bú huì chī le ba?', meaning: 'Chú không ăn mất rồi đấy chứ?' },
      { speaker: 'B', hanzi: '不好意思，我们全家吃了一半。', pinyin: 'Bù hǎoyìsi, wǒmen quánjiā chī le yíbàn.', meaning: 'Ngại quá, cả nhà chú ăn hết một nửa rồi.' },
      { speaker: 'A', hanzi: '没事儿，还有一半呢。你们也吃吧，我一个人吃不完。', pinyin: 'Méi shìr, hái yǒu yíbàn ne. Nǐmen yě chī ba, wǒ yí gè rén chī bu wán.', meaning: 'Không sao ạ, vẫn còn một nửa mà. Nhà mình cứ ăn tiếp đi, một mình cháu ăn không hết.' },
      { speaker: 'B', hanzi: '那不行！快进来，今天在我家吃晚饭！', pinyin: 'Nà bù xíng! Kuài jìnlai, jīntiān zài wǒ jiā chī wǎnfàn!', meaning: 'Thế đâu được! Vào đây mau, tối nay ăn cơm ở nhà chú!' },
      { speaker: 'A', hanzi: '好啊！听说您做的鱼特别有名！', pinyin: 'Hǎo a! Tīngshuō nín zuò de yú tèbié yǒumíng!', meaning: 'Vâng ạ! Cháu nghe nói món cá chú nấu nổi tiếng lắm!' }
    ]
  },
  {
    key: 'lt2-gap-o-ga',
    icon: '🚄',
    title: 'Hẹn nhau ở ga tàu',
    level: 'HSK2',
    group: 'path',
    unit: 65,
    roles: { A: 'Vợ', B: 'Chồng' },
    voices: { A: 'lady', B: 'man' },
    lines: [
      { speaker: 'A', hanzi: '喂，我到火车站了，你出门了吗？', pinyin: 'Wéi, wǒ dào huǒchēzhàn le, nǐ chūmén le ma?', meaning: 'Alo, em đến ga tàu rồi, anh ra khỏi nhà chưa?' },
      { speaker: 'B', hanzi: '别急，我正在排队买水。几点出发？', pinyin: 'Bié jí, wǒ zhèngzài páiduì mǎi shuǐ. Jǐ diǎn chūfā?', meaning: 'Đừng cuống, anh đang xếp hàng mua nước. Mấy giờ tàu chạy?' },
      { speaker: 'A', hanzi: '九点一刻！车票在你那儿吧？', pinyin: 'Jiǔ diǎn yí kè! Chēpiào zài nǐ nàr ba?', meaning: 'Chín giờ mười lăm! Vé ở chỗ anh phải không?' },
      { speaker: 'B', hanzi: '什么？我以为交给你了！', pinyin: 'Shénme? Wǒ yǐwéi jiāogěi nǐ le!', meaning: 'Gì cơ? Anh tưởng đưa em rồi!' },
      { speaker: 'A', hanzi: '没有！你快找找，人们都进去了！', pinyin: 'Méiyǒu! Nǐ kuài zhǎozhao, rénmen dōu jìnqu le!', meaning: 'Không có! Anh tìm mau lên, người ta vào hết rồi!' },
      { speaker: 'B', hanzi: '找到了，在我书包里。', pinyin: 'Zhǎodào le, zài wǒ shūbāo li.', meaning: 'Tìm thấy rồi, trong ba lô của anh.' },
      { speaker: 'A', hanzi: '太好了！你现在到哪儿了？', pinyin: 'Tài hǎo le! Nǐ xiànzài dào nǎr le?', meaning: 'May quá! Giờ anh đến đâu rồi?' },
      { speaker: 'B', hanzi: '你看看你后边。', pinyin: 'Nǐ kànkan nǐ hòubian.', meaning: 'Em nhìn ra sau lưng xem.' },
      { speaker: 'A', hanzi: '原来你一直在我后边！我急得都要哭了！', pinyin: 'Yuánlái nǐ yìzhí zài wǒ hòubian! Wǒ jí de dōu yào kū le!', meaning: 'Hóa ra anh ở sau em suốt! Em cuống sắp khóc rồi đây này!' }
    ]
  },
  {
    key: 'lt2-ve-an-tet',
    icon: '🧧',
    title: 'Năm nay con có về ăn Tết không?',
    level: 'HSK2',
    group: 'path',
    unit: 70,
    roles: { A: 'Mẹ', B: 'Con gái' },
    voices: { A: 'aunt', B: 'girl' },
    lines: [
      { speaker: 'A', hanzi: '喂，孩子，今年过年你回来吗？', pinyin: 'Wéi, háizi, jīnnián guònián nǐ huílai ma?', meaning: 'Alo, con à, Tết năm nay con có về không?' },
      { speaker: 'B', hanzi: '妈，对不起，公司太忙了，可能回不去。', pinyin: 'Mā, duìbuqǐ, gōngsī tài máng le, kěnéng huí bu qù.', meaning: 'Mẹ ơi, con xin lỗi, công ty bận quá, chắc con không về được.' },
      { speaker: 'A', hanzi: '没关系，工作重要。你自己会做饭吗？', pinyin: 'Méi guānxi, gōngzuò zhòngyào. Nǐ zìjǐ huì zuòfàn ma?', meaning: 'Không sao, công việc quan trọng. Con có tự nấu cơm được không?' },
      { speaker: 'B', hanzi: '会，我做得不错呢。妈，您在干什么？', pinyin: 'Huì, wǒ zuò de búcuò ne. Mā, nín zài gàn shénme?', meaning: 'Được ạ, con nấu cũng khá lắm. Mẹ đang làm gì thế?' },
      { speaker: 'A', hanzi: '我在包饺子，是你最爱吃的，包了很多。', pinyin: 'Wǒ zài bāo jiǎozi, shì nǐ zuì ài chī de, bāo le hěn duō.', meaning: 'Mẹ đang gói sủi cảo, món con thích nhất, gói nhiều lắm.' },
      { speaker: 'B', hanzi: '那您开一下儿门吧，有人给您送礼物。', pinyin: 'Nà nín kāi yíxiàr mén ba, yǒu rén gěi nín sòng lǐwù.', meaning: 'Thế mẹ mở cửa đi, có người mang quà đến cho mẹ.' },
      { speaker: 'A', hanzi: '谁啊？外边正在下雪呢……啊，是你！', pinyin: 'Shéi a? Wàibian zhèngzài xiàxuě ne... À, shì nǐ!', meaning: 'Ai thế? Ngoài trời đang có tuyết mà... A, là con!' },
      { speaker: 'B', hanzi: '妈，过年好！饺子好了吗？我饿了！', pinyin: 'Mā, guònián hǎo! Jiǎozi hǎo le ma? Wǒ è le!', meaning: 'Mẹ ơi, chúc mừng năm mới! Sủi cảo chín chưa ạ? Con đói rồi!' }
    ]
  },
  {
    key: 'lt2-an-gi-cung-duoc',
    icon: '🍜',
    title: 'Ăn gì cũng được',
    level: 'HSK2',
    group: 'path',
    unit: 75,
    roles: { A: 'Bạn trai', B: 'Bạn gái' },
    voices: { A: 'youngman', B: 'girl' },
    lines: [
      { speaker: 'A', hanzi: '晚上你想吃什么？', pinyin: 'Wǎnshang nǐ xiǎng chī shénme?', meaning: 'Tối nay em muốn ăn gì?' },
      { speaker: 'B', hanzi: '随便，你选吧。', pinyin: 'Suíbiàn, nǐ xuǎn ba.', meaning: 'Gì cũng được, anh chọn đi.' },
      { speaker: 'A', hanzi: '那吃饺子，行吗？', pinyin: 'Nà chī jiǎozi, xíng ma?', meaning: 'Vậy ăn sủi cảo nhé?' },
      { speaker: 'B', hanzi: '不行，昨天刚吃过。', pinyin: 'Bù xíng, zuótiān gāng chīguo.', meaning: 'Không được, hôm qua vừa ăn rồi.' },
      { speaker: 'A', hanzi: '如果去饭馆吃鱼呢？', pinyin: 'Rúguǒ qù fànguǎn chī yú ne?', meaning: 'Hay là ra quán ăn cá?' },
      { speaker: 'B', hanzi: '鱼虽然好吃，但是那个饭馆太远了。', pinyin: 'Yú suīrán hǎochī, dànshì nàge fànguǎn tài yuǎn le.', meaning: 'Cá tuy ngon nhưng quán đó xa quá.' },
      { speaker: 'A', hanzi: '你不是说随便吗？我已经饿得难受了！', pinyin: 'Nǐ bú shì shuō suíbiàn ma? Wǒ yǐjīng è de nánshòu le!', meaning: 'Em bảo gì cũng được cơ mà? Anh đói lả rồi đây!' },
      { speaker: 'B', hanzi: '只要是我想吃的，都可以啊！', pinyin: 'Zhǐyào shì wǒ xiǎng chī de, dōu kěyǐ a!', meaning: 'Miễn là món em muốn ăn thì gì cũng được mà!' },
      { speaker: 'A', hanzi: '……那我还是吃方便面吧。', pinyin: '...Nà wǒ háishi chī fāngbiànmiàn ba.', meaning: '... Thôi anh ăn mì gói vậy.' }
    ]
  },
  {
    key: 'lt2-tieng-hat-nua-dem',
    icon: '🎤',
    title: 'Tiếng hát lúc nửa đêm',
    level: 'HSK2',
    group: 'path',
    unit: 80,
    roles: { A: 'Chị nhà đối diện', B: 'Bạn' },
    voices: { A: 'woman', B: 'boy' },
    lines: [
      { speaker: 'A', hanzi: '你好，我住在你对面。昨天半夜你听到声音了吗？', pinyin: 'Nǐ hǎo, wǒ zhù zài nǐ duìmiàn. Zuótiān bànyè nǐ tīngdào shēngyīn le ma?', meaning: 'Chào em, chị ở nhà đối diện. Nửa đêm qua em có nghe tiếng gì không?' },
      { speaker: 'B', hanzi: '听到了……好像有人在唱歌。', pinyin: 'Tīngdào le... Hǎoxiàng yǒu rén zài chànggē.', meaning: 'Có ạ... Hình như có người hát.' },
      { speaker: 'A', hanzi: '而且越来越大声！平时没有，上周才有的。', pinyin: 'Érqiě yuèláiyuè dàshēng! Píngshí méiyǒu, shàng zhōu cái yǒu de.', meaning: 'Mà càng lúc càng to! Bình thường không có, tuần trước mới bắt đầu.' },
      { speaker: 'B', hanzi: '唱得好听吗？', pinyin: 'Chàng de hǎotīng ma?', meaning: 'Hát có hay không chị?' },
      { speaker: 'A', hanzi: '太难听了，老是唱错！你知道是谁吗？', pinyin: 'Tài nántīng le, lǎoshi chàngcuò! Nǐ zhīdào shì shéi ma?', meaning: 'Dở kinh khủng, cứ hát sai hoài! Em có biết ai không?' },
      { speaker: 'B', hanzi: '是我。周末公司有晚会，我在练歌。', pinyin: 'Shì wǒ. Zhōumò gōngsī yǒu wǎnhuì, wǒ zài liàn gē.', meaning: 'Em đấy ạ. Cuối tuần công ty có liên hoan, em đang tập hát.' },
      { speaker: 'A', hanzi: '啊……我不是故意的！', pinyin: 'À... Wǒ bú shì gùyì de!', meaning: 'Ôi... Chị không cố ý nói vậy đâu!' },
      { speaker: 'B', hanzi: '没关系。您会唱歌的话，教教我吧！', pinyin: 'Méi guānxi. Nín huì chànggē de huà, jiāojiao wǒ ba!', meaning: 'Không sao ạ. Nếu chị biết hát thì dạy em với!' },
      { speaker: 'A', hanzi: '好！我也想好好睡觉，现在就练！', pinyin: 'Hǎo! Wǒ yě xiǎng hǎohāo shuìjiào, xiànzài jiù liàn!', meaning: 'Được! Chị cũng muốn ngủ ngon, tập ngay bây giờ!' }
    ]
  },
  {
    key: 'lt2-chay-bo',
    icon: '🏃',
    title: 'Chạy bộ mà vẫn tăng cân',
    level: 'HSK2',
    group: 'path',
    unit: 84,
    roles: { A: 'Bạn cũ', B: 'Bạn' },
    voices: { A: 'girl', B: 'youngman' },
    lines: [
      { speaker: 'A', hanzi: '好久没见！你最近在运动吗？', pinyin: 'Hǎojiǔ méi jiàn! Nǐ zuìjìn zài yùndòng ma?', meaning: 'Lâu rồi không gặp! Dạo này cậu tập thể thao à?' },
      { speaker: 'B', hanzi: '对，我一周跑三次，一次跑五公里。', pinyin: 'Duì, wǒ yì zhōu pǎo sān cì, yí cì pǎo wǔ gōnglǐ.', meaning: 'Ừ, mỗi tuần tớ chạy ba lần, mỗi lần năm cây số.' },
      { speaker: 'A', hanzi: '真努力！五公里要跑多少分钟？', pinyin: 'Zhēn nǔlì! Wǔ gōnglǐ yào pǎo duōshao fēnzhōng?', meaning: 'Chăm thật! Năm cây số chạy mất bao nhiêu phút?' },
      { speaker: 'B', hanzi: '四十分钟。跑完以后，我就去吃早餐。', pinyin: 'Sìshí fēnzhōng. Pǎowán yǐhòu, wǒ jiù qù chī zǎocān.', meaning: 'Bốn mươi phút. Chạy xong là tớ đi ăn sáng.' },
      { speaker: 'A', hanzi: '早餐吃什么？', pinyin: 'Zǎocān chī shénme?', meaning: 'Cậu ăn sáng món gì?' },
      { speaker: 'B', hanzi: '两碗面条儿，一份饺子，三个鸡蛋，还有一瓶牛奶。', pinyin: 'Liǎng wǎn miàntiáor, yí fèn jiǎozi, sān gè jīdàn, hái yǒu yì píng niúnǎi.', meaning: 'Hai bát mì, một phần sủi cảo, ba quả trứng, thêm một chai sữa.' },
      { speaker: 'A', hanzi: '啊？那你现在轻了几斤？', pinyin: 'Á? Nà nǐ xiànzài qīng le jǐ jīn?', meaning: 'Hả? Thế giờ cậu nhẹ đi được mấy cân?' },
      { speaker: 'B', hanzi: '没轻，还多了两斤。不过我的心情好多了！', pinyin: 'Méi qīng, hái duō le liǎng jīn. Búguò wǒ de xīnqíng hǎo duō le!', meaning: 'Có nhẹ đâu, còn nặng thêm một ký. Nhưng tâm trạng tớ tốt hơn hẳn!' },
      { speaker: 'A', hanzi: '明天我也去！你跑，我吃早餐！', pinyin: 'Míngtiān wǒ yě qù! Nǐ pǎo, wǒ chī zǎocān!', meaning: 'Mai tớ cũng đi! Cậu chạy, tớ ăn sáng!' }
    ]
  },
  {
    key: 'lt2-tu-nau-an',
    icon: '🥡',
    title: 'Tự nấu hay gọi đồ ngoài?',
    level: 'HSK2',
    group: 'path',
    unit: 88,
    roles: { A: 'Khách', B: 'Chủ nhà' },
    voices: { A: 'woman', B: 'youngman' },
    lines: [
      { speaker: 'A', hanzi: '这么多菜，都是你自己做的吗？', pinyin: 'Zhème duō cài, dōu shì nǐ zìjǐ zuò de ma?', meaning: 'Nhiều món thế này, cậu tự nấu hết à?' },
      { speaker: 'B', hanzi: '差不多……我做了一个下午呢。', pinyin: 'Chàbuduō... Wǒ zuò le yí gè xiàwǔ ne.', meaning: 'Đại khái là vậy... Tớ nấu cả buổi chiều đấy.' },
      { speaker: 'A', hanzi: '挺好吃的！这道菜是怎么做的？', pinyin: 'Tǐng hǎochī de! Zhè dào cài shì zěnme zuò de?', meaning: 'Ngon phết! Món này nấu thế nào thế?' },
      { speaker: 'B', hanzi: '这个有点儿难说。咱们先吃吧！', pinyin: 'Zhège yǒudiǎnr nán shuō. Zánmen xiān chī ba!', meaning: 'Cái này hơi khó nói. Mình ăn trước đi!' },
      { speaker: 'A', hanzi: '有人给你发短信了，你不看吗？', pinyin: 'Yǒu rén gěi nǐ fā duǎnxìn le, nǐ bú kàn ma?', meaning: 'Có người nhắn tin cho cậu kìa, không xem à?' },
      { speaker: 'B', hanzi: '不用看，不一定是重要的事。', pinyin: 'Bú yòng kàn, bù yídìng shì zhòngyào de shì.', meaning: 'Khỏi xem, chưa chắc đã là chuyện quan trọng.' },
      { speaker: 'A', hanzi: '我看见了：“您的外卖好吃吗？”', pinyin: 'Wǒ kànjiàn le: "Nín de wàimài hǎochī ma?"', meaning: 'Tớ thấy rồi nhé: "Đồ ăn giao tận nơi của quý khách có ngon không?"' },
      { speaker: 'B', hanzi: '啊！怎么办……不过，米饭真的是我做的！', pinyin: 'À! Zěnme bàn... Búguò, mǐfàn zhēn de shì wǒ zuò de!', meaning: 'Ôi! Làm sao đây... Nhưng mà cơm thì đúng là tớ nấu!' },
      { speaker: 'A', hanzi: '你真有意思！下周来我家吧，我教你做菜。', pinyin: 'Nǐ zhēn yǒu yìsi! Xià zhōu lái wǒ jiā ba, wǒ jiāo nǐ zuò cài.', meaning: 'Cậu buồn cười thật! Tuần sau sang nhà tớ đi, tớ dạy cậu nấu ăn.' }
    ]
  }
]

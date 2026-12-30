// Hoi thoai doi song HSK2-6: chuyen nha, ban be, hang xom, suc khoe, tien nong, mang xa hoi.
// Xep tu de den kho. `voices` la giong thu san cua tung vai (voiceCast.js).
export const LIFE_DIALOGUES = [
  {
    key: 'ds-mat-ngu',
    icon: '😴',
    title: 'Bác sĩ ơi, cháu mất ngủ',
    level: 'HSK2',
    roles: { A: 'Bác sĩ', B: 'Bạn' },
    voices: { A: 'uncle', B: 'boy' },
    lines: [
      { speaker: 'A', hanzi: '你哪儿不舒服？', pinyin: 'Nǐ nǎr bù shūfu?', meaning: 'Cháu thấy khó chịu ở đâu?' },
      { speaker: 'B', hanzi: '医生，我最近晚上睡不好。', pinyin: 'Yīshēng, wǒ zuìjìn wǎnshang shuì bu hǎo.', meaning: 'Bác sĩ ơi, dạo này buổi tối cháu ngủ không ngon.' },
      { speaker: 'A', hanzi: '你一般几点睡觉？', pinyin: 'Nǐ yìbān jǐ diǎn shuìjiào?', meaning: 'Bình thường mấy giờ cháu ngủ?' },
      { speaker: 'B', hanzi: '我十一点就上床了，但是两点才睡。', pinyin: 'Wǒ shíyī diǎn jiù shàngchuáng le, dànshì liǎng diǎn cái shuì.', meaning: 'Mười một giờ cháu lên giường rồi, nhưng hai giờ mới ngủ.' },
      { speaker: 'A', hanzi: '那三个小时你在干什么？', pinyin: 'Nà sān gè xiǎoshí nǐ zài gàn shénme?', meaning: 'Ba tiếng đó cháu làm gì?' },
      { speaker: 'B', hanzi: '看手机。心里老是想：“再看五分钟！”', pinyin: 'Kàn shǒujī. Xīnli lǎoshi xiǎng: "Zài kàn wǔ fēnzhōng!"', meaning: 'Xem điện thoại ạ. Trong đầu cứ nghĩ: "Xem thêm năm phút nữa thôi!"' },
      { speaker: 'A', hanzi: '你不用吃药，晚上手机不要放在床边。', pinyin: 'Nǐ bú yòng chī yào, wǎnshang shǒujī bú yào fàng zài chuáng biān.', meaning: 'Cháu không cần uống thuốc, buổi tối đừng để điện thoại cạnh giường.' },
      { speaker: 'B', hanzi: '可是早上手机要叫我起床啊。', pinyin: 'Kěshì zǎoshang shǒujī yào jiào wǒ qǐchuáng a.', meaning: 'Nhưng buổi sáng điện thoại phải gọi cháu dậy mà.' },
      { speaker: 'A', hanzi: '我有一个更好的办法：让你妈妈叫你！', pinyin: 'Wǒ yǒu yí gè gèng hǎo de bànfǎ: ràng nǐ māma jiào nǐ!', meaning: 'Bác có cách hay hơn: để mẹ cháu gọi!' }
    ]
  },
  {
    key: 'ds-ba-gui-anh',
    icon: '📱',
    title: 'Bà nội gửi nhầm ảnh',
    level: 'HSK2',
    roles: { A: 'Bà nội', B: 'Cháu gái' },
    voices: { A: 'granny', B: 'kidgirl' },
    lines: [
      { speaker: 'A', hanzi: '来，帮奶奶看看，手机怎么发照片？', pinyin: 'Lái, bāng nǎinai kànkan, shǒujī zěnme fā zhàopiàn?', meaning: 'Lại đây xem giúp bà, gửi ảnh bằng điện thoại thế nào hả cháu?' },
      { speaker: 'B', hanzi: '不难。先点这儿，再选照片，就发出去了。', pinyin: 'Bù nán. Xiān diǎn zhèr, zài xuǎn zhàopiàn, jiù fā chūqu le.', meaning: 'Không khó đâu ạ. Bà bấm vào đây trước, rồi chọn ảnh, thế là gửi đi rồi.' },
      { speaker: 'A', hanzi: '我自己试试。好了，发了！', pinyin: 'Wǒ zìjǐ shìshi. Hǎo le, fā le!', meaning: 'Để bà tự thử. Xong, gửi rồi!' },
      { speaker: 'B', hanzi: '奶奶，您发给谁了？', pinyin: 'Nǎinai, nín fā gěi shéi le?', meaning: 'Bà ơi, bà gửi cho ai thế ạ?' },
      { speaker: 'A', hanzi: '发给你爷爷啊。', pinyin: 'Fā gěi nǐ yéye a.', meaning: 'Gửi cho ông cháu chứ ai.' },
      { speaker: 'B', hanzi: '不对！您发给我的老师了！', pinyin: 'Bú duì! Nín fā gěi wǒ de lǎoshī le!', meaning: 'Không phải! Bà gửi cho thầy giáo cháu rồi!' },
      { speaker: 'A', hanzi: '啊！我发的是你小时候大哭的照片！', pinyin: 'À! Wǒ fā de shì nǐ xiǎoshíhou dà kū de zhàopiàn!', meaning: 'Ôi! Bà gửi tấm ảnh hồi bé cháu khóc toáng lên!' },
      { speaker: 'B', hanzi: '奶奶！我明天怎么去学校啊？', pinyin: 'Nǎinai! Wǒ míngtiān zěnme qù xuéxiào a?', meaning: 'Bà ơi! Mai cháu đến trường kiểu gì đây?' },
      { speaker: 'A', hanzi: '别急，老师回了：“真可爱！我小时候也这样！”', pinyin: 'Bié jí, lǎoshī huí le: "Zhēn kě\'ài! Wǒ xiǎoshíhou yě zhèyàng!"', meaning: 'Đừng lo, thầy trả lời rồi: "Dễ thương quá! Hồi nhỏ tôi cũng thế!"' }
    ]
  },
  {
    key: 'ds-gap-nham-nguoi',
    icon: '☕',
    title: 'Gặp mặt nhầm người',
    level: 'HSK2',
    roles: { A: 'Cô gái', B: 'Anh Vương' },
    voices: { A: 'woman', B: 'youngman' },
    lines: [
      { speaker: 'A', hanzi: '您好，您是王先生吗？不好意思，我来晚了。', pinyin: 'Nín hǎo, nín shì Wáng xiānsheng ma? Bù hǎoyìsi, wǒ lái wǎn le.', meaning: 'Chào anh, anh là anh Vương phải không ạ? Xin lỗi, em đến muộn.' },
      { speaker: 'B', hanzi: '没关系，我也刚到。请坐！', pinyin: 'Méi guānxi, wǒ yě gāng dào. Qǐng zuò!', meaning: 'Không sao, anh cũng vừa đến. Mời em ngồi!' },
      { speaker: 'A', hanzi: '您比照片上年轻多了。', pinyin: 'Nín bǐ zhàopiàn shang niánqīng duō le.', meaning: 'Anh trẻ hơn trong ảnh nhiều đấy.' },
      { speaker: 'B', hanzi: '真的吗？谢谢！你想喝点儿什么？', pinyin: 'Zhēn de ma? Xièxie! Nǐ xiǎng hē diǎnr shénme?', meaning: 'Thật à? Cảm ơn em! Em muốn uống gì?' },
      { speaker: 'A', hanzi: '茶吧。听说您是医生，工作忙不忙？', pinyin: 'Chá ba. Tīngshuō nín shì yīshēng, gōngzuò máng bu máng?', meaning: 'Trà ạ. Nghe nói anh là bác sĩ, công việc có bận không?' },
      { speaker: 'B', hanzi: '医生？我是体育老师啊。', pinyin: 'Yīshēng? Wǒ shì tǐyù lǎoshī a.', meaning: 'Bác sĩ? Anh là thầy giáo thể dục mà.' },
      { speaker: 'A', hanzi: '啊？您不是王明先生吗？', pinyin: 'Á? Nín bú shì Wáng Míng xiānsheng ma?', meaning: 'Ơ? Anh không phải anh Vương Minh sao?' },
      { speaker: 'B', hanzi: '我叫王大海，我的朋友也晚了。', pinyin: 'Wǒ jiào Wáng Dàhǎi, wǒ de péngyou yě wǎn le.', meaning: 'Anh tên Vương Đại Hải, bạn anh cũng đến muộn.' },
      { speaker: 'A', hanzi: '太不好意思了！我找错人了！', pinyin: 'Tài bù hǎoyìsi le! Wǒ zhǎocuò rén le!', meaning: 'Ngại quá! Em tìm nhầm người rồi!' },
      { speaker: 'B', hanzi: '没事儿。他们还没来，咱们先喝茶吧！', pinyin: 'Méi shìr. Tāmen hái méi lái, zánmen xiān hē chá ba!', meaning: 'Không sao. Họ chưa đến, mình cứ uống trà trước đi!' }
    ]
  },
  {
    key: 'ds-gianh-tra-tien',
    icon: '💳',
    title: 'Để tớ trả tiền!',
    level: 'HSK2',
    roles: { A: 'Bạn thân', B: 'Bạn' },
    voices: { A: 'youngman', B: 'boy' },
    lines: [
      { speaker: 'A', hanzi: '吃饱了吗？今天我请客！', pinyin: 'Chībǎo le ma? Jīntiān wǒ qǐngkè!', meaning: 'Ăn no chưa? Hôm nay tớ mời!' },
      { speaker: 'B', hanzi: '不行，上次就是你请的。', pinyin: 'Bù xíng, shàng cì jiù shì nǐ qǐng de.', meaning: 'Không được, lần trước cậu mời rồi.' },
      { speaker: 'A', hanzi: '别客气，我这个月收入不错。', pinyin: 'Bié kèqi, wǒ zhège yuè shōurù búcuò.', meaning: 'Khách sáo gì, tháng này thu nhập tớ khá mà.' },
      { speaker: 'B', hanzi: '那咱们一人一半吧。', pinyin: 'Nà zánmen yì rén yíbàn ba.', meaning: 'Vậy mỗi đứa một nửa nhé.' },
      { speaker: 'A', hanzi: '你再这么说，我就生气了！', pinyin: 'Nǐ zài zhème shuō, wǒ jiù shēngqì le!', meaning: 'Cậu còn nói thế là tớ giận đấy!' },
      { speaker: 'B', hanzi: '好吧，那谢谢你了！', pinyin: 'Hǎo ba, nà xièxie nǐ le!', meaning: 'Thôi được, vậy cảm ơn cậu nhé!' },
      { speaker: 'A', hanzi: '不好意思……我的手机没电了，银行卡也没带。', pinyin: 'Bù hǎoyìsi... Wǒ de shǒujī méi diàn le, yínhángkǎ yě méi dài.', meaning: 'Ngại quá... Điện thoại tớ hết pin, thẻ ngân hàng cũng không mang.' },
      { speaker: 'B', hanzi: '我早就想到了！一共多少钱？', pinyin: 'Wǒ zǎojiù xiǎngdào le! Yígòng duōshao qián?', meaning: 'Tớ biết ngay mà! Tổng cộng bao nhiêu?' },
      { speaker: 'A', hanzi: '三百二十块。下次一定我请！', pinyin: 'Sānbǎi èrshí kuài. Xià cì yídìng wǒ qǐng!', meaning: 'Ba trăm hai mươi tệ. Lần sau nhất định tớ mời!' },
      { speaker: 'B', hanzi: '好，下次我给你带一个满电的手机！', pinyin: 'Hǎo, xià cì wǒ gěi nǐ dài yí gè mǎn diàn de shǒujī!', meaning: 'Được, lần sau tớ mang cho cậu một cái điện thoại đầy pin!' }
    ]
  },
  {
    key: 'ds-bo-di-dau',
    icon: '🕺',
    title: 'Dạo này tối nào bố cũng ra ngoài',
    level: 'HSK3',
    roles: { A: 'Con gái', B: 'Bố' },
    voices: { A: 'girl', B: 'uncle' },
    lines: [
      { speaker: 'A', hanzi: '爸，您最近晚上总是出门，到底去哪儿了？', pinyin: 'Bà, nín zuìjìn wǎnshang zǒngshì chūmén, dàodǐ qù nǎr le?', meaning: 'Bố ơi, dạo này tối nào bố cũng ra ngoài, rốt cuộc bố đi đâu thế?' },
      { speaker: 'B', hanzi: '没去哪儿，就是随便散散步。', pinyin: 'Méi qù nǎr, jiùshì suíbiàn sànsan bù.', meaning: 'Có đi đâu đâu, chỉ đi dạo loanh quanh thôi.' },
      { speaker: 'A', hanzi: '散步需要穿新皮鞋吗？', pinyin: 'Sànbù xūyào chuān xīn píxié ma?', meaning: 'Đi dạo mà cần mang giày da mới ạ?' },
      { speaker: 'B', hanzi: '这……这双鞋舒服啊。', pinyin: 'Zhè... Zhè shuāng xié shūfu a.', meaning: 'Ờ... thì đôi giày này êm chân mà.' },
      { speaker: 'A', hanzi: '妈妈觉得很奇怪，让我来打听一下儿。', pinyin: 'Māma juéde hěn qíguài, ràng wǒ lái dǎting yíxiàr.', meaning: 'Mẹ thấy lạ lắm, bảo con hỏi dò xem sao.' },
      { speaker: 'B', hanzi: '千万别告诉她！其实，我在公园学跳舞。', pinyin: 'Qiānwàn bié gàosu tā! Qíshí, wǒ zài gōngyuán xué tiàowǔ.', meaning: 'Tuyệt đối đừng nói với mẹ! Thật ra bố đang học khiêu vũ ở công viên.' },
      { speaker: 'A', hanzi: '跳舞？您以前不是最反对跳舞吗？', pinyin: 'Tiàowǔ? Nín yǐqián bú shì zuì fǎnduì tiàowǔ ma?', meaning: 'Khiêu vũ? Trước đây bố phản đối chuyện nhảy nhót nhất mà?' },
      { speaker: 'B', hanzi: '下个月是我们结婚三十周年，我想请她跳一次舞。', pinyin: 'Xià gè yuè shì wǒmen jiéhūn sānshí zhōunián, wǒ xiǎng qǐng tā tiào yí cì wǔ.', meaning: 'Tháng sau là kỷ niệm ba mươi năm ngày cưới, bố muốn mời mẹ nhảy một điệu.' },
      { speaker: 'A', hanzi: '爸，我太感动了！您放心，我什么都不说。', pinyin: 'Bà, wǒ tài gǎndòng le! Nín fàngxīn, wǒ shénme dōu bù shuō.', meaning: 'Bố ơi, con cảm động quá! Bố yên tâm, con không nói gì đâu.' },
      { speaker: 'B', hanzi: '那你快来帮我练练，我的脚总是不听话！', pinyin: 'Nà nǐ kuài lái bāng wǒ liànlian, wǒ de jiǎo zǒngshì bù tīnghuà!', meaning: 'Vậy mau lại đây tập với bố, chân bố cứ không chịu nghe lời!' }
    ]
  },
  {
    key: 'ds-mua-ke-sach-cu',
    icon: '📚',
    title: 'Mua kệ sách cũ trên mạng',
    level: 'HSK3',
    roles: { A: 'Bạn', B: 'Người bán' },
    me: 'A',
    voices: { A: 'boy', B: 'lady' },
    lines: [
      { speaker: 'A', hanzi: '您好，您在网上卖的那个书架还在吗？', pinyin: 'Nín hǎo, nín zài wǎngshàng mài de nàge shūjià hái zài ma?', meaning: 'Chào chị, cái kệ sách chị rao trên mạng còn không ạ?' },
      { speaker: 'B', hanzi: '还在。只用了半年，看起来跟新的一样。', pinyin: 'Hái zài. Zhǐ yòng le bàn nián, kàn qǐlai gēn xīn de yíyàng.', meaning: 'Còn em. Mới dùng nửa năm, trông như mới.' },
      { speaker: 'A', hanzi: '那您为什么要卖呢？有什么毛病吗？', pinyin: 'Nà nín wèi shénme yào mài ne? Yǒu shénme máobìng ma?', meaning: 'Thế sao chị lại bán ạ? Nó có bị gì không?' },
      { speaker: 'B', hanzi: '没毛病，我马上要搬家，新房子放不下。', pinyin: 'Méi máobìng, wǒ mǎshàng yào bānjiā, xīn fángzi fàng bu xià.', meaning: 'Không bị gì cả, chị sắp chuyển nhà, nhà mới không để vừa.' },
      { speaker: 'A', hanzi: '价格能不能再便宜一点儿？', pinyin: 'Jiàgé néng bu néng zài piányi yìdiǎnr?', meaning: 'Giá bớt thêm chút được không chị?' },
      { speaker: 'B', hanzi: '你自己来搬的话，只收你一百块。', pinyin: 'Nǐ zìjǐ lái bān de huà, zhǐ shōu nǐ yìbǎi kuài.', meaning: 'Em tự đến khuân thì chị chỉ lấy một trăm tệ.' },
      { speaker: 'A', hanzi: '太好了！我周末过去，您家在几层？', pinyin: 'Tài hǎo le! Wǒ zhōumò guòqu, nín jiā zài jǐ céng?', meaning: 'Hay quá! Cuối tuần em qua, nhà chị tầng mấy ạ?' },
      { speaker: 'B', hanzi: '六层。对了，我们这座楼没有电梯。', pinyin: 'Liù céng. Duì le, wǒmen zhè zuò lóu méiyǒu diàntī.', meaning: 'Tầng sáu. À, tòa nhà này không có thang máy đâu nhé.' },
      { speaker: 'A', hanzi: '啊？那……能不能再便宜五十块？', pinyin: 'Á? Nà... Néng bu néng zài piányi wǔshí kuài?', meaning: 'Hả? Vậy... bớt thêm năm mươi tệ nữa được không ạ?' },
      { speaker: 'B', hanzi: '行！我再送你一瓶果汁，搬累了喝！', pinyin: 'Xíng! Wǒ zài sòng nǐ yì píng guǒzhī, bānlèi le hē!', meaning: 'Được! Chị tặng thêm chai nước trái cây, khuân mệt thì uống!' }
    ]
  },
  {
    key: 'ds-diem-kem',
    icon: '📝',
    title: 'Bảng điểm của bố ngày xưa',
    level: 'HSK3',
    roles: { A: 'Bố', B: 'Con trai' },
    voices: { A: 'man', B: 'kidboy' },
    lines: [
      { speaker: 'A', hanzi: '考试成绩出来了吧？给我看看。', pinyin: 'Kǎoshì chéngjì chūlai le ba? Gěi wǒ kànkan.', meaning: 'Có điểm thi rồi phải không? Đưa bố xem nào.' },
      { speaker: 'B', hanzi: '爸，您先答应我，千万别生气。', pinyin: 'Bà, nín xiān dāying wǒ, qiānwàn bié shēngqì.', meaning: 'Bố ơi, bố hứa trước là đừng giận con nhé.' },
      { speaker: 'A', hanzi: '五十八分？你平时到底是怎么复习的？', pinyin: 'Wǔshíbā fēn? Nǐ píngshí dàodǐ shì zěnme fùxí de?', meaning: 'Năm mươi tám điểm? Bình thường con ôn bài kiểu gì thế?' },
      { speaker: 'B', hanzi: '题目太难了，大家考得都不好。', pinyin: 'Tímù tài nán le, dàjiā kǎo de dōu bù hǎo.', meaning: 'Đề khó quá, cả lớp ai thi cũng kém ạ.' },
      { speaker: 'A', hanzi: '别找理由！我小时候成绩一直排名第一。', pinyin: 'Bié zhǎo lǐyóu! Wǒ xiǎoshíhou chéngjì yìzhí páimíng dì-yī.', meaning: 'Đừng kiếm cớ! Hồi nhỏ bố lúc nào cũng đứng nhất.' },
      { speaker: 'B', hanzi: '真的吗？可是奶奶刚给我看了您的旧作业本。', pinyin: 'Zhēn de ma? Kěshì nǎinai gāng gěi wǒ kàn le nín de jiù zuòyèběn.', meaning: 'Thật ạ? Nhưng bà vừa cho con xem vở bài tập cũ của bố.' },
      { speaker: 'A', hanzi: '什么？那里面……有什么？', pinyin: 'Shénme? Nà lǐmiàn... yǒu shénme?', meaning: 'Cái gì? Trong đó... có gì?' },
      { speaker: 'B', hanzi: '老师写着：“四十五分，请家长马上来学校！”', pinyin: 'Lǎoshī xiězhe: "Sìshíwǔ fēn, qǐng jiāzhǎng mǎshàng lái xuéxiào!"', meaning: 'Cô giáo ghi: "Bốn mươi lăm điểm, mời phụ huynh đến trường ngay!"' },
      { speaker: 'A', hanzi: '这个……成绩只能说明过去，重要的是继续努力。', pinyin: 'Zhège... Chéngjì zhǐ néng shuōmíng guòqù, zhòngyào de shì jìxù nǔlì.', meaning: 'Ờ thì... điểm số chỉ nói lên quá khứ, quan trọng là tiếp tục cố gắng.' },
      { speaker: 'B', hanzi: '爸，您说得真对！咱们一起努力吧！', pinyin: 'Bà, nín shuō de zhēn duì! Zánmen yìqǐ nǔlì ba!', meaning: 'Bố nói đúng quá ạ! Bố con mình cùng cố gắng nhé!' }
    ]
  },
  {
    key: 'ds-doi-vay-cho-vo',
    icon: '👗',
    title: 'Đổi váy cho vợ',
    level: 'HSK3',
    roles: { A: 'Nhân viên', B: 'Khách' },
    voices: { A: 'girl', B: 'man' },
    lines: [
      { speaker: 'A', hanzi: '您好，请问您需要什么？', pinyin: 'Nín hǎo, qǐngwèn nín xūyào shénme?', meaning: 'Chào anh, anh cần gì ạ?' },
      { speaker: 'B', hanzi: '我想退这条裙子，昨天刚买的。', pinyin: 'Wǒ xiǎng tuì zhè tiáo qúnzi, zuótiān gāng mǎi de.', meaning: 'Anh muốn trả cái váy này, mới mua hôm qua.' },
      { speaker: 'A', hanzi: '裙子有什么问题吗？', pinyin: 'Qúnzi yǒu shénme wèntí ma?', meaning: 'Váy có vấn đề gì không ạ?' },
      { speaker: 'B', hanzi: '没有，是我太太不喜欢这个颜色。', pinyin: 'Méiyǒu, shì wǒ tàitai bù xǐhuan zhège yánsè.', meaning: 'Không, tại vợ anh không thích màu này.' },
      { speaker: 'A', hanzi: '那可以换一条，蓝色的和绿色的都有。', pinyin: 'Nà kěyǐ huàn yì tiáo, lánsè de hé lǜsè de dōu yǒu.', meaning: 'Vậy anh đổi cái khác cũng được, có màu xanh dương và xanh lá ạ.' },
      { speaker: 'B', hanzi: '她觉得蓝色太普通，绿色显得老。', pinyin: 'Tā juéde lánsè tài pǔtōng, lǜsè xiǎnde lǎo.', meaning: 'Cô ấy thấy xanh dương thì bình thường quá, xanh lá thì trông già.' },
      { speaker: 'A', hanzi: '那最好请她亲自来选。', pinyin: 'Nà zuìhǎo qǐng tā qīnzì lái xuǎn.', meaning: 'Vậy tốt nhất là mời chị nhà đích thân đến chọn ạ.' },
      { speaker: 'B', hanzi: '不行！她说，连礼物都不会选，还结什么婚？', pinyin: 'Bù xíng! Tā shuō, lián lǐwù dōu bú huì xuǎn, hái jié shénme hūn?', meaning: 'Không được! Cô ấy bảo đến món quà còn không biết chọn thì cưới xin nỗi gì?' },
      { speaker: 'A', hanzi: '我明白了。您先发几张照片，让她自己决定。', pinyin: 'Wǒ míngbai le. Nín xiān fā jǐ zhāng zhàopiàn, ràng tā zìjǐ juédìng.', meaning: 'Em hiểu rồi. Anh gửi vài tấm ảnh trước, để chị ấy tự quyết.' },
      { speaker: 'B', hanzi: '她回了！她说：“还是第一条最好看，别换了！”', pinyin: 'Tā huí le! Tā shuō: "Háishi dì-yī tiáo zuì hǎokàn, bié huàn le!"', meaning: 'Cô ấy trả lời rồi! Cô ấy bảo: "Vẫn là cái đầu tiên đẹp nhất, đừng đổi nữa!"' }
    ]
  },
  {
    key: 'ds-tien-trong-ao',
    icon: '🧥',
    title: 'Năm trăm tệ trong áo khoác',
    level: 'HSK3',
    roles: { A: 'Vợ', B: 'Chồng' },
    voices: { A: 'lady', B: 'man' },
    lines: [
      { speaker: 'A', hanzi: '天气暖和了，快来帮我整理衣服。', pinyin: 'Tiānqì nuǎnhuo le, kuài lái bāng wǒ zhěnglǐ yīfu.', meaning: 'Trời ấm rồi, mau lại giúp em dọn quần áo nào.' },
      { speaker: 'B', hanzi: '来了。这件旧大衣不穿了，送人吧。', pinyin: 'Lái le. Zhè jiàn jiù dàyī bù chuān le, sòng rén ba.', meaning: 'Đây đây. Áo khoác cũ này không mặc nữa, đem cho đi.' },
      { speaker: 'A', hanzi: '等一下儿，先检查一下儿里面有没有东西。', pinyin: 'Děng yíxiàr, xiān jiǎnchá yíxiàr lǐmiàn yǒu méiyǒu dōngxi.', meaning: 'Khoan đã, kiểm tra xem bên trong có gì không.' },
      { speaker: 'B', hanzi: '不必检查，根本什么都没有！', pinyin: 'Búbì jiǎnchá, gēnběn shénme dōu méiyǒu!', meaning: 'Khỏi kiểm tra, làm gì có cái gì đâu!' },
      { speaker: 'A', hanzi: '那你紧张什么？把大衣给我。', pinyin: 'Nà nǐ jǐnzhāng shénme? Bǎ dàyī gěi wǒ.', meaning: 'Thế anh căng thẳng cái gì? Đưa áo đây em xem.' },
      { speaker: 'B', hanzi: '好吧……里面有五百块钱。', pinyin: 'Hǎo ba... Lǐmiàn yǒu wǔbǎi kuài qián.', meaning: 'Thôi được... trong đó có năm trăm tệ.' },
      { speaker: 'A', hanzi: '原来你把钱存在这儿了！打算买什么？', pinyin: 'Yuánlái nǐ bǎ qián cún zài zhèr le! Dǎsuàn mǎi shénme?', meaning: 'Hóa ra anh gửi tiền ở đây! Định mua gì?' },
      { speaker: 'B', hanzi: '你下个月过生日，我本来想给你买条裙子。', pinyin: 'Nǐ xià gè yuè guò shēngrì, wǒ běnlái xiǎng gěi nǐ mǎi tiáo qúnzi.', meaning: 'Tháng sau sinh nhật em, anh vốn định mua tặng em cái váy.' },
      { speaker: 'A', hanzi: '真的啊？那我就当没看见，快放回去吧。', pinyin: 'Zhēn de a? Nà wǒ jiù dàng méi kànjiàn, kuài fàng huíqu ba.', meaning: 'Thật á? Vậy em coi như chưa thấy gì, cất lại đi anh.' },
      { speaker: 'B', hanzi: '谢谢！对了，那些旧鞋你别动，我自己整理！', pinyin: 'Xièxie! Duì le, nàxiē jiù xié nǐ bié dòng, wǒ zìjǐ zhěnglǐ!', meaning: 'Cảm ơn em! À, mấy đôi giày cũ kia em đừng đụng vào, để anh tự dọn!' }
    ]
  },
  {
    key: 'ds-xin-nghi-om',
    icon: '🏖️',
    title: 'Xin nghỉ ốm',
    level: 'HSK3',
    roles: { A: 'Giám đốc', B: 'Bạn' },
    voices: { A: 'man', B: 'girl' },
    lines: [
      { speaker: 'A', hanzi: '喂，小李，你的感冒好点儿了吗？', pinyin: 'Wéi, Xiǎo Lǐ, nǐ de gǎnmào hǎo diǎnr le ma?', meaning: 'Alo, Tiểu Lý, em đỡ cảm chưa?' },
      { speaker: 'B', hanzi: '经理，头还是很疼，今天恐怕去不了公司。', pinyin: 'Jīnglǐ, tóu háishi hěn téng, jīntiān kǒngpà qù bu liǎo gōngsī.', meaning: 'Giám đốc ơi, đầu em vẫn đau lắm, hôm nay e là không đến công ty được.' },
      { speaker: 'A', hanzi: '那你好好休息。对了，大海漂亮吗？', pinyin: 'Nà nǐ hǎohāo xiūxi. Duì le, dàhǎi piàoliang ma?', meaning: 'Vậy em nghỉ ngơi đi. À này, biển có đẹp không?' },
      { speaker: 'B', hanzi: '什么……什么大海？', pinyin: 'Shénme... Shénme dàhǎi?', meaning: 'Biển... biển nào ạ?' },
      { speaker: 'A', hanzi: '你十分钟以前发了一张照片，阳光很好啊。', pinyin: 'Nǐ shí fēnzhōng yǐqián fā le yì zhāng zhàopiàn, yángguāng hěn hǎo a.', meaning: 'Mười phút trước em đăng một tấm ảnh, nắng đẹp lắm mà.' },
      { speaker: 'B', hanzi: '那是去年拍的，我刚刚才整理出来。', pinyin: 'Nà shì qùnián pāi de, wǒ gānggāng cái zhěnglǐ chūlai.', meaning: 'Ảnh đó chụp năm ngoái ạ, em vừa mới lục ra thôi.' },
      { speaker: 'A', hanzi: '可是照片里还有我呢。', pinyin: 'Kěshì zhàopiàn li hái yǒu wǒ ne.', meaning: 'Nhưng trong ảnh còn có cả anh nữa cơ.' },
      { speaker: 'B', hanzi: '啊？您现在到底在哪儿？', pinyin: 'Á? Nín xiànzài dàodǐ zài nǎr?', meaning: 'Hả? Rốt cuộc giờ anh đang ở đâu ạ?' },
      { speaker: 'A', hanzi: '往后看！我也请假了，咱们都别告诉别人。', pinyin: 'Wǎng hòu kàn! Wǒ yě qǐngjià le, zánmen dōu bié gàosu biéren.', meaning: 'Nhìn ra sau đi! Anh cũng xin nghỉ, cả hai đừng nói với ai nhé.' },
      { speaker: 'B', hanzi: '明白！经理，您想喝什么？我请客！', pinyin: 'Míngbai! Jīnglǐ, nín xiǎng hē shénme? Wǒ qǐngkè!', meaning: 'Em hiểu rồi! Giám đốc muốn uống gì ạ? Em mời!' }
    ]
  },
  {
    key: 'ds-so-tiem',
    icon: '💉',
    title: 'Người lớn cũng sợ tiêm',
    level: 'HSK4',
    roles: { A: 'Y tá', B: 'Bệnh nhân' },
    voices: { A: 'woman', B: 'man' },
    lines: [
      { speaker: 'A', hanzi: '放松点儿，打针一点儿都不疼。', pinyin: 'Fàngsōng diǎnr, dǎzhēn yìdiǎnr dōu bù téng.', meaning: 'Anh thả lỏng nào, tiêm không đau chút nào đâu.' },
      { speaker: 'B', hanzi: '等等！护士，能不能用吃药代替打针？', pinyin: 'Děngdeng! Hùshi, néng bu néng yòng chī yào dàitì dǎzhēn?', meaning: 'Khoan đã! Y tá ơi, uống thuốc thay cho tiêm được không?' },
      { speaker: 'A', hanzi: '不行，大夫说打针效果更好。请您先脱掉外套。', pinyin: 'Bù xíng, dàifu shuō dǎzhēn xiàoguǒ gèng hǎo. Qǐng nín xiān tuōdiào wàitào.', meaning: 'Không được, bác sĩ bảo tiêm hiệu quả hơn. Mời anh cởi áo khoác ra trước.' },
      { speaker: 'B', hanzi: '万一我受不了怎么办？', pinyin: 'Wànyī wǒ shòubuliǎo zěnme bàn?', meaning: 'Lỡ tôi chịu không nổi thì sao?' },
      { speaker: 'A', hanzi: '想点儿开心的事吧。您有孩子吗？', pinyin: 'Xiǎng diǎnr kāixīn de shì ba. Nín yǒu háizi ma?', meaning: 'Anh nghĩ đến chuyện vui đi. Anh có con chưa?' },
      { speaker: 'B', hanzi: '有，我女儿五岁，打针从来不哭，特别勇敢。', pinyin: 'Yǒu, wǒ nǚ\'ér wǔ suì, dǎzhēn cónglái bù kū, tèbié yǒnggǎn.', meaning: 'Có, con gái tôi năm tuổi, tiêm chưa bao giờ khóc, dũng cảm lắm.' },
      { speaker: 'A', hanzi: '那您更应该向她学习啊。', pinyin: 'Nà nín gèng yīnggāi xiàng tā xuéxí a.', meaning: 'Vậy anh càng nên học theo cháu chứ.' },
      { speaker: 'B', hanzi: '您说得对。来吧，我准备好了！', pinyin: 'Nín shuō de duì. Lái ba, wǒ zhǔnbèi hǎo le!', meaning: 'Cô nói đúng. Nào, tôi sẵn sàng rồi!' },
      { speaker: 'A', hanzi: '已经打完了，您可以走了。', pinyin: 'Yǐjīng dǎwán le, nín kěyǐ zǒu le.', meaning: 'Tiêm xong rồi, anh về được rồi ạ.' },
      { speaker: 'B', hanzi: '什么？竟然不疼！麻烦您替我保密，别告诉我女儿！', pinyin: 'Shénme? Jìngrán bù téng! Máfan nín tì wǒ bǎomì, bié gàosu wǒ nǚ\'ér!', meaning: 'Hả? Không đau thật! Phiền cô giữ bí mật giúp tôi, đừng kể với con gái tôi nhé!' }
    ]
  },
  {
    key: 'ds-giam-can-tra-sua',
    icon: '🧋',
    title: 'Giảm cân và trà sữa',
    level: 'HSK4',
    roles: { A: 'Cô bạn muốn giảm cân', B: 'Bạn' },
    voices: { A: 'girl', B: 'woman' },
    lines: [
      { speaker: 'A', hanzi: '从今天起，我正式开始减肥，晚上只吃黄瓜。', pinyin: 'Cóng jīntiān qǐ, wǒ zhèngshì kāishǐ jiǎnféi, wǎnshang zhǐ chī huánggua.', meaning: 'Từ hôm nay tớ chính thức giảm cân, buổi tối chỉ ăn dưa chuột.' },
      { speaker: 'B', hanzi: '上个月你也这么说，究竟坚持了几天？', pinyin: 'Shàng gè yuè nǐ yě zhème shuō, jiūjìng jiānchí le jǐ tiān?', meaning: 'Tháng trước cậu cũng nói thế, rốt cuộc được mấy ngày?' },
      { speaker: 'A', hanzi: '三天。但是这次不同，我连健身卡都办了。', pinyin: 'Sān tiān. Dànshì zhè cì bù tóng, wǒ lián jiànshēnkǎ dōu bàn le.', meaning: 'Ba ngày. Nhưng lần này khác, tớ làm cả thẻ tập gym rồi.' },
      { speaker: 'B', hanzi: '可是我刚点了奶茶，今天打折，买一杯送一杯。', pinyin: 'Kěshì wǒ gāng diǎn le nǎichá, jīntiān dǎzhé, mǎi yì bēi sòng yì bēi.', meaning: 'Nhưng tớ vừa đặt trà sữa, hôm nay khuyến mãi, mua một tặng một.' },
      { speaker: 'A', hanzi: '奶茶？……是什么味儿的？', pinyin: 'Nǎichá? ... Shì shénme wèir de?', meaning: 'Trà sữa á? ... Vị gì thế?' },
      { speaker: 'B', hanzi: '巧克力味儿的。既然你要减肥，那我一个人喝两杯吧。', pinyin: 'Qiǎokèlì wèir de. Jìrán nǐ yào jiǎnféi, nà wǒ yí gè rén hē liǎng bēi ba.', meaning: 'Vị sô cô la. Cậu đã muốn giảm cân thì tớ uống một mình hai cốc vậy.' },
      { speaker: 'A', hanzi: '等等！你一个人喝不完，我帮你喝一杯。', pinyin: 'Děngdeng! Nǐ yí gè rén hē bu wán, wǒ bāng nǐ hē yì bēi.', meaning: 'Khoan! Một mình cậu uống không hết đâu, để tớ uống giúp một cốc.' },
      { speaker: 'B', hanzi: '那减肥的事怎么办？', pinyin: 'Nà jiǎnféi de shì zěnme bàn?', meaning: 'Thế chuyện giảm cân thì sao?' },
      { speaker: 'A', hanzi: '减肥需要力气，不喝奶茶，哪儿来的力气？', pinyin: 'Jiǎnféi xūyào lìqi, bù hē nǎichá, nǎr lái de lìqi?', meaning: 'Giảm cân cần có sức, không uống trà sữa thì lấy đâu ra sức?' },
      { speaker: 'B', hanzi: '你总是有道理！明天我跟你一起去健身！', pinyin: 'Nǐ zǒngshì yǒu dàolǐ! Míngtiān wǒ gēn nǐ yìqǐ qù jiànshēn!', meaning: 'Cậu lúc nào cũng có lý! Mai tớ đi tập cùng cậu!' }
    ]
  },
  {
    key: 'ds-giao-nham-mon',
    icon: '🛵',
    title: 'Đồ ăn giao nhầm nhà',
    level: 'HSK4',
    roles: { A: 'Người giao hàng', B: 'Bạn' },
    voices: { A: 'youngman', B: 'lady' },
    lines: [
      { speaker: 'A', hanzi: '您好，您的外卖到了，我放在您家门口了。', pinyin: 'Nín hǎo, nín de wàimài dào le, wǒ fàng zài nín jiā ménkǒu le.', meaning: 'Chào chị, đồ ăn của chị đến rồi, em để ở cửa nhà chị nhé.' },
      { speaker: 'B', hanzi: '门口？我开门看了，什么都没有啊。', pinyin: 'Ménkǒu? Wǒ kāimén kàn le, shénme dōu méiyǒu a.', meaning: 'Ở cửa à? Tôi mở cửa xem rồi, có gì đâu.' },
      { speaker: 'A', hanzi: '不可能啊，我还拍了照片，门口摆着一把红色的伞。', pinyin: 'Bù kěnéng a, wǒ hái pāi le zhàopiàn, ménkǒu bǎizhe yì bǎ hóngsè de sǎn.', meaning: 'Không thể nào, em còn chụp ảnh mà, trước cửa có để một cái ô màu đỏ.' },
      { speaker: 'B', hanzi: '我家没有红伞。你确认一下地址，我是二号楼。', pinyin: 'Wǒ jiā méiyǒu hóng sǎn. Nǐ quèrèn yíxià dìzhǐ, wǒ shì èr hào lóu.', meaning: 'Nhà tôi không có ô đỏ. Em kiểm tra lại địa chỉ đi, tôi ở tòa số hai.' },
      { speaker: 'A', hanzi: '坏了，我太粗心了，送到三号楼了！', pinyin: 'Huài le, wǒ tài cūxīn le, sòngdào sān hào lóu le!', meaning: 'Chết rồi, em bất cẩn quá, giao sang tòa số ba mất rồi!' },
      { speaker: 'B', hanzi: '别着急，路上注意安全，晚点儿没关系。', pinyin: 'Bié zháojí, lùshang zhùyì ānquán, wǎn diǎnr méi guānxi.', meaning: 'Đừng cuống, đi đường cẩn thận, muộn một chút không sao.' },
      { speaker: 'A', hanzi: '谢谢您的理解！我马上回去取，大约五分钟。', pinyin: 'Xièxie nín de lǐjiě! Wǒ mǎshàng huíqu qǔ, dàyuē wǔ fēnzhōng.', meaning: 'Cảm ơn chị thông cảm! Em quay lại lấy ngay, khoảng năm phút ạ.' },
      { speaker: 'B', hanzi: '好，我等你。……怎么样，找到了吗？', pinyin: 'Hǎo, wǒ děng nǐ. ... Zěnmeyàng, zhǎodào le ma?', meaning: 'Được, tôi chờ. ... Sao rồi, tìm thấy chưa?' },
      { speaker: 'A', hanzi: '找到了，不过那家人以为是朋友送的，已经开始吃了！', pinyin: 'Zhǎodào le, búguò nà jiā rén yǐwéi shì péngyou sòng de, yǐjīng kāishǐ chī le!', meaning: 'Tìm thấy rồi ạ, nhưng nhà đó tưởng bạn gửi tặng nên đang ăn rồi!' },
      { speaker: 'B', hanzi: '那请你转告他们，至少给我留一口汤！', pinyin: 'Nà qǐng nǐ zhuǎngào tāmen, zhìshǎo gěi wǒ liú yì kǒu tāng!', meaning: 'Thế nhờ em nhắn với họ, ít nhất chừa cho tôi một ngụm canh!' }
    ]
  },
  {
    key: 'ds-ai-rua-bat',
    icon: '🍽️',
    title: 'Hôm nay ai rửa bát?',
    level: 'HSK4',
    roles: { A: 'Vợ', B: 'Chồng' },
    voices: { A: 'lady', B: 'youngman' },
    lines: [
      { speaker: 'A', hanzi: '今天该谁洗碗了？', pinyin: 'Jīntiān gāi shéi xǐ wǎn le?', meaning: 'Hôm nay đến lượt ai rửa bát nhỉ?' },
      { speaker: 'B', hanzi: '按规则应该是你。咱们比一比吧，谁先说话，谁就去洗。', pinyin: 'Àn guīzé yīnggāi shì nǐ. Zánmen bǐ yì bǐ ba, shéi xiān shuōhuà, shéi jiù qù xǐ.', meaning: 'Theo luật thì là em. Hay mình thi đi, ai nói trước thì người đó rửa.' },
      { speaker: 'A', hanzi: '同意。现在开始！', pinyin: 'Tóngyì. Xiànzài kāishǐ!', meaning: 'Đồng ý. Bắt đầu nào!' },
      { speaker: 'B', hanzi: '喂，妈，您找我有事儿吗？', pinyin: 'Wéi, mā, nín zhǎo wǒ yǒu shìr ma?', meaning: 'Alo, mẹ ạ, mẹ tìm con có việc gì không?' },
      { speaker: 'A', hanzi: '你输了！是我发微信请妈打的电话！', pinyin: 'Nǐ shū le! Shì wǒ fā wēixìn qǐng mā dǎ de diànhuà!', meaning: 'Anh thua rồi! Là em nhắn WeChat nhờ mẹ gọi đấy!' },
      { speaker: 'B', hanzi: '你竟然跟我妈合作！这不公平！', pinyin: 'Nǐ jìngrán gēn wǒ mā hézuò! Zhè bù gōngpíng!', meaning: 'Em dám bắt tay với mẹ anh! Không công bằng!' },
      { speaker: 'A', hanzi: '规则里可没禁止打电话。', pinyin: 'Guīzé li kě méi jìnzhǐ dǎ diànhuà.', meaning: 'Trong luật đâu có cấm gọi điện thoại.' },
      { speaker: 'B', hanzi: '好吧，我承认失败。不过明天的晚饭由你负责。', pinyin: 'Hǎo ba, wǒ chéngrèn shībài. Búguò míngtiān de wǎnfàn yóu nǐ fùzé.', meaning: 'Thôi được, anh nhận thua. Nhưng bữa tối mai em phải lo đấy.' },
      { speaker: 'A', hanzi: '没问题，反正妈说她明天来给咱们做！', pinyin: 'Méi wèntí, fǎnzhèng mā shuō tā míngtiān lái gěi zánmen zuò!', meaning: 'Không thành vấn đề, đằng nào mẹ cũng bảo mai sang nấu cho mình rồi!' }
    ]
  },
  {
    key: 'ds-tin-gia',
    icon: '🍎',
    title: 'Mẹ tin chuyện trên mạng',
    level: 'HSK4',
    roles: { A: 'Mẹ', B: 'Con trai' },
    voices: { A: 'aunt', B: 'boy' },
    lines: [
      { speaker: 'A', hanzi: '我给你发了一篇文章，你看了没有？', pinyin: 'Wǒ gěi nǐ fā le yì piān wénzhāng, nǐ kàn le méiyǒu?', meaning: 'Mẹ gửi cho con một bài viết, con đọc chưa?' },
      { speaker: 'B', hanzi: '看了，说晚上千万不能吃苹果。妈，这根本不科学。', pinyin: 'Kàn le, shuō wǎnshang qiānwàn bù néng chī píngguǒ. Mā, zhè gēnběn bù kēxué.', meaning: 'Đọc rồi ạ, bảo buổi tối tuyệt đối không được ăn táo. Mẹ ơi, cái này chẳng khoa học gì cả.' },
      { speaker: 'A', hanzi: '怎么不科学？上面说是著名专家研究的。', pinyin: 'Zěnme bù kēxué? Shàngmiàn shuō shì zhùmíng zhuānjiā yánjiū de.', meaning: 'Sao lại không khoa học? Trên đó nói là chuyên gia nổi tiếng nghiên cứu mà.' },
      { speaker: 'B', hanzi: '哪位专家？文章里连名字都没有。', pinyin: 'Nǎ wèi zhuānjiā? Wénzhāng li lián míngzi dōu méiyǒu.', meaning: 'Chuyên gia nào? Trong bài đến cái tên cũng không có.' },
      { speaker: 'A', hanzi: '可是你王阿姨也转了，大家都很相信。', pinyin: 'Kěshì nǐ Wáng āyí yě zhuǎn le, dàjiā dōu hěn xiāngxìn.', meaning: 'Nhưng cô Vương cũng chia sẻ rồi, ai cũng tin mà.' },
      { speaker: 'B', hanzi: '信的人多，未必就是真的。以后您先问问我。', pinyin: 'Xìn de rén duō, wèibì jiù shì zhēn de. Yǐhòu nín xiān wènwen wǒ.', meaning: 'Nhiều người tin chưa chắc đã là thật. Sau này mẹ cứ hỏi con trước.' },
      { speaker: 'A', hanzi: '那怎么办？我把苹果全送给楼下的李叔叔了。', pinyin: 'Nà zěnme bàn? Wǒ bǎ píngguǒ quán sònggěi lóuxià de Lǐ shūshu le.', meaning: 'Thế làm sao đây? Mẹ đem hết táo cho chú Lý tầng dưới rồi.' },
      { speaker: 'B', hanzi: '全送了？那是我昨天刚给您买的！', pinyin: 'Quán sòng le? Nà shì wǒ zuótiān gāng gěi nín mǎi de!', meaning: 'Cho hết rồi ạ? Táo con mới mua cho mẹ hôm qua mà!' },
      { speaker: 'A', hanzi: '他也送了咱们一箱香蕉，他说香蕉晚上也不能吃！', pinyin: 'Tā yě sòng le zánmen yì xiāng xiāngjiāo, tā shuō xiāngjiāo wǎnshang yě bù néng chī!', meaning: 'Chú ấy cũng cho nhà mình một thùng chuối, chú bảo buổi tối cũng không được ăn chuối!' },
      { speaker: 'B', hanzi: '那正好，咱们现在就吃！', pinyin: 'Nà zhènghǎo, zánmen xiànzài jiù chī!', meaning: 'Vậy thì vừa khéo, mình ăn ngay bây giờ!' }
    ]
  },
  {
    key: 'ds-ket-thang-may',
    icon: '🛗',
    title: 'Kẹt thang máy cùng hàng xóm',
    level: 'HSK4',
    roles: { A: 'Cô gái tầng mười hai', B: 'Bạn' },
    voices: { A: 'woman', B: 'boy' },
    lines: [
      { speaker: 'A', hanzi: '电梯怎么突然停了？', pinyin: 'Diàntī zěnme tūrán tíng le?', meaning: 'Sao thang máy đột nhiên dừng thế?' },
      { speaker: 'B', hanzi: '别紧张，可能是停电了。我来联系维修人员。', pinyin: 'Bié jǐnzhāng, kěnéng shì tíngdiàn le. Wǒ lái liánxì wéixiū rényuán.', meaning: 'Đừng căng thẳng, chắc là mất điện. Để mình gọi thợ sửa.' },
      { speaker: 'A', hanzi: '怎么样？他们什么时候能到？', pinyin: 'Zěnmeyàng? Tāmen shénme shíhou néng dào?', meaning: 'Sao rồi? Bao giờ họ đến được?' },
      { speaker: 'B', hanzi: '十分钟以内。咱们只好等一会儿了。', pinyin: 'Shí fēnzhōng yǐnèi. Zánmen zhǐhǎo děng yíhuìr le.', meaning: 'Trong vòng mười phút. Mình đành đợi một lát vậy.' },
      { speaker: 'A', hanzi: '咱们住同一座楼两年了，好像从来没说过话。', pinyin: 'Zánmen zhù tóng yí zuò lóu liǎng nián le, hǎoxiàng cónglái méi shuōguo huà.', meaning: 'Mình ở cùng tòa nhà hai năm rồi mà hình như chưa bao giờ nói chuyện.' },
      { speaker: 'B', hanzi: '是啊，每次遇到你，你都在看手机。', pinyin: 'Shì a, měi cì yùdào nǐ, nǐ dōu zài kàn shǒujī.', meaning: 'Ừ, lần nào gặp bạn cũng đang xem điện thoại.' },
      { speaker: 'A', hanzi: '你不也一样吗？我住十二楼，养了一只特别胖的猫。', pinyin: 'Nǐ bù yě yíyàng ma? Wǒ zhù shí\'èr lóu, yǎng le yì zhī tèbié pàng de māo.', meaning: 'Bạn chẳng thế à? Mình ở tầng mười hai, nuôi một con mèo béo ơi là béo.' },
      { speaker: 'B', hanzi: '原来是你的！它经常来我家阳台，我每次都给它鱼吃。', pinyin: 'Yuánlái shì nǐ de! Tā jīngcháng lái wǒ jiā yángtái, wǒ měi cì dōu gěi tā yú chī.', meaning: 'Hóa ra là mèo của bạn! Nó hay sang ban công nhà mình, lần nào mình cũng cho nó ăn cá.' },
      { speaker: 'A', hanzi: '难道它就是这样胖起来的？', pinyin: 'Nándào tā jiù shì zhèyàng pàng qǐlai de?', meaning: 'Chẳng lẽ nó béo lên là vì thế?' },
      { speaker: 'B', hanzi: '实在对不起……门开了！走，咱们一起去看看它吧！', pinyin: 'Shízài duìbuqǐ... Mén kāi le! Zǒu, zánmen yìqǐ qù kànkan tā ba!', meaning: 'Thật sự xin lỗi... Cửa mở rồi! Đi, mình cùng đi thăm nó nhé!' }
    ]
  },
  {
    key: 'ds-linh-luong',
    icon: '💰',
    title: 'Ngày lĩnh lương',
    level: 'HSK5',
    roles: { A: 'Bạn cùng phòng', B: 'Bạn' },
    voices: { A: 'youngman', B: 'girl' },
    lines: [
      { speaker: 'A', hanzi: '发工资了！今晚咱们去哪家餐厅庆祝？', pinyin: 'Fā gōngzī le! Jīnwǎn zánmen qù nǎ jiā cāntīng qìngzhù?', meaning: 'Có lương rồi! Tối nay mình đi nhà hàng nào ăn mừng đây?' },
      { speaker: 'B', hanzi: '我不去。从这个月起，我要把一半的工资存起来。', pinyin: 'Wǒ bú qù. Cóng zhège yuè qǐ, wǒ yào bǎ yíbàn de gōngzī cún qǐlai.', meaning: 'Tớ không đi. Từ tháng này tớ sẽ để dành một nửa lương.' },
      { speaker: 'A', hanzi: '你上次也是这么说的，结果第二天就买了台相机。', pinyin: 'Nǐ shàng cì yě shì zhème shuō de, jiéguǒ dì-èr tiān jiù mǎi le tái xiàngjī.', meaning: 'Lần trước cậu cũng nói thế, kết quả hôm sau rước luôn cái máy ảnh.' },
      { speaker: 'B', hanzi: '那是太冲动了，这次我制定了详细的计划。', pinyin: 'Nà shì tài chōngdòng le, zhè cì wǒ zhìdìng le xiángxì de jìhuà.', meaning: 'Đó là do bốc đồng quá, lần này tớ lên kế hoạch chi tiết rồi.' },
      { speaker: 'A', hanzi: '是吗？说来听听。', pinyin: 'Shì ma? Shuōlai tīngting.', meaning: 'Thế à? Nói nghe xem nào.' },
      { speaker: 'B', hanzi: '除了房租和吃饭，剩下的钱全部存进银行，连零食都不买了。', pinyin: 'Chúle fángzū hé chīfàn, shèngxià de qián quánbù cúnjìn yínháng, lián língshí dōu bù mǎi le.', meaning: 'Trừ tiền nhà với tiền ăn, còn lại gửi hết vào ngân hàng, đến đồ ăn vặt cũng không mua nữa.' },
      { speaker: 'A', hanzi: '那你手里的这杯咖啡怎么解释？', pinyin: 'Nà nǐ shǒuli de zhè bēi kāfēi zěnme jiěshì?', meaning: 'Vậy cốc cà phê trên tay cậu thì giải thích sao đây?' },
      { speaker: 'B', hanzi: '这是店里做活动送的，免费的东西最好喝！', pinyin: 'Zhè shì diàn li zuò huódòng sòng de, miǎnfèi de dōngxi zuì hǎohē!', meaning: 'Cái này quán khuyến mãi tặng, đồ miễn phí là ngon nhất!' },
      { speaker: 'A', hanzi: '按你这个办法，什么时候才能买得起房子啊？', pinyin: 'Àn nǐ zhège bànfǎ, shénme shíhou cái néng mǎi de qǐ fángzi a?', meaning: 'Cứ theo cách của cậu thì bao giờ mới mua nổi nhà?' },
      { speaker: 'B', hanzi: '所以今晚你请客吧，就算是对我的支持和鼓励！', pinyin: 'Suǒyǐ jīnwǎn nǐ qǐngkè ba, jiù suànshì duì wǒ de zhīchí hé gǔlì!', meaning: 'Thế nên tối nay cậu khao đi, coi như ủng hộ và động viên tớ!' }
    ]
  },
  {
    key: 'ds-goi-lua-dao',
    icon: '📞',
    title: 'Bà cụ và kẻ lừa đảo',
    level: 'HSK5',
    roles: { A: 'Kẻ lừa đảo', B: 'Bà cụ' },
    voices: { A: 'man', B: 'granny' },
    lines: [
      { speaker: 'A', hanzi: '您好，我是银行的工作人员，您的银行卡出现了严重的问题。', pinyin: 'Nín hǎo, wǒ shì yínháng de gōngzuò rényuán, nín de yínhángkǎ chūxiàn le yánzhòng de wèntí.', meaning: 'Chào bà, tôi là nhân viên ngân hàng, thẻ của bà đang gặp vấn đề nghiêm trọng.' },
      { speaker: 'B', hanzi: '哎呀，小伙子，你的声音可真像我孙子。', pinyin: 'Āiyā, xiǎohuǒzi, nǐ de shēngyīn kě zhēn xiàng wǒ sūnzi.', meaning: 'Ôi chà, cậu thanh niên, giọng cậu giống cháu trai tôi quá.' },
      { speaker: 'A', hanzi: '请您严肃一点儿！您必须立刻把存款转到安全账户。', pinyin: 'Qǐng nín yánsù yìdiǎnr! Nín bìxū lìkè bǎ cúnkuǎn zhuǎndào ānquán zhànghù.', meaning: 'Bà nghiêm túc cho! Bà phải chuyển ngay tiền tiết kiệm sang tài khoản an toàn.' },
      { speaker: 'B', hanzi: '转多少啊？我耳朵不好，你慢慢说。', pinyin: 'Zhuǎn duōshao a? Wǒ ěrduo bù hǎo, nǐ mànmàn shuō.', meaning: 'Chuyển bao nhiêu cơ? Tai tôi kém, cậu nói từ từ thôi.' },
      { speaker: 'A', hanzi: '有多少转多少，否则警察会来找您。', pinyin: 'Yǒu duōshao zhuǎn duōshao, fǒuzé jǐngchá huì lái zhǎo nín.', meaning: 'Có bao nhiêu chuyển bấy nhiêu, nếu không công an sẽ đến tìm bà.' },
      { speaker: 'B', hanzi: '那太好了，警察就坐在我旁边喝茶呢。', pinyin: 'Nà tài hǎo le, jǐngchá jiù zuò zài wǒ pángbiān hē chá ne.', meaning: 'Thế thì hay quá, công an đang ngồi uống trà ngay cạnh tôi đây.' },
      { speaker: 'A', hanzi: '什么？您……您别开玩笑。', pinyin: 'Shénme? Nín... Nín bié kāi wánxiào.', meaning: 'Cái gì? Bà... bà đừng đùa.' },
      { speaker: 'B', hanzi: '今天社区正好办防骗讲座，缺一个例子，大伙儿都在听你说呢。', pinyin: 'Jīntiān shèqū zhènghǎo bàn fángpiàn jiǎngzuò, quē yí gè lìzi, dàhuǒr dōu zài tīng nǐ shuō ne.', meaning: 'Hôm nay khu phố đang có buổi nói chuyện chống lừa đảo, thiếu đúng một ví dụ, mọi người đang nghe cậu nói cả đấy.' },
      { speaker: 'A', hanzi: '打……打扰了，再见！', pinyin: 'Dǎ... Dǎrǎo le, zàijiàn!', meaning: 'Xin... xin lỗi đã làm phiền, chào bà!' },
      { speaker: 'B', hanzi: '别挂啊，小伙子！你还年轻，找份正当的工作吧！', pinyin: 'Bié guà a, xiǎohuǒzi! Nǐ hái niánqīng, zhǎo fèn zhèngdàng de gōngzuò ba!', meaning: 'Đừng cúp máy, cậu ơi! Cậu còn trẻ, tìm công việc đàng hoàng mà làm!' }
    ]
  },
  {
    key: 'ds-hoc-nau-thit-kho',
    icon: '🍲',
    title: 'Học nấu ăn qua điện thoại',
    level: 'HSK5',
    roles: { A: 'Con trai', B: 'Mẹ' },
    me: 'A',
    voices: { A: 'youngman', B: 'aunt' },
    lines: [
      { speaker: 'A', hanzi: '妈，红烧肉到底怎么做？今晚有朋友来吃饭。', pinyin: 'Mā, hóngshāoròu dàodǐ zěnme zuò? Jīnwǎn yǒu péngyou lái chīfàn.', meaning: 'Mẹ ơi, thịt kho tàu rốt cuộc nấu thế nào ạ? Tối nay có bạn con đến ăn cơm.' },
      { speaker: 'B', hanzi: '先把肉切成块，放进锅里，然后稍微加点儿糖和酒。', pinyin: 'Xiān bǎ ròu qiēchéng kuài, fàngjìn guō li, ránhòu shāowēi jiā diǎnr táng hé jiǔ.', meaning: 'Thái thịt thành miếng trước, cho vào nồi, rồi thêm một ít đường và rượu.' },
      { speaker: 'A', hanzi: '“稍微”是多少？您能不能说得具体一点儿？', pinyin: '"Shāowēi" shì duōshao? Nín néng bu néng shuō de jùtǐ yìdiǎnr?', meaning: '"Một ít" là bao nhiêu? Mẹ nói cụ thể hơn được không?' },
      { speaker: 'B', hanzi: '凭感觉，差不多就行。', pinyin: 'Píng gǎnjué, chàbuduō jiù xíng.', meaning: 'Cứ theo cảm giác, áng chừng là được.' },
      { speaker: 'A', hanzi: '我的感觉最不可靠！上次凭感觉，把锅都烧坏了。', pinyin: 'Wǒ de gǎnjué zuì bù kěkào! Shàng cì píng gǎnjué, bǎ guō dōu shāohuài le.', meaning: 'Cảm giác của con không đáng tin nhất! Lần trước theo cảm giác mà cháy hỏng cả nồi.' },
      { speaker: 'B', hanzi: '那就小火慢慢来，千万别离开厨房。', pinyin: 'Nà jiù xiǎo huǒ mànmàn lái, qiānwàn bié líkāi chúfáng.', meaning: 'Vậy để lửa nhỏ, từ từ thôi, tuyệt đối đừng rời khỏi bếp.' },
      { speaker: 'A', hanzi: '好的……等等，有人敲门，我先去看看。', pinyin: 'Hǎo de... Děngdeng, yǒu rén qiāomén, wǒ xiān qù kànkan.', meaning: 'Vâng... Khoan, có người gõ cửa, con ra xem đã.' },
      { speaker: 'B', hanzi: '我刚说完别离开厨房！先把火关了！', pinyin: 'Wǒ gāng shuōwán bié líkāi chúfáng! Xiān bǎ huǒ guān le!', meaning: 'Mẹ vừa bảo đừng rời khỏi bếp mà! Tắt lửa trước đã!' },
      { speaker: 'A', hanzi: '关了！可是客人来了，菜还没做好，真糟糕！', pinyin: 'Guān le! Kěshì kèrén lái le, cài hái méi zuòhǎo, zhēn zāogāo!', meaning: 'Tắt rồi ạ! Nhưng khách đến mà món chưa xong, gay quá!' },
      { speaker: 'B', hanzi: '慌什么？门口站着的是我，红烧肉我都带来了！', pinyin: 'Huāng shénme? Ménkǒu zhànzhe de shì wǒ, hóngshāoròu wǒ dōu dàilai le!', meaning: 'Cuống gì? Người đứng ngoài cửa là mẹ, thịt kho mẹ mang đến cả rồi đây!' }
    ]
  },
  {
    key: 'ds-bo-va-meo',
    icon: '🐱',
    title: 'Bố bảo không thích mèo',
    level: 'HSK5',
    roles: { A: 'Con gái', B: 'Bố' },
    voices: { A: 'girl', B: 'uncle' },
    lines: [
      { speaker: 'A', hanzi: '爸，您当初不是坚决反对我养猫吗？', pinyin: 'Bà, nín dāngchū bú shì jiānjué fǎnduì wǒ yǎng māo ma?', meaning: 'Bố ơi, hồi đầu bố kiên quyết phản đối con nuôi mèo cơ mà?' },
      { speaker: 'B', hanzi: '没错，猫毛到处都是，打扫起来特别麻烦。', pinyin: 'Méicuò, māomáo dàochù dōu shì, dǎsǎo qǐlai tèbié máfan.', meaning: 'Đúng thế, lông mèo rụng khắp nhà, dọn dẹp phiền lắm.' },
      { speaker: 'A', hanzi: '那您昨天为什么一口气买了三箱猫粮？', pinyin: 'Nà nín zuótiān wèi shénme yìkǒuqì mǎi le sān xiāng māoliáng?', meaning: 'Thế sao hôm qua bố mua một lèo ba thùng thức ăn cho mèo?' },
      { speaker: 'B', hanzi: '正好有优惠，不买多可惜。', pinyin: 'Zhènghǎo yǒu yōuhuì, bù mǎi duō kěxī.', meaning: 'Đang giảm giá, không mua thì tiếc.' },
      { speaker: 'A', hanzi: '妈妈还说，您半夜起来给它盖被子。', pinyin: 'Māma hái shuō, nín bànyè qǐlai gěi tā gài bèizi.', meaning: 'Mẹ còn bảo nửa đêm bố dậy đắp chăn cho nó.' },
      { speaker: 'B', hanzi: '哪有这种事！我是起来喝水，偶然看见它没盖好。', pinyin: 'Nǎ yǒu zhè zhǒng shì! Wǒ shì qǐlai hē shuǐ, ǒurán kànjiàn tā méi gàihǎo.', meaning: 'Làm gì có! Bố dậy uống nước, tình cờ thấy nó chưa đắp kín thôi.' },
      { speaker: 'A', hanzi: '爸，咱们正在视频呢，您手里抱着的是什么？', pinyin: 'Bà, zánmen zhèngzài shìpín ne, nín shǒuli bàozhe de shì shénme?', meaning: 'Bố ơi, mình đang gọi video mà, bố đang bế cái gì trên tay thế?' },
      { speaker: 'B', hanzi: '它自己跳上来的，我有什么办法！', pinyin: 'Tā zìjǐ tiào shànglai de, wǒ yǒu shénme bànfǎ!', meaning: 'Nó tự nhảy lên đấy chứ, bố biết làm sao!' },
      { speaker: 'A', hanzi: '既然您不喜欢，那我周末就把它接走吧。', pinyin: 'Jìrán nín bù xǐhuan, nà wǒ zhōumò jiù bǎ tā jiēzǒu ba.', meaning: 'Bố đã không thích thì cuối tuần con đón nó đi nhé.' },
      { speaker: 'B', hanzi: '不许接！它刚熟悉这儿的环境，你怎么舍得让它搬家！', pinyin: 'Bùxǔ jiē! Tā gāng shúxi zhèr de huánjìng, nǐ zěnme shěde ràng tā bānjiā!', meaning: 'Không được đón! Nó vừa quen chỗ này, sao con nỡ bắt nó chuyển nhà!' }
    ]
  },
  {
    key: 'ds-ong-an-vung',
    icon: '🍫',
    title: 'Ông nội ăn vụng sô cô la',
    level: 'HSK5',
    roles: { A: 'Cháu gái', B: 'Ông nội' },
    voices: { A: 'woman', B: 'grandpa' },
    lines: [
      { speaker: 'A', hanzi: '爷爷，医生让您少吃甜的，您最近遵守了吗？', pinyin: 'Yéye, yīshēng ràng nín shǎo chī tián de, nín zuìjìn zūnshǒu le ma?', meaning: 'Ông ơi, bác sĩ dặn ông bớt ăn ngọt, dạo này ông có làm theo không?' },
      { speaker: 'B', hanzi: '当然！我这个人一向说到做到。', pinyin: 'Dāngrán! Wǒ zhège rén yíxiàng shuōdào zuòdào.', meaning: 'Tất nhiên! Ông xưa nay nói là làm.' },
      { speaker: 'A', hanzi: '那您口袋里装的是什么？', pinyin: 'Nà nín kǒudai li zhuāng de shì shénme?', meaning: 'Thế trong túi ông đựng gì thế ạ?' },
      { speaker: 'B', hanzi: '是……是手机，还有胃药。', pinyin: 'Shì... shì shǒujī, hái yǒu wèiyào.', meaning: 'À... điện thoại, với thuốc dạ dày.' },
      { speaker: 'A', hanzi: '奇怪，手机怎么会有巧克力的味道？', pinyin: 'Qíguài, shǒujī zěnme huì yǒu qiǎokèlì de wèidào?', meaning: 'Lạ nhỉ, sao điện thoại lại có mùi sô cô la?' },
      { speaker: 'B', hanzi: '你的鼻子也太厉害了！好吧，我承认，就剩最后一块了。', pinyin: 'Nǐ de bízi yě tài lìhai le! Hǎo ba, wǒ chéngrèn, jiù shèng zuìhòu yí kuài le.', meaning: 'Mũi cháu thính thật! Thôi được, ông nhận, còn đúng một miếng cuối thôi.' },
      { speaker: 'A', hanzi: '您偷偷吃巧克力，奶奶知道吗？', pinyin: 'Nín tōutōu chī qiǎokèlì, nǎinai zhīdào ma?', meaning: 'Ông ăn vụng sô cô la, bà có biết không?' },
      { speaker: 'B', hanzi: '千万别让她知道，她可比医生严厉多了！', pinyin: 'Qiānwàn bié ràng tā zhīdào, tā kě bǐ yīshēng yánlì duō le!', meaning: 'Đừng để bà biết, bà nghiêm hơn bác sĩ nhiều!' },
      { speaker: 'A', hanzi: '其实，这盒巧克力是奶奶故意放在那儿的，里面根本没有糖。', pinyin: 'Qíshí, zhè hé qiǎokèlì shì nǎinai gùyì fàng zài nàr de, lǐmiàn gēnběn méiyǒu táng.', meaning: 'Thật ra hộp sô cô la này bà cố ý để ở đó, bên trong chẳng có tí đường nào.' },
      { speaker: 'B', hanzi: '我说怎么不甜呢！原来被骗的人是我！', pinyin: 'Wǒ shuō zěnme bù tián ne! Yuánlái bèi piàn de rén shì wǒ!', meaning: 'Bảo sao chẳng thấy ngọt! Hóa ra người bị lừa là ông!' }
    ]
  },
  {
    key: 'ds-tim-doi-cho-con',
    icon: '💞',
    title: 'Tìm người yêu hộ con',
    level: 'HSK5',
    roles: { A: 'Mẹ cô gái', B: 'Bố chàng trai' },
    voices: { A: 'aunt', B: 'uncle' },
    lines: [
      { speaker: 'A', hanzi: '您也是来公园替孩子找对象的？', pinyin: 'Nín yě shì lái gōngyuán tì háizi zhǎo duìxiàng de?', meaning: 'Anh cũng ra công viên tìm người yêu hộ con à?' },
      { speaker: 'B', hanzi: '是啊，我儿子都三十二了，工作稳定，就是一点儿都不着急。', pinyin: 'Shì a, wǒ érzi dōu sānshí\'èr le, gōngzuò wěndìng, jiùshì yìdiǎnr dōu bù zháojí.', meaning: 'Vâng, con trai tôi ba mươi hai rồi, công việc ổn định, chỉ là chẳng sốt ruột tí nào.' },
      { speaker: 'A', hanzi: '我女儿也一样，一提结婚就不耐烦。', pinyin: 'Wǒ nǚ\'ér yě yíyàng, yì tí jiéhūn jiù bú nàifán.', meaning: 'Con gái tôi cũng thế, hễ nhắc đến chuyện cưới là khó chịu.' },
      { speaker: 'B', hanzi: '您女儿做什么工作？平时有什么爱好？', pinyin: 'Nín nǚ\'ér zuò shénme gōngzuò? Píngshí yǒu shénme àihào?', meaning: 'Con gái chị làm nghề gì? Bình thường thích gì?' },
      { speaker: 'A', hanzi: '她是医生，业余时间喜欢爬山和摄影。', pinyin: 'Tā shì yīshēng, yèyú shíjiān xǐhuan páshān hé shèyǐng.', meaning: 'Cháu là bác sĩ, rảnh thì thích leo núi với chụp ảnh.' },
      { speaker: 'B', hanzi: '太巧了，我儿子也爱摄影！您看，这是他的照片。', pinyin: 'Tài qiǎo le, wǒ érzi yě ài shèyǐng! Nín kàn, zhè shì tā de zhàopiàn.', meaning: 'Trùng hợp quá, con trai tôi cũng mê chụp ảnh! Chị xem, ảnh nó đây.' },
      { speaker: 'A', hanzi: '这个小伙子我好像见过。他是不是叫王明？', pinyin: 'Zhège xiǎohuǒzi wǒ hǎoxiàng jiànguo. Tā shì bu shì jiào Wáng Míng?', meaning: 'Cậu này hình như tôi gặp rồi. Có phải tên là Vương Minh không?' },
      { speaker: 'B', hanzi: '您居然认识他？', pinyin: 'Nín jūrán rènshi tā?', meaning: 'Chị quen nó à?' },
      { speaker: 'A', hanzi: '他上个礼拜来过我家，我女儿说他是来修电脑的！', pinyin: 'Tā shàng gè lǐbài láiguo wǒ jiā, wǒ nǚ\'ér shuō tā shì lái xiū diànnǎo de!', meaning: 'Tuần trước cậu ấy đến nhà tôi, con gái tôi bảo là đến sửa máy tính!' },
      { speaker: 'B', hanzi: '原来两个孩子早就恋爱了，就咱们俩不知道！', pinyin: 'Yuánlái liǎng gè háizi zǎojiù liàn\'ài le, jiù zánmen liǎ bù zhīdào!', meaning: 'Hóa ra hai đứa yêu nhau từ lâu rồi, chỉ có hai ta là không biết!' }
    ]
  },
  {
    key: 'ds-ban-vay-tien',
    icon: '🐾',
    title: 'Bạn cũ hỏi vay tiền',
    level: 'HSK6',
    roles: { A: 'Bạn học cũ', B: 'Bạn' },
    voices: { A: 'youngman', B: 'man' },
    lines: [
      { speaker: 'A', hanzi: '老同学，最近手头有点儿紧，想跟你商量件事。', pinyin: 'Lǎo tóngxué, zuìjìn shǒutóu yǒudiǎnr jǐn, xiǎng gēn nǐ shāngliang jiàn shì.', meaning: 'Bạn cũ này, dạo này tớ hơi kẹt tiền, muốn bàn với cậu một chuyện.' },
      { speaker: 'B', hanzi: '咱俩就别客气了，是不是要借钱？', pinyin: 'Zán liǎ jiù bié kèqi le, shì bu shì yào jièqián?', meaning: 'Hai đứa mình thì khách sáo gì, muốn vay tiền phải không?' },
      { speaker: 'A', hanzi: '说实话，我辞职开了家宠物店，眼看就要交房租了，钱还差一点儿。', pinyin: 'Shuō shíhuà, wǒ cízhí kāi le jiā chǒngwùdiàn, yǎnkàn jiùyào jiāo fángzū le, qián hái chà yìdiǎnr.', meaning: 'Nói thật, tớ nghỉ việc mở tiệm thú cưng, sắp đến hạn trả tiền nhà mà còn thiếu một ít.' },
      { speaker: 'B', hanzi: '借钱可以，不过有个前提，你得把账给我看看。', pinyin: 'Jièqián kěyǐ, búguò yǒu gè qiántí, nǐ děi bǎ zhàng gěi wǒ kànkan.', meaning: 'Vay thì được, nhưng có điều kiện, cậu phải cho tớ xem sổ sách.' },
      { speaker: 'A', hanzi: '你这是不信任我吗？', pinyin: 'Nǐ zhè shì bú xìnrèn wǒ ma?', meaning: 'Cậu không tin tớ à?' },
      { speaker: 'B', hanzi: '正因为信任你，才要问清楚。不明不白地借钱，往往连朋友都做不成。', pinyin: 'Zhèng yīnwèi xìnrèn nǐ, cái yào wèn qīngchu. Bù míng bù bái de jièqián, wǎngwǎng lián péngyou dōu zuò bu chéng.', meaning: 'Chính vì tin cậu nên mới phải hỏi cho rõ. Cho vay mập mờ, nhiều khi mất luôn cả bạn.' },
      { speaker: 'A', hanzi: '有道理。这是上个月的收入和支出，你看看。', pinyin: 'Yǒu dàolǐ. Zhè shì shàng gè yuè de shōurù hé zhīchū, nǐ kànkan.', meaning: 'Có lý. Đây là thu chi tháng trước, cậu xem đi.' },
      { speaker: 'B', hanzi: '生意其实不错，问题是你免费收养的猫狗太多了，光吃饭就花掉一半。', pinyin: 'Shēngyi qíshí búcuò, wèntí shì nǐ miǎnfèi shōuyǎng de māo gǒu tài duō le, guāng chīfàn jiù huādiào yíbàn.', meaning: 'Làm ăn thật ra khá đấy, vấn đề là cậu nhận nuôi miễn phí nhiều chó mèo quá, riêng tiền ăn đã hết một nửa.' },
      { speaker: 'A', hanzi: '它们没人要，我实在舍不得赶走。', pinyin: 'Tāmen méi rén yào, wǒ shízài shěbude gǎnzǒu.', meaning: 'Chúng nó chẳng ai nhận, tớ thật sự không nỡ đuổi đi.' },
      { speaker: 'B', hanzi: '你呀，还是老样子。这样吧，钱不用还了，算我投资，我也想当一回股东！', pinyin: 'Nǐ ya, háishi lǎo yàngzi. Zhèyàng ba, qián bú yòng huán le, suàn wǒ tóuzī, wǒ yě xiǎng dāng yì huí gǔdōng!', meaning: 'Cậu ấy à, vẫn y như xưa. Thế này nhé, tiền khỏi trả, coi như tớ đầu tư, tớ cũng muốn làm cổ đông một lần!' }
    ]
  },
  {
    key: 'ds-cam-dien-thoai',
    icon: '📵',
    title: 'Nhà mình cấm điện thoại',
    level: 'HSK6',
    roles: { A: 'Vợ', B: 'Chồng' },
    voices: { A: 'lady', B: 'man' },
    lines: [
      { speaker: 'A', hanzi: '从今天起，咱们家实行新规定：吃饭时谁也不许碰手机。', pinyin: 'Cóng jīntiān qǐ, zánmen jiā shíxíng xīn guīdìng: chīfàn shí shéi yě bùxǔ pèng shǒujī.', meaning: 'Từ hôm nay nhà mình áp dụng quy định mới: lúc ăn cơm không ai được đụng vào điện thoại.' },
      { speaker: 'B', hanzi: '我举双手赞成！每次跟你说话，你都只顾看屏幕。', pinyin: 'Wǒ jǔ shuāngshǒu zànchéng! Měi cì gēn nǐ shuōhuà, nǐ dōu zhǐgù kàn píngmù.', meaning: 'Anh giơ cả hai tay tán thành! Lần nào nói chuyện em cũng chỉ mải nhìn màn hình.' },
      { speaker: 'A', hanzi: '还说我呢，昨天是谁看直播，把一锅粥都煮坏了？', pinyin: 'Hái shuō wǒ ne, zuótiān shì shéi kàn zhíbō, bǎ yì guō zhōu dōu zhǔhuài le?', meaning: 'Còn nói em, hôm qua ai xem livestream mà nấu hỏng cả nồi cháo?' },
      { speaker: 'B', hanzi: '那只是个意外。违反规定的人怎么处罚？', pinyin: 'Nà zhǐshì gè yìwài. Wéifǎn guīdìng de rén zěnme chǔfá?', meaning: 'Đó chỉ là tai nạn thôi. Ai vi phạm thì phạt thế nào?' },
      { speaker: 'A', hanzi: '罚款五十，存进这个盒子里，年底用来旅游。', pinyin: 'Fákuǎn wǔshí, cúnjìn zhège hézi li, niándǐ yònglái lǚyóu.', meaning: 'Phạt năm mươi tệ, bỏ vào cái hộp này, cuối năm lấy đi du lịch.' },
      { speaker: 'B', hanzi: '行，说到做到！哇，这道菜的颜色真漂亮，我拍张照……', pinyin: 'Xíng, shuōdào zuòdào! Wà, zhè dào cài de yánsè zhēn piàoliang, wǒ pāi zhāng zhào...', meaning: 'Được, nói là làm! Oa, món này màu đẹp quá, để anh chụp một tấm...' },
      { speaker: 'A', hanzi: '五十！还不到十秒钟！', pinyin: 'Wǔshí! Hái bú dào shí miǎozhōng!', meaning: 'Năm mươi tệ! Chưa được mười giây!' },
      { speaker: 'B', hanzi: '这怎么能算呢？我是在欣赏你的作品！', pinyin: 'Zhè zěnme néng suàn ne? Wǒ shì zài xīnshǎng nǐ de zuòpǐn!', meaning: 'Sao tính được? Anh đang thưởng thức tác phẩm của em mà!' },
      { speaker: 'A', hanzi: '欣赏用眼睛就足够了。按你这个速度，年底咱们都能出国了。', pinyin: 'Xīnshǎng yòng yǎnjing jiù zúgòu le. Àn nǐ zhège sùdù, niándǐ zánmen dōu néng chūguó le.', meaning: 'Thưởng thức bằng mắt là đủ rồi. Cứ tốc độ này của anh, cuối năm mình đi nước ngoài được luôn.' },
      { speaker: 'B', hanzi: '那你也得做点儿贡献，光靠我一个人怎么行！', pinyin: 'Nà nǐ yě děi zuò diǎnr gòngxiàn, guāng kào wǒ yí gè rén zěnme xíng!', meaning: 'Thế em cũng phải đóng góp chút chứ, trông vào mỗi mình anh sao được!' }
    ]
  },
  {
    key: 'ds-hoc-them',
    icon: '🎒',
    title: 'Có nên cho cháu học thêm?',
    level: 'HSK6',
    roles: { A: 'Mẹ của bé', B: 'Bà ngoại' },
    voices: { A: 'lady', B: 'granny' },
    lines: [
      { speaker: 'A', hanzi: '妈，我打算给孩子再报一个补习班，周末学电脑。', pinyin: 'Mā, wǒ dǎsuàn gěi háizi zài bào yí gè bǔxíbān, zhōumò xué diànnǎo.', meaning: 'Mẹ ơi, con định đăng ký thêm cho cháu một lớp học thêm, cuối tuần học máy tính.' },
      { speaker: 'B', hanzi: '还报？他从早忙到晚，周末总得歇一歇吧。', pinyin: 'Hái bào? Tā cóng zǎo máng dào wǎn, zhōumò zǒng děi xiē yi xiē ba.', meaning: 'Lại đăng ký nữa? Nó bận từ sáng đến tối, cuối tuần cũng phải cho nó nghỉ chứ.' },
      { speaker: 'A', hanzi: '可是别人家的孩子都在学，我怕他将来赶不上。', pinyin: 'Kěshì biéren jiā de háizi dōu zài xué, wǒ pà tā jiānglái gǎn bu shàng.', meaning: 'Nhưng con nhà người ta đều học, con sợ sau này nó không theo kịp.' },
      { speaker: 'B', hanzi: '你小时候我从没逼你补课，你不是照样考上了大学？', pinyin: 'Nǐ xiǎoshíhou wǒ cóng méi bī nǐ bǔkè, nǐ bú shì zhàoyàng kǎoshàng le dàxué?', meaning: 'Hồi con nhỏ mẹ có bao giờ ép con học thêm đâu, con vẫn đỗ đại học đấy thôi?' },
      { speaker: 'A', hanzi: '时代不同了，现在竞争多激烈啊。', pinyin: 'Shídài bù tóng le, xiànzài jìngzhēng duō jīliè a.', meaning: 'Thời thế khác rồi, giờ cạnh tranh khốc liệt lắm mẹ ạ.' },
      { speaker: 'B', hanzi: '竞争再激烈，也得尊重孩子的意愿。你问过他吗？', pinyin: 'Jìngzhēng zài jīliè, yě děi zūnzhòng háizi de yìyuàn. Nǐ wènguo tā ma?', meaning: 'Cạnh tranh mấy thì cũng phải tôn trọng ý muốn của con. Con hỏi nó chưa?' },
      { speaker: 'A', hanzi: '问了，他说只想学做菜，将来当厨师。您说好笑不好笑？', pinyin: 'Wèn le, tā shuō zhǐ xiǎng xué zuò cài, jiānglái dāng chúshī. Nín shuō hǎoxiào bu hǎoxiào?', meaning: 'Hỏi rồi ạ, nó bảo chỉ muốn học nấu ăn, sau này làm đầu bếp. Mẹ thấy có buồn cười không?' },
      { speaker: 'B', hanzi: '有什么好笑的？昨天那碗番茄鸡蛋面，你不是吃得一口不剩吗？', pinyin: 'Yǒu shénme hǎoxiào de? Zuótiān nà wǎn fānqié jīdànmiàn, nǐ bú shì chī de yì kǒu bú shèng ma?', meaning: 'Có gì mà buồn cười? Bát mì trứng cà chua hôm qua, chẳng phải con ăn không chừa miếng nào sao?' },
      { speaker: 'A', hanzi: '那碗面……难道不是您做的？', pinyin: 'Nà wǎn miàn... Nándào bú shì nín zuò de?', meaning: 'Bát mì đó... chẳng lẽ không phải mẹ nấu?' },
      { speaker: 'B', hanzi: '是你儿子做的！别总想着他不会的，也看看他已经会了什么。', pinyin: 'Shì nǐ érzi zuò de! Bié zǒng xiǎngzhe tā bú huì de, yě kànkan tā yǐjīng huì le shénme.', meaning: 'Con trai con nấu đấy! Đừng cứ nghĩ mãi đến thứ nó chưa biết, hãy nhìn cả những gì nó đã biết làm.' }
    ]
  },
  {
    key: 'ds-me-livestream',
    icon: '🌶️',
    title: 'Mẹ livestream bán tương ớt',
    level: 'HSK6',
    roles: { A: 'Con trai', B: 'Mẹ' },
    voices: { A: 'boy', B: 'aunt' },
    lines: [
      { speaker: 'A', hanzi: '妈，听说您开始在网上直播卖辣酱了？', pinyin: 'Mā, tīngshuō nín kāishǐ zài wǎngshàng zhíbō mài làjiàng le?', meaning: 'Mẹ ơi, nghe nói mẹ bắt đầu livestream bán tương ớt trên mạng rồi ạ?' },
      { speaker: 'B', hanzi: '没错，昨天是首次直播，一共来了三十七个观众。', pinyin: 'Méicuò, zuótiān shì shǒucì zhíbō, yígòng lái le sānshíqī gè guānzhòng.', meaning: 'Đúng thế, hôm qua là buổi đầu tiên, có cả thảy ba mươi bảy người xem.' },
      { speaker: 'A', hanzi: '第一次能有这么多人很不错了！卖出去多少？', pinyin: 'Dì-yī cì néng yǒu zhème duō rén hěn búcuò le! Mài chūqu duōshao?', meaning: 'Lần đầu mà được từng ấy người là tốt lắm rồi! Bán được bao nhiêu ạ?' },
      { speaker: 'B', hanzi: '卖了两瓶，一瓶是你爸买的，一瓶是你姑姑买的。', pinyin: 'Mài le liǎng píng, yì píng shì nǐ bà mǎi de, yì píng shì nǐ gūgu mǎi de.', meaning: 'Bán được hai lọ, một lọ bố con mua, một lọ cô con mua.' },
      { speaker: 'A', hanzi: '您别着急，我帮您策划一下儿，换个标题，再把画面调亮一点儿。', pinyin: 'Nín bié zháojí, wǒ bāng nín cèhuà yíxiàr, huàn gè biāotí, zài bǎ huàmiàn tiáoliàng yìdiǎnr.', meaning: 'Mẹ đừng sốt ruột, con lên kế hoạch giúp mẹ, đổi tiêu đề, rồi chỉnh hình sáng lên một chút.' },
      { speaker: 'B', hanzi: '不用搞那么复杂，我就老老实实做酱，边做边跟大家聊天儿。', pinyin: 'Bú yòng gǎo nàme fùzá, wǒ jiù lǎolao-shíshí zuò jiàng, biān zuò biān gēn dàjiā liáotiānr.', meaning: 'Khỏi bày vẽ, mẹ cứ thật thà làm tương, vừa làm vừa trò chuyện với mọi người.' },
      { speaker: 'A', hanzi: '可是现在直播的人那么多，光靠聊天儿恐怕很难吸引观众。', pinyin: 'Kěshì xiànzài zhíbō de rén nàme duō, guāng kào liáotiānr kǒngpà hěn nán xīyǐn guānzhòng.', meaning: 'Nhưng giờ người livestream nhiều thế, chỉ trò chuyện thôi e là khó thu hút người xem.' },
      { speaker: 'B', hanzi: '那你看看我今天的数据。', pinyin: 'Nà nǐ kànkan wǒ jīntiān de shùjù.', meaning: 'Vậy con xem số liệu hôm nay của mẹ đi.' },
      { speaker: 'A', hanzi: '五千多人在看？订单都排到下个月了！您是怎么做到的？', pinyin: 'Wǔqiān duō rén zài kàn? Dìngdān dōu páidào xià gè yuè le! Nín shì zěnme zuòdào de?', meaning: 'Hơn năm nghìn người đang xem? Đơn hàng xếp đến tận tháng sau! Mẹ làm thế nào hay vậy?' },
      { speaker: 'B', hanzi: '有网友说，听我唠叨，就像回到了自己家。你看，妈妈的唠叨也是有市场的！', pinyin: 'Yǒu wǎngyǒu shuō, tīng wǒ láodao, jiù xiàng huídào le zìjǐ jiā. Nǐ kàn, māma de láodao yě shì yǒu shìchǎng de!', meaning: 'Có bạn trên mạng bảo nghe mẹ cằn nhằn cứ như được về nhà mình. Con thấy chưa, mẹ cằn nhằn cũng có người mua đấy!' }
    ]
  },
  {
    key: 'ds-chong-that-nghiep',
    icon: '👔',
    title: 'Chồng giấu chuyện mất việc',
    level: 'HSK6',
    roles: { A: 'Vợ', B: 'Chồng' },
    voices: { A: 'lady', B: 'youngman' },
    lines: [
      { speaker: 'A', hanzi: '你最近怎么总是这么早回家？公司不忙吗？', pinyin: 'Nǐ zuìjìn zěnme zǒngshì zhème zǎo huí jiā? Gōngsī bù máng ma?', meaning: 'Dạo này sao anh cứ về sớm thế? Công ty không bận à?' },
      { speaker: 'B', hanzi: '啊……项目刚结束，这段时间比较闲。', pinyin: 'À... Xiàngmù gāng jiéshù, zhè duàn shíjiān bǐjiào xián.', meaning: 'À... dự án vừa xong, dạo này cũng rảnh.' },
      { speaker: 'A', hanzi: '别骗我了。昨天我路过图书馆，看见你坐在里面改简历。', pinyin: 'Bié piàn wǒ le. Zuótiān wǒ lùguò túshūguǎn, kànjiàn nǐ zuò zài lǐmiàn gǎi jiǎnlì.', meaning: 'Đừng giấu em nữa. Hôm qua em đi ngang thư viện, thấy anh ngồi trong đó sửa hồ sơ xin việc.' },
      { speaker: 'B', hanzi: '对不起，我上个月就失业了，怕你担忧才没敢说。', pinyin: 'Duìbuqǐ, wǒ shàng gè yuè jiù shīyè le, pà nǐ dānyōu cái méi gǎn shuō.', meaning: 'Anh xin lỗi, anh mất việc từ tháng trước, sợ em lo nên không dám nói.' },
      { speaker: 'A', hanzi: '一个月了？你还每天穿着西装按时出门，心里得多难受啊！', pinyin: 'Yí gè yuè le? Nǐ hái měi tiān chuānzhe xīzhuāng ànshí chūmén, xīnli děi duō nánshòu a!', meaning: 'Cả tháng rồi? Vậy mà ngày nào anh vẫn mặc vest ra khỏi nhà đúng giờ, trong lòng khổ biết mấy!' },
      { speaker: 'B', hanzi: '我想等找到新工作，再给你一个惊喜。', pinyin: 'Wǒ xiǎng děng zhǎodào xīn gōngzuò, zài gěi nǐ yí gè jīngxǐ.', meaning: 'Anh muốn đợi tìm được việc mới rồi cho em một bất ngờ.' },
      { speaker: 'A', hanzi: '夫妻就该共同面对困难。再说，家里的存款撑半年没问题。', pinyin: 'Fūqī jiù gāi gòngtóng miànduì kùnnan. Zàishuō, jiāli de cúnkuǎn chēng bànnián méi wèntí.', meaning: 'Vợ chồng thì phải cùng nhau đối mặt khó khăn. Với lại tiền tiết kiệm nhà mình trụ nửa năm không sao.' },
      { speaker: 'B', hanzi: '听你这么说，我心里踏实多了。其实，明天有家公司叫我去面试。', pinyin: 'Tīng nǐ zhème shuō, wǒ xīnli tāshi duō le. Qíshí, míngtiān yǒu jiā gōngsī jiào wǒ qù miànshì.', meaning: 'Nghe em nói thế anh nhẹ lòng hẳn. Thật ra mai có công ty gọi anh đi phỏng vấn.' },
      { speaker: 'A', hanzi: '太好了！我早点儿起来，给你煮碗热粥，再加两个鸡蛋。', pinyin: 'Tài hǎo le! Wǒ zǎo diǎnr qǐlai, gěi nǐ zhǔ wǎn rè zhōu, zài jiā liǎng gè jīdàn.', meaning: 'Tốt quá! Mai em dậy sớm nấu cho anh bát cháo nóng, thêm hai quả trứng.' },
      { speaker: 'B', hanzi: '有你这碗粥，我已经赢了一半。不管结果如何，晚上的碗我来洗！', pinyin: 'Yǒu nǐ zhè wǎn zhōu, wǒ yǐjīng yíng le yíbàn. Bùguǎn jiéguǒ rúhé, wǎnshang de wǎn wǒ lái xǐ!', meaning: 'Có bát cháo của em là anh thắng một nửa rồi. Kết quả thế nào thì tối mai anh cũng rửa bát!' }
    ]
  },
  {
    key: 'ds-bo-me-di-phuot',
    icon: '🏜️',
    title: 'Bố mẹ về hưu đi phượt',
    level: 'HSK6',
    roles: { A: 'Con trai', B: 'Mẹ' },
    voices: { A: 'man', B: 'granny' },
    lines: [
      { speaker: 'A', hanzi: '妈，我打了一上午电话都没人接，您和爸在哪儿呢？', pinyin: 'Mā, wǒ dǎ le yí shàngwǔ diànhuà dōu méi rén jiē, nín hé bà zài nǎr ne?', meaning: 'Mẹ ơi, con gọi cả buổi sáng không ai nghe máy, bố mẹ đang ở đâu thế?' },
      { speaker: 'B', hanzi: '这儿信号不好！我们在沙漠里呢，刚看完日出。', pinyin: 'Zhèr xìnhào bù hǎo! Wǒmen zài shāmò li ne, gāng kànwán rìchū.', meaning: 'Ở đây sóng kém! Bố mẹ đang ở sa mạc, vừa ngắm mặt trời mọc xong.' },
      { speaker: 'A', hanzi: '沙漠？您不是说去郊区住两天吗？', pinyin: 'Shāmò? Nín bú shì shuō qù jiāoqū zhù liǎng tiān ma?', meaning: 'Sa mạc? Mẹ bảo ra ngoại ô chơi hai hôm cơ mà?' },
      { speaker: 'B', hanzi: '计划赶不上变化。你爸认识了几个骑摩托车的年轻人，聊着聊着就跟人家走了。', pinyin: 'Jìhuà gǎn bu shàng biànhuà. Nǐ bà rènshi le jǐ gè qí mótuōchē de niánqīngrén, liáozhe liáozhe jiù gēn rénjia zǒu le.', meaning: 'Kế hoạch chẳng theo kịp thay đổi. Bố con quen mấy cậu trẻ đi mô tô, nói chuyện một hồi là đi theo người ta luôn.' },
      { speaker: 'A', hanzi: '他都七十岁了，还坐摩托车？太危险了！', pinyin: 'Tā dōu qīshí suì le, hái zuò mótuōchē? Tài wēixiǎn le!', meaning: 'Bố bảy mươi rồi mà còn ngồi mô tô? Nguy hiểm quá!' },
      { speaker: 'B', hanzi: '放心，我们老两口坐的是汽车，摩托车只是用来拍照的。', pinyin: 'Fàngxīn, wǒmen lǎo liǎngkǒu zuò de shì qìchē, mótuōchē zhǐshì yònglái pāizhào de.', meaning: 'Yên tâm, hai ông bà già đi ô tô, mô tô chỉ để chụp ảnh thôi.' },
      { speaker: 'A', hanzi: '那你们什么时候回来？下周孩子放学没人接。', pinyin: 'Nà nǐmen shénme shíhou huílai? Xià zhōu háizi fàngxué méi rén jiē.', meaning: 'Thế bao giờ bố mẹ về? Tuần sau cháu tan học không có ai đón.' },
      { speaker: 'B', hanzi: '那可很难说。我们接送了他六年，也该你们体验一下儿了。', pinyin: 'Nà kě hěn nánshuō. Wǒmen jiēsòng le tā liù nián, yě gāi nǐmen tǐyàn yíxiàr le.', meaning: 'Cái đó khó nói lắm. Bố mẹ đưa đón nó sáu năm rồi, cũng đến lúc các con trải nghiệm một chút chứ.' },
      { speaker: 'A', hanzi: '您说得对，这些年辛苦你们了。不过，每天至少报个平安吧！', pinyin: 'Nín shuō de duì, zhèxiē nián xīnkǔ nǐmen le. Búguò, měi tiān zhìshǎo bào gè píng\'ān ba!', meaning: 'Mẹ nói đúng, bao năm nay bố mẹ vất vả rồi. Nhưng mỗi ngày ít nhất cũng báo bình an một tiếng nhé!' },
      { speaker: 'B', hanzi: '没问题！我每天在网上发九张照片，你可别忘了留言！', pinyin: 'Méi wèntí! Wǒ měi tiān zài wǎngshàng fā jiǔ zhāng zhàopiàn, nǐ kě bié wàng le liúyán!', meaning: 'Được thôi! Ngày nào mẹ cũng đăng chín tấm ảnh lên mạng, con đừng quên vào bình luận đấy!' }
    ]
  }
]

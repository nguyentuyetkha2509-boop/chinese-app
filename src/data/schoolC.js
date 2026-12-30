// Bai doc lop 5 (HSK5) va lop 6 (HSK6). Dinh dang mo ta o school.js.
export const GRADE_5 = [
  {
    key: 'g5-violin', emoji: '🎻', hanzi: '电梯里的纸条', pinyin: 'Diàntī li de zhǐtiáo', meaning: 'Mẩu giấy trong thang máy', kind: 'story',
    lines: [
      ['我住在六楼，最近每天晚上都能听见有人练小提琴，拉得很不熟练。', 'Wǒ zhù zài liù lóu, zuìjìn měi tiān wǎnshang dōu néng tīngjiàn yǒu rén liàn xiǎotíqín, lā de hěn bù shúliàn.', 'Tôi ở tầng sáu, dạo này tối nào cũng nghe có người tập vĩ cầm, kéo còn vụng lắm.'],
      ['一天，电梯里贴出一张纸条：“对不起，我是五楼的初学者，打扰大家了。”', 'Yì tiān, diàntī li tiēchū yì zhāng zhǐtiáo: “Duìbuqǐ, wǒ shì wǔ lóu de chūxuézhě, dǎrǎo dàjiā le.”', 'Một hôm, trong thang máy dán một mẩu giấy: “Xin lỗi, tôi ở tầng năm, mới học đàn, làm phiền mọi người rồi.”'],
      ['没过多久，下面就写满了邻居们的话：“没关系，我家宝宝听着琴声睡得特别香。”', 'Méi guò duō jiǔ, xiàmian jiù xiěmǎnle línjūmen de huà: “Méi guānxi, wǒ jiā bǎobao tīngzhe qínshēng shuì de tèbié xiāng.”', 'Chẳng bao lâu, bên dưới đã kín lời của hàng xóm: “Không sao đâu, em bé nhà tôi nghe tiếng đàn ngủ ngon lắm.”'],
      ['还有人写道：“能不能点一首《生日快乐》？这个星期六我奶奶过八十岁生日。”', 'Hái yǒu rén xiědào: “Néng bu néng diǎn yì shǒu “Shēngrì Kuàilè”? Zhège xīngqīliù wǒ nǎinai guò bāshí suì shēngrì.”', 'Có người còn viết: “Cho tôi yêu cầu bài Chúc mừng sinh nhật được không? Thứ bảy này bà tôi mừng thọ tám mươi.”'],
      ['那个星期六，整个楼都安静下来，听完了一首虽然有点儿跑调、却特别温暖的曲子。', 'Nàge xīngqīliù, zhěnggè lóu dōu ānjìng xiàlai, tīngwánle yì shǒu suīrán yǒudiǎnr pǎodiào, què tèbié wēnnuǎn de qǔzi.', 'Thứ bảy ấy, cả toà nhà lặng đi, nghe trọn một bản nhạc tuy hơi lạc điệu nhưng ấm áp vô cùng.']
    ],
    quiz: [
      ['纸条是谁贴的？', 'Zhǐtiáo shì shéi tiē de?', 'Ai dán mẩu giấy?', 1, ['五楼学琴的人', '六楼的邻居', '大楼的管理员']],
      ['邻居们对琴声是什么态度？', 'Línjūmen duì qínshēng shì shénme tàidù?', 'Hàng xóm có thái độ thế nào với tiếng đàn?', 2, ['理解和支持', '十分生气', '完全没注意到']],
      ['星期六的曲子怎么样？', 'Xīngqīliù de qǔzi zěnmeyàng?', 'Bản nhạc hôm thứ bảy thế nào?', 4, ['有点儿跑调，但很温暖', '拉得非常专业', '太吵了，没人听完']]
    ]
  },
  {
    key: 'g5-catcafe', emoji: '🐈', hanzi: '猫咪写的店规', pinyin: 'Māomī xiě de diànguī', meaning: 'Nội quy quán do mèo viết', kind: 'notice',
    lines: [
      ['欢迎光临！本店真正的老板是猫，人类只是服务员。', 'Huānyíng guānglín! Běn diàn zhēnzhèng de lǎobǎn shì māo, rénlèi zhǐshì fúwùyuán.', 'Kính chào quý khách! Chủ quán thật sự là mèo, con người chỉ là nhân viên phục vụ.'],
      ['进门请先洗手，然后坐好，等待我们来挑选你。', 'Jìn mén qǐng xiān xǐshǒu, ránhòu zuòhǎo, děngdài wǒmen lái tiāoxuǎn nǐ.', 'Vào quán xin rửa tay trước, rồi ngồi yên chờ chúng tôi đến chọn bạn.'],
      ['睡觉的同事请勿打扰，它可能正在考虑重要的问题。', 'Shuìjiào de tóngshì qǐng wù dǎrǎo, tā kěnéng zhèngzài kǎolǜ zhòngyào de wèntí.', 'Xin đừng quấy rầy đồng nghiệp đang ngủ, có thể nó đang suy nghĩ chuyện hệ trọng.'],
      ['禁止喂我们蛋糕，不过如果你不小心掉了一块小鱼干，我们会帮忙处理。', 'Jìnzhǐ wèi wǒmen dàngāo, búguò rúguǒ nǐ bù xiǎoxīn diàole yí kuài xiǎo yúgān, wǒmen huì bāngmáng chǔlǐ.', 'Cấm cho chúng tôi ăn bánh ngọt, nhưng nếu bạn lỡ làm rơi một miếng cá khô, chúng tôi sẽ giúp xử lý.'],
      ['离开时请检查背包，上周有一位新员工差点儿被客人带回了家。', 'Líkāi shí qǐng jiǎnchá bēibāo, shàng zhōu yǒu yí wèi xīn yuángōng chàdiǎnr bèi kèren dàihuíle jiā.', 'Khi về xin kiểm tra ba lô, tuần trước một nhân viên mới suýt bị khách mang về nhà.']
    ],
    quiz: [
      ['客人进门以后应该怎么做？', 'Kèren jìn mén yǐhòu yīnggāi zěnme zuò?', 'Khách vào quán thì nên làm gì?', 1, ['洗手，坐着等猫过来', '马上把猫抱起来', '去厨房找老板']],
      ['看到睡觉的猫应该怎么办？', 'Kàndào shuìjiào de māo yīnggāi zěnme bàn?', 'Thấy mèo đang ngủ thì làm sao?', 2, ['别打扰它', '轻轻叫醒它', '给它一块蛋糕']],
      ['为什么要检查背包？', 'Wèishénme yào jiǎnchá bēibāo?', 'Vì sao phải kiểm tra ba lô?', 4, ['里面可能有一只猫', '怕客人忘了带手机', '怕客人拿走杯子']]
    ]
  },
  {
    key: 'g5-family', emoji: '👴', hanzi: '爷爷进群了', pinyin: 'Yéye jìn qún le', meaning: 'Ông vào nhóm chat rồi', kind: 'chat',
    lines: [
      ['爸爸：爷爷刚学会发信息，大家鼓掌，欢迎他进群！', 'Bàba: Yéye gāng xuéhuì fā xìnxī, dàjiā gǔzhǎng, huānyíng tā jìn qún!', 'Bố: Ông vừa học được cách nhắn tin, cả nhà vỗ tay đón ông vào nhóm nào!'],
      ['爷爷：大家好我是爷爷标点符号在哪儿找', 'Yéye: Dàjiā hǎo wǒ shì yéye biāodiǎn fúhào zài nǎr zhǎo', 'Ông: Chào cả nhà ông đây dấu câu tìm ở đâu'],
      ['妹妹：按一下左下角的“符号”就行。爷爷，您今天按时吃药了吗？', 'Mèimei: Àn yíxià zuǒ xià jiǎo de “fúhào” jiù xíng. Yéye, nín jīntiān ànshí chī yào le ma?', 'Em gái: Ông bấm nút “ký hiệu” ở góc dưới bên trái là được. Ông ơi, hôm nay ông uống thuốc đúng giờ chưa ạ?'],
      ['爷爷：吃了。，！？你们看，我全都找到了，一个也没浪费。', 'Yéye: Chī le. , ! ? Nǐmen kàn, wǒ quándōu zhǎodào le, yí gè yě méi làngfèi.', 'Ông: Uống rồi. , ! ? Cả nhà xem, ông tìm ra hết rồi, không phí dấu nào.'],
      ['爷爷：刚才那个大红包是我按错了，不过你们抢都抢了，就当提前过年吧！', 'Yéye: Gāngcái nàge dà hóngbāo shì wǒ àncuò le, búguò nǐmen qiǎng dōu qiǎng le, jiù dàng tíqián guònián ba!', 'Ông: Cái lì xì to vừa rồi là ông bấm nhầm, nhưng các con giật hết rồi thì coi như ăn Tết sớm vậy!']
    ],
    quiz: [
      ['爷爷一开始不会什么？', 'Yéye yì kāishǐ bú huì shénme?', 'Lúc đầu ông chưa biết làm gì?', 1, ['找标点符号', '给手机充电', '打电话']],
      ['妹妹关心爷爷什么？', 'Mèimei guānxīn yéye shénme?', 'Em gái quan tâm ông chuyện gì?', 2, ['有没有吃药', '有没有睡好', '有没有出门散步']],
      ['红包是怎么回事？', 'Hóngbāo shì zěnme huí shì?', 'Chuyện cái lì xì là thế nào?', 4, ['爷爷不小心发出去的', '爸爸替爷爷发的', '爷爷早就准备好的']]
    ]
  },
  {
    key: 'g5-diet', emoji: '🏃', hanzi: '我的减肥计划', pinyin: 'Wǒ de jiǎnféi jìhuà', meaning: 'Kế hoạch giảm cân của tôi', kind: 'story',
    lines: [
      ['为了减肥，我下载了一个软件，还把目标告诉了全体同事。', 'Wèile jiǎnféi, wǒ xiàzàile yí gè ruǎnjiàn, hái bǎ mùbiāo gàosule quántǐ tóngshì.', 'Để giảm cân, tôi tải một phần mềm, còn khoe mục tiêu với toàn thể đồng nghiệp.'],
      ['第一周我坚持每天早上跑步，体重却一点儿也没有下降。', 'Dì yī zhōu wǒ jiānchí měi tiān zǎoshang pǎobù, tǐzhòng què yìdiǎnr yě méiyǒu xiàjiàng.', 'Tuần đầu sáng nào tôi cũng kiên trì chạy bộ, vậy mà cân nặng chẳng giảm chút nào.'],
      ['原来，公园门口的面包店七点准时开门，而我总是七点零五分“恰好”经过，再买两个面包。', 'Yuánlái, gōngyuán ménkǒu de miànbāodiàn qī diǎn zhǔnshí kāimén, ér wǒ zǒngshì qī diǎn líng wǔ fēn “qiàhǎo” jīngguò, zài mǎi liǎng gè miànbāo.', 'Hoá ra tiệm bánh ở cổng công viên mở cửa đúng bảy giờ, mà tôi thì luôn “tình cờ” đi ngang lúc bảy giờ năm phút, rồi mua hai cái bánh.'],
      ['我决心改变路线，结果在新的路上认识了一位也爱跑步的姑娘。', 'Wǒ juéxīn gǎibiàn lùxiàn, jiéguǒ zài xīn de lùshang rènshile yí wèi yě ài pǎobù de gūniang.', 'Tôi quyết tâm đổi đường chạy, thế là trên con đường mới quen được một cô gái cũng thích chạy bộ.'],
      ['一年后，我还是没瘦下来，不过我们结婚了，蛋糕就是那家面包店做的。', 'Yì nián hòu, wǒ háishi méi shòu xiàlai, búguò wǒmen jiéhūn le, dàngāo jiù shì nà jiā miànbāodiàn zuò de.', 'Một năm sau, tôi vẫn chưa gầy đi, nhưng chúng tôi đã cưới nhau, bánh cưới chính do tiệm bánh ấy làm.']
    ],
    quiz: [
      ['体重为什么没下降？', 'Tǐzhòng wèishénme méi xiàjiàng?', 'Vì sao cân nặng không giảm?', 2, ['跑完步常常买面包', '跑得实在太慢', '软件出了毛病']],
      ['改变路线以后发生了什么？', 'Gǎibiàn lùxiàn yǐhòu fāshēngle shénme?', 'Sau khi đổi đường chạy thì có chuyện gì?', 3, ['“我”认识了一位姑娘', '“我”很快瘦了下来', '“我”找不到回家的路']],
      ['结婚的蛋糕是哪儿来的？', 'Jiéhūn de dàngāo shì nǎr lái de?', 'Bánh cưới từ đâu ra?', 4, ['公园门口的面包店', '同事们送的', '“我”自己做的']]
    ]
  },
  {
    key: 'g5-watch', emoji: '⌚', hanzi: '修表的老师傅', pinyin: 'Xiū biǎo de lǎo shīfu', meaning: 'Bác thợ sửa đồng hồ', kind: 'story',
    lines: [
      ['胡同口有一家修表的小店，老师傅在那里坐了四十年。', 'Hútòng kǒu yǒu yì jiā xiū biǎo de xiǎo diàn, lǎo shīfu zài nàli zuòle sìshí nián.', 'Đầu ngõ có một tiệm sửa đồng hồ nhỏ, bác thợ già đã ngồi đó bốn mươi năm.'],
      ['有个年轻人拿来一块旧表，说是父亲留下的，已经停了很久。', 'Yǒu ge niánqīngrén nálái yí kuài jiù biǎo, shuō shì fùqīn liúxià de, yǐjīng tíngle hěn jiǔ.', 'Có chàng trai mang đến một chiếc đồng hồ cũ, nói là của cha để lại, đã chết máy từ lâu.'],
      ['师傅仔细检查了半天，说这种零件早就不生产了，让他明天再来看看。', 'Shīfu zǐxì jiǎnchále bàntiān, shuō zhè zhǒng língjiàn zǎo jiù bù shēngchǎn le, ràng tā míngtiān zài lái kànkan.', 'Bác thợ xem kỹ hồi lâu, bảo linh kiện này từ lâu không còn sản xuất, hẹn cậu mai quay lại xem sao.'],
      ['第二天，表果然走了，年轻人激动得说不出话来，非要多付钱不可。', 'Dì èr tiān, biǎo guǒrán zǒu le, niánqīngrén jīdòng de shuō bu chū huà lái, fēi yào duō fù qián bùkě.', 'Hôm sau, đồng hồ quả nhiên chạy lại, chàng trai xúc động không nói nên lời, cứ nhất định đòi trả thêm tiền.'],
      ['师傅笑着摆摆手，没有告诉他，那个零件是从自己的手表里拆下来的。', 'Shīfu xiàozhe bǎibai shǒu, méiyǒu gàosu tā, nàge língjiàn shì cóng zìjǐ de shǒubiǎo li chāi xiàlai de.', 'Bác thợ cười xua tay, không kể với cậu rằng linh kiện ấy được tháo ra từ chính đồng hồ của mình.']
    ],
    quiz: [
      ['这块表为什么特别？', 'Zhè kuài biǎo wèishénme tèbié?', 'Vì sao chiếc đồng hồ này đặc biệt?', 1, ['是父亲留下的', '是用高价买来的', '是师傅送给他的']],
      ['修这块表有什么困难？', 'Xiū zhè kuài biǎo yǒu shénme kùnnan?', 'Sửa chiếc đồng hồ này khó ở chỗ nào?', 2, ['零件已经买不到了', '年轻人没有时间等', '师傅看不清楚']],
      ['那个零件是从哪儿来的？', 'Nàge língjiàn shì cóng nǎr lái de?', 'Linh kiện ấy từ đâu ra?', 4, ['师傅自己的手表', '生产手表的工厂', '另一家修表店']]
    ]
  },
  {
    key: 'g5-books', emoji: '📚', hanzi: '没有锁的书架', pinyin: 'Méiyǒu suǒ de shūjià', meaning: 'Giá sách không khoá', kind: 'notice',
    lines: [
      ['这个书架没有锁，也没有管理员，靠的是大家的信任。', 'Zhège shūjià méiyǒu suǒ, yě méiyǒu guǎnlǐyuán, kào de shì dàjiā de xìnrèn.', 'Giá sách này không khoá, cũng không có người trông, tất cả nhờ vào lòng tin của mọi người.'],
      ['您可以随便带走一本书，读完后放回来，或者用另一本交换。', 'Nín kěyǐ suíbiàn dàizǒu yì běn shū, dúwán hòu fàng huílai, huòzhě yòng lìng yì běn jiāohuàn.', 'Bạn cứ tự nhiên mang một cuốn về, đọc xong thì trả lại, hoặc đổi bằng một cuốn khác.'],
      ['请在最后一页写上一句感想，让下一位读者知道您来过。', 'Qǐng zài zuìhòu yí yè xiěshang yí jù gǎnxiǎng, ràng xià yí wèi dúzhě zhīdào nín láiguo.', 'Xin viết một câu cảm nghĩ ở trang cuối, để người đọc sau biết bạn đã ghé qua.'],
      ['去年这里只有五十本书，如今已经增加到三百多本。', 'Qùnián zhèlǐ zhǐyǒu wǔshí běn shū, rújīn yǐjīng zēngjiā dào sānbǎi duō běn.', 'Năm ngoái ở đây chỉ có năm mươi cuốn, nay đã tăng lên hơn ba trăm.'],
      ['唯一没回来的是一本菜谱。如果在您那儿，请至少请我们吃顿饭！', 'Wéiyī méi huílai de shì yì běn càipǔ. Rúguǒ zài nín nàr, qǐng zhìshǎo qǐng wǒmen chī dùn fàn!', 'Cuốn duy nhất chưa quay về là một cuốn dạy nấu ăn. Nếu nó đang ở chỗ bạn, ít nhất hãy mời chúng tôi một bữa cơm!']
    ],
    quiz: [
      ['想看书的人应该怎么做？', 'Xiǎng kàn shū de rén yīnggāi zěnme zuò?', 'Ai muốn đọc sách thì làm thế nào?', 1, ['直接拿走，以后还或者换', '先找管理员登记', '先交五十块钱']],
      ['书的数量有什么变化？', 'Shū de shùliàng yǒu shénme biànhuà?', 'Số sách thay đổi ra sao?', 3, ['越来越多', '越来越少', '没有变化']],
      ['哪本书没有回来？', 'Nǎ běn shū méiyǒu huílai?', 'Cuốn nào chưa quay về?', 4, ['一本菜谱', '一本小说', '一本词典']]
    ]
  },
  {
    key: 'g5-flower', emoji: '🪴', hanzi: '阳台上的花', pinyin: 'Yángtái shang de huā', meaning: 'Chậu hoa ngoài ban công', kind: 'story',
    lines: [
      ['出差以前，我请室友帮忙照顾阳台上的那盆花。', 'Chūchāi yǐqián, wǒ qǐng shìyǒu bāngmáng zhàogù yángtái shang de nà pén huā.', 'Trước khi đi công tác, tôi nhờ bạn cùng phòng chăm giúp chậu hoa ngoài ban công.'],
      ['他非常负责，每天按时浇水，还专门拍照向我报告。', 'Tā fēicháng fùzé, měi tiān ànshí jiāo shuǐ, hái zhuānmén pāizhào xiàng wǒ bàogào.', 'Cậu ấy rất có trách nhiệm, ngày nào cũng tưới đúng giờ, còn chụp ảnh báo cáo tôi hẳn hoi.'],
      ['两个星期后我回到家，他抱歉地说：“花一点儿也没长，是不是我照顾得不好？”', 'Liǎng gè xīngqī hòu wǒ huídào jiā, tā bàoqiàn de shuō: “Huā yìdiǎnr yě méi zhǎng, shì bu shì wǒ zhàogù de bù hǎo?”', 'Hai tuần sau tôi về nhà, cậu ấy áy náy nói: “Hoa chẳng lớn thêm tí nào, có phải tớ chăm không tốt không?”'],
      ['我忍着笑，没好意思告诉他，那盆花其实是塑料的。', 'Wǒ rěnzhe xiào, méi hǎoyìsi gàosu tā, nà pén huā qíshí shì sùliào de.', 'Tôi nhịn cười, ngại không dám nói với cậu ấy rằng chậu hoa đó thật ra bằng nhựa.'],
      ['直到搬家那天，他才悄悄地说：“我第二天就发现了，只是怕你知道自己买了假花会伤心。”', 'Zhídào bānjiā nà tiān, tā cái qiāoqiāo de shuō: “Wǒ dì èr tiān jiù fāxiàn le, zhǐshì pà nǐ zhīdào zìjǐ mǎile jiǎ huā huì shāngxīn.”', 'Mãi đến hôm chuyển nhà, cậu ấy mới khẽ nói: “Tớ phát hiện từ ngày thứ hai rồi, chỉ sợ cậu biết mình mua phải hoa giả sẽ buồn.”']
    ],
    quiz: [
      ['室友是怎么照顾花的？', 'Shìyǒu shì zěnme zhàogù huā de?', 'Bạn cùng phòng chăm hoa thế nào?', 1, ['每天浇水，还拍照', '把花搬进了厨房', '常常忘了浇水']],
      ['花为什么一直没长？', 'Huā wèishénme yìzhí méi zhǎng?', 'Vì sao hoa mãi không lớn?', 3, ['因为花是塑料的', '因为水浇得太多', '因为阳光不够']],
      ['室友为什么没说出真相？', 'Shìyǒu wèishénme méi shuōchū zhēnxiàng?', 'Vì sao bạn cùng phòng không nói ra sự thật?', 4, ['怕“我”伤心', '他一直没发现', '怕“我”让他赔钱']]
    ]
  }
]

export const GRADE_6 = [
  {
    key: 'g6-gps', emoji: '🧭', hanzi: '导航错了', pinyin: 'Dǎoháng cuò le', meaning: 'Bản đồ chỉ sai đường', kind: 'story',
    lines: [
      ['每逢假期，总有司机被导航带进我们村，最后停在王大爷家的院子里。', 'Měi féng jiàqī, zǒng yǒu sījī bèi dǎoháng dàijìn wǒmen cūn, zuìhòu tíng zài Wáng dàye jiā de yuànzi li.', 'Cứ đến kỳ nghỉ, thế nào cũng có tài xế bị bản đồ chỉ đường dẫn vào làng tôi, rồi dừng lại giữa sân nhà ông Vương.'],
      ['刚开始，大爷一个一个地解释：景区在山的另一侧，是导航弄错了。', 'Gāng kāishǐ, dàye yí gè yí gè de jiěshì: jǐngqū zài shān de lìng yí cè, shì dǎoháng nòngcuò le.', 'Ban đầu, ông giải thích cho từng người: khu du lịch ở bên kia núi, bản đồ chỉ sai rồi.'],
      ['后来他干脆在门口立了块牌子：“导航错了，别着急，先进来喝杯茶，再掉头。”', 'Hòulái tā gāncuì zài ménkǒu lìle kuài páizi: “Dǎoháng cuò le, bié zháojí, xiān jìnlai hē bēi chá, zài diàotóu.”', 'Sau này ông dựng luôn tấm biển trước cổng: “Bản đồ sai rồi, đừng vội, vào uống chén trà đã rồi hãy quay đầu.”'],
      ['没想到茶太香，大妈做的饼又特别有名，不少人喝完茶就舍不得走了。', 'Méi xiǎngdào chá tài xiāng, dàmā zuò de bǐng yòu tèbié yǒumíng, bùshǎo rén hēwán chá jiù shěbude zǒu le.', 'Ai ngờ trà thơm quá, bánh nướng của bà lại nức tiếng gần xa, nhiều người uống xong chẳng nỡ đi nữa.'],
      ['如今导航早已更正，地图上却多了一个新地点，名字就叫“导航错了茶馆”。', 'Rújīn dǎoháng zǎoyǐ gēngzhèng, dìtú shang què duōle yí gè xīn dìdiǎn, míngzi jiù jiào “Dǎoháng Cuò Le Cháguǎn”.', 'Giờ bản đồ đã sửa từ lâu, nhưng trên đó lại thêm một địa điểm mới, tên là “Quán trà Bản Đồ Sai Rồi”.']
    ],
    quiz: [
      ['司机们本来想去哪儿？', 'Sījīmen běnlái xiǎng qù nǎr?', 'Các tài xế vốn định đi đâu?', 1, ['山另一侧的景区', '王大爷家', '村里的茶馆']],
      ['牌子上请大家做什么？', 'Páizi shang qǐng dàjiā zuò shénme?', 'Tấm biển mời mọi người làm gì?', 2, ['先喝杯茶再掉头', '交停车费', '帮忙修改地图']],
      ['导航更正以后怎么样了？', 'Dǎoháng gēngzhèng yǐhòu zěnmeyàng le?', 'Sau khi bản đồ được sửa thì sao?', 4, ['大爷家成了有名的茶馆', '再也没有人来了', '大爷搬到景区去了']]
    ]
  },
  {
    key: 'g6-sleeper', emoji: '🛏️', hanzi: '招聘试睡员', pinyin: 'Zhāopìn shìshuìyuán', meaning: 'Tuyển người ngủ thử', kind: 'notice',
    lines: [
      ['熊猫酒店因业务扩大，现面向社会公开招聘试睡员两名。', 'Xióngmāo Jiǔdiàn yīn yèwù kuòdà, xiàn miànxiàng shèhuì gōngkāi zhāopìn shìshuìyuán liǎng míng.', 'Khách sạn Gấu Trúc do mở rộng kinh doanh, nay công khai tuyển hai nhân viên ngủ thử.'],
      ['工作内容：每天睡满八小时，醒来后认真填写床垫和枕头的体验报告。', 'Gōngzuò nèiróng: měi tiān shuìmǎn bā xiǎoshí, xǐnglái hòu rènzhēn tiánxiě chuángdiàn hé zhěntou de tǐyàn bàogào.', 'Nội dung công việc: mỗi ngày ngủ đủ tám tiếng, tỉnh dậy thì điền cẩn thận báo cáo trải nghiệm đệm và gối.'],
      ['报名条件：躺下十分钟内能够入睡；打呼噜的优先录取，因为我们需要测试墙壁的隔音效果。', 'Bàomíng tiáojiàn: tǎngxià shí fēnzhōng nèi nénggòu rùshuì; dǎ hūlu de yōuxiān lùqǔ, yīnwèi wǒmen xūyào cèshì qiángbì de géyīn xiàoguǒ.', 'Điều kiện ứng tuyển: nằm xuống trong vòng mười phút là ngủ được; ưu tiên người ngáy, vì chúng tôi cần kiểm tra khả năng cách âm của tường.'],
      ['待遇很好，一日三餐免费，只是不供应咖啡。', 'Dàiyù hěn hǎo, yí rì sān cān miǎnfèi, zhǐshì bù gōngyìng kāfēi.', 'Đãi ngộ hậu hĩnh, miễn phí ba bữa một ngày, chỉ riêng cà phê là không phục vụ.'],
      ['面试时间是下周一上午九点，迟到的不扣分，睡过头的反而加分。', 'Miànshì shíjiān shì xià zhōuyī shàngwǔ jiǔ diǎn, chídào de bú kòu fēn, shuì guòtóu de fǎn\'ér jiā fēn.', 'Phỏng vấn vào chín giờ sáng thứ hai tuần tới, đến muộn không trừ điểm, ngủ quên lại còn được cộng điểm.']
    ],
    quiz: [
      ['试睡员醒来后要做什么？', 'Shìshuìyuán xǐnglái hòu yào zuò shénme?', 'Nhân viên ngủ thử tỉnh dậy phải làm gì?', 1, ['写体验报告', '打扫客房', '为客人准备早餐']],
      ['为什么优先录取打呼噜的人？', 'Wèishénme yōuxiān lùqǔ dǎ hūlu de rén?', 'Vì sao ưu tiên người ngáy?', 2, ['能测试墙壁隔不隔音', '他们不需要枕头', '他们的经验更丰富']],
      ['面试那天睡过头会怎么样？', 'Miànshì nà tiān shuì guòtóu huì zěnmeyàng?', 'Hôm phỏng vấn mà ngủ quên thì sao?', 4, ['可以加分', '会被取消资格', '要扣工资']]
    ]
  },
  {
    key: 'g6-capsule', emoji: '✉️', hanzi: '写给十年后的信', pinyin: 'Xiě gěi shí nián hòu de xìn', meaning: 'Lá thư gửi mười năm sau', kind: 'story',
    lines: [
      ['小学毕业前，老师让每个人给十年后的自己写一封信，埋在操场边的大树下。', 'Xiǎoxué bìyè qián, lǎoshī ràng měi gè rén gěi shí nián hòu de zìjǐ xiě yì fēng xìn, mái zài cāochǎng biān de dà shù xià.', 'Trước khi tốt nghiệp tiểu học, thầy bảo mỗi đứa viết một lá thư cho chính mình mười năm sau, chôn dưới gốc cây lớn cạnh sân trường.'],
      ['十年很快就过去了，我们重新聚在一起，挖出了那个旧铁盒。', 'Shí nián hěn kuài jiù guòqu le, wǒmen chóngxīn jù zài yìqǐ, wāchūle nàge jiù tiěhé.', 'Mười năm thoắt cái trôi qua, chúng tôi tụ họp lại, đào chiếc hộp sắt cũ ấy lên.'],
      ['有人写“你当上航天员了吗”，有人写“别忘了还小刚五块钱”，大家笑得直不起腰来。', 'Yǒu rén xiě “Nǐ dāngshang hángtiānyuán le ma”, yǒu rén xiě “Bié wàngle huán Xiǎo Gāng wǔ kuài qián”, dàjiā xiào de zhí bu qǐ yāo lái.', 'Đứa viết “Cậu đã làm phi hành gia chưa”, đứa viết “Đừng quên trả Tiểu Cương năm tệ”, cả bọn cười gập cả người.'],
      ['轮到我时，信封里却只有一张白纸，我这才想起，当年自己一个字也没写出来。', 'Lúndào wǒ shí, xìnfēng li què zhǐyǒu yì zhāng bái zhǐ, wǒ zhè cái xiǎngqǐ, dāngnián zìjǐ yí gè zì yě méi xiě chūlai.', 'Đến lượt tôi, trong phong bì lại chỉ có một tờ giấy trắng, lúc này tôi mới nhớ hồi ấy mình chẳng viết nổi chữ nào.'],
      ['老师从口袋里掏出一支笔递给我：“现在写也不迟，收信人改成下一个十年的你就行。”', 'Lǎoshī cóng kǒudai li tāochū yì zhī bǐ dì gěi wǒ: “Xiànzài xiě yě bù chí, shōuxìnrén gǎichéng xià yí gè shí nián de nǐ jiù xíng.”', 'Thầy rút trong túi ra một cây bút đưa cho tôi: “Giờ viết cũng chưa muộn, đổi người nhận thành em của mười năm tới là được.”']
    ],
    quiz: [
      ['这些信是什么时候写的？', 'Zhèxiē xìn shì shénme shíhou xiě de?', 'Những lá thư này viết từ bao giờ?', 0, ['小学毕业以前', '十年后聚会的时候', '老师退休那天']],
      ['“我”的信封里有什么？', '“Wǒ” de xìnfēng li yǒu shénme?', 'Trong phong bì của “tôi” có gì?', 3, ['一张没写字的纸', '小刚的五块钱', '一支旧钢笔']],
      ['老师建议“我”怎么做？', 'Lǎoshī jiànyì “wǒ” zěnme zuò?', 'Thầy khuyên “tôi” làm gì?', 4, ['给下一个十年的自己写信', '把白纸重新埋起来', '替老师写一封信']]
    ]
  },
  {
    key: 'g6-pudding', emoji: '🍮', hanzi: '布丁失踪案', pinyin: 'Bùdīng shīzōng àn', meaning: 'Vụ án bánh pudding mất tích', kind: 'chat',
    lines: [
      ['小周：紧急通知！我放在冰箱第二层的布丁失踪了，请嫌疑人主动承认！', 'Xiǎo Zhōu: Jǐnjí tōngzhī! Wǒ fàng zài bīngxiāng dì èr céng de bùdīng shīzōng le, qǐng xiányírén zhǔdòng chéngrèn!', 'Tiểu Chu: Thông báo khẩn! Bánh pudding tớ để ở ngăn hai tủ lạnh mất tích rồi, mời nghi phạm tự giác nhận tội!'],
      ['大林：昨晚我加班到十一点，公司的保安可以为我作证。', 'Dà Lín: Zuówǎn wǒ jiābān dào shíyī diǎn, gōngsī de bǎo\'ān kěyǐ wèi wǒ zuòzhèng.', 'Đại Lâm: Tối qua tớ tăng ca đến mười một giờ, bảo vệ công ty làm chứng được.'],
      ['阿美：我从来不碰甜食。不过，小周，你房间里怎么有一股焦糖味？', 'Ā Měi: Wǒ cónglái bú pèng tiánshí. Búguò, Xiǎo Zhōu, nǐ fángjiān li zěnme yǒu yì gǔ jiāotáng wèi?', 'A Mỹ: Tớ chẳng bao giờ đụng đồ ngọt. Nhưng mà Tiểu Chu này, sao phòng cậu lại có mùi caramel?'],
      ['小周：不可能！等等，我的枕头旁边怎么有一把勺子？', 'Xiǎo Zhōu: Bù kěnéng! Děngdeng, wǒ de zhěntou pángbiān zěnme yǒu yì bǎ sháozi?', 'Tiểu Chu: Không thể nào! Khoan đã, sao cạnh gối tớ lại có cái thìa?'],
      ['大林：真相大白！小周半夜说着梦话把布丁吃光了，罚她再给自己买一个！', 'Dà Lín: Zhēnxiàng dàbái! Xiǎo Zhōu bànyè shuōzhe mènghuà bǎ bùdīng chīguāng le, fá tā zài gěi zìjǐ mǎi yí gè!', 'Đại Lâm: Sự thật sáng tỏ! Nửa đêm Tiểu Chu vừa nói mơ vừa chén sạch pudding, phạt cậu ấy mua lại một cái cho chính mình!']
    ],
    quiz: [
      ['谁能证明大林昨晚不在家？', 'Shéi néng zhèngmíng Dà Lín zuówǎn bú zài jiā?', 'Ai chứng minh được tối qua Đại Lâm không ở nhà?', 1, ['公司的保安', '阿美', '小周']],
      ['阿美提供了什么线索？', 'Ā Měi tígōngle shénme xiànsuǒ?', 'A Mỹ đưa ra manh mối gì?', 2, ['小周的房间里有甜味', '冰箱门没有关好', '大林最爱吃甜食']],
      ['布丁到底是谁吃的？', 'Bùdīng dàodǐ shì shéi chī de?', 'Rốt cuộc ai đã ăn pudding?', 4, ['小周自己', '大林', '阿美']]
    ]
  },
  {
    key: 'g6-painting', emoji: '🖼️', hanzi: '最有深度的画', pinyin: 'Zuì yǒu shēndù de huà', meaning: 'Bức tranh sâu sắc nhất', kind: 'story',
    lines: [
      ['朋友办了个画展，邀请我去参观，可是我看了半天也没看懂。', 'Péngyou bànle ge huàzhǎn, yāoqǐng wǒ qù cānguān, kěshì wǒ kànle bàntiān yě méi kàndǒng.', 'Bạn tôi mở triển lãm tranh, mời tôi đến xem, nhưng tôi ngắm mãi mà chẳng hiểu gì.'],
      ['为了不失礼，我指着墙边的一幅称赞道：“这幅最有深度，充满了岁月的痕迹。”', 'Wèile bù shīlǐ, wǒ zhǐzhe qiáng biān de yì fú chēngzàn dào: “Zhè fú zuì yǒu shēndù, chōngmǎnle suìyuè de hénjì.”', 'Để khỏi thất lễ, tôi chỉ một bức bên góc tường mà khen: “Bức này sâu sắc nhất, đầy dấu vết của thời gian.”'],
      ['朋友沉默了片刻，说：“那是墙皮掉了，我还没来得及修。”', 'Péngyou chénmòle piànkè, shuō: “Nà shì qiángpí diào le, wǒ hái méi láidejí xiū.”', 'Bạn tôi im lặng một lát rồi nói: “Đấy là tường bong sơn, tớ chưa kịp sửa.”'],
      ['我尴尬得满脸通红，旁边一位老先生却点头同意：“我也觉得这幅最好。”', 'Wǒ gāngà de mǎn liǎn tōnghóng, pángbiān yí wèi lǎo xiānsheng què diǎntóu tóngyì: “Wǒ yě juéde zhè fú zuì hǎo.”', 'Tôi ngượng đỏ bừng mặt, vậy mà một cụ ông bên cạnh lại gật đầu tán đồng: “Tôi cũng thấy bức này đẹp nhất.”'],
      ['展览结束前，朋友真的给那块墙装上了画框，题目叫《友谊》，旁边写着：非卖品。', 'Zhǎnlǎn jiéshù qián, péngyou zhēn de gěi nà kuài qiáng zhuāngshangle huàkuàng, tímù jiào “Yǒuyì”, pángbiān xiězhe: fēimàipǐn.', 'Trước khi triển lãm kết thúc, bạn tôi lắp khung tranh cho mảng tường ấy thật, đặt tên là “Tình bạn”, bên cạnh ghi: không bán.']
    ],
    quiz: [
      ['“我”称赞的其实是什么？', '“Wǒ” chēngzàn de qíshí shì shénme?', 'Thật ra “tôi” đã khen thứ gì?', 2, ['一块掉了皮的墙', '一幅古代名画', '老先生的作品']],
      ['老先生的意见是什么？', 'Lǎo xiānsheng de yìjiàn shì shénme?', 'Ý kiến của cụ ông là gì?', 3, ['跟“我”完全一样', '觉得“我”不懂画', '认为墙应该马上修']],
      ['朋友最后做了什么？', 'Péngyou zuìhòu zuòle shénme?', 'Cuối cùng người bạn làm gì?', 4, ['给那块墙装了画框', '把墙重新刷了一遍', '把画送给了老先生']]
    ]
  },
  {
    key: 'g6-blackout', emoji: '🔭', hanzi: '停电通知', pinyin: 'Tíngdiàn tōngzhī', meaning: 'Thông báo cắt điện', kind: 'notice',
    lines: [
      ['因线路检修，本周六晚八点至九点，本小区将暂停供电，请大家理解。', 'Yīn xiànlù jiǎnxiū, běn zhōuliù wǎn bā diǎn zhì jiǔ diǎn, běn xiǎoqū jiāng zàntíng gòngdiàn, qǐng dàjiā lǐjiě.', 'Do bảo trì đường dây, từ tám đến chín giờ tối thứ bảy này khu nhà ta sẽ tạm ngừng cấp điện, mong bà con thông cảm.'],
      ['请各位居民提前给手机充好电，并避免在此期间乘坐电梯。', 'Qǐng gèwèi jūmín tíqián gěi shǒujī chōnghǎo diàn, bìng bìmiǎn zài cǐ qījiān chéngzuò diàntī.', 'Đề nghị bà con sạc đầy điện thoại từ trước và tránh đi thang máy trong thời gian này.'],
      ['难得天黑得这么彻底，我们邀请了李教授，带大家在花园里用望远镜观察星空。', 'Nándé tiān hēi de zhème chèdǐ, wǒmen yāoqǐngle Lǐ jiàoshòu, dài dàjiā zài huāyuán li yòng wàngyuǎnjìng guānchá xīngkōng.', 'Hiếm khi trời tối trọn vẹn đến vậy, chúng tôi đã mời giáo sư Lý hướng dẫn bà con ngắm bầu trời sao bằng kính thiên văn ở vườn hoa.'],
      ['孩子们可以自带小椅子，但请不要带手电筒，免得影响观察。', 'Háizimen kěyǐ zì dài xiǎo yǐzi, dàn qǐng bú yào dài shǒudiàntǒng, miǎnde yǐngxiǎng guānchá.', 'Các cháu có thể mang theo ghế con, nhưng xin đừng cầm đèn pin để khỏi ảnh hưởng việc quan sát.'],
      ['另外，三号楼和五号楼去年停电时没下完的那盘棋，棋盘仍保持原样，请双方一定到场。', 'Lìngwài, sān hào lóu hé wǔ hào lóu qùnián tíngdiàn shí méi xiàwán de nà pán qí, qípán réng bǎochí yuányàng, qǐng shuāngfāng yídìng dàochǎng.', 'Ngoài ra, ván cờ dang dở giữa nhà số ba và nhà số năm hồi cắt điện năm ngoái vẫn được giữ nguyên thế cờ, mời hai bên nhất định có mặt.']
    ],
    quiz: [
      ['小区为什么停电？', 'Xiǎoqū wèishénme tíngdiàn?', 'Vì sao khu nhà cắt điện?', 0, ['要检修线路', '为了节约用电', '居民忘了交电费']],
      ['为什么不能带手电筒？', 'Wèishénme bù néng dài shǒudiàntǒng?', 'Vì sao không được mang đèn pin?', 3, ['会影响大家看星星', '容易在花园里弄丢', '小区会提供新的']],
      ['三号楼和五号楼的人要来做什么？', 'Sān hào lóu hé wǔ hào lóu de rén yào lái zuò shénme?', 'Người nhà số ba và số năm phải đến làm gì?', 4, ['下完去年的那盘棋', '帮忙搬椅子', '检查电梯']]
    ]
  },
  {
    key: 'g6-dialect', emoji: '👵', hanzi: '外婆的普通话', pinyin: 'Wàipó de pǔtōnghuà', meaning: 'Tiếng phổ thông của bà ngoại', kind: 'story',
    lines: [
      ['外婆一辈子只会说方言，我在外地长大，跟她通电话时，常常谁也听不懂谁。', 'Wàipó yíbèizi zhǐ huì shuō fāngyán, wǒ zài wàidì zhǎngdà, gēn tā tōng diànhuà shí, chángcháng shéi yě tīng bu dǒng shéi.', 'Cả đời bà ngoại chỉ biết nói tiếng địa phương, tôi lại lớn lên ở nơi khác, gọi điện cho bà thường chẳng ai hiểu ai.'],
      ['有一次，她反复对我说一句话，我没听懂，只好随口答应：“好，好，一定。”', 'Yǒu yí cì, tā fǎnfù duì wǒ shuō yí jù huà, wǒ méi tīngdǒng, zhǐhǎo suíkǒu dāying: “Hǎo, hǎo, yídìng.”', 'Có lần, bà dặn đi dặn lại tôi một câu, tôi nghe không hiểu, đành ậm ừ cho qua: “Vâng, vâng, nhất định ạ.”'],
      ['过年回去，我发现桌上放着一本小学课本，拼音旁边写满了她的笔记。', 'Guònián huíqu, wǒ fāxiàn zhuō shang fàngzhe yì běn xiǎoxué kèběn, pīnyīn pángbiān xiěmǎnle tā de bǐjì.', 'Tết về quê, tôi thấy trên bàn đặt một cuốn sách giáo khoa tiểu học, cạnh phần phiên âm kín đặc ghi chép của bà.'],
      ['她清了清嗓子，一个字一个字地用普通话说：“你瘦了，要多吃饭。”', 'Tā qīngle qīng sǎngzi, yí gè zì yí gè zì de yòng pǔtōnghuà shuō: “Nǐ shòu le, yào duō chī fàn.”', 'Bà hắng giọng, nói từng chữ một bằng tiếng phổ thông: “Cháu gầy đi rồi, phải ăn nhiều vào.”'],
      ['我鼻子一酸，用刚跟妈妈学会的方言回答：“外婆，我好想你。”', 'Wǒ bízi yì suān, yòng gāng gēn māma xuéhuì de fāngyán huídá: “Wàipó, wǒ hǎo xiǎng nǐ.”', 'Sống mũi tôi cay cay, tôi đáp bằng thứ tiếng quê vừa học được từ mẹ: “Bà ơi, cháu nhớ bà lắm.”']
    ],
    quiz: [
      ['“我”和外婆以前打电话有什么困难？', '“Wǒ” hé wàipó yǐqián dǎ diànhuà yǒu shénme kùnnan?', 'Trước đây “tôi” và bà gọi điện gặp khó khăn gì?', 0, ['互相听不懂', '电话总是没人接', '两个人没时间聊']],
      ['外婆为什么看小学课本？', 'Wàipó wèishénme kàn xiǎoxué kèběn?', 'Vì sao bà ngoại đọc sách tiểu học?', 3, ['想学普通话', '要教邻居的孩子', '想当老师']],
      ['“我”最后是怎么回答的？', '“Wǒ” zuìhòu shì zěnme huídá de?', 'Cuối cùng “tôi” đáp lại thế nào?', 4, ['用方言说想她', '用普通话说谢谢', '什么也没说']]
    ]
  }
]

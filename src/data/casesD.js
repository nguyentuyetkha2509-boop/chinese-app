// Cong ty va mat ma. Luat soan ghi o dau cases.js.
// Moi vu co mot cau do chu Han that: so dong am, chiet tu, chu dong am trong hop dong, tho giau dau cau,
// ngay am lich, cau do chu. Nam chu tren the ghep thanh 人在草木间, la cau do cua chu 茶 o vu cuoi.
// Dau vet cua 墨先生: mui tra tren the; 杨阿姨 (khan do) xuat hien rai rac tu vu dau.
export const CASES_D = [
  {
    key: 'office-lovecode', level: 'HSK4', emoji: '💻', room: 'classroom',
    title: ['会议室的新密码', 'Huìyìshì de xīn mìmǎ', 'Mật mã mới của phòng họp'],
    intro: [
      ['这里是安心房产公司，虎总急坏了。', 'Zhèlǐ shì Ānxīn Fángchǎn Gōngsī, Hǔ zǒng jíhuài le.', 'Đây là công ty bất động sản An Tâm, Tổng giám đốc Hổ đang sốt ruột lắm.'],
      ['会议室的电脑打不开了，有人改了密码！', 'Huìyìshì de diànnǎo dǎ bu kāi le, yǒu rén gǎile mìmǎ!', 'Máy tính phòng họp không mở được, có người đã đổi mật mã!'],
      ['下午两点，这里有一个重要的会。', 'Xiàwǔ liǎng diǎn, zhèlǐ yǒu yí gè zhòngyào de huì.', 'Hai giờ chiều, ở đây có một cuộc họp quan trọng.'],
      ['新密码是什么？又是谁改的？', 'Xīn mìmǎ shì shénme? Yòu shì shéi gǎi de?', 'Mật mã mới là gì? Và ai đã đổi?']
    ],
    clues: [
      { key: 'hint', emoji: '🔐', name: ['密码提示', 'mìmǎ tíshì', 'gợi ý mật mã'], lines: [
        ['新密码一共有七个数字。', 'Xīn mìmǎ yígòng yǒu qī gè shùzì.', 'Mật mã mới có tất cả bảy chữ số.'],
        ['读起来像：“我爱你，一生一世。”', 'Dú qǐlái xiàng: “Wǒ ài nǐ, yìshēng yíshì.”', 'Đọc lên nghe như: “Anh yêu em, trọn đời trọn kiếp.”']
      ] },
      { key: 'flower', emoji: '💐', name: ['花店小票', 'huādiàn xiǎopiào', 'hóa đơn tiệm hoa'], lines: [
        ['玫瑰花，五百二十块，买花的人：小侯。', 'Méiguīhuā, wǔbǎi èrshí kuài, mǎi huā de rén: Xiǎo Hóu.', 'Hoa hồng, năm trăm hai mươi tệ, người mua: Tiểu Hầu.'],
        ['店员写：520，听起来像“我爱你”。', 'Diànyuán xiě: wǔ èr líng, tīng qǐlái xiàng “wǒ ài nǐ”.', 'Nhân viên ghi: 520, nghe giống “anh yêu em”.']
      ] },
      { key: 'computer', emoji: '💻', name: ['电脑记录', 'diànnǎo jìlù', 'nhật ký máy tính'], lines: [
        ['昨晚七点，有人改了密码。', 'Zuówǎn qī diǎn, yǒu rén gǎile mìmǎ.', 'Bảy giờ tối qua, có người đổi mật mã.'],
        ['还放进去一个视频，叫《我们的十年》。', 'Hái fàng jìnqù yí gè shìpín, jiào “Wǒmen de shí nián”.', 'Còn chép vào một video tên là “Mười năm của chúng ta”.']
      ] },
      { key: 'door', emoji: '🚪', name: ['大门记录', 'dàmén jìlù', 'sổ ra vào cổng'], lines: [
        ['小路和戴红围巾的杨阿姨，昨晚六点一起走了。', 'Xiǎo Lù hé dài hóng wéijīn de Yáng āyí, zuówǎn liù diǎn yìqǐ zǒu le.', 'Tiểu Lộ và cô Dương quàng khăn đỏ cùng ra về lúc sáu giờ tối qua.'],
        ['小侯七点二十分才离开公司。', 'Xiǎo Hóu qī diǎn èrshí fēn cái líkāi gōngsī.', 'Tiểu Hầu bảy giờ hai mươi mới rời công ty.']
      ] },
      { key: 'ring', emoji: '💍', name: ['小盒子', 'xiǎo hézi', 'chiếc hộp nhỏ'], lines: [
        ['盒子里有一个漂亮的戒指。', 'Hézi li yǒu yí gè piàoliang de jièzhi.', 'Trong hộp có một chiếc nhẫn rất đẹp.'],
        ['盒子上写着：1314，就是“一生一世”。', 'Hézi shang xiězhe: yī sān yī sì, jiùshì “yìshēng yíshì”.', 'Trên hộp viết: 1314, tức là “trọn đời trọn kiếp”.']
      ] }
    ],
    suspects: [
      { key: 'turtle', emoji: '🐢', name: ['龟大爷', 'Guī dàye', 'Bác Rùa, bảo vệ'], says: [
        ['所有房间的钥匙都在我这儿。', 'Suǒyǒu fángjiān de yàoshi dōu zài wǒ zhèr.', 'Chìa khóa mọi phòng đều ở chỗ bác.'],
        ['我走得慢，昨晚七点才走到二楼。', 'Wǒ zǒu de màn, zuówǎn qī diǎn cái zǒudào èr lóu.', 'Bác đi chậm, bảy giờ tối qua mới lên đến tầng hai.'],
        ['电脑？我连怎么开机都不知道！', 'Diànnǎo? Wǒ lián zěnme kāijī dōu bù zhīdào!', 'Máy tính à? Đến bật máy thế nào bác còn chẳng biết!']
      ] },
      { key: 'monkey', emoji: '🐵', name: ['小侯', 'Xiǎo Hóu', 'Tiểu Hầu'], says: [
        ['下午两点的会，对我特别重要。', 'Xiàwǔ liǎng diǎn de huì, duì wǒ tèbié zhòngyào.', 'Cuộc họp hai giờ chiều đặc biệt quan trọng với tôi.'],
        ['昨晚六点，我就下班回家了。', 'Zuówǎn liù diǎn, wǒ jiù xiàbān huí jiā le.', 'Sáu giờ tối qua tôi đã tan làm về nhà rồi.'],
        ['花？我最近没买过花。', 'Huā? Wǒ zuìjìn méi mǎiguo huā.', 'Hoa à? Dạo này tôi có mua hoa đâu.']
      ] },
      { key: 'deer', emoji: '🦌', name: ['小路', 'Xiǎo Lù', 'Tiểu Lộ'], says: [
        ['电脑的旧密码是我想出来的。', 'Diànnǎo de jiù mìmǎ shì wǒ xiǎng chūlái de.', 'Mật mã cũ của máy là do tôi nghĩ ra.'],
        ['昨晚七点，我正在饭馆吃面条。', 'Zuówǎn qī diǎn, wǒ zhèngzài fànguǎn chī miàntiáo.', 'Bảy giờ tối qua tôi đang ăn mì ở quán.'],
        ['我和小侯认识十年了，他今天怪怪的。', 'Wǒ hé Xiǎo Hóu rènshi shí nián le, tā jīntiān guàiguài de.', 'Tôi và Tiểu Hầu quen nhau mười năm rồi, hôm nay anh ấy cứ lạ lạ.']
      ] }
    ],
    lies: [
      { suspect: 'monkey', say: 1, clues: ['door'], reply: ['嘘！小声点儿，别让小路听见！', 'Xū! Xiǎo shēng diǎnr, bié ràng Xiǎo Lù tīngjiàn!', 'Suỵt! Nói nhỏ thôi, đừng để Tiểu Lộ nghe thấy!'] },
      { suspect: 'monkey', say: 2, clues: ['flower'], reply: ['好吧，花是我买的，现在藏在桌子下面。', 'Hǎo ba, huā shì wǒ mǎi de, xiànzài cáng zài zhuōzi xiàmiàn.', 'Thôi được, hoa là tôi mua, giờ đang giấu dưới gầm bàn.'] }
    ],
    solve: [
      { q: ['新密码是什么？', 'Xīn mìmǎ shì shénme?', 'Mật mã mới là gì?'], clue: 'hint', options: [['5201314', 'wǔ èr líng yī sān yī sì', 'năm hai không, một ba một bốn'], ['1314520', 'yī sān yī sì wǔ èr líng', 'một ba một bốn, năm hai không'], ['5201010', 'wǔ èr líng yī líng yī líng', 'năm hai không, một không một không']] },
      { q: ['密码是谁改的？', 'Mìmǎ shì shéi gǎi de?', 'Ai đã đổi mật mã?'], clue: 'door', options: [['小侯', 'Xiǎo Hóu', 'Tiểu Hầu'], ['小路', 'Xiǎo Lù', 'Tiểu Lộ'], ['龟大爷', 'Guī dàye', 'Bác Rùa']] },
      { q: ['他为什么这样做？', 'Tā wèishénme zhèyàng zuò?', 'Vì sao anh ấy làm vậy?'], clue: 'ring', options: [['怕别人先看到求婚视频', 'pà biéren xiān kàndào qiúhūn shìpín', 'sợ người khác xem trước video cầu hôn'], ['不想参加下午的会', 'bù xiǎng cānjiā xiàwǔ de huì', 'không muốn dự cuộc họp buổi chiều'], ['想让虎总生气', 'xiǎng ràng Hǔ zǒng shēngqì', 'muốn làm Tổng giám đốc Hổ tức giận']] }
    ],
    truth: [
      ['520是“我爱你”，1314是“一生一世”。', 'Wǔ èr líng shì “wǒ ài nǐ”, yī sān yī sì shì “yìshēng yíshì”.', '520 là “anh yêu em”, 1314 là “trọn đời trọn kiếp”.'],
      ['原来两点的会，是小侯为小路准备的求婚！', 'Yuánlái liǎng diǎn de huì, shì Xiǎo Hóu wèi Xiǎo Lù zhǔnbèi de qiúhūn!', 'Hóa ra cuộc họp hai giờ là màn cầu hôn Tiểu Hầu chuẩn bị cho Tiểu Lộ!'],
      ['小路哭着说“我愿意”，虎总哭得比她还厉害。', 'Xiǎo Lù kūzhe shuō “wǒ yuànyì”, Hǔ zǒng kū de bǐ tā hái lìhai.', 'Tiểu Lộ vừa khóc vừa nói “em đồng ý”, Tổng giám đốc Hổ còn khóc to hơn cô ấy.'],
      ['电脑下面有一张卡片，签名是“墨先生”，还有茶的香味。', 'Diànnǎo xiàmiàn yǒu yì zhāng kǎpiàn, qiānmíng shì “Mò xiānsheng”, hái yǒu chá de xiāngwèi.', 'Dưới máy tính có một tấm thẻ ký tên “Mặc tiên sinh”, còn thoảng mùi trà.']
    ],
    card: '人'
  },
  {
    key: 'office-surname', level: 'HSK4', emoji: '💰', room: 'garden',
    title: ['多出来的五千块', 'Duō chūlái de wǔqiān kuài', 'Năm nghìn tệ dư ra'],
    intro: [
      ['同事小娥要做手术，大家都在为她捐钱。', 'Tóngshì Xiǎo É yào zuò shǒushù, dàjiā dōu zài wèi tā juān qián.', 'Đồng nghiệp Tiểu Nga sắp phẫu thuật, mọi người đang quyên tiền giúp cô.'],
      ['今天早上，捐款箱里突然多了五千块！', 'Jīntiān zǎoshang, juānkuǎnxiāng li tūrán duōle wǔqiān kuài!', 'Sáng nay, trong thùng quyên góp bỗng dư ra năm nghìn tệ!'],
      ['这次没有小偷，只有一个不想出名的好人。', 'Zhè cì méiyǒu xiǎotōu, zhǐyǒu yí gè bù xiǎng chūmíng de hǎorén.', 'Lần này không có trộm, chỉ có một người tốt không muốn ai biết tên.'],
      ['虎总想说声谢谢，可是应该谢谁呢？', 'Hǔ zǒng xiǎng shuō shēng xièxie, kěshì yīnggāi xiè shéi ne?', 'Tổng giám đốc Hổ muốn nói lời cảm ơn, nhưng nên cảm ơn ai đây?']
    ],
    clues: [
      { key: 'riddle', emoji: '✉️', name: ['奇怪的签名', 'qíguài de qiānmíng', 'chữ ký kỳ lạ'], lines: [
        ['我的姓：十八子。三个字，变成一个字。', 'Wǒ de xìng: shí bā zǐ. Sān gè zì, biànchéng yí gè zì.', 'Họ của tôi: “thập bát tử”. Ba chữ ghép lại thành một chữ.'],
        ['我的名：左边是太阳，右边是月亮。', 'Wǒ de míng: zuǒbian shì tàiyáng, yòubian shì yuèliang.', 'Tên của tôi: bên trái là mặt trời, bên phải là mặt trăng.']
      ] },
      { key: 'box', emoji: '📦', name: ['捐款箱', 'juānkuǎnxiāng', 'thùng quyên góp'], lines: [
        ['昨晚六点：两千块。', 'Zuówǎn liù diǎn: liǎngqiān kuài.', 'Sáu giờ tối qua: hai nghìn tệ.'],
        ['今天早上八点：七千块。', 'Jīntiān zǎoshang bā diǎn: qīqiān kuài.', 'Tám giờ sáng nay: bảy nghìn tệ.']
      ] },
      { key: 'ad', emoji: '🛵', name: ['二手网站', 'èrshǒu wǎngzhàn', 'trang bán đồ cũ'], lines: [
        ['旧摩托车，五千块，昨天已经卖出去了。', 'Jiù mótuōchē, wǔqiān kuài, zuótiān yǐjīng mài chūqù le.', 'Xe máy cũ, năm nghìn tệ, hôm qua đã bán xong.'],
        ['卖车人的电话，最后四个数字是6688。', 'Mài chē rén de diànhuà, zuìhòu sì gè shùzì shì liù liù bā bā.', 'Điện thoại người bán, bốn số cuối là 6688.']
      ] },
      { key: 'phones', emoji: '📞', name: ['同事电话表', 'tóngshì diànhuàbiǎo', 'bảng số điện thoại đồng nghiệp'], lines: [
        ['李明：最后四个数字是6688。', 'Lǐ Míng: zuìhòu sì gè shùzì shì liù liù bā bā.', 'Lý Minh: bốn số cuối là 6688.'],
        ['李林：6868。季明：8866。', 'Lǐ Lín: liù bā liù bā. Jì Míng: bā bā liù liù.', 'Lý Lâm: 6868. Quý Minh: 8866.']
      ] },
      { key: 'news', emoji: '📰', name: ['公司旧新闻', 'gōngsī jiù xīnwén', 'bản tin cũ của công ty'], lines: [
        ['五年前，李明的女儿做手术，家里钱不够。', 'Wǔ nián qián, Lǐ Míng de nǚ’ér zuò shǒushù, jiā li qián bú gòu.', 'Năm năm trước, con gái Lý Minh phẫu thuật, nhà không đủ tiền.'],
        ['同事们一起帮他付了医药费。', 'Tóngshìmen yìqǐ bāng tā fùle yīyàofèi.', 'Đồng nghiệp đã cùng nhau trả viện phí giúp anh.']
      ] }
    ],
    suspects: [
      { key: 'squirrel', emoji: '🐿️', name: ['李林', 'Lǐ Lín', 'Lý Lâm'], says: [
        ['我也姓李，可是我的名字里有两棵树。', 'Wǒ yě xìng Lǐ, kěshì wǒ de míngzi li yǒu liǎng kē shù.', 'Mình cũng họ Lý, nhưng tên mình có hai cái cây.'],
        ['昨天公司给了我五千块奖金。', 'Zuótiān gōngsī gěile wǒ wǔqiān kuài jiǎngjīn.', 'Hôm qua công ty thưởng cho mình năm nghìn tệ.'],
        ['钱已经花完了，我全买了坚果。', 'Qián yǐjīng huāwán le, wǒ quán mǎile jiānguǒ.', 'Tiền tiêu hết rồi, mình mua hạt sạch luôn.']
      ] },
      { key: 'rooster', emoji: '🐔', name: ['季明', 'Jì Míng', 'Quý Minh'], says: [
        ['我姓季，不姓李！大家老是看错。', 'Wǒ xìng Jì, bú xìng Lǐ! Dàjiā lǎoshi kàncuò.', 'Tôi họ Quý, không phải họ Lý! Mọi người cứ nhìn nhầm hoài.'],
        ['“季”的上面，比“李”多一笔。', '“Jì” de shàngmiàn, bǐ “Lǐ” duō yì bǐ.', 'Phần trên của chữ “Quý” nhiều hơn chữ “Lý” một nét.'],
        ['昨天中午，我也捐了两百块。', 'Zuótiān zhōngwǔ, wǒ yě juānle liǎngbǎi kuài.', 'Trưa hôm qua tôi cũng góp hai trăm tệ.']
      ] },
      { key: 'pig', emoji: '🐷', name: ['李明', 'Lǐ Míng', 'Lý Minh'], says: [
        ['我的摩托车还在家里，我没卖。', 'Wǒ de mótuōchē hái zài jiā li, wǒ méi mài.', 'Xe máy của tôi vẫn ở nhà, tôi có bán đâu.'],
        ['我觉得，帮助别人不用留下名字。', 'Wǒ juéde, bāngzhù biéren bú yòng liúxià míngzi.', 'Tôi nghĩ giúp người khác thì không cần để lại tên.'],
        ['同事们从来没帮我付过钱。', 'Tóngshìmen cónglái méi bāng wǒ fùguo qián.', 'Đồng nghiệp chưa từng trả tiền giúp tôi lần nào.']
      ] }
    ],
    lies: [
      { suspect: 'pig', say: 0, clues: ['ad', 'phones'], reply: ['车旧了，走路上班对身体好嘛！', 'Chē jiù le, zǒulù shàngbān duì shēntǐ hǎo ma!', 'Xe cũ rồi, đi bộ đi làm tốt cho sức khỏe mà!'] },
      { suspect: 'pig', say: 2, clues: ['news'], reply: ['那件事，我一天也没忘过。', 'Nà jiàn shì, wǒ yì tiān yě méi wàngguo.', 'Chuyện đó, tôi chưa quên một ngày nào.'] }
    ],
    solve: [
      { q: ['“十八子”是哪个字？', '“Shí bā zǐ” shì nǎge zì?', '“Thập bát tử” là chữ nào?'], clue: 'riddle', options: [['李', 'Lǐ', 'Lý'], ['季', 'Jì', 'Quý'], ['孙', 'Sūn', 'Tôn']] },
      { q: ['五千块是谁放的？', 'Wǔqiān kuài shì shéi fàng de?', 'Ai đã bỏ năm nghìn tệ vào?'], clue: 'riddle', options: [['李明', 'Lǐ Míng', 'Lý Minh'], ['李林', 'Lǐ Lín', 'Lý Lâm'], ['季明', 'Jì Míng', 'Quý Minh']] },
      { q: ['他为什么要这样做？', 'Tā wèishénme yào zhèyàng zuò?', 'Vì sao anh ấy làm vậy?'], clue: 'news', options: [['以前大家也帮过他', 'yǐqián dàjiā yě bāngguo tā', 'trước đây mọi người cũng từng giúp anh'], ['想得到更多的奖金', 'xiǎng dédào gèng duō de jiǎngjīn', 'muốn được thưởng nhiều hơn'], ['放错了箱子', 'fàngcuòle xiāngzi', 'bỏ nhầm thùng']] }
    ],
    truth: [
      ['“十”和“八”合成“木”，下面加“子”，就是“李”。', '“Shí” hé “bā” héchéng “mù”, xiàmiàn jiā “zǐ”, jiùshì “Lǐ”.', '“Thập” và “bát” ghép thành “mộc”, thêm “tử” ở dưới, chính là chữ “Lý”.'],
      ['日和月在一起是“明”。那个好人就是李明！', 'Rì hé yuè zài yìqǐ shì “míng”. Nàge hǎorén jiùshì Lǐ Míng!', 'Nhật và nguyệt đứng cạnh nhau là “minh”. Người tốt ấy chính là Lý Minh!'],
      ['小娥的手术很成功，李明每天走路来上班，还瘦了。', 'Xiǎo É de shǒushù hěn chénggōng, Lǐ Míng měi tiān zǒulù lái shàngbān, hái shòu le.', 'Ca mổ của Tiểu Nga thành công, Lý Minh ngày nào cũng đi bộ đi làm, còn gầy đi nữa.'],
      ['箱子下面，又有一张墨先生的卡片，也有茶香。', 'Xiāngzi xiàmiàn, yòu yǒu yì zhāng Mò xiānsheng de kǎpiàn, yě yǒu cháxiāng.', 'Dưới đáy thùng lại có một tấm thẻ của Mặc tiên sinh, cũng thơm mùi trà.']
    ],
    card: '在'
  },
  {
    key: 'office-deposit', level: 'HSK5', emoji: '📑', room: 'newhome',
    title: ['一个字，五万块', 'Yí gè zì, wǔwàn kuài', 'Một chữ, năm vạn tệ'],
    intro: [
      ['熊太太看中了一套房子，先付了五万块。', 'Xióng tàitai kànzhòngle yí tào fángzi, xiān fùle wǔwàn kuài.', 'Bà Gấu ưng một căn nhà, trả trước năm vạn tệ.'],
      ['后来银行不给她贷款，她只好不买了。', 'Hòulái yínháng bù gěi tā dàikuǎn, tā zhǐhǎo bù mǎi le.', 'Sau đó ngân hàng không cho bà vay, bà đành thôi không mua.'],
      ['可是公司说：按照合同，钱不能退！', 'Kěshì gōngsī shuō: ànzhào hétong, qián bù néng tuì!', 'Nhưng công ty nói: theo hợp đồng, tiền không được hoàn lại!'],
      ['熊太太说，合同被人改过。真的吗？', 'Xióng tàitai shuō, hétong bèi rén gǎiguo. Zhēn de ma?', 'Bà Gấu nói hợp đồng đã bị người ta sửa. Có thật không?']
    ],
    clues: [
      { key: 'buyercopy', emoji: '📄', name: ['熊太太的合同', 'Xióng tàitai de hétong', 'hợp đồng bà Gấu giữ'], lines: [
        ['“客人先付订金五万元。”', '“Kèren xiān fù dìngjīn wǔwàn yuán.”', '“Khách trả trước ‘đính kim’ năm vạn tệ.” (订金)'],
        ['两边都签了名，日期是三月一号。', 'Liǎng biān dōu qiānle míng, rìqī shì sān yuè yī hào.', 'Hai bên đều đã ký, ngày mùng một tháng ba.']
      ] },
      { key: 'firmcopy', emoji: '📁', name: ['公司的合同', 'gōngsī de hétong', 'hợp đồng công ty giữ'], lines: [
        ['“客人先付定金五万元。”', '“Kèren xiān fù dìngjīn wǔwàn yuán.”', '“Khách trả trước ‘định kim’ năm vạn tệ.” (定金)'],
        ['第一页是旧的，第二页的纸却很新。', 'Dì yī yè shì jiù de, dì èr yè de zhǐ què hěn xīn.', 'Trang một đã cũ, giấy trang hai lại rất mới.']
      ] },
      { key: 'law', emoji: '📘', name: ['法律小词典', 'fǎlǜ xiǎo cídiǎn', 'từ điển pháp luật nhỏ'], lines: [
        ['订金：只是先付的钱，一般可以退。', 'Dìngjīn: zhǐshì xiān fù de qián, yìbān kěyǐ tuì.', '“Đính kim” (订金): chỉ là tiền trả trước, thường được hoàn lại.'],
        ['定金：买的人自己不买了，就不能退。', 'Dìngjīn: mǎi de rén zìjǐ bù mǎi le, jiù bù néng tuì.', '“Định kim” (定金): tiền cọc, bên mua tự ý không mua thì không được hoàn.']
      ] },
      { key: 'printer', emoji: '🖨️', name: ['打印记录', 'dǎyìn jìlù', 'nhật ký máy in'], lines: [
        ['三月八号晚上九点，重新打印合同第二页。', 'Sān yuè bā hào wǎnshang jiǔ diǎn, chóngxīn dǎyìn hétong dì èr yè.', 'Chín giờ tối mùng tám tháng ba, in lại trang hai của hợp đồng.'],
        ['打印的人：郎经理。', 'Dǎyìn de rén: Láng jīnglǐ.', 'Người in: quản lý Lang.']
      ] },
      { key: 'ranking', emoji: '🏅', name: ['销售比赛通知', 'xiāoshòu bǐsài tōngzhī', 'thông báo thi đua bán hàng'], lines: [
        ['第一名可以带全家去海边旅行。', 'Dì yī míng kěyǐ dài quán jiā qù hǎibiān lǚxíng.', 'Người đứng đầu được đưa cả nhà đi du lịch biển.'],
        ['现在郎经理第一。退一笔钱，就变成第二。', 'Xiànzài Láng jīnglǐ dì yī. Tuì yì bǐ qián, jiù biànchéng dì èr.', 'Hiện quản lý Lang đứng nhất. Hoàn một khoản tiền là xuống thứ hai.']
      ] }
    ],
    suspects: [
      { key: 'wolf', emoji: '🐺', name: ['郎经理', 'Láng jīnglǐ', 'Quản lý Lang'], says: [
        ['合同签完以后，一个字也没改过。', 'Hétong qiānwán yǐhòu, yí gè zì yě méi gǎiguo.', 'Ký hợp đồng xong, một chữ cũng chưa từng sửa.'],
        ['我答应过孩子，今年一定带他们去看海。', 'Wǒ dāyingguo háizi, jīnnián yídìng dài tāmen qù kàn hǎi.', 'Tôi đã hứa với các con, năm nay nhất định đưa chúng đi ngắm biển.'],
        ['三月八号晚上，我八点就下班了。', 'Sān yuè bā hào wǎnshang, wǒ bā diǎn jiù xiàbān le.', 'Tối mùng tám tháng ba, tám giờ tôi đã tan làm rồi.']
      ] },
      { key: 'mouse', emoji: '🐭', name: ['小舒', 'Xiǎo Shū', 'Tiểu Thư, nhân viên in ấn'], says: [
        ['公司的打印机平时由我管。', 'Gōngsī de dǎyìnjī píngshí yóu wǒ guǎn.', 'Máy in của công ty bình thường do mình quản lý.'],
        ['“定”和“订”听起来一样，我常常写错。', '“Dìng” hé “dìng” tīng qǐlái yíyàng, wǒ chángcháng xiěcuò.', '“定” và “订” nghe giống hệt nhau, mình hay viết nhầm lắm.'],
        ['三月八号我请了假，在家里睡觉。', 'Sān yuè bā hào wǒ qǐngle jià, zài jiā li shuìjiào.', 'Mùng tám tháng ba mình xin nghỉ, ở nhà ngủ.']
      ] },
      { key: 'bear', emoji: '🐻', name: ['熊太太', 'Xióng tàitai', 'Bà Gấu, khách mua'], says: [
        ['签名以前，我把每个字都看了两遍。', 'Qiānmíng yǐqián, wǒ bǎ měi gè zì dōu kànle liǎng biàn.', 'Trước khi ký, tôi đọc kỹ từng chữ hai lần.'],
        ['我很喜欢那套房子，厨房里放得下十罐蜂蜜！', 'Wǒ hěn xǐhuan nà tào fángzi, chúfáng li fàng de xià shí guàn fēngmì!', 'Tôi thích căn nhà đó lắm, bếp để vừa mười hũ mật ong!'],
        ['我那份合同，一直锁在家里的柜子里。', 'Wǒ nà fèn hétong, yìzhí suǒ zài jiā li de guìzi li.', 'Bản hợp đồng của tôi vẫn khóa trong tủ ở nhà.']
      ] }
    ],
    lies: [
      { suspect: 'wolf', say: 0, clues: ['firmcopy', 'buyercopy', 'printer'], reply: ['才一个字……你的眼睛也太厉害了吧！', 'Cái yí gè zì… nǐ de yǎnjing yě tài lìhai le ba!', 'Có mỗi một chữ… mắt cậu tinh quá đấy!'] },
      { suspect: 'wolf', say: 2, clues: ['printer'], reply: ['我忘了，打印机也会记日记……', 'Wǒ wàng le, dǎyìnjī yě huì jì rìjì…', 'Tôi quên mất, máy in cũng biết viết nhật ký…'] }
    ],
    solve: [
      { q: ['改一个字，有什么用？', 'Gǎi yí gè zì, yǒu shénme yòng?', 'Sửa một chữ thì được gì?'], clue: 'law', options: [['“订金”能退，“定金”就不能退了', '“dìngjīn” néng tuì, “dìngjīn” jiù bù néng tuì le', '“订金” hoàn được, thành “定金” thì không hoàn nữa'], ['“定金”比“订金”更便宜', '“dìngjīn” bǐ “dìngjīn” gèng piányi', '“定金” rẻ hơn “订金”'], ['意思一样，只是更好看', 'yìsi yíyàng, zhǐshì gèng hǎokàn', 'nghĩa như nhau, chỉ là đẹp hơn']] },
      { q: ['合同是谁改的？', 'Hétong shì shéi gǎi de?', 'Ai đã sửa hợp đồng?'], clue: 'printer', options: [['郎经理', 'Láng jīnglǐ', 'Quản lý Lang'], ['小舒', 'Xiǎo Shū', 'Tiểu Thư'], ['熊太太', 'Xióng tàitai', 'Bà Gấu']] },
      { q: ['他为什么要改？', 'Tā wèishénme yào gǎi?', 'Vì sao anh ta sửa?'], clue: 'ranking', options: [['想保住第一名，带孩子去海边', 'xiǎng bǎozhù dì yī míng, dài háizi qù hǎibiān', 'muốn giữ hạng nhất để đưa con đi biển'], ['想自己住那套房子', 'xiǎng zìjǐ zhù nà tào fángzi', 'muốn tự mình ở căn nhà đó'], ['想帮小舒改错字', 'xiǎng bāng Xiǎo Shū gǎi cuòzì', 'muốn sửa chữ sai giúp Tiểu Thư']] }
    ],
    truth: [
      ['“订”和“定”只差几笔，意思却差了五万块。', '“Dìng” hé “dìng” zhǐ chà jǐ bǐ, yìsi què chàle wǔwàn kuài.', '“订” và “定” chỉ khác vài nét mà nghĩa chênh nhau năm vạn tệ.'],
      ['郎经理向熊太太道歉，公司把钱全部退给了她。', 'Láng jīnglǐ xiàng Xióng tàitai dàoqiàn, gōngsī bǎ qián quánbù tuì gěile tā.', 'Quản lý Lang xin lỗi bà Gấu, công ty trả lại bà toàn bộ số tiền.'],
      ['周末，他带孩子坐公交车去了海边，一样开心。', 'Zhōumò, tā dài háizi zuò gōngjiāochē qùle hǎibiān, yíyàng kāixīn.', 'Cuối tuần, anh đưa các con đi xe buýt ra biển, vẫn vui như thường.'],
      ['合同里夹着墨先生的卡片，还有一片茶叶。', 'Hétong li jiāzhe Mò xiānsheng de kǎpiàn, hái yǒu yí piàn cháyè.', 'Kẹp trong hợp đồng là tấm thẻ của Mặc tiên sinh, cùng một lá trà.']
    ],
    card: '草'
  },
  {
    key: 'office-poem', level: 'HSK5', emoji: '🐠', room: 'study',
    title: ['会说话的诗', 'Huì shuōhuà de shī', 'Bài thơ biết nói'],
    intro: [
      ['今天下午，虎总要签一份很大的合同。', 'Jīntiān xiàwǔ, Hǔ zǒng yào qiān yí fèn hěn dà de hétong.', 'Chiều nay, Tổng giám đốc Hổ sắp ký một hợp đồng rất lớn.'],
      ['可是公司的公章不见了！', 'Kěshì gōngsī de gōngzhāng bú jiàn le!', 'Nhưng con dấu của công ty biến mất rồi!'],
      ['公章就是公司的印，没有印，合同签不了。', 'Gōngzhāng jiùshì gōngsī de yìn, méiyǒu yìn, hétong qiān bu liǎo.', 'Con dấu là “ấn” của công ty, không có ấn thì không ký được hợp đồng.'],
      ['柜子里只留下了一首奇怪的诗。', 'Guìzi li zhǐ liúxiàle yì shǒu qíguài de shī.', 'Trong tủ chỉ còn lại một bài thơ kỳ lạ.']
    ],
    clues: [
      { key: 'poem', emoji: '📜', name: ['一首诗', 'yì shǒu shī', 'một bài thơ'], lines: [
        ['印象最深是春天，在此工作已十年。', 'Yìnxiàng zuì shēn shì chūntiān, zài cǐ gōngzuò yǐ shí nián.', 'Ấn tượng sâu nhất là mùa xuân, làm việc ở đây đã mười năm.'],
        ['鱼儿游过水草间，缸中明月照人圆。', 'Yú’ér yóuguò shuǐcǎo jiān, gāng zhōng míngyuè zhào rén yuán.', 'Cá bơi giữa đám rong xanh, trăng sáng trong chum soi người đoàn viên.']
      ] },
      { key: 'book', emoji: '📗', name: ['一本旧书', 'yì běn jiù shū', 'một cuốn sách cũ'], lines: [
        ['藏头诗：把每一句的第一个字连起来读。', 'Cángtóushī: bǎ měi yí jù de dì yī gè zì lián qǐlái dú.', 'Thơ giấu đầu câu: nối chữ đầu của từng câu lại mà đọc.'],
        ['借书的人：牛会计。', 'Jiè shū de rén: Niú kuàijì.', 'Người mượn sách: kế toán Ngưu.']
      ] },
      { key: 'staff', emoji: '📋', name: ['员工表', 'yuángōngbiǎo', 'danh sách nhân viên'], lines: [
        ['牛会计来公司十年了，马秘书两年。', 'Niú kuàijì lái gōngsī shí nián le, Mǎ mìshū liǎng nián.', 'Kế toán Ngưu vào công ty đã mười năm, thư ký Mã hai năm.'],
        ['苗小姐是新人，才来三个月。', 'Miáo xiǎojiě shì xīnrén, cái lái sān gè yuè.', 'Cô Miêu là người mới, mới vào ba tháng.']
      ] },
      { key: 'sleeve', emoji: '🧤', name: ['湿的袖套', 'shī de xiùtào', 'đôi ống tay áo ướt'], lines: [
        ['袖套上写着“牛”，今天早上还在滴水。', 'Xiùtào shang xiězhe “Niú”, jīntiān zǎoshang hái zài dī shuǐ.', 'Ống tay áo viết chữ “Ngưu”, sáng nay vẫn còn nhỏ nước.'],
        ['上面有一小片从鱼缸里带出来的水草。', 'Shàngmiàn yǒu yì xiǎo piàn cóng yúgāng li dài chūlái de shuǐcǎo.', 'Trên đó dính một mẩu rong từ bể cá.']
      ] },
      { key: 'partner', emoji: '🍜', name: ['对方公司的资料', 'duìfāng gōngsī de zīliào', 'hồ sơ công ty đối tác'], lines: [
        ['这家公司上个月才成立，电话没有人接。', 'Zhè jiā gōngsī shàng gè yuè cái chénglì, diànhuà méiyǒu rén jiē.', 'Công ty này tháng trước mới thành lập, điện thoại không ai nghe.'],
        ['地址上没有办公室，只有一家面馆。', 'Dìzhǐ shang méiyǒu bàngōngshì, zhǐyǒu yì jiā miànguǎn.', 'Ở địa chỉ ấy không có văn phòng, chỉ có một quán mì.']
      ] }
    ],
    suspects: [
      { key: 'cat', emoji: '🐱', name: ['苗小姐', 'Miáo xiǎojiě', 'Cô Miêu, thiết kế'], says: [
        ['我每天都去看鱼，但是一条也没吃过！', 'Wǒ měi tiān dōu qù kàn yú, dànshì yì tiáo yě méi chīguo!', 'Ngày nào tôi cũng ra ngắm cá, nhưng chưa ăn con nào đâu!'],
        ['鱼缸里的水草，昨天是我换的。', 'Yúgāng li de shuǐcǎo, zuótiān shì wǒ huàn de.', 'Rong trong bể cá là tôi thay hôm qua.'],
        ['我刚来不久，还没见过公章呢。', 'Wǒ gāng lái bù jiǔ, hái méi jiànguo gōngzhāng ne.', 'Tôi mới vào chưa lâu, còn chưa thấy con dấu bao giờ.']
      ] },
      { key: 'ox', emoji: '🐮', name: ['牛会计', 'Niú kuàijì', 'Kế toán Ngưu'], says: [
        ['我早就劝过虎总，这份合同别急着签。', 'Wǒ zǎo jiù quànguo Hǔ zǒng, zhè fèn hétong bié jízhe qiān.', 'Tôi đã khuyên Tổng giám đốc Hổ từ sớm, hợp đồng này đừng vội ký.'],
        ['我只会算钱，从来不看关于诗的书。', 'Wǒ zhǐ huì suàn qián, cónglái bú kàn guānyú shī de shū.', 'Tôi chỉ biết tính tiền, chẳng bao giờ xem sách về thơ.'],
        ['今天我没碰过鱼缸里的水。', 'Jīntiān wǒ méi pèngguo yúgāng li de shuǐ.', 'Hôm nay tôi chưa chạm vào nước trong bể cá.']
      ] },
      { key: 'horse', emoji: '🐴', name: ['马秘书', 'Mǎ mìshū', 'Thư ký Mã'], says: [
        ['公章平时放在我的柜子里。', 'Gōngzhāng píngshí fàng zài wǒ de guìzi li.', 'Con dấu bình thường để trong tủ của tôi.'],
        ['昨晚我跑得太快，忘了锁柜子。', 'Zuówǎn wǒ pǎo de tài kuài, wàngle suǒ guìzi.', 'Tối qua tôi chạy về nhanh quá, quên khóa tủ.'],
        ['虎总正在生气，我不敢进他的办公室。', 'Hǔ zǒng zhèngzài shēngqì, wǒ bù gǎn jìn tā de bàngōngshì.', 'Tổng giám đốc Hổ đang giận, tôi không dám vào phòng ông ấy.']
      ] }
    ],
    lies: [
      { suspect: 'ox', say: 1, clues: ['book'], reply: ['这……写诗跟算钱一样，字数不能错。', 'Zhè… xiě shī gēn suàn qián yíyàng, zìshù bù néng cuò.', 'Ờ… làm thơ cũng như tính tiền, số chữ không được sai.'] },
      { suspect: 'ox', say: 2, clues: ['sleeve'], reply: ['哎，袖套忘了收起来！', 'Āi, xiùtào wàngle shōu qǐlái!', 'Ôi, quên cất đôi ống tay áo rồi!'] }
    ],
    solve: [
      { q: ['诗里藏着哪句话？', 'Shī li cángzhe nǎ jù huà?', 'Bài thơ giấu câu gì?'], clue: 'book', options: [['印在鱼缸', 'yìn zài yúgāng', 'ấn ở trong bể cá'], ['春天花开', 'chūntiān huā kāi', 'mùa xuân hoa nở'], ['十年不见', 'shí nián bú jiàn', 'mười năm không gặp']] },
      { q: ['诗是谁写的？', 'Shī shì shéi xiě de?', 'Ai viết bài thơ?'], clue: 'staff', options: [['牛会计', 'Niú kuàijì', 'Kế toán Ngưu'], ['马秘书', 'Mǎ mìshū', 'Thư ký Mã'], ['苗小姐', 'Miáo xiǎojiě', 'Cô Miêu']] },
      { q: ['他为什么要藏公章？', 'Tā wèishénme yào cáng gōngzhāng?', 'Vì sao ông ấy giấu con dấu?'], clue: 'partner', options: [['对方是假公司，他不想让虎总被骗', 'duìfāng shì jiǎ gōngsī, tā bù xiǎng ràng Hǔ zǒng bèi piàn', 'đối tác là công ty ma, ông không muốn sếp Hổ bị lừa'], ['他想自己开一家面馆', 'tā xiǎng zìjǐ kāi yì jiā miànguǎn', 'ông muốn tự mở một quán mì'], ['他想让马秘书丢工作', 'tā xiǎng ràng Mǎ mìshū diū gōngzuò', 'ông muốn thư ký Mã mất việc']] }
    ],
    truth: [
      ['印、在、鱼、缸：公章就在鱼缸的石头下面！', 'Yìn, zài, yú, gāng: gōngzhāng jiù zài yúgāng de shítou xiàmiàn!', 'Ấn, tại, ngư, cang: con dấu nằm ngay dưới hòn đá trong bể cá!'],
      ['牛会计劝了三次，虎总都不听，他才想出这个办法。', 'Niú kuàijì quànle sān cì, Hǔ zǒng dōu bù tīng, tā cái xiǎngchū zhège bànfǎ.', 'Kế toán Ngưu khuyên ba lần, sếp Hổ đều không nghe, ông mới nghĩ ra cách này.'],
      ['虎总打电话一问，对方只会说：“要几碗面？”', 'Hǔ zǒng dǎ diànhuà yí wèn, duìfāng zhǐ huì shuō: “Yào jǐ wǎn miàn?”', 'Sếp Hổ gọi điện hỏi thử, đầu kia chỉ biết nói: “Lấy mấy bát mì?”'],
      ['戴红围巾的杨阿姨笑着送来热茶，茶盘下有一张卡片。', 'Dài hóng wéijīn de Yáng āyí xiàozhe sònglái rèchá, chápán xià yǒu yì zhāng kǎpiàn.', 'Cô Dương quàng khăn đỏ cười, mang trà nóng đến, dưới khay trà có một tấm thẻ.']
    ],
    card: '木'
  },
  {
    key: 'office-doublenine', level: 'HSK5', emoji: '🔑', room: 'shanghai',
    title: ['三十楼的灯光', 'Sānshí lóu de dēngguāng', 'Ánh đèn trên tầng ba mươi'],
    intro: [
      ['三十楼有一套样板房，还没有人住过。', 'Sānshí lóu yǒu yí tào yàngbǎnfáng, hái méiyǒu rén zhùguo.', 'Tầng ba mươi có một căn nhà mẫu, chưa ai từng ở.'],
      ['昨晚十点，里面的灯却亮了！', 'Zuówǎn shí diǎn, lǐmiàn de dēng què liàng le!', 'Mười giờ tối qua, đèn bên trong lại sáng!'],
      ['今天早上，钥匙不见了，窗户却擦得很干净。', 'Jīntiān zǎoshang, yàoshi bú jiàn le, chuānghu què cā de hěn gānjìng.', 'Sáng nay, chìa khóa biến mất, nhưng cửa sổ lại được lau rất sạch.'],
      ['门口还多了一双新拖鞋。这是什么小偷？', 'Ménkǒu hái duōle yì shuāng xīn tuōxié. Zhè shì shénme xiǎotōu?', 'Trước cửa còn có thêm một đôi dép mới. Trộm kiểu gì thế này?']
    ],
    clues: [
      { key: 'note', emoji: '🗒️', name: ['一张纸条', 'yì zhāng zhǐtiáo', 'một mẩu giấy'], lines: [
        ['两个“九”见面的那天，上午十点。', 'Liǎng gè “jiǔ” jiànmiàn de nà tiān, shàngwǔ shí diǎn.', 'Ngày hai số “chín” gặp nhau, mười giờ sáng.'],
        ['带他去最高的地方，先别告诉他。', 'Dài tā qù zuì gāo de dìfang, xiān bié gàosu tā.', 'Đưa ông ấy lên nơi cao nhất, khoan nói cho ông ấy biết.']
      ] },
      { key: 'calendar', emoji: '📅', name: ['日历', 'rìlì', 'tờ lịch'], lines: [
        ['昨天是农历九月初八。', 'Zuótiān shì nónglì jiǔyuè chūbā.', 'Hôm qua là mùng tám tháng chín âm lịch.'],
        ['初八的月亮，只能看到一半。', 'Chūbā de yuèliang, zhǐ néng kàndào yíbàn.', 'Trăng mùng tám chỉ nhìn thấy một nửa.']
      ] },
      { key: 'festival', emoji: '📙', name: ['节日小书', 'jiérì xiǎo shū', 'cuốn sách nhỏ về lễ tết'], lines: [
        ['重阳节的日期里，月和日都是“九”。', 'Chóngyángjié de rìqī li, yuè hé rì dōu shì “jiǔ”.', 'Trong ngày Tết Trùng Dương, cả tháng lẫn ngày đều là “chín”.'],
        ['这一天，人们常常陪老人去高的地方看风景。', 'Zhè yì tiān, rénmen chángcháng péi lǎorén qù gāo de dìfang kàn fēngjǐng.', 'Ngày này, người ta thường đưa người già lên cao ngắm cảnh.']
      ] },
      { key: 'receipt', emoji: '🧾', name: ['购物小票', 'gòuwù xiǎopiào', 'hóa đơn mua hàng'], lines: [
        ['菊花茶一盒，男式拖鞋一双。', 'Júhuāchá yì hé, nánshì tuōxié yì shuāng.', 'Trà hoa cúc một hộp, dép nam một đôi.'],
        ['付钱的人：孔设计师。', 'Fù qián de rén: Kǒng shèjìshī.', 'Người trả tiền: nhà thiết kế Khổng.']
      ] },
      { key: 'photo', emoji: '🖼️', name: ['旧照片', 'jiù zhàopiàn', 'tấm ảnh cũ'], lines: [
        ['一位建筑工人站在没盖完的大楼前面。', 'Yí wèi jiànzhù gōngrén zhàn zài méi gàiwán de dàlóu qiánmiàn.', 'Một bác thợ xây đứng trước tòa nhà chưa xây xong.'],
        ['后面写着：爸爸盖的楼，他自己没上去看过。', 'Hòumiàn xiězhe: bàba gài de lóu, tā zìjǐ méi shàngqù kànguo.', 'Mặt sau viết: tòa nhà bố xây, chính bố chưa từng lên xem.']
      ] }
    ],
    suspects: [
      { key: 'chipmunk', emoji: '🐹', name: ['宋小姐', 'Sòng xiǎojiě', 'Cô Tống, bán hàng'], says: [
        ['钥匙平时由我管，昨天下班时还在。', 'Yàoshi píngshí yóu wǒ guǎn, zuótiān xiàbān shí hái zài.', 'Chìa khóa bình thường do tôi giữ, hôm qua lúc tan làm vẫn còn.'],
        ['今天上午我要出去，不能说去哪儿。', 'Jīntiān shàngwǔ wǒ yào chūqù, bù néng shuō qù nǎr.', 'Sáng nay tôi phải ra ngoài, không nói đi đâu được.'],
        ['三十楼是我们这儿最高的地方。', 'Sānshí lóu shì wǒmen zhèr zuì gāo de dìfang.', 'Tầng ba mươi là nơi cao nhất ở chỗ chúng tôi.']
      ] },
      { key: 'turtle', emoji: '🐢', name: ['龟大爷', 'Guī dàye', 'Bác Rùa, bảo vệ'], says: [
        ['我看见灯亮了，就慢慢爬上三十楼。', 'Wǒ kànjiàn dēng liàng le, jiù mànmàn páshàng sānshí lóu.', 'Bác thấy đèn sáng nên từ từ leo lên tầng ba mươi.'],
        ['等我爬到的时候，天已经亮了。', 'Děng wǒ pádào de shíhou, tiān yǐjīng liàng le.', 'Lúc bác leo đến nơi thì trời đã sáng rồi.'],
        ['我也有一双拖鞋，不过是旧的。', 'Wǒ yě yǒu yì shuāng tuōxié, búguò shì jiù de.', 'Bác cũng có một đôi dép, nhưng là dép cũ.']
      ] },
      { key: 'peacock', emoji: '🦚', name: ['孔设计师', 'Kǒng shèjìshī', 'Nhà thiết kế Khổng'], says: [
        ['昨晚十点我在公园拍月亮，又大又圆！', 'Zuówǎn shí diǎn wǒ zài gōngyuán pāi yuèliang, yòu dà yòu yuán!', 'Mười giờ tối qua tôi chụp trăng ở công viên, vừa to vừa tròn!'],
        ['拖鞋不是我买的，那么普通，不配我的羽毛。', 'Tuōxié bú shì wǒ mǎi de, nàme pǔtōng, bú pèi wǒ de yǔmáo.', 'Dép không phải tôi mua, tầm thường thế, chẳng hợp với lông của tôi.'],
        ['我爸爸昨天刚从老家来看我。', 'Wǒ bàba zuótiān gāng cóng lǎojiā lái kàn wǒ.', 'Bố tôi hôm qua vừa từ quê lên thăm tôi.']
      ] }
    ],
    lies: [
      { suspect: 'peacock', say: 0, clues: ['calendar'], reply: ['啊？只有一半？我……我把路灯看成月亮了。', 'Á? Zhǐyǒu yíbàn? Wǒ… wǒ bǎ lùdēng kànchéng yuèliang le.', 'Hả? Chỉ có một nửa? Tôi… tôi nhìn đèn đường thành mặt trăng rồi.'] },
      { suspect: 'peacock', say: 1, clues: ['receipt'], reply: ['嗯……软的拖鞋，老人穿着才舒服。', 'Ǹg… ruǎn de tuōxié, lǎorén chuānzhe cái shūfu.', 'Ừm… dép mềm thì người già đi mới thoải mái.'] }
    ],
    solve: [
      { q: ['两个“九”见面，是哪一天？', 'Liǎng gè “jiǔ” jiànmiàn, shì nǎ yì tiān?', 'Hai số “chín” gặp nhau là ngày nào?'], clue: 'calendar', options: [['今天，农历九月初九', 'jīntiān, nónglì jiǔyuè chūjiǔ', 'hôm nay, mùng chín tháng chín âm lịch'], ['农历九月十八', 'nónglì jiǔyuè shíbā', 'mười tám tháng chín âm lịch'], ['昨天，农历九月初八', 'zuótiān, nónglì jiǔyuè chūbā', 'hôm qua, mùng tám tháng chín âm lịch']] },
      { q: ['谁拿走了钥匙？', 'Shéi názǒule yàoshi?', 'Ai đã lấy chìa khóa?'], clue: 'receipt', options: [['孔设计师', 'Kǒng shèjìshī', 'Nhà thiết kế Khổng'], ['宋小姐', 'Sòng xiǎojiě', 'Cô Tống'], ['龟大爷', 'Guī dàye', 'Bác Rùa']] },
      { q: ['他为什么要用这套房子？', 'Tā wèishénme yào yòng zhè tào fángzi?', 'Vì sao anh ấy cần dùng căn nhà này?'], clue: 'photo', options: [['想请爸爸上楼看看风景', 'xiǎng qǐng bàba shàng lóu kànkan fēngjǐng', 'muốn mời bố lên lầu ngắm cảnh'], ['想便宜地买下来', 'xiǎng piányi de mǎi xiàlái', 'muốn mua lại với giá rẻ'], ['想一个人安静地睡觉', 'xiǎng yí gè rén ānjìng de shuìjiào', 'muốn ngủ yên tĩnh một mình']] }
    ],
    truth: [
      ['九月初九是重阳节，正好可以登高。', 'Jiǔyuè chūjiǔ shì Chóngyángjié, zhènghǎo kěyǐ dēnggāo.', 'Mùng chín tháng chín là Tết Trùng Dương, đúng dịp lên cao ngắm cảnh.'],
      ['孔爸爸盖了三十年的楼，今天第一次站在最高处。', 'Kǒng bàba gàile sānshí nián de lóu, jīntiān dì yī cì zhàn zài zuì gāo chù.', 'Bố Khổng xây nhà ba mươi năm, hôm nay lần đầu đứng ở nơi cao nhất.'],
      ['虎总说：“钥匙不用还了，先看完风景再说！”', 'Hǔ zǒng shuō: “Yàoshi bú yòng huán le, xiān kànwán fēngjǐng zài shuō!”', 'Sếp Hổ nói: “Khỏi trả chìa vội, cứ ngắm cảnh xong đã!”'],
      ['杨阿姨泡好了菊花茶，茶杯旁边又有一张卡片。', 'Yáng āyí pàohǎole júhuāchá, chábēi pángbiān yòu yǒu yì zhāng kǎpiàn.', 'Cô Dương đã pha xong trà hoa cúc, cạnh chén trà lại có một tấm thẻ.']
    ],
    card: '间'
  },
  {
    key: 'office-tea', level: 'HSK5', emoji: '🍵', room: 'kitchen',
    title: ['墨先生是谁', 'Mò xiānsheng shì shéi', 'Mặc tiên sinh là ai'],
    intro: [
      ['今天，公司二十岁了，大家都来吃蛋糕。', 'Jīntiān, gōngsī èrshí suì le, dàjiā dōu lái chī dàngāo.', 'Hôm nay công ty tròn hai mươi tuổi, mọi người đều đến ăn bánh.'],
      ['桌子上有一封信：“找到我，礼物就是你的。墨先生。”', 'Zhuōzi shang yǒu yì fēng xìn: “Zhǎodào wǒ, lǐwù jiùshì nǐ de. Mò xiānsheng.”', 'Trên bàn có một lá thư: “Tìm được tôi, món quà là của bạn. Mặc tiên sinh.”'],
      ['每次有案子，墨先生都会留下一张卡片。', 'Měi cì yǒu ànzi, Mò xiānsheng dōu huì liúxià yì zhāng kǎpiàn.', 'Mỗi lần có vụ án, Mặc tiên sinh đều để lại một tấm thẻ.'],
      ['现在，五张卡片都在你手里了。', 'Xiànzài, wǔ zhāng kǎpiàn dōu zài nǐ shǒu li le.', 'Giờ thì cả năm tấm thẻ đều ở trong tay bạn rồi.']
    ],
    clues: [
      { key: 'cards', emoji: '🃏', name: ['五张卡片', 'wǔ zhāng kǎpiàn', 'năm tấm thẻ'], lines: [
        ['按顺序读：人在草木间。', 'Àn shùnxù dú: rén zài cǎo mù jiān.', 'Đọc theo thứ tự: người ở giữa cỏ và cây.'],
        ['这是一个字谜：上草，下木，中间一个人。', 'Zhè shì yí gè zìmí: shàng cǎo, xià mù, zhōngjiān yí gè rén.', 'Đây là câu đố chữ: trên là cỏ, dưới là cây, ở giữa có một người.']
      ] },
      { key: 'brush', emoji: '🖌️', name: ['一支毛笔', 'yì zhī máobǐ', 'một cây bút lông'], lines: [
        ['笔还是湿的，墨里有茶的香味。', 'Bǐ háishi shī de, mò li yǒu chá de xiāngwèi.', 'Bút vẫn còn ướt, trong mực có mùi trà.'],
        ['笔上写着：“杨阿姨专用，请勿乱动。”', 'Bǐ shang xiězhe: “Yáng āyí zhuānyòng, qǐng wù luàn dòng.”', 'Trên bút viết: “Bút riêng của cô Dương, xin đừng động vào.”']
      ] },
      { key: 'oldphoto', emoji: '🖼️', name: ['二十年前的照片', 'èrshí nián qián de zhàopiàn', 'tấm ảnh hai mươi năm trước'], lines: [
        ['年轻的虎总旁边，站着一只戴红围巾的羊。', 'Niánqīng de Hǔ zǒng pángbiān, zhànzhe yì zhī dài hóng wéijīn de yáng.', 'Bên cạnh sếp Hổ thời trẻ là một cô cừu quàng khăn đỏ.'],
        ['后面写着：“我和墨先生，开业第一天。”', 'Hòumiàn xiězhe: “Wǒ hé Mò xiānsheng, kāiyè dì yī tiān.”', 'Mặt sau viết: “Tôi và Mặc tiên sinh, ngày đầu khai trương.”']
      ] },
      { key: 'dictionary', emoji: '📖', name: ['词典', 'cídiǎn', 'từ điển'], lines: [
        ['先生：可以叫男人，也可以叫老师。', 'Xiānsheng: kěyǐ jiào nánrén, yě kěyǐ jiào lǎoshī.', '“Tiên sinh”: có thể gọi đàn ông, cũng có thể gọi thầy cô.'],
        ['有学问、受尊敬的女士，也可以叫“先生”。', 'Yǒu xuéwen, shòu zūnjìng de nǚshì, yě kěyǐ jiào “xiānsheng”.', 'Phụ nữ có học vấn, được kính trọng cũng có thể gọi là “tiên sinh”.']
      ] },
      { key: 'plan', emoji: '💌', name: ['墨先生的计划', 'Mò xiānsheng de jìhuà', 'kế hoạch của Mặc tiên sinh'], lines: [
        ['很多人看不懂合同，常常被骗。', 'Hěn duō rén kàn bu dǒng hétong, chángcháng bèi piàn.', 'Nhiều người đọc không hiểu hợp đồng, hay bị lừa.'],
        ['我要找一个认真读字的人，去帮助他们。', 'Wǒ yào zhǎo yí gè rènzhēn dú zì de rén, qù bāngzhù tāmen.', 'Tôi muốn tìm một người đọc chữ thật kỹ để giúp họ.']
      ] }
    ],
    suspects: [
      { key: 'tiger', emoji: '🐯', name: ['虎总', 'Hǔ zǒng', 'Tổng giám đốc Hổ'], says: [
        ['墨先生是谁？我答应过，不能说。', 'Mò xiānsheng shì shéi? Wǒ dāyingguo, bù néng shuō.', 'Mặc tiên sinh là ai à? Tôi đã hứa là không nói.'],
        ['我的字很难看，像虫子在爬。', 'Wǒ de zì hěn nánkàn, xiàng chóngzi zài pá.', 'Chữ tôi xấu lắm, như giun bò.'],
        ['没有墨先生，就没有这家公司。', 'Méiyǒu Mò xiānsheng, jiù méiyǒu zhè jiā gōngsī.', 'Không có Mặc tiên sinh thì không có công ty này.']
      ] },
      { key: 'sheep', emoji: '🐑', name: ['杨阿姨', 'Yáng āyí', 'Cô Dương, pha trà'], says: [
        ['我只会泡茶，从来不用毛笔。', 'Wǒ zhǐ huì pào chá, cónglái bú yòng máobǐ.', 'Cô chỉ biết pha trà, chẳng bao giờ dùng bút lông.'],
        ['你怎么知道墨先生一定是男的？', 'Nǐ zěnme zhīdào Mò xiānsheng yídìng shì nán de?', 'Sao cháu biết Mặc tiên sinh nhất định là đàn ông?'],
        ['我去年才认识虎总。', 'Wǒ qùnián cái rènshi Hǔ zǒng.', 'Năm ngoái cô mới quen Tổng giám đốc Hổ.']
      ] },
      { key: 'turtle', emoji: '🐢', name: ['龟大爷', 'Guī dàye', 'Bác Rùa, bảo vệ'], says: [
        ['每天晚上，我最后一个关灯。', 'Měi tiān wǎnshang, wǒ zuìhòu yí gè guān dēng.', 'Tối nào bác cũng là người tắt đèn cuối cùng.'],
        ['我以前也教过书，教的是跑步。', 'Wǒ yǐqián yě jiāoguo shū, jiāo de shì pǎobù.', 'Ngày xưa bác cũng từng đi dạy, dạy môn chạy bộ.'],
        ['我只喝白开水，一喝茶就睡不着。', 'Wǒ zhǐ hē báikāishuǐ, yì hē chá jiù shuì bu zháo.', 'Bác chỉ uống nước lọc, hễ uống trà là mất ngủ.']
      ] }
    ],
    lies: [
      { suspect: 'sheep', say: 0, clues: ['brush'], reply: ['哎呀，写字的手，还是藏不住。', 'Āiyā, xiě zì de shǒu, háishi cáng bu zhù.', 'Ôi chà, bàn tay cầm bút rốt cuộc vẫn không giấu được.'] },
      { suspect: 'sheep', say: 2, clues: ['oldphoto'], reply: ['二十年了，这条红围巾还是舍不得换。', 'Èrshí nián le, zhè tiáo hóng wéijīn háishi shěbude huàn.', 'Hai mươi năm rồi, chiếc khăn đỏ này vẫn không nỡ thay.'] }
    ],
    solve: [
      { q: ['“人在草木间”是哪个字？', '“Rén zài cǎo mù jiān” shì nǎge zì?', '“Người ở giữa cỏ và cây” là chữ nào?'], clue: 'cards', options: [['茶', 'chá', 'trà'], ['林', 'lín', 'rừng'], ['花', 'huā', 'hoa']] },
      { q: ['谁是墨先生？', 'Shéi shì Mò xiānsheng?', 'Ai là Mặc tiên sinh?'], clue: 'oldphoto', options: [['杨阿姨', 'Yáng āyí', 'Cô Dương'], ['虎总', 'Hǔ zǒng', 'Tổng giám đốc Hổ'], ['龟大爷', 'Guī dàye', 'Bác Rùa']] },
      { q: ['她为什么留下那些卡片？', 'Tā wèishénme liúxià nàxiē kǎpiàn?', 'Vì sao cô để lại những tấm thẻ ấy?'], clue: 'plan', options: [['想找一个会认真读字的人', 'xiǎng zhǎo yí gè huì rènzhēn dú zì de rén', 'muốn tìm một người biết đọc chữ thật kỹ'], ['想让大家多喝茶', 'xiǎng ràng dàjiā duō hē chá', 'muốn mọi người uống nhiều trà hơn'], ['想自己当经理', 'xiǎng zìjǐ dāng jīnglǐ', 'muốn tự mình làm quản lý']] }
    ],
    truth: [
      ['草字头，中间是人，下面是木，就是“茶”！', 'Cǎozìtóu, zhōngjiān shì rén, xiàmiàn shì mù, jiùshì “chá”!', 'Bộ thảo ở trên, người ở giữa, cây ở dưới, chính là chữ “trà”!'],
      ['杨阿姨是虎总的老师，也是和他一起开公司的人。', 'Yáng āyí shì Hǔ zǒng de lǎoshī, yě shì hé tā yìqǐ kāi gōngsī de rén.', 'Cô Dương là cô giáo của sếp Hổ, cũng là người cùng ông mở công ty.'],
      ['她喜欢在茶水间听大家说心里话，所以没告诉别人。', 'Tā xǐhuan zài cháshuǐjiān tīng dàjiā shuō xīnlǐhuà, suǒyǐ méi gàosu biéren.', 'Cô thích ngồi ở phòng trà nghe mọi người tâm sự nên không cho ai biết.'],
      ['“茶要慢慢喝，字要慢慢读。这支毛笔，送给你！”', '“Chá yào mànmàn hē, zì yào mànmàn dú. Zhè zhī máobǐ, sòng gěi nǐ!”', '“Trà phải uống từ từ, chữ phải đọc chậm rãi. Cây bút lông này tặng cháu!”']
    ],
    card: '茶'
  }
]

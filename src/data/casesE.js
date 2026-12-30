// Thu vien tram nam (HSK6). Luat soan ghi o dau cases.js.
// Hai the dau 木, 目 ghep thanh 相, them 心 o duoi thanh 想: loi giai cua vu cuoi.
// Vu hai dua vao chu 还 hai cach doc (hái van con, huán tra lai).
export const CASES_E = [
  {
    key: 'library-recipe', level: 'HSK6', emoji: '📖', room: 'study',
    title: ['停电夜的菜谱', 'Tíngdiàn yè de càipǔ', 'Cuốn thực đơn trong đêm mất điện'],
    intro: [
      ['图书馆即将迎来一百岁生日，正在举办古书展览。', 'Túshūguǎn jíjiāng yínglái yìbǎi suì shēngrì, zhèngzài jǔbàn gǔshū zhǎnlǎn.', 'Thư viện sắp tròn một trăm tuổi, đang tổ chức triển lãm sách cổ.'],
      ['最珍贵的展品，是一本三百年前的手抄菜谱。', 'Zuì zhēnguì de zhǎnpǐn, shì yì běn sānbǎi nián qián de shǒuchāo càipǔ.', 'Hiện vật quý nhất là một cuốn thực đơn chép tay ba trăm năm trước.'],
      ['昨晚八点，全楼停电二十分钟。', 'Zuówǎn bā diǎn, quán lóu tíngdiàn èrshí fēnzhōng.', 'Tám giờ tối qua, cả tòa nhà mất điện hai mươi phút.'],
      ['今天一早，展柜空空如也，玻璃却完好无损！', 'Jīntiān yì zǎo, zhǎnguì kōngkōng-rúyě, bōli què wánhǎo-wúsǔn!', 'Sáng sớm nay, tủ trưng bày trống trơn mà kính vẫn nguyên vẹn!']
    ],
    clues: [
      { key: 'cabinet', emoji: '🗄️', name: ['空展柜', 'kōng zhǎnguì', 'tủ trưng bày trống'], lines: [
        ['说明书上写着：一旦断电，电子锁会自动打开。', 'Shuōmíngshū shang xiězhe: yídàn duàndiàn, diànzǐsuǒ huì zìdòng dǎkāi.', 'Sách hướng dẫn ghi: hễ mất điện, khóa điện tử sẽ tự động mở.'],
        ['柜门上沾着一点儿白色的胶水，还没干透。', 'Guìmén shang zhānzhe yìdiǎnr báisè de jiāoshuǐ, hái méi gāntòu.', 'Cửa tủ dính một chút hồ trắng, còn chưa khô hẳn.']
      ] },
      { key: 'humidity', emoji: '💧', name: ['湿度记录', 'shīdù jìlù', 'sổ ghi độ ẩm'], lines: [
        ['展柜漏水，湿度三天之内从百分之五十升到八十五。', 'Zhǎnguì lòushuǐ, shīdù sān tiān zhīnèi cóng bǎi fēn zhī wǔshí shēngdào bāshíwǔ.', 'Tủ trưng bày bị ngấm nước, độ ẩm trong ba ngày tăng từ năm mươi lên tám mươi lăm phần trăm.'],
        ['湿度一旦超过七十，旧纸很快就会发霉。', 'Shīdù yídàn chāoguò qīshí, jiù zhǐ hěn kuài jiù huì fāméi.', 'Độ ẩm hễ vượt quá bảy mươi, giấy cũ sẽ mốc rất nhanh.']
      ] },
      { key: 'request', emoji: '📝', name: ['一份申请', 'yí fèn shēnqǐng', 'một tờ đơn'], lines: [
        ['“菜谱受潮严重，恳请立即取出修复。”', '“Càipǔ shòucháo yánzhòng, kěnqǐng lìjí qǔchū xiūfù.”', '“Cuốn thực đơn bị ẩm nặng, khẩn thiết xin lấy ra phục chế ngay.”'],
        ['下面的答复是：展览期间不得取出，月底再说。', 'Xiàmiàn de dáfù shì: zhǎnlǎn qījiān bùdé qǔchū, yuèdǐ zài shuō.', 'Lời phê bên dưới: đang triển lãm không được lấy ra, cuối tháng hãy tính.']
      ] },
      { key: 'workshop', emoji: '🕯️', name: ['修复室', 'xiūfùshì', 'phòng phục chế'], lines: [
        ['昨晚八点半到凌晨两点，里面的灯一直亮着。', 'Zuówǎn bā diǎn bàn dào língchén liǎng diǎn, lǐmiàn de dēng yìzhí liàngzhe.', 'Từ tám rưỡi tối qua đến hai giờ sáng, đèn bên trong sáng suốt.'],
        ['桌上有半碗新调的胶水。钥匙只有何师傅有。', 'Zhuō shang yǒu bàn wǎn xīn tiáo de jiāoshuǐ. Yàoshi zhǐyǒu Hé shīfu yǒu.', 'Trên bàn có nửa bát hồ mới pha. Chìa khóa chỉ bác thợ Hà có.']
      ] },
      { key: 'teahouse', emoji: '🍵', name: ['茶馆账单', 'cháguǎn zhàngdān', 'hóa đơn quán trà'], lines: [
        ['客人：胡先生。昨晚七点进店，十一点离开。', 'Kèrén: Hú xiānsheng. Zuówǎn qī diǎn jìn diàn, shíyī diǎn líkāi.', 'Khách: ông Hồ. Bảy giờ tối qua vào quán, mười một giờ rời đi.'],
        ['老板证明：他下了一晚上棋，中途没离开过座位。', 'Lǎobǎn zhèngmíng: tā xiàle yì wǎnshang qí, zhōngtú méi líkāiguo zuòwèi.', 'Chủ quán làm chứng: ông ấy đánh cờ cả tối, giữa chừng không rời chỗ.']
      ] }
    ],
    suspects: [
      { key: 'fox', emoji: '🦊', name: ['胡先生', 'Hú xiānsheng', 'Ông Hồ, nhà sưu tầm'], says: [
        ['我出过高价想买这本菜谱，被馆长拒绝了。', 'Wǒ chūguo gāojià xiǎng mǎi zhè běn càipǔ, bèi guǎnzhǎng jùjué le.', 'Tôi từng trả giá cao để mua cuốn này, bị giám đốc từ chối.'],
        ['停电的时候，我正在茶馆下棋，输得很惨。', 'Tíngdiàn de shíhou, wǒ zhèng zài cháguǎn xiàqí, shū de hěn cǎn.', 'Lúc mất điện tôi đang đánh cờ ở quán trà, thua thảm hại.'],
        ['我承认我爱收藏，可我从来不收来路不明的东西。', 'Wǒ chéngrèn wǒ ài shōucáng, kě wǒ cónglái bù shōu láilù bùmíng de dōngxi.', 'Tôi thừa nhận mình mê sưu tầm, nhưng đồ không rõ gốc gác thì tôi chưa từng nhận.']
      ] },
      { key: 'beaver', emoji: '🦫', name: ['何师傅', 'Hé shīfu', 'Bác thợ Hà, phục chế sách'], says: [
        ['那本菜谱的纸，比豆腐还脆弱。', 'Nà běn càipǔ de zhǐ, bǐ dòufu hái cuìruò.', 'Giấy của cuốn thực đơn đó còn mong manh hơn cả đậu phụ.'],
        ['昨晚我七点就回家了，再也没进过修复室。', 'Zuówǎn wǒ qī diǎn jiù huí jiā le, zài yě méi jìnguo xiūfùshì.', 'Tối qua bảy giờ tôi về nhà rồi, không vào phòng phục chế nữa.'],
        ['修书的胶水上个月就用光了，我一直没再调。', 'Xiū shū de jiāoshuǐ shàng gè yuè jiù yòngguāng le, wǒ yìzhí méi zài tiáo.', 'Hồ dán sách hết từ tháng trước, tôi vẫn chưa pha lại.']
      ] },
      { key: 'dog', emoji: '🐶', name: ['汪保安', 'Wāng bǎo’ān', 'Bảo vệ Uông'], says: [
        ['停电时我守在大门口，那是唯一的出口。', 'Tíngdiàn shí wǒ shǒu zài dàménkǒu, nà shì wéiyī de chūkǒu.', 'Lúc mất điện tôi canh ở cổng chính, đó là lối ra duy nhất.'],
        ['从停电一直到天亮，没有任何人出去过。', 'Cóng tíngdiàn yìzhí dào tiānliàng, méiyǒu rènhé rén chūqùguo.', 'Từ lúc mất điện đến sáng, không một ai đi ra.'],
        ['半夜巡逻时，我听见楼里有人打呼噜。', 'Bànyè xúnluó shí, wǒ tīngjiàn lóu li yǒu rén dǎ hūlu.', 'Nửa đêm đi tuần, tôi nghe trong tòa nhà có người ngáy.']
      ] }
    ],
    lies: [
      { suspect: 'beaver', say: 1, clues: ['workshop'], reply: ['灯忘了关……唉，年纪大了，做贼都不合格。', 'Dēng wàngle guān… Ài, niánjì dà le, zuò zéi dōu bù hégé.', 'Quên tắt đèn mất… Haiz, già rồi, làm trộm cũng không đạt chuẩn.'] },
      { suspect: 'beaver', say: 2, clues: ['workshop', 'cabinet'], reply: ['好吧，胶水是昨晚现调的。那本书等不起啊！', 'Hǎo ba, jiāoshuǐ shì zuówǎn xiàn tiáo de. Nà běn shū děng bu qǐ a!', 'Thôi được, hồ là tối qua tôi mới pha. Cuốn sách ấy không chờ nổi đâu!'] }
    ],
    solve: [
      { q: ['没人砸玻璃，展柜是怎么打开的？', 'Méi rén zá bōli, zhǎnguì shì zěnme dǎkāi de?', 'Không ai đập kính, vậy tủ mở ra bằng cách nào?'], clue: 'cabinet', options: [['停电以后，电子锁自动开了', 'tíngdiàn yǐhòu, diànzǐsuǒ zìdòng kāi le', 'mất điện nên khóa điện tử tự mở'], ['胡先生偷偷配了钥匙', 'Hú xiānsheng tōutōu pèile yàoshi', 'ông Hồ lén đánh thêm chìa khóa'], ['汪保安忘了锁柜门', 'Wāng bǎo’ān wàngle suǒ guìmén', 'bảo vệ Uông quên khóa cửa tủ']] },
      { q: ['是谁取走了菜谱？', 'Shì shéi qǔzǒule càipǔ?', 'Ai đã lấy cuốn thực đơn?'], clue: 'workshop', options: [['何师傅', 'Hé shīfu', 'Bác thợ Hà'], ['胡先生', 'Hú xiānsheng', 'Ông Hồ'], ['汪保安', 'Wāng bǎo’ān', 'Bảo vệ Uông']] },
      { q: ['他为什么非得昨晚动手？', 'Tā wèishénme fēiděi zuówǎn dòngshǒu?', 'Vì sao ông ấy nhất định phải ra tay tối qua?'], clue: 'humidity', options: [['再等下去，古书就会发霉', 'zài děng xiàqù, gǔshū jiù huì fāméi', 'chờ thêm nữa thì sách cổ sẽ mốc'], ['想趁停电把书卖掉', 'xiǎng chèn tíngdiàn bǎ shū màidiào', 'muốn nhân lúc mất điện bán sách'], ['想照着菜谱开饭馆', 'xiǎng zhàozhe càipǔ kāi fànguǎn', 'muốn theo thực đơn mở quán ăn']] }
    ],
    truth: [
      ['书根本没离开图书馆，它躺在修复室里，焕然一新。', 'Shū gēnběn méi líkāi túshūguǎn, tā tǎng zài xiūfùshì li, huànrán-yìxīn.', 'Cuốn sách vốn chưa hề rời thư viện, nó nằm trong phòng phục chế, sạch đẹp như mới.'],
      ['何师傅修了大半夜，累得趴在桌上打起了呼噜。', 'Hé shīfu xiūle dàbànyè, lèi de pā zài zhuō shang dǎqǐle hūlu.', 'Bác thợ Hà sửa quá nửa đêm, mệt đến mức gục trên bàn ngáy khò khò.'],
      ['馆长既惭愧又感动，当场批准了他的申请。', 'Guǎnzhǎng jì cánkuì yòu gǎndòng, dāngchǎng pīzhǔnle tā de shēnqǐng.', 'Giám đốc vừa hổ thẹn vừa cảm động, phê duyệt đơn của bác ngay tại chỗ.'],
      ['菜谱里夹着一张卡片，只有一个字，落款是“无名氏”。', 'Càipǔ li jiāzhe yì zhāng kǎpiàn, zhǐyǒu yí gè zì, luòkuǎn shì “Wúmíngshì”.', 'Trong cuốn thực đơn kẹp một tấm thẻ chỉ có một chữ, ký tên “Vô Danh Thị”.']
    ],
    card: '木'
  },
  {
    key: 'library-debt', level: 'HSK6', emoji: '💴', room: 'garden',
    title: ['一个字，两千块', 'Yí gè zì, liǎngqiān kuài', 'Một chữ, hai nghìn tệ'],
    intro: [
      ['图书馆的调解室里，今天吵翻了天。', 'Túshūguǎn de tiáojiěshì li, jīntiān chǎofānle tiān.', 'Hôm nay phòng hòa giải của thư viện cãi nhau ầm ĩ.'],
      ['去年，牛大叔借给鹅老板一万块。', 'Qùnián, Niú dàshū jiè gěi É lǎobǎn yíwàn kuài.', 'Năm ngoái, chú Ngưu cho ông chủ Ngỗng vay mười nghìn tệ.'],
      ['鹅老板说只欠四千了，牛大婶的账本却记着六千。', 'É lǎobǎn shuō zhǐ qiàn sìqiān le, Niú dàshěn de zhàngběn què jìzhe liùqiān.', 'Ông chủ Ngỗng bảo chỉ còn nợ bốn nghìn, sổ của thím Ngưu lại ghi sáu nghìn.'],
      ['那两千块，究竟跑到哪儿去了？', 'Nà liǎngqiān kuài, jiūjìng pǎodào nǎr qù le?', 'Hai nghìn tệ ấy rốt cuộc chạy đi đâu mất?']
    ],
    clues: [
      { key: 'note', emoji: '📄', name: ['还款字条', 'huánkuǎn zìtiáo', 'tờ giấy trả nợ'], lines: [
        ['上面只有一行字：“鹅老板今还欠款四千元。”', 'Shàngmiàn zhǐyǒu yì háng zì: “É lǎobǎn jīn hái/huán qiànkuǎn sìqiān yuán.”', 'Trên đó chỉ có một dòng chữ: “Ông chủ Ngỗng nay còn (hoặc: trả) nợ bốn nghìn tệ.”'],
        ['日期是十一月三号，两个人都按了手印。', 'Rìqī shì shíyīyuè sān hào, liǎng gè rén dōu ànle shǒuyìn.', 'Đề ngày mùng ba tháng mười một, cả hai đều điểm chỉ.']
      ] },
      { key: 'dictionary', emoji: '📕', name: ['一页词典', 'yí yè cídiǎn', 'một trang từ điển'], lines: [
        ['“还”有两个读音。读hái，是“仍然”的意思。', '“Hái/huán” yǒu liǎng gè dúyīn. Dú hái, shì “réngrán” de yìsi.', 'Chữ “还” có hai âm đọc. Đọc “hái” thì nghĩa là “vẫn còn”.'],
        ['读huán，是“归还”的意思。', 'Dú huán, shì “guīhuán” de yìsi.', 'Đọc “huán” thì nghĩa là “trả lại”.']
      ] },
      { key: 'bank', emoji: '🏦', name: ['转账记录', 'zhuǎnzhàng jìlù', 'lịch sử chuyển khoản'], lines: [
        ['十一月三号，鹅老板转给牛大叔六千元。', 'Shíyīyuè sān hào, É lǎobǎn zhuǎn gěi Niú dàshū liùqiān yuán.', 'Mùng ba tháng mười một, ông chủ Ngỗng chuyển cho chú Ngưu sáu nghìn tệ.'],
        ['备注：第一次还款。此外没有其他转账。', 'Bèizhù: dì yī cì huánkuǎn. Cǐwài méiyǒu qítā zhuǎnzhàng.', 'Ghi chú: trả nợ lần đầu. Ngoài ra không có khoản chuyển nào khác.']
      ] },
      { key: 'shoes', emoji: '👟', name: ['鞋店发票', 'xiédiàn fāpiào', 'hóa đơn tiệm giày'], lines: [
        ['儿童棉鞋二十双，共两千元。付款人：牛大叔。', 'Értóng miánxié èrshí shuāng, gòng liǎngqiān yuán. Fùkuǎnrén: Niú dàshū.', 'Hai mươi đôi giày bông trẻ em, tổng cộng hai nghìn tệ. Người trả: chú Ngưu.'],
        ['十一月四号送到山区小学，请替我保密。', 'Shíyīyuè sì hào sòngdào shānqū xiǎoxué, qǐng tì wǒ bǎomì.', 'Giao đến trường tiểu học vùng núi ngày mùng bốn tháng mười một, xin giữ kín giúp tôi.']
      ] },
      { key: 'ledger', emoji: '📒', name: ['牛大婶的账本', 'Niú dàshěn de zhàngběn', 'sổ chi tiêu của thím Ngưu'], lines: [
        ['“老头子说，这次只收到四千，还差六千。”', '“Lǎotóuzi shuō, zhè cì zhǐ shōudào sìqiān, hái chà liùqiān.”', '“Ông nhà bảo lần này chỉ nhận được bốn nghìn, còn thiếu sáu nghìn.”'],
        ['“今年家里紧张，谁也不许乱花一分钱！”', '“Jīnnián jiā li jǐnzhāng, shéi yě bùxǔ luàn huā yì fēn qián!”', '“Năm nay nhà eo hẹp, không ai được tiêu bậy một xu!”']
      ] }
    ],
    suspects: [
      { key: 'goose', emoji: '🪿', name: ['鹅老板', 'É lǎobǎn', 'Ông chủ Ngỗng'], says: [
        ['我嗓门儿大，可我从不赖账。', 'Wǒ sǎngménr dà, kě wǒ cóng bú làizhàng.', 'Tôi to mồm thật, nhưng chưa bao giờ quỵt nợ.'],
        ['剩下的四千，我打算月底一次还清。', 'Shèngxia de sìqiān, wǒ dǎsuàn yuèdǐ yí cì huánqīng.', 'Bốn nghìn còn lại, tôi định cuối tháng trả hết một lần.'],
        ['第一次还钱，我是用手机转的账。', 'Dì yī cì huán qián, wǒ shì yòng shǒujī zhuǎn de zhàng.', 'Lần trả đầu tiên, tôi chuyển khoản bằng điện thoại.']
      ] },
      { key: 'ox', emoji: '🐮', name: ['牛大叔', 'Niú dàshū', 'Chú Ngưu'], says: [
        ['他那天只还了四千，我记得清清楚楚！', 'Tā nà tiān zhǐ huánle sìqiān, wǒ jìde qīngqīngchǔchǔ!', 'Hôm đó anh ta chỉ trả bốn nghìn, tôi nhớ rành rành!'],
        ['家里的钱都归我老伴儿管。', 'Jiā li de qián dōu guī wǒ lǎobànr guǎn.', 'Tiền trong nhà đều do bà nhà tôi quản.'],
        ['这几个月，我什么东西都没买过。', 'Zhè jǐ gè yuè, wǒ shénme dōngxi dōu méi mǎiguo.', 'Mấy tháng nay tôi chẳng mua một thứ gì.']
      ] },
      { key: 'parrot', emoji: '🦜', name: ['英老师', 'Yīng lǎoshī', 'Thầy Anh Vũ'], says: [
        ['字条是我代写的，写完大家都没有意见。', 'Zìtiáo shì wǒ dài xiě de, xiěwán dàjiā dōu méiyǒu yìjiàn.', 'Tờ giấy do tôi viết hộ, viết xong ai cũng đồng ý.'],
        ['怪我粗心，有个字能读出两种意思。', 'Guài wǒ cūxīn, yǒu gè zì néng dúchū liǎng zhǒng yìsi.', 'Trách tôi sơ ý, có một chữ đọc ra được hai nghĩa.'],
        ['我只负责写字，没亲眼看见转了多少钱。', 'Wǒ zhǐ fùzé xiě zì, méi qīnyǎn kànjiàn zhuǎnle duōshao qián.', 'Tôi chỉ lo viết, không tận mắt thấy chuyển bao nhiêu tiền.']
      ] }
    ],
    lies: [
      { suspect: 'ox', say: 0, clues: ['bank'], reply: ['嘘！小点儿声，我老伴儿就在门外呢！', 'Xū! Xiǎo diǎnr shēng, wǒ lǎobànr jiù zài mén wài ne!', 'Suỵt! Nói nhỏ thôi, bà nhà tôi đang ở ngay ngoài cửa!'] },
      { suspect: 'ox', say: 2, clues: ['shoes'], reply: ['我没给自己买！只不过……二十双小鞋而已。', 'Wǒ méi gěi zìjǐ mǎi! Zhǐ búguò… èrshí shuāng xiǎo xié éryǐ.', 'Tôi có mua cho mình đâu! Chẳng qua… hai mươi đôi giày nhỏ xíu thôi mà.'] }
    ],
    solve: [
      { q: ['字条上的“还”，这里是什么意思？', 'Zìtiáo shang de “hái/huán”, zhèlǐ shì shénme yìsi?', 'Chữ “还” trên tờ giấy ở đây nghĩa là gì?'], clue: 'bank', options: [['仍然：鹅老板仍然欠四千', 'réngrán: É lǎobǎn réngrán qiàn sìqiān', 'vẫn còn: ông chủ Ngỗng vẫn nợ bốn nghìn'], ['归还：鹅老板归还了四千', 'guīhuán: É lǎobǎn guīhuánle sìqiān', 'trả lại: ông chủ Ngỗng đã trả bốn nghìn'], ['借出：牛大叔又借出四千', 'jièchū: Niú dàshū yòu jièchū sìqiān', 'cho vay: chú Ngưu lại cho vay bốn nghìn']] },
      { q: ['那两千块到底去哪儿了？', 'Nà liǎngqiān kuài dàodǐ qù nǎr le?', 'Hai nghìn tệ ấy rốt cuộc đi đâu?'], clue: 'shoes', options: [['牛大叔买了二十双棉鞋', 'Niú dàshū mǎile èrshí shuāng miánxié', 'chú Ngưu mua hai mươi đôi giày bông'], ['鹅老板悄悄扣下了', 'É lǎobǎn qiāoqiāo kòuxià le', 'ông chủ Ngỗng lặng lẽ giữ lại'], ['英老师当作稿费收了', 'Yīng lǎoshī dàngzuò gǎofèi shōu le', 'thầy Anh Vũ lấy làm tiền nhuận bút']] },
      { q: ['牛大叔为什么要瞒着老伴儿？', 'Niú dàshū wèishénme yào mánzhe lǎobànr?', 'Vì sao chú Ngưu phải giấu vợ?'], clue: 'ledger', options: [['家里紧张，怕她怪自己乱花钱', 'jiā li jǐnzhāng, pà tā guài zìjǐ luàn huā qián', 'nhà eo hẹp, sợ bà trách mình tiêu bậy'], ['想存私房钱去旅游', 'xiǎng cún sīfángqián qù lǚyóu', 'muốn để dành quỹ đen đi du lịch'], ['想多要鹅老板两千块', 'xiǎng duō yào É lǎobǎn liǎngqiān kuài', 'muốn đòi thêm ông chủ Ngỗng hai nghìn']] }
    ],
    truth: [
      ['鹅老板还了六千，还欠四千，他一句假话也没说。', 'É lǎobǎn huánle liùqiān, hái qiàn sìqiān, tā yí jù jiǎhuà yě méi shuō.', 'Ông chủ Ngỗng đã trả sáu nghìn, còn nợ bốn nghìn, ông không nói dối câu nào.'],
      ['牛大叔听说山里的孩子冬天没有棉鞋，才撒了谎。', 'Niú dàshū tīngshuō shān li de háizi dōngtiān méiyǒu miánxié, cái sāle huǎng.', 'Chú Ngưu nghe nói trẻ em trên núi mùa đông không có giày bông nên mới nói dối.'],
      ['牛大婶推门进来，掏出一张发票：儿童帽子二十顶！', 'Niú dàshěn tuī mén jìnlái, tāochū yì zhāng fāpiào: értóng màozi èrshí dǐng!', 'Thím Ngưu đẩy cửa bước vào, móc ra một tờ hóa đơn: hai mươi chiếc mũ trẻ em!'],
      ['两口子笑成一团，发票背面又贴着无名氏的卡片。', 'Liǎngkǒuzi xiàochéng yì tuán, fāpiào bèimiàn yòu tiēzhe Wúmíngshì de kǎpiàn.', 'Hai vợ chồng ôm nhau cười, mặt sau tờ hóa đơn lại dán tấm thẻ của Vô Danh Thị.']
    ],
    card: '目'
  },
  {
    key: 'library-nameless', level: 'HSK6', emoji: '✉️', room: 'classroom',
    title: ['无名氏的最后一个字', 'Wúmíngshì de zuìhòu yí gè zì', 'Chữ cuối cùng của Vô Danh Thị'],
    intro: [
      ['十年来，总有人往书里夹匿名信，安慰失意的读者。', 'Shí nián lái, zǒng yǒu rén wǎng shū li jiā nìmíngxìn, ānwèi shīyì de dúzhě.', 'Mười năm nay, luôn có người kẹp thư nặc danh vào sách để an ủi những độc giả đang buồn.'],
      ['信写得十分温暖，落款永远是“无名氏”。', 'Xìn xiě de shífēn wēnnuǎn, luòkuǎn yǒngyuǎn shì “Wúmíngshì”.', 'Thư viết rất ấm áp, lúc nào cũng ký “Vô Danh Thị”.'],
      ['今晚是百年庆典，大家都想当面向他道谢。', 'Jīnwǎn shì bǎi nián qìngdiǎn, dàjiā dōu xiǎng dāngmiàn xiàng tā dàoxiè.', 'Tối nay là lễ kỷ niệm trăm năm, ai cũng muốn cảm ơn người ấy tận mặt.'],
      ['可是无名氏到底是谁？第三张卡片又写着什么字？', 'Kěshì Wúmíngshì dàodǐ shì shéi? Dì sān zhāng kǎpiàn yòu xiězhe shénme zì?', 'Nhưng Vô Danh Thị rốt cuộc là ai? Và tấm thẻ thứ ba viết chữ gì?']
    ],
    clues: [
      { key: 'cards', emoji: '🃏', name: ['两张卡片', 'liǎng zhāng kǎpiàn', 'hai tấm thẻ'], lines: [
        ['一张写着“木”，一张写着“目”，都是印着格子的旧目录卡。', 'Yì zhāng xiězhe “mù”, yì zhāng xiězhe “mù”, dōu shì yìnzhe gézi de jiù mùlùkǎ.', 'Một tấm viết chữ “mộc”, một tấm viết chữ “mục”, đều là thẻ mục lục cũ có in ô kẻ.'],
        ['背面写着：“左木右目，下面还缺一个字，合起来就是我每天做的事。”', 'Bèimiàn xiězhe: “Zuǒ mù yòu mù, xiàmiàn hái quē yí gè zì, hé qǐlái jiùshì wǒ měi tiān zuò de shì.”', 'Mặt sau viết: “Trái là mộc, phải là mục, bên dưới còn thiếu một chữ, ghép lại chính là việc tôi làm mỗi ngày.”']
      ] },
      { key: 'register', emoji: '🗝️', name: ['地下室登记本', 'dìxiàshì dēngjìběn', 'sổ đăng ký tầng hầm'], lines: [
        ['旧目录卡只存放在地下室，十年来仅有一人领过。', 'Jiù mùlùkǎ zhǐ cúnfàng zài dìxiàshì, shí nián lái jǐn yǒu yì rén lǐngguo.', 'Thẻ mục lục cũ chỉ cất ở tầng hầm, mười năm nay chỉ một người từng lĩnh.'],
        ['领走十盒，签名：保洁员白奶奶。', 'Lǐngzǒu shí hé, qiānmíng: bǎojiéyuán Bái nǎinai.', 'Lĩnh mười hộp, ký tên: bà Bạch lao công.']
      ] },
      { key: 'notice', emoji: '🪧', name: ['走廊里的告示', 'zǒuláng li de gàoshi', 'tấm biển ở hành lang'], lines: [
        ['“木地板怕水，请把雨伞擦干。保洁员”', '“Mù dìbǎn pà shuǐ, qǐng bǎ yǔsǎn cāgān. Bǎojiéyuán”', '“Sàn gỗ sợ nước, xin lau khô ô. Lao công”'],
        ['“木”字的最后一笔又长又翘，跟卡片上的一模一样。', '“Mù” zì de zuìhòu yì bǐ yòu cháng yòu qiào, gēn kǎpiàn shang de yìmú-yíyàng.', 'Nét cuối của chữ “mộc” vừa dài vừa hếch lên, giống hệt chữ trên thẻ.']
      ] },
      { key: 'newspaper', emoji: '🗞️', name: ['三十年前的报纸', 'sānshí nián qián de bàozhǐ', 'tờ báo ba mươi năm trước'], lines: [
        ['青年作家白羽连续出版三本畅销小说，却突然停笔。', 'Qīngnián zuòjiā Bái Yǔ liánxù chūbǎn sān běn chàngxiāo xiǎoshuō, què tūrán tíngbǐ.', 'Nhà văn trẻ Bạch Vũ xuất bản liền ba cuốn tiểu thuyết bán chạy rồi đột ngột gác bút.'],
        ['有人用铅笔在照片旁边写道：“她就是咱们馆的白奶奶！”', 'Yǒu rén yòng qiānbǐ zài zhàopiàn pángbiān xiědào: “Tā jiùshì zánmen guǎn de Bái nǎinai!”', 'Có người dùng bút chì viết bên cạnh ảnh: “Chính là bà Bạch của thư viện mình!”']
      ] },
      { key: 'letter', emoji: '💌', name: ['没写完的信', 'méi xiěwán de xìn', 'lá thư viết dở'], lines: [
        ['“当年我一个字也写不出来，几乎绝望。”', '“Dāngnián wǒ yí gè zì yě xiě bu chūlái, jīhū juéwàng.”', '“Năm ấy tôi không viết nổi một chữ, gần như tuyệt vọng.”'],
        ['“是一位陌生读者的来信拉了我一把。如今，轮到我了。”', '“Shì yí wèi mòshēng dúzhě de láixìn lāle wǒ yì bǎ. Rújīn, lúndào wǒ le.”', '“Chính lá thư của một độc giả xa lạ đã kéo tôi dậy. Giờ thì đến lượt tôi.”']
      ] }
    ],
    suspects: [
      { key: 'eagle', emoji: '🦅', name: ['高馆长', 'Gāo guǎnzhǎng', 'Giám đốc Cao'], says: [
        ['旧目录卡早就不用了，现在都靠电脑查书。', 'Jiù mùlùkǎ zǎo jiù bú yòng le, xiànzài dōu kào diànnǎo chá shū.', 'Thẻ mục lục cũ bỏ từ lâu rồi, giờ tra sách đều dùng máy tính.'],
        ['三十年前，我是个爱给作家写信的穷学生。', 'Sānshí nián qián, wǒ shì gè ài gěi zuòjiā xiě xìn de qióng xuéshēng.', 'Ba mươi năm trước, tôi là một cậu sinh viên nghèo thích viết thư cho nhà văn.'],
        ['当了馆长以后，我忙得一封信也没写过。', 'Dāngle guǎnzhǎng yǐhòu, wǒ máng de yì fēng xìn yě méi xiěguo.', 'Từ khi làm giám đốc, tôi bận đến mức chưa viết nổi lá thư nào.']
      ] },
      { key: 'swan', emoji: '🦢', name: ['白奶奶', 'Bái nǎinai', 'Bà Bạch, lao công'], says: [
        ['我就是个扫地的，这辈子没写过什么文章。', 'Wǒ jiùshì gè sǎodì de, zhè bèizi méi xiěguo shénme wénzhāng.', 'Tôi chỉ là người quét dọn, đời này đã viết bài vở gì đâu.'],
        ['每天闭馆以后，我都要把书摆整齐。', 'Měi tiān bìguǎn yǐhòu, wǒ dōu yào bǎ shū bǎi zhěngqí.', 'Ngày nào đóng cửa xong tôi cũng phải xếp sách cho ngay ngắn.'],
        ['旧目录卡？我见都没见过。', 'Jiù mùlùkǎ? Wǒ jiàn dōu méi jiànguo.', 'Thẻ mục lục cũ à? Tôi thấy còn chưa thấy bao giờ.']
      ] },
      { key: 'cat', emoji: '🐱', name: ['苗苗', 'Miáomiáo', 'Miêu Miêu, sinh viên'], says: [
        ['考研失败那天，我在书里读到一封匿名信。', 'Kǎoyán shībài nà tiān, wǒ zài shū li dúdào yì fēng nìmíngxìn.', 'Hôm thi trượt cao học, em đọc được một lá thư nặc danh trong sách.'],
        ['我把那封信读了几十遍，后来就振作起来了。', 'Wǒ bǎ nà fēng xìn dúle jǐshí biàn, hòulái jiù zhènzuò qǐlái le.', 'Em đọc lá thư ấy mấy chục lần, rồi phấn chấn trở lại.'],
        ['我去年才搬到这座城市。', 'Wǒ qùnián cái bāndào zhè zuò chéngshì.', 'Năm ngoái em mới chuyển đến thành phố này.']
      ] }
    ],
    lies: [
      { suspect: 'swan', say: 0, clues: ['newspaper'], reply: ['这张报纸……居然还有人留着。', 'Zhè zhāng bàozhǐ… jūrán hái yǒu rén liúzhe.', 'Tờ báo này… không ngờ vẫn còn người giữ.'] },
      { suspect: 'swan', say: 2, clues: ['register', 'notice'], reply: ['哎呀，签名的习惯，写了一辈子也改不掉。', 'Āiyā, qiānmíng de xíguàn, xiěle yíbèizi yě gǎi bu diào.', 'Ôi chao, cái thói quen ký tên, viết cả đời rồi không bỏ được.'] }
    ],
    solve: [
      { q: ['第三张卡片应该是什么字？', 'Dì sān zhāng kǎpiàn yīnggāi shì shénme zì?', 'Tấm thẻ thứ ba phải là chữ gì?'], clue: 'cards', options: [['心：合起来是“想”', 'xīn: hé qǐlái shì “xiǎng”', 'tâm: ghép lại thành chữ “nghĩ, nhớ”'], ['雨：合起来是“霜”', 'yǔ: hé qǐlái shì “shuāng”', 'vũ: ghép lại thành chữ “sương”'], ['竹：合起来是“箱”', 'zhú: hé qǐlái shì “xiāng”', 'trúc: ghép lại thành chữ “hòm”']] },
      { q: ['无名氏究竟是谁？', 'Wúmíngshì jiūjìng shì shéi?', 'Vô Danh Thị rốt cuộc là ai?'], clue: 'register', options: [['白奶奶', 'Bái nǎinai', 'Bà Bạch'], ['高馆长', 'Gāo guǎnzhǎng', 'Giám đốc Cao'], ['苗苗', 'Miáomiáo', 'Miêu Miêu']] },
      { q: ['她为什么坚持写匿名信？', 'Tā wèishénme jiānchí xiě nìmíngxìn?', 'Vì sao bà cứ bền bỉ viết thư nặc danh?'], clue: 'letter', options: [['想把当年得到的鼓励传下去', 'xiǎng bǎ dāngnián dédào de gǔlì chuán xiàqù', 'muốn truyền tiếp lời động viên từng nhận năm xưa'], ['想重新成为有名的作家', 'xiǎng chóngxīn chéngwéi yǒumíng de zuòjiā', 'muốn nổi tiếng trở lại'], ['想让馆长给自己涨工资', 'xiǎng ràng guǎnzhǎng gěi zìjǐ zhǎng gōngzī', 'muốn giám đốc tăng lương cho mình']] }
    ],
    truth: [
      ['木、目、心，合起来就是“想”。她每天都在想着读者。', 'Mù, mù, xīn, hé qǐlái jiùshì “xiǎng”. Tā měi tiān dōu zài xiǎngzhe dúzhě.', 'Mộc, mục, tâm ghép lại chính là chữ “nghĩ, nhớ”. Ngày nào bà cũng nghĩ đến độc giả.'],
      ['停笔三十年的白羽，原来一直在图书馆里写作。', 'Tíngbǐ sānshí nián de Bái Yǔ, yuánlái yìzhí zài túshūguǎn li xiězuò.', 'Bạch Vũ gác bút ba mươi năm, hóa ra vẫn luôn viết ngay trong thư viện.'],
      ['高馆长忽然红了眼眶：“当年那封信，是我写的。”', 'Gāo guǎnzhǎng hūrán hóngle yǎnkuàng: “Dāngnián nà fēng xìn, shì wǒ xiě de.”', 'Giám đốc Cao bỗng đỏ hoe mắt: “Lá thư năm ấy là tôi viết.”'],
      ['一份善意走了三十年，终于回到了寄信人的身边。', 'Yí fèn shànyì zǒule sānshí nián, zhōngyú huídàole jìxìnrén de shēnbiān.', 'Một tấm lòng tốt đi suốt ba mươi năm, cuối cùng đã trở về bên người gửi.']
    ],
    card: '心'
  }
]

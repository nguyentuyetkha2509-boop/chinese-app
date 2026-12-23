// Khu nha Anh Trang. Luat soan ghi o dau cases.js.
// Nhan vat bi an la 灯下人: the viet but chi, thom mui que hoa. Nam the dau ghep thanh 天台有灯光, dan toi vu cuoi.
// Manh moi ve ong rai o vu 3 (ong Rua o tang bay, uong tra que hoa) va vu 5 (ban ve cu cung viet but chi).
export const CASES_A = [
  {
    key: 'home-area', level: 'HSK3', emoji: '📐', room: 'bedroom',
    title: ['会变小的房子', 'Huì biànxiǎo de fángzi', 'Căn hộ biết co lại'],
    intro: [
      ['月光小区有一套房子要卖，小鹿想买。', 'Yuèguāng Xiǎoqū yǒu yí tào fángzi yào mài, Xiǎolù xiǎng mǎi.', 'Khu Ánh Trăng có một căn hộ cần bán, Hươu nhỏ muốn mua.'],
      ['广告上写着：“套内面积一百平方米！”', 'Guǎnggào shang xiězhe: “Tàonèi miànjī yìbǎi píngfāngmǐ!”', 'Tin rao ghi: “Diện tích trong căn hộ 100 mét vuông!”'],
      ['可是小鹿一进门就觉得不对：房子太小了。', 'Kěshì Xiǎolù yí jìn mén jiù juéde bú duì: fángzi tài xiǎo le.', 'Nhưng vừa bước vào cửa Hươu nhỏ đã thấy sai sai: nhà nhỏ quá.'],
      ['少了的面积去哪儿了？', 'Shǎole de miànjī qù nǎr le?', 'Phần diện tích bị thiếu đi đâu mất rồi?']
    ],
    clues: [
      { key: 'tiles', emoji: '🧱', name: ['地上的地砖', 'dìshang de dìzhuān', 'gạch lát sàn'], lines: [
        ['一块地砖是一平方米，家里一共有七十四块。', 'Yí kuài dìzhuān shì yì píngfāngmǐ, jiā li yígòng yǒu qīshísì kuài.', 'Mỗi viên gạch là một mét vuông, cả nhà có bảy mươi tư viên.'],
        ['加上墙，也就八十平方米左右。', 'Jiāshàng qiáng, yě jiù bāshí píngfāngmǐ zuǒyòu.', 'Tính thêm tường thì cũng chỉ khoảng tám mươi mét vuông.']
      ] },
      { key: 'deed', emoji: '📕', name: ['房产证', 'fángchǎnzhèng', 'sổ nhà'], lines: [
        ['建筑面积：一百平方米。', 'Jiànzhù miànjī: yìbǎi píngfāngmǐ.', 'Diện tích xây dựng (gồm cả phần chung phân bổ): một trăm mét vuông.'],
        ['其中，楼梯、电梯等公摊面积：二十平方米。', 'Qízhōng, lóutī, diàntī děng gōngtān miànjī: èrshí píngfāngmǐ.', 'Trong đó, diện tích chung phân bổ như cầu thang, thang máy: hai mươi mét vuông.']
      ] },
      { key: 'mail', emoji: '📧', name: ['电子邮件', 'diànzǐ yóujiàn', 'thư điện tử'], lines: [
        ['九点，猫小姐写给河马先生：“套内面积八十平方米。”', 'Jiǔ diǎn, Māo xiǎojiě xiě gěi Hémǎ xiānsheng: “Tàonèi miànjī bāshí píngfāngmǐ.”', 'Chín giờ, cô Mèo viết cho ông Hà Mã: “Diện tích trong căn hộ 80 mét vuông.”'],
        ['十点，河马先生写给广告公司：“套内面积一百平方米。”', 'Shí diǎn, Hémǎ xiānsheng xiě gěi guǎnggào gōngsī: “Tàonèi miànjī yìbǎi píngfāngmǐ.”', 'Mười giờ, ông Hà Mã viết cho công ty quảng cáo: “Diện tích trong căn hộ 100 mét vuông.”']
      ] },
      { key: 'ruler', emoji: '📏', name: ['断了的尺子', 'duànle de chǐzi', 'cây thước gãy'], lines: [
        ['这是羊师傅的尺子，前面少了十厘米。', 'Zhè shì Yáng shīfu de chǐzi, qiánmiàn shǎole shí límǐ.', 'Đây là thước của bác thợ Dê, phần đầu mất mười xăng-ti-mét.'],
        ['上面贴着一张纸：“昨天掉在地上，坏了。”', 'Shàngmiàn tiēzhe yì zhāng zhǐ: “Zuótiān diào zài dìshang, huài le.”', 'Trên thước dán mẩu giấy: “Hôm qua rơi xuống đất, hỏng rồi.”']
      ] },
      { key: 'note', emoji: '📓', name: ['河马的笔记本', 'Hémǎ de bǐjìběn', 'sổ tay của Hà Mã'], lines: [
        ['“回老家的河边开饭馆，还差一百二十万。”', '“Huí lǎojiā de hé biān kāi fànguǎn, hái chà yìbǎi èrshí wàn.”', '“Về bờ sông quê mở quán ăn, còn thiếu một triệu hai trăm nghìn tệ.”'],
        ['“一平方米六万，多写二十平方米就够了！”', '“Yì píngfāngmǐ liùwàn, duō xiě èrshí píngfāngmǐ jiù gòu le!”', '“Một mét vuông sáu mươi nghìn, ghi thêm hai mươi mét vuông là đủ!”']
      ] }
    ],
    suspects: [
      { key: 'cat', emoji: '🐱', name: ['猫小姐', 'Māo xiǎojiě', 'Cô Mèo, môi giới'], says: [
        ['我当中介才三个月，这是我卖的第一套房子。', 'Wǒ dāng zhōngjiè cái sān gè yuè, zhè shì wǒ mài de dì yī tào fángzi.', 'Tôi mới làm môi giới ba tháng, đây là căn đầu tiên tôi bán.'],
        ['我写的明明是八十平方米。', 'Wǒ xiě de míngmíng shì bāshí píngfāngmǐ.', 'Rõ ràng tôi viết là tám mươi mét vuông mà.'],
        ['客人都说我是骗子，我昨天哭了一晚上。', 'Kèren dōu shuō wǒ shì piànzi, wǒ zuótiān kūle yì wǎnshang.', 'Khách ai cũng bảo tôi lừa đảo, hôm qua tôi khóc cả tối.']
      ] },
      { key: 'goat', emoji: '🐐', name: ['羊师傅', 'Yáng shīfu', 'Bác Dê, thợ đo nhà'], says: [
        ['这套房子是我上个月量的。', 'Zhè tào fángzi shì wǒ shàng gè yuè liáng de.', 'Căn này tôi đo hồi tháng trước.'],
        ['那时候，我的尺子还是好的。', 'Nà shíhou, wǒ de chǐzi hái shì hǎo de.', 'Lúc đó thước của tôi vẫn còn tốt.'],
        ['我量了三次，每次都是八十平方米。', 'Wǒ liángle sān cì, měi cì dōu shì bāshí píngfāngmǐ.', 'Tôi đo ba lần, lần nào cũng ra tám mươi mét vuông.']
      ] },
      { key: 'hippo', emoji: '🦛', name: ['河马先生', 'Hémǎ xiānsheng', 'Ông Hà Mã, chủ nhà'], says: [
        ['我的身体大，所以房子看起来小，哈哈！', 'Wǒ de shēntǐ dà, suǒyǐ fángzi kàn qǐlái xiǎo, hāhā!', 'Tại người tôi to nên nhà trông mới nhỏ đấy, ha ha!'],
        ['放心吧，套内面积真的有一百平方米。', 'Fàngxīn ba, tàonèi miànjī zhēn de yǒu yìbǎi píngfāngmǐ.', 'Yên tâm đi, diện tích trong căn hộ đúng là một trăm mét vuông.'],
        ['广告是猫小姐写的，我一个字都没改。', 'Guǎnggào shì Māo xiǎojiě xiě de, wǒ yí gè zì dōu méi gǎi.', 'Tin rao là cô Mèo viết, tôi không sửa một chữ nào.']
      ] }
    ],
    lies: [
      { suspect: 'hippo', say: 1, clues: ['deed', 'tiles', 'mail', 'note'], reply: ['公摊面积……也算我的面积嘛！不算吗？', 'Gōngtān miànjī… yě suàn wǒ de miànjī ma! Bú suàn ma?', 'Diện tích chung… cũng tính là của tôi mà! Không tính à?'] },
      { suspect: 'hippo', say: 2, clues: ['mail', 'note'], reply: ['我只改了一个小小的数字……', 'Wǒ zhǐ gǎile yí gè xiǎoxiǎo de shùzì…', 'Tôi chỉ sửa có một con số nhỏ xíu thôi…'] }
    ],
    solve: [
      { q: ['套内面积到底是多少？', 'Tàonèi miànjī dàodǐ shì duōshao?', 'Diện tích trong căn hộ rốt cuộc là bao nhiêu?'], clue: 'deed', options: [['八十平方米', 'bāshí píngfāngmǐ', 'tám mươi mét vuông'], ['一百平方米', 'yìbǎi píngfāngmǐ', 'một trăm mét vuông'], ['一百二十平方米', 'yìbǎi èrshí píngfāngmǐ', 'một trăm hai mươi mét vuông']] },
      { q: ['是谁改了广告上的数字？', 'Shì shéi gǎile guǎnggào shang de shùzì?', 'Ai đã sửa con số trên tin rao?'], clue: 'mail', options: [['河马先生', 'Hémǎ xiānsheng', 'Ông Hà Mã'], ['猫小姐', 'Māo xiǎojiě', 'Cô Mèo'], ['羊师傅', 'Yáng shīfu', 'Bác Dê']] },
      { q: ['他为什么这样做？', 'Tā wèishénme zhèyàng zuò?', 'Vì sao ông ấy làm vậy?'], clue: 'note', options: [['想多卖点儿钱，回老家开饭馆', 'xiǎng duō mài diǎnr qián, huí lǎojiā kāi fànguǎn', 'muốn bán thêm được tiền để về quê mở quán ăn'], ['想让猫小姐没有工作', 'xiǎng ràng Māo xiǎojiě méiyǒu gōngzuò', 'muốn cô Mèo mất việc'], ['不想把房子卖出去', 'bù xiǎng bǎ fángzi mài chūqù', 'không muốn bán được nhà']] }
    ],
    truth: [
      ['一百平方米是建筑面积，里面还有二十平方米公摊。', 'Yìbǎi píngfāngmǐ shì jiànzhù miànjī, lǐmiàn hái yǒu èrshí píngfāngmǐ gōngtān.', 'Một trăm mét vuông là diện tích xây dựng, trong đó có hai mươi mét vuông là phần chung.'],
      ['河马先生道了歉，把广告改了回来。', 'Hémǎ xiānsheng dàole qiàn, bǎ guǎnggào gǎile huílái.', 'Ông Hà Mã xin lỗi và sửa lại tin rao.'],
      ['小鹿还是买了，她说：“小一点儿，打扫起来更快！”', 'Xiǎolù háishi mǎi le, tā shuō: “Xiǎo yìdiǎnr, dǎsǎo qǐlái gèng kuài!”', 'Hươu nhỏ vẫn mua, cô nói: “Nhỏ một chút, dọn dẹp càng nhanh!”'],
      ['门后面的地上有一张卡片，字是铅笔写的，还有桂花香。', 'Mén hòumiàn de dìshang yǒu yì zhāng kǎpiàn, zì shì qiānbǐ xiě de, hái yǒu guìhuā xiāng.', 'Trên sàn sau cánh cửa có một tấm thẻ, chữ viết bằng bút chì, còn thoảng hương hoa quế.']
    ],
    card: '天'
  },
  {
    key: 'home-owner', level: 'HSK3', emoji: '🔑', room: 'garden',
    title: ['两个房主', 'Liǎng gè fángzhǔ', 'Hai ông chủ nhà'],
    intro: [
      ['猫小姐带客人去看五号楼三〇二。', 'Māo xiǎojiě dài kèren qù kàn wǔ hào lóu sān líng èr.', 'Cô Mèo dẫn khách đi xem căn 302, tòa số 5.'],
      ['企鹅先生说：“我是房主！”', 'Qǐ’é xiānsheng shuō: “Wǒ shì fángzhǔ!”', 'Ông Cánh Cụt nói: “Tôi là chủ nhà!”'],
      ['鸭先生跑过来说：“不对，我才是房主！”', 'Yā xiānsheng pǎo guòlái shuō: “Bú duì, wǒ cái shì fángzhǔ!”', 'Ông Vịt chạy tới nói: “Không phải, tôi mới là chủ nhà!”'],
      ['两个人吵了起来，只有一位老奶奶在安静地浇花。', 'Liǎng gè rén chǎole qǐlái, zhǐyǒu yí wèi lǎo nǎinai zài ānjìng de jiāo huā.', 'Hai người cãi nhau ầm lên, chỉ có một bà cụ lặng lẽ tưới hoa.']
    ],
    clues: [
      { key: 'metro', emoji: '🚇', name: ['地铁站的牌子', 'dìtiězhàn de páizi', 'biển ở ga tàu điện ngầm'], lines: [
        ['月光路站，二〇一九年开始使用。', 'Yuèguāng Lù Zhàn, èr líng yī jiǔ nián kāishǐ shǐyòng.', 'Ga đường Ánh Trăng, bắt đầu hoạt động từ năm 2019.'],
        ['以前，这附近只有公共汽车。', 'Yǐqián, zhè fùjìn zhǐyǒu gōnggòng qìchē.', 'Trước đây quanh khu này chỉ có xe buýt.']
      ] },
      { key: 'wall', emoji: '📏', name: ['墙上的线', 'qiáng shang de xiàn', 'những vạch trên tường 302'], lines: [
        ['三〇二的墙上画着孩子长高的线，写着“小松果”。', 'Sān líng èr de qiáng shang huàzhe háizi zhǎnggāo de xiàn, xiězhe “Xiǎosōngguǒ”.', 'Trên tường căn 302 có những vạch đo chiều cao của trẻ con, ghi tên “Thông Nhỏ”.'],
        ['第一条是二〇〇九年，最后一条是二〇二〇年。', 'Dì yī tiáo shì èr líng líng jiǔ nián, zuìhòu yì tiáo shì èr líng èr líng nián.', 'Vạch đầu tiên là năm 2009, vạch cuối cùng là năm 2020.']
      ] },
      { key: 'lease', emoji: '📄', name: ['租房合同', 'zūfáng hétong', 'hợp đồng thuê nhà'], lines: [
        ['五号楼三〇二，租客：企鹅先生，二〇二一年到二〇二三年。', 'Wǔ hào lóu sān líng èr, zūkè: Qǐ’é xiānsheng, èr líng èr yī nián dào èr líng èr sān nián.', 'Căn 302 tòa số 5, người thuê: ông Cánh Cụt, từ năm 2021 đến năm 2023.'],
        ['房东的签名只有一个字：“松”。', 'Fángdōng de qiānmíng zhǐ yǒu yí gè zì: “Sōng”.', 'Chữ ký của chủ cho thuê chỉ có một chữ: “Tùng”.']
      ] },
      { key: 'deed', emoji: '📕', name: ['鸭先生的房产证', 'Yā xiānsheng de fángchǎnzhèng', 'sổ nhà của ông Vịt'], lines: [
        ['房主：鸭先生。', 'Fángzhǔ: Yā xiānsheng.', 'Chủ nhà: ông Vịt.'],
        ['地址：月光小区六号楼三〇二。', 'Dìzhǐ: Yuèguāng Xiǎoqū liù hào lóu sān líng èr.', 'Địa chỉ: căn 302, tòa số 6, khu Ánh Trăng.']
      ] },
      { key: 'chat', emoji: '📱', name: ['客人的手机', 'kèren de shǒujī', 'điện thoại của khách'], lines: [
        ['企鹅先生：“请今天就付三万块定金。”', 'Qǐ’é xiānsheng: “Qǐng jīntiān jiù fù sānwàn kuài dìngjīn.”', 'Ông Cánh Cụt: “Xin trả ba mươi nghìn tệ tiền cọc ngay hôm nay.”'],
        ['“快一点儿，去南极的机票明天就要涨价了！”', '“Kuài yìdiǎnr, qù Nánjí de jīpiào míngtiān jiù yào zhǎngjià le!”', '“Nhanh lên, vé máy bay đi Nam Cực mai là tăng giá rồi!”']
      ] }
    ],
    suspects: [
      { key: 'penguin', emoji: '🐧', name: ['企鹅先生', 'Qǐ’é xiānsheng', 'Ông Cánh Cụt'], says: [
        ['上海的夏天太热了，我每天都抱着冰箱睡觉。', 'Shànghǎi de xiàtiān tài rè le, wǒ měi tiān dōu bàozhe bīngxiāng shuìjiào.', 'Mùa hè Thượng Hải nóng quá, ngày nào tôi cũng ôm tủ lạnh ngủ.'],
        ['二〇一〇年我就买了这套房子，一直自己住。', 'Èr líng yī líng nián wǒ jiù mǎile zhè tào fángzi, yìzhí zìjǐ zhù.', 'Tôi mua căn này từ năm 2010, vẫn tự ở suốt.'],
        ['那一年，我天天从月光路站坐地铁上班。', 'Nà yì nián, wǒ tiāntiān cóng Yuèguāng Lù Zhàn zuò dìtiě shàngbān.', 'Năm đó ngày nào tôi cũng đi làm bằng tàu điện ngầm từ ga đường Ánh Trăng.']
      ] },
      { key: 'duck', emoji: '🦆', name: ['鸭先生', 'Yā xiānsheng', 'Ông Vịt'], says: [
        ['我有房产证，上面写着“三〇二”！', 'Wǒ yǒu fángchǎnzhèng, shàngmiàn xiězhe “sān líng èr”!', 'Tôi có sổ nhà, trên đó ghi “302”!'],
        ['我刚从外地来，今天第一次进这个小区。', 'Wǒ gāng cóng wàidì lái, jīntiān dì yī cì jìn zhège xiǎoqū.', 'Tôi vừa từ tỉnh khác đến, hôm nay mới vào khu này lần đầu.'],
        ['这儿的楼都一样，我找了半个小时！', 'Zhèr de lóu dōu yíyàng, wǒ zhǎole bàn gè xiǎoshí!', 'Tòa nào ở đây cũng giống nhau, tôi tìm mất nửa tiếng!']
      ] },
      { key: 'squirrel', emoji: '🐿️', name: ['松奶奶', 'Sōng nǎinai', 'Bà Sóc'], says: [
        ['我每个星期都来给花浇水。', 'Wǒ měi gè xīngqī dōu lái gěi huā jiāo shuǐ.', 'Tuần nào bà cũng đến tưới hoa.'],
        ['小松果是我的孙子，现在上大学了。', 'Xiǎosōngguǒ shì wǒ de sūnzi, xiànzài shàng dàxué le.', 'Thông Nhỏ là cháu nội bà, giờ vào đại học rồi.'],
        ['你们吵了半天，可是没有人问我啊。', 'Nǐmen chǎole bàntiān, kěshì méiyǒu rén wèn wǒ a.', 'Các cháu cãi nhau cả buổi, mà có ai hỏi bà đâu.']
      ] }
    ],
    lies: [
      { suspect: 'penguin', say: 1, clues: ['lease', 'wall'], reply: ['我……我租过，也算住过嘛！', 'Wǒ… wǒ zūguo, yě suàn zhùguo ma!', 'Tôi… tôi từng thuê, thì cũng tính là từng ở mà!'] },
      { suspect: 'penguin', say: 2, clues: ['metro'], reply: ['那时候还没有地铁？哎呀，热得我脑子坏了！', 'Nà shíhou hái méiyǒu dìtiě? Āiyā, rè de wǒ nǎozi huài le!', 'Hồi đó chưa có tàu điện ngầm à? Ôi trời, nóng quá nên đầu óc tôi hỏng rồi!'] }
    ],
    solve: [
      { q: ['五号楼三〇二真正的房主是谁？', 'Wǔ hào lóu sān líng èr zhēnzhèng de fángzhǔ shì shéi?', 'Chủ thật của căn 302 tòa số 5 là ai?'], clue: 'lease', options: [['松奶奶', 'Sōng nǎinai', 'Bà Sóc'], ['鸭先生', 'Yā xiānsheng', 'Ông Vịt'], ['企鹅先生', 'Qǐ’é xiānsheng', 'Ông Cánh Cụt']] },
      { q: ['鸭先生是怎么回事？', 'Yā xiānsheng shì zěnme huí shì?', 'Còn ông Vịt thì sao?'], clue: 'deed', options: [['他走错楼了', 'tā zǒucuò lóu le', 'ông ấy đi nhầm tòa nhà'], ['他的房产证是假的', 'tā de fángchǎnzhèng shì jiǎ de', 'sổ nhà của ông ấy là giả'], ['他是企鹅先生的朋友', 'tā shì Qǐ’é xiānsheng de péngyou', 'ông ấy là bạn của ông Cánh Cụt']] },
      { q: ['企鹅先生为什么要骗定金？', 'Qǐ’é xiānsheng wèishénme yào piàn dìngjīn?', 'Vì sao ông Cánh Cụt muốn lừa tiền cọc?'], clue: 'chat', options: [['想买机票去南极', 'xiǎng mǎi jīpiào qù Nánjí', 'muốn mua vé máy bay đi Nam Cực'], ['想买一个大冰箱', 'xiǎng mǎi yí gè dà bīngxiāng', 'muốn mua một cái tủ lạnh to'], ['想租六号楼的房子', 'xiǎng zū liù hào lóu de fángzi', 'muốn thuê nhà ở tòa số 6']] }
    ],
    truth: [
      ['松奶奶才是房主，她根本没想过卖房！', 'Sōng nǎinai cái shì fángzhǔ, tā gēnběn méi xiǎngguo mài fáng!', 'Bà Sóc mới là chủ nhà, bà chưa hề nghĩ đến chuyện bán!'],
      ['企鹅先生以前是租客，搬走的时候没还钥匙。', 'Qǐ’é xiānsheng yǐqián shì zūkè, bānzǒu de shíhou méi huán yàoshi.', 'Ông Cánh Cụt trước đây là người thuê, lúc dọn đi không trả chìa khóa.'],
      ['他只是太想家了。大家帮他在冰场找了一份工作。', 'Tā zhǐshì tài xiǎng jiā le. Dàjiā bāng tā zài bīngchǎng zhǎole yí fèn gōngzuò.', 'Ông ấy chỉ là quá nhớ nhà. Mọi người giúp ông tìm được một việc ở sân băng.'],
      ['花盆下面又有一张铅笔写的卡片，后面写着“灯下人”。', 'Huāpén xiàmiàn yòu yǒu yì zhāng qiānbǐ xiě de kǎpiàn, hòumiàn xiězhe “Dēngxiàrén”.', 'Dưới chậu hoa lại có một tấm thẻ viết bút chì, mặt sau ghi “Người Dưới Đèn”.']
    ],
    card: '台'
  },
  {
    key: 'home-leak', level: 'HSK3', emoji: '💧', room: 'kitchen',
    title: ['四楼在下雨', 'Sì lóu zài xià yǔ', 'Trời mưa ở tầng bốn'],
    intro: [
      ['五月八号，天气很好，可是兔老师家在“下雨”！', 'Wǔyuè bā hào, tiānqì hěn hǎo, kěshì Tù lǎoshī jiā zài “xià yǔ”!', 'Mùng tám tháng năm, trời rất đẹp, nhưng nhà cô giáo Thỏ lại đang “mưa”!'],
      ['她住在四楼，水从天花板上一滴一滴掉下来。', 'Tā zhù zài sì lóu, shuǐ cóng tiānhuābǎn shang yì dī yì dī diào xiàlái.', 'Cô ở tầng bốn, nước cứ từng giọt từng giọt rơi từ trần nhà xuống.'],
      ['楼上有三家人，都说和自己没关系。', 'Lóushàng yǒu sān jiā rén, dōu shuō hé zìjǐ méi guānxi.', 'Tầng trên có ba nhà, nhà nào cũng nói không liên quan đến mình.'],
      ['水到底是从谁家来的？', 'Shuǐ dàodǐ shì cóng shéi jiā lái de?', 'Rốt cuộc nước từ nhà ai chảy xuống?']
    ],
    clues: [
      { key: 'meter', emoji: '🔢', name: ['水表记录', 'shuǐbiǎo jìlù', 'số ghi đồng hồ nước'], lines: [
        ['五月一号到七号：五楼五吨，六楼十五吨，七楼一吨。', 'Wǔyuè yī hào dào qī hào: wǔ lóu wǔ dūn, liù lóu shíwǔ dūn, qī lóu yì dūn.', 'Từ mùng một đến mùng bảy tháng năm: tầng năm 5 khối, tầng sáu 15 khối, tầng bảy 1 khối.'],
        ['一般的家庭，一个月才用十吨左右。', 'Yìbān de jiātíng, yí gè yuè cái yòng shí dūn zuǒyòu.', 'Gia đình bình thường một tháng mới dùng khoảng mười khối.']
      ] },
      { key: 'ceiling', emoji: '💦', name: ['五楼的天花板', 'wǔ lóu de tiānhuābǎn', 'trần nhà tầng năm'], lines: [
        ['五楼的天花板也是湿的。', 'Wǔ lóu de tiānhuābǎn yě shì shī de.', 'Trần nhà tầng năm cũng ướt.'],
        ['水先流到五楼，再流到四楼。', 'Shuǐ xiān liúdào wǔ lóu, zài liúdào sì lóu.', 'Nước chảy xuống tầng năm trước, rồi mới xuống tầng bốn.']
      ] },
      { key: 'pipe', emoji: '🔧', name: ['修理单', 'xiūlǐdān', 'phiếu sửa chữa'], lines: [
        ['四月三十号，五楼换了新水管。', 'Sìyuè sānshí hào, wǔ lóu huànle xīn shuǐguǎn.', 'Ngày ba mươi tháng tư, tầng năm đã thay ống nước mới.'],
        ['今天又检查了一次，水管没有问题。', 'Jīntiān yòu jiǎnchále yí cì, shuǐguǎn méiyǒu wèntí.', 'Hôm nay đã kiểm tra lại, ống nước không có vấn đề gì.']
      ] },
      { key: 'parcel', emoji: '📦', name: ['快递单', 'kuàidìdān', 'phiếu giao hàng'], lines: [
        ['大水池，三米长。送到六楼，水獭先生家。', 'Dà shuǐchí, sān mǐ cháng. Sòngdào liù lóu, Shuǐtǎ xiānsheng jiā.', 'Bể nước lớn, dài ba mét. Giao đến tầng sáu, nhà anh Rái Cá.'],
        ['五月三号晚上，水獭先生自己在家收的。', 'Wǔyuè sān hào wǎnshang, Shuǐtǎ xiānsheng zìjǐ zài jiā shōu de.', 'Tối mùng ba tháng năm, anh Rái Cá tự nhận hàng tại nhà.']
      ] },
      { key: 'letter', emoji: '💌', name: ['没寄出的信', 'méi jìchū de xìn', 'lá thư chưa gửi'], lines: [
        ['“妈妈，我很想老家的那条河。”', '“Māma, wǒ hěn xiǎng lǎojiā de nà tiáo hé.”', '“Mẹ ơi, con nhớ con sông ở quê mình lắm.”'],
        ['“在水里我才睡得着。您的儿子，小水獭。”', '“Zài shuǐ li wǒ cái shuì de zháo. Nín de érzi, Xiǎoshuǐtǎ.”', '“Ở trong nước con mới ngủ được. Con trai của mẹ, Rái Cá nhỏ.”']
      ] }
    ],
    suspects: [
      { key: 'elephant', emoji: '🐘', name: ['象先生', 'Xiàng xiānsheng', 'Ông Voi, tầng năm'], says: [
        ['我用鼻子洗澡，有时候水会跑到地上。', 'Wǒ yòng bízi xǐzǎo, yǒu shíhou shuǐ huì pǎodào dìshang.', 'Tôi tắm bằng vòi, thỉnh thoảng nước có bắn ra sàn.'],
        ['可是我家刚换了新水管。', 'Kěshì wǒ jiā gāng huànle xīn shuǐguǎn.', 'Nhưng nhà tôi vừa thay ống nước mới.'],
        ['我家的天花板也在滴水，我还以为是空调呢。', 'Wǒ jiā de tiānhuābǎn yě zài dī shuǐ, wǒ hái yǐwéi shì kōngtiáo ne.', 'Trần nhà tôi cũng nhỏ nước, tôi còn tưởng là do điều hòa.']
      ] },
      { key: 'otter', emoji: '🦦', name: ['水獭先生', 'Shuǐtǎ xiānsheng', 'Anh Rái Cá, tầng sáu'], says: [
        ['我是游泳老师，孩子们都很喜欢我。', 'Wǒ shì yóuyǒng lǎoshī, háizimen dōu hěn xǐhuan wǒ.', 'Tôi là thầy dạy bơi, bọn trẻ đứa nào cũng thích tôi.'],
        ['五月一号到七号我去北京了，家里没有人。', 'Wǔyuè yī hào dào qī hào wǒ qù Běijīng le, jiā li méiyǒu rén.', 'Từ mùng một đến mùng bảy tháng năm tôi đi Bắc Kinh, trong nhà không có ai.'],
        ['漏水？一定是五楼的水管坏了！', 'Lòushuǐ? Yídìng shì wǔ lóu de shuǐguǎn huài le!', 'Rò nước à? Chắc chắn là ống nước tầng năm hỏng rồi!']
      ] },
      { key: 'turtle', emoji: '🐢', name: ['龟大爷', 'Guī dàye', 'Ông Rùa, tầng bảy'], says: [
        ['我住在七楼，走楼梯回家要一个下午。', 'Wǒ zhù zài qī lóu, zǒu lóutī huí jiā yào yí gè xiàwǔ.', 'Ông ở tầng bảy, đi thang bộ về nhà mất cả buổi chiều.'],
        ['我用水很少，泡一杯桂花茶就够了。', 'Wǒ yòng shuǐ hěn shǎo, pào yì bēi guìhuāchá jiù gòu le.', 'Ông dùng ít nước lắm, pha một tách trà hoa quế là đủ.'],
        ['最近半夜，楼下好像有人在游泳。', 'Zuìjìn bànyè, lóuxià hǎoxiàng yǒu rén zài yóuyǒng.', 'Dạo này nửa đêm, dưới nhà hình như có người đang bơi.']
      ] }
    ],
    lies: [
      { suspect: 'otter', say: 1, clues: ['parcel', 'meter'], reply: ['没人在家，水表怎么会走……对，我没去北京。', 'Méi rén zài jiā, shuǐbiǎo zěnme huì zǒu… Duì, wǒ méi qù Běijīng.', 'Không ai ở nhà thì sao đồng hồ nước lại chạy… Đúng, tôi không đi Bắc Kinh.'] },
      { suspect: 'otter', say: 2, clues: ['pipe', 'ceiling'], reply: ['五楼的天花板也湿了？真对不起象先生……', 'Wǔ lóu de tiānhuābǎn yě shī le? Zhēn duìbuqǐ Xiàng xiānsheng…', 'Trần tầng năm cũng ướt à? Thật có lỗi với ông Voi quá…'] }
    ],
    solve: [
      { q: ['水是从哪儿来的？', 'Shuǐ shì cóng nǎr lái de?', 'Nước từ đâu ra?'], clue: 'parcel', options: [['六楼的大水池', 'liù lóu de dà shuǐchí', 'bể nước lớn ở tầng sáu'], ['五楼的旧水管', 'wǔ lóu de jiù shuǐguǎn', 'ống nước cũ ở tầng năm'], ['七楼的茶杯', 'qī lóu de chábēi', 'tách trà ở tầng bảy']] },
      { q: ['水獭先生为什么要在家放水池？', 'Shuǐtǎ xiānsheng wèishénme yào zài jiā fàng shuǐchí?', 'Vì sao anh Rái Cá lại đặt bể nước trong nhà?'], clue: 'letter', options: [['他想老家的河，在水里才睡得着', 'tā xiǎng lǎojiā de hé, zài shuǐ li cái shuì de zháo', 'anh nhớ con sông quê, ở trong nước mới ngủ được'], ['他想在家里教孩子游泳', 'tā xiǎng zài jiā li jiāo háizi yóuyǒng', 'anh muốn dạy trẻ con bơi ở nhà'], ['他想让兔老师搬走', 'tā xiǎng ràng Tù lǎoshī bānzǒu', 'anh muốn cô giáo Thỏ dọn đi']] }
    ],
    truth: [
      ['水獭先生每天晚上换水，在水池里睡觉。', 'Shuǐtǎ xiānsheng měi tiān wǎnshang huàn shuǐ, zài shuǐchí li shuìjiào.', 'Tối nào anh Rái Cá cũng thay nước rồi ngủ trong bể.'],
      ['水池漏了，他怕邻居生气，不敢说。', 'Shuǐchí lòu le, tā pà línjū shēngqì, bù gǎn shuō.', 'Bể bị rò, anh sợ hàng xóm giận nên không dám nói.'],
      ['他修好了兔老师的家，水池也搬到了花园，孩子们高兴极了！', 'Tā xiūhǎole Tù lǎoshī de jiā, shuǐchí yě bāndàole huāyuán, háizimen gāoxìng jí le!', 'Anh sửa lại nhà cho cô giáo Thỏ, bể nước cũng chuyển ra vườn, bọn trẻ vui ơi là vui!'],
      ['水池下面有第三张卡片，闻起来还是桂花香。', 'Shuǐchí xiàmiàn yǒu dì sān zhāng kǎpiàn, wén qǐlái hái shì guìhuā xiāng.', 'Dưới bể nước có tấm thẻ thứ ba, ngửi vẫn là hương hoa quế.']
    ],
    card: '有'
  },
  {
    key: 'home-view', level: 'HSK4', emoji: '🏞️', room: 'study',
    title: ['看不见江的江景房', 'Kàn bu jiàn jiāng de jiāngjǐngfáng', 'Căn hộ view sông không thấy sông'],
    intro: [
      ['八号楼三楼有一套房子要卖，广告上写着“江景房”。', 'Bā hào lóu sān lóu yǒu yí tào fángzi yào mài, guǎnggào shang xiězhe “jiāngjǐngfáng”.', 'Tầng ba tòa số 8 có một căn cần bán, tin rao ghi “căn hộ view sông”.'],
      ['照片真美：蓝蓝的江水，白白的小船。', 'Zhàopiàn zhēn měi: lánlán de jiāngshuǐ, báibái de xiǎochuán.', 'Ảnh đẹp thật: dòng sông xanh xanh, những con thuyền nhỏ trắng trắng.'],
      ['可是骆驼先生走到窗边，只看见了别人家的厨房！', 'Kěshì Luòtuo xiānsheng zǒudào chuāngbiān, zhǐ kànjiànle biéren jiā de chúfáng!', 'Nhưng ông Lạc Đà bước tới cửa sổ thì chỉ thấy bếp nhà người ta!'],
      ['照片里的江是从哪儿来的？', 'Zhàopiàn li de jiāng shì cóng nǎr lái de?', 'Con sông trong ảnh ở đâu ra?']
    ],
    clues: [
      { key: 'photo', emoji: '🖼️', name: ['广告照片', 'guǎnggào zhàopiàn', 'ảnh trên tin rao'], lines: [
        ['从窗户往下看，是对面楼的楼顶，再远一点儿就是江。', 'Cóng chuānghu wǎng xià kàn, shì duìmiàn lóu de lóudǐng, zài yuǎn yìdiǎnr jiù shì jiāng.', 'Từ cửa sổ nhìn xuống là nóc tòa nhà đối diện, xa hơn một chút là sông.'],
        ['十月八号下午四点拍的，玻璃上有个红红绿绿的影子。', 'Shíyuè bā hào xiàwǔ sì diǎn pāi de, bōli shang yǒu gè hónghóng lǜlǜ de yǐngzi.', 'Chụp lúc bốn giờ chiều mùng tám tháng mười, trên kính có một cái bóng xanh xanh đỏ đỏ.']
      ] },
      { key: 'window', emoji: '🪟', name: ['三楼的窗户', 'sān lóu de chuānghu', 'cửa sổ tầng ba'], lines: [
        ['对面的楼有十层，要抬头才看得见楼顶。', 'Duìmiàn de lóu yǒu shí céng, yào táitóu cái kàn de jiàn lóudǐng.', 'Tòa nhà đối diện có mười tầng, phải ngẩng đầu mới thấy nóc.'],
        ['江在那座楼的后面，全被挡住了。', 'Jiāng zài nà zuò lóu de hòumiàn, quán bèi dǎngzhù le.', 'Sông nằm sau tòa nhà đó, bị che hết rồi.']
      ] },
      { key: 'keys', emoji: '🔑', name: ['借钥匙的记录', 'jiè yàoshi de jìlù', 'sổ mượn chìa khóa'], lines: [
        ['十月六号，鹦鹉先生借了三楼的钥匙，当天就还了。', 'Shíyuè liù hào, Yīngwǔ xiānsheng jièle sān lóu de yàoshi, dàngtiān jiù huán le.', 'Mùng sáu tháng mười, anh Vẹt mượn chìa khóa tầng ba, trả ngay trong ngày.'],
        ['十月八号，没有人借过这把钥匙。', 'Shíyuè bā hào, méiyǒu rén jièguo zhè bǎ yàoshi.', 'Mùng tám tháng mười, không ai mượn chiếc chìa này.']
      ] },
      { key: 'list', emoji: '📋', name: ['八号楼的住户', 'bā hào lóu de zhùhù', 'danh sách cư dân tòa số 8'], lines: [
        ['三楼：考拉太太。', 'Sān lóu: Kǎolā tàitai.', 'Tầng ba: bà Koala.'],
        ['十五楼：长颈鹿小姐。十六楼：鹦鹉先生。', 'Shíwǔ lóu: Chángjǐnglù xiǎojiě. Shíliù lóu: Yīngwǔ xiānsheng.', 'Tầng mười lăm: cô Hươu Cao Cổ. Tầng mười sáu: anh Vẹt.']
      ] },
      { key: 'chat', emoji: '💬', name: ['鹦鹉的短信', 'Yīngwǔ de duǎnxìn', 'tin nhắn của Vẹt'], lines: [
        ['“糟糕！相机坏了，六号拍的照片全没了！”', '“Zāogāo! Xiàngjī huài le, liù hào pāi de zhàopiàn quán méi le!”', '“Chết rồi! Máy ảnh hỏng, ảnh chụp hôm mùng sáu mất sạch!”'],
        ['“我刚来一个星期，经理知道了，会不会不要我？”', '“Wǒ gāng lái yí gè xīngqī, jīnglǐ zhīdào le, huì bu huì bú yào wǒ?”', '“Mình mới vào làm một tuần, quản lý mà biết thì có đuổi mình không?”']
      ] }
    ],
    suspects: [
      { key: 'koala', emoji: '🐨', name: ['考拉太太', 'Kǎolā tàitai', 'Bà Koala, chủ nhà'], says: [
        ['我一天睡二十个小时，还没看过那个广告呢。', 'Wǒ yì tiān shuì èrshí gè xiǎoshí, hái méi kànguo nàge guǎnggào ne.', 'Tôi ngủ hai mươi tiếng một ngày, còn chưa xem tin rao đó.'],
        ['我的房子朝北，又安静又凉快，最适合睡觉。', 'Wǒ de fángzi cháo běi, yòu ānjìng yòu liángkuai, zuì shìhé shuìjiào.', 'Nhà tôi hướng bắc, vừa yên tĩnh vừa mát, ngủ là nhất.'],
        ['江？我住了八年，只见过对面的人炒菜。', 'Jiāng? Wǒ zhùle bā nián, zhǐ jiànguo duìmiàn de rén chǎocài.', 'Sông à? Tôi ở tám năm, chỉ thấy người đối diện xào rau.']
      ] },
      { key: 'giraffe', emoji: '🦒', name: ['长颈鹿小姐', 'Chángjǐnglù xiǎojiě', 'Cô Hươu Cao Cổ, hàng xóm'], says: [
        ['我家的窗户外面就是江，我每天都拍照片。', 'Wǒ jiā de chuānghu wàimiàn jiù shì jiāng, wǒ měi tiān dōu pāi zhàopiàn.', 'Ngoài cửa sổ nhà tôi là sông, ngày nào tôi cũng chụp ảnh.'],
        ['在三楼，我的脖子再长也看不见江。', 'Zài sān lóu, wǒ de bózi zài cháng yě kàn bu jiàn jiāng.', 'Ở tầng ba thì cổ tôi có dài nữa cũng không thấy sông.'],
        ['我身上只有黄色和棕色，我想要一件红衣服。', 'Wǒ shēnshang zhǐ yǒu huángsè hé zōngsè, wǒ xiǎng yào yí jiàn hóng yīfu.', 'Trên người tôi chỉ có màu vàng với nâu, tôi muốn có một chiếc áo đỏ.']
      ] },
      { key: 'parrot', emoji: '🦜', name: ['鹦鹉先生', 'Yīngwǔ xiānsheng', 'Anh Vẹt, thợ chụp ảnh'], says: [
        ['你好！你好！对不起，我喜欢把话说两次。', 'Nǐ hǎo! Nǐ hǎo! Duìbuqǐ, wǒ xǐhuan bǎ huà shuō liǎng cì.', 'Xin chào! Xin chào! Xin lỗi, tôi thích nói cái gì cũng hai lần.'],
        ['那张照片是我在三楼的客厅拍的，三楼！', 'Nà zhāng zhàopiàn shì wǒ zài sān lóu de kètīng pāi de, sān lóu!', 'Tấm ảnh đó tôi chụp ở phòng khách tầng ba, tầng ba!'],
        ['我的相机很好，从来没出过问题，没问题！', 'Wǒ de xiàngjī hěn hǎo, cónglái méi chūguo wèntí, méi wèntí!', 'Máy ảnh của tôi rất tốt, chưa từng trục trặc, không trục trặc!']
      ] }
    ],
    lies: [
      { suspect: 'parrot', say: 1, clues: ['window', 'photo', 'keys', 'chat'], reply: ['楼顶？糟糕，糟糕！我忘了三楼没有那么高……', 'Lóudǐng? Zāogāo, zāogāo! Wǒ wàngle sān lóu méiyǒu nàme gāo…', 'Nóc nhà à? Chết rồi, chết rồi! Tôi quên mất tầng ba không cao đến thế…'] },
      { suspect: 'parrot', say: 2, clues: ['chat'], reply: ['坏了，坏了……我说的是相机，也是我自己。', 'Huài le, huài le… Wǒ shuō de shì xiàngjī, yě shì wǒ zìjǐ.', 'Hỏng rồi, hỏng rồi… Ý tôi là máy ảnh, mà cả tôi nữa.'] }
    ],
    solve: [
      { q: ['照片是在多高的地方拍的？', 'Zhàopiàn shì zài duō gāo de dìfang pāi de?', 'Ảnh được chụp ở độ cao nào?'], clue: 'window', options: [['比十层楼还高的地方', 'bǐ shí céng lóu hái gāo de dìfang', 'chỗ cao hơn cả tòa nhà mười tầng'], ['三楼的窗户边', 'sān lóu de chuānghu biān', 'bên cửa sổ tầng ba'], ['江边的小船上', 'jiāng biān de xiǎochuán shang', 'trên con thuyền nhỏ bên sông']] },
      { q: ['照片是在谁家拍的？', 'Zhàopiàn shì zài shéi jiā pāi de?', 'Ảnh được chụp ở nhà ai?'], clue: 'photo', options: [['十六楼，鹦鹉先生家', 'shíliù lóu, Yīngwǔ xiānsheng jiā', 'tầng mười sáu, nhà anh Vẹt'], ['十五楼，长颈鹿小姐家', 'shíwǔ lóu, Chángjǐnglù xiǎojiě jiā', 'tầng mười lăm, nhà cô Hươu Cao Cổ'], ['三楼，考拉太太家', 'sān lóu, Kǎolā tàitai jiā', 'tầng ba, nhà bà Koala']] },
      { q: ['他为什么要用假照片？', 'Tā wèishénme yào yòng jiǎ zhàopiàn?', 'Vì sao anh ấy dùng ảnh giả?'], clue: 'chat', options: [['真照片没了，他怕丢了工作', 'zhēn zhàopiàn méi le, tā pà diūle gōngzuò', 'ảnh thật mất rồi, anh ấy sợ mất việc'], ['考拉太太给了他很多钱', 'Kǎolā tàitai gěile tā hěn duō qián', 'bà Koala cho anh ấy nhiều tiền'], ['他想卖自己的房子', 'tā xiǎng mài zìjǐ de fángzi', 'anh ấy muốn bán nhà của mình']] }
    ],
    truth: [
      ['鹦鹉先生弄丢了照片，就在自己家拍了一张，说是三楼。', 'Yīngwǔ xiānsheng nòngdiūle zhàopiàn, jiù zài zìjǐ jiā pāile yì zhāng, shuō shì sān lóu.', 'Anh Vẹt làm mất ảnh nên chụp đại một tấm ở nhà mình, bảo là tầng ba.'],
      ['经理没有让他走，只让他把“对不起”说了两次。', 'Jīnglǐ méiyǒu ràng tā zǒu, zhǐ ràng tā bǎ “duìbuqǐ” shuōle liǎng cì.', 'Quản lý không đuổi anh, chỉ bắt anh nói “xin lỗi” hai lần.'],
      ['新广告写着：“朝北，看不见江，睡得很香。”上夜班的熊护士马上就买了！', 'Xīn guǎnggào xiězhe: “Cháo běi, kàn bu jiàn jiāng, shuì de hěn xiāng.” Shàng yèbān de Xióng hùshi mǎshàng jiù mǎi le!', 'Tin rao mới ghi: “Hướng bắc, không thấy sông, ngủ rất ngon.” Cô y tá Gấu làm ca đêm mua ngay!'],
      ['窗帘下面有第四张卡片，也是铅笔写的，写得很慢、很认真。', 'Chuānglián xiàmiàn yǒu dì sì zhāng kǎpiàn, yě shì qiānbǐ xiě de, xiě de hěn màn, hěn rènzhēn.', 'Dưới tấm rèm có tấm thẻ thứ tư, cũng viết bút chì, nét viết rất chậm, rất nắn nót.']
    ],
    card: '灯'
  },
  {
    key: 'home-secret', level: 'HSK4', emoji: '🏗️', room: 'newhome',
    title: ['消失的三米', 'Xiāoshī de sān mǐ', 'Ba mét biến mất'],
    intro: [
      ['天鹅女士要装修二〇二，找来了小区最早的图纸。', 'Tiān’é nǚshì yào zhuāngxiū èr líng èr, zhǎoláile xiǎoqū zuì zǎo de túzhǐ.', 'Bà Thiên Nga muốn sửa sang căn 202, bèn tìm về bản vẽ đầu tiên của khu nhà.'],
      ['昨天图纸还是完整的，今天早上却少了一个角！', 'Zuótiān túzhǐ hái shì wánzhěng de, jīntiān zǎoshang què shǎole yí gè jiǎo!', 'Hôm qua bản vẽ còn nguyên vẹn, vậy mà sáng nay mất một góc!'],
      ['有人不想让我们看到那个角。', 'Yǒu rén bù xiǎng ràng wǒmen kàndào nàge jiǎo.', 'Có người không muốn chúng ta nhìn thấy góc đó.'],
      ['那里到底画着什么？', 'Nàlǐ dàodǐ huàzhe shénme?', 'Rốt cuộc chỗ đó vẽ gì?']
    ],
    clues: [
      { key: 'plan', emoji: '🗺️', name: ['旧图纸', 'jiù túzhǐ', 'bản vẽ cũ'], lines: [
        ['二〇二宽十二米。靠近二〇三的那个角被撕掉了。', 'Èr líng èr kuān shí’èr mǐ. Kàojìn èr líng sān de nàge jiǎo bèi sīdiào le.', 'Căn 202 rộng mười hai mét. Góc giáp căn 203 đã bị xé mất.'],
        ['图是用铅笔画的，签名是一个圆圆的小房子。', 'Tú shì yòng qiānbǐ huà de, qiānmíng shì yí gè yuányuán de xiǎo fángzi.', 'Bản vẽ vẽ bằng bút chì, chữ ký là một ngôi nhà nhỏ tròn tròn.']
      ] },
      { key: 'measure', emoji: '📏', name: ['今天量的数字', 'jīntiān liáng de shùzì', 'số đo hôm nay'], lines: [
        ['从外面量，二〇二宽十二米。', 'Cóng wàimiàn liáng, èr líng èr kuān shí’èr mǐ.', 'Đo từ bên ngoài, căn 202 rộng mười hai mét.'],
        ['从里面量，所有房间加起来只有九米。', 'Cóng lǐmiàn liáng, suǒyǒu fángjiān jiā qǐlái zhǐ yǒu jiǔ mǐ.', 'Đo từ bên trong, cộng tất cả các phòng chỉ có chín mét.']
      ] },
      { key: 'wardrobe', emoji: '🚪', name: ['二〇三的衣柜', 'èr líng sān de yīguì', 'tủ quần áo căn 203'], lines: [
        ['浣熊先生的衣柜下面有轮子，地板上有新的印子。', 'Huànxióng xiānsheng de yīguì xiàmiàn yǒu lúnzi, dìbǎn shang yǒu xīn de yìnzi.', 'Dưới tủ quần áo của ông Gấu Mèo có bánh xe, trên sàn có vết mới.'],
        ['衣柜后面有风吹出来。', 'Yīguì hòumiàn yǒu fēng chuī chūlái.', 'Từ sau tủ có gió thổi ra.']
      ] },
      { key: 'corner', emoji: '🗑️', name: ['二〇三的垃圾袋', 'èr líng sān de lājīdài', 'túi rác căn 203'], lines: [
        ['里面有一小块图纸，写着“储藏室，宽三米”。', 'Lǐmiàn yǒu yì xiǎo kuài túzhǐ, xiězhe “chǔcángshì, kuān sān mǐ”.', 'Bên trong có một mẩu bản vẽ, ghi “phòng kho, rộng ba mét”.'],
        ['纸已经被洗得很干净了，字还看得清楚。', 'Zhǐ yǐjīng bèi xǐ de hěn gānjìng le, zì hái kàn de qīngchu.', 'Mẩu giấy đã được rửa rất sạch, chữ vẫn nhìn rõ.']
      ] },
      { key: 'calendar', emoji: '📅', name: ['浣熊的日历', 'Huànxióng de rìlì', 'tờ lịch của Gấu Mèo'], lines: [
        ['“六月一号儿童节：送给小区的孩子们。”', '“Liùyuè yī hào Értóngjié: sòng gěi xiǎoqū de háizimen.”', '“Mùng một tháng sáu, Quốc tế Thiếu nhi: tặng bọn trẻ trong khu.”'],
        ['“已经修好：小汽车六辆，娃娃九个。”', '“Yǐjīng xiūhǎo: xiǎo qìchē liù liàng, wáwa jiǔ gè.”', '“Đã sửa xong: sáu chiếc ô tô đồ chơi, chín con búp bê.”']
      ] }
    ],
    suspects: [
      { key: 'swan', emoji: '🦢', name: ['天鹅女士', 'Tiān’é nǚshì', 'Bà Thiên Nga, chủ căn 202'], says: [
        ['这套房子是我妈妈留给我的。', 'Zhè tào fángzi shì wǒ māma liú gěi wǒ de.', 'Căn này mẹ tôi để lại cho tôi.'],
        ['她说过，家里有一个“会消失的房间”。', 'Tā shuōguo, jiā li yǒu yí gè “huì xiāoshī de fángjiān”.', 'Mẹ từng nói trong nhà có một “căn phòng biết biến mất”.'],
        ['我一直以为，那只是一个故事。', 'Wǒ yìzhí yǐwéi, nà zhǐshì yí gè gùshi.', 'Tôi vẫn tưởng đó chỉ là một câu chuyện kể.']
      ] },
      { key: 'badger', emoji: '🦡', name: ['獾师傅', 'Huān shīfu', 'Bác Lửng, thợ sửa nhà'], says: [
        ['我的手总是黑的，怎么洗都洗不干净。', 'Wǒ de shǒu zǒngshì hēi de, zěnme xǐ dōu xǐ bu gānjìng.', 'Tay tôi lúc nào cũng đen, rửa kiểu gì cũng không sạch.'],
        ['我敲过那面墙，声音是空的。', 'Wǒ qiāoguo nà miàn qiáng, shēngyīn shì kōng de.', 'Tôi gõ thử bức tường đó rồi, nghe rỗng.'],
        ['昨天晚上，我把图纸忘在楼道里了。', 'Zuótiān wǎnshang, wǒ bǎ túzhǐ wàng zài lóudào li le.', 'Tối qua tôi để quên bản vẽ ở hành lang.']
      ] },
      { key: 'raccoon', emoji: '🦝', name: ['浣熊先生', 'Huànxióng xiānsheng', 'Ông Gấu Mèo, căn 203'], says: [
        ['别人不要的东西，我洗一洗还能用。', 'Biéren bú yào de dōngxi, wǒ xǐ yi xǐ hái néng yòng.', 'Đồ người ta bỏ đi, tôi rửa một cái là vẫn dùng được.'],
        ['图纸？什么图纸？我连见都没见过。', 'Túzhǐ? Shénme túzhǐ? Wǒ lián jiàn dōu méi jiànguo.', 'Bản vẽ à? Bản vẽ nào? Tôi còn chưa nhìn thấy bao giờ.'],
        ['我的衣柜太重了，十年没有动过。', 'Wǒ de yīguì tài zhòng le, shí nián méiyǒu dòngguo.', 'Tủ quần áo của tôi nặng lắm, mười năm nay chưa hề xê dịch.']
      ] }
    ],
    lies: [
      { suspect: 'raccoon', say: 1, clues: ['corner'], reply: ['我都洗干净了，怎么还有字啊！', 'Wǒ dōu xǐ gānjìng le, zěnme hái yǒu zì a!', 'Tôi rửa sạch rồi mà, sao vẫn còn chữ vậy!'] },
      { suspect: 'raccoon', say: 2, clues: ['wardrobe'], reply: ['轮子……是、是衣柜自己长出来的！', 'Lúnzi… shì, shì yīguì zìjǐ zhǎng chūlái de!', 'Bánh xe… là, là cái tủ tự mọc ra đấy!'] }
    ],
    solve: [
      { q: ['消失的三米是什么？', 'Xiāoshī de sān mǐ shì shénme?', 'Ba mét biến mất là gì?'], clue: 'corner', options: [['一间没有人知道的储藏室', 'yì jiān méiyǒu rén zhīdào de chǔcángshì', 'một phòng kho không ai biết'], ['一面三米厚的墙', 'yí miàn sān mǐ hòu de qiáng', 'một bức tường dày ba mét'], ['獾师傅量错了', 'Huān shīfu liángcuò le', 'bác Lửng đo nhầm']] },
      { q: ['从哪儿可以进去？', 'Cóng nǎr kěyǐ jìnqù?', 'Vào đó bằng lối nào?'], clue: 'wardrobe', options: [['二〇三的衣柜后面', 'èr líng sān de yīguì hòumiàn', 'phía sau tủ quần áo căn 203'], ['二〇二的窗户外面', 'èr líng èr de chuānghu wàimiàn', 'bên ngoài cửa sổ căn 202'], ['楼道的地板下面', 'lóudào de dìbǎn xiàmiàn', 'dưới sàn hành lang']] },
      { q: ['浣熊先生在里面做什么？', 'Huànxióng xiānsheng zài lǐmiàn zuò shénme?', 'Ông Gấu Mèo làm gì trong đó?'], clue: 'calendar', options: [['给孩子们修旧玩具', 'gěi háizimen xiū jiù wánjù', 'sửa đồ chơi cũ cho bọn trẻ'], ['藏偷来的钱', 'cáng tōulái de qián', 'giấu tiền ăn trộm'], ['画新的图纸', 'huà xīn de túzhǐ', 'vẽ bản vẽ mới']] }
    ],
    truth: [
      ['浣熊先生的家太小，就偷偷用了那间储藏室修玩具。', 'Huànxióng xiānsheng de jiā tài xiǎo, jiù tōutōu yòngle nà jiān chǔcángshì xiū wánjù.', 'Nhà ông Gấu Mèo chật quá nên ông lén dùng phòng kho đó để sửa đồ chơi.'],
      ['储藏室是二〇二的，天鹅女士却笑了：“租给你，一个月一块钱。”', 'Chǔcángshì shì èr líng èr de, Tiān’é nǚshì què xiào le: “Zū gěi nǐ, yí gè yuè yí kuài qián.”', 'Phòng kho thuộc căn 202, nhưng bà Thiên Nga bật cười: “Cho ông thuê, mỗi tháng một tệ.”'],
      ['储藏室的地上有第五张卡片。', 'Chǔcángshì de dìshang yǒu dì wǔ zhāng kǎpiàn.', 'Trên sàn phòng kho có tấm thẻ thứ năm.'],
      ['卡片上的铅笔字，和图纸上的字一模一样！', 'Kǎpiàn shang de qiānbǐ zì, hé túzhǐ shang de zì yì mú yí yàng!', 'Chữ bút chì trên thẻ giống hệt chữ trên bản vẽ!']
    ],
    card: '光'
  },
  {
    key: 'home-rooftop', level: 'HSK4', emoji: '🏮', room: 'shanghai',
    title: ['天台上的灯光', 'Tiāntái shang de dēngguāng', 'Ánh đèn trên sân thượng'],
    intro: [
      ['五张卡片，五个字：天、台、有、灯、光。', 'Wǔ zhāng kǎpiàn, wǔ gè zì: tiān, tái, yǒu, dēng, guāng.', 'Năm tấm thẻ, năm chữ ghép lại thành: sân thượng có ánh đèn.'],
      ['晚上七点，我们跑上五号楼的天台，真的有一盏灯！', 'Wǎnshang qī diǎn, wǒmen pǎoshàng wǔ hào lóu de tiāntái, zhēn de yǒu yì zhǎn dēng!', 'Bảy giờ tối, chúng ta chạy lên sân thượng tòa số 5, quả nhiên có một ngọn đèn!'],
      ['灯旁边站着三个人，都说自己刚到。', 'Dēng pángbiān zhànzhe sān gè rén, dōu shuō zìjǐ gāng dào.', 'Bên ngọn đèn có ba người đang đứng, ai cũng nói mình vừa đến.'],
      ['谁才是留下卡片的“灯下人”？', 'Shéi cái shì liúxià kǎpiàn de “Dēngxiàrén”?', 'Ai mới là “Người Dưới Đèn” đã để lại những tấm thẻ?']
    ],
    clues: [
      { key: 'cards', emoji: '🃏', name: ['五张卡片', 'wǔ zhāng kǎpiàn', 'năm tấm thẻ'], lines: [
        ['字是用铅笔写的，纸上有桂花香。', 'Zì shì yòng qiānbǐ xiě de, zhǐ shang yǒu guìhuā xiāng.', 'Chữ viết bằng bút chì, giấy thoảng hương hoa quế.'],
        ['每张都放在很低的地方，他可能不太高。', 'Měi zhāng dōu fàng zài hěn dī de dìfang, tā kěnéng bú tài gāo.', 'Tấm nào cũng đặt ở chỗ rất thấp, có lẽ người ấy không cao lắm.']
      ] },
      { key: 'video', emoji: '📹', name: ['楼梯的录像', 'lóutī de lùxiàng', 'băng ghi hình cầu thang'], lines: [
        ['每天晚上六点，有一个影子从七楼往天台走。', 'Měi tiān wǎnshang liù diǎn, yǒu yí gè yǐngzi cóng qī lóu wǎng tiāntái zǒu.', 'Sáu giờ mỗi tối, có một cái bóng đi từ tầng bảy lên sân thượng.'],
        ['只有一层楼，他走了五十分钟。', 'Zhǐ yǒu yì céng lóu, tā zǒule wǔshí fēnzhōng.', 'Chỉ có một tầng mà người ấy đi mất năm mươi phút.']
      ] },
      { key: 'tea', emoji: '🍵', name: ['灯下的茶杯', 'dēng xià de chábēi', 'tách trà dưới đèn'], lines: [
        ['杯子里是桂花茶，还是热的。', 'Bēizi li shì guìhuāchá, hái shì rè de.', 'Trong tách là trà hoa quế, vẫn còn nóng.'],
        ['杯子很旧，下面有一圈一圈的印子，他天天都来。', 'Bēizi hěn jiù, xiàmiàn yǒu yì quān yì quān de yìnzi, tā tiāntiān dōu lái.', 'Tách rất cũ, bên dưới hằn từng vòng từng vòng, ngày nào người ấy cũng đến.']
      ] },
      { key: 'album', emoji: '📖', name: ['小区纪念册', 'xiǎoqū jìniàncè', 'sách kỷ niệm của khu nhà'], lines: [
        ['二十年前的设计师走路很慢，画图只用铅笔。', 'Èrshí nián qián de shèjìshī zǒulù hěn màn, huà tú zhǐ yòng qiānbǐ.', 'Kiến trúc sư hai mươi năm trước đi rất chậm, vẽ chỉ dùng bút chì.'],
        ['他说：“我把家背在背上，也想给大家一个家。”', 'Tā shuō: “Wǒ bǎ jiā bēi zài bèi shang, yě xiǎng gěi dàjiā yí gè jiā.”', 'Ông nói: “Tôi cõng nhà trên lưng, cũng muốn cho mọi người một mái nhà.”']
      ] },
      { key: 'diary', emoji: '📔', name: ['灯下人的日记', 'Dēngxiàrén de rìjì', 'nhật ký của Người Dưới Đèn'], lines: [
        ['“有人很晚才回家，看到灯就不怕黑了。”', '“Yǒu rén hěn wǎn cái huí jiā, kàndào dēng jiù bú pà hēi le.”', '“Có người khuya mới về nhà, thấy ánh đèn là hết sợ tối.”'],
        ['“我老了，要找一个细心的人，和我一起点灯。”', '“Wǒ lǎo le, yào zhǎo yí gè xìxīn de rén, hé wǒ yìqǐ diǎn dēng.”', '“Tôi già rồi, phải tìm một người tinh ý cùng tôi thắp đèn.”']
      ] }
    ],
    suspects: [
      { key: 'badger', emoji: '🦡', name: ['獾师傅', 'Huān shīfu', 'Bác Lửng, thợ sửa nhà'], says: [
        ['我的耳朵后面总是放着一支铅笔。', 'Wǒ de ěrduo hòumiàn zǒngshì fàngzhe yì zhī qiānbǐ.', 'Sau tai tôi lúc nào cũng gài một cây bút chì.'],
        ['我是来修天台的门的，跑上来只要两分钟。', 'Wǒ shì lái xiū tiāntái de mén de, pǎo shànglái zhǐ yào liǎng fēnzhōng.', 'Tôi đến sửa cửa sân thượng, chạy lên đây chỉ mất hai phút.'],
        ['我不喝茶，一喝茶就睡不着。', 'Wǒ bù hē chá, yì hē chá jiù shuì bu zháo.', 'Tôi không uống trà, cứ uống trà là mất ngủ.']
      ] },
      { key: 'turtle', emoji: '🐢', name: ['龟大爷', 'Guī dàye', 'Ông Rùa, tầng bảy'], says: [
        ['我一辈子只喝桂花茶。', 'Wǒ yíbèizi zhǐ hē guìhuāchá.', 'Cả đời ông chỉ uống trà hoa quế.'],
        ['天台？我今天是第一次上来。', 'Tiāntái? Wǒ jīntiān shì dì yī cì shànglái.', 'Sân thượng à? Hôm nay ông mới lên lần đầu.'],
        ['我不会画图，也从来不用铅笔。', 'Wǒ bú huì huà tú, yě cónglái bú yòng qiānbǐ.', 'Ông không biết vẽ, cũng chưa bao giờ dùng bút chì.']
      ] },
      { key: 'squirrel', emoji: '🐿️', name: ['松奶奶', 'Sōng nǎinai', 'Bà Sóc'], says: [
        ['我做的桂花糕，全小区的人都爱吃。', 'Wǒ zuò de guìhuāgāo, quán xiǎoqū de rén dōu ài chī.', 'Bánh hoa quế bà làm, cả khu ai cũng mê.'],
        ['别看我老，我一分钟就能从一楼跑到天台！', 'Bié kàn wǒ lǎo, wǒ yì fēnzhōng jiù néng cóng yī lóu pǎodào tiāntái!', 'Đừng tưởng bà già, bà chạy từ tầng một lên sân thượng chỉ một phút!'],
        ['小松果今晚坐火车回来，我在这儿等他。', 'Xiǎosōngguǒ jīnwǎn zuò huǒchē huílái, wǒ zài zhèr děng tā.', 'Tối nay Thông Nhỏ đi tàu hỏa về, bà đứng đây đợi nó.']
      ] }
    ],
    lies: [
      { suspect: 'turtle', say: 1, clues: ['video', 'tea'], reply: ['五十分钟？我还以为自己走得很快呢！', 'Wǔshí fēnzhōng? Wǒ hái yǐwéi zìjǐ zǒu de hěn kuài ne!', 'Năm mươi phút à? Ông cứ tưởng mình đi nhanh lắm cơ!'] },
      { suspect: 'turtle', say: 2, clues: ['album', 'cards'], reply: ['哈哈，我的“家”太大了，藏不住啊。', 'Hāhā, wǒ de “jiā” tài dà le, cáng bu zhù a.', 'Ha ha, cái “nhà” của ông to quá, giấu không nổi.'] }
    ],
    solve: [
      { q: ['谁是灯下人？', 'Shéi shì Dēngxiàrén?', 'Ai là Người Dưới Đèn?'], clue: 'video', options: [['龟大爷', 'Guī dàye', 'Ông Rùa'], ['獾师傅', 'Huān shīfu', 'Bác Lửng'], ['松奶奶', 'Sōng nǎinai', 'Bà Sóc']] },
      { q: ['他以前是做什么工作的？', 'Tā yǐqián shì zuò shénme gōngzuò de?', 'Trước đây ông làm nghề gì?'], clue: 'album', options: [['设计这个小区的设计师', 'shèjì zhège xiǎoqū de shèjìshī', 'kiến trúc sư thiết kế khu nhà này'], ['卖房子的中介', 'mài fángzi de zhōngjiè', 'môi giới bán nhà'], ['卖桂花茶的老板', 'mài guìhuāchá de lǎobǎn', 'ông chủ bán trà hoa quế']] },
      { q: ['他为什么留下卡片？', 'Tā wèishénme liúxià kǎpiàn?', 'Vì sao ông để lại những tấm thẻ?'], clue: 'diary', options: [['想找一个细心的人一起点灯', 'xiǎng zhǎo yí gè xìxīn de rén yìqǐ diǎn dēng', 'muốn tìm một người tinh ý cùng thắp đèn'], ['想把天台卖出去', 'xiǎng bǎ tiāntái mài chūqù', 'muốn bán sân thượng đi'], ['想请大家喝茶', 'xiǎng qǐng dàjiā hē chá', 'muốn mời mọi người uống trà']] }
    ],
    truth: [
      ['龟大爷设计了月光小区，每天晚上为晚回家的人点灯。', 'Guī dàye shèjìle Yuèguāng Xiǎoqū, měi tiān wǎnshang wèi wǎn huí jiā de rén diǎn dēng.', 'Ông Rùa thiết kế khu Ánh Trăng, tối nào cũng thắp đèn cho những người về muộn.'],
      ['哪里有问题，他就悄悄放一张卡片，请你去看看。', 'Nǎlǐ yǒu wèntí, tā jiù qiāoqiāo fàng yì zhāng kǎpiàn, qǐng nǐ qù kànkan.', 'Ở đâu có chuyện, ông lại lặng lẽ đặt một tấm thẻ, mời em đến xem.'],
      ['他把第六张卡片放在你手里：“房子可以买卖，家不可以。”', 'Tā bǎ dì liù zhāng kǎpiàn fàng zài nǐ shǒu li: “Fángzi kěyǐ mǎimài, jiā bù kěyǐ.”', 'Ông đặt tấm thẻ thứ sáu vào tay em: “Nhà thì mua bán được, mái ấm thì không.”'],
      ['从那天起，月光小区的天台上，有了两个点灯的人。', 'Cóng nà tiān qǐ, Yuèguāng Xiǎoqū de tiāntái shang, yǒule liǎng gè diǎn dēng de rén.', 'Từ hôm ấy, trên sân thượng khu Ánh Trăng có hai người thắp đèn.']
    ],
    card: '家'
  }
]

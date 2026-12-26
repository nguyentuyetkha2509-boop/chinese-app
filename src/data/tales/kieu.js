// Phim Truyen Kieu: ke lai tac pham cua Nguyen Du bang tieng Trung de, 6 tap tu chay nhu xem video.
// Ten nhan vat theo nguyen ban Trung Quoc 金云翘传. Hai cau luc bat (verse) phai chep dung nguyen van Nguyen Du.
//
// Moi canh: n(...) la loi dan, say(ai)(...) la loi thoai, verse(...) la cau tho hien tren canh, khong co giong.
//   scene: khung canh (components/tale/scenes.jsx); night: ban dem; music: 'sad' | 'warm'; sfx: tieng dong (playFilmSound)
//   on: 'ten:cho:net mat[:play]' cach nhau dau cach, cho la l | c | r, play la dang om dan. Ghi day du ai dang o tren canh.
// San khau don tu canh truoc: chi ghi cai thay doi; doi scene ma khong ghi on thi canh trong.
// Doan lau xanh va song Tien Duong ke nhe nhang, khong ta. Loi thoai doi thi thu lai giong (scripts/voices).
import { say, verse } from './kit'

const n = say(undefined)
const [kieu, kim, van, father, officer, ma, madam, so, thuc, hoan, hero, lord, nun] =
  ['kieu', 'kim', 'van', 'father', 'officer', 'ma', 'madam', 'so', 'thuc', 'hoan', 'hero', 'lord', 'nun'].map(say)

export const KIEU = {
  key: 'truyen-kieu',
  title: ['翠翘的故事', 'Cuìqiáo de gùshi', 'Truyện Kiều'],
  hero: 'kieu',
  poster: 'garden',
  // Sai nha va cha cai nhau nen phai khac giong
  voices: {
    kieu: 'woman', kim: 'boy', van: 'girl', father: 'uncle', officer: 'youngman', ma: 'man', madam: 'aunt', so: 'youngman', thuc: 'youngman',
    hoan: 'lady', hero: 'hero', lord: 'man', nun: 'granny'
  },
  cast: {
    kieu: ['翠翘', 'Thúy Kiều'], kim: ['金重', 'Kim Trọng'], van: ['翠云', 'Thúy Vân'], father: ['爸爸', 'Vương ông'], officer: ['坏人', 'Sai nha'],
    ma: ['姓马的人', 'Mã Giám Sinh'], madam: ['秀婆', 'Tú Bà'], so: ['楚卿', 'Sở Khanh'], thuc: ['束生', 'Thúc Sinh'], hoan: ['宦姐', 'Hoạn Thư'],
    hero: ['徐海', 'Từ Hải'], lord: ['胡宗宪', 'Hồ Tôn Hiến'], nun: ['觉缘', 'Giác Duyên']
  },
  episodes: [
    {
      title: ['月亮下的爱', 'Yuèliang xià de ài', 'Dưới ánh trăng'], cover: 'garden',
      shots: [
        verse('Trăm năm trong cõi người ta,', 'Chữ tài chữ mệnh khéo là ghét nhau.', { scene: 'spring', music: 'warm' }),
        n('很多年以前，有两个姐妹。', 'Hěn duō nián yǐqián, yǒu liǎng gè jiěmèi.', 'Rất nhiều năm về trước, có hai chị em.', { on: 'kieu:l:happy van:r:happy' }),
        n('姐姐叫翠翘，妹妹叫翠云。', 'Jiějie jiào Cuìqiáo, mèimei jiào Cuìyún.', 'Chị tên Thúy Kiều, em tên Thúy Vân.'),
        n('翠翘很漂亮，琴也弹得很好。', 'Cuìqiáo hěn piàoliang, qín yě tán de hěn hǎo.', 'Kiều rất đẹp, đàn cũng rất hay.', { on: 'kieu:c:happy:play' }),
        n('一天，一个男人来了。他叫金重。', 'Yì tiān, yí gè nánrén lái le. Tā jiào Jīn Zhòng.', 'Một hôm, có một chàng trai đến. Chàng tên Kim Trọng.', { on: 'kim:c:calm' }),
        kim('你好！请问，你叫什么名字？', 'Nǐ hǎo! Qǐngwèn, nǐ jiào shénme míngzi?', 'Chào nàng! Xin hỏi, nàng tên là gì?', { on: 'kieu:l:calm kim:r:happy' }),
        kieu('我……我叫翠翘。', 'Wǒ... Wǒ jiào Cuìqiáo.', 'Em... em tên là Thúy Kiều.', { on: 'kieu:l:happy kim:r:happy' }),
        verse('Người quốc sắc, kẻ thiên tài,', 'Tình trong như đã, mặt ngoài còn e.'),
        n('晚上，月亮很大。翠翘去看金重。', 'Wǎnshang, yuèliang hěn dà. Cuìqiáo qù kàn Jīn Zhòng.', 'Buổi tối, trăng rất to. Kiều sang gặp Kim Trọng.', { scene: 'garden' }),
        kim('你来了！我每天都在想你。', 'Nǐ lái le! Wǒ měi tiān dōu zài xiǎng nǐ.', 'Nàng đến rồi! Ngày nào ta cũng nhớ nàng.', { on: 'kieu:l:happy kim:r:happy' }),
        kieu('我也想你。我给你弹琴，好吗？', 'Wǒ yě xiǎng nǐ. Wǒ gěi nǐ tán qín, hǎo ma?', 'Em cũng nhớ chàng. Em đàn cho chàng nghe nhé?'),
        kim('真好听！可是，你为什么难过？', 'Zhēn hǎotīng! Kěshì, nǐ wèi shénme nánguò?', 'Hay thật! Nhưng sao nàng lại buồn?', { on: 'kieu:l:sad:play kim:r:think' }),
        kieu('我不知道。我有点儿怕。', 'Wǒ bù zhīdào. Wǒ yǒudiǎnr pà.', 'Em không biết. Em hơi sợ.'),
        kim('别怕。我爱你，我们永远在一起。', 'Bié pà. Wǒ ài nǐ, wǒmen yǒngyuǎn zài yìqǐ.', 'Đừng sợ. Ta yêu nàng, mình mãi mãi bên nhau.', { on: 'kieu:l:happy kim:r:happy' }),
        verse('Vầng trăng vằng vặc giữa trời,', 'Đinh ninh hai miệng một lời song song.'),
        n('可是第二天，金重家里有事，他要走了。', 'Kěshì dì èr tiān, Jīn Zhòng jiā li yǒu shì, tā yào zǒu le.', 'Nhưng hôm sau, nhà Kim Trọng có việc, chàng phải đi.', { scene: 'road', on: 'kim:c:sad', music: 'sad' }),
        kim('等我！我一定回来！', 'Děng wǒ! Wǒ yídìng huílái!', 'Đợi ta! Ta nhất định sẽ về!')
      ],
      quiz: [
        { q: ['姐姐叫什么名字？', 'Jiějie jiào shénme míngzi?', 'Người chị tên là gì?'], options: [['翠翘', 'Cuìqiáo', 'Thúy Kiều'], ['翠云', 'Cuìyún', 'Thúy Vân'], ['金重', 'Jīn Zhòng', 'Kim Trọng']] },
        { q: ['翠翘给金重做什么？', 'Cuìqiáo gěi Jīn Zhòng zuò shénme?', 'Kiều làm gì cho Kim Trọng?'], options: [['弹琴', 'tán qín', 'gảy đàn'], ['做饭', 'zuò fàn', 'nấu cơm'], ['写字', 'xiě zì', 'viết chữ']] },
        { q: ['金重为什么走了？', 'Jīn Zhòng wèi shénme zǒu le?', 'Vì sao Kim Trọng đi?'], options: [['家里有事', 'jiā li yǒu shì', 'nhà có việc'], ['他生病了', 'tā shēngbìng le', 'chàng bị ốm'], ['他不爱翠翘', 'tā bú ài Cuìqiáo', 'chàng không yêu Kiều']] }
      ]
    },
    {
      title: ['为了爸爸', 'Wèile bàba', 'Vì cha'], cover: 'house',
      shots: [
        n('金重走了。几天以后，坏人来了。', 'Jīn Zhòng zǒu le. Jǐ tiān yǐhòu, huàirén lái le.', 'Kim Trọng đi rồi. Mấy hôm sau, kẻ xấu kéo đến.', { scene: 'house', on: 'officer:c:calm', sfx: 'knock', music: 'sad' }),
        officer('你拿了别人的东西！跟我走！', 'Nǐ ná le biérén de dōngxi! Gēn wǒ zǒu!', 'Ông lấy đồ của người ta! Đi theo tôi!', { on: 'father:l:shock officer:r:calm' }),
        father('我没有！我什么都没拿！', 'Wǒ méiyǒu! Wǒ shénme dōu méi ná!', 'Tôi không có! Tôi không lấy gì cả!'),
        officer('没有钱，你就不能回家！', 'Méiyǒu qián, nǐ jiù bù néng huí jiā!', 'Không có tiền thì ông đừng hòng về nhà!', { on: 'father:l:sad officer:r:happy' }),
        van('姐姐，我们没有钱，怎么办？', 'Jiějie, wǒmen méiyǒu qián, zěnme bàn?', 'Chị ơi, nhà mình không có tiền, làm sao đây?', { on: 'kieu:l:think van:r:sad' }),
        kieu('有人要我。我跟他走，他给我们钱。', 'Yǒu rén yào wǒ. Wǒ gēn tā zǒu, tā gěi wǒmen qián.', 'Có người muốn lấy chị. Chị đi theo họ, họ đưa tiền cho nhà mình.', { on: 'kieu:l:calm van:r:shock' }),
        father('不行！你是我的女儿！', "Bù xíng! Nǐ shì wǒ de nǚ'ér!", 'Không được! Con là con gái của cha!', { on: 'kieu:l:sad father:r:sad' }),
        kieu('爸爸，没有你，就没有我。', 'Bàba, méiyǒu nǐ, jiù méiyǒu wǒ.', 'Cha ơi, không có cha thì đâu có con.'),
        n('那天晚上，翠翘没睡觉。她在想金重。', 'Nà tiān wǎnshang, Cuìqiáo méi shuìjiào. Tā zài xiǎng Jīn Zhòng.', 'Đêm đó, Kiều không ngủ. Nàng nhớ Kim Trọng.', { night: true, on: 'kieu:c:sad' }),
        verse('Cậy em, em có chịu lời,', 'Ngồi lên cho chị lạy rồi sẽ thưa.', { on: 'kieu:l:sad van:r:calm' }),
        kieu('妹妹，我不能和金重在一起了。', 'Mèimei, wǒ bù néng hé Jīn Zhòng zài yìqǐ le.', 'Em ơi, chị không thể ở bên Kim Trọng được nữa.'),
        kieu('你帮我爱他，好吗？', 'Nǐ bāng wǒ ài tā, hǎo ma?', 'Em thay chị yêu chàng, được không?', { on: 'kieu:l:sad van:r:shock' }),
        van('姐姐，你别哭……好，我听你的。', 'Jiějie, nǐ bié kū... Hǎo, wǒ tīng nǐ de.', 'Chị đừng khóc... Vâng, em nghe chị.', { on: 'kieu:l:sad van:r:sad' }),
        n('第二天，一个姓马的男人来了。', 'Dì èr tiān, yí gè xìng Mǎ de nánrén lái le.', 'Hôm sau, một người đàn ông họ Mã đến.', { night: false, on: 'ma:c:happy' }),
        ma('你跟我走。以后，你就是我的太太。', 'Nǐ gēn wǒ zǒu. Yǐhòu, nǐ jiù shì wǒ de tàitai.', 'Nàng đi theo ta. Từ nay nàng là vợ ta.', { on: 'kieu:l:sad ma:r:happy' }),
        n('车走得很快，家很远了。', 'Chē zǒu de hěn kuài, jiā hěn yuǎn le.', 'Xe đi rất nhanh, nhà đã xa lắm rồi.', { scene: 'road' }),
        kieu('爸爸，再见。金重，对不起。', 'Bàba, zàijiàn. Jīn Zhòng, duìbuqǐ.', 'Cha ơi, tạm biệt. Kim Trọng ơi, em xin lỗi.', { on: 'kieu:c:sad' })
      ],
      quiz: [
        { q: ['坏人要什么？', 'Huàirén yào shénme?', 'Kẻ xấu đòi gì?'], options: [['钱', 'qián', 'tiền'], ['琴', 'qín', 'đàn'], ['书', 'shū', 'sách']] },
        { q: ['翠翘为什么跟姓马的人走？', 'Cuìqiáo wèi shénme gēn xìng Mǎ de rén zǒu?', 'Vì sao Kiều đi theo người họ Mã?'], options: [['为了爸爸', 'wèile bàba', 'vì cha'], ['她爱他', 'tā ài tā', 'nàng yêu hắn'], ['她想去玩儿', 'tā xiǎng qù wánr', 'nàng muốn đi chơi']] },
        { q: ['翠翘让妹妹做什么？', 'Cuìqiáo ràng mèimei zuò shénme?', 'Kiều nhờ em làm gì?'], options: [['爱金重', 'ài Jīn Zhòng', 'yêu Kim Trọng'], ['给她钱', 'gěi tā qián', 'đưa tiền cho nàng'], ['跟她一起走', 'gēn tā yìqǐ zǒu', 'đi cùng nàng']] }
      ]
    },
    {
      title: ['海边的楼', 'Hǎi biān de lóu', 'Lầu bên bể'], cover: 'sea',
      shots: [
        n('车走了一个月，到了一个很远的地方。', 'Chē zǒu le yí gè yuè, dào le yí gè hěn yuǎn de dìfang.', 'Xe đi một tháng, đến một nơi rất xa.', { scene: 'red', music: 'sad' }),
        madam('来来来！我看看。真漂亮！', 'Lái lái lái! Wǒ kànkan. Zhēn piàoliang!', 'Lại đây, lại đây! Để ta xem nào. Đẹp quá!', { on: 'kieu:l:calm madam:r:happy' }),
        kieu('你是谁？我的先生呢？', 'Nǐ shì shéi? Wǒ de xiānsheng ne?', 'Bà là ai? Chồng tôi đâu?', { on: 'kieu:l:shock madam:r:happy' }),
        madam('他骗你！他把你卖给我了！', 'Tā piàn nǐ! Tā bǎ nǐ mài gěi wǒ le!', 'Hắn lừa cô đấy! Hắn bán cô cho ta rồi!'),
        kieu('我不要！我想回家！', 'Wǒ bú yào! Wǒ xiǎng huí jiā!', 'Không! Tôi muốn về nhà!', { on: 'kieu:l:sad madam:r:calm' }),
        n('翠翘一个人住在海边的楼上。', 'Cuìqiáo yí gè rén zhù zài hǎi biān de lóu shang.', 'Kiều sống một mình trên lầu bên bờ biển.', { scene: 'sea' }),
        verse('Buồn trông cửa bể chiều hôm,', 'Thuyền ai thấp thoáng cánh buồm xa xa?'),
        kieu('那条船，是去我家的吗？', 'Nà tiáo chuán, shì qù wǒ jiā de ma?', 'Con thuyền kia, có phải về nhà mình không?', { on: 'kieu:c:sad' }),
        kieu('爸爸好吗？金重回来了吗？', 'Bàba hǎo ma? Jīn Zhòng huílái le ma?', 'Cha có khỏe không? Kim Trọng đã về chưa?'),
        n('一天晚上，一个男人来了。他叫楚卿。', 'Yì tiān wǎnshang, yí gè nánrén lái le. Tā jiào Chǔqīng.', 'Một đêm, có một người đàn ông đến. Hắn tên Sở Khanh.', { night: true, on: 'so:c:happy' }),
        so('我帮你！今天晚上，我们一起走！', 'Wǒ bāng nǐ! Jīntiān wǎnshang, wǒmen yìqǐ zǒu!', 'Ta giúp nàng! Đêm nay mình cùng trốn đi!', { on: 'kieu:l:shock so:r:happy' }),
        kieu('真的吗？谢谢你！', 'Zhēn de ma? Xièxie nǐ!', 'Thật không? Cảm ơn chàng!', { on: 'kieu:l:happy so:r:happy' }),
        n('他们走了很远。可是，楚卿不见了。', 'Tāmen zǒu le hěn yuǎn. Kěshì, Chǔqīng bú jiàn le.', 'Họ đi được rất xa. Nhưng Sở Khanh biến mất.', { scene: 'road', night: true, on: 'kieu:c:shock', sfx: 'thunder' }),
        madam('哈哈！你想去哪儿？他是我的人！', 'Hāha! Nǐ xiǎng qù nǎr? Tā shì wǒ de rén!', 'Ha ha! Cô định đi đâu? Hắn là người của ta!', { on: 'kieu:l:shock madam:r:happy' }),
        kieu('为什么？为什么都骗我？', 'Wèi shénme? Wèi shénme dōu piàn wǒ?', 'Tại sao? Tại sao ai cũng lừa tôi?', { on: 'kieu:c:sad' }),
        n('从那天开始，她不笑了。', 'Cóng nà tiān kāishǐ, tā bú xiào le.', 'Từ ngày đó, nàng không cười nữa.', { scene: 'red', on: 'kieu:c:sad:play' })
      ],
      quiz: [
        { q: ['谁把翠翘卖了？', 'Shéi bǎ Cuìqiáo mài le?', 'Ai đã bán Kiều?'], options: [['姓马的人', 'xìng Mǎ de rén', 'người họ Mã'], ['爸爸', 'bàba', 'cha'], ['金重', 'Jīn Zhòng', 'Kim Trọng']] },
        { q: ['翠翘住在哪儿？', 'Cuìqiáo zhù zài nǎr?', 'Kiều sống ở đâu?'], options: [['海边的楼上', 'hǎi biān de lóu shang', 'trên lầu bên bể'], ['学校里', 'xuéxiào li', 'trong trường học'], ['山上', 'shān shang', 'trên núi']] },
        { q: ['楚卿真的帮她了吗？', 'Chǔqīng zhēn de bāng tā le ma?', 'Sở Khanh có thật lòng giúp nàng không?'], options: [['没有，他骗她。', 'Méiyǒu, tā piàn tā.', 'Không, hắn lừa nàng.'], ['帮了，她回家了。', 'Bāng le, tā huí jiā le.', 'Có, nàng đã về nhà.'], ['帮了，他给她钱。', 'Bāng le, tā gěi tā qián.', 'Có, hắn cho nàng tiền.']] }
      ]
    },
    {
      title: ['半个月亮', 'Bàn gè yuèliang', 'Nửa vầng trăng'], cover: 'mansion',
      shots: [
        n('有一天，一个人来听琴。他叫束生。', 'Yǒu yì tiān, yí gè rén lái tīng qín. Tā jiào Shùshēng.', 'Một hôm, có người đến nghe đàn. Chàng tên Thúc Sinh.', { scene: 'red', on: 'thuc:c:calm', music: 'warm' }),
        thuc('你的琴真好听。你为什么不高兴？', 'Nǐ de qín zhēn hǎotīng. Nǐ wèi shénme bù gāoxìng?', 'Tiếng đàn của nàng hay quá. Sao nàng không vui?', { on: 'kieu:l:sad:play thuc:r:think' }),
        kieu('我想回家，可是我不能走。', 'Wǒ xiǎng huí jiā, kěshì wǒ bù néng zǒu.', 'Tôi muốn về nhà, nhưng tôi không đi được.', { on: 'kieu:l:sad thuc:r:sad' }),
        thuc('我有钱。我带你走！', 'Wǒ yǒu qián. Wǒ dài nǐ zǒu!', 'Ta có tiền. Ta đưa nàng đi!', { on: 'kieu:l:shock thuc:r:happy' }),
        n('他们住在一起。翠翘又笑了。', 'Tāmen zhù zài yìqǐ. Cuìqiáo yòu xiào le.', 'Hai người sống cùng nhau. Kiều lại cười.', { scene: 'spring', on: 'kieu:l:happy thuc:r:happy' }),
        kieu('你家里有太太。你应该告诉她。', 'Nǐ jiā li yǒu tàitai. Nǐ yīnggāi gàosu tā.', 'Nhà chàng có vợ rồi. Chàng nên nói cho chị ấy biết.', { on: 'kieu:l:think thuc:r:shock' }),
        thuc('你说得对。我回家告诉她。', 'Nǐ shuō de duì. Wǒ huí jiā gàosu tā.', 'Nàng nói đúng. Ta về nhà nói với nàng ấy.', { on: 'kieu:l:calm thuc:r:calm' }),
        verse('Vầng trăng ai xẻ làm đôi,', 'Nửa in gối chiếc, nửa soi dặm trường.', { scene: 'road', night: true, on: 'thuc:c:sad', music: 'sad' }),
        n('他的太太叫宦姐。她什么都知道。', 'Tā de tàitai jiào Huànjiě. Tā shénme dōu zhīdào.', 'Vợ chàng tên Hoạn Thư. Chuyện gì nàng ta cũng biết.', { scene: 'mansion', on: 'hoan:c:calm' }),
        hoan('你回来了？有事要告诉我吗？', 'Nǐ huílái le? Yǒu shì yào gàosu wǒ ma?', 'Chàng về rồi à? Có chuyện gì muốn nói với thiếp không?', { on: 'thuc:l:calm hoan:r:happy' }),
        thuc('没……没有。', 'Méi... Méiyǒu.', 'Không... không có.', { on: 'thuc:l:shock hoan:r:happy' }),
        hoan('没有？好，很好。', 'Méiyǒu? Hǎo, hěn hǎo.', 'Không có à? Tốt, tốt lắm.', { on: 'hoan:c:happy' }),
        n('一天晚上，她的人把翠翘带走了。', 'Yì tiān wǎnshang, tā de rén bǎ Cuìqiáo dài zǒu le.', 'Một đêm, người của Hoạn Thư bắt Kiều đi.', { scene: 'spring', night: true, on: 'kieu:c:shock', sfx: 'knock' }),
        hoan('你会弹琴？给我先生弹一个！', 'Nǐ huì tán qín? Gěi wǒ xiānsheng tán yí gè!', 'Ngươi biết đàn à? Đàn cho chồng ta nghe một bài!', { scene: 'mansion', on: 'kieu:l:sad:play hoan:r:happy' }),
        thuc('翠翘？是你？！', 'Cuìqiáo? Shì nǐ?!', 'Kiều? Là nàng sao?!', { on: 'kieu:l:sad:play thuc:r:shock', sfx: 'heart' }),
        n('束生不说话。两个人都哭了。', 'Shùshēng bù shuōhuà. Liǎng gè rén dōu kū le.', 'Thúc Sinh không nói gì. Cả hai đều khóc.', { on: 'kieu:l:sad:play thuc:r:sad' }),
        kieu('他怕她。没有人能帮我。我自己走！', 'Tā pà tā. Méiyǒu rén néng bāng wǒ. Wǒ zìjǐ zǒu!', 'Chàng sợ nàng ta. Không ai giúp được mình. Mình tự đi!', { scene: 'road', night: true, on: 'kieu:c:calm' })
      ],
      quiz: [
        { q: ['束生家里有谁？', 'Shùshēng jiā li yǒu shéi?', 'Nhà Thúc Sinh có ai?'], options: [['太太', 'tàitai', 'vợ'], ['妹妹', 'mèimei', 'em gái'], ['老师', 'lǎoshī', 'thầy giáo']] },
        { q: ['束生告诉宦姐了吗？', 'Shùshēng gàosu Huànjiě le ma?', 'Thúc Sinh có nói với Hoạn Thư không?'], options: [['没有', 'méiyǒu', 'không'], ['告诉了', 'gàosu le', 'nói rồi'], ['他写了信', 'tā xiě le xìn', 'chàng viết thư']] },
        { q: ['翠翘最后怎么了？', 'Cuìqiáo zuìhòu zěnme le?', 'Cuối cùng Kiều thế nào?'], options: [['她自己走了', 'tā zìjǐ zǒu le', 'nàng tự bỏ đi'], ['她回家了', 'tā huí jiā le', 'nàng về nhà'], ['她生病了', 'tā shēngbìng le', 'nàng bị ốm']] }
      ]
    },
    {
      title: ['大英雄', 'Dà yīngxióng', 'Người anh hùng'], cover: 'camp',
      shots: [
        n('翠翘又被人骗了，又回到青楼里。', 'Cuìqiáo yòu bèi rén piàn le, yòu huídào qīnglóu li.', 'Kiều lại bị lừa, lại rơi vào lầu xanh.', { scene: 'red', on: 'kieu:c:sad:play', music: 'sad' }),
        n('一天，来了一个很高的男人。', 'Yì tiān, lái le yí gè hěn gāo de nánrén.', 'Một hôm, có một người đàn ông rất cao đến.', { on: 'hero:c:calm', music: 'warm' }),
        verse('Râu hùm, hàm én, mày ngài,', 'Vai năm tấc rộng, thân mười thước cao.'),
        hero('我是徐海！我不听别人的话！', 'Wǒ shì Xú Hǎi! Wǒ bù tīng biérén de huà!', 'Ta là Từ Hải! Ta không nghe lời ai cả!', { on: 'kieu:l:calm hero:r:happy' }),
        kieu('你和别人不一样。你是大英雄。', 'Nǐ hé biérén bù yíyàng. Nǐ shì dà yīngxióng.', 'Chàng khác mọi người. Chàng là đại anh hùng.', { on: 'kieu:l:happy hero:r:happy' }),
        hero('哈哈！跟我走，做我的太太！', 'Hāha! Gēn wǒ zǒu, zuò wǒ de tàitai!', 'Ha ha! Đi với ta, làm vợ ta nhé!'),
        n('几年以后，徐海有了十万人。', 'Jǐ nián yǐhòu, Xú Hǎi yǒu le shí wàn rén.', 'Mấy năm sau, Từ Hải có mười vạn quân.', { scene: 'camp', on: 'hero:c:calm' }),
        hero('谁骗了你？告诉我！', 'Shéi piàn le nǐ? Gàosu wǒ!', 'Kẻ nào đã lừa nàng? Nói ta nghe!', { on: 'kieu:l:calm hero:r:calm' }),
        hoan('对不起！我……我也爱他。', 'Duìbuqǐ! Wǒ... Wǒ yě ài tā.', 'Xin lỗi! Tôi... tôi cũng yêu chàng ấy.', { on: 'kieu:l:calm hoan:r:sad' }),
        kieu('我知道。你走吧。', 'Wǒ zhīdào. Nǐ zǒu ba.', 'Tôi biết. Chị đi đi.', { on: 'kieu:l:calm hoan:r:shock' }),
        n('后来，胡宗宪给徐海写了一封信。', 'Hòulái, Hú Zōngxiàn gěi Xú Hǎi xiě le yì fēng xìn.', 'Về sau, Hồ Tôn Hiến viết cho Từ Hải một lá thư.', { on: 'lord:c:calm', music: 'sad' }),
        lord('别打了。来我这儿，我们做朋友。', 'Bié dǎ le. Lái wǒ zhèr, wǒmen zuò péngyou.', 'Đừng đánh nữa. Đến chỗ ta, chúng ta làm bạn.', { on: 'lord:c:happy' }),
        kieu('别打了，好吗？我想看看爸爸。', 'Bié dǎ le, hǎo ma? Wǒ xiǎng kànkan bàba.', 'Đừng đánh nữa, được không? Thiếp muốn gặp cha.', { on: 'kieu:l:sad hero:r:think' }),
        hero('好，我听你的。', 'Hǎo, wǒ tīng nǐ de.', 'Được, ta nghe nàng.', { on: 'kieu:l:happy hero:r:happy' }),
        n('可是，胡宗宪骗了他们。', 'Kěshì, Hú Zōngxiàn piàn le tāmen.', 'Nhưng Hồ Tôn Hiến đã lừa họ.', { scene: 'war', sfx: 'thunder' }),
        n('徐海死了。他死了，还站着。', 'Xú Hǎi sǐ le. Tā sǐ le, hái zhànzhe.', 'Từ Hải chết. Chết rồi mà vẫn đứng.', { on: 'hero:c:calm' }),
        kieu('徐海！是我不好！', 'Xú Hǎi! Shì wǒ bù hǎo!', 'Từ Hải! Là lỗi của thiếp!', { on: 'kieu:c:sad' })
      ],
      quiz: [
        { q: ['徐海是什么人？', 'Xú Hǎi shì shénme rén?', 'Từ Hải là người thế nào?'], options: [['大英雄', 'dà yīngxióng', 'đại anh hùng'], ['医生', 'yīshēng', 'bác sĩ'], ['老师', 'lǎoshī', 'thầy giáo']] },
        { q: ['翠翘为什么说“别打了”？', 'Cuìqiáo wèi shénme shuō "bié dǎ le"?', 'Vì sao Kiều nói "đừng đánh nữa"?'], options: [['她想看爸爸', 'tā xiǎng kàn bàba', 'nàng muốn gặp cha'], ['她很累', 'tā hěn lèi', 'nàng rất mệt'], ['她没有钱', 'tā méiyǒu qián', 'nàng không có tiền']] },
        { q: ['谁骗了徐海？', 'Shéi piàn le Xú Hǎi?', 'Ai đã lừa Từ Hải?'], options: [['胡宗宪', 'Hú Zōngxiàn', 'Hồ Tôn Hiến'], ['翠翘', 'Cuìqiáo', 'Thúy Kiều'], ['宦姐', 'Huànjiě', 'Hoạn Thư']] }
      ]
    },
    {
      title: ['十五年', 'Shíwǔ nián', 'Mười lăm năm'], cover: 'temple',
      shots: [
        n('船到了钱塘江。晚上，水声很大。', 'Chuán dào le Qiántáng Jiāng. Wǎnshang, shuǐ shēng hěn dà.', 'Thuyền đến sông Tiền Đường. Ban đêm, tiếng nước rất lớn.', { scene: 'river', sfx: 'rain', music: 'sad' }),
        kieu('徐海，爸爸，金重……我太累了。', 'Xú Hǎi, bàba, Jīn Zhòng... Wǒ tài lèi le.', 'Từ Hải, cha, Kim Trọng... Con mệt quá rồi.', { on: 'kieu:c:sad' }),
        n('水很冷。可是，有人来救她了。', 'Shuǐ hěn lěng. Kěshì, yǒu rén lái jiù tā le.', 'Nước rất lạnh. Nhưng có người đến cứu nàng.', { on: '' }),
        nun('你醒了？别怕，你没事了。', 'Nǐ xǐng le? Bié pà, nǐ méi shì le.', 'Con tỉnh rồi à? Đừng sợ, con không sao nữa rồi.', { scene: 'temple', on: 'kieu:l:calm nun:r:happy', music: 'warm' }),
        kieu('谢谢您。这儿真安静。', 'Xièxie nín. Zhèr zhēn ānjìng.', 'Cảm ơn sư. Ở đây yên bình quá.', { on: 'kieu:l:happy nun:r:happy' }),
        n('金重呢？他回来了，可是翠翘不在。', 'Jīn Zhòng ne? Tā huílái le, kěshì Cuìqiáo bú zài.', 'Còn Kim Trọng? Chàng đã về, nhưng Kiều không còn ở đó.', { scene: 'house', on: 'kim:c:sad', music: 'sad' }),
        n('他和翠云结婚了，可是每天都找翠翘。', 'Tā hé Cuìyún jiéhūn le, kěshì měi tiān dōu zhǎo Cuìqiáo.', 'Chàng cưới Thúy Vân, nhưng ngày nào cũng đi tìm Kiều.', { on: 'van:l:calm kim:r:sad' }),
        van('我们再去找姐姐吧！', 'Wǒmen zài qù zhǎo jiějie ba!', 'Mình lại đi tìm chị đi!', { on: 'van:l:happy kim:r:calm' }),
        n('十五年了。他们来到水边的一个小庙。', 'Shíwǔ nián le. Tāmen láidào shuǐ biān de yí gè xiǎo miào.', 'Mười lăm năm rồi. Họ đến một ngôi chùa nhỏ bên bờ nước.', { scene: 'temple', on: 'kim:c:think', music: 'warm' }),
        kim('翠翘？是你吗？', 'Cuìqiáo? Shì nǐ ma?', 'Kiều? Có phải nàng không?', { on: 'kieu:l:shock kim:r:shock', sfx: 'heart' }),
        kieu('金重！妹妹！爸爸！', 'Jīn Zhòng! Mèimei! Bàba!', 'Kim Trọng! Em ơi! Cha ơi!', { on: 'kieu:c:sad' }),
        father('孩子，我们回家！', 'Háizi, wǒmen huí jiā!', 'Con ơi, mình về nhà thôi!', { on: 'kieu:l:happy father:r:sad' }),
        kim('那天晚上的月亮，你还记得吗？', 'Nà tiān wǎnshang de yuèliang, nǐ hái jìde ma?', 'Vầng trăng đêm đó, nàng còn nhớ không?', { scene: 'garden', on: 'kieu:l:calm kim:r:happy' }),
        kieu('记得。以后，我们做好朋友，好吗？', 'Jìde. Yǐhòu, wǒmen zuò hǎo péngyou, hǎo ma?', 'Em nhớ. Từ nay mình làm bạn tốt của nhau, được không?', { on: 'kieu:l:happy kim:r:calm' }),
        kim('好。你再给我弹琴吧。', 'Hǎo. Nǐ zài gěi wǒ tán qín ba.', 'Được. Nàng lại đàn cho ta nghe nhé.', { on: 'kieu:l:happy kim:r:happy' }),
        n('这一次，翠翘的琴声很高兴。', 'Zhè yí cì, Cuìqiáo de qín shēng hěn gāoxìng.', 'Lần này, tiếng đàn của Kiều thật vui.', { on: 'kieu:c:happy:play' }),
        verse('Thiện căn ở tại lòng ta,', 'Chữ tâm kia mới bằng ba chữ tài.')
      ],
      quiz: [
        { q: ['谁救了翠翘？', 'Shéi jiù le Cuìqiáo?', 'Ai đã cứu Kiều?'], options: [['觉缘', 'Juéyuán', 'Giác Duyên'], ['束生', 'Shùshēng', 'Thúc Sinh'], ['楚卿', 'Chǔqīng', 'Sở Khanh']] },
        { q: ['他们找了多少年？', 'Tāmen zhǎo le duōshao nián?', 'Họ tìm bao nhiêu năm?'], options: [['十五年', 'shíwǔ nián', 'mười lăm năm'], ['五年', 'wǔ nián', 'năm năm'], ['五十年', 'wǔshí nián', 'năm mươi năm']] },
        { q: ['最后，翠翘和金重做什么？', 'Zuìhòu, Cuìqiáo hé Jīn Zhòng zuò shénme?', 'Cuối cùng, Kiều và Kim Trọng là gì của nhau?'], options: [['做好朋友', 'zuò hǎo péngyou', 'làm bạn tốt'], ['不说话', 'bù shuōhuà', 'không nói chuyện'], ['一起工作', 'yìqǐ gōngzuò', 'cùng làm việc']] }
      ]
    }
  ]
}

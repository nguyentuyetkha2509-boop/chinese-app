// Dot bai nghe them cap HSK2 cho Hoc ranh tay, luat soan ghi o dau listening.js
import { episode, ladder } from './listeningKit'

export const LADDERS_2B = [
  ladder(2, 'tra-sach', '📚', 'Trả sách thư viện',
    ['我去还书。', 'Wǒ qù huán shū.', 'Tôi đi trả sách.'],
    ['我去图书馆还书。', 'Wǒ qù túshūguǎn huán shū.', 'Tôi đi thư viện trả sách.'],
    ['我下午去图书馆还书。', 'Wǒ xiàwǔ qù túshūguǎn huán shū.', 'Buổi chiều tôi đi thư viện trả sách.'],
    ['我下午去图书馆还书，再借两本新的。', 'Wǒ xiàwǔ qù túshūguǎn huán shū, zài jiè liǎng běn xīn de.', 'Buổi chiều tôi đi thư viện trả sách, rồi mượn thêm hai cuốn mới.']),
  ladder(2, 'vua-nghe-vua-lam', '🎧', 'Vừa nghe nhạc vừa làm việc',
    ['我在听音乐。', 'Wǒ zài tīng yīnyuè.', 'Tôi đang nghe nhạc.'],
    ['我喜欢一边做饭一边听音乐。', 'Wǒ xǐhuan yìbiān zuò fàn yìbiān tīng yīnyuè.', 'Tôi thích vừa nấu cơm vừa nghe nhạc.'],
    ['我每天晚上都一边做饭一边听音乐。', 'Wǒ měi tiān wǎnshang dōu yìbiān zuò fàn yìbiān tīng yīnyuè.', 'Tối nào tôi cũng vừa nấu cơm vừa nghe nhạc.'],
    ['我每天晚上都一边做饭一边听音乐，一点儿也不累。', 'Wǒ měi tiān wǎnshang dōu yìbiān zuò fàn yìbiān tīng yīnyuè, yìdiǎnr yě bú lèi.', 'Tối nào tôi cũng vừa nấu cơm vừa nghe nhạc, chẳng mệt chút nào.']),
  ladder(2, 'tuy-nhung', '☕', 'Tuy mệt nhưng vui',
    ['我很高兴。', 'Wǒ hěn gāoxìng.', 'Tôi rất vui.'],
    ['虽然很累，但是我很高兴。', 'Suīrán hěn lèi, dànshì wǒ hěn gāoxìng.', 'Tuy rất mệt nhưng tôi rất vui.'],
    ['虽然今天很累，但是我心里很高兴。', 'Suīrán jīntiān hěn lèi, dànshì wǒ xīnli hěn gāoxìng.', 'Tuy hôm nay rất mệt nhưng trong lòng tôi rất vui.'],
    ['虽然今天工作很累，但是见到了老朋友，我很高兴。', 'Suīrán jīntiān gōngzuò hěn lèi, dànshì jiàndàole lǎo péngyou, wǒ hěn gāoxìng.', 'Tuy hôm nay làm việc rất mệt, nhưng gặp được bạn cũ, tôi rất vui.']),
  ladder(2, 'noi-nhanh-qua', '🐢', 'Nói chậm thôi',
    ['你说得太快了。', 'Nǐ shuō de tài kuài le.', 'Bạn nói nhanh quá.'],
    ['你说得太快了，我听不懂。', 'Nǐ shuō de tài kuài le, wǒ tīng bu dǒng.', 'Bạn nói nhanh quá, tôi nghe không hiểu.'],
    ['你说得太快了，能慢一点儿吗？', 'Nǐ shuō de tài kuài le, néng màn yìdiǎnr ma?', 'Bạn nói nhanh quá, chậm một chút được không?'],
    ['对不起，你说得太快了，能再说一次吗？', 'Duìbuqǐ, nǐ shuō de tài kuài le, néng zài shuō yí cì ma?', 'Xin lỗi, bạn nói nhanh quá, có thể nói lại một lần nữa không?']),
  ladder(2, 'tu-nha-den-cong-ty', '🚶', 'Từ nhà đến công ty',
    ['我走路上班。', 'Wǒ zǒulù shàngbān.', 'Tôi đi bộ đi làm.'],
    ['从我家到公司不太远。', 'Cóng wǒ jiā dào gōngsī bú tài yuǎn.', 'Từ nhà tôi đến công ty không xa lắm.'],
    ['从我家到公司走路要十五分钟。', 'Cóng wǒ jiā dào gōngsī zǒulù yào shíwǔ fēnzhōng.', 'Từ nhà tôi đến công ty đi bộ mất mười lăm phút.'],
    ['从我家到公司很近，所以我每天走路上班。', 'Cóng wǒ jiā dào gōngsī hěn jìn, suǒyǐ wǒ měi tiān zǒulù shàngbān.', 'Từ nhà tôi đến công ty rất gần, nên ngày nào tôi cũng đi bộ đi làm.']),
  ladder(2, 've-den-noi-goi', '📞', 'Đến nơi thì gọi',
    ['到了给我打电话。', 'Dàole gěi wǒ dǎ diànhuà.', 'Đến nơi thì gọi cho tôi.'],
    ['你一到家就给我打电话。', 'Nǐ yí dào jiā jiù gěi wǒ dǎ diànhuà.', 'Bạn vừa về đến nhà thì gọi ngay cho tôi.'],
    ['路上慢点儿，一到家就给我打电话。', 'Lùshang màn diǎnr, yí dào jiā jiù gěi wǒ dǎ diànhuà.', 'Đi đường từ từ thôi, vừa về đến nhà thì gọi ngay cho tôi.'],
    ['外边下着雨，路上慢点儿，一到家就给我打电话。', 'Wàibian xiàzhe yǔ, lùshang màn diǎnr, yí dào jiā jiù gěi wǒ dǎ diànhuà.', 'Bên ngoài đang mưa, đi đường từ từ thôi, vừa về đến nhà thì gọi ngay cho tôi.']),
  ladder(2, 'cua-mo', '🚪', 'Cửa đang mở',
    ['门开着呢。', 'Mén kāizhe ne.', 'Cửa đang mở.'],
    ['门开着，灯也开着。', 'Mén kāizhe, dēng yě kāizhe.', 'Cửa đang mở, đèn cũng đang bật.'],
    ['门和灯都开着，可是没有人。', 'Mén hé dēng dōu kāizhe, kěshì méiyǒu rén.', 'Cửa và đèn đều mở, nhưng không có ai.'],
    ['门和灯都开着，他一定没走远。', 'Mén hé dēng dōu kāizhe, tā yídìng méi zǒuyuǎn.', 'Cửa và đèn đều mở, chắc chắn anh ấy chưa đi xa.']),
  ladder(2, 'moi-khach', '🫖', 'Mời khách đến nhà',
    ['欢迎你来我家。', 'Huānyíng nǐ lái wǒ jiā.', 'Chào mừng bạn đến nhà tôi.'],
    ['欢迎你来我家，请坐。', 'Huānyíng nǐ lái wǒ jiā, qǐng zuò.', 'Chào mừng bạn đến nhà tôi, mời ngồi.'],
    ['请坐，你想喝茶还是喝咖啡？', 'Qǐng zuò, nǐ xiǎng hē chá háishi hē kāfēi?', 'Mời ngồi, bạn muốn uống trà hay cà phê?'],
    ['到了我家别客气，想吃什么就吃什么。', 'Dàole wǒ jiā bié kèqi, xiǎng chī shénme jiù chī shénme.', 'Đến nhà tôi đừng khách sáo, muốn ăn gì thì ăn nấy.'])
]

export const EPISODES_2B = [
  episode(2, 'chim-biet-noi', '🦜', 'Con chim biết nói', [
    ['A', '老板，这只鸟会说话吗？', 'Lǎobǎn, zhè zhī niǎo huì shuōhuà ma?', 'Ông chủ, con chim này biết nói không?'],
    ['B', '当然会！它还会说外语呢。', 'Dāngrán huì! Tā hái huì shuō wàiyǔ ne.', 'Đương nhiên là biết! Nó còn biết nói tiếng nước ngoài nữa.'],
    ['A', '真的？多少钱一只？', 'Zhēn de? Duōshao qián yì zhī?', 'Thật à? Bao nhiêu tiền một con?'],
    ['B', '五百块。', 'Wǔbǎi kuài.', 'Năm trăm tệ.'],
    ['A', '可是它一句话都没说。', 'Kěshì tā yí jù huà dōu méi shuō.', 'Nhưng nó có nói câu nào đâu.'],
    ['B', '你跟它说两句，它就会说。', 'Nǐ gēn tā shuō liǎng jù, tā jiù huì shuō.', 'Cô nói với nó vài câu là nó nói thôi.'],
    ['A', '小鸟，你好！啊，它说话了！', 'Xiǎo niǎo, nǐ hǎo! À, tā shuōhuà le!', 'Chim ơi, xin chào! A, nó nói rồi!'],
    ['B', '你看！它说什么了？', 'Nǐ kàn! Tā shuō shénme le?', 'Cô thấy chưa! Nó nói gì vậy?'],
    ['A', '它说：太贵了，别买！', 'Tā shuō: tài guì le, bié mǎi!', 'Nó nói: đắt quá, đừng mua!']
  ], ['这只鸟说什么了？', 'Zhè zhī niǎo shuō shénme le?', 'Con chim nói gì?'], ['它说太贵了，别买。', 'Tā shuō tài guì le, bié mǎi.', 'Nó nói đắt quá, đừng mua.']),
  episode(2, 'viet-cham', '✉️', 'Viết thư cho bà', [
    ['A', '你在写什么？', 'Nǐ zài xiě shénme?', 'Con đang viết gì thế?'],
    ['B', '妈妈，我在给奶奶写信。', 'Māma, wǒ zài gěi nǎinai xiě xìn.', 'Mẹ ơi, con đang viết thư cho bà nội.'],
    ['A', '真是好孩子！', 'Zhēn shì hǎo háizi!', 'Đúng là con ngoan!'],
    ['B', '我已经写了一个小时了。', 'Wǒ yǐjīng xiěle yí gè xiǎoshí le.', 'Con viết được một tiếng rồi.'],
    ['A', '才写了三句？你写得太慢了。', 'Cái xiěle sān jù? Nǐ xiě de tài màn le.', 'Mới được ba câu à? Con viết chậm quá.'],
    ['B', '我是故意的。', 'Wǒ shì gùyì de.', 'Con cố ý mà.'],
    ['A', '为什么要写得这么慢？', 'Wèi shénme yào xiě de zhème màn?', 'Sao phải viết chậm thế?'],
    ['B', '因为奶奶看字看得很慢！', 'Yīnwèi nǎinai kàn zì kàn de hěn màn!', 'Vì bà đọc chữ chậm lắm!']
  ], ['他为什么写得很慢？', 'Tā wèi shénme xiě de hěn màn?', 'Vì sao cậu bé viết chậm?'], ['因为奶奶看字看得很慢。', 'Yīnwèi nǎinai kàn zì kàn de hěn màn.', 'Vì bà đọc chữ rất chậm.']),
  episode(2, 'viet-khi-tat-den', '💡', 'Tắt đèn viết chữ', [
    ['B', '爸爸，关了灯，你能写字吗？', 'Bàba, guānle dēng, nǐ néng xiě zì ma?', 'Bố ơi, tắt đèn rồi bố có viết chữ được không?'],
    ['A', '当然能，这很容易。', 'Dāngrán néng, zhè hěn róngyì.', 'Đương nhiên là được, dễ thôi mà.'],
    ['B', '那你写你的名字，好吗？', 'Nà nǐ xiě nǐ de míngzi, hǎo ma?', 'Vậy bố viết tên của bố nhé?'],
    ['A', '好啊，写在哪儿？', 'Hǎo a, xiě zài nǎr?', 'Được thôi, viết vào đâu?'],
    ['B', '写在这张纸上。', 'Xiě zài zhè zhāng zhǐ shang.', 'Viết lên tờ giấy này ạ.'],
    ['A', '写好了，快开灯吧。', 'Xiěhǎo le, kuài kāi dēng ba.', 'Viết xong rồi, bật đèn lên đi con.'],
    ['B', '不用开灯，谢谢爸爸！', 'Búyòng kāi dēng, xièxie bàba!', 'Không cần bật đèn đâu, con cảm ơn bố!'],
    ['A', '等一下，这是什么纸？', 'Děng yíxià, zhè shì shénme zhǐ?', 'Khoan đã, đây là giấy gì?'],
    ['B', '是我的考卷，只有二十分。', 'Shì wǒ de kǎojuàn, zhǐ yǒu èrshí fēn.', 'Là bài thi của con, chỉ được hai mươi điểm.']
  ], ['爸爸在什么上写了名字？', 'Bàba zài shénme shang xiěle míngzi?', 'Bố đã viết tên lên cái gì?'], ['在孩子的考卷上。', 'Zài háizi de kǎojuàn shang.', 'Lên bài thi của con.']),
  episode(2, 'quen-sinh-nhat', '🎂', 'Quên sinh nhật', [
    ['A', '你知道今天是几号吗？', 'Nǐ zhīdào jīntiān shì jǐ hào ma?', 'Anh biết hôm nay là ngày mấy không?'],
    ['B', '不知道，我看看手机。', 'Bù zhīdào, wǒ kànkan shǒujī.', 'Không biết, để anh xem điện thoại.'],
    ['A', '你忘了今天是什么日子？', 'Nǐ wàngle jīntiān shì shénme rìzi?', 'Anh quên hôm nay là ngày gì rồi à?'],
    ['B', '今天是星期五，不用洗衣服。', 'Jīntiān shì xīngqīwǔ, búyòng xǐ yīfu.', 'Hôm nay thứ Sáu, không phải giặt đồ.'],
    ['A', '我生气了，我去睡觉。', 'Wǒ shēngqì le, wǒ qù shuìjiào.', 'Em giận rồi, em đi ngủ đây.'],
    ['B', '等等，先开一下门好吗？', 'Děngdeng, xiān kāi yíxià mén hǎo ma?', 'Đợi chút, mở cửa giúp anh trước được không?'],
    ['A', '门外有什么？啊，你们都来了！', 'Mén wài yǒu shénme? À, nǐmen dōu lái le!', 'Ngoài cửa có gì? A, mọi người đều đến rồi!'],
    ['B', '生日快乐！我怎么会忘呢？', 'Shēngrì kuàilè! Wǒ zěnme huì wàng ne?', 'Chúc mừng sinh nhật! Sao anh quên được chứ?']
  ], ['今天是谁的生日？', 'Jīntiān shì shéi de shēngrì?', 'Hôm nay là sinh nhật của ai?'], ['是她的生日，他没有忘。', 'Shì tā de shēngrì, tā méiyǒu wàng.', 'Là sinh nhật của cô ấy, anh ấy không quên.']),
  episode(2, 'nham-lop', '🏫', 'Bài hôm nay khó quá', [
    ['A', '你听得懂老师说的话吗？', 'Nǐ tīng de dǒng lǎoshī shuō de huà ma?', 'Cậu nghe hiểu thầy nói gì không?'],
    ['B', '一句都听不懂。', 'Yí jù dōu tīng bu dǒng.', 'Một câu cũng không hiểu.'],
    ['A', '我也是，今天的课真难。', 'Wǒ yě shì, jīntiān de kè zhēn nán.', 'Tớ cũng vậy, bài hôm nay khó thật.'],
    ['B', '同学们好像都听懂了。', 'Tóngxuémen hǎoxiàng dōu tīngdǒng le.', 'Các bạn hình như đều hiểu cả.'],
    ['A', '你认识他们吗？', 'Nǐ rènshi tāmen ma?', 'Cậu có quen họ không?'],
    ['B', '不认识，一个都没见过。', 'Bú rènshi, yí gè dōu méi jiànguo.', 'Không quen, chưa gặp ai bao giờ.'],
    ['A', '我们的英语课在几楼？', 'Wǒmen de Yīngyǔ kè zài jǐ lóu?', 'Lớp tiếng Anh của mình ở tầng mấy?'],
    ['B', '在三楼。', 'Zài sān lóu.', 'Ở tầng ba.'],
    ['A', '这里是二楼！', 'Zhèli shì èr lóu!', 'Đây là tầng hai!']
  ], ['他们为什么听不懂？', 'Tāmen wèi shénme tīng bu dǒng?', 'Vì sao họ nghe không hiểu?'], ['因为他们走错了教室。', 'Yīnwèi tāmen zǒucuòle jiàoshì.', 'Vì họ vào nhầm lớp.']),
  episode(2, 've-nhi', '🥈', 'Con về thứ hai', [
    ['B', '妈妈，我跑步得了第二名！', 'Māma, wǒ pǎobù déle dì èr míng!', 'Mẹ ơi, con chạy được hạng nhì!'],
    ['A', '太好了！你真行！', 'Tài hǎo le! Nǐ zhēn xíng!', 'Tuyệt quá! Con giỏi thật!'],
    ['B', '那我可以吃冰的吗？', 'Nà wǒ kěyǐ chī bīng de ma?', 'Vậy con ăn đồ lạnh được không ạ?'],
    ['A', '可以！第一名是谁？', 'Kěyǐ! Dì yī míng shì shéi?', 'Được! Hạng nhất là ai?'],
    ['B', '是我的同学小月。', 'Shì wǒ de tóngxué Xiǎoyuè.', 'Là bạn Tiểu Nguyệt cùng lớp con.'],
    ['A', '她跑得真快。那第三名呢？', 'Tā pǎo de zhēn kuài. Nà dì sān míng ne?', 'Bạn ấy chạy nhanh thật. Vậy hạng ba thì sao?'],
    ['B', '没有第三名。', 'Méiyǒu dì sān míng.', 'Không có hạng ba ạ.'],
    ['A', '为什么没有？', 'Wèi shénme méiyǒu?', 'Sao lại không có?'],
    ['B', '因为只有我们两个人跑。', 'Yīnwèi zhǐ yǒu wǒmen liǎng gè rén pǎo.', 'Vì chỉ có hai đứa con chạy thôi.']
  ], ['一共有几个人跑步？', 'Yígòng yǒu jǐ gè rén pǎobù?', 'Có tất cả mấy người chạy?'], ['只有两个人。', 'Zhǐ yǒu liǎng gè rén.', 'Chỉ có hai người.']),
  episode(2, 'hang-xom-hat', '🎤', 'Hàng xóm hay hát', [
    ['B', '你好，我住在你家楼下。', 'Nǐ hǎo, wǒ zhù zài nǐ jiā lóuxià.', 'Chào cô, tôi ở tầng dưới nhà cô.'],
    ['A', '你好！请问有事吗？', 'Nǐ hǎo! Qǐngwèn yǒu shì ma?', 'Chào anh! Có việc gì không ạ?'],
    ['B', '每天晚上都是你在唱歌吗？', 'Měi tiān wǎnshang dōu shì nǐ zài chànggē ma?', 'Tối nào cũng là cô hát à?'],
    ['A', '对，真不好意思，声音太大了吧？', 'Duì, zhēn bù hǎoyìsi, shēngyīn tài dà le ba?', 'Vâng, thật ngại quá, tiếng to quá phải không?'],
    ['B', '不是，你唱得很好听。', 'Bú shì, nǐ chàng de hěn hǎotīng.', 'Không, cô hát hay lắm.'],
    ['A', '真的吗？谢谢！', 'Zhēn de ma? Xièxie!', 'Thật ạ? Cảm ơn anh!'],
    ['B', '可是那个歌，你每次只唱一半。', 'Kěshì nàge gē, nǐ měi cì zhǐ chàng yíbàn.', 'Nhưng bài đó lần nào cô cũng chỉ hát một nửa.'],
    ['A', '因为后面的我不会。', 'Yīnwèi hòumiàn de wǒ bú huì.', 'Vì đoạn sau tôi không biết.'],
    ['B', '我教你吧，我想早点儿睡觉！', 'Wǒ jiāo nǐ ba, wǒ xiǎng zǎo diǎnr shuìjiào!', 'Để tôi dạy cô, tôi muốn được ngủ sớm!']
  ], ['他为什么要教她唱歌？', 'Tā wèi shénme yào jiāo tā chànggē?', 'Vì sao anh ấy muốn dạy cô ấy hát?'], ['因为她每次只唱一半。', 'Yīnwèi tā měi cì zhǐ chàng yíbàn.', 'Vì lần nào cô ấy cũng chỉ hát một nửa.']),
  episode(2, 'tin-nhan-cua-ba', '👵', 'Tin nhắn của bà', [
    ['A', '你怎么不回我的短信？', 'Nǐ zěnme bù huí wǒ de duǎnxìn?', 'Sao cháu không trả lời tin nhắn của bà?'],
    ['B', '奶奶，我没看到您的短信啊。', 'Nǎinai, wǒ méi kàndào nín de duǎnxìn a.', 'Bà ơi, cháu có thấy tin nhắn nào của bà đâu.'],
    ['A', '我每天都问你吃饭了没有。', 'Wǒ měi tiān dōu wèn nǐ chīfàn le méiyǒu.', 'Ngày nào bà cũng hỏi cháu ăn cơm chưa mà.'],
    ['B', '您看看，是不是写错号了？', 'Nín kànkan, shì bu shì xiěcuò hào le?', 'Bà xem thử có phải bà ghi nhầm số không?'],
    ['A', '啊，真的错了！', 'À, zhēn de cuò le!', 'Ôi, nhầm thật rồi!'],
    ['B', '那个人回您了吗？', 'Nàge rén huí nín le ma?', 'Người đó có trả lời bà không?'],
    ['A', '回了，他每天都说：吃了，谢谢奶奶。', 'Huí le, tā měi tiān dōu shuō: chī le, xièxie nǎinai.', 'Có, ngày nào cậu ấy cũng nói: cháu ăn rồi, cảm ơn bà.'],
    ['B', '他真是个好人。', 'Tā zhēn shì gè hǎorén.', 'Anh ấy tốt thật đấy.'],
    ['A', '昨天他说：奶奶，您也多吃点儿。', 'Zuótiān tā shuō: nǎinai, nín yě duō chī diǎnr.', 'Hôm qua cậu ấy còn nói: bà ơi, bà cũng ăn nhiều vào nhé.']
  ], ['奶奶的短信发对了吗？', 'Nǎinai de duǎnxìn fāduì le ma?', 'Tin nhắn của bà có gửi đúng người không?'], ['没有，她发给了别人。', 'Méiyǒu, tā fā gěile biérén.', 'Không, bà đã gửi cho người khác.'])
]

export const RADIO_CAST_2B = {
  'dai-chim-biet-noi': ['lady', 'uncle'],
  'dai-viet-cham': ['aunt', 'kidboy'],
  'dai-viet-khi-tat-den': ['uncle', 'kidboy'],
  'dai-quen-sinh-nhat': ['woman', 'youngman'],
  'dai-nham-lop': ['girl', 'boy'],
  'dai-ve-nhi': ['aunt', 'kidgirl'],
  'dai-hang-xom-hat': ['woman', 'man'],
  'dai-tin-nhan-cua-ba': ['granny', 'girl']
}

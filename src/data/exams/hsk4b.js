// De thi thu HSK4 so 2. Quy uoc soan de nam o dau src/data/exams.js.
// Doan nghe va doan doc dung chung cho nhieu cau hoi
const HOMEWORK = {
  say: '我 是 小学 老师 。 上 个 周末 ， 我 没有 让 学生 写 作业 ， 而是 请 他们 回家 帮 父母 做 一 件 事 ， 然后 写 下 自己 的 感受 。 有 一 个 平时 很 调皮 的 男孩儿 这样 写 ： “ 我 只 洗 了 一 次 碗 ， 腰 就 疼 了 。 妈妈 每天 洗 三 次 ， 却 从来 不 说 累 。 ” 读 到 这儿 ， 我 感动 得 哭 了 。',
  vi: 'Tôi là giáo viên tiểu học. Cuối tuần trước tôi không giao bài tập mà nhờ các em về nhà giúp bố mẹ làm một việc rồi viết lại cảm nhận. Có một cậu bé thường ngày rất nghịch viết: "Em chỉ rửa bát một lần mà đã đau lưng. Mẹ mỗi ngày rửa ba lần, vậy mà chưa bao giờ kêu mệt." Đọc đến đó, tôi cảm động phát khóc.'
}
const TRIP = {
  say: '各位 同事 ， 下 个 星期六 ， 公司 请 大家 去 城 外 爬山 。 早上 八 点 在 公司 门口 集合 ， 坐 大巴 去 ， 大概 一 个 小时 就 能 到 。 公司 会 准备 午饭 和 矿泉水 ， 不过 山 上 比较 冷 ， 请 大家 自己 带 一 件 厚 外套 。 如果 那天 下雨 ， 活动 就 推迟 到 星期天 。 想 带 孩子 参加 的 同事 ， 请 提前 告诉 小李 。',
  vi: 'Các đồng nghiệp thân mến, thứ Bảy tuần sau công ty mời mọi người đi leo núi ngoài thành phố. 8 giờ sáng tập trung ở cổng công ty, đi xe khách, khoảng một tiếng là đến. Công ty chuẩn bị bữa trưa và nước khoáng, nhưng trên núi khá lạnh, mọi người tự mang một áo khoác dày. Nếu hôm đó mưa thì hoãn sang Chủ nhật. Ai muốn đưa con đi cùng xin báo trước cho Tiểu Lý.'
}
const EGGS = {
  say: '刚 到 国外 留学 的 时候 ， 我 连 鸡蛋 都 不 会 做 。 有 一 天 特别 想 家 ， 我 就 打 电话 问 妈妈 鸡蛋 汤 怎么 做 。 我 按照 她 说 的 做 了 半天 ， 结果 放 的 不 是 盐 ， 是 糖 ， 甜 得 没法儿 喝 。 过 了 一会儿 ， 我 忽然 发现 ， 妈妈 接 电话 的 时候 ， 中国 正是 早上 四 点 。 可是 她 什么 也 没 说 。',
  vi: 'Hồi mới ra nước ngoài du học, đến món trứng tôi cũng không biết nấu. Có hôm nhớ nhà quá, tôi gọi điện hỏi mẹ cách nấu canh trứng. Tôi làm theo lời mẹ cả buổi, cuối cùng lại nhầm đường thành muối, ngọt không uống nổi. Lát sau tôi chợt nhận ra, lúc mẹ nghe máy, ở Trung Quốc đang là 4 giờ sáng. Vậy mà mẹ chẳng nói gì cả.'
}
const BARBER = {
  say: '我 家 附近 有 一 家 理发 店 ， 老板 王 叔叔 每 个 星期一 都 不 开 门 。 刚 开始 ， 大家 以为 他 在 家 休息 ， 后来 才 知道 ， 那天 他 要 去 医院 ， 免费 给 住院 的 老人 理发 。 有人 问 他 为什么 这么 做 ， 他 笑 着 说 ： “ 头发 整齐 了 ， 人 就 有 精神 ， 病 也 会 好 得 快 一些 。 ”',
  vi: 'Gần nhà tôi có một tiệm cắt tóc, chú Vương chủ tiệm thứ Hai nào cũng đóng cửa. Lúc đầu mọi người tưởng chú nghỉ ở nhà, sau mới biết hôm đó chú đến bệnh viện cắt tóc miễn phí cho người già nằm viện. Có người hỏi vì sao chú làm vậy, chú cười nói: "Tóc gọn gàng thì người mới có tinh thần, bệnh cũng mau khỏi hơn."'
}
const LIST = {
  text: '你 有 没有 这样 的 经历 ： 去 超市 只 想 买 一 瓶 牛奶 ， 回家 的 时候 却 买 了 两 大 包 东西 ？ 其实 ， 超市 常常 把 牛奶 、 鸡蛋 放 在 最 里面 ， 顾客 要 经过 许多 商品 才 能 走 到 那儿 。 想 少 花 钱 ， 有 两 个 简单 的 办法 ： 第一 ， 出门 前 把 要 买 的 东西 写 下来 ； 第二 ， 吃 饱 了 再 去 ， 因为 人 饿 的 时候 ， 看见 什么 都 想 买 。',
  vi: 'Bạn đã bao giờ thế này chưa: đi siêu thị chỉ định mua một chai sữa, lúc về lại mua hẳn hai túi đồ to? Thật ra siêu thị thường đặt sữa, trứng ở tận bên trong, khách phải đi qua rất nhiều hàng hóa mới tới được. Muốn đỡ tốn tiền có hai cách đơn giản: một là trước khi đi viết ra những thứ cần mua; hai là ăn no rồi hãy đi, vì lúc đói nhìn thấy gì cũng muốn mua.'
}
const INTERVIEW = {
  text: '第一 次 参加 面试 ， 很多 人 都 会 紧张 。 要 想 给 别人 留下 好 印象 ， 首先 要 提前 了解 那 家 公司 的 情况 ； 其次 要 穿 得 整齐 、 干净 ， 最好 早 到 十 分钟 。 回答 问题 时 ， 不要 着急 ， 声音 要 清楚 。 如果 遇到 不 懂 的 问题 ， 也 不用 害怕 ， 直接 说 “ 这个 我 还 不 太 了解 ” ， 比 随便 乱 说 好 得 多 。',
  vi: 'Lần đầu đi phỏng vấn, nhiều người đều căng thẳng. Muốn để lại ấn tượng tốt, trước hết phải tìm hiểu trước về công ty đó; tiếp theo phải ăn mặc gọn gàng, sạch sẽ, tốt nhất đến sớm mười phút. Khi trả lời đừng vội, giọng phải rõ ràng. Nếu gặp câu không biết cũng không cần sợ, nói thẳng "phần này em chưa hiểu rõ lắm" còn tốt hơn nhiều so với nói bừa.'
}
const BUS = {
  text: '小王 是 一 位 公共汽车 司机 。 每天 早上 ， 都 有 一 位 老奶奶 坐 他 的 车 。 奇怪 的 是 ， 她 从来 不 下车 ， 到 了 最后 一 站 ， 又 跟着 车 坐 回来 。 有 一 天 下 大雪 ， 车上 只有 他们 两 个 人 ， 小王 终于 问 她 ： “ 奶奶 ， 您 到底 要 去 哪儿 啊 ？ ” 老奶奶 笑 着 说 ： “ 我 哪儿 也 不 去 。 我 丈夫 以前 就 开 这 路 车 ， 开 了 三十 年 。 他 去年 走 了 ， 我 坐 在 这儿 ， 就 好像 他 还 在 前面 开车 。 ” 小王 听 了 ， 好 一会儿 没 说 出 话 来 。 从 那 以后 ， 他 每天 都 会 在 司机 后面 的 座位 上 放 一 张 纸 ， 上面 写 着 ： “ 这 是 老奶奶 的 座位 。 ”',
  vi: 'Tiểu Vương là tài xế xe buýt. Sáng nào cũng có một bà cụ đi xe của anh. Lạ là bà không bao giờ xuống, đến bến cuối lại theo xe ngồi về. Một hôm tuyết rơi dày, trên xe chỉ có hai người, cuối cùng Tiểu Vương cũng hỏi bà: "Bà ơi, rốt cuộc bà muốn đi đâu ạ?" Bà cười nói: "Bà chẳng đi đâu cả. Ngày trước chồng bà lái đúng tuyến này, lái ba mươi năm. Năm ngoái ông ấy đi rồi, bà ngồi đây cứ như ông vẫn đang lái xe ở phía trước." Tiểu Vương nghe xong, một lúc lâu không nói nên lời. Từ đó, ngày nào anh cũng đặt trên ghế sau lưng tài xế một tờ giấy, trên đó viết: "Đây là chỗ ngồi của bà."'
}

// Doan van co nhieu cho trong: moi cau hoi dien mot cho, cac cho con lai hien so thu tu
const fill = (text, mark) => text.replace(mark, '___')
const PAINT = {
  text: '妈妈 六十 岁 那 年 ， 突然 说 想 学 画 画儿 。 我们 都 以为 她 只是 随便 说 一 说 ， ① ， 第二 天 她 就 去 报 了 名 。 刚 开始 ， 她 画 的 猫 看起来 像 一 只 狗 ， ② ， 可是 她 一点儿 也 不 生气 ， 每天 晚上 还 坚持 练习 。 上个月 ， 她 的 画儿 出现 在 了 报纸 上 。 拿 着 那 张 报纸 ， ③ ， 像 个 得 了 第一 名 的 孩子 。',
  vi: 'Năm mẹ sáu mươi tuổi, bỗng nhiên mẹ nói muốn học vẽ. Chúng tôi đều tưởng mẹ chỉ nói vậy thôi, không ngờ mẹ nói là làm, hôm sau đã đi đăng ký. Lúc đầu con mèo mẹ vẽ trông như con chó, cả nhà xem xong đều cười, nhưng mẹ chẳng giận chút nào, tối nào cũng kiên trì luyện tập. Tháng trước tranh của mẹ được in trên báo. Cầm tờ báo đó, mẹ cười rất tươi, như đứa trẻ được hạng nhất.'
}
const TOYS = {
  text: '孩子 的 玩具 越 买 越 多 ， 很多 只 玩儿 了 几 天 就 放 在 一边 了 。 为了 减少 浪费 ， 我们 这儿 开 了 一 家 “ 玩具 图书馆 ” 。 在 这里 ， ① ， 一 次 可以 借 两 个 ， 两 个 星期 以内 送 回来 就 行 。 如果 不 小心 弄 坏 了 ， ② ， 工作 人员 会 教 孩子 自己 修理 。 刚 开 门 的 时候 ， 这里 只有 三十 多 个 玩具 ， ③ ， 现在 已经 有 五百 多 个 了 。 爸爸 妈妈 们 说 ， 这样 做 不但 省 了 钱 ， ④ 。',
  vi: 'Đồ chơi của trẻ càng mua càng nhiều, nhiều món chỉ chơi vài ngày là bỏ một bên. Để bớt lãng phí, chỗ chúng tôi mở một "thư viện đồ chơi". Ở đây trẻ có thể mượn đồ chơi như mượn sách, mỗi lần mượn được hai món, trả trong hai tuần là được. Nếu lỡ làm hỏng cũng không cần trả thêm tiền, nhân viên sẽ dạy trẻ tự tay sửa. Lúc mới mở chỉ có hơn ba mươi món, sau này nhiều gia đình đem đồ chơi cũ đến tặng, giờ đã có hơn năm trăm món. Các bố mẹ nói làm vậy không những đỡ tốn tiền mà còn khiến trẻ biết giữ gìn đồ đạc hơn.'
}

export const HSK4_B = {
  key: 'hsk4-2', hsk: 4, title: 'Đề số 2', pinyin: false,
  sections: [
    {
      key: 'listen', name: 'Nghe', hanzi: '听力', minutes: 20,
      parts: [
        {
          type: 'choice', kind: 'text', guide: 'Nghe hội thoại ngắn và câu hỏi, chọn đáp án đúng',
          items: [
            { say: '男： 你 不 是 去 理发 了 吗 ？ 怎么 看起来 跟 早上 一样 ？/女： 理发 店 里 人 太 多 了 ， 我 等 了 半 个 小时 就 回来 了 。', q: '女 的 为什么 没 理发 ？', o: ['人 太 多', '店 没 开 门', '价格 太 贵', '忘 带 钱 了'], vi: 'Chẳng phải em đi cắt tóc à? Sao trông vẫn như buổi sáng? Tiệm đông quá, em đợi nửa tiếng rồi về. Hỏi: Vì sao người nữ chưa cắt tóc?' },
            { say: '女： 先生 ， 您 的 行李 超过 了 二十 公斤 ， 需要 另外 付 钱 。/男： 那 我 拿 几 本 书 出来 ， 放 在 包 里 可以 吗 ？', q: '他们 最 可能 在 哪儿 ？', o: ['机场', '银行', '图书馆', '邮局'], vi: 'Thưa anh, hành lý của anh quá 20 cân, phải trả thêm tiền. Vậy tôi lấy mấy quyển sách ra để vào túi xách được không? Hỏi: Họ có thể đang ở đâu nhất?' },
            { say: '男： 这 条 蓝色 的 裙子 很 适合 你 ， 就 买 这 条 吧 。/女： 好看 是 好看 ， 可是 腰 这儿 有点儿 紧 ， 坐下 来 不 舒服 。', q: '女 的 觉得 裙子 怎么样 ？', o: ['腰 有点儿 紧', '颜色 不 好看', '太 长 了', '质量 很 差'], vi: 'Chiếc váy xanh này rất hợp với em, mua chiếc này đi. Đẹp thì đẹp, nhưng eo hơi chật, ngồi xuống khó chịu. Hỏi: Người nữ thấy chiếc váy thế nào?' },
            { say: '女： 会议 不 是 九 点 开始 吗 ？ 怎么 一 个 人 都 没有 ？/男： 你 没 看 邮件 吗 ？ 改 到 下午 两 点 了 。', q: '会议 什么 时候 开始 ？', o: ['下午 两 点', '上午 九 点', '中午 十一 点', '明天 早上'], vi: 'Chẳng phải 9 giờ họp sao? Sao không có ai thế này? Em không xem thư điện tử à? Đổi sang 2 giờ chiều rồi. Hỏi: Khi nào bắt đầu họp?' },
            { say: '男： 你 弟弟 今年 毕业 了 吧 ？ 找到 工作 没有 ？/女： 他 不 想 上班 ， 打算 跟 朋友 一起 开 一 家 书店 。', q: '弟弟 有 什么 打算 ？', o: ['开 书店', '继续 读书', '出国 留学', '去 公司 上班'], vi: 'Em trai em năm nay tốt nghiệp rồi nhỉ? Tìm được việc chưa? Nó không muốn đi làm, định cùng bạn mở một hiệu sách. Hỏi: Em trai có dự định gì?' },
            { say: '女： 我 的 眼镜 呢 ？ 刚才 还 在 桌子 上 。/男： 你 再 好好 想想 ， 它 不 是 在 你 头 上 吗 ？', q: '眼镜 在 哪儿 ？', o: ['女 的 头 上', '桌子 上', '男 的 手 里', '沙发 下面'], vi: 'Kính của em đâu? Vừa nãy còn trên bàn mà. Em nghĩ kỹ lại xem, chẳng phải nó đang ở trên đầu em sao? Hỏi: Kính ở đâu?' },
            { say: '男： 对不起 ， 你 借 给 我 的 伞 找 不 到 了 ， 我 给 你 买 了 一 把 新 的 。/女： 不用 买 啊 ， 那 把 伞 早就 旧 了 。', q: '男 的 为什么 说 对不起 ？', o: ['找 不 到 伞 了', '来 晚 了', '说 错 了 话', '忘 了 带 钱'], vi: 'Xin lỗi nhé, cái ô bạn cho mình mượn mình tìm không thấy nữa, mình mua cho bạn cái mới. Không cần mua đâu, cái ô đó cũ từ lâu rồi. Hỏi: Vì sao người nam xin lỗi?' },
            { say: '女： 你 昨天 的 表演 太 精彩 了 ， 我 一直 在 笑 。/男： 真 的 吗 ？ 其实 我 忘 了 两 句 话 ， 紧张 得 腿 都 不 会 动 了 。', q: '男 的 表演 时 怎么样 ？', o: ['很 紧张', '很 得意', '很 伤心', '很 生气'], vi: 'Buổi diễn hôm qua của anh hay quá, em cười suốt. Thật à? Thật ra anh quên mất hai câu, căng thẳng đến cứng cả chân. Hỏi: Lúc biểu diễn người nam thế nào?' },
            { say: '男： 天气 预报 说 今天 下午 会 下 大 雨 ， 咱们 还 去 爬山 吗 ？/女： 还是 下次 吧 ， 今天 在 家 包 饺子 怎么样 ？', q: '女 的 建议 今天 做 什么 ？', o: ['包 饺子', '去 爬山', '看 电影', '去 买 伞'], vi: 'Dự báo thời tiết nói chiều nay mưa to, mình còn đi leo núi không? Thôi để hôm khác, hôm nay ở nhà gói sủi cảo nhé? Hỏi: Người nữ đề nghị hôm nay làm gì?' },
            { say: '女： 儿子 今天 怎么 主动 洗 碗 了 ？/男： 他 想 让 你 给 他 买 新 球鞋 ， 当然 要 好好 表现 一下 。', q: '儿子 为什么 洗 碗 ？', o: ['想 要 新 鞋', '老师 要求 的', '妈妈 生病 了', '他 喜欢 洗 碗'], vi: 'Sao hôm nay con trai chủ động rửa bát thế? Nó muốn em mua giày thể thao mới, đương nhiên phải thể hiện cho tốt chứ. Hỏi: Vì sao con trai rửa bát?' },
            { say: '男： 你 好 ， 请 问 这儿 能 用 信用卡 吗 ？/女： 对不起 ， 机器 坏 了 ， 您 可以 付 现金 或者 用 手机 。', q: '男 的 可以 怎么 付 钱 ？', o: ['付 现金', '用 信用卡', '明天 再 付', '请 朋友 付'], vi: 'Chào chị, cho hỏi ở đây dùng thẻ tín dụng được không? Xin lỗi, máy hỏng rồi, anh có thể trả tiền mặt hoặc dùng điện thoại. Hỏi: Người nam có thể trả tiền thế nào?' },
            { say: '女： 我们 家 的 猫 最近 胖 了 不少 ， 是不是 吃 得 太 多 了 ？/男： 不 只 是 吃 得 多 ， 它 每天 睡 十 几 个 小时 ， 根本 不 动 。', q: '关于 猫 ， 可以 知道 什么 ？', o: ['很 少 运动', '生病 了', '不 爱 吃 东西', '晚上 不 睡觉'], vi: 'Con mèo nhà mình dạo này béo lên nhiều, có phải ăn nhiều quá không? Không chỉ ăn nhiều, mỗi ngày nó ngủ hơn chục tiếng, chẳng vận động gì cả. Hỏi: Có thể biết gì về con mèo?' },
            { say: '男： 你 怎么 不 坐 电梯 ， 自己 走 上来 了 ？/女： 我 在 办公室 坐 了 一 天 ， 正好 活动 活动 。', q: '女 的 为什么 走 楼梯 ？', o: ['想 活动 一下', '电梯 坏 了', '等 不 到 电梯', '怕 坐 电梯'], vi: 'Sao em không đi thang máy mà đi bộ lên? Em ngồi văn phòng cả ngày rồi, tiện vận động một chút. Hỏi: Vì sao người nữ đi thang bộ?' },
            { say: '女： 这 部 电影 的 票 真 难 买 ， 我 排 了 一 个 小时 的 队 。/男： 你 应该 早 点儿 告诉 我 ， 我 昨天 就 在 网上 买 好 了 两 张 。', q: '关于 男 的 ， 可以 知道 什么 ？', o: ['已经 买 了 票', '也 去 排队 了', '不 喜欢 电影', '昨天 看 完 电影 了'], vi: 'Vé phim này khó mua thật, em xếp hàng cả tiếng. Em phải nói anh sớm chứ, hôm qua anh đã mua sẵn hai vé trên mạng rồi. Hỏi: Có thể biết gì về người nam?' }
          ]
        },
        {
          type: 'choice', kind: 'text', guide: 'Nghe hội thoại dài hoặc đoạn văn, chọn đáp án đúng',
          items: [
            { say: '男： 你 好 ， 我 昨天 在 你们 这儿 买 的 牛奶 已经 坏 了 ， 味道 是 酸 的 。/女： 真 对不起 ， 您 带 发票 了 吗 ？/男： 带 了 ， 你 看 一下 。/女： 好 的 ， 我 马上 给 您 换 一 瓶 新 的 。', q: '牛奶 有 什么 问题 ？', o: ['已经 坏 了', '味道 太 甜', '瓶子 破 了', '价格 不 对'], vi: 'Chào chị, sữa tôi mua ở đây hôm qua đã hỏng rồi, vị bị chua. Thật xin lỗi, anh có mang hóa đơn không? Có, chị xem đi. Vâng, tôi đổi ngay cho anh chai mới. Hỏi: Sữa có vấn đề gì?' },
            { say: '女： 您 好 ， 我 的 自行车 能 修 好 吗 ？/男： 能 修 ， 不过 你 这 辆 车 太 旧 了 ， 修 的 钱 够 买 半 辆 新 的 了 。/女： 没关系 ， 这 是 我 爸爸 送 给 我 的 生日 礼物 ， 我 不 想 换 。/男： 那 你 明天 下午 来 取 吧 。', q: '女 的 为什么 不 换 新 车 ？', o: ['车 是 爸爸 送 的', '新 车 太 贵', '车 没有 坏', '她 不 常 骑车'], vi: 'Bác ơi, xe đạp của cháu sửa được không? Sửa được, nhưng xe này cũ quá, tiền sửa đủ mua nửa chiếc mới rồi. Không sao, đây là quà sinh nhật bố tặng, cháu không muốn thay. Vậy chiều mai cháu đến lấy nhé. Hỏi: Vì sao người nữ không đổi xe mới?' },
            { say: '男： 我 想 办 一 张 健身 卡 ， 你们 这儿 怎么 收费 ？/女： 一 个 月 三百 ， 一 年 两 千 。/男： 一 年 的 便宜 不少 ， 不过 我 怕 坚持 不 下来 。/女： 那 您 可以 先 办 一 个 月 的 试试 。', q: '男 的 担心 什么 ？', o: ['坚持 不 下来', '没有 时间', '离 家 太 远', '教练 不 专业'], vi: 'Tôi muốn làm thẻ tập thể hình, ở đây thu phí thế nào? Một tháng 300, một năm 2000. Loại một năm rẻ hơn nhiều, nhưng tôi sợ không kiên trì nổi. Vậy anh có thể làm thử một tháng trước. Hỏi: Người nam lo điều gì?' },
            { say: '女： 小明 ， 你 的 作文 写 得 真 好 ， 能 在 班 里 给 大家 读 一下 吗 ？/男： 老师 ， 我 有点儿 不好意思 ， 换 别人 吧 。/女： 别 害怕 ， 你 写 奶奶 的 那 一 段 特别 让 人 感动 。/男： 那 好 吧 ， 我 试 一下 。', q: '老师 希望 小明 做 什么 ？', o: ['读 作文', '重新 写 作文', '照顾 奶奶', '帮助 同学'], vi: 'Tiểu Minh, bài văn của em viết hay lắm, đọc cho cả lớp nghe được không? Thưa cô, em ngại lắm, cô đổi bạn khác đi ạ. Đừng sợ, đoạn em viết về bà rất cảm động. Vâng, vậy em thử ạ. Hỏi: Cô giáo mong Tiểu Minh làm gì?' },
            { say: '男： 你 怎么 买 了 这么 多 巧克力 ？/女： 今天 打折 ， 买 一 包 送 一 包 。/男： 可是 你 上 星期 不 是 说 要 减肥 吗 ？/女： 这些 是 送 给 同事 的 ， 我 只 吃 一 块 ， 真 的 就 一 块 。', q: '巧克力 主要 是 给 谁 的 ？', o: ['同事', '男 的', '孩子', '父母'], vi: 'Sao em mua nhiều sô-cô-la thế? Hôm nay khuyến mãi, mua một gói tặng một gói. Nhưng tuần trước em nói muốn giảm cân mà? Mấy cái này để tặng đồng nghiệp, em chỉ ăn một miếng, thật sự chỉ một miếng thôi. Hỏi: Sô-cô-la chủ yếu để cho ai?' },
            { say: '女： 听说 你 要 离开 北京 了 ？/男： 对 ， 公司 让 我 去 上海 负责 新 的 项目 。/女： 那 你 爱人 和 孩子 怎么办 ？/男： 他们 先 留 在 这儿 ， 等 孩子 放 暑假 了 再 搬 过去 。', q: '男 的 为什么 去 上海 ？', o: ['工作 需要', '孩子 上学', '想 换 环境', '照顾 父母'], vi: 'Nghe nói anh sắp rời Bắc Kinh? Đúng vậy, công ty cử tôi đến Thượng Hải phụ trách dự án mới. Thế vợ con anh thì sao? Họ ở lại đây trước, đợi con nghỉ hè rồi mới chuyển qua. Hỏi: Vì sao người nam đi Thượng Hải?' },
            { say: '男： 喂 ， 我 到 了 ， 你 在 哪儿 呢 ？/女： 我 就 在 电影院 门口 啊 ， 怎么 没 看见 你 ？/男： 我 也 在 门口 。 等 一下 ， 你 说 的 是 哪个 电影院 ？/女： 天 啊 ， 我 在 火车站 旁边 的 那 家 ！', q: '他们 为什么 没 见 到 面 ？', o: ['地方 不 一样', '男 的 迟到 了', '电影院 关 门 了', '女 的 没 出门'], vi: 'A lô, anh đến rồi, em đang ở đâu? Em ở ngay cổng rạp chiếu phim đây, sao không thấy anh? Anh cũng ở cổng. Khoan đã, em nói rạp nào? Trời ơi, em ở rạp cạnh ga tàu! Hỏi: Vì sao họ không gặp được nhau?' },
            { say: '女： 昨天 的 足球 比赛 你 看 了 吗 ？/男： 看 了 ， 前面 我们 一直 输 ， 我 气 得 把 电视 关 了 。/女： 你 没 看到 最后 吗 ？ 最后 十 分钟 我们 进 了 两 个 球 ！/男： 是 啊 ， 今天 早上 看 新闻 我 才 知道 赢 了 。', q: '关于 那 场 比赛 ， 可以 知道 什么 ？', o: ['最后 赢 了', '最后 输 了', '推迟 了', '男 的 看 完 了'], vi: 'Trận bóng hôm qua anh xem không? Có, đoạn đầu đội mình thua suốt, anh tức quá tắt tivi luôn. Anh không xem đoạn cuối à? Mười phút cuối mình ghi hai bàn đấy! Ừ, sáng nay xem tin tức anh mới biết là thắng. Hỏi: Có thể biết gì về trận đấu đó?' },
            { say: '男： 你 每天 都 坐 地铁 上班 ， 不 觉得 人 太 多 吗 ？/女： 人 多 是 多 ， 但是 从来 不 堵车 ， 我 还 能 听 半 个 小时 的 中文 广播 。/男： 原来 是 这样 ， 你 的 听力 进步 真 快 。/女： 哈哈 ， 你 也 可以 试试 啊 。', q: '女 的 在 地铁 上 做 什么 ？', o: ['听 广播', '看 小说', '睡觉', '写 邮件'], vi: 'Ngày nào em cũng đi tàu điện ngầm đi làm, không thấy đông quá à? Đông thì đông, nhưng không bao giờ tắc đường, em còn nghe được nửa tiếng đài tiếng Trung. Ra là vậy, kỹ năng nghe của em tiến bộ nhanh thật. Ha ha, anh cũng thử đi. Hỏi: Trên tàu điện ngầm người nữ làm gì?' },
            { say: '女： 大夫 ， 我 最近 眼睛 总是 又 干 又 疼 。/男： 你 每天 看 多 长 时间 的 电脑 ？/女： 差不多 十 个 小时 ， 晚上 还 看 手机 。/男： 问题 不 大 ， 但是 要 少 看 手机 ， 每 过 一 个 小时 就 让 眼睛 休息 一会儿 。', q: '大夫 让 女 的 怎么 做 ？', o: ['多 让 眼睛 休息', '马上 做 手术', '每天 吃 药', '换 新 的 眼镜'], vi: 'Bác sĩ ơi, dạo này mắt tôi cứ vừa khô vừa đau. Mỗi ngày chị nhìn máy tính bao lâu? Khoảng mười tiếng, tối còn xem điện thoại. Không có gì nghiêm trọng, nhưng phải bớt xem điện thoại, cứ mỗi tiếng lại cho mắt nghỉ một lát. Hỏi: Bác sĩ bảo người nữ làm gì?' },
            { ...HOMEWORK, q: '老师 让 学生 周末 做 什么 ？', o: ['帮 父母 做事', '写 作业', '去 看 爷爷', '参加 比赛'], vi: `${HOMEWORK.vi} Hỏi: Cô giáo bảo học sinh cuối tuần làm gì?` },
            { ...HOMEWORK, q: '那个 男孩儿 明白 了 什么 ？', o: ['妈妈 很 不 容易', '洗 碗 很 有意思', '作业 太 多 了', '老师 很 严格'], vi: `${HOMEWORK.vi} Hỏi: Cậu bé đó đã hiểu ra điều gì?` },
            { ...TRIP, q: '大家 需要 自己 带 什么 ？', o: ['厚 外套', '午饭', '矿泉水', '一 把 伞'], vi: `${TRIP.vi} Hỏi: Mọi người cần tự mang gì?` },
            { ...TRIP, q: '如果 星期六 下雨 ， 会 怎么样 ？', o: ['改 到 星期天', '活动 取消', '去 别的 地方', '开 自己 的 车 去'], vi: `${TRIP.vi} Hỏi: Nếu thứ Bảy mưa thì sao?` },
            { ...EGGS, q: '他 做 的 汤 为什么 不 好 喝 ？', o: ['放 的 是 糖 ， 不 是 盐', '盐 放 多 了', '鸡蛋 坏 了', '忘 了 放 水'], vi: `${EGGS.vi} Hỏi: Vì sao món canh anh ấy nấu không ngon?` },
            { ...EGGS, q: '关于 妈妈 ， 可以 知道 什么 ？', o: ['早上 四 点 接 了 电话', '批评 了 他', '不 想 接 电话', '不 会 做 汤'], vi: `${EGGS.vi} Hỏi: Có thể biết gì về người mẹ?` },
            { ...BARBER, q: '王 叔叔 星期一 去 哪儿 ？', o: ['医院', '学校', '公园', '市场'], vi: `${BARBER.vi} Hỏi: Thứ Hai chú Vương đi đâu?` },
            { ...BARBER, q: '根据 这 段 话 ， 王 叔叔 是 一 个 什么样 的 人 ？', o: ['热心', '粗心', '不 爱 说话', '身体 不 好'], vi: `${BARBER.vi} Hỏi: Theo đoạn này, chú Vương là người thế nào?` }
          ]
        }
      ]
    },
    {
      key: 'read', name: 'Đọc', hanzi: '阅读', minutes: 30,
      parts: [
        {
          type: 'pool', kind: 'text', guide: 'Chọn từ điền vào chỗ trống. Mỗi từ dùng một lần', extra: '流利',
          items: [
            { text: '这 次 活动 由 小李 ___ ， 大家 有 问题 可以 去 找 他 。', a: '负责', vi: 'Hoạt động lần này do Tiểu Lý phụ trách, mọi người có vấn đề gì có thể đi tìm anh ấy.' },
            { text: '爷爷 已经 八十 岁 了 ， ___ 每天 坚持 学习 英语 。', a: '仍然', vi: 'Ông đã tám mươi tuổi rồi mà vẫn kiên trì học tiếng Anh mỗi ngày.' },
            { text: '这 个 菜 的 ___ 很 特别 ， 又 酸 又 甜 。', a: '味道', vi: 'Món này có vị rất đặc biệt, vừa chua vừa ngọt.' },
            { text: '这 本 书 的 内容 非常 ___ ， 大人 和 孩子 都 能 学 到 不少 知识 。', a: '丰富', vi: 'Nội dung quyển sách này rất phong phú, người lớn và trẻ em đều học được không ít kiến thức.' },
            { text: '听说 你 明天 有 考试 ， 祝 你 一切 ___ ！', a: '顺利', vi: 'Nghe nói mai bạn có bài thi, chúc bạn mọi việc thuận lợi!' }
          ]
        },
        {
          type: 'pool', kind: 'text', guide: 'Chọn từ điền vào hội thoại. Mỗi từ dùng một lần', extra: '粗心', same: true,
          items: [
            { text: '女： 你 的 房间 怎么 这么 ___ ？ 衣服 放 得 到处 都 是 。/男： 我 马上 就 整理 。', a: '乱', vi: 'Sao phòng con bừa thế này? Quần áo vứt khắp nơi. Con dọn ngay đây ạ.' },
            { text: '男： 我们 的 火车 五 点 能 到 北京 吗 ？/女： 现在 下 着 大雪 ， ___ 会 晚 一点儿 。', a: '恐怕', vi: 'Tàu của mình 5 giờ đến Bắc Kinh được không? Bây giờ tuyết đang rơi dày, e là sẽ muộn một chút.' },
            { text: '女： 妈 ， 我 已经 到 学校 了 ， 您 ___ 吧 。/男： 我 是 爸爸 ！ 你 妈 在 做饭 呢 。', a: '放心', vi: 'Mẹ ơi, con đến trường rồi, mẹ yên tâm nhé. Bố đây! Mẹ con đang nấu cơm.' },
            { text: '男： 我 给 经理 写 了 两 封 邮件 ， 他 都 没 回 。/女： 那 你 ___ 去 办公室 找 他 吧 。', a: '直接', vi: 'Tôi viết cho giám đốc hai thư điện tử mà ông ấy đều không trả lời. Vậy anh đến thẳng văn phòng tìm ông ấy đi.' },
            { text: '女： 你 妹妹 的 ___ 怎么样 ？/男： 特别 热情 ， 跟 谁 都 能 成为 朋友 。', a: '性格', vi: 'Tính cách em gái anh thế nào? Rất nhiệt tình, với ai cũng kết bạn được.' }
          ]
        },
        {
          type: 'choice', kind: 'text', guide: 'Đọc đoạn văn, trả lời câu hỏi có dấu ★',
          items: [
            { text: '各位 顾客 ， 我们 在 二 楼 的 洗手间 里 发现 了 一 个 黑色 的 钱包 ， 里面 有 一些 现金 和 一 张 学生 证 。 请 钱包 的 主人 带 着 自己 的 身份证 ， 到 三 楼 的 服务 中心 来 取 。 谢谢 ！', q: '这 段 话 是 为了 ：', o: ['找 钱包 的 主人', '介绍 新 钱包', '提醒 顾客 付 钱', '告诉 大家 几 点 关 门'], vi: 'Kính thưa quý khách, chúng tôi phát hiện một chiếc ví màu đen trong nhà vệ sinh tầng hai, bên trong có ít tiền mặt và một thẻ sinh viên. Mời chủ nhân chiếc ví mang chứng minh thư đến trung tâm phục vụ tầng ba để nhận. Xin cảm ơn! Hỏi: Đoạn này nhằm mục đích gì?' },
            { text: '朋友 之间 互相 帮助 是 应该 的 ， 但是 不 能 什么 忙 都 帮 。 如果 事情 超过 了 自己 的 能力 ， 最好 直接 说 “ 不 ” 。 答应 了 却 做 不 到 ， 反而 会 让 朋友 更 失望 。', q: '遇到 自己 做 不 到 的 事 ， 应该 ：', o: ['直接 告诉 朋友', '先 答应 下来', '请 朋友 吃饭', '不 接 朋友 的 电话'], vi: 'Bạn bè giúp nhau là điều nên làm, nhưng không thể việc gì cũng giúp. Nếu việc vượt quá khả năng của mình, tốt nhất nên nói thẳng "không". Nhận lời mà không làm được, ngược lại càng khiến bạn thất vọng. Hỏi: Gặp việc mình không làm được thì nên thế nào?' },
            { text: '我 家 的 狗 特别 有意思 。 每天 下午 五 点 半 ， 它 都 会 坐 在 门口 等 我 下班 。 开始 我 以为 它 会 看 时间 ， 后来 才 发现 ， 是 因为 楼下 的 面包 店 五 点 半 开始 做 面包 ， 它 闻 到 了 味道 ！', q: '狗 为什么 五 点 半 去 门口 ？', o: ['闻 到 了 面包 的 味道', '会 看 时间', '想 出去 散步', '看见 了 别的 狗'], vi: 'Con chó nhà tôi rất thú vị. Đúng 5 rưỡi chiều nào nó cũng ngồi ở cửa đợi tôi tan làm. Lúc đầu tôi tưởng nó biết xem giờ, sau mới phát hiện là vì tiệm bánh mì dưới nhà bắt đầu làm bánh lúc 5 rưỡi, nó ngửi thấy mùi! Hỏi: Vì sao con chó ra cửa lúc 5 rưỡi?' },
            { text: '学 语言 时 ， 很多 人 怕 说 错 ， 所以 一直 不 敢 说 。 其实 ， 孩子 学 说话 的 时候 也 常常 说 错 ， 但是 他们 从来 不 觉得 不好意思 。 错误 是 最 好 的 老师 ， 只有 多 说 ， 才 能 知道 自己 哪儿 不 对 。', q: '这 段 话 主要 想 告诉 我们 ：', o: ['不要 怕 说 错', '孩子 学 得 更 快', '老师 很 重要', '少 说话 多 看 书'], vi: 'Khi học ngôn ngữ, nhiều người sợ nói sai nên mãi không dám nói. Thật ra trẻ con học nói cũng hay sai, nhưng chúng không bao giờ thấy xấu hổ. Lỗi sai là người thầy tốt nhất, chỉ có nói nhiều mới biết mình sai ở đâu. Hỏi: Đoạn này chủ yếu muốn nói gì?' },
            { text: '本 体育馆 夏天 的 开放 时间 是 早上 七 点 到 晚上 九 点 。 十 岁 以下 的 儿童 必须 由 大人 带 着 才 能 进入 。 星期三 下午 我们 要 打扫 卫生 ， 不 对 外 开放 。 七十 岁 以上 的 老人 可以 免费 进 来 运动 。', q: '根据 这 段 话 ， 八 岁 的 孩子 ：', o: ['要 跟 大人 一起 来', '不 能 进 体育馆', '可以 免费 进 来', '只 能 星期三 来'], vi: 'Mùa hè nhà thi đấu của chúng tôi mở cửa từ 7 giờ sáng đến 9 giờ tối. Trẻ dưới 10 tuổi phải có người lớn đi kèm mới được vào. Chiều thứ Tư chúng tôi dọn vệ sinh, không mở cửa. Người từ 70 tuổi trở lên được vào tập miễn phí. Hỏi: Theo đoạn này, trẻ 8 tuổi thì sao?' },
            { text: '我 丈夫 平时 话 不 多 ， 也 不 会 说 什么 好听 的 。 但是 每 次 我 加班 ， 不管 多 晚 ， 他 都 会 在 地铁站 门口 等 我 。 冬天 的 时候 ， 他 的 口袋 里 总是 放 着 一 瓶 热 牛奶 。 我 想 ， 这 就 是 他 说 “ 爱 ” 的 方式 。', q: '她 觉得 丈夫 ：', o: ['很 关心 她', '工作 太 忙', '很 少 回家', '话 太 多'], vi: 'Chồng tôi bình thường ít nói, cũng không biết nói lời hay ý đẹp. Nhưng mỗi lần tôi tăng ca, dù muộn thế nào anh cũng đợi tôi ở cửa ga tàu điện. Mùa đông trong túi áo anh lúc nào cũng có một chai sữa nóng. Tôi nghĩ đó chính là cách anh nói "yêu". Hỏi: Chị ấy thấy chồng thế nào?' },
            { text: '调查 发现 ， 我们 学校 每天 的 垃圾 里 ， 有 很多 是 没 吃 完 的 饭 和 菜 。 因此 ， 学校 食堂 从 下个月 开始 卖 “ 小 份 菜 ” ， 价格 和 数量 都 是 原来 的 一半 ， 这样 吃 得 少 的 同学 也 不 会 浪费 了 。', q: '食堂 为什么 卖 “ 小 份 菜 ” ？', o: ['为了 减少 浪费', '为了 提高 价格', '因为 菜 不 够', '因为 食堂 太 小'], vi: 'Khảo sát cho thấy trong rác mỗi ngày của trường chúng tôi có rất nhiều đồ ăn thừa. Vì vậy từ tháng sau nhà ăn của trường bán "suất nhỏ", giá và lượng đều bằng một nửa trước đây, như vậy các bạn ăn ít cũng không lãng phí nữa. Hỏi: Vì sao nhà ăn bán "suất nhỏ"?' },
            { text: '上 大学 时 ， 我 把 一 封 信 放 在 图书馆 的 书 里 ， 忘 了 拿 出来 。 十 年 后 ， 一 个 不 认识 的 女孩儿 给 我 打 来 电话 ， 说 她 看到 了 那 封 信 。 我们 约 好 见面 ， 一起 吃 了 晚饭 。 现在 ， 她 是 我 的 妻子 。', q: '他 是 怎么 认识 妻子 的 ？', o: ['因为 一 封 信', '同学 介绍 的', '在 图书馆 工作 时', '坐 火车 的 时候'], vi: 'Hồi đại học, tôi để một lá thư trong quyển sách ở thư viện rồi quên lấy ra. Mười năm sau, một cô gái lạ gọi điện cho tôi, nói cô ấy đọc được lá thư đó. Chúng tôi hẹn gặp, cùng ăn tối. Bây giờ cô ấy là vợ tôi. Hỏi: Anh ấy quen vợ bằng cách nào?' },
            { ...LIST, q: '超市 把 牛奶 放 在 最 里面 ， 顾客 就 会 ：', o: ['看到 更 多 商品', '买 不 到 牛奶', '觉得 牛奶 便宜', '很 快 离开'], vi: `${LIST.vi} Hỏi: Siêu thị đặt sữa ở tận bên trong thì khách sẽ thế nào?` },
            { ...LIST, q: '想 少 花 钱 ， 去 超市 前 最好 ：', o: ['先 吃 饱', '带 一 个 大 包', '多 带 现金', '先 喝 牛奶'], vi: `${LIST.vi} Hỏi: Muốn đỡ tốn tiền, trước khi đi siêu thị tốt nhất nên làm gì?` },
            { ...INTERVIEW, q: '参加 面试 以前 ， 首先 应该 ：', o: ['了解 公司', '买 贵 的 衣服', '给 经理 打 电话', '练习 写 字'], vi: `${INTERVIEW.vi} Hỏi: Trước khi phỏng vấn, trước hết nên làm gì?` },
            { ...INTERVIEW, q: '遇到 不 懂 的 问题 ， 最好 ：', o: ['直接 说 不 了解', '随便 回答', '马上 离开', '问 别人'], vi: `${INTERVIEW.vi} Hỏi: Gặp câu không biết, tốt nhất nên làm gì?` },
            { ...BUS, q: '小王 觉得 什么 很 奇怪 ？', o: ['老奶奶 从来 不 下车', '车上 没有 人', '老奶奶 不 买 票', '冬天 下 大雪'], vi: `${BUS.vi} Hỏi: Tiểu Vương thấy điều gì lạ?` },
            { ...BUS, q: '老奶奶 为什么 每天 坐 这 路 车 ？', o: ['想念 丈夫', '去 医院 看病', '家里 太 冷', '去 看 孩子'], vi: `${BUS.vi} Hỏi: Vì sao ngày nào bà cụ cũng đi tuyến xe này?` },
            { ...BUS, q: '后来 ， 小王 ：', o: ['给 老奶奶 留 了 座位', '不 再 开车 了', '送 老奶奶 回家', '换 了 一 路 车'], vi: `${BUS.vi} Hỏi: Về sau Tiểu Vương làm gì?` }
          ]
        },
        {
          type: 'pool', kind: 'text', guide: 'Chọn câu điền vào chỗ trống trong đoạn văn. Mỗi câu dùng một lần', extra: null,
          items: [
            { text: fill(PAINT.text, '①'), a: '没想到 她 说 做 就 做', vi: PAINT.vi },
            { text: fill(PAINT.text, '②'), a: '全家 人 看 了 都 笑 她', vi: PAINT.vi },
            { text: fill(PAINT.text, '③'), a: '她 笑 得 特别 开心', vi: PAINT.vi }
          ]
        },
        {
          type: 'pool', kind: 'text', guide: 'Chọn câu điền vào chỗ trống trong đoạn văn. Mỗi câu dùng một lần', extra: null, same: true,
          items: [
            { text: fill(TOYS.text, '①'), a: '孩子 可以 像 借 书 一样 借 玩具', vi: TOYS.vi },
            { text: fill(TOYS.text, '②'), a: '也 不用 另外 付 钱', vi: TOYS.vi },
            { text: fill(TOYS.text, '③'), a: '后来 许多 家庭 送 来 了 旧 玩具', vi: TOYS.vi },
            { text: fill(TOYS.text, '④'), a: '还 让 孩子 更 爱护 东西', vi: TOYS.vi }
          ]
        }
      ]
    },
    {
      key: 'write', name: 'Viết', hanzi: '写作', minutes: 25,
      parts: [
        {
          type: 'sentence', guide: 'Nhìn hình, dùng từ cho sẵn để viết một câu',
          items: [
            { pic: '💇', word: '理发', a: ['我 每 个 月 去 理发 一 次 。', '他 打算 周末 去 理发 。'], vi: 'Mỗi tháng tôi đi cắt tóc một lần. / Anh ấy định cuối tuần đi cắt tóc.' },
            { pic: '🥱', word: '困', a: ['昨天 睡 得 太 晚 ， 我 现在 困 极了 。', '他 困 得 不 想 说话 ， 只 想 睡觉 。'], vi: 'Hôm qua ngủ muộn quá, giờ tôi buồn ngủ lắm rồi. / Anh ấy buồn ngủ đến không muốn nói, chỉ muốn ngủ.' },
            { pic: '🧳', word: '整理', a: ['她 正在 整理 行李 ， 准备 去 旅行 。', '出发 以前 ， 我 把 行李 整理 好 了 。'], vi: 'Cô ấy đang sắp xếp hành lý, chuẩn bị đi du lịch. / Trước khi xuất phát tôi đã sắp xếp xong hành lý.' },
            { pic: '⏰🏃', word: '迟到', a: ['快 跑 吧 ， 我们 要 迟到 了 ！', '他 起床 起 得 太 晚 ， 上班 迟到 了 。'], vi: 'Chạy nhanh lên, chúng ta sắp muộn rồi! / Anh ấy dậy muộn quá nên đi làm trễ.' },
            { pic: '🎁', word: '礼物', a: ['我 给 她 准备 了 一 件 生日 礼物 。', '收到 朋友 的 礼物 ， 他 非常 开心 。'], vi: 'Tôi đã chuẩn bị cho cô ấy một món quà sinh nhật. / Nhận được quà của bạn, anh ấy rất vui.' }
          ]
        },
        {
          type: 'essay', guide: 'Viết đoạn văn ngắn, ít nhất 80 chữ', min: 80,
          items: [
            {
              text: '请 写 一 篇 不 少于 八十 字 的 短文 ， 介绍 一 件 让 你 感动 的 事 。',
              a: ['去年 冬天 的 一 个 晚上 ， 我 加班 到 十 点 才 回家 。 外面 下 着 大 雨 ， 我 没 带 伞 ， 只好 站 在 公司 门口 等 雨 停 。 这时 ， 一 位 不 认识 的 阿姨 走 过来 ， 把 自己 的 伞 送 给 了 我 。 她 说 她 家 就 在 旁边 ， 跑 几 步 就 到 了 。', '我 还 没 来得及 说 谢谢 ， 她 就 跑 远 了 。 那 把 伞 我 一直 留 着 。 后来 ， 我 也 常常 在 包 里 多 放 一 把 伞 ， 希望 有 一 天 也 能 帮助 别人 。'],
              vi: 'Đề: Viết đoạn văn không dưới 80 chữ, kể về một chuyện khiến bạn cảm động. Bài mẫu: Một tối mùa đông năm ngoái, tôi tăng ca đến 10 giờ mới về. Ngoài trời mưa to, tôi không mang ô, đành đứng ở cổng công ty đợi mưa tạnh. Lúc đó một cô không quen bước đến, tặng tôi chiếc ô của mình. Cô nói nhà cô ở ngay cạnh, chạy mấy bước là đến. Tôi chưa kịp nói cảm ơn thì cô đã chạy xa. Chiếc ô đó tôi vẫn giữ mãi. Về sau tôi cũng hay để thêm một chiếc ô trong túi, mong có ngày cũng giúp được người khác.'
            }
          ]
        }
      ]
    }
  ]
}

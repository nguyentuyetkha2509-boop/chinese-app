// De thi thu HSK3 so 2. Quy uoc soan de nam o dau src/data/exams.js.
// Hai doan dai, moi doan hai cau hoi
const BOOK = {
  text: '我们 小区 里 有 一 个 特别 的 书架 ， 上面 的 书 都 是 大家 从 家里 带来 的 。 谁 都 可以 拿 走 一 本 ， 不用 付 钱 ， 也 不用 写 名字 ， 只要 再 放 上 一 本 自己 看 完 的 书 就 行 。 开始 的 时候 ， 书架 上 只有 十 几 本 书 ， 现在 已经 有 两百 多 本 了 。 更 让 人 高兴 的 是 ， 因为 换 书 ， 很多 邻居 成 了 朋友 。',
  vi: 'Khu nhà tôi có một giá sách đặc biệt, sách trên đó đều do mọi người mang từ nhà đến. Ai cũng có thể lấy một quyển, không phải trả tiền, không cần ghi tên, chỉ cần đặt lại một quyển mình đã đọc xong. Ban đầu trên giá chỉ có mười mấy quyển, giờ đã hơn hai trăm. Vui hơn nữa là nhờ đổi sách mà nhiều hàng xóm thành bạn bè.'
}
const JOB = {
  text: '上 完 大学 以后 ， 我 在 一 家 大 公司 工作 了 五 年 。 工资 不错 ， 可是 每天 都 做 一样 的 事情 ， 我 觉得 越来越 没 意思 。 去年 我 离开 了 公司 ， 回 家乡 开 了 一 家 小 花店 。 爸爸 妈妈 本来 很 反对 ， 看到 我 每天 都 很 快乐 ， 他们 也 慢慢 理解 了 。 现在 周末 店 里 忙 的 时候 ， 他们 还 会 来 帮忙 。',
  vi: 'Học xong đại học, tôi làm ở một công ty lớn năm năm. Lương khá, nhưng ngày nào cũng làm việc giống nhau, tôi thấy ngày càng chán. Năm ngoái tôi rời công ty, về quê mở một tiệm hoa nhỏ. Bố mẹ lúc đầu rất phản đối, thấy tôi ngày nào cũng vui, họ dần dần hiểu ra. Giờ cuối tuần tiệm bận, bố mẹ còn đến giúp.'
}

export const HSK3_B = {
  key: 'hsk3-2', hsk: 3, title: 'Đề số 2', pinyin: false,
  sections: [
    {
      key: 'listen', name: 'Nghe', hanzi: '听力', minutes: 23,
      parts: [
        {
          type: 'pool', kind: 'pic', guide: 'Nghe hội thoại, chọn hình đúng. Mỗi hình dùng một lần', extra: '🧳',
          items: [
            { say: '女： 你 怎么 换 眼镜 了 ？/男： 原来 的 坏 了 ， 这 是 昨天 新 买 的 。', a: '👓', vi: 'Sao bạn đổi kính rồi? Cái cũ hỏng, đây là cái mới mua hôm qua.' },
            { say: '男： 这么 多 香蕉 ， 我们 两 个 人 吃 得 完 吗 ？/女： 我 打算 带 一些 给 办公室 的 同事 。', a: '🍌', vi: 'Nhiều chuối thế này, hai đứa mình ăn hết không? Mình định mang một ít cho đồng nghiệp.' },
            { say: '女： 你 会 跳舞 吗 ？ 音乐 开始 了 。/男： 我 跳 得 不 好 ， 你 别 笑 我 。', a: '💃', vi: 'Bạn biết nhảy không? Nhạc bắt đầu rồi. Mình nhảy không giỏi, đừng cười mình nhé.' },
            { say: '男： 把 空调 关 了 吧 ， 我 有点儿 冷 。/女： 你 是 不 是 发烧 了 ？ 来 ， 我 看看 多少 度 。', a: '🌡️', vi: 'Tắt điều hòa đi, anh hơi lạnh. Anh có sốt không? Nào, để em xem bao nhiêu độ.' },
            { say: '女： 你 看 ， 天上 有 一 只 大 鸟 ！/男： 那 不 是 鸟 ， 是 一 架 飞机 。', a: '✈️', vi: 'Nhìn kìa, trên trời có con chim to! Đó không phải chim, là một chiếc máy bay.' }
          ]
        },
        {
          type: 'pool', kind: 'pic', guide: 'Nghe hội thoại, chọn hình đúng. Mỗi hình dùng một lần', extra: null, same: true,
          items: [
            { say: '男： 今天 是 妈妈 的 生日 ， 你 准备 了 什么 ？/女： 她 喜欢 穿 裙子 ， 我 给 她 买 了 一 条 。', a: '👗', vi: 'Hôm nay sinh nhật mẹ, em chuẩn bị gì chưa? Mẹ thích mặc váy, em mua cho mẹ một chiếc.' },
            { say: '女： 你 每天 骑 马 不 害怕 吗 ？/男： 不 怕 ， 它 从小 跟 我 一起 长大 。', a: '🐎', vi: 'Ngày nào bạn cũng cưỡi ngựa, không sợ à? Không sợ, nó lớn lên cùng mình từ nhỏ.' },
            { say: '男： 你 怎么 把 头发 剪 短 了 ？/女： 天气 太 热 了 ， 短 头发 比较 凉快 。', a: '💇', vi: 'Sao bạn cắt tóc ngắn thế? Trời nóng quá, tóc ngắn mát hơn.' },
            { say: '女： 请问 ， 去 中山 公园 怎么 走 ？/男： 我 也 不 清楚 ， 咱们 看看 地图 吧 。', a: '🗺️', vi: 'Xin hỏi đến công viên Trung Sơn đi thế nào? Tôi cũng không rõ, mình xem bản đồ nhé.' },
            { say: '男： 今天 的 比赛 谁 赢 了 ？/女： 我们 队 ！ 你 看 ， 这 是 刚 拿到 的 金牌 。', a: '🥇', vi: 'Trận đấu hôm nay ai thắng? Đội mình! Bạn xem, đây là huy chương vàng vừa nhận.' }
          ]
        },
        {
          type: 'choice', kind: 'text', guide: 'Nghe hội thoại và câu hỏi, chọn đáp án đúng',
          items: [
            { say: '女： 请问 您 要 喝 点儿 什么 ？ 我们 有 咖啡 和 果汁 。/男： 有 没有 热水 ？ 我 刚 吃 了 药 ， 不 能 喝 咖啡 。', q: '男 的 想 喝 什么 ？', o: ['热水', '咖啡', '果汁'], vi: 'Anh uống gì ạ? Bên em có cà phê và nước ép. Có nước nóng không? Tôi vừa uống thuốc, không uống cà phê được. Hỏi: Người nam muốn uống gì?' },
            { say: '男： 你 不 是 坐 三 点 的 火车 吗 ？ 怎么 还 在 家 ？/女： 别 提 了 ， 我 记错 时间 了 ， 车票 是 明天 的 。', q: '女 的 怎么 了 ？', o: ['记错 时间 了', '忘 带 车票 了', '没 买到 票'], vi: 'Chẳng phải em đi tàu 3 giờ sao? Sao còn ở nhà? Đừng nhắc nữa, em nhớ nhầm giờ, vé là của ngày mai. Hỏi: Người nữ bị sao?' },
            { say: '女： 这 篇 文章 写 得 真 好 ， 是 你 写 的 吗 ？/男： 我 只是 改 了 几 个 句子 ， 主要 是 小张 写 的 。', q: '文章 主要 是 谁 写 的 ？', o: ['小张', '男 的', '女 的'], vi: 'Bài này viết hay thật, bạn viết à? Mình chỉ sửa vài câu, chủ yếu Tiểu Trương viết. Hỏi: Bài chủ yếu do ai viết?' },
            { say: '男： 照片 上 站 在 你 左边 的 是 你 姐姐 吧 ？/女： 大家 都 这么 说 ， 其实 她 是 我 母亲 。', q: '照片 上 左边 的 人 是 谁 ？', o: ['她 的 母亲', '她 的 姐姐', '她 的 同事'], vi: 'Người đứng bên trái bạn trong ảnh là chị bạn phải không? Ai cũng nói thế, thật ra là mẹ mình. Hỏi: Người bên trái trong ảnh là ai?' },
            { say: '女： 先生 ， 这里 不 能 停车 。/男： 对不起 ， 我 等 一 个 人 ， 她 两 分钟 就 下来 。', q: '男 的 在 做 什么 ？', o: ['等 人', '修 车', '问路'], vi: 'Anh ơi, chỗ này không được đỗ xe. Xin lỗi, tôi đợi một người, hai phút nữa cô ấy xuống. Hỏi: Người nam đang làm gì?' },
            { say: '男： 你 的 普通话 说 得 比 我 还 标准 。/女： 哪里 ， 我 在 电台 工作 ， 天天 都 要 练习 。', q: '关于 女 的 ， 可以 知道 什么 ？', o: ['在 电台 工作', '是 外国 人', '不 爱 说话'], vi: 'Bạn nói tiếng phổ thông còn chuẩn hơn mình. Đâu có, mình làm ở đài phát thanh, ngày nào cũng phải luyện. Hỏi: Có thể biết gì về người nữ?' },
            { say: '女： 房东 说 下 个 月 开始 房租 要 增加 五百 块 。/男： 那 我们 还是 早 点儿 换 个 地方 吧 。', q: '男 的 想 怎么 做 ？', o: ['换 房子', '跟 房东 商量', '多 付 房租'], vi: 'Chủ nhà nói từ tháng sau tiền nhà tăng thêm 500 tệ. Vậy mình nên sớm đổi chỗ khác đi. Hỏi: Người nam muốn làm thế nào?' },
            { say: '男： 你 妹妹 看起来 对 历史 很 感兴趣 。/女： 是 啊 ， 她 房间 里 除了 历史 书 ， 什么 书 都 没有 。', q: '妹妹 喜欢 看 什么 书 ？', o: ['历史 书', '小说', '科学 书'], vi: 'Em gái bạn có vẻ rất hứng thú với lịch sử. Ừ, trong phòng nó ngoài sách lịch sử ra chẳng có sách gì. Hỏi: Em gái thích đọc sách gì?' },
            { say: '女： 天气 预报 说 今天 有 雨 ， 你 怎么 不 带 伞 ？/男： 我 办公室 里 有 一 把 ， 而且 外面 太阳 这么 大 。', q: '男 的 为什么 不 带 伞 ？', o: ['办公室 有', '伞 坏 了', '他 不 出门'], vi: 'Dự báo nói hôm nay có mưa, sao anh không mang ô? Ở văn phòng anh có một cái, với lại ngoài kia nắng to thế. Hỏi: Vì sao người nam không mang ô?' },
            { say: '男： 这 道 题 我 想 了 半天 也 不 明白 。/女： 别 着急 ， 老师 说 这 道 题 考试 不 会 考 。', q: '他们 在 说 什么 ？', o: ['一 道 题', '一 位 老师', '一 场 比赛'], vi: 'Câu này mình nghĩ mãi không hiểu. Đừng sốt ruột, thầy nói câu này thi không ra. Hỏi: Họ đang nói về gì?' }
          ]
        },
        {
          type: 'choice', kind: 'text', guide: 'Nghe đoạn ngắn và câu hỏi, chọn đáp án đúng',
          items: [
            { say: '小时候 ， 我 特别 怕 水 。 后来 爸爸 每 个 周末 都 带 我 去 河边 ， 先 让 我 在 水边 玩儿 ， 再 慢慢 教 我 。 现在 我 不但 不 怕 水 ， 还 成 了 学校 游泳 队 的 队长 。', q: '他 小时候 ：', o: ['怕 水', '爱 游泳', '是 队长'], vi: 'Hồi nhỏ tôi rất sợ nước. Sau này cuối tuần nào bố cũng đưa tôi ra bờ sông, cho tôi chơi ở mép nước trước rồi từ từ dạy. Giờ tôi không những hết sợ nước mà còn là đội trưởng đội bơi của trường. Hỏi: Hồi nhỏ anh ấy thế nào?' },
            { say: '各位 旅客 请 注意 ， 从 上海 开往 北京 的 火车 因为 大雪 要 晚 到 四十 分钟 。 请 您 在 休息室 等待 ， 需要 换 票 的 旅客 ， 请 带 好 身份证 到 一 层 办理 。', q: '火车 为什么 晚 到 ？', o: ['下 大雪', '车 坏 了', '人 太 多'], vi: 'Quý khách chú ý, chuyến tàu từ Thượng Hải đi Bắc Kinh sẽ đến muộn 40 phút vì tuyết lớn. Mời quý khách đợi ở phòng nghỉ, khách cần đổi vé xin mang chứng minh thư đến tầng 1 làm thủ tục. Hỏi: Vì sao tàu đến muộn?' },
            { say: '我 爱人 平时 工作 很 忙 ， 很 少 做饭 。 昨天 是 我们 结婚 十 年 的 日子 ， 他 提前 下班 ， 给 我 做 了 一 桌子 菜 。 虽然 有的 菜 不 太 好吃 ， 但是 我 觉得 那 是 最 好吃 的 一 顿 饭 。', q: '爱人 昨天 为什么 做饭 ？', o: ['是 结婚 的 日子', '是 她 的 生日', '家里 来 客人 了'], vi: 'Chồng tôi thường ngày bận việc, ít khi nấu ăn. Hôm qua là kỷ niệm mười năm ngày cưới, anh tan làm sớm, nấu cho tôi cả một bàn đồ ăn. Tuy có món không ngon lắm, nhưng tôi thấy đó là bữa ngon nhất. Hỏi: Vì sao hôm qua chồng nấu ăn?' },
            { say: '有 的 人 买 东西 只 看 价格 ， 觉得 越 便宜 越 好 。 可是 便宜 的 东西 常常 用 不 了 多 久 就 坏 了 ， 又 要 买 新 的 。 所以 买 东西 的 时候 ， 好用 比 便宜 更 重要 。', q: '他 觉得 应该 买 什么样 的 东西 ？', o: ['好用 的', '便宜 的', '好看 的'], vi: 'Có người mua đồ chỉ nhìn giá, cho rằng càng rẻ càng tốt. Nhưng đồ rẻ hay hỏng nhanh, lại phải mua cái mới. Vì vậy khi mua đồ, dùng tốt quan trọng hơn rẻ. Hỏi: Anh ấy cho rằng nên mua đồ thế nào?' },
            { say: '我 有 一 个 好 朋友 ， 她 说话 声音 不 大 ， 也 不 喜欢 人 多 的 地方 。 但是 每 次 我 遇到 困难 ， 她 总是 第一 个 来 帮助 我 。 跟 她 在 一起 ， 我 心里 特别 安全 。', q: '那个 朋友 是 什么样 的 人 ？', o: ['愿意 帮助 别人', '说话 很 大声', '总是 遇到 困难'], vi: 'Tôi có một người bạn tốt, cô ấy nói nhỏ nhẹ, không thích chỗ đông người. Nhưng lần nào tôi gặp khó khăn, cô ấy cũng là người đầu tiên đến giúp. Ở bên cô ấy tôi thấy rất yên tâm. Hỏi: Người bạn đó là người thế nào?' },
            { say: '为了 保护 环境 ， 我们 学校 决定 每 个 星期五 不 开 空调 ， 老师 和 学生 也 都 不 开车 来 学校 。 三 个 月 过去 了 ， 大家 发现 ， 不但 用 的 电 少 了 ， 早上 学校 门口 车 也 少 了 。', q: '学校 为什么 这样 做 ？', o: ['保护 环境', '空调 坏 了', '学生 太 多'], vi: 'Để bảo vệ môi trường, trường tôi quyết định thứ Sáu hằng tuần không bật điều hòa, thầy trò cũng không lái xe đến trường. Ba tháng qua, mọi người nhận ra không những dùng ít điện hơn mà buổi sáng xe trước cổng trường cũng ít đi. Hỏi: Vì sao trường làm vậy?' },
            { say: '我 本来 打算 昨天 去 银行 办 信用卡 。 到 了 门口 才 发现 没 带 护照 ， 回家 拿 了 以后 ， 银行 已经 关 门 了 。 今天 我 很 早 就 去 ， 这 次 终于 办 好 了 。', q: '他 昨天 为什么 没 办 成 信用卡 ？', o: ['没 带 护照', '人 太 多', '银行 休息'], vi: 'Hôm qua tôi định đi ngân hàng làm thẻ tín dụng. Đến cửa mới thấy không mang hộ chiếu, về nhà lấy xong thì ngân hàng đã đóng cửa. Hôm nay tôi đi từ sáng sớm, lần này cuối cùng cũng làm xong. Hỏi: Vì sao hôm qua anh ấy không làm được thẻ?' },
            { say: '儿子 上 三 年级 了 ， 每天 做 作业 都 要 我 坐 在 旁边 。 上 个 月 我 告诉 他 ， 妈妈 不 能 总是 帮 你 ， 你 要 学会 自己 检查 。 现在 他 自己 做 ， 错 的 地方 也 比 以前 少 了 。', q: '儿子 现在 怎么样 ？', o: ['自己 做 作业', '不 爱 上学', '错 得 更 多 了'], vi: 'Con trai lên lớp 3, ngày nào làm bài tập cũng cần tôi ngồi cạnh. Tháng trước tôi bảo con mẹ không thể giúp mãi, con phải học cách tự kiểm tra. Giờ con tự làm, chỗ sai cũng ít hơn trước. Hỏi: Bây giờ con trai thế nào?' },
            { say: '很多 人 问 我 ， 为什么 每年 都 去 同 一 个 地方 旅行 。 我 说 ， 第一 次 去 是 为了 看 景色 ， 后来 是 因为 认识 了 那里 的 人 。 对 我 来说 ， 那里 已经 像 第二 个 家 了 。', q: '她 后来 为什么 还 去 那个 地方 ？', o: ['有 认识 的 人', '东西 便宜', '工作 需要'], vi: 'Nhiều người hỏi vì sao năm nào tôi cũng đi du lịch cùng một nơi. Tôi nói, lần đầu là để ngắm cảnh, sau này là vì quen người ở đó. Với tôi, nơi ấy đã như ngôi nhà thứ hai. Hỏi: Vì sao sau này cô ấy vẫn đến nơi đó?' },
            { say: '下面 我 来 介绍 一下 这 套 房子 。 它 在 八 层 ， 有 两 个 房间 ， 房间 都 向 南 ， 所以 冬天 也 很 暖和 。 楼下 就 是 地铁站 ， 附近 还 有 一 所 很 好 的 小学 。', q: '这 套 房子 怎么样 ？', o: ['交通 方便', '在 一 层', '离 学校 很 远'], vi: 'Sau đây tôi xin giới thiệu căn nhà này. Nhà ở tầng 8, có hai phòng, phòng đều hướng nam nên mùa đông cũng ấm. Dưới nhà là ga tàu điện ngầm, gần đó còn có một trường tiểu học rất tốt. Hỏi: Căn nhà này thế nào?' }
          ]
        }
      ]
    },
    {
      key: 'read', name: 'Đọc', hanzi: '阅读', minutes: 30,
      parts: [
        {
          type: 'pool', kind: 'text', guide: 'Chọn câu hợp với câu đã cho. Mỗi câu dùng một lần', extra: '我 的 叔叔 是 一 位 记者 。',
          items: [
            { text: '你 怎么 突然 开始 学 做饭 了 ？', a: '总是 吃 外卖 ， 对 身体 不 好 。', vi: 'Sao tự nhiên bạn học nấu ăn? Cứ ăn đồ gọi ngoài mãi không tốt cho sức khỏe.' },
            { text: '这 双 鞋 我 穿 着 有点儿 小 。', a: '那 您 再 试试 大 一 号 的 。', vi: 'Đôi giày này tôi đi hơi chật. Vậy chị thử đôi lớn hơn một cỡ nhé.' },
            { text: '明天 的 会议 改 到 哪儿 了 ？', a: '六 楼 ， 那个 房间 比较 大 。', vi: 'Cuộc họp ngày mai đổi sang đâu rồi? Tầng 6, phòng đó rộng hơn.' },
            { text: '他 到底 同意 不 同意 ？', a: '他 说 要 回去 跟 家人 商量 。', vi: 'Rốt cuộc anh ấy có đồng ý không? Anh ấy nói phải về bàn với người nhà.' },
            { text: '听说 你 搬家 了 ， 新家 怎么样 ？', a: '比 原来 安静 ， 就 是 离 公司 远 。', vi: 'Nghe nói bạn chuyển nhà, nhà mới thế nào? Yên tĩnh hơn chỗ cũ, chỉ là xa công ty.' }
          ]
        },
        {
          type: 'pool', kind: 'text', guide: 'Chọn câu hợp với câu đã cho. Mỗi câu dùng một lần', extra: null, same: true,
          items: [
            { text: '你 能 把 声音 关 小 一点儿 吗 ？', a: '不好意思 ， 我 没 注意 你 在 睡觉 。', vi: 'Bạn vặn nhỏ tiếng chút được không? Xin lỗi, mình không để ý bạn đang ngủ.' },
            { text: '你 女儿 长 得 像 谁 ？', a: '眼睛 像 我 ， 鼻子 像 她 爸爸 。', vi: 'Con gái bạn giống ai? Mắt giống mình, mũi giống bố nó.' },
            { text: '昨晚 的 足球 比赛 结果 怎么样 ？', a: '我们 队 最后 一 分钟 赢 了 。', vi: 'Kết quả trận bóng đá tối qua thế nào? Đội mình thắng ở phút cuối.' },
            { text: '你 的 汉语 进步 这么 快 ， 有 什么 好 方法 ？', a: '多 跟 中国 朋友 聊天儿 。', vi: 'Tiếng Hán của bạn tiến bộ nhanh thế, có cách gì hay? Trò chuyện nhiều với bạn Trung Quốc.' },
            { text: '这 张 桌子 我 一 个 人 搬 不 动 。', a: '等 一下 ， 我 叫 小王 来 帮忙 。', vi: 'Cái bàn này một mình tôi khiêng không nổi. Đợi chút, tôi gọi Tiểu Vương đến giúp.' }
          ]
        },
        {
          type: 'pool', kind: 'text', guide: 'Chọn từ điền vào chỗ trống. Mỗi từ dùng một lần', extra: '出现',
          items: [
            { text: '他 每天 坚持 ___ ， 所以 身体 很 好 。', a: '锻炼', vi: 'Ngày nào anh ấy cũng kiên trì rèn luyện nên rất khỏe.' },
            { text: '请 ___ 一下 ， 这里 刚 洗过 ， 地上 有 水 。', a: '注意', vi: 'Xin chú ý, chỗ này vừa rửa, sàn có nước.' },
            { text: '我 花 了 三 个 小时 ， ___ 把 作业 写 完 了 。', a: '终于', vi: 'Tôi mất ba tiếng, cuối cùng cũng làm xong bài tập.' },
            { text: '服务员 ， 我们 这儿 少 了 一 ___ 筷子 。', a: '双', vi: 'Phục vụ ơi, bàn chúng tôi thiếu một đôi đũa.' },
            { text: '这 件 事 我 还 没 ___ ， 让 我 再 想想 。', a: '决定', vi: 'Việc này tôi chưa quyết định, để tôi nghĩ thêm.' }
          ]
        },
        {
          type: 'pool', kind: 'text', guide: 'Chọn từ điền vào hội thoại. Mỗi từ dùng một lần', extra: '干净', same: true,
          items: [
            { text: '女： 这么 晚 了 ， 你 怎么 还 不 睡 ？/男： 明天 有 考试 ， 我 有点儿 ___ 。', a: '紧张', vi: 'Muộn thế này sao còn chưa ngủ? Mai có bài thi, mình hơi căng thẳng.' },
            { text: '男： 你们 店 可以 用 信用卡 吗 ？/女： 可以 ， 信用卡 和 ___ 都 行 。', a: '现金', vi: 'Cửa hàng mình dùng thẻ tín dụng được không? Được, thẻ hay tiền mặt đều được.' },
            { text: '女： 你 ___ 他 说 的 话 吗 ？/男： 不 太 相信 ， 他 总是 爱 开玩笑 。', a: '相信', vi: 'Bạn tin lời anh ta nói không? Không tin lắm, anh ta lúc nào cũng thích đùa.' },
            { text: '男： 外面 的 雨 停 了 没有 ？/女： 没有 ， ___ 越 下 越 大 了 。', a: '而且', vi: 'Mưa ngoài kia tạnh chưa? Chưa, mà còn mưa càng to hơn.' },
            { text: '女： 儿子 ， 离开 家 以后 要 ___ 好 自己 。/男： 妈 ， 您 放心 吧 。', a: '照顾', vi: 'Con trai, xa nhà nhớ tự chăm sóc mình. Mẹ cứ yên tâm.' }
          ]
        },
        {
          type: 'choice', kind: 'text', guide: 'Đọc đoạn văn, trả lời câu hỏi có dấu ★',
          items: [
            { text: '我 的 中文 名字 叫 安乐 ， 是 老师 帮 我 起 的 。 她 说 ， “ 安 ” 是 安静 ， “ 乐 ” 是 快乐 。 我 平时 话 不 多 ， 但是 特别 爱 笑 ， 这个 名字 最 适合 我 。', q: '老师 为什么 起 这个 名字 ？', o: ['跟 他 的 性格 有 关系', '写 起来 最 容易', '他 父亲 也 叫 这个 名字'], vi: 'Tên tiếng Trung của tôi là An Lạc, do cô giáo đặt giúp. Cô nói "安" là yên tĩnh, "乐" là vui vẻ. Ngày thường tôi ít nói nhưng rất hay cười, tên này hợp với tôi nhất. Hỏi: Vì sao cô giáo đặt tên này?' },
            { text: '有 些 人 总是 觉得 时间 不够 用 。 其实 ， 如果 把 每天 要 做 的 事情 写 下来 ， 先 做 重要 的 ， 再 做 不 重要 的 ， 你 就 会 发现 时间 并 没有 那么 少 。', q: '根据 这 段 话 ， 应该 先 做 ：', o: ['重要 的 事', '简单 的 事', '喜欢 的 事'], vi: 'Có người lúc nào cũng thấy thiếu thời gian. Thật ra nếu viết ra những việc phải làm mỗi ngày, làm việc quan trọng trước, việc không quan trọng sau, bạn sẽ thấy thời gian không ít đến thế. Hỏi: Theo đoạn này nên làm gì trước?' },
            { text: '通知 ： 因为 本 周末 要 检查 用水 安全 ， 三 号 楼 星期六 上午 八 点 到 下午 两 点 没有 水 。 请 大家 提前 准备 好 要 用 的 水 。 如果 有 问题 ， 可以 给 办公室 打 电话 。', q: '星期六 上午 三 号 楼 ：', o: ['没有 水', '没有 电', '有 人 搬家'], vi: 'Thông báo: Cuối tuần này kiểm tra an toàn nước, tòa số 3 thứ Bảy từ 8 giờ sáng đến 2 giờ chiều không có nước. Mọi người chuẩn bị sẵn nước cần dùng. Có vấn đề gì có thể gọi văn phòng. Hỏi: Sáng thứ Bảy tòa số 3 thế nào?' },
            { text: '我 第一 次 坐 飞机 的 时候 特别 害怕 。 旁边 的 老奶奶 看 出来 了 ， 就 一直 跟 我 说话 ， 还 给 我 看 她 家人 的 照片 。 等 我们 说 完 ， 飞机 已经 到 了 ， 我 完全 忘 了 害怕 。', q: '老奶奶 为什么 一直 跟 他 说话 ？', o: ['想 让 他 不 害怕', '以前 认识 他', '自己 也 很 害怕'], vi: 'Lần đầu đi máy bay tôi rất sợ. Bà cụ bên cạnh nhận ra nên cứ nói chuyện với tôi, còn cho tôi xem ảnh gia đình bà. Nói xong thì máy bay đã đến nơi, tôi quên hẳn nỗi sợ. Hỏi: Vì sao bà cụ cứ nói chuyện với anh ấy?' },
            { text: '这 种 洗衣机 卖 得 特别 好 ， 不 是 因为 便宜 ， 是 因为 声音 小 。 很多 人 白天 上班 ， 只有 晚上 才 有 时间 洗 衣服 ， 用 它 就 不用 担心 影响 邻居 休息 了 。', q: '这 种 洗衣机 有 什么 特点 ？', o: ['声音 小', '价格 低', '洗 得 快'], vi: 'Loại máy giặt này bán rất chạy, không phải vì rẻ mà vì ít tiếng ồn. Nhiều người ban ngày đi làm, chỉ tối mới có thời gian giặt đồ, dùng nó thì không lo ảnh hưởng hàng xóm nghỉ ngơi. Hỏi: Loại máy giặt này có đặc điểm gì?' },
            { text: '我 爱人 是 南方 人 ， 喜欢 吃 米饭 ； 我 是 北方 人 ， 喜欢 吃 面条儿 。 刚 结婚 的 时候 ， 我们 常常 不 知道 该 做 什么 。 后来 我们 决定 ， 中午 吃 米饭 ， 晚上 吃 面条儿 ， 这样 谁 都 满意 。', q: '他们 现在 怎么 吃饭 ？', o: ['米饭 和 面条儿 都 吃', '每天 只 吃 米饭', '自己 做 自己 的'], vi: 'Vợ tôi là người miền Nam, thích ăn cơm; tôi là người miền Bắc, thích ăn mì. Lúc mới cưới hai đứa hay không biết nên nấu gì. Sau này quyết định trưa ăn cơm, tối ăn mì, thế là ai cũng hài lòng. Hỏi: Bây giờ họ ăn thế nào?' },
            { ...BOOK, q: '想 拿 走 书架 上 的 书 ， 需要 ：', o: ['放 上 一 本 自己 的 书', '付 一点儿 钱', '写 下 自己 的 名字'], vi: `${BOOK.vi} Hỏi: Muốn lấy sách trên giá thì cần gì?` },
            { ...BOOK, q: '换 书 还 有 什么 好处 ？', o: ['认识 了 邻居', '学会 了 写作', '可以 得到 钱'], vi: `${BOOK.vi} Hỏi: Đổi sách còn có lợi gì?` },
            { ...JOB, q: '他 为什么 离开 公司 ？', o: ['觉得 工作 没 意思', '工资 太 低', '父母 生病 了'], vi: `${JOB.vi} Hỏi: Vì sao anh ấy rời công ty?` },
            { ...JOB, q: '父母 现在 对 花店 是 什么 态度 ？', o: ['支持', '反对', '不 关心'], vi: `${JOB.vi} Hỏi: Bây giờ bố mẹ có thái độ gì với tiệm hoa?` }
          ]
        }
      ]
    },
    {
      key: 'write', name: 'Viết', hanzi: '书写', minutes: 20,
      parts: [
        {
          type: 'write', guide: 'Viết chữ Hán theo phiên âm vào chỗ trống',
          items: [
            { text: '请 把 书 ___ 在 桌子 上 。', py: 'fàng', a: '放', vi: 'Hãy đặt sách lên bàn.' },
            { text: '别 ___ ， 我 跟 你 一起 去 。', py: 'pà', a: '怕', vi: 'Đừng sợ, mình đi cùng bạn.' },
            { text: '从 这儿 到 火车站 ___ 不 远 ？', py: 'yuǎn', a: '远', vi: 'Từ đây đến ga tàu có xa không?' },
            { text: '今天 比 昨天 ___ 多 了 。', py: 'lěng', a: '冷', vi: 'Hôm nay lạnh hơn hôm qua nhiều.' },
            { text: '我 吃 ___ 了 ， 谢谢 。', py: 'bǎo', a: '饱', vi: 'Tôi no rồi, cảm ơn.' }
          ]
        },
        {
          type: 'sentence', guide: 'Nhìn hình, dùng từ cho sẵn để viết một câu',
          items: [
            { pic: '☂️', word: '带', a: ['今天 会 下雨 ， 你 带 伞 了 吗 ？', '我 忘 了 带 伞 。'], vi: 'Hôm nay sẽ mưa, bạn mang ô chưa? / Tôi quên mang ô rồi.' },
            { pic: '🏀', word: '比赛', a: ['明天 我们 学校 有 篮球 比赛 。', '这 场 比赛 真 精彩 。'], vi: 'Ngày mai trường tôi có trận bóng rổ. / Trận đấu này hay thật.' },
            { pic: '🧹', word: '干净', a: ['我 把 房间 打扫 干净 了 。', '他 的 房间 又 大 又 干净 。'], vi: 'Tôi đã dọn phòng sạch sẽ. / Phòng anh ấy vừa rộng vừa sạch.' },
            { pic: '😭', word: '哭', a: ['孩子 为什么 一直 哭 ？', '她 难过 得 哭 了 。'], vi: 'Sao em bé cứ khóc mãi? / Cô ấy buồn đến phát khóc.' },
            { pic: '✈️', word: '机场', a: ['我 要 去 机场 接 朋友 。', '从 这儿 到 机场 要 一 个 小时 。'], vi: 'Tôi phải ra sân bay đón bạn. / Từ đây ra sân bay mất một tiếng.' }
          ]
        }
      ]
    }
  ]
}

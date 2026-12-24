// De thi thu HSK3 so 1. Quy uoc soan de nam o dau src/data/exams.js.
export const HSK3_A = {
  key: 'hsk3-1', hsk: 3, title: 'Đề số 1', pinyin: false,
  sections: [
    {
      key: 'listen', name: 'Nghe', hanzi: '听力', minutes: 23,
      parts: [
        {
          type: 'pool', kind: 'pic', guide: 'Nghe hội thoại, chọn hình đúng. Mỗi hình dùng một lần', extra: '🎻',
          items: [
            { say: '男： 你 的 行李 真 多 ， 我 帮 你 拿 一 个 吧 。/女： 太 感谢 了 ， 这个 包 最 重 。', a: '🧳', vi: 'Hành lý của bạn nhiều quá, để mình xách giúp một cái. Cảm ơn nhiều, túi này nặng nhất.' },
            { say: '女： 今天 的 作业 你 写 完 了 吗 ？/男： 正在 写 呢 ， 还 有 两 个 问题 。', a: '📝', vi: 'Bài tập hôm nay con viết xong chưa? Đang viết ạ, còn hai câu nữa.' },
            { say: '男： 医生 ， 我 感冒 三 天 了 ， 头 很 疼 。/女： 来 ， 你 坐下 ， 我 检查 检查 。', a: '🤒', vi: 'Bác sĩ ơi, tôi cảm ba ngày rồi, đầu rất đau. Nào, anh ngồi xuống, tôi kiểm tra.' },
            { say: '女： 这 张 照片 是 在 哪儿 照 的 ？/男： 在 海边 ， 你 看 ， 那 天 的 海 多 蓝 啊 。', a: '🏖️', vi: 'Tấm ảnh này chụp ở đâu? Ở bờ biển, bạn xem, hôm đó biển xanh biết mấy.' },
            { say: '男： 你 看 ， 月亮 出来 了 。/女： 真 漂亮 啊 ， 又 大 又 亮 。', a: '🌕', vi: 'Nhìn kìa, trăng lên rồi. Đẹp thật, vừa to vừa sáng.' }
          ]
        },
        {
          type: 'pool', kind: 'pic', guide: 'Nghe hội thoại, chọn hình đúng. Mỗi hình dùng một lần', extra: null, same: true,
          items: [
            { say: '女： 这个 菜 是 用 什么 做 的 ？/男： 用 鱼 做 的 ， 你 也 吃 一点儿 。', a: '🐟', vi: 'Món này làm bằng gì? Làm bằng cá, bạn cũng ăn một chút đi.' },
            { say: '男： 我 的 手表 呢 ？ 你 看见 没有 ？/女： 不 就 在 你 的 手 上 吗 ？', a: '⌚', vi: 'Đồng hồ của anh đâu rồi? Em thấy không? Chẳng phải ở trên tay anh sao?' },
            { say: '女： 他们 两 个 人 要 结婚 了 ！/男： 真 的 吗 ？ 太 好 了 ， 祝 他们 幸福 。', a: '💒', vi: 'Hai người họ sắp cưới rồi! Thật à? Tuyệt quá, chúc họ hạnh phúc.' },
            { say: '男： 这 座 楼 真 高 ， 你 住 在 哪 一 层 ？/女： 我 住 十 层 ， 从 上边 能 看见 大海 。', a: '🏢', vi: 'Tòa nhà cao thế, bạn ở tầng nào? Mình ở tầng 10, từ trên nhìn thấy biển.' },
            { say: '女： 你 在 看 什么 新闻 ？/男： 报纸 上 说 ， 下 个 月 有 新 的 地铁 线 。', a: '📰', vi: 'Anh đang xem tin gì thế? Báo nói tháng sau có tuyến tàu điện ngầm mới.' }
          ]
        },
        {
          type: 'choice', kind: 'text', guide: 'Nghe hội thoại và câu hỏi, chọn đáp án đúng',
          items: [
            { say: '男： 会议 几 点 开始 ？/女： 本来 是 两 点 ， 现在 改 到 三 点 了 。', q: '会议 几 点 开始 ？', o: ['三 点', '两 点', '四 点'], vi: 'Mấy giờ họp? Vốn là 2 giờ, giờ đổi sang 3 giờ rồi. Hỏi: Mấy giờ họp?' },
            { say: '女： 这 件 衬衫 便宜 一点儿 可以 吗 ？/男： 可以 ， 原来 一百 块 ， 现在 八十 。', q: '这 件 衬衫 现在 多少 钱 ？', o: ['八十 块', '一百 块', '二十 块'], vi: 'Áo sơ mi này rẻ chút được không? Được, vốn 100 tệ, giờ 80. Hỏi: Áo giờ bao nhiêu tiền?' },
            { say: '男： 你 怎么 换 工作 了 ？/女： 以前 的 公司 离 家 太 远 ， 每天 路上 要 两 个 小时 。', q: '女 的 为什么 换 工作 ？', o: ['公司 太 远', '工资 太 低', '工作 太 累'], vi: 'Sao bạn đổi việc? Công ty cũ xa nhà quá, mỗi ngày đi đường mất 2 tiếng. Hỏi: Vì sao người nữ đổi việc?' },
            { say: '女： 你 的 汉语 说 得 真 流利 ， 学 了 几 年 ？/男： 三 年 ， 我 每天 都 听 中文 广播 。', q: '男 的 每天 做 什么 ？', o: ['听 中文 广播', '看 中国 电影', '写 汉字'], vi: 'Tiếng Hán bạn nói lưu loát thật, học mấy năm rồi? 3 năm, ngày nào mình cũng nghe đài tiếng Trung. Hỏi: Ngày nào người nam cũng làm gì?' },
            { say: '男： 请问 ， 这儿 旁边 有 银行 吗 ？/女： 有 ， 往 前 走 ， 过 了 马路 就 能 看见 。', q: '男 的 在 找 什么 ？', o: ['银行', '马路', '超市'], vi: 'Xin hỏi gần đây có ngân hàng không? Có, đi thẳng, qua đường là thấy. Hỏi: Người nam đang tìm gì?' },
            { say: '女： 爸 ， 我 的 护照 找 不 到 了 ！/男： 别 急 ， 刚才 你 不 是 放 在 包 里 了 吗 ？', q: '女 的 在 找 什么 ？', o: ['护照', '包', '机票'], vi: 'Bố ơi, con không thấy hộ chiếu đâu! Đừng cuống, vừa nãy con chẳng để trong túi rồi sao? Hỏi: Người nữ tìm gì?' },
            { say: '男： 明天 我们 去 爬山 吧 ？/女： 天气 预报 说 明天 有 大 雨 ， 还是 下 周 再 去 吧 。', q: '女 的 是 什么 意思 ？', o: ['下 周 再 去', '明天 就 去', '不 喜欢 爬山'], vi: 'Mai mình đi leo núi nhé? Dự báo nói mai mưa to, hay tuần sau hãy đi. Hỏi: Ý người nữ là gì?' },
            { say: '女： 这 套 房子 你 满意 吗 ？/男： 房子 不错 ， 就是 洗手间 小 了 一点儿 。', q: '男 的 觉得 洗手间 怎么样 ？', o: ['有点儿 小', '很 干净', '太 大 了'], vi: 'Căn nhà này anh có hài lòng không? Nhà được, chỉ là nhà vệ sinh hơi nhỏ. Hỏi: Người nam thấy nhà vệ sinh thế nào?' },
            { say: '男： 你 看 起来 很 累 ， 昨天 没 睡 好 吗 ？/女： 是 啊 ， 楼上 的 孩子 哭 了 一 个 晚上 。', q: '女 的 为什么 没 睡 好 ？', o: ['楼上 的 孩子 哭', '工作 太 忙', '身体 不 舒服'], vi: 'Trông bạn mệt quá, hôm qua ngủ không ngon à? Ừ, con nhà tầng trên khóc cả đêm. Hỏi: Vì sao người nữ ngủ không ngon?' },
            { say: '女： 经理 ， 这 是 您 要 的 报纸 。/男： 谢谢 ， 放 在 桌子 上 吧 ， 我 一会儿 看 。', q: '他们 可能 是 什么 关系 ？', o: ['同事', '同学', '医生 和 病人'], vi: 'Thưa giám đốc, đây là tờ báo anh cần. Cảm ơn, để trên bàn đi, lát tôi xem. Hỏi: Họ có thể có quan hệ gì?' }
          ]
        },
        {
          type: 'choice', kind: 'text', guide: 'Nghe đoạn ngắn và câu hỏi, chọn đáp án đúng',
          items: [
            { say: '我 从小 就 喜欢 音乐 ， 五 岁 开始 学 唱歌 。 现在 我 在 一 所 小学 教 音乐 ， 跟 孩子 们 在 一起 ， 我 每天 都 很 快乐 。', q: '她 做 什么 工作 ？', o: ['音乐 老师', '医生', '记者'], vi: 'Từ nhỏ tôi đã thích âm nhạc, 5 tuổi bắt đầu học hát. Giờ tôi dạy nhạc ở một trường tiểu học, ở cùng bọn trẻ, ngày nào tôi cũng vui. Hỏi: Cô ấy làm nghề gì?' },
            { say: '各位 顾客 ， 我们 商店 晚上 九 点 半 关 门 ， 现在 是 九 点 ， 请 大家 准备 离开 ， 欢迎 明天 再 来 。', q: '商店 几 点 关 门 ？', o: ['九 点 半', '九 点', '十 点'], vi: 'Kính thưa quý khách, cửa hàng đóng cửa lúc 9 rưỡi tối, bây giờ là 9 giờ, xin mọi người chuẩn bị ra về, hẹn gặp lại ngày mai. Hỏi: Cửa hàng mấy giờ đóng cửa?' },
            { say: '以前 我 常常 坐 出租车 ， 花 了 很多 钱 。 后来 我 买 了 一 辆 自行车 ， 不但 省 钱 ， 而且 身体 也 比 以前 好 了 。', q: '骑 自行车 有 什么 好处 ？', o: ['省 钱 也 健康', '比 出租车 快', '可以 认识 朋友'], vi: 'Trước tôi hay đi taxi, tốn nhiều tiền. Sau tôi mua xe đạp, không những tiết kiệm mà người còn khỏe hơn. Hỏi: Đi xe đạp có lợi gì?' },
            { say: '我 奶奶 八十 岁 了 ， 可是 她 学会 了 用 手机 。 她 每天 晚上 都 给 我 打 电话 ， 问 我 吃饭 了 没有 。', q: '奶奶 学会 了 什么 ？', o: ['用 手机', '开车', '做 饭'], vi: 'Bà tôi 80 tuổi rồi mà đã học được cách dùng điện thoại. Tối nào bà cũng gọi điện cho tôi, hỏi tôi ăn cơm chưa. Hỏi: Bà học được gì?' },
            { say: '王 先生 想 租 一 套 房子 。 他 希望 离 公司 近 ， 房间 要 安静 ， 房租 一 个 月 不 超过 五千 块 。', q: '王 先生 想 做 什么 ？', o: ['租 房子', '买 房子', '换 公司'], vi: 'Anh Vương muốn thuê nhà. Anh mong gần công ty, phòng yên tĩnh, tiền thuê mỗi tháng không quá 5000 tệ. Hỏi: Anh Vương muốn làm gì?' },
            { say: '弟弟 参加 了 学校 的 跑步 比赛 。 虽然 他 只 得 了 第三 名 ， 但是 爸爸 说 ， 努力 比 成绩 更 重要 。', q: '爸爸 觉得 什么 更 重要 ？', o: ['努力', '成绩', '第一 名'], vi: 'Em trai tham gia thi chạy ở trường. Tuy chỉ được hạng ba, nhưng bố nói nỗ lực quan trọng hơn thành tích. Hỏi: Bố thấy điều gì quan trọng hơn?' },
            { say: '我 有 一 个 习惯 ， 睡觉 以前 看 半 个 小时 书 。 看 书 的 时候 我 不 看 手机 ， 这样 睡 得 特别 好 。', q: '他 睡觉 以前 做 什么 ？', o: ['看 书', '看 手机', '听 音乐'], vi: 'Tôi có thói quen đọc sách nửa tiếng trước khi ngủ. Khi đọc tôi không xem điện thoại, nhờ vậy ngủ rất ngon. Hỏi: Trước khi ngủ anh ấy làm gì?' },
            { say: '上 个 周末 我 和 家人 去 了 动物园 。 女儿 最 喜欢 大 熊猫 ， 看 了 一 个 多 小时 也 不 愿意 走 。', q: '女儿 最 喜欢 什么 ？', o: ['大 熊猫', '小 狗', '小 鸟'], vi: 'Cuối tuần trước tôi cùng gia đình đi sở thú. Con gái thích gấu trúc nhất, xem hơn một tiếng vẫn không chịu đi. Hỏi: Con gái thích gì nhất?' },
            { say: '小李 今天 来 晚 了 ， 不 是 因为 起 晚 了 ， 是 因为 他 坐 错 了 车 ， 到 了 另 一 个 地方 。', q: '小李 为什么 来 晚 了 ？', o: ['坐 错 车 了', '起 晚 了', '生病 了'], vi: 'Hôm nay Tiểu Lý đến muộn, không phải vì dậy muộn mà vì đi nhầm xe, đến một nơi khác. Hỏi: Vì sao Tiểu Lý đến muộn?' },
            { say: '喝 茶 是 中国 人 的 习惯 。 有 朋友 来 家里 ， 主人 常常 先 请 客人 喝 茶 ， 然后 再 一起 说话 。', q: '客人 来 了 ， 主人 常常 先 做 什么 ？', o: ['请 客人 喝 茶', '请 客人 吃饭', '送 客人 礼物'], vi: 'Uống trà là thói quen của người Trung Quốc. Có bạn đến nhà, chủ thường mời khách uống trà trước rồi mới cùng trò chuyện. Hỏi: Khách đến, chủ nhà thường làm gì trước?' }
          ]
        }
      ]
    },
    {
      key: 'read', name: 'Đọc', hanzi: '阅读', minutes: 30,
      parts: [
        {
          type: 'pool', kind: 'text', guide: 'Chọn câu hợp với câu đã cho. Mỗi câu dùng một lần', extra: '我 每天 晚上 都 去 跑步 。',
          items: [
            { text: '你 知道 这个 字 怎么 读 吗 ？', a: '不 知道 ， 你 查 查 词典 吧 。', vi: 'Bạn biết chữ này đọc thế nào không? Không biết, bạn tra từ điển đi.' },
            { text: '飞机 几 点 起飞 ？', a: '晚 了 一 个 小时 ， 改 到 四 点 了 。', vi: 'Máy bay mấy giờ cất cánh? Muộn một tiếng, đổi sang 4 giờ rồi.' },
            { text: '你 能 帮 我 搬 这个 沙发 吗 ？', a: '可以 ， 你 想 放 在 哪儿 ？', vi: 'Bạn giúp mình khiêng cái sofa này được không? Được, bạn muốn đặt ở đâu?' },
            { text: '你 跟 新 同事 的 关系 怎么样 ？', a: '很 好 ， 他们 都 很 热情 。', vi: 'Quan hệ của bạn với đồng nghiệp mới thế nào? Rất tốt, họ đều nhiệt tình.' },
            { text: '你 的 生日 快 到 了 ， 想 要 什么 礼物 ？', a: '你 送 什么 我 都 喜欢 。', vi: 'Sắp đến sinh nhật bạn rồi, muốn quà gì? Bạn tặng gì mình cũng thích.' }
          ]
        },
        {
          type: 'pool', kind: 'text', guide: 'Chọn câu hợp với câu đã cho. Mỗi câu dùng một lần', extra: null, same: true,
          items: [
            { text: '你 为什么 不 喝 可乐 ？', a: '医生 让 我 少 喝 甜 的 。', vi: 'Sao bạn không uống coca? Bác sĩ bảo mình uống ít đồ ngọt.' },
            { text: '这个 周末 的 音乐会 你 去 吗 ？', a: '去 ， 我 已经 买 好 票 了 。', vi: 'Buổi hòa nhạc cuối tuần này bạn đi không? Đi, mình mua vé rồi.' },
            { text: '空调 是 不 是 坏 了 ？', a: '没 坏 ， 是 你 忘 了 开 。', vi: 'Điều hòa hỏng rồi à? Không hỏng, là bạn quên bật.' },
            { text: '孩子 感冒 了 ， 怎么办 ？', a: '别 急 ， 先 带 他 去 医院 。', vi: 'Con bị cảm rồi, làm sao đây? Đừng cuống, đưa con đến bệnh viện trước.' },
            { text: '你 对 这个 城市 的 印象 怎么样 ？', a: '又 干净 又 漂亮 ， 人 也 很 友好 。', vi: 'Ấn tượng của bạn về thành phố này thế nào? Vừa sạch vừa đẹp, người cũng thân thiện.' }
          ]
        },
        {
          type: 'pool', kind: 'text', guide: 'Chọn từ điền vào chỗ trống. Mỗi từ dùng một lần', extra: '声音',
          items: [
            { text: '如果 你 有 ___ ， 可以 问 老师 。', a: '问题', vi: 'Nếu có câu hỏi, bạn có thể hỏi thầy cô.' },
            { text: '他 从小 就 想 ___ 一 位 作家 。', a: '成为', vi: 'Từ nhỏ anh ấy đã muốn trở thành nhà văn.' },
            { text: '出门 以前 ， 别 忘 了 ___ 灯 。', a: '关', vi: 'Trước khi ra ngoài đừng quên tắt đèn.' },
            { text: '这 条 街 上 有 很多 ___ 的 饭馆 。', a: '有名', vi: 'Trên con phố này có nhiều quán ăn nổi tiếng.' },
            { text: '我 ___ 了 半 个 小时 ， 他 还 没 来 。', a: '等', vi: 'Tôi đợi nửa tiếng rồi mà anh ấy vẫn chưa đến.' }
          ]
        },
        {
          type: 'pool', kind: 'text', guide: 'Chọn từ điền vào hội thoại. Mỗi từ dùng một lần', extra: '安全', same: true,
          items: [
            { text: '女： 你 ___ 打算 去 哪儿 ？/男： 我 打算 去 南方 旅行 。', a: '假期', vi: 'Kỳ nghỉ bạn định đi đâu? Mình định đi du lịch miền Nam.' },
            { text: '男： 这 次 考试 难 吗 ？/女： 不 难 ， 我 ___ 都 会 做 。', a: '差不多', vi: 'Kỳ thi này khó không? Không khó, mình gần như làm được hết.' },
            { text: '女： 我们 点 这么 多 菜 ， 吃 得 ___ 吗 ？/男： 没关系 ， 可以 带 回家 。', a: '完', vi: 'Mình gọi nhiều món thế, ăn hết được không? Không sao, có thể mang về.' },
            { text: '男： 你 怎么 突然 ___ 了 ？/女： 看 了 一 个 电影 ， 太 感动 了 。', a: '哭', vi: 'Sao tự nhiên bạn khóc? Mình xem một bộ phim, cảm động quá.' },
            { text: '女： 你 的 自行车 呢 ？/男： 我 弟弟 ___ 走 了 。', a: '骑', vi: 'Xe đạp của bạn đâu? Em trai mình đạp đi rồi.' }
          ]
        },
        {
          type: 'choice', kind: 'text', guide: 'Đọc đoạn văn, trả lời câu hỏi có dấu ★',
          items: [
            { text: '公司 旁边 的 饭馆 不 大 ， 但是 菜 做 得 很 好 ， 也 很 便宜 。 很多 同事 中午 都 在 这儿 吃 ， 去 晚 了 就 没有 座位 了 。', q: '这 家 饭馆 ：', o: ['菜 好吃 又 便宜', '地方 很 大', '中午 没有 人'], vi: 'Quán ăn cạnh công ty không lớn nhưng món ngon, lại rẻ. Nhiều đồng nghiệp ăn trưa ở đây, đến muộn là hết chỗ. Hỏi: Quán ăn này thế nào?' },
            { text: '很多 人 觉得 学 外语 一定 要 去 国外 。 其实 ， 只要 每天 练习 ， 在 自己 的 国家 也 能 学 好 。', q: '这 段 话 主要 想 告诉 我们 ：', o: ['每天 练习 很 重要', '应该 去 国外', '学 外语 很 容易'], vi: 'Nhiều người nghĩ học ngoại ngữ phải ra nước ngoài. Thật ra chỉ cần luyện mỗi ngày, ở nước mình cũng học giỏi được. Hỏi: Đoạn này chủ yếu muốn nói gì?' },
            { text: '李 经理 ， 我 明天 要 带 客人 去 看 房子 ， 上午 不 能 参加 会议 了 。 会议 的 内容 ， 请 小张 告诉 我 。', q: '“ 我 ” 明天 上午 做 什么 ？', o: ['带 客人 看 房子', '参加 会议', '找 小张'], vi: 'Giám đốc Lý, ngày mai tôi phải đưa khách đi xem nhà, buổi sáng không dự họp được. Nội dung họp nhờ Tiểu Trương báo lại cho tôi. Hỏi: Sáng mai "tôi" làm gì?' },
            { text: '春天 来 了 ， 公园 里 的 花 都 开 了 ， 有 红 的 、 有 黄 的 。 周末 来 照相 的 人 特别 多 ， 如果 你 想 安静 地 看 花 ， 最好 早上 来 。', q: '想 安静 地 看 花 应该 ：', o: ['早上 来', '周末 来', '晚上 来'], vi: 'Xuân về, hoa trong công viên nở cả, có đỏ có vàng. Cuối tuần rất đông người đến chụp ảnh, muốn yên tĩnh ngắm hoa tốt nhất đến buổi sáng. Hỏi: Muốn ngắm hoa yên tĩnh nên làm gì?' },
            { text: '小王 以前 身体 不 好 ， 医生 说 他 应该 多 运动 。 他 坚持 每天 跑步 ， 半 年 以后 ， 他 很 少 生病 ， 人 也 更 快乐 了 。', q: '小王 的 身体 为什么 变 好 了 ？', o: ['坚持 跑步', '每天 吃 药', '工作 很 少'], vi: 'Trước đây Tiểu Vương sức khỏe không tốt, bác sĩ bảo nên vận động nhiều. Anh kiên trì chạy bộ mỗi ngày, nửa năm sau rất ít ốm, người cũng vui hơn. Hỏi: Vì sao sức khỏe Tiểu Vương tốt lên?' },
            { text: '爷爷 常常 忘 了 手机 放 在 哪儿 。 我 就 在 门 旁边 放 了 一 张 小 桌子 ， 让 他 一 回家 就 把 手机 放 在 上边 。', q: '小 桌子 是 用 来 做 什么 的 ？', o: ['放 手机', '放 药', '吃饭'], vi: 'Ông hay quên để điện thoại ở đâu. Tôi bèn đặt một cái bàn nhỏ cạnh cửa, để ông về nhà là đặt điện thoại lên đó. Hỏi: Cái bàn nhỏ dùng để làm gì?' },
            { text: '这 家 饭馆 已经 开 了 三十 年 。 老板 说 ， 他 不 想 开 更 大 的 店 ， 只 想 把 每 一 碗 面 做 好 ， 让 老 客人 满意 。 很多 客人 从小 就 在 这儿 吃 ， 现在 又 带 自己 的 孩子 来 。', q: '老板 最 关心 什么 ？', o: ['把 面 做 好', '开 大 店', '卖 得 更 多'], vi: 'Quán này mở 30 năm rồi. Ông chủ nói không muốn mở tiệm lớn hơn, chỉ muốn nấu ngon từng bát mì để khách quen hài lòng. Nhiều khách ăn ở đây từ nhỏ, giờ lại dẫn con mình đến. Hỏi: Ông chủ quan tâm nhất điều gì?' },
            { text: '这 家 饭馆 已经 开 了 三十 年 。 老板 说 ， 他 不 想 开 更 大 的 店 ， 只 想 把 每 一 碗 面 做 好 ， 让 老 客人 满意 。 很多 客人 从小 就 在 这儿 吃 ， 现在 又 带 自己 的 孩子 来 。', q: '很多 老 客人 现在 ：', o: ['带 孩子 来 吃', '第一 次 来', '想 自己 开 店'], vi: 'Quán này mở 30 năm rồi. Ông chủ nói không muốn mở tiệm lớn hơn, chỉ muốn nấu ngon từng bát mì để khách quen hài lòng. Nhiều khách ăn ở đây từ nhỏ, giờ lại dẫn con mình đến. Hỏi: Nhiều khách quen bây giờ thế nào?' },
            { text: '北京 的 冬天 比较 干 ， 也 很 冷 ， 不过 房间 里 很 暖和 ， 很 舒服 。 我 刚 来 的 时候 不 习惯 ， 常常 感冒 。 后来 我 每天 多 喝 水 ， 还 坚持 运动 ， 身体 越来越 好 。 现在 我 觉得 北京 的 冬天 也 不错 。', q: '他 刚 来 的 时候 ：', o: ['常常 感冒', '不 喜欢 房间', '每天 运动'], vi: 'Mùa đông Bắc Kinh khá khô, cũng rất lạnh, nhưng trong phòng ấm nên dễ chịu. Lúc mới đến tôi không quen, hay bị cảm. Sau đó mỗi ngày tôi uống nhiều nước và kiên trì vận động, sức khỏe ngày càng tốt. Giờ tôi thấy mùa đông Bắc Kinh cũng ổn. Hỏi: Lúc mới đến anh ấy thế nào?' },
            { text: '北京 的 冬天 比较 干 ， 也 很 冷 ， 不过 房间 里 很 暖和 ， 很 舒服 。 我 刚 来 的 时候 不 习惯 ， 常常 感冒 。 后来 我 每天 多 喝 水 ， 还 坚持 运动 ， 身体 越来越 好 。 现在 我 觉得 北京 的 冬天 也 不错 。', q: '他 现在 觉得 北京 的 冬天 ：', o: ['还 不错', '太 冷 ， 不 习惯', '不 冷'], vi: 'Mùa đông Bắc Kinh khá khô, cũng rất lạnh, nhưng trong phòng ấm nên dễ chịu. Lúc mới đến tôi không quen, hay bị cảm. Sau đó mỗi ngày tôi uống nhiều nước và kiên trì vận động, sức khỏe ngày càng tốt. Giờ tôi thấy mùa đông Bắc Kinh cũng ổn. Hỏi: Giờ anh ấy thấy mùa đông Bắc Kinh thế nào?' }
          ]
        }
      ]
    },
    {
      key: 'write', name: 'Viết', hanzi: '书写', minutes: 20,
      parts: [
        {
          type: 'choice', kind: 'char', guide: 'Tìm chữ đúng với phiên âm',
          items: [
            { text: '我 想 ___ 你 商量 一 件 事 。', py: 'gēn', o: ['跟', '很', '根', '更', '银', '眼'], vi: 'Tôi muốn bàn với bạn một việc.' },
            { text: '他 是 一 个 很 ___ 真 的 学生 。', py: 'rèn', o: ['认', '人', '任', '让', '队', '以'], vi: 'Cậu ấy là một học sinh rất chăm chỉ (认真).' },
            { text: '请 把 这个 句子 再 ___ 一 遍 。', py: 'dú', o: ['读', '卖', '续', '独', '订', '实'], vi: 'Hãy đọc lại câu này một lần nữa.' },
            { text: '我 ___ 得 这个 办法 不错 。', py: 'jué', o: ['觉', '学', '决', '见', '宽', '角'], vi: 'Tôi thấy cách này không tệ (觉得).' },
            { text: '下 课 以后 我们 一起 去 ___ 球 。', py: 'dǎ', o: ['打', '大', '达', '找', '扔', '拉'], vi: 'Tan học bọn mình cùng đi chơi bóng.' }
          ]
        },
        {
          type: 'order', guide: 'Nhìn hình và từ cho sẵn, chạm các mảnh để ghép thành câu',
          items: [
            { pic: '🌧️📱', word: '带', a: ['外面 下雨 了 ，', '别 忘 了', '带', '手机 。'], vi: 'Bên ngoài mưa rồi, đừng quên mang điện thoại.' },
            { pic: '🎂🎁', word: '送', a: ['朋友', '送给 我', '一 件', '生日 礼物 。'], vi: 'Bạn tặng tôi một món quà sinh nhật.' },
            { pic: '🚪', word: '把', a: ['请', '把', '门', '关上 。'], vi: 'Xin hãy đóng cửa lại.' },
            { pic: '👨‍🍳🍜', word: '做', a: ['爸爸', '做 的 面条儿', '比 饭店 的', '还 好吃 。'], vi: 'Mì bố nấu còn ngon hơn ở quán.' },
            { pic: '🏃', word: '坚持', a: ['他', '每天', '都 坚持', '跑步 。'], alt: ['每天 他 都 坚持 跑步 。'], vi: 'Ngày nào anh ấy cũng kiên trì chạy bộ.' }
          ]
        }
      ]
    }
  ]
}

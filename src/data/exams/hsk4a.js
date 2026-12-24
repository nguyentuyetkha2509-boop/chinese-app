// De thi thu HSK4 so 1. Quy uoc soan de nam o dau src/data/exams.js.
// Doan nghe va doan doc dung chung cho nhieu cau hoi
const HOUSE = {
  say: '我 是 一 名 房屋 中介 ， 工作 快 十 年 了 。 很多 人 以为 这个 工作 只要 会 说话 就 行 ， 其实 更 重要 的 是 诚实 。 房子 有 什么 缺点 ， 我 都 会 提前 告诉 客人 。 这样 做 虽然 有时候 会 失去 生意 ， 但是 客人 信任 我 ， 以后 还 会 把 朋友 介绍 给 我 。',
  vi: 'Tôi là môi giới nhà đất, làm gần mười năm rồi. Nhiều người tưởng nghề này chỉ cần khéo nói, thật ra quan trọng hơn là trung thực. Nhà có khuyết điểm gì tôi đều nói trước với khách. Làm vậy tuy có lúc mất mối, nhưng khách tin tôi, sau này còn giới thiệu bạn bè cho tôi.'
}
const TEA = {
  say: '下个月 学校 要 举办 茶 文化 节 。 活动 一共 三 天 ， 第一 天 有 专家 讲座 ， 第二 天 大家 可以 参观 茶叶 博物馆 ， 最后 一 天 是 泡 茶 比赛 。 想 参加 比赛 的 同学 ， 请 在 这个 星期五 以前 上网 报名 。 活动 完全 免费 ， 欢迎 大家 参加 。',
  vi: 'Tháng sau trường tổ chức lễ hội văn hóa trà. Hoạt động gồm ba ngày: ngày đầu có chuyên gia nói chuyện, ngày thứ hai tham quan bảo tàng trà, ngày cuối thi pha trà. Bạn nào muốn thi hãy đăng ký trên mạng trước thứ Sáu tuần này. Hoạt động hoàn toàn miễn phí, mời mọi người tham gia.'
}
const RUN = {
  say: '三 年 前 ， 我 又 胖 又 爱 生气 ， 医生 提醒 我 必须 减肥 。 开始 跑步 的 时候 ， 我 连 五百 米 都 跑 不 下来 ， 好几 次 想 放弃 。 是 妻子 每天 陪 我 一起 跑 ， 我 才 坚持 了 下来 。 现在 我 瘦 了 二十 公斤 ， 上个月 还 跑 完 了 人生 的 第一 个 马拉松 。',
  vi: 'Ba năm trước tôi vừa béo vừa hay nổi nóng, bác sĩ nhắc tôi bắt buộc phải giảm cân. Lúc mới chạy, tôi chạy 500 mét cũng không nổi, mấy lần muốn bỏ cuộc. Nhờ vợ ngày nào cũng chạy cùng, tôi mới kiên trì được. Giờ tôi giảm 20 cân, tháng trước còn chạy hết cuộc marathon đầu tiên trong đời.'
}
const PHONE = {
  say: '有 一 家 饭馆 想 了 一 个 特别 的 办法 ： 客人 进 门 以后 ， 只要 把 手机 交给 服务员 ， 吃饭 就 可以 打 九 折 。 老板 说 ， 他 看到 很多 家庭 坐 在 一起 ， 却 各自 玩儿 手机 ， 觉得 很 可惜 。 他 希望 大家 吃饭 的 时候 能 多 说说话 。',
  vi: 'Có một quán ăn nghĩ ra cách rất đặc biệt: khách vào quán chỉ cần giao điện thoại cho phục vụ giữ là được giảm 10%. Ông chủ nói ông thấy nhiều gia đình ngồi cùng nhau mà ai cũng nghịch điện thoại riêng, thấy rất tiếc. Ông mong mọi người khi ăn hãy trò chuyện nhiều hơn.'
}
const SLEEP = {
  text: '很多 年轻 人 平时 睡 得 很 晚 ， 到了 周末 就 睡 到 中午 才 起床 ， 以为 这样 可以 把 缺少 的 睡眠 补 回来 。 但是 研究 证明 ， 这种 做法 会 打乱 身体 的 规律 ， 让 人 在 星期一 感觉 更 累 。 专家 建议 ， 即使 是 周末 ， 起床 时间 也 最好 不要 比 平时 晚 一 个 小时 以上 。',
  vi: 'Nhiều người trẻ ngày thường ngủ rất muộn, đến cuối tuần ngủ tới trưa mới dậy, tưởng làm vậy bù được giấc ngủ thiếu. Nhưng nghiên cứu chứng minh cách này làm rối nhịp cơ thể, khiến người ta thấy mệt hơn vào thứ Hai. Chuyên gia khuyên dù là cuối tuần cũng không nên dậy muộn hơn ngày thường quá một tiếng.'
}
const RENT = {
  text: '租 房子 的 时候 ， 合同 一定 要 看 仔细 。 首先 要 弄 清楚 每 个 月 的 房租 里 包括 不 包括 水 费 和 电 费 ； 其次 要 检查 家具 和 空调 有 没有 坏 ， 最好 拍 下 照片 ， 这样 搬走 的 时候 就 不 会 发生 误会 。 另外 ， 如果 打算 提前 离开 ， 应该 至少 早 一 个 月 通知 房东 。',
  vi: 'Khi thuê nhà nhất định phải đọc kỹ hợp đồng. Trước hết phải làm rõ tiền thuê hằng tháng có gồm tiền nước, tiền điện không; tiếp đó kiểm tra nội thất và điều hòa có hỏng không, tốt nhất chụp ảnh lại để lúc chuyển đi khỏi hiểu lầm. Ngoài ra, nếu định đi trước hạn thì nên báo chủ nhà sớm ít nhất một tháng.'
}
const TREE = {
  text: '在 北方 的 一 个 小 村子 里 ， 有 一 棵 八百 多 岁 的 大树 。 它 又 高 又 粗 ， 五 个 人 手 拉 手 才 能 把 它 围 起来 。 几 年 前 ， 这里 要 修 一 条 公路 ， 按照 原来 的 计划 ， 这 棵 树 必须 移走 。 村民 们 听说 以后 都 很 着急 ， 他们 给 有关 部门 写信 ， 希望 能 把 树 留下来 。 经过 反复 讨论 ， 工程师 最后 改变 了 方案 ， 让 公路 从 树 的 旁边 经过 。 虽然 多 花 了 不少 钱 ， 但是 大家 都 觉得 很 值得 。 如今 ， 每年 都 有 很多 游客 专门 来 看 这 棵 树 ， 村子 也 因此 热闹 起来 了 。',
  vi: 'Ở một ngôi làng nhỏ miền Bắc có một cây cổ thụ hơn 800 tuổi. Cây vừa cao vừa to, năm người nắm tay nhau mới ôm hết. Mấy năm trước nơi đây làm đường, theo kế hoạch ban đầu cây phải dời đi. Dân làng nghe tin đều sốt ruột, viết thư cho cơ quan liên quan mong giữ lại cây. Qua nhiều lần bàn bạc, kỹ sư cuối cùng đổi phương án, cho đường chạy qua bên cạnh cây. Tuy tốn thêm không ít tiền nhưng ai cũng thấy đáng. Ngày nay, năm nào cũng có nhiều khách du lịch đến riêng để xem cây, ngôi làng cũng nhờ vậy mà nhộn nhịp hẳn lên.'
}

// Doan van co nhieu cho trong: moi cau hoi dien mot cho, cac cho con lai hien so thu tu
const fill = (text, mark) => text.replace(mark, '___')
const DOG = {
  text: '去年 冬天 ， 我 在 公司 楼下 遇到 了 一 只 小 狗 。 它 又 瘦 又 脏 ， ① ， 看起来 非常 可怜 。 我 给 它 买 了 点儿 吃 的 ， ② ， 一直 跟着 我 走到 了 地铁站 。 那 一刻 ， 我 决定 带 它 回家 。 现在 ， 每天 下班 一 开 门 ， 它 就 会 跑 过来 迎接 我 ， ③ 。',
  vi: 'Mùa đông năm ngoái, tôi gặp một chú chó nhỏ dưới tòa nhà công ty. Nó vừa gầy vừa bẩn, đứng một mình trong gió lạnh, trông rất đáng thương. Tôi mua cho nó chút đồ ăn, không ngờ ăn xong nó không chịu đi, cứ theo tôi đến tận ga tàu điện. Giây phút đó tôi quyết định đưa nó về nhà. Giờ mỗi ngày tan làm vừa mở cửa là nó chạy ra đón, khiến tôi quên hết mệt mỏi cả ngày.'
}
const SHOP = {
  text: '小 区 门口 有 一 家 没有 售货员 的 小 商店 。 顾客 进去 以后 ， ① ， 然后 自己 用 手机 付 钱 ， 整个 过程 只 需要 一两 分钟 。 刚 开业 的 时候 ， ② ， 担心 有 人 拿 了 东西 不 给 钱 。 可是 半 年 下来 ， 这种 情况 几乎 没有 发生过 。 老板 说 ， ③ ， 所以 这里 的 东西 比 别的 商店 便宜 一些 。 他 还 打算 明年 再 开 两 家 ， ④ 。',
  vi: 'Cổng khu nhà có một cửa hàng nhỏ không người bán. Khách vào rồi tự chọn đồ mình cần, sau đó tự trả tiền bằng điện thoại, cả quá trình chỉ mất một hai phút. Lúc mới mở, nhiều người không tin vào cách này, lo có người lấy đồ không trả tiền. Nhưng nửa năm qua chuyện đó hầu như không xảy ra. Ông chủ nói vì tiết kiệm được tiền lương nhân viên nên đồ ở đây rẻ hơn cửa hàng khác một chút. Ông còn định sang năm mở thêm hai tiệm nữa, để nhiều người hơn được mua sắm thuận tiện.'
}

export const HSK4_A = {
  key: 'hsk4-1', hsk: 4, title: 'Đề số 1', pinyin: false,
  sections: [
    {
      key: 'listen', name: 'Nghe', hanzi: '听力', minutes: 20,
      parts: [
        {
          type: 'choice', kind: 'text', guide: 'Nghe hội thoại ngắn và câu hỏi, chọn đáp án đúng',
          items: [
            { say: '女： 你 怎么 现在 才 到 ？ 电影 都 开始 二十 分钟 了 。/男： 对不起 ， 路上 堵车 堵 得 特别 厉害 。', q: '男 的 为什么 迟到 了 ？', o: ['堵车', '加班', '忘 了 时间', '走 错 路 了'], vi: 'Sao giờ anh mới đến? Phim chiếu được 20 phút rồi. Xin lỗi, đường tắc kinh khủng. Hỏi: Vì sao người nam đến muộn?' },
            { say: '男： 这个 沙发 质量 不错 ， 就是 颜色 有点儿 深 。/女： 没关系 ， 我们 还 有 浅 颜色 的 ， 您 来 这边 看看 。', q: '女 的 最 可能 是 做 什么 的 ？', o: ['售货员', '司机', '护士', '律师'], vi: 'Sofa này chất lượng tốt, chỉ là màu hơi đậm. Không sao, bên em còn màu nhạt, mời anh qua đây xem. Hỏi: Người nữ có thể làm nghề gì?' },
            { say: '女： 你 不 是 最 讨厌 吃 辣 的 吗 ？/男： 来 四川 工作 以后 ， 慢慢 就 习惯 了 ， 现在 没有 辣 的 反而 吃 不 下 饭 。', q: '男 的 现在 怎么样 ？', o: ['爱 吃 辣 的', '讨厌 四川', '想 换 工作', '身体 不 舒服'], vi: 'Chẳng phải anh ghét ăn cay nhất sao? Từ khi đến Tứ Xuyên làm việc dần dần quen, giờ không có cay lại ăn không nổi cơm. Hỏi: Bây giờ người nam thế nào?' },
            { say: '男： 这 份 材料 经理 着急 要 ， 你 今天 能 翻译 完 吗 ？/女： 内容 太 多 了 ， 最 快 也 要 明天 中午 。', q: '材料 什么 时候 能 翻译 完 ？', o: ['明天 中午', '今天 晚上', '明天 早上', '后天'], vi: 'Tài liệu này giám đốc cần gấp, hôm nay em dịch xong không? Nội dung nhiều quá, nhanh nhất cũng phải trưa mai. Hỏi: Khi nào dịch xong?' },
            { say: '女： 祝贺 你 啊 ， 听说 你 考上 研究生 了 ！/男： 谢谢 ， 我 自己 也 没想到 ， 考试 那天 我 还 发烧 了 呢 。', q: '关于 男 的 ， 可以 知道 什么 ？', o: ['考上 研究生 了', '正在 住院', '没 参加 考试', '准备 出国'], vi: 'Chúc mừng nhé, nghe nói bạn đỗ cao học rồi! Cảm ơn, mình cũng không ngờ, hôm thi mình còn bị sốt. Hỏi: Có thể biết gì về người nam?' },
            { say: '男： 喂 ， 你好 ， 你 的 快递 到 了 ， 家里 有 人 吗 ？/女： 我 不 在 家 ， 麻烦 你 放 在 楼下 的 超市 吧 。', q: '女 的 让 男 的 把 快递 放 在 哪儿 ？', o: ['超市', '家 门口', '办公室', '邻居 家'], vi: 'A lô, hàng của chị đến rồi, nhà có ai không? Tôi không ở nhà, phiền anh để ở siêu thị dưới nhà nhé. Hỏi: Người nữ bảo để hàng ở đâu?' },
            { say: '女： 你 觉得 这 次 面试 的 那个 小伙子 怎么样 ？/男： 经验 少 了 一点儿 ， 不过 态度 很 认真 ， 可以 给 他 一 个 机会 。', q: '男 的 对 小伙子 是 什么 看法 ？', o: ['态度 认真', '经验 丰富', '不太 诚实', '太 骄傲 了'], vi: 'Anh thấy cậu thanh niên phỏng vấn lần này thế nào? Kinh nghiệm hơi ít, nhưng thái độ rất nghiêm túc, có thể cho cậu ấy một cơ hội. Hỏi: Người nam nhận xét gì về cậu ấy?' },
            { say: '男： 你 的 手机 怎么 又 没 电 了 ？/女： 用 了 五 年 了 ， 充 一 次 电 只能 用 两 个 小时 。', q: '女 的 的 手机 有 什么 问题 ？', o: ['太 旧 了', '声音 太 小', '进 水 了', '丢 了'], vi: 'Sao điện thoại em lại hết pin rồi? Dùng năm năm rồi, sạc một lần chỉ dùng được hai tiếng. Hỏi: Điện thoại người nữ có vấn đề gì?' },
            { say: '女： 楼上 又 开始 弹 钢琴 了 ， 我 根本 没法儿 工作 。/男： 你 上去 跟 他们 商量 一下 ， 请 他们 换 个 时间 弹 。', q: '男 的 建议 女 的 做 什么 ？', o: ['跟 邻居 商量', '学 弹 钢琴', '换 个 房子', '早 点儿 休息'], vi: 'Tầng trên lại đánh đàn piano rồi, em không làm việc nổi. Em lên bàn với họ xem, nhờ họ đổi giờ đánh. Hỏi: Người nam khuyên người nữ làm gì?' },
            { say: '男： 去 云南 的 机票 太 贵 了 ， 我们 坐 火车 去 吧 ？/女： 火车 要 十 几 个 小时 呢 ， 还是 等 机票 打折 吧 。', q: '女 的 是 什么 意思 ？', o: ['等 机票 降价', '坐 火车 去', '开车 去', '不 想 去 云南'], vi: 'Vé máy bay đi Vân Nam đắt quá, hay mình đi tàu? Tàu mất hơn chục tiếng, hay đợi vé giảm giá đi. Hỏi: Ý người nữ là gì?' },
            { say: '女： 医生 ， 我 奶奶 的 情况 怎么样 ？/男： 手术 很 成功 ， 不过 她 年纪 大 了 ， 还 需要 在 医院 观察 几 天 。', q: '奶奶 怎么 了 ？', o: ['刚 做 完 手术', '已经 出院 了', '不 愿意 吃 药', '找 不 到 医生'], vi: 'Bác sĩ ơi, bà cháu thế nào rồi ạ? Ca mổ rất thành công, nhưng bà lớn tuổi rồi, cần ở lại viện theo dõi vài ngày. Hỏi: Bà bị sao?' },
            { say: '男： 今天 怎么 这么 安静 ？ 孩子 们 呢 ？/女： 他们 爷爷 带 他们 去 海洋馆 了 ， 咱们 正好 可以 休息 一下 。', q: '孩子 们 在 哪儿 ？', o: ['海洋馆', '学校', '公园', '图书馆'], vi: 'Sao hôm nay yên tĩnh thế? Bọn trẻ đâu? Ông đưa chúng đi thủy cung rồi, vừa hay mình được nghỉ một chút. Hỏi: Bọn trẻ ở đâu?' },
            { say: '女： 这 张 表格 填 得 不 对 ， 出生 日期 应该 写 在 这儿 。/男： 不好意思 ， 能 再 给 我 一 张 新 的 吗 ？', q: '男 的 想 要 什么 ？', o: ['新 表格', '身份证', '一 支 笔', '一 张 照片'], vi: 'Tờ đơn này điền sai rồi, ngày sinh phải ghi ở đây. Xin lỗi, cho tôi xin một tờ mới được không? Hỏi: Người nam muốn xin gì?' },
            { say: '男： 你 认为 这 场 比赛 哪个 队 会 赢 ？/女： 这 可 说不定 ， 两 个 队 的 水平 差不多 。', q: '女 的 觉得 比赛 会 怎么样 ？', o: ['结果 很 难 说', '红 队 会 赢', '一定 很 无聊', '会 推迟'], vi: 'Em nghĩ trận này đội nào thắng? Khó nói lắm, trình độ hai đội ngang nhau. Hỏi: Người nữ thấy trận đấu sẽ thế nào?' }
          ]
        },
        {
          type: 'choice', kind: 'text', guide: 'Nghe hội thoại dài hoặc đoạn văn, chọn đáp án đúng',
          items: [
            { say: '女： 您 好 ， 我 想 取消 一下 明天 的 房间 。/男： 好 的 ， 请 告诉 我 您 的 姓名 和 手机 号码 。/女： 我 叫 王 小月 ， 手机 号 最后 四 个 数字 是 三六九二 。/男： 已经 取消 了 ， 钱 三 天 以内 会 退 给 您 。', q: '女 的 在 做 什么 ？', o: ['取消 房间', '预订 机票', '换 手机 号', '找 工作'], vi: 'Chào anh, tôi muốn hủy phòng ngày mai. Vâng, cho tôi biết họ tên và số điện thoại. Tôi là Vương Tiểu Nguyệt, bốn số cuối là 3692. Đã hủy rồi ạ, tiền sẽ hoàn lại trong ba ngày. Hỏi: Người nữ đang làm gì?' },
            { say: '男： 你 的 花 怎么 叶子 都 黄 了 ？/女： 我 也 不 知道 ， 我 每天 都 给 它 加 水 。/男： 问题 就 在 这儿 ， 这 种 花 一 个 星期 加 一 次 水 就 够 了 。/女： 原来 是 这样 ， 我 还 以为 水 越 多 越 好 呢 。', q: '花 为什么 不 好 了 ？', o: ['水 太 多 了', '天气 太 冷', '阳光 不够', '没 人 照顾'], vi: 'Sao chậu hoa này lá vàng hết rồi? Mình cũng không biết, ngày nào mình cũng tưới. Vấn đề ở đấy đấy, loại này mỗi tuần tưới một lần là đủ. Ra vậy, mình cứ tưởng nước càng nhiều càng tốt. Hỏi: Vì sao hoa không tốt?' },
            { say: '女： 师傅 ， 去 人民 医院 ， 能 快 点儿 吗 ？/男： 现在 是 下班 时间 ， 走 高速 可能 会 快 一些 ， 不过 要 多 花 十 块 钱 。/女： 没 问题 ， 只要 能 在 六 点 前 到 就 行 。/男： 那 您 坐 好 ， 应该 来得及 。', q: '女 的 希望 几 点 前 到 ？', o: ['六 点', '五 点 半', '七 点', '八 点'], vi: 'Bác tài, đến Bệnh viện Nhân dân, đi nhanh chút được không? Giờ tan tầm, đi đường cao tốc chắc nhanh hơn nhưng tốn thêm 10 tệ. Không sao, miễn đến trước 6 giờ. Vậy cô ngồi chắc nhé, chắc là kịp. Hỏi: Người nữ mong đến trước mấy giờ?' },
            { say: '男： 你 寒假 有 什么 安排 ？/女： 我 找 了 一 份 临时 工作 ， 在 书店 整理 书 。/男： 你 不 回家 过年 吗 ？/女： 回 ， 工作 到 春节 前 一 个 星期 就 结束 了 。', q: '女 的 寒假 打算 先 做 什么 ？', o: ['在 书店 工作', '回家 过年', '出国 旅行', '参加 培训'], vi: 'Nghỉ đông bạn có kế hoạch gì? Mình tìm được việc tạm thời, sắp xếp sách ở hiệu sách. Bạn không về quê ăn Tết à? Có chứ, việc kết thúc trước Tết một tuần. Hỏi: Nghỉ đông người nữ định làm gì trước?' },
            { say: '女： 你 看 这 套 房子 怎么样 ？ 阳台 特别 大 。/男： 阳台 是 不错 ， 可是 厨房 太 小 了 ， 两 个 人 都 站 不 下 。/女： 那 价格 呢 ？/男： 价格 可以 接受 ， 不过 我 还是 想 再 看 几 套 。', q: '男 的 对 房子 的 哪儿 不 满意 ？', o: ['厨房', '阳台', '价格', '客厅'], vi: 'Anh xem căn này thế nào? Ban công rất rộng. Ban công thì được, nhưng bếp nhỏ quá, hai người đứng không vừa. Thế giá thì sao? Giá chấp nhận được, nhưng anh vẫn muốn xem thêm vài căn. Hỏi: Người nam không hài lòng chỗ nào?' },
            { say: '男： 听说 你 最近 在 学 开车 ？/女： 是 啊 ， 下 周 就要 考试 了 ， 紧张 得 睡 不 着 。/男： 别 担心 ， 你 只要 别 开 太 快 就 没 问题 。/女： 我 不 是 开 得 快 ， 是 开 得 太 慢 了 ， 教练 总是 着急 。', q: '女 的 开车 怎么样 ？', o: ['开 得 太 慢', '开 得 太 快', '从来 不 紧张', '已经 考 过 了'], vi: 'Nghe nói dạo này em học lái xe? Vâng, tuần sau thi rồi, căng thẳng đến mất ngủ. Đừng lo, đừng lái quá nhanh là được. Em không phải lái nhanh mà là lái quá chậm, thầy dạy cứ sốt ruột. Hỏi: Người nữ lái xe thế nào?' },
            { say: '女： 周末 的 聚会 你 能 来 吗 ？/男： 恐怕 不 行 ， 我 要 去 机场 接 我 父母 。/女： 他们 要 在 这儿 住 多 久 ？/男： 差不多 一 个 月 ， 顺便 帮 我 照顾 孩子 。', q: '男 的 周末 要 做 什么 ？', o: ['接 父母', '参加 聚会', '带 孩子 旅游', '去 出差'], vi: 'Buổi tụ họp cuối tuần anh đến được không? E là không, tôi phải ra sân bay đón bố mẹ. Hai bác ở đây bao lâu? Khoảng một tháng, tiện giúp tôi trông con. Hỏi: Cuối tuần người nam phải làm gì?' },
            { say: '男： 这 本 小说 你 看 完 了 吗 ？/女： 看 完 了 ， 前面 很 精彩 ， 可惜 最后 几 页 我 不 太 喜欢 。/男： 为什么 ？/女： 作者 写 得 太 快 了 ， 很多 问题 都 没有 解释 清楚 。', q: '女 的 觉得 小说 怎么样 ？', o: ['最后 不 够 好', '从头 就 很 无聊', '内容 太 长', '语言 太 难'], vi: 'Quyển tiểu thuyết này bạn đọc xong chưa? Xong rồi, phần đầu rất hay, tiếc là mình không thích mấy trang cuối lắm. Vì sao? Tác giả viết vội quá, nhiều điểm không giải thích rõ. Hỏi: Người nữ thấy tiểu thuyết thế nào?' },
            { say: '女： 你 怎么 穿 得 这么 正式 ？/男： 今天 要 跟 一 家 大 公司 谈 合作 ， 经理 让 我 也 参加 。/女： 那 祝 你 一切 顺利 。/男： 谢谢 ， 如果 成功 了 ， 晚上 我 请客 。', q: '男 的 今天 要 做 什么 ？', o: ['谈 合作', '参加 婚礼', '去 面试', '拍 照片'], vi: 'Sao anh mặc trang trọng thế? Hôm nay phải bàn hợp tác với một công ty lớn, giám đốc bảo anh cùng dự. Vậy chúc anh mọi việc thuận lợi. Cảm ơn, nếu thành công tối nay anh mời. Hỏi: Hôm nay người nam làm gì?' },
            { say: '男： 你 每天 都 自己 带 午饭 ？/女： 对 ， 外面 的 菜 又 油 又 咸 ， 吃 多 了 对 身体 不 好 。/男： 可是 早上 做饭 多 麻烦 啊 。/女： 我 都 是 头 天 晚上 准备 好 ， 早上 放 进 包 里 就 行 。', q: '女 的 为什么 自己 带 饭 ？', o: ['更 健康', '更 省 钱', '公司 没有 食堂', '喜欢 早起'], vi: 'Ngày nào bạn cũng tự mang cơm trưa à? Ừ, đồ ngoài vừa nhiều dầu vừa mặn, ăn nhiều không tốt. Nhưng sáng nấu ăn phiền lắm. Mình chuẩn bị từ tối hôm trước, sáng bỏ vào túi là xong. Hỏi: Vì sao người nữ tự mang cơm?' },
            { ...HOUSE, q: '说话 人 认为 做 中介 最 重要 的 是 什么 ？', o: ['诚实', '会 说话', '经验', '年轻'], vi: `${HOUSE.vi} Hỏi: Người nói cho rằng làm môi giới quan trọng nhất là gì?` },
            { ...HOUSE, q: '客人 为什么 会 介绍 朋友 给 他 ？', o: ['信任 他', '他 给 红包', '房子 便宜', '他们 是 同学'], vi: `${HOUSE.vi} Hỏi: Vì sao khách giới thiệu bạn bè cho anh ấy?` },
            { ...TEA, q: '第二 天 有 什么 活动 ？', o: ['参观 博物馆', '专家 讲座', '泡 茶 比赛', '音乐会'], vi: `${TEA.vi} Hỏi: Ngày thứ hai có hoạt động gì?` },
            { ...TEA, q: '想 参加 比赛 的 人 应该 做 什么 ？', o: ['上网 报名', '先 交 钱', '给 老师 打 电话', '准备 茶叶'], vi: `${TEA.vi} Hỏi: Người muốn thi cần làm gì?` },
            { ...RUN, q: '他 为什么 开始 跑步 ？', o: ['需要 减肥', '想 参加 比赛', '工作 不 忙', '妻子 喜欢 跑步'], vi: `${RUN.vi} Hỏi: Vì sao anh ấy bắt đầu chạy bộ?` },
            { ...RUN, q: '他 为什么 能 坚持 下来 ？', o: ['妻子 陪 他 跑', '医生 批评 他', '他 从小 爱 运动', '每天 只 跑 五百 米'], vi: `${RUN.vi} Hỏi: Vì sao anh ấy kiên trì được?` },
            { ...PHONE, q: '客人 怎样 才 能 打折 ？', o: ['把 手机 交给 服务员', '带 家人 一起 来', '用 手机 付 钱', '提前 预订'], vi: `${PHONE.vi} Hỏi: Khách làm thế nào để được giảm giá?` },
            { ...PHONE, q: '老板 希望 客人 ：', o: ['多 交流', '多 点 菜', '早 点儿 回家', '学会 做饭'], vi: `${PHONE.vi} Hỏi: Ông chủ mong khách làm gì?` }
          ]
        }
      ]
    },
    {
      key: 'read', name: 'Đọc', hanzi: '阅读', minutes: 30,
      parts: [
        {
          type: 'pool', kind: 'text', guide: 'Chọn từ điền vào chỗ trống. Mỗi từ dùng một lần', extra: '普遍',
          items: [
            { text: '这 家 公司 的 工作 ___ 很 好 ， 同事 之间 的 关系 也 不错 。', a: '环境', vi: 'Môi trường làm việc của công ty này rất tốt, quan hệ giữa đồng nghiệp cũng ổn.' },
            { text: '请 您 ___ 准备 好 身份证 和 机票 ， 谢谢 。', a: '提前', vi: 'Xin quý khách chuẩn bị sẵn trước chứng minh thư và vé máy bay, cảm ơn.' },
            { text: '他 ___ 了 父母 的 帮助 ， 决定 自己 解决 问题 。', a: '拒绝', vi: 'Anh ấy từ chối sự giúp đỡ của bố mẹ, quyết định tự giải quyết vấn đề.' },
            { text: '这 件 事 ___ 不 怪 你 ， 你 别 太 难过 了 。', a: '完全', vi: 'Việc này hoàn toàn không trách bạn, bạn đừng buồn quá.' },
            { text: '我 把 钥匙 忘 在 办公室 了 ， ___ 我 妻子 在 家 ， 可以 给 我 开 门 。', a: '还好', vi: 'Tôi để quên chìa khóa ở văn phòng, may mà vợ tôi ở nhà, có thể mở cửa cho tôi.' }
          ]
        },
        {
          type: 'pool', kind: 'text', guide: 'Chọn từ điền vào hội thoại. Mỗi từ dùng một lần', extra: '严格', same: true,
          items: [
            { text: '女： 这个 箱子 太 ___ 了 ， 我 一 个 人 搬 不 动 。/男： 你 放 着 吧 ， 我 来 。', a: '重', vi: 'Cái thùng này nặng quá, một mình em khiêng không nổi. Em để đấy, anh làm cho.' },
            { text: '男： 你 对 这 次 的 考试 成绩 满意 吗 ？/女： 还 行 ， 不过 有 几 道 题 不 应该 错 ， 太 ___ 了 。', a: '可惜', vi: 'Em có hài lòng với điểm thi lần này không? Cũng được, nhưng có mấy câu không đáng sai, tiếc quá.' },
            { text: '女： 你 ___ 去 不 去 旅行 ？ 我 要 买 票 了 。/男： 去 ， 我 刚 跟 经理 请 好 假 。', a: '到底', vi: 'Rốt cuộc anh có đi du lịch không? Em phải mua vé rồi. Đi, anh vừa xin nghỉ với giám đốc xong.' },
            { text: '男： 这里 的 景色 真 美 ， 空气 也 很 ___ 。/女： 是 啊 ， 真 想 在 这儿 多 住 几 天 。', a: '新鲜', vi: 'Cảnh ở đây đẹp thật, không khí cũng rất trong lành. Ừ, thật muốn ở đây thêm mấy ngày.' },
            { text: '女： 小张 怎么 突然 不 高兴 了 ？/男： 可能 是 我 刚才 的 话 让 他 ___ 了 。', a: '误会', vi: 'Sao Tiểu Trương tự nhiên không vui? Có lẽ lời mình vừa nói khiến cậu ấy hiểu lầm.' }
          ]
        },
        {
          type: 'choice', kind: 'text', guide: 'Đọc đoạn văn, trả lời câu hỏi có dấu ★',
          items: [
            { text: '各位 旅客 ， 由于 天气 原因 ， 飞往 广州 的 航班 要 推迟 起飞 。 具体 时间 我们 会 及时 通知 大家 。 在 此 期间 ， 我们 为 您 准备 了 免费 的 午餐 ， 请 到 十二 号 门 领 。', q: '旅客 可以 在 十二 号 门 ：', o: ['领 午餐', '换 机票', '取 行李', '坐 飞机'], vi: 'Quý khách, do thời tiết, chuyến bay đi Quảng Châu sẽ lùi giờ cất cánh. Thời gian cụ thể chúng tôi sẽ thông báo kịp thời. Trong lúc này chúng tôi chuẩn bị bữa trưa miễn phí, mời nhận ở cửa số 12. Hỏi: Ở cửa số 12 hành khách có thể làm gì?' },
            { text: '有 些 父母 怕 孩子 辛苦 ， 什么 事 都 替 他们 做 。 其实 ， 让 孩子 自己 整理 房间 、 洗 衣服 ， 甚至 偶尔 失败 几 次 ， 并 没有 坏处 。 只有 这样 ， 他们 长大 以后 才 能 独立 生活 。', q: '作者 认为 父母 应该 ：', o: ['让 孩子 自己 做事', '多 给 孩子 零钱', '替 孩子 做 决定', '不 让 孩子 失败'], vi: 'Có cha mẹ sợ con khổ, việc gì cũng làm thay. Thật ra để con tự dọn phòng, giặt đồ, thậm chí thỉnh thoảng thất bại vài lần cũng không hại gì. Chỉ có vậy lớn lên chúng mới sống tự lập được. Hỏi: Tác giả cho rằng cha mẹ nên làm gì?' },
            { text: '这 种 茶 要 用 八十 度 左右 的 水 泡 。 水 太 热 ， 茶 会 变 苦 ； 水 太 凉 ， 味道 又 出 不 来 。 很多 人 说 茶 不 好 喝 ， 往往 不 是 茶 的 问题 ， 而是 泡 茶 的 方法 不 对 。', q: '这 种 茶 不 好 喝 ， 可能 是 因为 ：', o: ['方法 不 对', '价格 太 低', '放 得 太 久', '杯子 太 小'], vi: 'Loại trà này phải pha bằng nước khoảng 80 độ. Nước quá nóng trà sẽ đắng; nước quá nguội thì không ra vị. Nhiều người chê trà không ngon, thường không phải do trà mà do cách pha không đúng. Hỏi: Loại trà này không ngon có thể vì sao?' },
            { text: '小林 的 汉语 说 得 很 流利 ， 但 他 从来 不 觉得 自己 聪明 。 他 说 ， 刚 学 的 时候 他 是 班 里 成绩 最 差 的 ， 只好 每天 比 别人 多 花 两 个 小时 练习 。 三 年 下来 ， 他 就 慢慢 赶上 了 大家 。', q: '小林 汉语 好 ， 是 因为 ：', o: ['努力 练习', '非常 聪明', '在 中国 长大', '老师 很 有名'], vi: 'Tiểu Lâm nói tiếng Hán rất lưu loát, nhưng chưa bao giờ thấy mình thông minh. Anh nói lúc mới học điểm kém nhất lớp, đành mỗi ngày bỏ nhiều hơn người khác hai tiếng luyện tập. Ba năm trôi qua, anh dần dần đuổi kịp mọi người. Hỏi: Tiểu Lâm giỏi tiếng Hán là nhờ gì?' },
            { text: '我们 店 正在 举行 活动 ： 购物 满 三百 元 ， 可以 免费 停车 两 小时 ； 满 五百 元 ， 送 一 张 电影票 。 活动 到 本 月底 结束 。 需要 注意 的 是 ， 打折 的 商品 不 参加 这 次 活动 。', q: '想 得到 电影票 ， 至少 要 花 ：', o: ['五百 元', '三百 元', '两百 元', '八百 元'], vi: 'Cửa hàng đang có chương trình: mua đủ 300 tệ được đỗ xe miễn phí hai tiếng; đủ 500 tệ tặng một vé xem phim. Chương trình đến cuối tháng này. Lưu ý hàng giảm giá không áp dụng. Hỏi: Muốn có vé xem phim ít nhất phải tiêu bao nhiêu?' },
            { text: '写 日记 是 一 个 好 习惯 。 它 不仅 能 提高 写作 水平 ， 还 能 帮助 我们 整理 心情 。 高兴 的 事 写 下来 ， 以后 可以 慢慢 回忆 ； 难过 的 事 写 下来 ， 心里 也 会 轻松 很多 。', q: '根据 这 段 话 ， 写 日记 可以 ：', o: ['让 心情 轻松', '认识 新 朋友', '锻炼 身体', '节约 时间'], vi: 'Viết nhật ký là thói quen tốt. Nó không chỉ nâng cao khả năng viết mà còn giúp ta sắp xếp cảm xúc. Viết chuyện vui để sau này từ từ nhớ lại; viết chuyện buồn thì lòng cũng nhẹ đi nhiều. Hỏi: Theo đoạn này, viết nhật ký có thể làm gì?' },
            { text: '人们 常 说 “ 早 起 的 鸟儿 有 虫 吃 ” ， 但 并 不 是 所有 人 都 适合 早起 。 有的 人 上午 头脑 最 清楚 ， 有的 人 却 到 晚上 才 有 精神 。 了解 自己 的 特点 ， 把 最 重要 的 工作 安排 在 效率 最 高 的 时候 ， 才 是 最 聪明 的 做法 。', q: '这 段 话 主要 想 告诉 我们 ：', o: ['要 了解 自己 的 特点', '必须 早起', '晚上 不要 工作', '鸟 很 聪明'], vi: 'Người ta hay nói "chim dậy sớm thì có sâu ăn", nhưng không phải ai cũng hợp dậy sớm. Có người buổi sáng đầu óc minh mẫn nhất, có người đến tối mới có tinh thần. Hiểu đặc điểm của mình, xếp việc quan trọng nhất vào lúc hiệu suất cao nhất mới là cách khôn ngoan. Hỏi: Đoạn này chủ yếu muốn nói gì?' },
            { text: '昨天 我 在 出租车 上 丢 了 一 个 包 ， 里面 有 护照 和 不少 现金 。 我 急 得 差点儿 哭 了 。 没想到 晚上 司机 按照 包 里 名片 上 的 地址 ， 亲自 把 包 送到 了 我 的 酒店 ， 还 不 收 我 的 钱 。', q: '司机 是 怎么 找到 他 的 ？', o: ['看 名片', '打 电话', '问 警察', '看 护照'], vi: 'Hôm qua tôi để quên một cái túi trên taxi, trong có hộ chiếu và khá nhiều tiền mặt. Tôi cuống suýt khóc. Không ngờ buổi tối bác tài theo địa chỉ trên danh thiếp trong túi, đích thân mang túi đến khách sạn cho tôi, còn không chịu nhận tiền. Hỏi: Bác tài tìm được anh ấy bằng cách nào?' },
            { ...SLEEP, q: '周末 睡 到 中午 会 ：', o: ['让 人 更 累', '让 人 变 瘦', '提高 效率', '补 好 睡眠'], vi: `${SLEEP.vi} Hỏi: Cuối tuần ngủ đến trưa sẽ thế nào?` },
            { ...SLEEP, q: '专家 建议 周末 ：', o: ['按时 起床', '多 睡 三 个 小时', '晚上 不 睡觉', '中午 做 运动'], vi: `${SLEEP.vi} Hỏi: Chuyên gia khuyên gì về cuối tuần?` },
            { ...RENT, q: '为什么 最好 拍 下 照片 ？', o: ['避免 误会', '送给 房东', '方便 卖 家具', '自己 看 着 玩儿'], vi: `${RENT.vi} Hỏi: Vì sao nên chụp ảnh lại?` },
            { ...RENT, q: '如果 想 提前 离开 ， 应该 ：', o: ['早 一 个 月 说', '再 付 一 年 房租', '换 新 家具', '找 新 的 房东'], vi: `${RENT.vi} Hỏi: Nếu muốn đi trước hạn thì nên làm gì?` },
            { ...TREE, q: '关于 那 棵 树 ， 可以 知道 ：', o: ['有 八百 多 岁', '长 在 城市 里', '已经 移走 了', '是 村民 买 的'], vi: `${TREE.vi} Hỏi: Có thể biết gì về cái cây?` },
            { ...TREE, q: '工程师 为什么 改变 方案 ？', o: ['为了 留下 大树', '为了 省 钱', '公路 太 长 了', '游客 太 多 了'], vi: `${TREE.vi} Hỏi: Vì sao kỹ sư đổi phương án?` },
            { ...TREE, q: '现在 的 村子 ：', o: ['吸引 了 游客', '没有 公路', '越来越 安静', '搬到 了 别处'], vi: `${TREE.vi} Hỏi: Ngôi làng bây giờ thế nào?` }
          ]
        },
        {
          type: 'pool', kind: 'text', guide: 'Chọn câu điền vào chỗ trống trong đoạn văn. Mỗi câu dùng một lần', extra: null,
          items: [
            { text: fill(DOG.text, '①'), a: '自己 站 在 冷 风 里', vi: DOG.vi },
            { text: fill(DOG.text, '②'), a: '没想到 它 吃 完 也 不 离开', vi: DOG.vi },
            { text: fill(DOG.text, '③'), a: '让 我 忘记 一 天 的 辛苦', vi: DOG.vi }
          ]
        },
        {
          type: 'pool', kind: 'text', guide: 'Chọn câu điền vào chỗ trống trong đoạn văn. Mỗi câu dùng một lần', extra: null, same: true,
          items: [
            { text: fill(SHOP.text, '①'), a: '先 选 好 自己 需要 的 东西', vi: SHOP.vi },
            { text: fill(SHOP.text, '②'), a: '很多 人 不 相信 这种 方式', vi: SHOP.vi },
            { text: fill(SHOP.text, '③'), a: '因为 省 下 了 员工 的 工资', vi: SHOP.vi },
            { text: fill(SHOP.text, '④'), a: '让 更 多 人 可以 方便 地 购物', vi: SHOP.vi }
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
            { pic: '🔑', word: '钥匙', a: ['我 把 钥匙 忘 在 办公室 里 了 。', '这 是 新 房子 的 钥匙 ， 请 您 拿 好 。'], vi: 'Tôi để quên chìa khóa ở văn phòng. / Đây là chìa khóa nhà mới, mời anh chị cầm.' },
            { pic: '🧹', word: '打扫', a: ['周末 我 常常 在 家 打扫 房间 。', '房间 打扫 得 很 干净 。'], vi: 'Cuối tuần tôi hay ở nhà dọn phòng. / Phòng được dọn rất sạch.' },
            { pic: '🤧', word: '咳嗽', a: ['他 咳嗽 得 很 厉害 ， 应该 去 医院 。', '我 感冒 了 ， 一直 咳嗽 。'], vi: 'Anh ấy ho dữ quá, nên đi bệnh viện. / Tôi bị cảm, cứ ho suốt.' },
            { pic: '📄✍️', word: '合同', a: ['签 合同 以前 要 看 仔细 。', '我们 今天 下午 签 合同 。'], vi: 'Trước khi ký hợp đồng phải đọc kỹ. / Chiều nay chúng tôi ký hợp đồng.' },
            { pic: '🏆', word: '激动', a: ['得到 第一 名 以后 ， 他 激动 得 哭 了 。', '听到 这个 好 消息 ， 大家 都 很 激动 。'], vi: 'Được hạng nhất, anh ấy xúc động đến phát khóc. / Nghe tin vui này ai cũng xúc động.' }
          ]
        },
        {
          type: 'essay', guide: 'Viết đoạn văn ngắn, ít nhất 80 chữ', min: 80,
          items: [
            {
              text: '请 写 一 篇 不 少于 八十 字 的 短文 ， 介绍 一下 你 的 工作 或者 你 理想 的 工作 。',
              a: ['我 是 一 名 房屋 中介 ， 已经 工作 三 年 了 。 我 的 工作 是 帮助 客人 找到 适合 他们 的 房子 。 每天 我 都 要 打 很多 电话 ， 还 要 带 客人 去 看 房子 ， 有时候 周末 也 不 能 休息 。', '虽然 很 辛苦 ， 但是 每 次 看到 客人 拿到 新 家 的 钥匙 ， 高兴 地 笑 起来 ， 我 就 觉得 一切 都 很 值得 。 以后 我 想 学 好 中文 ， 帮助 更 多 的 中国 客人 。'],
              vi: 'Đề: Viết đoạn văn không dưới 80 chữ, giới thiệu công việc của bạn hoặc công việc bạn mơ ước. Bài mẫu: Tôi là môi giới nhà đất, đã làm ba năm. Việc của tôi là giúp khách tìm được căn nhà phù hợp. Ngày nào tôi cũng gọi rất nhiều điện thoại, còn đưa khách đi xem nhà, có khi cuối tuần cũng không được nghỉ. Tuy vất vả, nhưng mỗi lần thấy khách cầm chìa khóa nhà mới, vui vẻ cười, tôi lại thấy mọi thứ đều đáng. Sau này tôi muốn học giỏi tiếng Trung để giúp nhiều khách Trung Quốc hơn.'
            }
          ]
        }
      ]
    }
  ]
}

// De thi thu HSK5 so 1. Quy uoc soan de nam o dau src/data/exams.js.
import { cloze, group } from './kit'

export const HSK5_A = {
  key: 'hsk5-1', hsk: 5, title: 'Đề số 1', pinyin: false,
  sections: [
    {
      key: 'listen', name: 'Nghe', hanzi: '听力', minutes: 25,
      parts: [
        {
          type: 'choice', kind: 'text', guide: 'Nghe hội thoại, chọn đáp án đúng',
          items: [
            { say: '男： 你 怎么 把 闹钟 放 在 厨房 里 ？/女： 放 在 床 边 ， 我 闭 着 眼睛 就 把 它 关 了 。/男： 那 放 在 厨房 就 有用 吗 ？/女： 当然 ， 等 我 走到 厨房 ， 人 已经 清醒 了 。', q: '女 的 为什么 把 闹钟 放 在 厨房 ？', o: ['让 自己 起床', '厨房 里 没有 钟', '怕 吵 到 家人', '方便 计算 时间'], vi: 'Sao em để đồng hồ báo thức trong bếp? Để cạnh giường thì em nhắm mắt cũng tắt được. Thế để trong bếp thì có tác dụng à? Tất nhiên, đi được tới bếp là em tỉnh hẳn rồi. Hỏi: Vì sao cô ấy để đồng hồ trong bếp?' },
            { say: '女： 你 的 行李 怎么 比 走 的 时候 重 这么 多 ？/男： 全 是 我 妈 给 我 装 的 ， 鸡蛋 、 香肠 ， 还有 两 大 瓶 果汁 。/女： 这些 超市 里 都 有 啊 。/男： 我 也 这么 说 ， 可是 她 说 外面 买 的 没有 家 里 的 味道 。', q: '男 的 的 行李 为什么 变 重 了 ？', o: ['妈妈 让 他 带 吃 的', '他 买 了 很多 礼物', '他 去 超市 买 了 菜', '他 帮 朋友 带 东西'], vi: 'Sao hành lý của anh nặng hơn lúc đi nhiều thế? Toàn là mẹ anh nhét vào đấy, trứng, lạp xưởng, còn cả hai chai nước quả to. Mấy thứ này siêu thị có hết mà. Anh cũng nói vậy, nhưng mẹ bảo đồ mua ngoài không có mùi vị của nhà. Hỏi: Vì sao hành lý nặng thêm?' },
            { say: '男： 这 双 鞋 我 只 穿 了 一 次 ， 鞋 底 就 开 了 。/女： 真 对不起 ， 您 带 发票 了 吗 ？/男： 发票 扔 了 ， 不过 手机 里 有 支付 记录 。/女： 那 也 可以 。 您 是 想 换 一 双 ， 还是 退 钱 ？', q: '男 的 用 什么 代替 了 发票 ？', o: ['支付 记录', '身份证', '银行卡', '鞋 的 照片'], vi: 'Đôi giày này tôi mới đi có một lần mà đế đã bung rồi. Thật xin lỗi, anh có mang hóa đơn không? Hóa đơn vứt mất rồi, nhưng trong điện thoại có lịch sử thanh toán. Vậy cũng được. Anh muốn đổi đôi khác hay trả lại tiền? Hỏi: Anh ấy dùng gì thay hóa đơn?' },
            { say: '女： 今天 的 面试 怎么样 ？/男： 经理 问 我 最 大 的 缺点 是 什么 ， 我 说 我 太 诚实 。/女： 这 怎么 能 算 缺点 呢 ？/男： 经理 也 是 这么 说 的 ， 我 就 回答 他 ： “ 我 不 在乎 您 怎么 想 。 ”', q: '关于 男 的 ， 可以 知道 什么 ？', o: ['说话 太 直接', '已经 被 录取 了', '跟 经理 很 熟', '放弃 了 面试'], vi: 'Buổi phỏng vấn hôm nay thế nào? Giám đốc hỏi khuyết điểm lớn nhất của anh là gì, anh bảo anh quá thật thà. Thế sao gọi là khuyết điểm được? Giám đốc cũng nói y như vậy, nên anh đáp: "Tôi không quan tâm ông nghĩ gì." Hỏi: Có thể biết gì về anh ấy? Anh ấy nói quá thẳng.' },
            { say: '男： 你 不是 说 要 减肥 吗 ？ 怎么 又 点 了 一 块 蛋糕 ？/女： 教练 说 ， 不 能 饿 着 肚子 运动 。/男： 那 你 今天 运动 了 吗 ？/女： 今天 先 把 肚子 吃 饱 ， 明天 一定 去 。', q: '女 的 在 做 什么 ？', o: ['给 自己 找 理由', '劝 男 的 减肥', '向 教练 请假', '等 朋友 来 吃饭'], vi: 'Không phải em nói muốn giảm cân sao? Sao lại gọi thêm miếng bánh ngọt nữa? Huấn luyện viên bảo không được tập lúc bụng đói. Thế hôm nay em tập chưa? Hôm nay cứ ăn no cái đã, mai nhất định đi. Hỏi: Cô ấy đang làm gì? Đang tìm lý do để được ăn bánh.' },
            { say: '女： 师傅 ， 这 台 相机 还 能 修 吗 ？ 是 我 爷爷 留 给 我 的 。/男： 难 啊 ， 这 种 零件 二十 年 前 就 不 生产 了 。/女： 多 花 点儿 钱 也 没 关系 。/男： 不 是 钱 的 事 ， 我 得|děi 先 找到 一 台 一样 的 旧 相机 ， 才 有 零件 可以 换 。', q: '修 这 台 相机 难 在 哪儿 ？', o: ['找 不 到 零件', '费用 太 高', '师傅 没有 时间', '坏 的 地方 太 多'], vi: 'Bác ơi, cái máy ảnh này còn sửa được không? Ông cháu để lại cho cháu đấy. Khó đấy, linh kiện loại này hai mươi năm trước đã ngừng sản xuất rồi. Tốn thêm tiền cũng không sao ạ. Không phải chuyện tiền, bác phải tìm được một chiếc máy cũ giống vậy thì mới có linh kiện mà thay. Hỏi: Khó ở chỗ nào?' },
            { say: '男： 楼下 那 几 只|zhī 小 猫 最近 怎么 不 见 了 ？/女： 志愿者 带 它们 去 打针 了 ， 过 几 天 就 送 回来 。/男： 我 还 以为 被 人 赶走 了 呢 。/女： 怎么 会 呢 ？ 王 大爷 天天 问 它们 什么 时候 回来 。', q: '那些 小 猫 去 哪儿 了 ？', o: ['被 带 去 打针', '被 人 赶走 了', '去 了 王 大爷 家', '搬到 了 别的 小区'], vi: 'Mấy con mèo con dưới lầu dạo này sao không thấy đâu? Tình nguyện viên đưa chúng đi tiêm rồi, mấy hôm nữa đưa về. Tôi còn tưởng bị người ta đuổi đi rồi chứ. Làm gì có chuyện đó? Ông Vương ngày nào cũng hỏi bao giờ chúng về. Hỏi: Mấy con mèo đi đâu?' },
            { say: '女： 你好 ， 我 订 的 蛋糕 上面 写 错 字 了 。/男： 实在 对不起 ， 应该 写 什么 ？/女： 应该 是 “ 爸爸 辛苦 了 ” ， 你们 写 的 是 “ 爸爸 心 苦 了 ” 。/男： 我 马上 给 您 重新 做 一 个 ， 半 个 小时 就 好 。', q: '男 的 打算 怎么 解决 ？', o: ['再 做 一 个', '把 钱 退 给 她', '请 她 自己 改', '送 她 一 份 礼物'], vi: 'Xin chào, cái bánh tôi đặt bị viết sai chữ. Thật xin lỗi, đáng lẽ phải viết gì ạ? Phải là "Bố vất vả rồi" (辛苦), các anh lại viết thành "Bố đắng lòng rồi" (心苦). Tôi làm lại cho chị cái khác ngay, nửa tiếng là xong. Hỏi: Anh ấy định giải quyết thế nào?' },
            { say: '男： 这 次 摄影 比赛 ， 你 拍 的 是 什么 ？/女： 我 拍 了 我们 小区 门口 修 自行车 的 李 师傅 。/男： 大家 都 拍 风景 ， 你 倒是 挺 特别 的 。/女： 我 觉得 他 那 双 手 比 什么 风景 都 动人 。', q: '女 的 拍 的 是 什么 ？', o: ['一 位 修车 师傅', '城市 的 风景', '小区 的 花园', '自行车 比赛'], vi: 'Cuộc thi ảnh lần này em chụp gì? Em chụp chú Lý sửa xe đạp ở cổng khu nhà mình. Ai cũng chụp phong cảnh, em thì đặc biệt thật. Em thấy đôi tay chú ấy còn xúc động hơn mọi phong cảnh. Hỏi: Cô ấy chụp gì?' },
            { say: '女： 你 家 阳台 上 的 花 怎么 开 得 这么 好 ？/男： 我 每天 早上 都 陪 它们 说话 。/女： 真的 假 的 ？ 花 还 能 听懂 你 说话 ？/男： 听 不 懂 。 其实 是 我 一边 照顾 花 ， 一边 背|bèi 课文 。', q: '男 的 每天 早上 在 阳台 上 做 什么 ？', o: ['照顾 花 和 背|bèi 课文', '给 朋友 打 电话', '一边 唱歌 一边 画 花', '看书 和 喝 茶'], vi: 'Hoa ngoài ban công nhà anh sao nở đẹp thế? Sáng nào anh cũng trò chuyện với chúng. Thật hay đùa vậy? Hoa mà hiểu anh nói à? Không hiểu đâu. Thật ra là anh vừa chăm hoa vừa học thuộc bài khóa. Hỏi: Mỗi sáng anh ấy làm gì ngoài ban công?' }
          ]
        },
        {
          type: 'choice', kind: 'text', same: true, guide: 'Nghe hội thoại dài, mỗi bài trả lời hai đến ba câu',
          items: [
            ...group({
              say: '女： 听说 你 把 车 卖 了 ， 开始 骑 自行车 上班 了 ？/男： 对 ， 本来 只是 想 省 点儿 油钱 ， 后来 发现 好处 比 想象 的 多 。/女： 比如 呢 ？/男： 以前 天天 堵 在 路上 ， 一 到 公司 就 想 发 脾气 。 现在 二十 分钟 准时 到 ， 路上 还 能 听听 鸟叫 。/女： 那 下雨 天 怎么 办 ？/男： 坐 地铁 啊 ， 上 个 月 也 就 坐 了 三 次 。',
              textVi: 'Nghe nói anh bán xe rồi, chuyển sang đạp xe đi làm à? Đúng, vốn chỉ muốn tiết kiệm chút tiền xăng, sau mới thấy lợi hơn mình tưởng nhiều. Ví dụ như? Trước đây ngày nào cũng kẹt trên đường, vừa tới công ty đã muốn nổi cáu. Giờ hai mươi phút là đến đúng giờ, dọc đường còn được nghe chim hót. Thế hôm mưa thì sao? Đi tàu điện ngầm thôi, tháng trước cũng chỉ đi có ba lần.'
            }, [
              { q: '男 的 开始 为什么 骑 自行车 上班 ？', o: ['为了 省 钱', '为了 锻炼 身体', '车 坏 了', '公司 离 家 很 近'], vi: 'Hỏi: Ban đầu vì sao anh ấy đạp xe đi làm? Vốn chỉ muốn tiết kiệm tiền xăng.' },
              { q: '下雨 天 男 的 怎么 上班 ？', o: ['坐 地铁', '坐 出租车', '请 同事 接 他', '穿 雨衣 骑车'], vi: 'Hỏi: Hôm mưa anh ấy đi làm thế nào? Đi tàu điện ngầm.' }
            ]),
            ...group({
              say: '男： 王 老师 ， 您 退休 以后 怎么 想 起来 学 游泳 了 ？/女： 我 小时候 掉 进 过|guo 河 里 ， 怕 了 六十 年 的 水 ， 不 想 再 怕 下去 了 。/男： 第一 次 下 水 紧张 吗 ？/女： 紧张 极了 ， 我 抓 着 教练 的 胳膊 不 放 ， 第二 天 他 的 胳膊 都 青 了 。/男： 那 现在 呢 ？/女： 现在 我 一 口 气 能 游 一千 米 ， 教练 还 请 我 帮 他 教|jiāo 新 来 的 老人 呢 。',
              textVi: 'Cô Vương ơi, sao về hưu rồi cô lại nghĩ tới chuyện học bơi? Hồi nhỏ cô từng rơi xuống sông, sợ nước suốt sáu mươi năm, cô không muốn sợ tiếp nữa. Lần đầu xuống nước cô có căng thẳng không? Căng thẳng lắm, cô bám chặt tay huấn luyện viên không buông, hôm sau tay cậu ấy tím bầm luôn. Thế bây giờ thì sao ạ? Giờ cô bơi một hơi được một nghìn mét, huấn luyện viên còn nhờ cô giúp dạy các cụ mới đến nữa.'
            }, [
              { q: '女 的 以前 为什么 怕 水 ？', o: ['小时候 掉 进 过|guo 河 里', '身体 一直 不 好', '教练 太 严格', '看见 过|guo 别人 遇到 危险'], vi: 'Hỏi: Trước đây vì sao cô ấy sợ nước? Hồi nhỏ từng rơi xuống sông.' },
              { q: '关于 女 的 ， 可以 知道 什么 ？', o: ['在 帮 教练 教|jiāo 人', '还 不 敢 下 水', '快要 退休 了', '胳膊 受 了 伤'], vi: 'Hỏi: Có thể biết gì về cô ấy? Cô đang giúp huấn luyện viên dạy người mới; người bị tím tay là huấn luyện viên.' }
            ]),
            ...group({
              say: '女： 我 给 爸妈 买 了 一 个 扫地 机器人 ， 可 我 妈 不 喜欢 用 。/男： 是 不 会 操作 吧 ？/女： 不 是 。 她 说 机器人 干活儿 的 时候 ， 她 得|děi 跟 在 后面 搬 椅子 、 收 袜子 ， 比 自己 扫 还 累 。/男： 那 就 退 了 吧 。/女： 我 爸 不 让 退 。 他 说 我 妈 现在 每天 多 走 五千 步 ， 晚上 睡 得 比 谁 都 香 。',
              textVi: 'Tớ mua cho bố mẹ một con robot quét nhà, mà mẹ tớ không thích dùng. Chắc là không biết điều khiển nhỉ? Không phải. Mẹ bảo lúc robot làm việc thì mẹ phải chạy theo sau dời ghế, nhặt tất, còn mệt hơn tự quét. Vậy thì trả lại đi. Bố tớ không cho trả. Bố bảo giờ mỗi ngày mẹ đi thêm năm nghìn bước, tối ngủ ngon hơn ai hết.'
            }, [
              { q: '妈妈 觉得 那个 机器人 怎么样 ？', o: ['让 她 更 累', '操作 太 复杂', '声音 太 大', '价格 太 高'], vi: 'Hỏi: Mẹ thấy con robot thế nào? Còn mệt hơn tự quét.' },
              { q: '爸爸 为什么 不 让 退 ？', o: ['妈妈 的 运动 多 了', '他 自己 喜欢 用', '商店 不 同意', '家里 变 干净 了'], vi: 'Hỏi: Vì sao bố không cho trả? Mẹ đi lại nhiều hơn nên ngủ ngon.' }
            ]),
            ...group({
              say: '女： 上 个 周末 去 爬山 ， 玩儿 得 怎么样 ？/男： 别 提 了 ， 出发 前 忘 了 看 天气预报 ， 刚 爬 到 山 上 就 下 起 了 大雨 。/女： 那 你们 怎么 办 ？/男： 我们 躲 进 了 一 家 小 面馆 。 老板 看 我们 衣服 都 湿 了 ， 马上 给 我们 做 面 ， 还 不 收 我们 的 钱 。/女： 真 是 遇到 好人 了 。/男： 是 啊 ， 雨 停 了 以后 ， 我们 帮 她 把 山 下 的 菜 搬 了 上来 。 她 一 高兴 ， 非 要 我们 秋天 再 来 ， 尝尝 她 种|zhòng 的 苹果 。',
              textVi: 'Cuối tuần trước đi leo núi, chơi vui không? Đừng nhắc nữa, trước khi đi quên xem dự báo thời tiết, vừa leo lên núi thì mưa to. Thế các cậu làm sao? Bọn tớ trú vào một quán mì nhỏ. Bà chủ thấy quần áo bọn tớ ướt hết thì nấu mì cho ngay, còn không lấy tiền. Đúng là gặp được người tốt. Ừ, mưa tạnh bọn tớ giúp cô ấy khiêng rau dưới chân núi lên. Cô ấy vui quá, nhất định bắt bọn tớ mùa thu quay lại nếm táo cô ấy trồng.'
            }, [
              { q: '他们 为什么 去 了 小 面馆 ？', o: ['外面 下 大雨', '肚子 很 饿', '朋友 介绍 的', '找 不 到 路'], vi: 'Hỏi: Vì sao họ vào quán mì? Vì ngoài trời mưa to.' },
              { q: '他们 是 怎么 感谢 老板 的 ？', o: ['帮 她 搬 菜', '多 给 了 钱', '帮 她 做 面', '买 了 她 的 苹果'], vi: 'Hỏi: Họ cảm ơn bà chủ thế nào? Giúp khiêng rau lên núi.' },
              { q: '老板 希望 他们 秋天 来 做 什么 ？', o: ['吃 苹果', '种|zhòng 菜', '看 风景', '学 做 面条'], vi: 'Hỏi: Bà chủ mong mùa thu họ đến làm gì? Nếm táo cô ấy trồng.' }
            ])
          ]
        },
        {
          type: 'choice', kind: 'text', guide: 'Nghe đoạn văn, mỗi bài trả lời hai đến ba câu',
          items: [
            ...group({
              say: '各位 读者 请 注意 ， 图书馆 三 楼 的 空调 出现 了 问题 ， 工人 正在 维修 ， 预计 下午 三 点 恢复 正常 。 在 此 期间 ， 三 楼 的 读者 可以 到 二 楼 的 会议室 继续 学习 ， 我们 为 大家 准备 了 免费 的 凉茶 。 另外 ， 今晚 七 点 的 讲座 按时 举行 。 没有 领 到 票 的 读者 ， 可以 在 图书馆 的 网站 上 观看 直播 。 谢谢 您 的 理解 。',
              textVi: 'Mời quý bạn đọc chú ý, điều hòa tầng ba của thư viện bị hỏng, thợ đang sửa, dự kiến ba giờ chiều hoạt động lại bình thường. Trong thời gian này, bạn đọc ở tầng ba có thể xuống phòng họp tầng hai học tiếp, chúng tôi đã chuẩn bị trà mát miễn phí. Ngoài ra, buổi nói chuyện bảy giờ tối nay vẫn diễn ra đúng giờ. Bạn đọc nào chưa nhận được vé có thể xem trực tiếp trên trang web thư viện. Cảm ơn sự thông cảm của quý vị.'
            }, [
              { q: '图书馆 三 楼 怎么 了 ？', o: ['空调 坏 了', '正在 举行 讲座', '座位 坐 满 了', '灯 不 亮 了'], vi: 'Hỏi: Tầng ba thư viện làm sao? Điều hòa bị hỏng.' },
              { q: '没有 票 的 人 可以 怎么 听 讲座 ？', o: ['在 网上 看 直播', '去 二 楼 会议室', '下午 三 点 再 来', '打 电话 报名'], vi: 'Hỏi: Người không có vé nghe nói chuyện bằng cách nào? Xem trực tiếp trên mạng.' }
            ]),
            ...group({
              say: '女儿 第一 次 自己 坐 公交车 上学 ， 爸爸 不 放心 ， 戴 上 帽子 和 眼镜 ， 悄悄 地 跟 在 后面 。 一 路上 女儿 都 没有 回头 ， 爸爸 心里 很 得意 。 没想到 到了 学校 门口 ， 女儿 忽然 回头 说 ： “ 爸 ， 送 到 这儿 就 行 了 ， 你 快 去 上班 吧 。 ” 爸爸 吃惊 地 问 她 是 怎么 发现 的 。 女儿 笑 着 说 ： “ 上 车 的 时候 ， 你 替 我 刷 了 卡 。 ”',
              textVi: 'Lần đầu con gái tự đi xe buýt đến trường, bố không yên tâm, đội mũ đeo kính, lặng lẽ bám theo sau. Suốt đường con gái không hề ngoái lại, bố thầm đắc ý. Không ngờ tới cổng trường, con gái bỗng quay người lại nói: "Bố ơi, tiễn đến đây là được rồi, bố mau đi làm đi." Bố ngạc nhiên hỏi sao con phát hiện ra. Con gái cười: "Lúc lên xe, bố quẹt thẻ thay con mà."'
            }, [
              { q: '爸爸 为什么 跟着 女儿 ？', o: ['担心 她 的 安全', '忘 了 带 公交卡', '想 跟 她 开玩笑', '正好 去 上班'], vi: 'Hỏi: Vì sao bố đi theo con gái? Vì không yên tâm.' },
              { q: '女儿 是 怎么 发现 爸爸 的 ？', o: ['爸爸 帮 她 刷 了 卡', '爸爸 叫 了 她 的 名字', '她 回头 看见 了', '司机 告诉 她 的'], vi: 'Hỏi: Con gái phát hiện ra bố thế nào? Bố quẹt thẻ thay con lúc lên xe.' }
            ]),
            ...group({
              say: '古时候 有 一 个 人 ， 射箭 的 技术 非常 高 。 一天 ， 他 正在 院子 里 练习 ， 一 个 卖 油 的 老人 从 门口 经过 ， 停 下来 看 了 很 久 ， 只是 轻轻 地 点 了 点头 。 射箭 的 人 不 高兴 了 ， 问 他 ： “ 难道 我 射 得 不 好 吗 ？ ” 老人 说 ： “ 挺 好 的 ， 只 不过 是 练 得 多 。 ” 说 完 ， 他 拿出 一 个 瓶子 ， 在 瓶口 放 了 一 个 中间 有 小 洞 的 钱 ， 慢慢 地 把 油 倒|dào 进 瓶子 里 。 瓶子 装 满 了 ， 那 个 钱 上 却 一点儿 油 都 没有 。 老人 笑 着 说 ： “ 我 这 也 没什么 ， 只 不过 是 倒|dào 得 多 。 ”',
              textVi: 'Ngày xưa có một người bắn cung rất giỏi. Một hôm, anh ta đang tập trong sân, một ông lão bán dầu đi ngang qua cổng, dừng lại xem rất lâu, chỉ khẽ gật đầu. Người bắn cung không vui, hỏi: "Chẳng lẽ tôi bắn không giỏi à?" Ông lão nói: "Giỏi lắm, chẳng qua là tập nhiều thôi." Nói xong, ông lấy ra một cái chai, đặt lên miệng chai một đồng tiền có lỗ nhỏ ở giữa, rồi từ từ rót dầu vào chai. Chai đầy rồi mà trên đồng tiền không dính một giọt dầu. Ông lão cười: "Tôi cũng có gì đâu, chẳng qua là rót nhiều thôi."'
            }, [
              { q: '老人 觉得 射箭 的 人 怎么样 ？', o: ['只是 练 得 多', '非常 了不起', '技术 太 差', '对 人 很 热情'], vi: 'Hỏi: Ông lão thấy người bắn cung thế nào? Giỏi, nhưng chẳng qua là tập nhiều.' },
              { q: '老人 倒|dào 完 油 以后 ， 那 个 钱 怎么样 了 ？', o: ['没有 碰到 油', '掉 进 了 瓶子', '变 得 很 亮', '送给 了 别人'], vi: 'Hỏi: Rót xong thì đồng tiền ra sao? Không dính giọt dầu nào.' },
              { q: '这 个 故事 想 告诉 我们 什么 ？', o: ['多 练习 才 能 做 得 好', '要 尊重 老人', '不要 看不起 别人', '做 生意 要 诚实'], vi: 'Hỏi: Câu chuyện muốn nói gì? Có luyện nhiều mới làm giỏi. Đây là tích cổ "Ông lão bán dầu".' }
            ]),
            ...group({
              say: '最近 ， 不少 面包店 在 晚上 卖 起 了 “ 惊喜 袋 ” 。 店员 把 当天 没 卖 完 的 面包 装 进 袋子 ， 用 三分之一 的 价格 卖 出去 。 打开 袋子 以前 ， 顾客 并 不 知道 里面 是 什么 。 对 商店 来说 ， 这样 可以 减少 浪费 ； 对 顾客 来说 ， 既 省 了 钱 ， 又 有 拆 礼物 的 乐趣 。 不过 专家 提醒 大家 ， 购买 的 时候 要 看 清楚 日期 ， 也 不要 因为 便宜 就 买 太 多 。 如果 吃 不 完 ， 就 只是 把 浪费 从 商店 搬到 了 自己 家 里 。',
              textVi: 'Gần đây nhiều tiệm bánh mì tung ra "túi bất ngờ" vào buổi tối. Nhân viên cho bánh chưa bán hết trong ngày vào túi, bán với giá bằng một phần ba. Trước khi mở túi, khách không hề biết bên trong là gì. Với cửa hàng thì cách này giảm lãng phí; với khách thì vừa tiết kiệm tiền vừa có cái vui của việc bóc quà. Nhưng chuyên gia nhắc mọi người khi mua phải xem kỹ ngày tháng, cũng đừng vì rẻ mà mua quá nhiều. Nếu ăn không hết thì chỉ là chuyển sự lãng phí từ cửa hàng về nhà mình.'
            }, [
              { q: '“ 惊喜 袋 ” 里 装 的 是 什么 ？', o: ['当天 剩 下 的 面包', '第二 天 的 早饭', '给 孩子 的 玩具', '新 出 的 蛋糕'], vi: 'Hỏi: Trong "túi bất ngờ" là gì? Bánh còn thừa trong ngày.' },
              { q: '顾客 为什么 喜欢 “ 惊喜 袋 ” ？', o: ['便宜 又 有意思', '可以 自己 选', '味道 更 新鲜', '能 送 到 家 里'], vi: 'Hỏi: Vì sao khách thích? Vừa rẻ vừa vui như bóc quà.' },
              { q: '专家 有 什么 建议 ？', o: ['不要 买 太 多', '早上 去 买', '少 吃 面包', '买 有名 的 牌子'], vi: 'Hỏi: Chuyên gia khuyên gì? Đừng thấy rẻ mà mua quá nhiều.' }
            ]),
            ...group({
              say: '明明 有 很 重要 的 事 要 做 ， 却 总是 先 看看 手机 、 收拾 收拾 桌子 ， 等 到 最后 才 着急 。 你 也 有 这样 的 毛病 吗 ？ 你 可以 试试 “ 五 分钟 方法 ” ： 告诉 自己 ， 只 做 五 分钟 ， 时间 到了 想 停 就 停 。 这 个 方法 听 起来 简单 ， 却 很 有效 ， 因为 对 大多数 人 来说 ， 最 难 的 不 是 坚持 ， 而是 开始 。 一旦 动 起 手 来 ， 你 往往 会 发现 ， 事情 没有 想象 中 那么 可怕 。 当然 ， 如果 五 分钟 以后 你 真的 做 不 下去 ， 也 不用 怪 自己 ， 休息 一会儿 ， 再 来 一 个 五 分钟 就 好 。',
              textVi: 'Rõ ràng có việc rất quan trọng phải làm mà cứ xem điện thoại trước, dọn cái bàn trước, đợi tới phút cuối mới cuống lên. Bạn cũng có tật này không? Bạn có thể thử "phương pháp năm phút": bảo mình chỉ làm năm phút thôi, hết giờ muốn dừng thì dừng. Cách này nghe đơn giản mà rất hiệu quả, vì với đa số người, khó nhất không phải là kiên trì mà là bắt đầu. Một khi đã bắt tay vào, bạn thường sẽ thấy việc không đáng sợ như tưởng tượng. Tất nhiên, nếu sau năm phút thật sự không làm tiếp được thì cũng đừng trách mình, nghỉ một lát rồi làm thêm một lần năm phút nữa là được.'
            }, [
              { q: '“ 五 分钟 方法 ” 是 什么 意思 ？', o: ['先 做 五 分钟 试试', '每 五 分钟 休息 一 次', '五 分钟 内 做 完', '提前 五 分钟 开始'], vi: 'Hỏi: "Phương pháp năm phút" nghĩa là gì? Cứ làm năm phút trước đã.' },
              { q: '这 种 方法 为什么 有效 ？', o: ['开始 是 最 难 的', '时间 越 短 越 好', '可以 少 做 一点儿', '有 人 在 旁边 提醒'], vi: 'Hỏi: Vì sao cách này hiệu quả? Vì khó nhất là bắt đầu.' },
              { q: '五 分钟 以后 做 不 下去 ， 应该 怎么 办 ？', o: ['休息 以后 再 试', '请 别人 帮忙', '换 一 件 事 做', '批评 自己 几 句'], vi: 'Hỏi: Sau năm phút không làm tiếp được thì sao? Nghỉ một lát rồi thử lại.' }
            ]),
            ...group({
              say: '海边 有 一 家 “ 慢 邮局 ” 。 在 别的 地方 寄 信 ， 大家 都 希望 越 快 越 好 ， 可是 在 这里 ， 信 什么 时候 送到 ， 由 你 自己 决定 ： 可以 是 一 年 以后 ， 也 可以 是 十 年 以后 。 来 这儿 的 人 ， 大多 是 写 给 未来 的 自己 的 。 老板 记得 ， 有 个 小伙子 在 信 里 只 写 了 一 句 话 ： “ 你 敢 跟 她 说 了 吗 ？ ” 一 年 后 ， 老板 接到 了 他 的 电话 。 他 说 ， 信 收到 了 ， 是 他 和 那 个 姑娘 一起 打开 的 。',
              textVi: 'Bên bờ biển có một "bưu điện chậm". Gửi thư ở nơi khác ai cũng mong càng nhanh càng tốt, nhưng ở đây, thư đến lúc nào là do bạn tự quyết: có thể một năm sau, cũng có thể mười năm sau. Người đến đây phần lớn viết cho chính mình của tương lai. Chủ tiệm nhớ có một chàng trai chỉ viết đúng một câu trong thư: "Cậu đã dám nói với cô ấy chưa?" Một năm sau, chủ tiệm nhận được điện thoại của anh. Anh nói thư đã nhận được, là anh cùng cô gái ấy mở ra.'
            }, [
              { q: '“ 慢 邮局 ” 特别 在 哪儿 ？', o: ['送 信 时间 自己 定', '信 要 自己 去 取', '只 能 写 一 句 话', '寄 信 不用 花 钱'], vi: 'Hỏi: "Bưu điện chậm" đặc biệt ở chỗ nào? Tự quyết định thời điểm thư đến.' },
              { q: '去 那儿 的 人 大多 写 给 谁 ？', o: ['将来 的 自己', '很 久 不 见 的 朋友', '邮局 的 老板', '在 老家 的 父母'], vi: 'Hỏi: Người đến đó phần lớn viết cho ai? Cho chính mình của tương lai.' },
              { q: '关于 那 个 小伙子 ， 可以 知道 什么 ？', o: ['他 和 姑娘 在 一起 了', '他 没有 收到 信', '他 写 了 很 长 的 信', '他 在 邮局 工作'], vi: 'Hỏi: Có thể biết gì về chàng trai? Anh cùng cô gái mở thư, tức là hai người đã thành đôi.' }
            ])
          ]
        }
      ]
    },
    {
      key: 'read', name: 'Đọc', hanzi: '阅读', minutes: 35,
      parts: [
        {
          type: 'choice', kind: 'text', guide: 'Đọc đoạn văn, chọn đáp án điền vào chỗ trống',
          items: [
            ...cloze(
              '奶奶 七十 岁 生日 那天 ， 孙子 送给 她 一 部 手机 ， 还 {耐心} 地 教|jiāo 她 发 消息 。 第二 天 ， 孙子 收到 了 奶奶 的 第一 条 消息 ， 上面 只有 一 个 字 ： “ 饿 。 ” 他 吓 了 一 跳 ， {放下 工作 就 往 奶奶 家 跑} 。 到了 那儿 一 看 ， 奶奶 正 坐 在 桌子 旁边 ， 面前 摆 着 一 大 碗 饺子 。 奶奶 不好意思 地 说 ： “ 我 本来 想 问 你 饿 不 饿 ， 可是 后面 两 个 字 ， 我 找 了 一 个 小时 也 没 找到 。 ” 孙子 听 了 ， 又 想 笑 又 {感动} ， 坐 下来 把 饺子 全 吃 光 了 。',
              'Sinh nhật bảy mươi tuổi, bà được cháu trai tặng một chiếc điện thoại, cháu còn kiên nhẫn dạy bà nhắn tin. Hôm sau, cháu nhận được tin nhắn đầu tiên của bà, trên đó chỉ có một chữ: "Đói." Cháu giật mình, bỏ việc đấy chạy ngay sang nhà bà. Đến nơi nhìn xem, bà đang ngồi cạnh bàn, trước mặt bày một bát sủi cảo to. Bà ngượng nghịu nói: "Bà định hỏi cháu có đói không, mà hai chữ phía sau bà tìm cả tiếng cũng không ra." Cháu nghe xong vừa buồn cười vừa cảm động, ngồi xuống ăn sạch bát sủi cảo.',
              [
                { wrong: ['危险', '偶然', '悲伤'], vi: '耐心地教: kiên nhẫn dạy. 危险 là nguy hiểm, 偶然 là tình cờ, 悲伤 là đau buồn.' },
                { wrong: ['高兴 地 关 了 手机', '决定 下 个 月 再 去', '给 自己 点 了 外卖'], vi: 'Cháu giật mình vì tưởng bà bị đói, nên bỏ việc chạy sang ngay.' },
                { wrong: ['失望', '害怕', '后悔'], vi: '又想笑又感动: vừa buồn cười vừa cảm động.' }
              ]
            ),
            ...cloze(
              '很多 人 觉得 飞机 上 的 饭 没有 味道 ， 其实 这 不 能 全 怪 做饭 的 师傅 。 飞机 在 空中 飞行 的 时候 ， 里面 的 空气 非常 {干|gān} ， 气压 也 比 地面 低 ， {人 的 鼻子 和 舌头 都 没有 平时 敏感} ， 所以 吃 起来 甜味 和 咸味 都 淡 了 。 为了 让 饭菜 更 有 味道 ， 做 这些 饭 的 时候 ， 师傅 往往 会 {稍微} 多 放 一些 盐 和 糖 。',
              'Nhiều người thấy cơm trên máy bay nhạt nhẽo, thật ra không thể trách hết đầu bếp. Khi máy bay bay trên cao, không khí bên trong rất khô, áp suất cũng thấp hơn mặt đất, mũi và lưỡi của người ta đều không nhạy như bình thường, nên ăn vào thấy vị ngọt và vị mặn đều nhạt đi. Để món ăn đậm vị hơn, khi nấu những suất ăn này, đầu bếp thường cho nhiều muối và đường hơn một chút.',
              [
                { wrong: ['香', '湿', '厚'], vi: '空气很干: không khí rất khô. Đây là lý do mũi và lưỡi kém nhạy.' },
                { wrong: ['乘客 可以 随时 睡觉', '师傅 忘 了 放 盐', '大家 都 吃 得 特别 多'], vi: 'Vế sau nói vị ngọt, vị mặn đều nhạt, vậy nguyên nhân là mũi và lưỡi kém nhạy.' },
                { wrong: ['陆续', '偶然', '始终'], vi: '稍微多放: cho nhiều hơn một chút. 陆续 là lần lượt, 始终 là trước sau vẫn vậy.' }
              ]
            ),
            ...cloze(
              '近几年 ， 不少 城市 的 社区 都 开 起 了 食堂 。 这些 食堂 {原来 是 为 老人 准备 的} ， 没想到 也 吸引 了 很多 年轻人 。 他们 说 ， 这里 不但 价格 {合理} ， 而且 每天 的 菜 都 不 一样 ， 比 点 外卖 健康 多 了 。 对于 刚 到 一 个 城市 工作 的 人 来说 ， 社区 食堂 还 有 另外 一 个 {好处} ： 下 了 班 ， 有 个 能 跟 人 说说话 的 地方 。 老人 和 年轻人 坐 在 一 张 桌子 上 吃饭 ， 聊 着 聊 着 ， 慢慢 地 就 {熟悉} 了 起来 。',
              'Mấy năm gần đây, khu dân cư ở nhiều thành phố mở nhà ăn. Những nhà ăn này vốn chuẩn bị cho người già, không ngờ lại thu hút cả nhiều người trẻ. Họ nói ở đây không những giá cả hợp lý mà món ăn mỗi ngày một khác, lành mạnh hơn gọi đồ ăn ngoài nhiều. Với người mới đến một thành phố làm việc, nhà ăn khu phố còn có một cái lợi khác: tan làm có chỗ để trò chuyện với ai đó. Người già và người trẻ ngồi ăn cùng bàn, nói chuyện qua lại, dần dần thành quen thân.',
              [
                { wrong: ['只 在 周末 开门', '每天 都 有 人 排队', '已经 关门 很 久 了'], vi: 'Vế sau "没想到也吸引了很多年轻人" cho biết ban đầu nhà ăn là dành cho người già.' },
                { wrong: ['热情', '平等', '紧张'], vi: '价格合理: giá cả hợp lý.' },
                { wrong: ['缺点', '借口', '规则'], vi: '另外一个好处: một cái lợi khác. Câu trước đang kể những điểm tốt.' },
                { wrong: ['合适', '安静', '清楚'], vi: '熟悉了起来: trở nên quen thân.' }
              ]
            )
          ]
        },
        {
          type: 'pool', kind: 'para', guide: 'Sắp xếp các đoạn thành bài hoàn chỉnh', extra: null,
          items: [
            { a: '为了 让 家 里 的 旧书 “ 活 ” 起来 ， 我们 社区 将 在 这个 周六 上午 举行 第一 次 换 书 活动 。 参加 活动 很 简单 ， 只 需要 三 步 。', vi: 'Đoạn 1 giới thiệu hoạt động: để sách cũ trong nhà "sống lại", sáng thứ Bảy này khu dân cư tổ chức buổi đổi sách đầu tiên. Tham gia rất đơn giản, chỉ cần ba bước.' },
            { a: '第一 步 是 报名 。 请 您 在 周五 以前 带 着 旧书 到 社区 服务 中心 登记 ， 写 清楚 姓名 、 电话 和 书 的 数量 。', vi: 'Đoạn 2 là bước một: trước thứ Sáu, mang sách cũ đến trung tâm phục vụ của khu để đăng ký, ghi rõ họ tên, điện thoại và số sách.' },
            { a: '登记 完 以后 ， 工作 人员 会 把 书 收 好 ， 并 按照 书 的 数量 给 您 换 书 卡 ， 一 本 书 换 一 张 卡 。 这 是 第二 步 。', vi: 'Đoạn 3 nối tiếp việc đăng ký: nhân viên nhận sách và đưa thẻ đổi sách theo số sách, một quyển một thẻ. Đây là bước hai.' },
            { a: '拿到 了 卡 ， 周六 您 就 可以 来 完成 最后 一 步 —— 选 书 。 看上 哪 本 ， 把 卡 交给 工作 人员 ， 那 本 书 就 是 您 的 了 。', vi: 'Đoạn 4 là bước cuối: có thẻ rồi thì thứ Bảy đến chọn sách, thích quyển nào đưa thẻ cho nhân viên thì quyển đó là của bạn.' },
            { a: '活动 结束 以后 ， 如果 您 手 里 还 有 没 用 完 的 卡 ， 请 不要 扔掉 ， 下 个 月 的 换 书 活动 还 可以 继续 使用 。', vi: 'Đoạn 5 nói chuyện sau khi kết thúc: thẻ còn dư đừng vứt, tháng sau vẫn dùng được.' }
          ]
        },
        {
          type: 'pool', kind: 'para', guide: 'Sắp xếp các đoạn thành bài hoàn chỉnh', extra: null, same: true,
          items: [
            { a: '城 里 有 一 位 姓 周|Zhōu 的 老 师傅 ， 修 了 一辈子 钟表 。 他 的 店 里 挂 着 几十 个 钟 ， 每 一 个 都 走 得 非常 准 ， 只有 门口 的 那个 ， 总是 快 十 分钟 。', vi: 'Đoạn 1 giới thiệu nhân vật: trong thành phố có ông thợ già họ Chu sửa đồng hồ cả đời. Trong tiệm treo mấy chục cái đồng hồ, cái nào cũng chạy rất chuẩn, chỉ có cái ở cửa luôn nhanh mười phút.' },
            { a: '新 来 的 小 徒弟 发现 了 这个 “ 错误 ” 。 有 一 天 ， 师傅 不 在 的 时候 ， 他 悄悄 地 把 门口 的 钟 调|tiáo 准 了 。 他 想 ， 师傅 回来 一定 会 表扬 自己 。', vi: 'Đoạn 2: học trò mới phát hiện ra "lỗi" ấy, nhân lúc thầy đi vắng lặng lẽ chỉnh lại cho đúng, nghĩ bụng thầy về thế nào cũng khen.' },
            { a: '没想到 第二 天 早上 ， 师傅 还 没 开 口 ， 店 里 先 来 了 好几 个 生气 的 客人 。 他们 说 ， 就 是 因为 看 了 门口 的 钟 ， 今天 才 没 赶上 火车 。', vi: 'Đoạn 3: không ngờ sáng hôm sau, thầy chưa nói gì thì mấy vị khách tức giận đã đến, bảo vì nhìn đồng hồ ở cửa mà hôm nay lỡ tàu.' },
            { a: '徒弟 越 听 越 不 明白 ： 钟 明明 是 准 的 ， 怎么 反而 让 人 迟到 了 呢 ？ 等 客人 都 走 了 ， 他 只好 去 问 师傅 。', vi: 'Đoạn 4: học trò càng nghe càng rối, đồng hồ rõ ràng đúng giờ, sao lại làm người ta muộn? Khách về hết, cậu đành đi hỏi thầy.' },
            { a: '师傅 笑 着 把 那个 钟 又 调|tiáo 快 了 十 分钟 ， 说 ： “ 去 火车站 的 人 都 从 咱们 门口 过 。 这 十 分钟 ， 是 我 送给 他们 的 。 ”', vi: 'Đoạn 5 là lời đáp: thầy cười, chỉnh đồng hồ nhanh lại mười phút, nói: "Người ra ga đều đi ngang cửa nhà mình. Mười phút này là thầy tặng họ."' }
          ]
        },
        {
          type: 'choice', kind: 'text', guide: 'Đọc bài, trả lời câu hỏi có dấu ★',
          items: [
            ...group({
              text: '陈 阿姨 在 地铁站 旁边 卖 早饭 ， 已经 卖 了 十二 年 。 她 的 豆浆 味道 不错 ， 不过 很多 人 天天 来 ， 是 因为 杯子 上 的 字 。 每天 早上 四 点 ， 她 一边 等 豆浆 煮 好 ， 一边 在 杯子 上 写 一 句 话 ： “ 今天 会 比 昨天 好 ” “ 考试 别 紧张 ” “ 记得 给 妈妈 打 电话 ” 。/一 开始 ， 陈 阿姨 只是 为了 练 字 。 她 小时候 家 里 条件 差 ， 只 上 过|guo 三 年 学 ， 很 多 字 都 不 会 写 。 后来 ， 有 个 姑娘 红 着 眼睛 来 买 早饭 ， 拿到 杯子 看 了 半天 ， 突然 笑 了 。 从 那天 起 ， 陈 阿姨 就 再也 没有 停 过|guo 。/去年 冬天 ， 陈 阿姨 生病 住院 ， 早饭 车 空 了 半 个 月 。 等 她 回来 的 时候 ， 发现 车 上 贴 满 了 纸条 ， 都 是 客人 们 写 给 她 的 。 其中 一 张 写 着 ： “ 今天 会 比 昨天 好 。 这 句 话 ， 现在 还给|huángěi 您 。 ”',
              textVi: 'Cô Trần bán đồ ăn sáng cạnh ga tàu điện đã mười hai năm. Sữa đậu của cô ngon, nhưng nhiều người ngày nào cũng đến là vì dòng chữ trên cốc. Bốn giờ sáng mỗi ngày, cô vừa đợi sữa đậu chín vừa viết lên cốc một câu: "Hôm nay sẽ tốt hơn hôm qua", "Đi thi đừng căng thẳng", "Nhớ gọi điện cho mẹ". / Ban đầu cô Trần chỉ viết để luyện chữ. Hồi nhỏ nhà cô khó khăn, chỉ được đi học ba năm, nhiều chữ không biết viết. Về sau có một cô gái mắt đỏ hoe đến mua đồ ăn sáng, cầm cốc nhìn hồi lâu rồi bỗng mỉm cười. Từ hôm đó, cô Trần không dừng viết nữa. / Mùa đông năm ngoái cô Trần ốm nằm viện, xe đồ ăn sáng bỏ trống nửa tháng. Khi quay lại, cô thấy trên xe dán đầy mẩu giấy, đều là khách viết cho cô. Trong đó có một tờ ghi: "Hôm nay sẽ tốt hơn hôm qua. Câu này, giờ xin trả lại cô."'
            }, [
              { q: '很多 人 天天 来 买 陈 阿姨 的 早饭 ， 主要 是 因为 ：', o: ['喜欢 杯子 上 的 话', '价格 很 便宜', '离 公司 很 近', '她 的 豆浆 种类 多'], vi: 'Hỏi: Nhiều người ngày nào cũng đến chủ yếu vì sao? Vì dòng chữ trên cốc.' },
              { q: '陈 阿姨 一 开始 为什么 在 杯子 上 写 字 ？', o: ['想 练习 写 字', '想 多 卖 豆浆', '怕 拿错 杯子', '客人 请 她 写 的'], vi: 'Hỏi: Lúc đầu vì sao cô viết chữ lên cốc? Để luyện chữ.' },
              { q: '根据 第三 段 ， 客人 们 做 了 什么 ？', o: ['给 陈 阿姨 留 了 话', '去 医院 看 她', '帮 她 卖 早饭', '送 她 一 辆 新 车'], vi: 'Hỏi: Theo đoạn ba, khách đã làm gì? Dán giấy nhắn lên xe cho cô.' }
            ]),
            ...group({
              text: '蜜蜂 虽然 不 会 说话 ， 却 有 自己 的 “ 语言 ” ： 跳舞 。/一 只|zhī 蜜蜂 在 外面 找到 了 花 ， 回家 以后 ， 就 会 在 大家 面前 跳舞 。 如果 花 离 家 很 近 ， 它 就 不停 地 转|zhuàn 圆圈|yuánquān ； 如果 花 比较 远 ， 它 就 一边 摆动 身体 一边 往 前 走 ， 路线 看 起来 像 数字 “ 八 ” 。 摆动 的 时间 越 长|cháng ， 说明 花 离 得 越 远 ； 而 它 前进 的 方向 ， 就 是 告诉 大家 应该 朝 着 太阳 的 哪 一边 飞 。/别的 蜜蜂 看 不 清楚 怎么 办 ？ 家 里 往往 很 黑 ， 它们 就 紧紧 地 跟 在 跳舞 的 蜜蜂 后面 ， 用 身体 去 感觉 它 的 动作 。/为了 弄 明白 这些 动作 的 意思 ， 有 一 位 科学家 观察 了 几十 年 ， 后来 还 因此 获得 了 诺贝尔奖 。 他 说 过|guo ， 蜜蜂 的 生活 像 一 口 神奇 的 井 ， 你 从 里面 取 的 水 越 多 ， 它 流 出来 的 水 也 就 越 多 。',
              textVi: 'Ong mật tuy không biết nói nhưng có "ngôn ngữ" riêng: nhảy múa. / Một con ong tìm thấy hoa ở bên ngoài, về nhà sẽ nhảy múa trước mặt cả đàn. Nếu hoa ở gần, nó xoay vòng tròn liên tục; nếu hoa khá xa, nó vừa lắc mình vừa đi về phía trước, đường đi trông giống số tám. Lắc càng lâu nghĩa là hoa càng xa; hướng nó tiến lên thì cho cả đàn biết phải bay về phía nào so với mặt trời. / Những con ong khác nhìn không rõ thì sao? Trong tổ thường rất tối, chúng bám sát sau con ong đang múa, dùng thân mình cảm nhận động tác của nó. / Để hiểu ý nghĩa các động tác này, có một nhà khoa học đã quan sát mấy chục năm, về sau nhờ đó được giải Nobel. Ông từng nói, đời sống loài ong như một cái giếng thần kỳ, bạn càng múc nhiều nước thì nước chảy ra càng nhiều.'
            }, [
              { q: '蜜蜂 转|zhuàn 圆圈|yuánquān 说明 ：', o: ['花 离 得 很 近', '附近 有 危险', '花 已经 没有 了', '它 飞 累 了'], vi: 'Hỏi: Ong xoay vòng tròn nghĩa là gì? Hoa ở gần.' },
              { q: '蜜蜂 摆动 身体 的 时间 长|cháng ， 表示 ：', o: ['花 很 远', '花 很 多', '天气 不 好', '天 快 黑 了'], vi: 'Hỏi: Ong lắc mình lâu nghĩa là gì? Hoa ở xa.' },
              { q: '别的 蜜蜂 是 怎样 明白 跳舞 的 意思 的 ？', o: ['用 身体 感觉', '用 眼睛 看', '听 声音', '闻 花 的 味道'], vi: 'Hỏi: Các con ong khác hiểu điệu múa bằng cách nào? Trong tổ tối nên chúng cảm nhận bằng thân mình.' },
              { q: '那 位 科学家 的 话 是 什么 意思 ？', o: ['蜜蜂 值得 一直 研究', '蜜蜂 喜欢 住 在 井 边', '蜜蜂 每天 要 喝 很多 水', '研究 工作 已经 结束'], vi: 'Hỏi: Lời nhà khoa học có ý gì? Càng nghiên cứu ong càng phát hiện nhiều điều.' }
            ]),
            ...group({
              text: '林小雨 在 北方 读 大学 ， 家 在 南方 的 一 个 小岛 上 。 她 的 爸爸 不 太 会 说话 ， 打 电话 总是 那 三 句 ： “ 吃 了 吗 ？ 冷 不 冷 ？ 钱 够 不 够 ？ ”/大 一|yī 的 冬天 ， 小雨 特别 想 家 ， 又 怕 父母 担心 ， 只好 在 日记 里 写 ： 好 想 听 海 的 声音 。 这 句 话 她 发 到 了 网上 ， 不 到 一 分钟 又 删|shān 了 。/第二 天 早上 ， 爸爸 发 来 了 一 段 录音 。 她 打开 一 听 ， 没有 人 说话 ， 只有 海浪 的 声音 ， 中间 还 有 几 声 鸟|niǎo 叫 ， 最后 是 妈妈 在 远处 喊 ： “ 老 林|Lín ， 大 冷 天 的 ， 你 站 在 海边 干|gàn 什么 呢 ？ ”/小雨 听 着 听 着 ， 眼泪 就 掉 了 下来 。 从 那 以后 ， 爸爸 每 个 星期 都 会 发 来 一 段 录音 ： 市场 里 卖 鱼 的 声音 、 下雨 的 声音 、 厨房 里 做 菜 的 声音 。 四 年 下来 ， 一共 有 一百 八十 六 段 。/毕业 那天 ， 小雨 也 给 爸爸 发 了 一 段 录音 。 里面 是 火车 开 走 的 声音 ， 还有 她 自己 的 声音 ： “ 爸 ， 我 回来 了 。 ”',
              textVi: 'Lâm Tiểu Vũ học đại học ở miền Bắc, nhà ở một hòn đảo nhỏ miền Nam. Bố cô không giỏi ăn nói, gọi điện lúc nào cũng ba câu: "Ăn chưa? Có lạnh không? Tiền đủ không?" / Mùa đông năm nhất, Tiểu Vũ nhớ nhà ghê gớm, lại sợ bố mẹ lo, đành viết vào nhật ký: Muốn nghe tiếng biển quá. Câu này cô đăng lên mạng, chưa đầy một phút lại xóa đi. / Sáng hôm sau, bố gửi đến một đoạn ghi âm. Cô mở ra nghe, không có ai nói, chỉ có tiếng sóng biển, xen vài tiếng chim, cuối cùng là tiếng mẹ gọi từ xa: "Ông Lâm, trời lạnh thế này, ông đứng ngoài biển làm gì vậy?" / Tiểu Vũ nghe mà nước mắt rơi. Từ đó tuần nào bố cũng gửi một đoạn ghi âm: tiếng bán cá ngoài chợ, tiếng mưa, tiếng nấu ăn trong bếp. Bốn năm, tổng cộng một trăm tám mươi sáu đoạn. / Ngày tốt nghiệp, Tiểu Vũ cũng gửi cho bố một đoạn ghi âm. Trong đó có tiếng tàu chuyển bánh, và giọng của chính cô: "Bố ơi, con về rồi."'
            }, [
              { q: '关于 小雨 的 爸爸 ， 可以 知道 ：', o: ['不 太 会 表达', '常常 忘 了 打 电话', '在 北方 工作', '不 关心 女儿'], vi: 'Hỏi: Có thể biết gì về bố? Ông không giỏi diễn đạt, nhưng rất quan tâm con.' },
              { q: '小雨 为什么 把 网上 的 话 删|shān 了 ？', o: ['怕 父母 担心', '写 错 了 字', '同学 笑 她', '已经 不 想 家 了'], vi: 'Hỏi: Vì sao cô xóa câu đã đăng? Sợ bố mẹ lo.' },
              { q: '第一 段 录音 里 主要 是 什么 声音 ？', o: ['海浪 的 声音', '做 菜 的 声音', '下雨 的 声音', '火车 的 声音'], vi: 'Hỏi: Đoạn ghi âm đầu tiên chủ yếu là tiếng gì? Tiếng sóng biển, đúng điều cô muốn nghe.' },
              { q: '最 适合 做 这 篇 文章 题目 的 是 ：', o: ['爸爸 的 录音', '海边 的 市场', '紧张 的 考试', '北方 的 冬天'], vi: 'Hỏi: Tiêu đề hợp nhất? "Những đoạn ghi âm của bố", vì cả bài xoay quanh chúng.' }
            ]),
            ...group({
              text: '家 里 的 电钻|diànzuàn ， 你 一 年 能 用 几 次 ？ 恐怕 一 只|zhī 手 就 数|shǔ 得 过来 。 可是 为了 这 几 次 ， 很多 家庭 都 买 了 一 台 ， 用 完 以后 就 一直 放 在 柜子 里 。/为了 解决 这个 问题 ， 有 的 小区 开 了 “ 工具 图书馆 ” 。 居民 可以 像 借 书 一样 ， 免费 把 工具 、 梯子 ， 甚至 行李箱 借 回家 ， 只要 七 天 之内 还|huán 回来 就 行 。 这里 的 东西 大多 是 邻居 们 送 来 的 ， 有 的 几乎 是 新 的 。/志愿者 小 何 说 ， 开始 的 时候 ， 他们 最 担心 东西 有 借 无 还|huán 。 没想到 一 年 过去 ， 只 丢 了 一 把 剪刀 。 更 有意思 的 是 ， 有 个 小伙子 来 借 梯子 ， 一 位 退休 的 老 师傅 听说 他 要 换 灯 ， 就 跟着 去 帮 了 忙 。 后来 ， 这 位 老人 干脆 每 周 来 教|jiāo 大家 修 东西 。/“ 来 的 人 借 走 的 是 工具 ， ” 小 何 说 ， “ 留 下来 的 却 是 朋友 。 ” 现在 ， 附近 的 几 个 小区 也 派 人 来 参观 ， 准备 开 自己 的 工具 图书馆 。',
              textVi: 'Cái máy khoan ở nhà, một năm bạn dùng mấy lần? E là đếm trên một bàn tay cũng đủ. Nhưng chỉ vì mấy lần đó mà nhiều gia đình mua hẳn một cái, dùng xong thì cứ để trong tủ. / Để giải quyết chuyện này, có khu nhà mở "thư viện dụng cụ". Cư dân có thể mượn miễn phí dụng cụ, thang, thậm chí cả vali về nhà như mượn sách, chỉ cần trả trong vòng bảy ngày. Đồ ở đây phần lớn do hàng xóm mang tặng, có món gần như mới tinh. / Tình nguyện viên Tiểu Hà nói lúc đầu họ lo nhất là đồ cho mượn mà không trả. Không ngờ qua một năm chỉ mất một cái kéo. Thú vị hơn là có một chàng trai đến mượn thang, một bác thợ già về hưu nghe nói cậu cần thay đèn thì đi theo giúp luôn. Về sau, bác dứt khoát mỗi tuần đến dạy mọi người sửa đồ. / "Người đến mượn đi là dụng cụ," Tiểu Hà nói, "nhưng thứ ở lại là bạn bè." Giờ mấy khu nhà gần đó cũng cử người đến tham quan, chuẩn bị mở thư viện dụng cụ của mình.'
            }, [
              { q: '第一 段 主要 想 说明 什么 ？', o: ['工具 买 了 却 很 少 用', '工具 的 价格 太 高', '家 里 的 柜子 太 小', '大家 都 喜欢 修 东西'], vi: 'Hỏi: Đoạn một muốn nói gì? Mua dụng cụ về nhưng ít khi dùng.' },
              { q: '关于 “ 工具 图书馆 ” ， 可以 知道 ：', o: ['借 东西 不用 花 钱', '东西 可以 借 一 个 月', '还 可以 借 小说', '东西 都 是 新 买 的'], vi: 'Hỏi: Có thể biết gì về "thư viện dụng cụ"? Mượn miễn phí, trả trong bảy ngày, đồ do hàng xóm tặng.' },
              { q: '那 位 退休 的 老人 ：', o: ['帮 小伙子 换 了 灯', '丢 了 一 把 梯子', '是 第一 个 志愿者', '在 学校 当 老师'], vi: 'Hỏi: Bác về hưu thế nào? Bác đi theo giúp chàng trai thay đèn, sau đó dạy mọi người sửa đồ.' },
              { q: '小 何 最后 的 话 是 说 ， 工具 图书馆 ：', o: ['让 邻居 成 了 朋友', '工具 越来越 少', '需要 更 多 的 钱', '朋友 才 能 借 东西'], vi: 'Hỏi: Câu cuối của Tiểu Hà có ý gì? Thư viện dụng cụ khiến hàng xóm thành bạn bè.' }
            ])
          ]
        }
      ]
    },
    {
      key: 'write', name: 'Viết', hanzi: '写作', minutes: 40,
      parts: [
        {
          type: 'essay', guide: 'Nhìn bốn bức tranh, viết bài ít nhất 100 chữ', min: 100,
          items: [
            {
              pics: ['🌧️🐕💧', '👦☂️🐕', '👦📄🐕', '👵🐕❤️'],
              text: '请 根据 下面 四 张 图 ， 写 一 篇 不 少于 一百 字 的 作文 ， 写 出 发生 在 李明 和 小狗 身上 的 故事 。',
              a: ['上 个 星期六 下 了 一 场 大雨 。 李明 从 图书馆 回家 的 时候 ， 看见 路边 有 一 只|zhī 小狗 ， 全身 都 湿 了 ， 看 起来 又 冷 又 害怕 。', '李明 赶紧 把 雨伞 举 到 小狗 的 头 上 ， 然后 把 它 抱 回 了 家 。 他 给 小狗 擦 干|gān 了 身体 ， 还 给 它 准备 了 吃 的 。', '第二 天 ， 雨 停 了 。 李明 写 了 几 张 通知 ， 带 着 小狗 去 小区 里 贴 。 他 想 ， 小狗 的 主人 现在 一定 非常 着急 。', '果然 ， 晚上 就 有 一 位 老奶奶 找 来 了 。 小狗 一 看见 她 ， 就 高兴 地 跑 了 过去 。 老奶奶 紧紧 抱 着 小狗 ， 不停 地 向 李明 表示 感谢 。 李明 虽然 有点儿 舍不得 ， 但是 心里 觉得 特别 温暖 。'],
              vi: 'Đề: Dựa vào bốn bức tranh, viết bài không dưới 100 chữ kể chuyện của Lý Minh và chú chó. Tranh 1: chó con ướt mưa. Tranh 2: Lý Minh che ô cho nó. Tranh 3: cậu dẫn chó đi dán thông báo trong khu nhà. Tranh 4: bà cụ ôm chú chó, cảm ơn cậu. Bài mẫu: Thứ Bảy tuần trước mưa to. Trên đường từ thư viện về, Lý Minh thấy một chú chó con ướt sũng, vừa lạnh vừa sợ. Cậu vội che ô cho nó rồi bế về nhà, lau khô, cho ăn. Hôm sau tạnh mưa, cậu viết mấy tờ thông báo, dẫn chó đi dán, nghĩ chủ nó hẳn đang rất sốt ruột. Quả nhiên buổi tối có một bà cụ tìm đến. Chú chó vừa thấy bà đã mừng rỡ chạy tới. Bà ôm chặt nó, cảm ơn Lý Minh mãi. Cậu tuy hơi tiếc nhưng trong lòng ấm áp lạ thường.'
            }
          ]
        },
        {
          type: 'essay', guide: 'Viết bài theo chủ đề, ít nhất 200 chữ', min: 200,
          items: [
            {
              text: '有 时候 ， 一 个 小小 的 帮助 会 让 人 记 很 久 。 请 写 一 篇 不 少于 两百 字 的 作文 ， 写 一 件 别人 帮助 你 或者 你 帮助 别人 的 事 ， 以及 你 的 感受 。',
              a: ['刚 到 这个 城市 工作 的 时候 ， 我 谁 都 不 认识 。 有 一 天 晚上 ， 我 加班 到 十一 点 ， 走出 公司 才 发现 钱包 和 手机 都 忘 在 办公室 里 了 ， 可是 大楼 的 门 已经 锁 上 了 。', '我 站 在 车站 旁边 ， 不 知道 该 怎么 办 。 这时 ， 一 位 正 准备 下班 的 公交车 司机 看见 了 我 ， 问 我 是 不 是 遇到 了 什么 困难 。 听 完 我 的 话 ， 他 笑 着 说 ： “ 上来 吧 ， 这 是 最后 一 趟 车 ， 我 送 你 回去 。 ” 我 说 我 没有 钱 ， 他 却 说 ： “ 没 关系 ， 下次 你 看见 别人 有 困难 ， 也 帮 他 一下 就 好 。 ”', '那天 晚上 很 冷 ， 可是 我 的 心里 非常 温暖 。 后来 ， 我 一直 记 着 他 的 话 。 有 一 次 ， 我 在 地铁站 遇到 一 个 买 票 钱 不 够 的 学生 ， 我 马上 帮 他 付 了 钱 ， 也 对 他 说 了 同样 的 话 。', '我 想 ， 一 个 小小 的 帮助 可能 只 需要 几 分钟 ， 却 能 让 一 个 人 觉得 ， 这个 城市 没有 那么 冷 。 如果 每 个 人 都 把 这 份 温暖 传 下去 ， 我们 的 生活 一定 会 变 得 更 美好 。'],
              vi: 'Đề: Có khi một sự giúp đỡ nhỏ khiến người ta nhớ rất lâu. Viết bài không dưới 200 chữ kể một lần người khác giúp bạn hoặc bạn giúp người khác, và cảm nhận của bạn. Bài mẫu: Hồi mới đến thành phố làm việc, tôi chẳng quen ai. Một tối tăng ca tới mười một giờ, ra khỏi công ty mới phát hiện ví và điện thoại đều để quên trong văn phòng, mà cửa tòa nhà đã khóa. Tôi đứng cạnh bến xe không biết làm sao. Một bác tài xe buýt sắp tan ca thấy tôi, hỏi có gặp khó khăn gì không. Nghe xong bác cười: "Lên đi, chuyến cuối rồi, tôi đưa về." Tôi nói không có tiền, bác bảo: "Không sao, lần sau thấy người khác gặp khó thì giúp họ một chút là được." Tối đó rất lạnh nhưng lòng tôi ấm áp. Sau này tôi luôn nhớ lời bác. Có lần gặp một học sinh thiếu tiền mua vé, tôi trả giúp ngay và cũng nói lại câu ấy. Tôi nghĩ giúp đỡ nhỏ có khi chỉ mất vài phút mà khiến một người thấy thành phố này không lạnh lẽo đến thế. Nếu ai cũng truyền tiếp sự ấm áp đó, cuộc sống nhất định sẽ tốt đẹp hơn.'
            }
          ]
        }
      ]
    }
  ]
}

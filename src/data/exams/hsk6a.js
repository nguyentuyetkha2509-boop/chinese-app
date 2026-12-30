// De thi thu HSK6 so 1. Quy uoc soan de nam o dau src/data/exams.js.
import { cloze, group } from './kit'

export const HSK6_A = {
  key: 'hsk6-1', hsk: 6, title: 'Đề số 1', pinyin: false,
  sections: [
    {
      key: 'listen', name: 'Nghe', hanzi: '听力', minutes: 30,
      parts: [
        {
          type: 'choice', kind: 'text', guide: 'Nghe đoạn ngắn, chọn câu đúng với nội dung',
          items: [
            { say: '为了 减少 食物 浪费 ， 某 大学 食堂 推出 了 “ 半 份 菜 ” 。 价格 是 整 份 的 一半 ， 学生 花 同样 的 钱 ， 就 能 多 尝 几 种 菜 。 推出 仅 三 个 月 ， 食堂 每天 倒掉 的 剩菜 就 少 了 三分之一 。', o: ['“ 半 份 菜 ” 有效 减少 了 浪费', '“ 半 份 菜 ” 比 整 份 更 贵', '食堂 不再 卖 整 份 的 菜', '学生 普遍 反对 这 种 做法'], vi: 'Để giảm lãng phí thức ăn, nhà ăn của một trường đại học đưa ra "món nửa suất". Giá bằng một nửa cả suất, sinh viên bỏ cùng số tiền mà nếm được nhiều món hơn. Mới ba tháng, lượng thức ăn thừa đổ đi mỗi ngày đã giảm một phần ba. Câu đúng: "món nửa suất" giảm lãng phí hiệu quả.' },
            { say: '儿子 考试 没 考 好 ， 回家 后 对 爸爸 说 ： “ 爸 ， 我 有 一 个 好 消息 和 一 个 坏 消息 。 ” 爸爸 说 ： “ 先 说 好 的 。 ” 儿子 说 ： “ 老师 表扬 我 诚实 ， 从来 不 抄 别人 的 答案 。 ” 爸爸 问 ： “ 那 坏 的 呢 ？ ” 儿子 低 着 头 说 ： “ 她 是 看 了 我 的 分数 以后 说 的 。 ”', o: ['儿子 的 分数 很 低', '儿子 抄 了 别人 的 答案', '老师 批评 儿子 不 诚实', '爸爸 先 听 了 坏 消息'], vi: 'Con trai thi không tốt, về nhà nói với bố: "Bố, con có một tin tốt và một tin xấu." Bố bảo: "Nói tin tốt trước." Con nói: "Cô giáo khen con trung thực, không bao giờ chép đáp án của người khác." Bố hỏi: "Thế tin xấu?" Con cúi đầu: "Cô nói vậy sau khi xem điểm của con." Câu đúng: điểm của con rất thấp.' },
            { say: '喝 完 酸 的 饮料 以后 ， 不少 人 会 马上 刷牙 ， 觉得 这样 更 干净 。 其实 ， 酸 会 让 牙 的 表面 暂时 变 软 ， 这时 用力|yònglì 刷 反而 容易 伤 牙 。 医生 建议 ， 先 喝 几 口 清水|qīngshuǐ ， 半 个 小时 以后 再 刷牙 。', o: ['喝 完 酸 饮料 不要 马上 刷牙', '刷牙 的 时间 越 长|cháng 越 好', '酸 饮料 能 让 牙 变 白', '刷牙 以前 不 能 喝 水'], vi: 'Uống đồ chua xong, nhiều người đánh răng ngay vì nghĩ như vậy sạch hơn. Thật ra axit làm bề mặt răng tạm thời mềm đi, lúc này chải mạnh lại dễ hại răng. Bác sĩ khuyên uống vài ngụm nước trước, nửa tiếng sau hãy đánh răng. Câu đúng: uống đồ chua xong đừng đánh răng ngay.' },
            { say: '端午节 的 时候 ， 南方 许多 地方 有 赛 龙舟 的 传统 。 每 条 船 上 都 有 一 名 鼓手 ， 他 的 任务 不 是 表演 ， 而是 用 鼓声 指挥 大家 统一 动作 。 鼓声 一 乱 ， 船 就 快 不 起来 。', o: ['鼓声 能 让 动作 保持 一致', '鼓手 主要 负责 表演', '赛 龙舟 是 北方 特有 的 传统', '每 条 船 上 都 没有 指挥'], vi: 'Dịp Tết Đoan Ngọ, nhiều nơi ở miền Nam có truyền thống đua thuyền rồng. Trên mỗi thuyền có một người đánh trống, nhiệm vụ không phải biểu diễn mà là dùng tiếng trống chỉ huy mọi người thống nhất động tác. Trống mà loạn thì thuyền không nhanh được. Câu đúng: tiếng trống giúp động tác đồng đều.' },
            { say: '有 人 说 ， 他 每 天 都 很 忙 ， 根本 抽 不 出 时间 读书 。 可是 他 每天 坐 地铁 上 下班 ， 一共 要 八十 分钟 ， 这些 时间 全 用 在 了 刷 短视频 上 。 可见 ， 我们 缺 的 往往 不 是 时间 ， 而是 对 时间 的 安排 。', o: ['人们 缺少 的 是 合理 安排', '坐 地铁 时 不 适合 读书', '短视频 能 代替 读书', '他 上班 花 的 时间 很 短'], vi: 'Có người nói ngày nào mình cũng bận, không có thời gian đọc sách. Nhưng mỗi ngày anh ta đi tàu điện đi làm, cả đi lẫn về tám mươi phút, dùng hết vào lướt video ngắn. Có thể thấy thứ ta thiếu thường không phải thời gian mà là cách sắp xếp thời gian. Câu đúng: người ta thiếu sự sắp xếp hợp lý.' },
            { say: '一 家 眼镜店 门口 贴 着 一 张 大 广告 ： “ 如果 您 看 不 清 这 行|háng 字 ， 请 进来 。 ” 下面 还 有 一 行|háng 非常 小 的 字 ： “ 如果 您 连 这 行|háng 也 看 得 清 ， 请 进来 当 我们 的 模特 。 ” 许多 行人 看 完 都 笑 了 ， 还 拍照 发 到 网上 ， 小店 的 生意 因此 好 了 不少 。', o: ['有趣 的 广告 带来 了 顾客', '这 家 店 正在 打折', '老板 找 不 到 合适 的 模特', '行人 觉得 广告 太 复杂'], vi: 'Trước cửa một tiệm kính dán tờ quảng cáo to: "Nếu quý khách không nhìn rõ dòng chữ này, mời vào." Phía dưới có dòng chữ rất nhỏ: "Nếu quý khách nhìn rõ cả dòng này, mời vào làm người mẫu cho chúng tôi." Nhiều người đi đường đọc xong đều cười, còn chụp ảnh đăng lên mạng, nhờ thế tiệm đông khách hơn hẳn. Câu đúng: quảng cáo thú vị kéo khách đến.' },
            { say: '骆驼|luòtuo 被 称为 “ 沙漠 里 的 船 ” 。 很多 人 以为 它 背|bèi 上 的 驼峰|tuófēng 里 装 的 是 水 ， 其实 里面 是 脂肪 。 在 找 不 到 食物 的 时候 ， 骆驼|luòtuo 就 靠 这些 脂肪 提供 能量 ， 因此 能 在 沙漠 里 坚持 很 久 。', o: ['驼峰|tuófēng 能 帮 骆驼|luòtuo 储存 能量', '驼峰|tuófēng 里面 装 满 了 水', '骆驼|luòtuo 每天 都 要 吃 东西', '骆驼|luòtuo 无法 适应 沙漠'], vi: 'Lạc đà được gọi là "con thuyền của sa mạc". Nhiều người tưởng cái bướu trên lưng nó chứa nước, thật ra bên trong là mỡ. Khi không tìm được thức ăn, lạc đà dựa vào mỡ này để có năng lượng, nhờ vậy trụ được rất lâu trong sa mạc. Câu đúng: bướu giúp lạc đà dự trữ năng lượng.' },
            { say: '成语 “ 画蛇添足 ” 讲 的 是 ， 几 个 人 比赛 画 蛇 ， 谁 先 画 完 ， 酒 就 归 谁 。 有 一 个 人 最 先 画 好 ， 看 别人 还 没 画 完 ， 就 得意 地 给 蛇 加上 了 脚 。 结果 第二 个 画 完 的 人 说 ： “ 蛇 本来 没有 脚 ， 你 画 的 不 是 蛇 。 ” 于是 把 酒 拿走 了 。', o: ['不 必要 的 行为 会 带来 失败', '最先 画 完 的 人 喝到 了 酒', '第二 个 人 给 蛇 画 了 脚', '这个 成语 强调 速度 重要'], vi: 'Thành ngữ "vẽ rắn thêm chân" kể mấy người thi vẽ rắn, ai vẽ xong trước thì được rượu. Một người vẽ xong đầu tiên, thấy người khác chưa xong bèn đắc ý vẽ thêm chân cho rắn. Kết quả người xong thứ hai nói: "Rắn vốn không có chân, thứ anh vẽ không phải là rắn", rồi lấy rượu đi mất. Câu đúng: hành động không cần thiết dẫn tới thất bại.' }
          ]
        },
        {
          type: 'choice', kind: 'text', guide: 'Nghe đoạn văn, mỗi bài trả lời ba đến bốn câu',
          items: [
            ...group({
              say: '在 南方 的 一 座 小城 ， 有 一 家 营业 了 四十 多 年 的 理发店 。 店 里 没有 会员卡 ， 也 没有 流行 音乐 ， 只有 三 把 旧 椅子 和 一 台 收音机 。 老板 姓 方|Fāng ， 今年 七十 三 岁 。 他 说 ， 来 这儿 的 客人 ， 有 的 是 从小 剪 到 大 的 ， 现在 又 带 着 自己 的 孩子 来 。/前年 ， 方|Fāng 师傅 的 眼睛 出 了 问题 ， 打算 把 店 关 了 。 消息 传 出去 以后 ， 一 位 在 外地 工作 的 年轻人 专门 坐 了 五 个 小时 的 火车 回来 ， 只 为了 再 剪 一 次 头发 。 他 说 ， 小时候 父母 忙 ， 每 次 剪 完 头发 ， 方|Fāng 师傅 都 会 留 他 吃饭 。/后来 ， 这个 年轻人 辞 了 工作 ， 跟 方|Fāng 师傅 学 起 了 理发 。 如今 店 里 多 了 一 台 空调 ， 那 三 把 旧 椅子 和 收音机 却 都 还 在 。',
              textVi: 'Ở một thành phố nhỏ miền Nam có tiệm cắt tóc mở hơn bốn mươi năm. Tiệm không có thẻ hội viên, không có nhạc thịnh hành, chỉ có ba cái ghế cũ và một chiếc radio. Ông chủ họ Phương, năm nay bảy mươi ba tuổi. Ông nói khách đến đây có người cắt từ bé đến lớn, giờ lại dẫn con mình đến. / Năm kia mắt ông Phương có vấn đề, định đóng cửa tiệm. Tin truyền ra, một thanh niên làm việc ở xa đi năm tiếng tàu hỏa về chỉ để cắt tóc thêm một lần. Anh kể hồi nhỏ bố mẹ bận, lần nào cắt xong ông Phương cũng giữ anh lại ăn cơm. / Sau đó anh bỏ việc, theo ông Phương học nghề. Giờ tiệm có thêm một chiếc điều hòa, còn ba cái ghế cũ và chiếc radio vẫn ở đó.'
            }, [
              { q: '关于 那 家 理发店 ， 可以 知道 什么 ？', o: ['店 里 的 设备 很 简单', '开 在 火车站 附近', '只 给 孩子 理发', '办 会员卡 可以 打折'], vi: 'Hỏi: Có thể biết gì về tiệm? Chỉ có ba ghế cũ và một radio, tức đồ đạc rất đơn giản.' },
              { q: '方|Fāng 师傅 为什么 不 想 开店 了 ？', o: ['眼睛 不 好', '顾客 太 少', '房租 上涨', '孩子 反对'], vi: 'Hỏi: Vì sao ông Phương định đóng tiệm? Mắt có vấn đề.' },
              { q: '那个 年轻人 后来 做 了 什么 ？', o: ['留 下来 学 理发', '在 外地 开 了 店', '给 店 里 换 了 椅子', '把 师傅 接 到 外地'], vi: 'Hỏi: Chàng trai sau đó làm gì? Bỏ việc, theo ông học nghề.' }
            ]),
            ...group({
              say: '你 有 没有 发现 ， 我们 听 自己 的 录音 时 ， 总 觉得 那 不 像 自己 的 声音 ？ 其实 录音 并 没有 错 。/平时 说话 的 时候 ， 我们 听到 的 声音 来自 两 条 路 ： 一 条 通过 空气 传 进 耳朵 ， 另 一 条 通过 头 里 的 骨头 直接 传 到 耳朵 内部 。 骨头 更 容易 传递 低 的 声音 ， 所以 自己 听到 的 声音 往往 比较 低 ， 也 比较 厚 。 而 录音 只 记录 了 空气 中 的 声音 ， 听 起来 自然 就 又 高 又 细 。/换 句 话 说 ， 录音 里 的 声音 ， 正 是 别人 每天 听到 的 你 。 心理学家 发现 ， 人们 听到 “ 不 熟悉 ” 的 自己 ， 往往 会 感到 不好意思 ， 不过 多 听 几 次 ， 这 种 感觉 就 会 慢慢 消失 。',
              textVi: 'Bạn có để ý khi nghe bản ghi âm của mình, ta luôn thấy không giống giọng mình? Thật ra bản ghi không sai. / Lúc nói chuyện bình thường, âm thanh ta nghe được đến từ hai đường: một đường qua không khí vào tai, đường kia qua xương đầu truyền thẳng vào bên trong tai. Xương dễ truyền âm trầm hơn, nên giọng tự nghe thường trầm và dày hơn. Còn bản ghi chỉ ghi âm thanh trong không khí, nghe tất nhiên vừa cao vừa mỏng. / Nói cách khác, giọng trong bản ghi chính là bạn mà người khác nghe mỗi ngày. Các nhà tâm lý thấy rằng người ta thường ngượng khi gặp một "mình" xa lạ, nhưng nghe thêm vài lần thì cảm giác ấy dần mất đi.'
            }, [
              { q: '平时 自己 听到 的 声音 为什么 比较 低 ？', o: ['骨头 容易 传递 低 的 声音', '说话 时 离 耳朵 很 近', '空气 会 改变 声音', '自己 没有 认真 听'], vi: 'Hỏi: Vì sao giọng tự nghe thấy trầm hơn? Xương dễ truyền âm trầm.' },
              { q: '关于 录音 里 的 声音 ， 下列 哪 项 正确 ？', o: ['和 别人 听到 的 一样', '比 实际 声音 更 低', '受到 了 机器 的 破坏', '只有 专家 才 听 得 懂'], vi: 'Hỏi: Câu nào đúng về giọng trong bản ghi? Giống giọng mà người khác nghe.' },
              { q: '听 自己 的 录音 感到 不好意思 ， 应该 怎么 办 ？', o: ['多 听 几 次 就 习惯 了', '换 一 台 录音 设备', '说话 时 提高 声音', '请 医生 检查 耳朵'], vi: 'Hỏi: Thấy ngượng khi nghe giọng mình thì sao? Nghe thêm vài lần sẽ quen.' }
            ]),
            ...group({
              say: '古代 有 一 位 将军 ， 他 收藏 了 一 只|zhī 非常 珍贵 的 杯子 ， 平时 谁 都 不 让 碰 。 一天 ， 他 请 客人 来 家 里 喝酒 ， 一 名 年轻 的 士兵 不 小心 把 杯子 打碎 了 。 士兵 吓 得 脸色 发白 ， 马上 跪|guì 了 下来 。 客人 们 也 都 不 敢 说话 。/没想到 ， 这 位 将军 只是 笑 了 笑 ， 说 ： “ 东西 总 有 坏 的 一 天 ， 你 又 不 是 故意 的 ， 有 什么 罪 呢 ？ ” 接着 就 请 大家 继续 喝酒 ， 好像 什么 都 没 发生过 。/晚上 ， 妻子 问 他 难道 不 心疼 吗 。 他 说 ： “ 当然 心疼 。 可是 杯子 碎 了 就 回 不 来 了 ， 人 的 心 要是 碎 了 ， 也 一样 回 不 来 。 我 已经 失去 了 杯子 ， 为什么 还 要 再 失去 一 个 人 的 心 呢 ？ ”',
              textVi: 'Thời xưa có một vị tướng quân sưu tầm được chiếc chén rất quý, bình thường không cho ai động vào. Một hôm ông mời khách đến nhà uống rượu, một người lính trẻ lỡ tay làm vỡ chén. Người lính sợ tái mặt, lập tức quỳ xuống. Khách khứa cũng không ai dám lên tiếng. / Không ngờ vị tướng quân chỉ cười, nói: "Đồ vật rồi cũng có ngày hỏng, ngươi đâu có cố ý, có tội gì chứ?" Rồi mời mọi người uống tiếp như chưa có chuyện gì. / Buổi tối, vợ hỏi ông chẳng lẽ không xót sao. Ông nói: "Tất nhiên là xót. Nhưng chén vỡ không lành lại được, lòng người mà vỡ thì cũng không lành lại được. Ta đã mất chiếc chén rồi, hà tất phải mất thêm lòng một người nữa?"'
            }, [
              { q: '士兵 为什么 害怕 ？', o: ['打碎 了 珍贵 的 杯子', '喝酒 时 说 错 了 话', '没有 请到 客人', '偷 了 将军 的 东西'], vi: 'Hỏi: Vì sao người lính sợ? Làm vỡ chén quý.' },
              { q: '将军 当时 是 什么 反应 ？', o: ['笑 着 原谅 了 他', '让 他 赔 一 只|zhī 新 的', '非常 生气 地 离开 了', '说 自己 没有 看见'], vi: 'Hỏi: Lúc đó tướng quân phản ứng ra sao? Cười và bỏ qua, nói anh không có tội.' },
              { q: '将军 的 话 说明 他 ：', o: ['更 重视 人心', '一点儿 都 不 心疼', '不 喜欢 那 只|zhī 杯子', '害怕 客人 批评'], vi: 'Hỏi: Lời tướng quân cho thấy điều gì? Ông coi trọng lòng người hơn đồ vật, dù vẫn xót.' }
            ]),
            ...group({
              say: '如今 ， 越来越 多 的 年轻人 喜欢 上 了 “ 城市 散步 ” 。 他们 不 去 热门 的 景点 ， 也 不 赶 时间 ， 只是 选 一 个 街区 ， 随意 地 走走 停停 ， 看看 老 建筑 ， 逛逛 小店 ， 和 住 在 那里 的 人 聊聊天儿 。/这 种 方式 为什么 受 欢迎 ？ 首先 ， 它 几乎 不用 花 钱 ， 一 双 舒服 的 鞋 就 够 了 。 其次 ， 传统 的 旅游 往往 像 完成 任务 ， 拍 完 照片 就 去 下 一 个 地方 ， 而 散步 让 人 重新 注意到 身边 的 细节 。 一 位 参加 者|zhě 说 ， 她 在 这个 城市 住 了 八 年 ， 走 了 一 次 才 知道 ， 自己 每天 经过 的 那 面 墙 ， 竟然 是 一百 年 前 留 下来 的 。/不过 ， 也 有 居民 反映 ， 游人 多 了 以后 ， 街道 变 得 很 吵 。 因此 ， 不少 组织者 要求 每 支 队伍 不 超过 十五 人 ， 并且 说话 要 小声 。',
              textVi: 'Ngày nay càng nhiều người trẻ thích "dạo bộ trong thành phố". Họ không đến điểm du lịch nổi tiếng, cũng không vội, chỉ chọn một khu phố, tùy ý vừa đi vừa dừng, ngắm kiến trúc cũ, ghé cửa hàng nhỏ, trò chuyện với người sống ở đó. / Vì sao cách này được ưa chuộng? Trước hết, nó hầu như không tốn tiền, một đôi giày thoải mái là đủ. Thứ hai, du lịch kiểu cũ thường như làm nhiệm vụ, chụp ảnh xong lại vội đến chỗ tiếp theo, còn dạo bộ khiến người ta chú ý lại những chi tiết quanh mình. Một người tham gia nói cô ở thành phố này tám năm, đi một lần mới biết bức tường mình đi ngang mỗi ngày là từ một trăm năm trước để lại. / Nhưng cũng có cư dân phản ánh khách đông lên thì đường phố trở nên ồn ào. Vì thế nhiều người tổ chức yêu cầu mỗi đoàn không quá mười lăm người và phải nói nhỏ.'
            }, [
              { q: '“ 城市 散步 ” 有 什么 特点 ？', o: ['随意 而 轻松', '时间 安排 很 紧', '必须 请 导游', '主要 去 热门 景点'], vi: 'Hỏi: "Dạo bộ thành phố" có đặc điểm gì? Tùy ý và nhẹ nhàng.' },
              { q: '传统 的 旅游 往往 怎么样 ？', o: ['像 在 完成 任务', '花费 非常 少', '更 注意 细节', '适合 老年人'], vi: 'Hỏi: Du lịch kiểu cũ thường thế nào? Như làm cho xong nhiệm vụ.' },
              { q: '那 位 参加 者|zhě 发现 了 什么 ？', o: ['一 面 有 历史 的 墙', '一 家 便宜 的 小店', '一 条 回家 的 近路', '一 位 八 年 前 的 朋友'], vi: 'Hỏi: Người tham gia đó phát hiện gì? Bức tường cô đi qua mỗi ngày đã có trăm năm.' },
              { q: '组织者 为什么 限制 人数 ？', o: ['减少 对 居民 的 影响', '导游 的 数量 不足', '街区 正在 维修', '为了 提高 价格'], vi: 'Hỏi: Vì sao hạn chế số người? Để bớt ồn, đỡ ảnh hưởng cư dân.' }
            ]),
            ...group({
              say: '生活 中 ， 我们 常常 会 走进 一 个 房间 ， 却 突然 忘 了 自己 要 来 拿 什么 。 很多 人 因此 担心 自己 记忆力 下降 了 。/研究 人员 曾经 做过 一 个 实验 ： 让 参加 者|zhě 拿 着 东西 走 同样 长 的 距离 ， 一 组 人 留在 同 一 个 房间 里 ， 另 一 组 人 要 走过 一 道 门 。 结果 发现 ， 走过 门 的 人 更 容易 忘记 自己 手 里 的 是 什么 。/研究 人员 认为 ， 大脑 会 把 我们 的 经历 分成 一 段 一 段 的 来 保存 ， 而 “ 门 ” 就 像 是 一 个 信号 ， 告诉 大脑 ： 上 一 段 结束 了 ， 新 的 一 段 开始 了 。 于是 ， 前面 的 信息 就 暂时 被 放 到 了 一边 。/所以 ， 下次 再 遇到 这 种 情况 ， 不必 紧张 ， 回到 原来 的 房间 ， 往往 就 能 想 起来 。',
              textVi: 'Trong đời sống, ta hay bước vào một căn phòng rồi bỗng quên mình định lấy gì. Nhiều người vì thế lo trí nhớ mình giảm sút. / Các nhà nghiên cứu từng làm một thí nghiệm: cho người tham gia cầm đồ vật đi một quãng dài như nhau, một nhóm ở nguyên trong một phòng, nhóm kia phải đi qua một cánh cửa. Kết quả là người đi qua cửa dễ quên thứ mình đang cầm hơn. / Họ cho rằng não chia trải nghiệm của ta thành từng đoạn để lưu, còn "cánh cửa" như một tín hiệu báo cho não: đoạn trước kết thúc rồi, đoạn mới bắt đầu. Thế là thông tin trước đó tạm bị gác sang một bên. / Vì vậy lần sau gặp chuyện này đừng căng thẳng, quay lại phòng cũ thường sẽ nhớ ra.'
            }, [
              { q: '实验 中 两 组 人 有 什么 不同 ？', o: ['是否 走过 一 道 门', '走路 的 距离', '参加 者|zhě 的 年龄', '东西 的 重量'], vi: 'Hỏi: Hai nhóm khác nhau ở đâu? Có đi qua cửa hay không; quãng đường thì bằng nhau.' },
              { q: '对 大脑 来说 ， “ 门 ” 像 什么 ？', o: ['一 个 信号', '一 面 镜子', '一 座 仓库', '一 把 钥匙'], vi: 'Hỏi: Với não, "cánh cửa" giống gì? Một tín hiệu.' },
              { q: '忘 了 要 拿 什么 时 ， 说话 人 建议 怎么 做 ？', o: ['回到 原来 的 房间', '马上 去 医院 检查', '闭上 眼睛 休息', '把 事情 写 下来'], vi: 'Hỏi: Quên thì nên làm gì? Quay lại phòng cũ.' }
            ]),
            ...group({
              say: '在 四千 多 米 高 的 草原 上 ， 有 一 所 只有 十九 名 学生 的 小学 。 校长 叫 丁远 ， 他 一 个 人 教 语文 、 数学 ， 也 教 体育 。/五 年 前 ， 丁远 第一 次 来 这里 时 ， 发现 孩子 们 从来 没有 见过 大海 ， 连 画 出来 的 海 都 是 绿色 的 ， 因为 他们 见过 的 最 大 的 东西 是 草原 。 于是 ， 他 在 网上 发 了 一 条 消息 ， 请 大家 给 孩子 们 寄 一点儿 “ 海 ” 。/不 到 两 个 月 ， 学校 收到 了 三百 多 个 包裹 ： 有 贝壳|bèiké 、 沙子 ， 有 当地人 录 下 的 海浪声|hǎilàngshēng ， 还有 一 位 老 船长 用 了 半 辈子 的 地图 。 丁远 把 一 间 空 教室 布置 成 了 “ 海 的 房间 ” 。/去年 夏天 ， 在 一些 好心人 的 帮助 下 ， 孩子 们 终于 站 在 了 真正 的 海边 。 一 个 小 女孩 看 了 很 久 ， 说 ： “ 原来 ， 海 是 会 动 的 草原 。 ”',
              textVi: 'Trên thảo nguyên cao hơn bốn nghìn mét có một trường tiểu học chỉ mười chín học sinh. Hiệu trưởng tên Đinh Viễn, một mình anh dạy ngữ văn, toán, dạy cả thể dục. / Năm năm trước, lần đầu đến đây, Đinh Viễn phát hiện bọn trẻ chưa từng thấy biển, đến biển trong tranh các em vẽ cũng màu xanh lá, vì thứ lớn nhất các em từng thấy là thảo nguyên. Thế là anh đăng một tin lên mạng, nhờ mọi người gửi cho bọn trẻ một chút "biển". / Chưa đầy hai tháng, trường nhận hơn ba trăm bưu kiện: có vỏ sò, có cát, có tiếng sóng do dân địa phương ghi lại, còn có tấm bản đồ một thuyền trưởng già dùng nửa đời người. Đinh Viễn bày một phòng học trống thành "căn phòng của biển". / Mùa hè năm ngoái, nhờ một số người tốt bụng giúp đỡ, cuối cùng bọn trẻ được đứng trước biển thật. Một bé gái nhìn rất lâu rồi nói: "Hóa ra biển là thảo nguyên biết chuyển động."'
            }, [
              { q: '关于 那 所 小学 ， 可以 知道 什么 ？', o: ['学生 人数 很 少', '建 在 大海 附近', '老师 有 十九 位', '只 教 语文 和 数学'], vi: 'Hỏi: Có thể biết gì về trường? Chỉ có mười chín học sinh.' },
              { q: '孩子 们 为什么 把 海 画 成 绿色 ？', o: ['把 海 想象 成 草原', '没有 蓝色 的 笔', '老师 这样 教 的', '看过 绿色 的 海'], vi: 'Hỏi: Vì sao bọn trẻ vẽ biển màu xanh lá? Vì thứ lớn nhất các em từng thấy là thảo nguyên.' },
              { q: '丁远 在 网上 请 大家 做 什么 ？', o: ['寄 和 海 有关 的 东西', '来 学校 当 老师', '捐 钱 修 新 教室', '带 孩子 去 旅行'], vi: 'Hỏi: Đinh Viễn nhờ mọi người trên mạng làm gì? Gửi những thứ liên quan đến biển.' },
              { q: '小 女孩 看到 大海 以后 觉得 ：', o: ['海 像 会 动 的 草原', '海 比 想象 中 小', '海 的 声音 太 吵', '海 没有 草原 美'], vi: 'Hỏi: Bé gái thấy biển thế nào? Như thảo nguyên biết chuyển động.' }
            ])
          ]
        },
        {
          type: 'choice', kind: 'text', guide: 'Nghe phỏng vấn, mỗi bài trả lời bốn câu',
          items: [
            ...group({
              say: '女： 您 的 工作 是 修复 古书 ， 很多 人 觉得 这 份 工作 又 安静 又 浪漫 ， 实际 情况 是 这样 吗 ？/男： 安静 是 真的 ， 浪漫 就 谈 不 上 了 。 我们 每天 面对 的 是 土 、 虫子 咬 出来 的 洞 ， 还有 一 碰 就 碎 的 纸 。 有时候 坐 一 整 天 ， 只 能 修 好 半 页 。/女： 修复 的 时候 ， 最 重要 的 原则 是 什么 ？/男： 不 能 让 它 变 得 像 新 的 一样 。 我们 补 上去 的 纸 ， 颜色 要 比 原来 的 稍微 浅 一点儿 ， 让 后来 的 人 一 眼 就 能 看 出来 哪里 是 修过 的 。 这 是 对 历史 的 尊重 。/女： 您 遇到过 特别 难忘 的 事 吗 ？/男： 有 一 次 ， 我 在 一 本 旧 医书 里 发现 了 一 张 小 纸条 ， 是 两百 年 前 的 主人 写 的 ： “ 今日 下雨 ， 女儿 退烧 了 。 ” 那 一刻 ， 我 觉得 他 就 坐 在 我 对面 。/女： 现在 年轻人 愿意 学 这 门 手艺 吗 ？/男： 比 我 想象 的 多 。 我 对 他们 只有 一 个 要求 ： 坐 得 住 。 技术 可以 慢慢 学 ， 心 要是 静 不 下来 ， 什么 都 学 不 会 。',
              textVi: 'Công việc của chú là phục chế sách cổ, nhiều người thấy nghề này vừa yên tĩnh vừa lãng mạn, thực tế có vậy không ạ? Yên tĩnh thì đúng, lãng mạn thì chưa nói tới được. Hằng ngày chúng tôi đối mặt với bụi, lỗ mọt cắn và giấy cứ chạm là vụn. Có khi ngồi cả ngày chỉ sửa được nửa trang. / Khi phục chế, nguyên tắc quan trọng nhất là gì? Không được làm cho nó trông như mới. Giấy vá vào phải nhạt màu hơn giấy cũ một chút, để người đời sau nhìn là biết ngay chỗ nào từng được sửa. Đó là tôn trọng lịch sử. / Chú có gặp chuyện gì đặc biệt khó quên không? Có lần tôi tìm thấy trong một quyển sách thuốc cũ một mẩu giấy nhỏ, do người chủ hai trăm năm trước viết: "Hôm nay trời mưa, con gái đã hạ sốt." Giây phút đó tôi thấy như ông ấy ngồi ngay đối diện. / Giờ người trẻ có chịu học nghề này không? Nhiều hơn tôi tưởng. Tôi chỉ yêu cầu họ một điều: ngồi yên được. Kỹ thuật có thể học dần, chứ lòng không tĩnh được thì chẳng học được gì.'
            }, [
              { q: '男 的 怎么 看 自己 的 工作 ？', o: ['安静 但 不 浪漫', '轻松 而且 赚钱', '危险 而 复杂', '无聊 得 让 人 后悔'], vi: 'Hỏi: Chú ấy nghĩ gì về nghề của mình? Yên tĩnh nhưng không lãng mạn.' },
              { q: '补 上去 的 纸 为什么 颜色 要 浅 一点儿 ？', o: ['让 人 看 出 修过 的 地方', '浅色 的 纸 更 便宜', '看 起来 像 新 的 一样', '可以 防止 虫子 咬'], vi: 'Hỏi: Vì sao giấy vá phải nhạt màu hơn? Để người sau nhận ra chỗ đã sửa.' },
              { q: '那 张 小 纸条 上 写 的 是 什么 ？', o: ['女儿 的 病 好 了', '一 种 药 的 做法', '书 的 价格', '修 书 的 时间'], vi: 'Hỏi: Mẩu giấy viết gì? Con gái đã hạ sốt.' },
              { q: '男 的 对 年轻人 有 什么 要求 ？', o: ['能 静 下 心 来', '有 丰富 的 经验', '会 读 古代 汉语', '手 要 特别 巧'], vi: 'Hỏi: Chú ấy yêu cầu gì ở người trẻ? Ngồi yên được, lòng tĩnh lại được.' }
            ]),
            ...group({
              say: '男： 您 是 一 名 陪跑员|péipǎoyuán ， 能 给 大家 介绍 一下 这 是 做 什么 的 吗 ？/女： 简单 地 说 ， 就 是 陪 看不见 的 人 跑步 。 我们 两 个 人 手 里 握 着 同 一 根 短 绳 ， 我 用 它 告诉 对方 往 左 还是 往 右 ， 同时 用 语言 描述 前面 的 路 。/男： 刚 开始 做 的 时候 ， 最 大 的 困难 是 什么 ？/女： 是 我 太 紧张 。 第一 次 陪跑|péipǎo ， 我 不停 地 提醒 “ 小心 ” “ 慢 点儿 ” 。 跑 完 以后 ， 对方 笑 着 说 ： “ 你 能不能 跟 我 说说 ， 今天 的 天 是 什么 颜色 ？ ” 我 才 明白 ， 他 需要 的 不仅仅 是 安全 。/男： 后来 您 有 什么 改变 ？/女： 我 学会 了 描述 。 河边 的 花 开 了 ， 前面 有 只|zhī 小 狗 穿 着 黄色 的 雨衣 ， 我 都 会 告诉 他 。 说 着 说 着 ， 我 发现 自己 也 比 以前 看 得 更 仔细 了 。/男： 很多 人 说 您 是 在 做 好事 ， 您 怎么 看 ？/女： 我 不 太 喜欢 这个 说法 。 绳子 有 两 头 ， 其实 是 互相 带 着 往 前 跑 。',
              textVi: 'Chị là người chạy đồng hành, chị giới thiệu cho mọi người đó là làm gì được không? Nói đơn giản là chạy cùng người không nhìn thấy. Hai người cùng nắm một sợi dây ngắn, tôi dùng nó để báo cho bạn chạy rẽ trái hay phải, đồng thời dùng lời mô tả đường phía trước. / Lúc mới làm, khó khăn lớn nhất là gì? Là tôi quá căng thẳng. Lần đầu chạy cùng, tôi cứ nhắc mãi "cẩn thận", "chậm thôi". Chạy xong, anh ấy cười nói: "Chị kể cho tôi nghe hôm nay trời màu gì được không?" Tôi mới hiểu thứ anh cần không chỉ là an toàn. / Sau đó chị thay đổi thế nào? Tôi học cách miêu tả. Hoa bên sông nở rồi, phía trước có chú chó con mặc áo mưa vàng, tôi đều kể cho anh. Kể mãi, tôi nhận ra chính mình cũng nhìn kỹ hơn trước. / Nhiều người nói chị đang làm việc tốt, chị nghĩ sao? Tôi không thích cách nói đó lắm. Sợi dây có hai đầu, thật ra là hai người dắt nhau cùng chạy về phía trước.'
            }, [
              { q: '陪跑员|péipǎoyuán 用 短 绳 做 什么 ？', o: ['告诉 对方 方向', '测量 跑步 的 距离', '帮 对方 增加 力量', '防止 别人 靠近'], vi: 'Hỏi: Người chạy đồng hành dùng dây ngắn làm gì? Báo hướng trái, phải.' },
              { q: '第一 次 陪跑|péipǎo 时 ， 女 的 怎么样 ？', o: ['紧张 得 不停 提醒', '不 小心 受 了 伤', '跑 得 比 对方 慢', '一 句 话 都 没 说'], vi: 'Hỏi: Lần đầu chạy cùng, chị ấy thế nào? Căng thẳng, nhắc nhở không ngừng.' },
              { q: '后来 女 的 有 什么 变化 ？', o: ['更 注意 观察 周围', '不再 参加 跑步', '开始 学习 画画儿', '只 提醒 安全 问题'], vi: 'Hỏi: Về sau chị thay đổi thế nào? Học cách miêu tả và nhìn mọi thứ kỹ hơn.' },
              { q: '女 的 说 “ 绳子 有 两 头 ” 是 什么 意思 ？', o: ['两 个 人 互相 帮助', '绳子 应该 再 长|cháng 一点儿', '跑步 时 容易 走散|zǒusàn', '两 个 人 意见 不同'], vi: 'Hỏi: "Sợi dây có hai đầu" nghĩa là gì? Hai người giúp đỡ lẫn nhau.' }
            ]),
            ...group({
              say: '女： 欢迎 您 来 到 我们 的 节目 。 您 原来 是 工程师 ， 怎么 会 想到 去 录 大自然 的 声音 呢 ？/男： 有 一 段 时间 我 压力 很 大 ， 整夜 睡 不 着 。 后来 去 山 里 住 了 几 天 ， 听 着 雨声 居然 睡 了 十 个 小时 。 回来 以后 ， 我 就 买 了 设备 ， 想 把 那 种 声音 带 回 城市 。/女： 录 声音 听 起来 很 轻松 ， 是 这样 吗 ？/男： 大部分 时间 其实 是 在 等 。 为了 录 一 种 鸟|niǎo 的 叫声|jiàoshēng ， 我 在 树林 里 等 了 十一 天 。 而且 ， 现在 想 找 一 个 完全 没有 汽车 和 飞机 声音 的 地方 ， 越来越 难 了 。/女： 您 录 的 声音 都 用 在 什么 地方 ？/男： 一 部分 给 了 电影 公司 ， 一 部分 放在 网上 让 大家 免费 听 。 最 让 我 意外 的 是 ， 有 一 位 科学家 联系 我 ， 说 我 十 年 前 录 的 青蛙|qīngwā 叫声|jiàoshēng 非常 有 价值 ， 因为 那个 池塘|chítáng 现在 已经 没有 青蛙|qīngwā 了 。/女： 听 起来 有点儿 让 人 难过 。/男： 是 啊 。 所以 我 现在 常 说 ， 我 录 的 不 是 音乐 ， 是 证据 。 它 提醒 我们 ， 哪些 声音 正在 消失 。',
              textVi: 'Chào mừng anh đến với chương trình. Anh vốn là kỹ sư, sao lại nghĩ đến chuyện đi thu âm thanh thiên nhiên? Có một thời gian tôi áp lực lắm, thức trắng đêm. Sau tôi vào núi ở vài hôm, nghe tiếng mưa mà ngủ liền mười tiếng. Về rồi tôi mua thiết bị, muốn đem thứ âm thanh ấy về thành phố. / Thu âm nghe có vẻ nhẹ nhàng, có đúng vậy không? Phần lớn thời gian thật ra là chờ. Để thu tiếng hót một loài chim, tôi đợi trong rừng mười một ngày. Hơn nữa giờ muốn tìm nơi hoàn toàn không có tiếng ô tô, máy bay ngày càng khó. / Âm thanh anh thu được dùng ở đâu? Một phần đưa cho công ty điện ảnh, một phần để trên mạng cho mọi người nghe miễn phí. Bất ngờ nhất là có một nhà khoa học liên hệ, nói tiếng ếch tôi thu mười năm trước rất có giá trị, vì cái ao đó giờ không còn ếch nữa. / Nghe hơi buồn nhỉ. Vâng. Nên giờ tôi hay nói thứ tôi thu không phải âm nhạc mà là bằng chứng. Nó nhắc chúng ta những âm thanh nào đang biến mất.'
            }, [
              { q: '男 的 为什么 开始 录 大自然 的 声音 ？', o: ['雨声 让 他 睡 了 好觉|hǎojiào', '公司 派 他 去 的', '想 当 电影 导演', '朋友 送 他 一 套 设备'], vi: 'Hỏi: Vì sao anh bắt đầu thu âm thanh thiên nhiên? Tiếng mưa giúp anh ngủ ngon sau thời gian mất ngủ.' },
              { q: '男 的 认为 录 声音 的 工作 怎么样 ？', o: ['需要 长 时间 等待', '又 轻松 又 有趣', '在 城市 里 也 能 做', '必须 有 很多 助手'], vi: 'Hỏi: Anh thấy việc thu âm thế nào? Phần lớn là chờ đợi.' },
              { q: '科学家 为什么 看重 那 段 青蛙|qīngwā 的 声音 ？', o: ['那里 已经 没有 青蛙|qīngwā 了', '声音 录 得 特别 清楚', '那 种 青蛙|qīngwā 刚 被 发现', '电影 公司 想 买 它'], vi: 'Hỏi: Vì sao nhà khoa học coi trọng tiếng ếch đó? Cái ao ấy giờ không còn ếch.' },
              { q: '男 的 为什么 说 自己 录 的 是 “ 证据 ” ？', o: ['能 证明 哪些 声音 在 消失', '可以 在 法院 使用', '能 说明 他 去过 那里', '可以 保护 他 的 权利'], vi: 'Hỏi: Vì sao anh gọi đó là "bằng chứng"? Vì nó cho thấy những âm thanh đang mất đi.' }
            ])
          ]
        }
      ]
    },
    {
      key: 'read', name: 'Đọc', hanzi: '阅读', minutes: 40,
      parts: [
        {
          type: 'choice', kind: 'text', guide: 'Đọc đoạn văn, chọn từ điền vào chỗ trống',
          items: [
            ...cloze(
              '在 一 个 古老 的 村子 里 ， 有 一 座 三百 多 年 的 木桥 。 去年 夏天 ， 一 场 {突然} 的 大雨 把 桥 的 一 部分 冲 走 了 。 村民 们 并 没有 等 别人 来 帮忙 ， 而是 {主动} 组织 起来 ， 沿 着 河 去 寻找 被 冲 走 的 木头 。 他们 花 了 整整 八 天 ， 找回 了 九成|jiǔchéng 以上 的 {材料} 。 修 桥 的 师傅 说 ， 这 种 桥 没有 用 一 根 钉子|dīngzi ， 全 靠 木头 之间 的 连接 来 {支撑} ， 所以 只要 木头 还 在 ， 桥 就 能 “ 活 ” 过来 。 如今 ， 桥 重新 站 在 了 河 上 。 老人 们 坐 在 桥 上 喝茶 聊天儿 ， 仿佛 什么 都 没有 发生过 。 村民 们 用 行动 证明 了 ， 真正 {坚固} 的 不仅 是 桥 ， 还有 人心 。',
              'Trong một ngôi làng cổ có cây cầu gỗ hơn ba trăm năm tuổi. Mùa hè năm ngoái, một trận mưa lớn bất ngờ cuốn mất một phần cầu. Dân làng không đợi người khác đến giúp mà chủ động tổ chức, men theo sông tìm những khúc gỗ bị cuốn đi. Họ mất đúng tám ngày, tìm về hơn chín phần mười vật liệu. Người thợ sửa cầu nói loại cầu này không dùng một cái đinh nào, hoàn toàn dựa vào chỗ ghép giữa các thanh gỗ để chống đỡ, nên chỉ cần gỗ còn thì cầu "sống" lại được. Giờ cây cầu lại đứng trên sông. Các cụ ngồi trên cầu uống trà trò chuyện, như thể chưa có chuyện gì xảy ra. Dân làng đã dùng hành động chứng minh thứ thật sự vững chắc không chỉ là cầu mà còn là lòng người.',
              [
                { wrong: ['普及', '温和', '平凡'], vi: '突然的大雨: trận mưa lớn bất ngờ. 普及 là phổ cập, 温和 là ôn hòa, 平凡 là bình thường.' },
                { wrong: ['被迫', '偶然', '永远'], vi: '主动组织: chủ động đứng ra tổ chức, không đợi ai giúp. 被迫 là bị ép, 偶然 là tình cờ.' },
                { wrong: ['行李', '资料', '饮料'], vi: '材料: vật liệu của cây cầu. 资料 là tài liệu, dễ nhầm với 材料.' },
                { wrong: ['支配', '支付', '支出'], vi: '靠……来支撑: dựa vào … để chống đỡ. 支配 là chi phối, 支付 là chi trả, 支出 là chi ra.' },
                { wrong: ['灵活', '显著', '敏感'], vi: '坚固: vững chắc, dùng được cho cả cầu lẫn lòng người.' }
              ]
            ),
            ...cloze(
              '近年来 ， “ 数字 断食|duànshí ” 成 了 不少 人 周末 的 新 选择 。 参加 者|zhě 在 两 天 之内 不 看 手机 、 不 上网 ， 把 {注意力} 重新 放 回 现实 生活 。 有 人 去 爬山 ， 有 人 做饭 ， 还有 人 干脆 什么 都 不 做 。 一 位 参加 者|zhě 说 ， 刚 开始 的 几 个 小时 特别 {难受} ， 手 会 不自觉 地 去 摸 口袋 。 可 到了 第二 天 ， 她 竟然 一 口 气 读 完 了 一 本 小说 。/专家 {指出} ， 手机 本身 并 没有 错 ， 问题 在于 我们 使用 它 的 方式 。 频繁 地 查看 消息 会 {打断} 思考 ， 使 人 难以 深入 地 做 一 件 事 。 不过 ， 完全 离开 手机 也 不 {现实} 。 更 好 的 做法 是 ， 每天 留 出 一 小时 ， 把 手机 放 到 另 一 个 房间 。',
              'Mấy năm gần đây, "nhịn ăn kỹ thuật số" trở thành lựa chọn mới dịp cuối tuần của nhiều người. Người tham gia trong hai ngày không xem điện thoại, không lên mạng, đặt sự chú ý trở lại đời sống thực. Có người đi leo núi, có người nấu ăn, có người dứt khoát không làm gì cả. Một người tham gia nói mấy tiếng đầu đặc biệt khó chịu, tay cứ vô thức sờ túi. Nhưng đến ngày thứ hai, cô đọc một mạch hết cả cuốn tiểu thuyết. / Chuyên gia chỉ ra rằng bản thân điện thoại không có lỗi, vấn đề ở cách ta dùng nó. Xem tin nhắn liên tục làm đứt mạch suy nghĩ, khiến người ta khó đi sâu vào một việc. Nhưng rời hẳn điện thoại cũng không thực tế. Cách tốt hơn là mỗi ngày dành ra một tiếng, để điện thoại sang phòng khác.',
              [
                { wrong: ['记忆力', '影响力', '想象力'], vi: '把注意力放回现实生活: đặt sự chú ý trở lại đời sống thực.' },
                { wrong: ['难得', '难忘', '难免'], vi: '难受: khó chịu. 难得 là hiếm có, 难忘 là khó quên, 难免 là khó tránh khỏi.' },
                { wrong: ['指挥', '指定', '指责'], vi: '专家指出: chuyên gia chỉ ra. 指挥 là chỉ huy, 指定 là chỉ định, 指责 là chỉ trích.' },
                { wrong: ['打扮', '打败', '打击'], vi: '打断思考: cắt ngang mạch suy nghĩ. 打扮 là trang điểm, 打败 là đánh bại, 打击 là đả kích.' },
                { wrong: ['真实', '实惠', '结实'], vi: '不现实: không thực tế. 真实 là chân thật, 实惠 là có lợi, 结实 là chắc chắn.' }
              ]
            )
          ]
        },
        {
          type: 'pool', kind: 'text', guide: 'Chọn câu điền vào chỗ trống. Có một câu thừa', extra: '所以 他 把 所有 的 树 都 卖掉 了',
          items: cloze(
            '在 西北 的 一 片 沙漠 边上 ， 住 着 一 位 叫 马青山 的 老人 。 三十 年 前 ， 这里 一 刮 大风 ， {连 对面 的 人 都 看 不 清楚} 。 年轻人 一 个 接 一 个 地 离开 了 ， 马青山 却 决定 留 下来 种|zhòng 树 。/头 一 年 ， 他 种|zhòng 了 五百 棵 ， {第二 年 春天 只 活 了 十几 棵} 。 邻居 都 劝 他 放弃 ， 他 却 说 ： “ 能 活 十几 棵 ， 就 说明 这里 能 活 树 。 ” 为了 找到 原因 ， 他 坐 了 两 天 的 车 去 请教 专家 ， 这 才 知道 ， {问题 不 在 树 ， 而 在 种|zhòng 的 方法} 。 从 那 以后 ， 他 先 用 草 把 沙子 固定 住 ， 再 在 中间 种|zhòng 树 。/三十 年 过去 ， 当年 的 沙地 变 成 了 一 片 树林 。 {鸟儿 回来 了 ， 离开 的 人 也 回来 了} 。 现在 ， 村 里 种|zhòng 起 了 苹果树|píngguǒshù ， 每 到 秋天 ， 就 有 不少 游客 来 摘|zhāi 苹果 。 有 人 问 马青山 ， 种|zhòng 了 这么 多 树 ， 最 喜欢 哪 一 棵 。 他 想 了 想 ， 说 ： “ {最 早 活 下来 的 那 十几 棵} 。 没有 它们 ， 就 没有 后面 的 一切 。 ”',
            'Bên rìa một sa mạc ở vùng Tây Bắc có ông lão tên Mã Thanh Sơn. Ba mươi năm trước, ở đây hễ nổi gió lớn thì đến người đối diện cũng không nhìn rõ. Người trẻ lần lượt bỏ đi, ông lại quyết định ở lại trồng cây. / Năm đầu ông trồng năm trăm cây, mùa xuân năm sau chỉ sống được mười mấy cây. Hàng xóm đều khuyên bỏ cuộc, ông lại nói: "Sống được mười mấy cây tức là chỗ này cây sống được." Để tìm nguyên nhân, ông đi xe hai ngày đến hỏi chuyên gia, mới biết vấn đề không ở cây mà ở cách trồng. Từ đó, ông dùng cỏ giữ cát lại trước rồi mới trồng cây ở giữa. / Ba mươi năm trôi qua, bãi cát năm xưa thành rừng cây. Chim về rồi, những người ra đi cũng về. Giờ làng trồng táo, cứ đến mùa thu lại có nhiều du khách tới hái táo. Có người hỏi ông trồng nhiều cây thế thì thích cây nào nhất. Ông nghĩ một lát rồi nói: "Mười mấy cây sống được đầu tiên. Không có chúng thì không có tất cả những gì về sau."',
            [
              { vi: 'Sau "一刮大风" cần một câu tả gió cát mù mịt: đến người đối diện cũng không nhìn rõ.' },
              { vi: 'Câu sau có "能活十几棵" nên chỗ này nói chỉ sống mười mấy cây.' },
              { vi: '"这才知道" dẫn tới nguyên nhân, và câu sau nói ông đổi cách trồng.' },
              { vi: 'Câu này kể thay đổi khi sa mạc thành rừng, nối với việc làng trồng táo, đón khách.' },
              { vi: 'Ông trả lời câu hỏi thích cây nào nhất. Câu thừa là "nên ông bán hết cây", trái với cả bài.' }
            ]
          )
        },
        {
          type: 'pool', kind: 'text', same: true, guide: 'Chọn câu điền vào chỗ trống. Có một câu thừa', extra: '茶叶 的 价格 一年 比 一年 高',
          items: cloze(
            '唐代|Tángdài 以前 ， 人们 喝茶 的 方法 和 现在 很 不 一样 。 那时候 ， {茶 更 像 是 一 种 汤} ： 人们 把 茶叶 和 葱 、 姜|jiāng 、 盐 放在 一起 煮 ， 连 汤 带 叶 一起 吃 下去 。/后来 ， 一 位 叫 陆羽 的 人 改变 了 这 一切 。 他 走 了 许多 地方 ， {向 种|zhòng 茶 的 农民 请教} ， 把 看到 的 、 听到 的 都 记录 下来 ， 写 成 了 世界 上 第一 部 关于 茶 的 专门 著作 。 他 认为 ， 在 茶 里 加 太多 别的 东西 ， {就 尝 不 出 茶 本来 的 味道} ， 简直 是 浪费 。 他 还 强调 ， {除了 茶叶 本身 以外} ， 煮 茶 用 的 水 也 非常 重要 ， 山 里 的 水 最好 ， 江 里 的 水 其次 。/到了 明代|Míngdài ， 用 热水 直接 泡 茶 的 方法 流行 起来 ， {这 种 简单 的 方式 一直 保留 到 今天} 。 如今 ， 人们 泡 上 一 杯 茶 只 需要 几 分钟 ， 却 很 少 有 人 想到 ， 这 杯 茶 走 了 一千 多 年 的 路 。',
            'Trước thời Đường, cách người ta uống trà rất khác bây giờ. Hồi đó, trà giống một món canh hơn: người ta nấu lá trà cùng hành, gừng, muối, ăn cả nước lẫn lá. / Về sau, một người tên Lục Vũ đã thay đổi tất cả. Ông đi nhiều nơi, hỏi han nông dân trồng trà, ghi lại những gì thấy và nghe, viết thành tác phẩm chuyên về trà đầu tiên trên thế giới. Ông cho rằng cho quá nhiều thứ khác vào trà thì không nếm ra được vị vốn có của trà, đúng là lãng phí. Ông còn nhấn mạnh, ngoài bản thân lá trà, nước nấu trà cũng rất quan trọng, nước trong núi tốt nhất, nước sông thứ nhì. / Đến thời Minh, cách pha trà trực tiếp bằng nước nóng trở nên phổ biến, lối pha đơn giản này giữ đến ngày nay. Bây giờ người ta pha một chén trà chỉ mất vài phút, nhưng ít ai nghĩ rằng chén trà ấy đã đi con đường hơn một nghìn năm.',
            [
              { vi: 'Sau dấu hai chấm là cách nấu trà với hành, gừng, muối, nên trà giống một món canh.' },
              { vi: 'Vế sau "把看到的、听到的都记录下来" cho biết ông đi hỏi nông dân trồng trà.' },
              { vi: 'Cho quá nhiều thứ khác thì không nếm ra vị trà.' },
              { vi: 'Cấu trúc 除了……以外，……也: ngoài lá trà thì nước cũng quan trọng.' },
              { vi: '"如今" ở câu sau nối với việc cách pha này giữ đến nay. Câu thừa nói về giá trà, cả bài không nhắc tới giá.' }
            ]
          )
        },
        {
          type: 'choice', kind: 'text', guide: 'Đọc bài, trả lời câu hỏi có dấu ★',
          items: [
            ...group({
              text: '半夜 两 点 ， 孙晓峰 躺 在 一 辆 汽车 下面 ， 一 动 也 不 动 。 他 不 是 在 修 车 ， 而是 在 等 一 只|zhī 猫 。/孙晓峰 的 职业 是 帮 人 寻找 走失|zǒushī 的 宠物 。 他 原来 当 过|guo 八 年 消防员 ， 因为 受伤 才 离开 了 队伍 。 一 次 偶然 的 机会 ， 他 帮 邻居 找回 了 丢 了 五 天 的 猫 ， 邻居 抱 着 猫 哭 得 说 不 出 话 来 。 从 那 时 起 ， 他 就 把 这 件 事 当成 了 工作 。/很多 人 以为 找 猫 靠 的 是 运气 ， 孙晓峰 却 说 ， 靠 的 是 观察 。 猫 害怕 的 时候 ， 一般 不 会 跑 远 ， 往往 就 躲 在 离 家 一百 米 以内 的 地方 。 他 会 先 看 地上 的 脚印 和 墙角 的 毛 ， 再 画 出 一 张 “ 活动 地图 ” ， 然后 在 关键 位置 装上 摄像机 。 主人 着急 地 到处 喊 名字 ， 反而 会 让 猫 躲 得 更 深 。/五 年 来 ， 他 接到 过|guo 近 千 次 请求 ， 找到 了 其中 的 七成|qīchéng 。 找 不 到 的 时候 ， 他 从来 不 收费 。 “ 有 人 觉得 为 一 只|zhī 猫 花 这么 大 力气 不 值得 ， ” 孙晓峰 说 ， “ 可是 对 一些 独居 老人 来说 ， 那 是 家 里 唯一 会 等 他们 回来 的 家人 。 ”',
              textVi: 'Hai giờ sáng, Tôn Hiểu Phong nằm dưới gầm một chiếc ô tô, bất động. Anh không sửa xe mà đang đợi một con mèo. / Nghề của anh là tìm thú cưng đi lạc. Anh từng làm lính cứu hỏa tám năm, vì bị thương mới rời đội. Một lần tình cờ, anh giúp hàng xóm tìm lại con mèo mất năm ngày, người hàng xóm ôm mèo khóc không nói nên lời. Từ đó anh lấy việc này làm nghề. / Nhiều người tưởng tìm mèo là nhờ may mắn, anh lại nói là nhờ quan sát. Mèo bị hoảng sợ thường không chạy xa, hay trốn trong phạm vi một trăm mét quanh nhà. Anh xem dấu chân dưới đất và lông ở góc tường trước, rồi vẽ một "bản đồ hoạt động", sau đó lắp camera ở vị trí then chốt. Chủ sốt ruột gọi tên khắp nơi lại khiến mèo trốn kỹ hơn. / Năm năm qua anh nhận gần nghìn lần nhờ giúp, tìm được bảy phần mười. Không tìm được thì anh không bao giờ lấy tiền. "Có người thấy tốn công thế vì một con mèo là không đáng," anh nói, "nhưng với một số người già sống một mình, đó là người nhà duy nhất đợi họ trở về."'
            }, [
              { q: '孙晓峰 为什么 开始 做 这 份 工作 ？', o: ['帮 邻居 找回 猫 后 受到 感动', '一直 梦想 照顾 动物', '消防 队伍 派 他 去 做', '自己 的 猫 曾经 走失|zǒushī'], vi: 'Hỏi: Vì sao anh bắt đầu nghề này? Vì lần giúp hàng xóm tìm mèo, thấy người ta khóc vì mừng.' },
              { q: '关于 害怕 时 的 猫 ， 可以 知道 ：', o: ['一般 躲 在 家 附近', '会 自己 找 路 回家', '听到 主人 喊 就 出来', '喜欢 跑到 很 远 的 地方'], vi: 'Hỏi: Mèo hoảng sợ thường thế nào? Trốn trong vòng một trăm mét quanh nhà.' },
              { q: '第三 段 主要 讲 的 是 ：', o: ['找 猫 的 方法', '养 猫 的 好处', '猫 的 生活 习惯', '摄像机 的 作用'], vi: 'Hỏi: Đoạn ba chủ yếu nói gì? Cách tìm mèo của anh.' },
              { q: '孙晓峰 最后 的 话 是 想 说明 ：', o: ['宠物 对 主人 十分 重要', '老人 不 应该 独自 居住', '找 猫 的 费用 太 高', '猫 比 家人 更 可靠'], vi: 'Hỏi: Lời cuối của anh muốn nói gì? Thú cưng rất quan trọng với chủ, nhất là người già neo đơn.' }
            ]),
            ...group({
              text: '如果 要 在 海洋 里 选 一 位 “ 最 神秘 的 居民 ” ， 章鱼|zhāngyú 一定 榜上有名|bǎngshàng-yǒumíng 。 它 有 三 颗 心脏 ， 血 是 蓝色 的 ， 八 条 腕足|wànzú 不仅 灵活 ， 还 能 “ 自己 思考 ” 。/人 的 神经 细胞 主要 集中 在 大脑 ， 而 章鱼|zhāngyú 约 三分之二 的 神经 细胞 分布 在 腕足|wànzú 上 。 也就是说 ， 大脑 只 需要 下达 “ 去 找 吃 的 ” 这样 的 命令 ， 至于 怎么 摸 、 怎么 抓 ， 腕足|wànzú 自己 就 能 决定 。/章鱼|zhāngyú 还 是 有名 的 “ 变色 ” 高手 。 它 的 皮肤 能 在 不 到 一 秒 的 时间 里 改变 颜色 ， 有的 种类 甚至 能 模仿 海底 石头 的 形状 ， 让 敌人 从 身边 游过 都 发现 不 了 。 要是 真的 被 发现 ， 它 就 喷|pēn 出 黑色 的 墨汁|mòzhī ， 等 对方 看 不 清 时 迅速 逃走 。/在 实验室 里 ， 章鱼|zhāngyú 学会 了 打开 瓶盖 ， 能 记住 走 迷宫|mígōng 的 路线 ， 还 会 在 人 不 注意 时 偷偷 跑出 水池 。 遗憾 的 是 ， 这么 聪明 的 动物 活 的 时间 却 很 短 ， 大多数 只 有 一|yī 到 两 年 。 有 科学家 说 ： 要是 章鱼|zhāngyú 能 活 得 再 久 一点儿 ， 并且 能 把 经验 教|jiāo 给 孩子 ， 真 不 知道 海底 会 变成 什么 样子 。',
              textVi: 'Nếu phải chọn "cư dân bí ẩn nhất" dưới biển, bạch tuộc chắc chắn có tên. Nó có ba quả tim, máu màu xanh lam, tám xúc tu không chỉ linh hoạt mà còn biết "tự suy nghĩ". / Tế bào thần kinh của người chủ yếu tập trung ở não, còn khoảng hai phần ba tế bào thần kinh của bạch tuộc nằm ở xúc tu. Nghĩa là não chỉ cần ra lệnh kiểu "đi tìm đồ ăn", còn sờ thế nào, bắt ra sao thì xúc tu tự quyết được. / Bạch tuộc còn là cao thủ "đổi màu" nổi tiếng. Da nó đổi màu trong chưa đầy một giây, có loài thậm chí bắt chước được hình dạng đá dưới đáy biển, kẻ thù bơi ngang cũng không nhận ra. Nếu bị phát hiện thật, nó phun mực đen rồi nhân lúc đối phương không nhìn rõ mà chạy trốn. / Trong phòng thí nghiệm, bạch tuộc học được cách vặn mở nắp chai, nhớ đường đi trong mê cung, còn biết nhân lúc người ta không để ý mà lẻn ra khỏi bể. Đáng tiếc con vật thông minh thế mà tuổi thọ lại ngắn, phần lớn chỉ sống một đến hai năm. Có nhà khoa học nói: giá như bạch tuộc sống lâu hơn chút nữa và dạy được kinh nghiệm cho con, thật không biết đáy biển sẽ thành thế nào.'
            }, [
              { q: '章鱼|zhāngyú 的 腕足|wànzú 有 什么 特别 之 处 ？', o: ['有 大量 的 神经 细胞', '里面 有 三 颗 心脏', '断 了 不 能 再 长|zhǎng', '颜色 永远 是 蓝 的'], vi: 'Hỏi: Xúc tu bạch tuộc có gì đặc biệt? Chứa khoảng hai phần ba tế bào thần kinh.' },
              { q: '第三 段 主要 介绍 了 章鱼|zhāngyú ：', o: ['保护 自己 的 方法', '寻找 食物 的 过程', '和 石头 的 区别', '生活 的 环境'], vi: 'Hỏi: Đoạn ba giới thiệu gì? Cách tự vệ: đổi màu, giả hình đá, phun mực.' },
              { q: '在 实验室 里 ， 章鱼|zhāngyú 能够 ：', o: ['打开 瓶盖', '教|jiāo 孩子 走 路', '改变 水 的 温度', '认出 科学家'], vi: 'Hỏi: Trong phòng thí nghiệm bạch tuộc làm được gì? Vặn mở nắp chai.' },
              { q: '科学家 感到 遗憾 的 是 ：', o: ['章鱼|zhāngyú 活 得 太 短', '章鱼|zhāngyú 的 数量 太 少', '章鱼|zhāngyú 不 愿意 学习', '章鱼|zhāngyú 很 难 被 抓住'], vi: 'Hỏi: Điều gì đáng tiếc? Tuổi thọ của chúng quá ngắn.' }
            ]),
            ...group({
              text: '晚上 七 点 半 ， 写字楼 的 灯 一 个 接 一 个 地 关 了 ， 附近 的 文化馆|wénhuàguǎn 却 热闹 起来 。 一 间 教室 里 ， 二十 几 个 年轻人 正在 学 做 陶器|táoqì ； 隔壁 传来 阵阵 鼓声 ； 楼上 ， 还 有 人 在 练习 书法 。 这 就 是 近几年 重新 流行 起来 的 夜校|yèxiào 。/在 父母 那 一 代 人 的 记忆 里 ， 上 夜校|yèxiào 是 为了 拿 学历 、 换 工作 。 今天 的 年轻人 走进 夜校|yèxiào ， 却 很 少 有 人 抱 着 这样 的 目的 。 做 软件 设计 的 小 吴|Wú 说 ： “ 白天 我 做 的 每 件 事 都 要 讲 效率 、 看 结果 ， 只有 在 这里 ， 我 可以 放心 地 把 一 个 碗 做 坏 。 ”/除了 放松 ， 夜校|yèxiào 还 满足 了 年轻人 交往 的 需求 。 在 大城市 里 ， 同事 之间 往往 只 谈 工作 ， 邻居 之间 甚至 不 知道 彼此 的 姓名 。 而 在 课堂 上 ， 大家 因为 共同 的 兴趣 坐 到 了 一起 ， 自然 就 有 话 可 聊 。/当然 ， 夜校|yèxiào 的 发展 也 面临 不少 问题 。 热门 课程 常常 几 分钟 就 被 抢 光 ， 优秀 的 老师 却 不 容易 找 。 有 专家 建议 ， 可以 利用 学校 晚上 空|kòng 着 的 教室 ， 并 邀请 有 特长 的 居民 来 当 老师 ， 让 更 多 人 有 机会 在 下班 以后 ， 再 当 一 回 学生 。',
              textVi: 'Bảy rưỡi tối, đèn các tòa văn phòng lần lượt tắt, nhà văn hóa gần đó lại nhộn nhịp lên. Trong một phòng học, hơn hai chục người trẻ đang học làm gốm; phòng bên vọng ra từng hồi trống; trên lầu còn có người tập thư pháp. Đó là lớp học buổi tối, mấy năm nay thịnh hành trở lại. / Trong ký ức thế hệ cha mẹ, học buổi tối là để lấy bằng, đổi việc. Người trẻ hôm nay đến lớp ít ai mang mục đích đó. Tiểu Ngô làm thiết kế phần mềm nói: "Ban ngày việc gì tôi làm cũng phải tính hiệu suất, nhìn kết quả, chỉ ở đây tôi mới có thể thanh thản làm hỏng một cái bát." / Ngoài thư giãn, lớp tối còn đáp ứng nhu cầu giao tiếp của người trẻ. Ở thành phố lớn, đồng nghiệp thường chỉ nói chuyện công việc, hàng xóm thậm chí không biết tên nhau. Còn trên lớp, mọi người ngồi lại vì sở thích chung, tự nhiên có chuyện để nói. / Tất nhiên lớp tối cũng gặp không ít vấn đề. Khóa được ưa thích thường vài phút là hết chỗ, mà thầy giỏi thì khó tìm. Có chuyên gia đề nghị tận dụng phòng học để trống buổi tối của các trường, mời cư dân có tay nghề đến dạy, để nhiều người hơn có cơ hội tan làm rồi lại được làm học trò một lần nữa.'
            }, [
              { q: '父母 那 一 代 人 上 夜校|yèxiào 主要 是 为了 ：', o: ['取得 学历', '认识 朋友', '学习 陶器|táoqì', '放松 心情'], vi: 'Hỏi: Thế hệ cha mẹ học buổi tối để làm gì? Lấy bằng, đổi việc.' },
              { q: '小 吴|Wú 的 话 是 什么 意思 ？', o: ['在 夜校|yèxiào 不必 追求 结果', '他 做 碗 的 技术 很 差', '他 对 白天 的 工作 很 满意', '夜校|yèxiào 的 课程 效率 很 低'], vi: 'Hỏi: Lời Tiểu Ngô có ý gì? Ở lớp tối không cần chạy theo kết quả nên thấy nhẹ nhõm.' },
              { q: '根据 第三 段 ， 夜校|yèxiào 可以 帮助 年轻人 ：', o: ['扩大 交往 范围', '找到 更 好 的 工作', '提高 工作 效率', '了解 邻居 的 姓名'], vi: 'Hỏi: Theo đoạn ba, lớp tối giúp gì? Mở rộng giao tiếp.' },
              { q: '专家 建议 ：', o: ['利用 学校 的 空 教室', '提高 热门 课程 的 价格', '减少 上课 的 人数', '只 请 大学 教授 上课'], vi: 'Hỏi: Chuyên gia đề nghị gì? Tận dụng phòng học trống buổi tối và mời cư dân có tay nghề đến dạy.' }
            ]),
            ...group({
              text: '没有 电 的 古代 ， 人们 夏天 能 喝到 冰 的 饮料 吗 ？ 答案 是 肯定 的 。/早 在 两千 多 年 前 ， 就 有 专门 负责 管理 冰 的 官员 。 每 到 冬天 最 冷 的 时候 ， 工人 们 从 河 里 切 下 大块 大块 的 冰 ， 运到 地下 的 仓库 里 ， 用 草 等 材料 盖 好 ， 一直 保存 到 夏天 。 由于 总 有 一 部分 会 化掉 ， 所以 存 的 冰 往往 是 需要 量 的 好几 倍 。/那时 还 出现 了 古代 的 “ 冰箱 ” ， 叫 作 冰鉴|bīngjiàn 。 它 由 里外 两 层 组成 ， 里面 放 酒 或者 食物 ， 两 层 之间 放 冰 。 今天 我们 还 能 在 博物馆 里 看到 两千 多 年 前 的 青铜|qīngtóng 冰鉴|bīngjiàn ， 其 设计 之 巧妙 ， 让 人 吃惊 。/不过 ， 在 很 长 一 段 时间 里 ， 夏天 用 冰 只是 少数 人 的 享受 。 到了 宋代|Sòngdài ， 城市 商业 发达 起来 ， 街头 才 出现 了 卖 冷饮|lěngyǐn 的 小店 ， 普通 百姓 花 上 几 个 钱 ， 也 能 尝到 一 碗 冰凉 的 甜水 。/从 地下 仓库 到 每 家 每 户 的 冰箱 ， 冰 走进 普通 人 的 生活 用 了 上千 年 。 下次 打开 冰箱 拿 饮料 的 时候 ， 可以 想 一 想 ： 你 手 里 的 这 份 凉爽|liángshuǎng ， 曾经 是 多么 难得 。',
              textVi: 'Thời xưa không có điện, mùa hè người ta có được uống đồ lạnh không? Câu trả lời là có. / Từ hơn hai nghìn năm trước đã có quan chuyên quản lý băng. Mỗi khi đến lúc lạnh nhất mùa đông, thợ cắt từng tảng băng lớn dưới sông, chuyển vào kho dưới lòng đất, phủ kín bằng cỏ và các vật liệu khác, giữ mãi đến mùa hè. Vì luôn có một phần bị tan nên lượng băng trữ thường gấp mấy lần lượng cần dùng. / Thời đó còn có cả "tủ lạnh" cổ đại gọi là băng giám. Nó gồm hai lớp trong ngoài, bên trong đặt rượu hoặc thức ăn, giữa hai lớp để băng. Ngày nay ta vẫn thấy được trong bảo tàng chiếc băng giám bằng đồng hơn hai nghìn năm trước, thiết kế khéo léo khiến người ta kinh ngạc. / Tuy nhiên suốt một thời gian dài, dùng băng mùa hè chỉ là thú hưởng thụ của số ít người. Đến thời Tống, thương nghiệp thành thị phát triển, trên phố mới xuất hiện tiệm nhỏ bán đồ uống lạnh, dân thường bỏ ra vài đồng cũng được nếm một bát nước ngọt mát lạnh. / Từ kho dưới đất đến tủ lạnh của mọi nhà, băng mất cả nghìn năm mới bước vào đời sống người bình thường. Lần sau mở tủ lạnh lấy đồ uống, hãy thử nghĩ: chút mát lành trong tay bạn từng hiếm có đến nhường nào.'
            }, [
              { q: '古人 为什么 要 存 比 需要 更 多 的 冰 ？', o: ['一 部分 冰 会 化掉', '冰 可以 卖 高 价', '冬天 太 长 了', '仓库 特别 大'], vi: 'Hỏi: Vì sao phải trữ nhiều hơn cần dùng? Vì luôn có phần bị tan.' },
              { q: '关于 冰鉴|bīngjiàn ， 下列 哪 项 正确 ？', o: ['两 层 之间 放 冰', '是 用 木头 做 的', '只 能 放 食物', '到 宋代|Sòngdài 才 出现'], vi: 'Hỏi: Câu nào đúng về băng giám? Băng để giữa hai lớp; nó bằng đồng và có từ hơn hai nghìn năm trước.' },
              { q: '宋代|Sòngdài 有 什么 变化 ？', o: ['普通 人 也 能 吃到 冷饮|lěngyǐn', '出现 了 管理 冰 的 官员', '人们 不再 使用 冰', '冰 的 价格 越来越 高'], vi: 'Hỏi: Thời Tống có gì thay đổi? Dân thường cũng mua được đồ uống lạnh trên phố.' },
              { q: '最 适合 做 上文 题目 的 是 ：', o: ['古人 夏天 的 冰', '冰箱 的 工作 原理', '怎样 做 冷饮|lěngyǐn', '宋代|Sòngdài 的 城市 生活'], vi: 'Hỏi: Tiêu đề hợp nhất? "Băng mùa hè của người xưa"; các tiêu đề khác không nói hết cả bài.' }
            ]),
            ...group({
              text: '在 离 北极 不 远 的 一 个 岛屿|dǎoyǔ 上 ， 有 一 座 特殊 的 “ 银行 ” 。 它 建 在 山体 内部 ， 里面 没有 一 分 钱 ， 却 保存 着 全 人类 的 财富 —— 来自 世界 各地 的 一百 多 万 份 种子 。/为什么 要 把 种子 存 起来 ？ 我们 今天 吃 的 粮食 ， 种类 其实 越来越 少 。 一旦 出现 新 的 病虫害|bìngchónghài 或者 极端 天气 ， 某 种 植物 就 可能 大量 死亡 。 如果 保留 了 足够 多 的 种子 ， 科学家 就 能 从中 找到 更 能 适应 环境 的 品种 。/之所以 选 在 那里 ， 是 因为 当地 常年 寒冷 ， 地下 的 土 全 年 不 化 ， 即使 停电 ， 种子 也 能 长期 处于 低温 状态 。 而且 ， 那里 远离 战争 ， 发生 地震 的 可能性 也 很 小 。/这 座 “ 银行 ” 于 二〇〇八|èr-líng-líng-bā 年 开始 使用 。 按照 规定 ， 谁 存 的 种子 归 谁 所有 ， 别人 无权 取走 。 七 年 后 ， 第一 位 “ 取款人|qǔkuǎnrén ” 来 了 。 一 个 位于 中东 的 研究 机构 因为 战争 失去 了 自己 的 种子库|zhǒngzikù ， 他们 取回 以前 存 下 的 种子 ， 在 别的 国家 重新 种植 ， 后来 又 把 新 收获 的 种子 送 了 回来 。/有 人 把 这里 叫 作 “ 世界 末日|mòrì 仓库 ” ， 可 工作 人员 更 愿意 把 它 看成 一 份 希望 。 毕竟 ， 只有 相信 有 明天 的 人 ， 才 会 把 种子 留 下来 。',
              textVi: 'Trên một hòn đảo cách Bắc Cực không xa có một "ngân hàng" đặc biệt. Nó xây trong lòng núi, bên trong không có một đồng tiền nào nhưng cất giữ của cải của cả loài người: hơn một triệu mẫu hạt giống từ khắp thế giới. / Vì sao phải cất hạt giống? Các loại lương thực ta ăn ngày nay thật ra ngày càng ít. Một khi có sâu bệnh mới hoặc thời tiết cực đoan, một loại cây trồng có thể chết hàng loạt. Nếu giữ lại đủ nhiều hạt giống, các nhà khoa học có thể tìm trong đó giống thích nghi tốt hơn. / Sở dĩ chọn nơi đó là vì ở đấy lạnh quanh năm, đất dưới sâu không bao giờ tan băng, dù mất điện hạt giống vẫn được giữ ở nhiệt độ thấp lâu dài. Hơn nữa nơi đó xa chiến tranh, khả năng động đất cũng rất nhỏ. / "Ngân hàng" này bắt đầu hoạt động năm 2008. Theo quy định, ai gửi hạt giống thì hạt giống thuộc về người đó, người khác không có quyền lấy. Bảy năm sau, "người rút tiền" đầu tiên đến. Một viện nghiên cứu ở Trung Đông vì chiến tranh mà mất kho giống của mình, họ lấy lại số hạt đã gửi, trồng lại ở nước khác, sau đó gửi trả hạt mới thu hoạch. / Có người gọi nơi này là "kho ngày tận thế", nhưng nhân viên thích xem nó là một niềm hy vọng hơn. Suy cho cùng, chỉ người tin có ngày mai mới giữ lại hạt giống.'
            }, [
              { q: '保存 种子 是 为了 ：', o: ['应对 植物 大量 死亡', '卖给 需要 的 国家', '减少 粮食 的 种类', '研究 北极 的 植物'], vi: 'Hỏi: Giữ hạt giống để làm gì? Phòng khi cây trồng chết hàng loạt vì sâu bệnh hay thời tiết.' },
              { q: '第三 段 主要 说明 ：', o: ['选择 那个 地方 的 原因', '种子 是 怎样 运到 的', '低温 对 种子 的 坏处', '当地 居民 的 生活'], vi: 'Hỏi: Đoạn ba chủ yếu nói gì? Lý do chọn nơi đó.' },
              { q: '关于 “ 第一 位 取款人|qǔkuǎnrén ” ， 可以 知道 ：', o: ['取走 的 是 自己 存 的 种子', '没有 送 回 任何 种子', '从 银行 借 了 一 笔 钱', '是 当地 的 一 位 农民'], vi: 'Hỏi: "Người rút tiền đầu tiên" thế nào? Là viện nghiên cứu lấy lại chính hạt giống mình đã gửi, sau còn gửi hạt mới trở lại.' },
              { q: '在 工作 人员 看来 ， 这 座 “ 银行 ” 代表 着 ：', o: ['对 未来 的 希望', '世界 的 末日|mòrì', '战争 的 教训', '巨大 的 财富 压力'], vi: 'Hỏi: Với nhân viên, "ngân hàng" này tượng trưng cho gì? Niềm hy vọng vào tương lai.' }
            ])
          ]
        }
      ]
    },
    {
      key: 'write', name: 'Viết', hanzi: '写作', minutes: 45,
      parts: [
        {
          type: 'essay', guide: 'Viết văn bản theo yêu cầu, ít nhất 150 chữ', min: 150,
          items: [
            {
              text: '你 参加 的 读书 俱乐部|jùlèbù 下 个 月 要 举办 一 次 户外 活动 ， 由 你 负责 通知 大家 。 通知 的 内容 包括 活动 的 时间 、 地点 、 安排 ， 以及 参加 者|zhě 需要 注意 的 问题 。 请 根据 要求 ， 写 一 份 通知 ， 字数 不 少于 一百 五十 字 。',
              a: ['通知', '各位 朋友 ：', '为了 让 大家 在 轻松 的 环境 中 交流 读书 体会 ， 我们 俱乐部|jùlèbù 决定 于 五月 十 日 （ 星期六 ） 举办 一 次 户外 读书 活动 。', '活动 地点 在 东湖|Dōnghú 公园 。 请 大家 上午 九 点 在 公园 南门 集合 。 上午 每 人 用 三 分钟 介绍 一 本 自己 喜欢 的 书 ， 中午 一起 吃 午餐 ， 下午 自由 交流 ， 三 点 左右 结束 。', '参加 活动 的 朋友 请 注意 以下 几 点 ： 第一 ， 请 带 一 本 愿意 和 别人 交换 的 书 ； 第二 ， 午餐 和 水 请 自己 准备 ； 第三 ， 请 爱护 公园 环境 ， 离开 时 把 垃圾 带走 。 如果 当天 下雨 ， 活动 将 推迟 一 周 举行 。', '想 参加 的 朋友 ， 请 在 五月 五 日 以前 向 我 报名 。 期待 与 您 见面 ！', '晨光|Chénguāng 读书 俱乐部|jùlèbù', '四月 二十 日'],
              vi: 'Đề: Câu lạc bộ đọc sách của bạn tháng sau tổ chức hoạt động ngoài trời, bạn phụ trách thông báo. Nội dung gồm thời gian, địa điểm, sắp xếp và những điều cần lưu ý, không dưới 150 chữ. Thông báo nên có: tiêu đề 通知, lời gọi, nội dung chính, tên đơn vị và ngày ở cuối. Bài mẫu: Các bạn đọc thân mến, để mọi người trao đổi cảm nhận trong không khí thoải mái, câu lạc bộ quyết định tổ chức buổi đọc sách ngoài trời thứ Bảy ngày 10 tháng 5 tại công viên Đông Hồ. Chín giờ sáng tập trung ở cổng nam. Buổi sáng mỗi người dùng ba phút giới thiệu một quyển sách yêu thích, trưa cùng ăn, chiều trò chuyện tự do, khoảng ba giờ kết thúc. Lưu ý: mang một quyển sách muốn trao đổi; tự chuẩn bị bữa trưa và nước uống; giữ gìn môi trường, mang rác về. Nếu trời mưa thì dời lại một tuần. Ai muốn tham gia xin đăng ký với tôi trước ngày 5 tháng 5. Mong được gặp các bạn! Câu lạc bộ đọc sách Thần Quang, ngày 20 tháng 4.'
            }
          ]
        },
        {
          type: 'essay', guide: 'Viết bài nêu quan điểm, ít nhất 300 chữ', min: 300,
          items: [
            {
              text: '有 人 认为 ， 年轻人 应该 趁 年轻 去 大城市 闯|chuǎng 一 闯|chuǎng ； 也 有 人 认为 ， 在 小城市 生活 压力 小 ， 更 容易 幸福 。 你 赞成 哪 种 看法 ？ 请 谈谈 你 的 观点 ， 并 说明 理由 ， 字数 不 少于 三百 字 。',
              a: ['大城市 还是 小城市 ， 是 许多 年轻人 毕业 时 都 要 面对 的 选择 。 我 认为 ， 并 没有 一 个 适合 所有 人 的 答案 ， 但是 如果 条件 允许 ， 年轻 的 时候 去 大城市 锻炼 几 年 是 值得 的 。', '首先 ， 大城市 的 机会 更 多 。 那里 有 各种各样 的 公司 和 行业 ， 年轻人 可以 不断 尝试 ， 慢慢 发现 自己 真正 适合 做 什么 。 其次 ， 大城市 能 让 人 看到 更 大 的 世界 。 你 会 遇到 来自 不同 地方 的 人 ， 接触 到 不同 的 想法 ， 这些 经历 比 工资 更加 宝贵 。 我 的 表姐 就 是 这样 。 她 在 上海 工作 了 五 年 ， 虽然 辛苦 ， 却 学到 了 先进 的 管理 经验 ， 后来 回到 家乡 开 了 自己 的 书店 ， 生意 一直 很 不错 。', '当然 ， 大城市 的 生活 也 有 另 一 面 。 房租 高 、 路上 花费 的 时间 长|cháng ， 有时候 还 会 感到 孤独 。 所以 ， 去 之前 要 做 好 心理 准备 ， 也 要 给 自己 定 一 个 清楚 的 目标 。 如果 只是 因为 别人 都 去 ， 自己 就 跟着 去 ， 那么 很 可能 会 失望 。', '至于 小城市 ， 它 离 家人 更 近 ， 生活 节奏 也 更 慢 ， 同样 可以 让 人 过 得 很 幸福 。 选择 留 下来 的 人 并 不 是 没有 理想 ， 只是 他们 的 理想 不 在 远方 。', '总之 ， 重要 的 不 是 城市 的 大小 ， 而是 你 是否 知道 自己 想要 什么 。 无论 走到 哪里 ， 只要 认真 生活 、 不断 学习 ， 就 能 找到 属于 自己 的 幸福 。'],
              vi: 'Đề: Có người cho rằng người trẻ nên nhân lúc còn trẻ đến thành phố lớn thử sức; có người lại cho rằng sống ở thành phố nhỏ ít áp lực, dễ hạnh phúc hơn. Bạn tán thành ý nào? Nêu quan điểm và lý do, không dưới 300 chữ. Dàn bài mẫu: Đoạn 1 nêu quan điểm: không có đáp án cho mọi người, nhưng nếu được thì nên đến thành phố lớn rèn luyện vài năm. Đoạn 2 nêu lý do: nhiều cơ hội, mở rộng tầm mắt, kèm ví dụ chị họ làm ở Thượng Hải năm năm rồi về quê mở hiệu sách. Đoạn 3 nói mặt khó: tiền thuê nhà cao, đi lại lâu, cô đơn, nên cần chuẩn bị tâm lý và mục tiêu. Đoạn 4 công nhận cái hay của thành phố nhỏ. Đoạn 5 kết: quan trọng không phải thành phố lớn hay nhỏ mà là biết mình muốn gì.'
            }
          ]
        }
      ]
    }
  ]
}

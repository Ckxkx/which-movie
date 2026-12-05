# which-movie · 猜影视卡

微信小程序：四句台词逐句揭晓，从四个选项里猜出是哪部电视剧或电影。越早猜中分越高（4/3/2/1 分），一局 10 题。

## 运行
1. 安装「微信开发者工具」，导入本目录。
2. 没有 AppID 时可用测试号（project.config.json 里是 touristappid），有了正式 AppID 替换即可。

## 结构
- `data/questions.js` 题库：每题 4 句台词，从难到易排列
- `utils/game.js` 出题、打乱选项
- `pages/index` 首页 · `pages/play` 答题 · `pages/result` 成绩与分享

## 下一步
- 扩充题库（建议 200 题以上再上线）
- 激励视频广告换“再看一句”（开通流量主后接 wx.createRewardedVideoAd）
- 画面模式：截图涉及版权，上线前想好素材来源

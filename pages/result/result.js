Page({
  data: { score: 0, correct: 0, total: 0, rank: '' },
  onLoad(o) {
    const score = Number(o.score || 0)
    const max = Number(o.total || 10) * 4
    const p = score / max
    const rank = p >= 0.8 ? '🏆 影视活字典' : p >= 0.5 ? '🍿 资深剧迷' : p >= 0.25 ? '📺 偶尔追剧' : '🙈 该补剧了'
    this.setData({ score, correct: Number(o.correct || 0), total: Number(o.total || 0), rank })
  },
  again() { wx.redirectTo({ url: '/pages/play/play' }) },
  onShareAppMessage() {
    return { title: `我在猜影视卡拿了 ${this.data.score} 分，你来试试？`, path: '/pages/index/index' }
  }
})

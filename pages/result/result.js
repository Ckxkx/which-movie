Page({
  data: { r: { log: [] }, correct: 0, rank: {} },
  onLoad() {
    const r = getApp().lastRound || { log: [], score: 0, total: 0, deckName: '' }
    const correct = r.log.filter(x => x.right).length
    const p = r.total ? r.score / (r.total * 4) : 0
    const rank = p >= 0.75 ? { emoji: '🏆', title: '影视活字典' }
      : p >= 0.5 ? { emoji: '🍿', title: '资深剧迷' }
      : p >= 0.25 ? { emoji: '📺', title: '偶尔追剧' }
      : { emoji: '🙈', title: '该补剧啦' }
    this.r = r
    this.setData({ r, correct, rank })
  },
  again() {
    const r = this.r
    wx.redirectTo({ url: r.mode === 'review' ? '/pages/play/play?mode=review' : '/pages/play/play?deck=' + r.deckId })
  },
  home() { wx.navigateBack({ fail: () => wx.reLaunch({ url: '/pages/index/index' }) }) },
  onShareAppMessage() {
    return { title: `我在「${this.r.deckName}」拿了 ${this.r.score} 分，${this.data.rank.title}！你来？`, path: '/pages/index/index' }
  }
})

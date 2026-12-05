const { decks } = require('../../utils/game.js')
const store = require('../../utils/store.js')

Page({
  data: { decks: [], stats: {}, acc: 0, wrongCount: 0, totalItems: 0 },
  onShow() {
    const list = decks.map(d => {
      const done = store.mastered(d)
      return { id: d.id, name: d.name, emoji: d.emoji, color: d.color, soft: d.soft, desc: d.desc,
        count: d.items.length, done, pct: d.items.length ? Math.round(done / d.items.length * 100) : 0 }
    })
    const s = store.stats()
    this.setData({
      decks: list, stats: s,
      acc: s.total ? Math.round(s.right / s.total * 100) : 0,
      wrongCount: store.wrongList(decks).length,
      totalItems: decks.reduce((n, d) => n + d.items.length, 0)
    })
  },
  openDeck(e) { wx.navigateTo({ url: '/pages/play/play?deck=' + e.currentTarget.dataset.id }) },
  openReview() { wx.navigateTo({ url: '/pages/review/review' }) },
  onShareAppMessage() { return { title: '一句台词认出一部剧，你能认出几部？', path: '/pages/index/index' } }
})

const game = require('../../utils/game.js')
const store = require('../../utils/store.js')

Page({
  data: { round: [], idx: 0, total: 0, q: {}, shown: 1, score: 0, answered: false, picked: '', right: false, gain: 0,
    deckName: '', color: '#FF7A59', soft: '#FFEDE6', log: [] },

  onLoad(o) {
    this.mode = o.mode || 'deck'
    this.deckId = o.deck
    let round, deck
    if (this.mode === 'review') {
      round = game.reviewRound(10)
      this.setData({ deckName: '错题复习', color: '#FF7A59', soft: '#FFEDE6' })
    } else {
      deck = game.getDeck(o.deck)
      round = game.deckRound(o.deck, 10)
      this.setData({ deckName: deck.name, color: deck.color, soft: deck.soft })
      wx.setNavigationBarTitle({ title: deck.name })
    }
    if (!round.length) { wx.showToast({ title: '没有题目啦', icon: 'none' }); return setTimeout(() => wx.navigateBack(), 800) }
    this.setData({ round, total: round.length })
    this.load(0)
  },

  load(i) { this.setData({ idx: i, q: this.data.round[i], shown: 1, answered: false, picked: '' }) },

  reveal() { if (!this.data.answered && this.data.shown < 4) this.setData({ shown: this.data.shown + 1 }) },

  pick(e) {
    if (this.data.answered) return
    const opt = e.currentTarget.dataset.opt
    const q = this.data.q
    const right = opt === q.answer
    const gain = right ? 5 - this.data.shown : 0
    wx.vibrateShort({ type: right ? 'light' : 'heavy' })
    store.record(q.deckId, q.answer, right)
    this.setData({
      answered: true, picked: opt, right, gain, shown: 4,
      score: this.data.score + gain,
      log: this.data.log.concat({ answer: q.answer, right, first: q.lines[0] })
    })
  },

  next() {
    const i = this.data.idx + 1
    if (i < this.data.total) return this.load(i)
    getApp().lastRound = { log: this.data.log, score: this.data.score, total: this.data.total,
      deckName: this.data.deckName, mode: this.mode, deckId: this.deckId, color: this.data.color }
    wx.redirectTo({ url: '/pages/result/result' })
  },

  onShareAppMessage() {
    return { title: `“${this.data.q.lines[0]}” 这句出自哪部？`, path: '/pages/index/index' }
  }
})

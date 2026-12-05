const { newRound } = require('../../utils/game.js')

Page({
  data: { round: [], idx: 0, total: 0, q: {}, shown: 1, score: 0, answered: false, picked: '', correct: 0 },

  onLoad() {
    const round = newRound(10)
    this.setData({ round, total: round.length })
    this.load(0)
  },

  load(i) {
    this.setData({ idx: i, q: this.data.round[i], shown: 1, answered: false, picked: '' })
  },

  reveal() {
    if (this.data.shown < 4) this.setData({ shown: this.data.shown + 1 })
  },

  pick(e) {
    if (this.data.answered) return
    const opt = e.currentTarget.dataset.opt
    const right = opt === this.data.q.answer
    const gain = right ? 5 - this.data.shown : 0
    wx.vibrateShort({ type: right ? 'light' : 'heavy' })
    this.setData({
      answered: true, picked: opt, shown: 4,
      score: this.data.score + gain,
      correct: this.data.correct + (right ? 1 : 0)
    })
  },

  next() {
    const i = this.data.idx + 1
    if (i < this.data.total) return this.load(i)
    const { score, correct, total } = this.data
    if (score > (wx.getStorageSync('best') || 0)) wx.setStorageSync('best', score)
    wx.redirectTo({ url: `/pages/result/result?score=${score}&correct=${correct}&total=${total}` })
  },

  onShareAppMessage() {
    return { title: `这句台词出自哪部剧？“${this.data.q.lines[0]}”`, path: '/pages/index/index' }
  }
})

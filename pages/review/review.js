const { decks } = require('../../utils/game.js')
const store = require('../../utils/store.js')
Page({
  data: { list: [] },
  onShow() { this.setData({ list: store.wrongList(decks) }) },
  start() { wx.navigateTo({ url: '/pages/play/play?mode=review' }) }
})

Page({
  data: { best: 0 },
  onShow() { this.setData({ best: wx.getStorageSync('best') || 0 }) },
  start() { wx.navigateTo({ url: '/pages/play/play' }) },
  onShareAppMessage() { return { title: '四句台词猜影视，你能拿几分？', path: '/pages/index/index' } }
})

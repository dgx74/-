const app = getApp()

Page({
  data: {
    hasLastResult: false
  },

  onShow() {
    const lastResult = wx.getStorageSync('lastResult')
    this.setData({
      hasLastResult: !!lastResult
    })
  },

  startSurvey() {
    wx.navigateTo({
      url: '/pages/survey/survey'
    })
  },

  viewLastResult() {
    const lastResult = wx.getStorageSync('lastResult')
    if (lastResult) {
      app.globalData.lastResult = lastResult
      wx.navigateTo({
        url: '/pages/result/result'
      })
    }
  }
})

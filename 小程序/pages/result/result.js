const app = getApp()

Page({
  data: {
    result: null,
    topCareer: null,
    otherCareers: []
  },

  onLoad() {
    const result = app.globalData.lastResult || wx.getStorageSync('lastResult')
    if (!result || !result.innerOS) {
      wx.showToast({ title: '请完成新版测评', icon: 'none' })
      setTimeout(() => wx.redirectTo({ url: '/pages/survey/survey' }), 1500)
      return
    }

    this.setData({
      result,
      topCareer: result.topCareers[0],
      otherCareers: result.topCareers.slice(1, 7)
    })
  },

  retakeSurvey() {
    wx.redirectTo({ url: '/pages/survey/survey' })
  },

  onShareAppMessage() {
    const c = this.data.topCareer
    return {
      title: c
        ? `预测我未来大概率从事「${c.name}」，概率 ${c.probability}%！你来测测？`
        : '职途匹配 - 半预测你的未来轨迹',
      path: '/pages/index/index'
    }
  }
})

App({
  onLaunch() {
    const profile = wx.getStorageSync('userProfile')
    if (profile) {
      this.globalData.lastProfile = profile
    }
  },

  globalData: {
    lastProfile: null,
    lastResult: null
  }
})

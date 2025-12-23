// pages/home/home.js
const app = getApp()

Page({
  data: {
    userPoints: 450,
    currentLang: { name: '英语', code: 'EN' },
    bgColor: '#fdfbf7',
    isOutOfPoints: false,
    showLanguageModal: false,
    languages: [
      { name: '英语', code: 'EN' },
      { name: '日语', code: 'JP' },
      { name: '法语', code: 'FR' },
      { name: '德语', code: 'DE' },
      { name: '西班牙语', code: 'ES' },
      { name: '韩语', code: 'KR' },
      { name: '俄语', code: 'RU' },
      { name: '意大利语', code: 'IT' },
      { name: '葡萄牙语', code: 'PT' },
      { name: '汉语', code: 'CN' }
    ]
  },

  onLoad() {
    this.loadUserData()
  },

  onShow() {
    this.loadUserData()
  },

  loadUserData() {
    const { userPoints, currentLanguage, appBgColor } = app.globalData
    this.setData({
      userPoints: userPoints,
      currentLang: currentLanguage,
      bgColor: appBgColor,
      isOutOfPoints: userPoints < 5
    })
  },

  handleCameraClick() {
    if (this.data.isOutOfPoints) {
      wx.showToast({
        title: 'PTS 点数已耗尽，请先获取积分',
        icon: 'none',
        duration: 3000
      })
      return
    }

    // 检查相机权限
    wx.getSetting({
      success: (res) => {
        if (res.authSetting['scope.camera'] === false) {
          // 用户拒绝了相机权限，引导用户去设置
          wx.showModal({
            title: '需要相机权限',
            content: '请在设置中开启相机权限以使用拍照功能',
            confirmText: '去设置',
            success: (modalRes) => {
              if (modalRes.confirm) {
                wx.openSetting()
              }
            }
          })
        } else {
          // 跳转到相机页面
          wx.navigateTo({
            url: '/pages/camera/camera'
          })
        }
      }
    })
  },

  openLanguageSelector() {
    this.setData({
      showLanguageModal: true
    })
  },

  closeLanguageSelector() {
    this.setData({
      showLanguageModal: false
    })
  },

  stopPropagation() {
    // 阻止事件冒泡
  },

  selectLanguage(e) {
    const language = e.currentTarget.dataset.language
    this.setData({
      currentLang: language,
      showLanguageModal: false
    })
    
    // 更新全局数据
    app.globalData.currentLanguage = language
    app.saveUserData()

    wx.showToast({
      title: `已切换到${language.name}`,
      icon: 'success',
      duration: 1500
    })
  },

  // 页面分享
  onShareAppMessage() {
    return {
      title: 'LensVocab - 将现实物品转化为双语贴纸',
      path: '/pages/home/home',
      imageUrl: '/images/share-cover.jpg'
    }
  },

  // 分享到朋友圈
  onShareTimeline() {
    return {
      title: 'LensVocab - 将现实物品转化为双语贴纸',
      imageUrl: '/images/share-cover.jpg'
    }
  }
})
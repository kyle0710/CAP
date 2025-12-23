// pages/profile/profile.js
const app = getApp()

Page({
  data: {
    userInfo: {},
    userPoints: 450,
    totalStickers: 0,
    masteredStickers: 0,
    dailyTaskCompleted: false,
    userLevel: 1,
    bgColor: '#fdfbf7'
  },

  onLoad() {
    this.loadUserData()
  },

  onShow() {
    this.loadUserData()
  },

  loadUserData() {
    const { userInfo, userPoints, stickers, dailyTaskCompleted, appBgColor } = app.globalData
    
    // 计算用户等级
    const level = Math.floor(userPoints / 100) + 1
    
    // 计算掌握的贴纸数量
    const masteredCount = stickers.filter(s => (s.mastery || 0) >= 100).length
    
    this.setData({
      userInfo: userInfo || {},
      userPoints: userPoints,
      totalStickers: stickers.length,
      masteredStickers: masteredCount,
      dailyTaskCompleted: dailyTaskCompleted,
      userLevel: level,
      bgColor: appBgColor
    })
  },

  editAvatar() {
    wx.chooseImage({
      count: 1,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const tempFilePath = res.tempFilePaths[0]
        
        // 更新头像
        app.globalData.userInfo = {
          ...app.globalData.userInfo,
          avatarUrl: tempFilePath
        }
        
        this.setData({
          'userInfo.avatarUrl': tempFilePath
        })
        
        app.saveUserData()
        
        wx.showToast({
          title: '头像已更新',
          icon: 'success'
        })
      }
    })
  },

  navigateToAssets() {
    wx.navigateTo({
      url: '/pages/assets/assets'
    })
  },

  navigateToLibrary() {
    wx.navigateTo({
      url: '/pages/library/library'
    })
  },

  navigateToWordLibrary() {
    wx.navigateTo({
      url: '/pages/word-library/word-library'
    })
  },

  navigateToStats() {
    wx.navigateTo({
      url: '/pages/stats/stats'
    })
  },

  navigateToEditProfile() {
    wx.navigateTo({
      url: '/pages/edit-profile/edit-profile'
    })
  },

  navigateToBgSettings() {
    wx.navigateTo({
      url: '/pages/bg-settings/bg-settings'
    })
  },

  navigateToSettings() {
    wx.navigateTo({
      url: '/pages/settings/settings'
    })
  },

  navigateToPro() {
    wx.navigateTo({
      url: '/pages/pro-unlock/pro-unlock'
    })
  },

  navigateToHelp() {
    wx.navigateTo({
      url: '/pages/help-feedback/help-feedback'
    })
  },

  shareApp() {
    wx.showShareMenu({
      withShareTicket: true,
      menus: ['shareAppMessage', 'shareTimeline']
    })
    
    wx.showToast({
      title: '准备分享',
      icon: 'success'
    })
  },

  logout() {
    wx.showModal({
      title: '确认退出',
      content: '确定要退出登录吗？',
      confirmText: '退出',
      confirmColor: '#ff4757',
      success: (res) => {
        if (res.confirm) {
          // 清除用户数据
          app.globalData.userInfo = null
          
          wx.showToast({
            title: '已退出登录',
            icon: 'success'
          })
          
          setTimeout(() => {
            wx.reLaunch({
              url: '/pages/login/login'
            })
          }, 1500)
        }
      }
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

  onShareTimeline() {
    return {
      title: 'LensVocab - 将现实物品转化为双语贴纸',
      imageUrl: '/images/share-cover.jpg'
    }
  }
})
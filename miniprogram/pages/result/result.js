// pages/result/result.js
const app = getApp()

Page({
  data: {
    sticker: {},
    bgColor: '#fdfbf7',
    userPoints: 450,
    isSaving: false,
    showSuccess: false
  },

  onLoad(options) {
    if (options.data) {
      try {
        const sticker = JSON.parse(decodeURIComponent(options.data))
        this.setData({
          sticker: sticker,
          bgColor: app.globalData.appBgColor,
          userPoints: app.globalData.userPoints
        })
      } catch (error) {
        console.error('Parse sticker data failed:', error)
        wx.showToast({
          title: '数据解析失败',
          icon: 'none'
        })
        wx.navigateBack()
      }
    } else {
      wx.navigateBack()
    }
  },

  formatDate(dateString) {
    const date = new Date(dateString)
    const now = new Date()
    const diffTime = Math.abs(now - date)
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    
    if (diffDays === 1) {
      return '今天'
    } else if (diffDays === 2) {
      return '昨天'
    } else if (diffDays <= 7) {
      return `${diffDays}天前`
    } else {
      return date.toLocaleDateString('zh-CN')
    }
  },

  goBack() {
    wx.navigateBack()
  },

  adjustSticker() {
    wx.navigateTo({
      url: `/pages/adjust/adjust?data=${encodeURIComponent(JSON.stringify(this.data.sticker))}`
    })
  },

  async saveSticker() {
    if (this.data.isSaving) {
      return
    }

    // 检查积分
    if (this.data.userPoints < 5) {
      wx.showModal({
        title: '积分不足',
        content: '保存贴纸需要 5 PTS，当前余额不足。是否前往获取积分？',
        confirmText: '去获取',
        success: (res) => {
          if (res.confirm) {
            wx.navigateTo({
              url: '/pages/get-more-points/get-more-points'
            })
          }
        }
      })
      return
    }

    this.setData({ isSaving: true })

    try {
      // 模拟保存过程
      await this.simulateSave()
      
      // 添加到全局数据
      const success = app.addSticker(this.data.sticker)
      
      if (success) {
        this.setData({
          showSuccess: true,
          userPoints: app.globalData.userPoints
        })
        
        // 触觉反馈
        wx.vibrateShort()
        
        // 3秒后自动跳转
        setTimeout(() => {
          wx.switchTab({
            url: '/pages/stickers/stickers'
          })
        }, 3000)
      }
      
    } catch (error) {
      console.error('Save sticker failed:', error)
      wx.showToast({
        title: '保存失败，请重试',
        icon: 'none'
      })
    } finally {
      this.setData({ isSaving: false })
    }
  },

  simulateSave() {
    return new Promise((resolve) => {
      setTimeout(resolve, 2000)
    })
  },

  toggleFavorite() {
    const updatedSticker = {
      ...this.data.sticker,
      isFavorite: !this.data.sticker.isFavorite
    }
    
    this.setData({
      sticker: updatedSticker
    })
    
    wx.showToast({
      title: updatedSticker.isFavorite ? '已收藏' : '已取消收藏',
      icon: 'success',
      duration: 1000
    })
  },

  shareResult() {
    wx.showShareMenu({
      withShareTicket: true,
      menus: ['shareAppMessage', 'shareTimeline']
    })
    
    wx.showToast({
      title: '准备分享',
      icon: 'success'
    })
  },

  retakePhoto() {
    wx.showModal({
      title: '重新拍照',
      content: '确定要重新拍照吗？当前识别结果将丢失。',
      confirmText: '重新拍照',
      success: (res) => {
        if (res.confirm) {
          wx.redirectTo({
            url: '/pages/camera/camera'
          })
        }
      }
    })
  },

  onImageLoad() {
    console.log('Result image loaded successfully')
  },

  onImageError(e) {
    console.error('Result image load error:', e.detail)
    wx.showToast({
      title: '图片加载失败',
      icon: 'none'
    })
  },

  // 页面分享
  onShareAppMessage() {
    const { sticker } = this.data
    return {
      title: `我刚识别了一个新单词：${sticker.word} - ${sticker.translation}`,
      path: '/pages/home/home',
      imageUrl: sticker.imageUrl
    }
  },

  onShareTimeline() {
    const { sticker } = this.data
    return {
      title: `LensVocab识别：${sticker.word} - ${sticker.translation}`,
      imageUrl: sticker.imageUrl
    }
  }
})
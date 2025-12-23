// app.js
App({
  globalData: {
    userInfo: null,
    userPoints: 450,
    dailyTaskCompleted: false,
    currentLanguage: { name: '英语', code: 'EN' },
    stickers: [],
    appBgColor: '#fdfbf7'
  },

  onLaunch() {
    // 展示本地存储能力
    const logs = wx.getStorageSync('logs') || []
    logs.unshift(Date.now())
    wx.setStorageSync('logs', logs)

    // 初始化用户数据
    this.initUserData()

    // 登录
    wx.login({
      success: res => {
        // 发送 res.code 到后台换取 openId, sessionKey, unionId
      }
    })
  },

  initUserData() {
    // 从本地存储加载用户数据
    const userData = wx.getStorageSync('userData')
    if (userData) {
      this.globalData = { ...this.globalData, ...userData }
    }

    // 初始化贴纸数据
    const stickers = wx.getStorageSync('stickers') || this.getMockStickers()
    this.globalData.stickers = stickers
  },

  getMockStickers() {
    return [
      {
        id: '1',
        word: 'Coffee',
        translation: '咖啡',
        category: '食物',
        imageUrl: 'https://picsum.photos/seed/coffee/400/400',
        date: '2023-10-24',
        example: 'I need a cup of hot coffee to start my day.',
        isFavorite: true,
        mastery: Math.floor(Math.random() * 100)
      },
      {
        id: '2',
        word: 'Notebook',
        translation: '笔记本',
        category: '文具',
        imageUrl: 'https://picsum.photos/seed/notebook/400/400',
        date: '2023-10-23',
        example: 'Write down your ideas in the notebook.',
        isFavorite: false,
        mastery: Math.floor(Math.random() * 100)
      },
      {
        id: '3',
        word: 'Bread',
        translation: '面包',
        category: '食物',
        imageUrl: 'https://picsum.photos/seed/bread/400/400',
        date: '2023-10-22',
        example: 'Fresh bread smells amazing.',
        isFavorite: true,
        mastery: Math.floor(Math.random() * 100)
      },
      {
        id: '4',
        word: 'Chair',
        translation: '椅子',
        category: '家具',
        imageUrl: 'https://picsum.photos/seed/chair/400/400',
        date: '2023-10-21',
        example: 'Please take a seat on the chair.',
        isFavorite: false,
        mastery: Math.floor(Math.random() * 100)
      },
      {
        id: '5',
        word: 'Flower',
        translation: '花',
        category: '自然',
        imageUrl: 'https://picsum.photos/seed/flower/400/400',
        date: '2023-10-20',
        example: 'This flower has a sweet fragrance.',
        isFavorite: true,
        mastery: Math.floor(Math.random() * 100)
      }
    ]
  },

  saveUserData() {
    wx.setStorageSync('userData', {
      userPoints: this.globalData.userPoints,
      dailyTaskCompleted: this.globalData.dailyTaskCompleted,
      currentLanguage: this.globalData.currentLanguage,
      appBgColor: this.globalData.appBgColor
    })
    wx.setStorageSync('stickers', this.globalData.stickers)
  },

  showToast(text, type = 'success') {
    const icon = type === 'success' ? 'success' : 'none'
    wx.showToast({
      title: text,
      icon: icon,
      duration: 3000
    })
  },

  addSticker(sticker) {
    if (this.globalData.userPoints < 5) {
      this.showToast('PTS 点数不足，无法保存贴纸', 'error')
      return false
    }

    const newSticker = { ...sticker, mastery: 0 }
    this.globalData.stickers.unshift(newSticker)
    
    let pointsChange = -5
    if (!this.globalData.dailyTaskCompleted) {
      this.globalData.dailyTaskCompleted = true
      pointsChange += 50
      this.showToast('识别成功！消耗 5 PTS，达成每日任务 +50 PTS')
    } else {
      this.showToast('识别并保存成功！消耗 5 PTS')
    }

    this.globalData.userPoints += pointsChange
    this.saveUserData()
    return true
  }
})
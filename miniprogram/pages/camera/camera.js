// pages/camera/camera.js
const app = getApp()

Page({
  data: {
    cameraPosition: 'back', // back | front
    flashMode: 'off', // auto | on | off
    currentLang: { name: '英语', code: 'EN' },
    showLanguageModal: false,
    isCapturing: false,
    isProcessing: false,
    isScanning: false,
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
    this.startScanning()
  },

  onUnload() {
    this.stopScanning()
  },

  loadUserData() {
    const { currentLanguage } = app.globalData
    this.setData({
      currentLang: currentLanguage
    })
  },

  startScanning() {
    this.setData({ isScanning: true })
  },

  stopScanning() {
    this.setData({ isScanning: false })
  },

  onCameraReady() {
    console.log('Camera is ready')
  },

  onCameraError(e) {
    console.error('Camera error:', e.detail)
    wx.showToast({
      title: '相机启动失败',
      icon: 'none'
    })
  },

  onCameraStop() {
    console.log('Camera stopped')
  },

  goBack() {
    wx.navigateBack()
  },

  toggleFlash() {
    const flashModes = ['off', 'auto', 'on']
    const currentIndex = flashModes.indexOf(this.data.flashMode)
    const nextIndex = (currentIndex + 1) % flashModes.length
    
    this.setData({
      flashMode: flashModes[nextIndex]
    })

    const modeNames = {
      'off': '关闭',
      'auto': '自动',
      'on': '开启'
    }

    wx.showToast({
      title: `闪光灯${modeNames[flashModes[nextIndex]]}`,
      icon: 'none',
      duration: 1000
    })
  },

  switchCamera() {
    this.setData({
      cameraPosition: this.data.cameraPosition === 'back' ? 'front' : 'back'
    })

    wx.showToast({
      title: this.data.cameraPosition === 'back' ? '后置摄像头' : '前置摄像头',
      icon: 'none',
      duration: 1000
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
      title: `识别语言：${language.name}`,
      icon: 'success',
      duration: 1500
    })
  },

  takePhoto() {
    if (this.data.isCapturing || this.data.isProcessing) {
      return
    }

    this.setData({ isCapturing: true })

    // 创建相机上下文
    const ctx = wx.createCameraContext()
    
    ctx.takePhoto({
      quality: 'high',
      success: (res) => {
        console.log('Photo taken:', res.tempImagePath)
        this.processImage(res.tempImagePath)
      },
      fail: (err) => {
        console.error('Take photo failed:', err)
        wx.showToast({
          title: '拍照失败，请重试',
          icon: 'none'
        })
        this.setData({ isCapturing: false })
      }
    })
  },

  async processImage(imagePath) {
    this.setData({ 
      isCapturing: false,
      isProcessing: true 
    })

    try {
      // 模拟 AI 识别过程
      const result = await this.simulateAIRecognition(imagePath)
      
      // 检查用户积分
      if (app.globalData.userPoints < 5) {
        wx.showToast({
          title: 'PTS 点数不足，无法保存识别结果',
          icon: 'none',
          duration: 3000
        })
        this.setData({ isProcessing: false })
        return
      }

      // 跳转到结果页面
      wx.navigateTo({
        url: `/pages/result/result?data=${encodeURIComponent(JSON.stringify(result))}`
      })

    } catch (error) {
      console.error('Process image failed:', error)
      wx.showToast({
        title: '识别失败，请重试',
        icon: 'none'
      })
    } finally {
      this.setData({ isProcessing: false })
    }
  },

  simulateAIRecognition(imagePath) {
    return new Promise((resolve) => {
      // 模拟网络请求延迟
      setTimeout(() => {
        const mockResults = [
          {
            id: Date.now().toString(),
            word: 'Coffee',
            translation: '咖啡',
            category: '食物',
            imageUrl: imagePath,
            date: new Date().toISOString().split('T')[0],
            example: 'I need a cup of hot coffee to start my day.',
            isFavorite: false,
            confidence: 0.95
          },
          {
            id: Date.now().toString(),
            word: 'Book',
            translation: '书',
            category: '文具',
            imageUrl: imagePath,
            date: new Date().toISOString().split('T')[0],
            example: 'This book is very interesting.',
            isFavorite: false,
            confidence: 0.92
          }
        ]

        // 随机选择一个结果
        const result = mockResults[Math.floor(Math.random() * mockResults.length)]
        resolve(result)
      }, 3000)
    })
  },

  openGallery() {
    wx.chooseImage({
      count: 1,
      sizeType: ['compressed'],
      sourceType: ['album'],
      success: (res) => {
        const imagePath = res.tempFilePaths[0]
        this.processImage(imagePath)
      },
      fail: (err) => {
        console.error('Choose image failed:', err)
      }
    })
  },

  openSettings() {
    wx.showActionSheet({
      itemList: ['相机设置', '识别设置', '帮助说明'],
      success: (res) => {
        switch (res.tapIndex) {
          case 0:
            this.showCameraSettings()
            break
          case 1:
            this.showRecognitionSettings()
            break
          case 2:
            this.showHelp()
            break
        }
      }
    })
  },

  showCameraSettings() {
    wx.showModal({
      title: '相机设置',
      content: '分辨率：高清\n对焦模式：自动\n图像质量：高',
      showCancel: false
    })
  },

  showRecognitionSettings() {
    wx.showModal({
      title: '识别设置',
      content: `当前识别语言：${this.data.currentLang.name}\n识别精度：高\n自动保存：开启`,
      showCancel: false
    })
  },

  showHelp() {
    wx.showModal({
      title: '使用帮助',
      content: '1. 将物品置于取景框中央\n2. 确保光线充足\n3. 点击拍照按钮进行识别\n4. 等待AI处理完成',
      showCancel: false
    })
  }
})
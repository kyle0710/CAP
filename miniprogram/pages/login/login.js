// pages/login/login.js
const app = getApp()

Page({
  data: {
    email: '',
    password: '',
    isLoading: false,
    bgColor: '#fdfbf7'
  },

  onLoad(options) {
    // 页面加载时的逻辑
    this.setData({
      bgColor: app.globalData.appBgColor
    })
  },

  onEmailInput(e) {
    this.setData({
      email: e.detail.value
    })
  },

  onPasswordInput(e) {
    this.setData({
      password: e.detail.value
    })
  },

  async handleLogin() {
    const { email, password } = this.data
    
    if (!email || !password) {
      wx.showToast({
        title: '请填写完整信息',
        icon: 'none'
      })
      return
    }

    this.setData({ isLoading: true })

    try {
      // 模拟登录请求
      await this.simulateLogin(email, password)
      
      wx.showToast({
        title: '登录成功',
        icon: 'success'
      })

      // 跳转到首页
      setTimeout(() => {
        wx.switchTab({
          url: '/pages/home/home'
        })
      }, 1500)
      
    } catch (error) {
      wx.showToast({
        title: error.message || '登录失败',
        icon: 'none'
      })
    } finally {
      this.setData({ isLoading: false })
    }
  },

  simulateLogin(email, password) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email === 'demo@example.com' && password === '123456') {
          // 保存用户信息
          app.globalData.userInfo = {
            email: email,
            nickname: '演示用户',
            avatar: '/images/default-avatar.png'
          }
          resolve()
        } else {
          reject(new Error('邮箱或密码错误'))
        }
      }, 2000)
    })
  },

  onWechatLogin(e) {
    if (e.detail.userInfo) {
      // 获取用户信息成功
      app.globalData.userInfo = e.detail.userInfo
      
      wx.showToast({
        title: '登录成功',
        icon: 'success'
      })

      setTimeout(() => {
        wx.switchTab({
          url: '/pages/home/home'
        })
      }, 1500)
    } else {
      wx.showToast({
        title: '登录取消',
        icon: 'none'
      })
    }
  },

  navigateToRegister() {
    wx.navigateTo({
      url: '/pages/register/register'
    })
  },

  navigateToForgotPassword() {
    wx.navigateTo({
      url: '/pages/forgot-password/forgot-password'
    })
  }
})
// utils/api.js

const BASE_URL = 'https://api.lensvocab.com'

/**
 * 网络请求封装
 */
const request = (options) => {
  return new Promise((resolve, reject) => {
    wx.request({
      url: `${BASE_URL}${options.url}`,
      method: options.method || 'GET',
      data: options.data || {},
      header: {
        'Content-Type': 'application/json',
        'Authorization': wx.getStorageSync('token') || '',
        ...options.header
      },
      success: (res) => {
        if (res.statusCode === 200) {
          if (res.data.code === 0) {
            resolve(res.data.data)
          } else {
            reject(new Error(res.data.message || '请求失败'))
          }
        } else {
          reject(new Error(`HTTP ${res.statusCode}`))
        }
      },
      fail: (err) => {
        reject(new Error(err.errMsg || '网络请求失败'))
      }
    })
  })
}

/**
 * 上传文件
 */
const uploadFile = (filePath, fileName) => {
  return new Promise((resolve, reject) => {
    wx.uploadFile({
      url: `${BASE_URL}/upload`,
      filePath: filePath,
      name: 'file',
      formData: {
        fileName: fileName
      },
      header: {
        'Authorization': wx.getStorageSync('token') || ''
      },
      success: (res) => {
        try {
          const data = JSON.parse(res.data)
          if (data.code === 0) {
            resolve(data.data)
          } else {
            reject(new Error(data.message || '上传失败'))
          }
        } catch (error) {
          reject(new Error('响应解析失败'))
        }
      },
      fail: (err) => {
        reject(new Error(err.errMsg || '上传失败'))
      }
    })
  })
}

/**
 * API 接口定义
 */
const api = {
  // 用户相关
  user: {
    // 登录
    login: (data) => request({
      url: '/user/login',
      method: 'POST',
      data
    }),
    
    // 注册
    register: (data) => request({
      url: '/user/register',
      method: 'POST',
      data
    }),
    
    // 获取用户信息
    getProfile: () => request({
      url: '/user/profile'
    }),
    
    // 更新用户信息
    updateProfile: (data) => request({
      url: '/user/profile',
      method: 'PUT',
      data
    }),
    
    // 重置密码
    resetPassword: (data) => request({
      url: '/user/reset-password',
      method: 'POST',
      data
    })
  },

  // 贴纸相关
  sticker: {
    // 获取贴纸列表
    getList: (params) => request({
      url: '/sticker/list',
      data: params
    }),
    
    // 创建贴纸
    create: (data) => request({
      url: '/sticker/create',
      method: 'POST',
      data
    }),
    
    // 更新贴纸
    update: (id, data) => request({
      url: `/sticker/${id}`,
      method: 'PUT',
      data
    }),
    
    // 删除贴纸
    delete: (id) => request({
      url: `/sticker/${id}`,
      method: 'DELETE'
    }),
    
    // 收藏/取消收藏
    toggleFavorite: (id) => request({
      url: `/sticker/${id}/favorite`,
      method: 'POST'
    })
  },

  // AI识别相关
  ai: {
    // 图像识别
    recognize: (imageUrl, language) => request({
      url: '/ai/recognize',
      method: 'POST',
      data: {
        imageUrl,
        language
      }
    }),
    
    // 获取翻译
    translate: (text, from, to) => request({
      url: '/ai/translate',
      method: 'POST',
      data: {
        text,
        from,
        to
      }
    }),
    
    // 生成例句
    generateExample: (word, language) => request({
      url: '/ai/example',
      method: 'POST',
      data: {
        word,
        language
      }
    })
  },

  // 学习相关
  learning: {
    // 获取学习统计
    getStats: () => request({
      url: '/learning/stats'
    }),
    
    // 更新学习进度
    updateProgress: (stickerId, mastery) => request({
      url: '/learning/progress',
      method: 'POST',
      data: {
        stickerId,
        mastery
      }
    }),
    
    // 获取复习列表
    getReviewList: () => request({
      url: '/learning/review'
    }),
    
    // 完成复习
    completeReview: (data) => request({
      url: '/learning/review/complete',
      method: 'POST',
      data
    })
  },

  // 积分相关
  points: {
    // 获取积分历史
    getHistory: (params) => request({
      url: '/points/history',
      data: params
    }),
    
    // 签到
    checkIn: () => request({
      url: '/points/checkin',
      method: 'POST'
    }),
    
    // 观看广告获取积分
    watchAd: () => request({
      url: '/points/watch-ad',
      method: 'POST'
    })
  },

  // 分类相关
  category: {
    // 获取分类列表
    getList: () => request({
      url: '/category/list'
    }),
    
    // 创建分类
    create: (name) => request({
      url: '/category/create',
      method: 'POST',
      data: { name }
    }),
    
    // 更新分类
    update: (id, name) => request({
      url: `/category/${id}`,
      method: 'PUT',
      data: { name }
    }),
    
    // 删除分类
    delete: (id) => request({
      url: `/category/${id}`,
      method: 'DELETE'
    })
  }
}

module.exports = {
  request,
  uploadFile,
  api
}
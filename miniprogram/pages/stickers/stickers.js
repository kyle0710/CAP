// pages/stickers/stickers.js
const app = getApp()

Page({
  data: {
    stickers: [],
    groupedStickers: [],
    categories: [],
    selectedCategory: '',
    viewMode: 'date', // 'date' | 'category'
    sortOrder: 'desc', // desc | asc
    isRefreshing: false,
    showActionSheet: false,
    selectedSticker: {},
    showConfirmModal: false,
    confirmSticker: {}
  },

  onLoad() {
    this.loadData()
  },

  onShow() {
    this.loadData()
  },

  loadData() {
    // 模拟数据，实际项目中从 app.globalData 或 API 获取
    const mockStickers = [
      {
        id: 1,
        word: 'COFFEE',
        translation: '咖啡',
        category: '饮品',
        imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop',
        date: '2023-12-23',
        isFavorite: false,
        mastery: 75
      },
      {
        id: 2,
        word: 'NOTEBOOK',
        translation: '笔记本',
        category: '文具',
        imageUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=400&fit=crop',
        date: '2023-12-22',
        isFavorite: true,
        mastery: 60
      },
      {
        id: 3,
        word: 'BREAD',
        translation: '面包',
        category: '食物',
        imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=400&fit=crop',
        date: '2023-12-22',
        isFavorite: false,
        mastery: 90
      },
      {
        id: 4,
        word: 'APPLE',
        translation: '苹果',
        category: '水果',
        imageUrl: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&h=400&fit=crop',
        date: '2023-12-21',
        isFavorite: false,
        mastery: 45
      },
      {
        id: 5,
        word: 'BOOK',
        translation: '书',
        category: '文具',
        imageUrl: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=400&fit=crop',
        date: '2023-12-21',
        isFavorite: true,
        mastery: 80
      },
      {
        id: 6,
        word: 'CAMERA',
        translation: '相机',
        category: '电子产品',
        imageUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=400&fit=crop',
        date: '2023-12-20',
        isFavorite: false,
        mastery: 55
      },
      {
        id: 7,
        word: 'FLOWER',
        translation: '花',
        category: '植物',
        imageUrl: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400&h=400&fit=crop',
        date: '2023-12-20',
        isFavorite: true,
        mastery: 85
      },
      {
        id: 8,
        word: 'BICYCLE',
        translation: '自行车',
        category: '交通工具',
        imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop',
        date: '2023-12-19',
        isFavorite: false,
        mastery: 70
      }
    ]

    const categories = [...new Set(mockStickers.map(s => s.category))]
    
    this.setData({
      stickers: mockStickers,
      categories: categories
    })
    
    this.groupStickers()
  },

  // 核心分组算法：动态分组（Grouping）
  groupStickers() {
    const { stickers, viewMode, selectedCategory, sortOrder } = this.data
    
    // 过滤贴纸
    let filteredStickers = stickers
    if (selectedCategory) {
      filteredStickers = stickers.filter(s => s.category === selectedCategory)
    }
    
    // 使用 reduce 进行二级聚合
    const grouped = filteredStickers.reduce((acc, sticker) => {
      let key
      if (viewMode === 'date') {
        key = this.formatDate(sticker.date)
      } else {
        key = sticker.category
      }
      
      if (!acc[key]) {
        acc[key] = {
          originalDate: sticker.date,
          items: []
        }
        
        // 根据视图模式设置对应的属性
        if (viewMode === 'date') {
          acc[key].date = key
        } else {
          acc[key].category = key
        }
      }
      acc[key].items.push(sticker)
      return acc
    }, {})
    
    // 转换为数组并排序
    const groupedArray = Object.values(grouped).sort((a, b) => {
      if (viewMode === 'date') {
        // 按日期排序：最新的贴纸排在最上方
        return sortOrder === 'desc' 
          ? new Date(b.originalDate) - new Date(a.originalDate)
          : new Date(a.originalDate) - new Date(b.originalDate)
      } else {
        // 按分类字母排序：保证逻辑有序
        return sortOrder === 'desc' 
          ? b.category.localeCompare(a.category)
          : a.category.localeCompare(b.category)
      }
    })
    
    this.setData({
      groupedStickers: groupedArray
    })
  },

  // 视图模式切换：多维过滤器（Multi-mode Filter）
  switchViewMode(e) {
    const newMode = this.data.viewMode === 'date' ? 'category' : 'date'
    this.setData({
      viewMode: newMode,
      selectedCategory: '' // 切换模式时重置分类过滤
    })
    this.groupStickers()
    
    // 触觉反馈
    wx.vibrateShort()
  },

  // 分类选择：二级筛选
  selectCategory(e) {
    const category = e.currentTarget.dataset.category
    this.setData({
      selectedCategory: category
    })
    this.groupStickers()
  },

  formatDate(dateString) {
    const date = new Date(dateString)
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 
                   'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    
    return `${months[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`
  },

  onRefresh() {
    this.setData({ isRefreshing: true })
    
    setTimeout(() => {
      this.loadData()
      this.setData({ isRefreshing: false })
    }, 1000)
  },

  viewStickerDetail(e) {
    const sticker = e.currentTarget.dataset.sticker
    wx.navigateTo({
      url: `/pages/sticker-detail/sticker-detail?data=${encodeURIComponent(JSON.stringify(sticker))}`
    })
  },

  showStickerOptions(e) {
    const id = e.currentTarget.dataset.id
    const sticker = this.data.stickers.find(s => s.id === id)
    
    if (sticker) {
      this.setData({
        selectedSticker: sticker,
        showActionSheet: true
      })
      
      // 触觉反馈
      wx.vibrateShort()
    }
  },

  closeActionSheet() {
    this.setData({
      showActionSheet: false,
      selectedSticker: {}
    })
  },

  toggleFavorite() {
    const sticker = this.data.selectedSticker
    const updatedStickers = this.data.stickers.map(s => 
      s.id === sticker.id ? { ...s, isFavorite: !s.isFavorite } : s
    )
    
    this.setData({
      stickers: updatedStickers,
      showActionSheet: false
    })
    
    this.groupStickers()
    
    wx.showToast({
      title: sticker.isFavorite ? '已取消收藏' : '已添加收藏',
      icon: 'success'
    })
  },

  editSticker() {
    const sticker = this.data.selectedSticker
    wx.navigateTo({
      url: `/pages/adjust/adjust?data=${encodeURIComponent(JSON.stringify(sticker))}`
    })
    this.closeActionSheet()
  },

  shareSticker() {
    const sticker = this.data.selectedSticker
    
    wx.showShareMenu({
      withShareTicket: true,
      menus: ['shareAppMessage', 'shareTimeline']
    })
    
    this.closeActionSheet()
    
    wx.showToast({
      title: '准备分享',
      icon: 'success'
    })
  },

  // 自定义确认删除弹窗：情感化反馈（Feedback & Modals）
  confirmDeleteSticker(e) {
    const sticker = e.currentTarget.dataset.sticker
    this.setData({
      confirmSticker: sticker,
      showConfirmModal: true
    })
    
    // 触觉反馈
    wx.vibrateShort()
  },

  closeConfirmModal() {
    this.setData({
      showConfirmModal: false,
      confirmSticker: {}
    })
  },

  executeDelete() {
    const sticker = this.data.confirmSticker
    const updatedStickers = this.data.stickers.filter(s => s.id !== sticker.id)
    
    this.setData({
      stickers: updatedStickers,
      showConfirmModal: false,
      confirmSticker: {}
    })
    
    this.groupStickers()
    
    wx.showToast({
      title: '已删除',
      icon: 'success'
    })
  },

  deleteSticker() {
    const sticker = this.data.selectedSticker
    this.setData({
      confirmSticker: sticker,
      showConfirmModal: true,
      showActionSheet: false
    })
  },

  goToCamera() {
    wx.navigateTo({
      url: '/pages/camera/camera'
    })
  },

  openCategoryManager() {
    wx.navigateTo({
      url: '/pages/category-management/category-management'
    })
  },

  onImageLoad() {
    // 图片加载成功
  },

  onImageError(e) {
    console.error('Image load error:', e.detail)
  },

  stopPropagation() {
    // 阻止事件冒泡
  },

  // 页面分享
  onShareAppMessage() {
    return {
      title: `我的贴纸集 - ${this.data.stickers.length}个单词`,
      path: '/pages/stickers/stickers',
      imageUrl: '/images/share-stickers.jpg'
    }
  }
})
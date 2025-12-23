// pages/sticker-detail/sticker-detail.js
Page({
  data: {
    sticker: {
      id: '',
      word: 'NOTEBOOK',
      translation: '笔记本',
      image: '/images/notebook-sunset.jpg',
      category: '文具',
      example: 'Write down your ideas in the notebook.',
      captureDate: 'OCT 23, 2023',
      isFavorite: false
    },
    bgColor: '#f8f9fa',
    animationClass: '',
    audioPlaying: false,
    shareModalVisible: false,
    deleteModalVisible: false,
    toastVisible: false,
    toastMessage: ''
  },

  onLoad: function (options) {
    if (options.id) {
      this.loadStickerDetail(options.id);
    }
    
    // 设置随机背景色
    this.setRandomBgColor();
    
    // 延迟触发入场动画
    setTimeout(() => {
      this.setData({
        animationClass: 'animate-enter'
      });
    }, 300);
  },

  loadStickerDetail: function(id) {
    // 模拟加载贴纸详情数据
    const mockData = {
      id: id,
      word: 'NOTEBOOK',
      translation: '笔记本',
      image: '/images/notebook-sunset.jpg',
      category: '文具',
      example: 'Write down your ideas in the notebook.',
      captureDate: 'OCT 23, 2023',
      isFavorite: Math.random() > 0.5
    };

    this.setData({
      sticker: mockData
    });
  },

  setRandomBgColor: function() {
    const colors = [
      '#f8f9fa', '#fff5f5', '#f0fff4', '#f0f8ff', 
      '#fdf6e3', '#faf0e6', '#f5f5dc', '#f0f0f0'
    ];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    this.setData({
      bgColor: randomColor
    });
  },

  // 返回上一页
  goBack: function() {
    wx.navigateBack({
      delta: 1
    });
  },

  // 切换收藏状态
  toggleFavorite: function() {
    const currentFavorite = this.data.sticker.isFavorite;
    
    this.setData({
      'sticker.isFavorite': !currentFavorite
    });

    // 触觉反馈
    wx.vibrateShort({
      type: 'light'
    });

    // 显示提示
    this.showToast(currentFavorite ? '已取消收藏' : '已添加收藏');
  },

  // 播放音频
  playAudio: function() {
    if (this.data.audioPlaying) return;

    this.setData({
      audioPlaying: true
    });

    // 模拟音频播放
    const audioContext = wx.createInnerAudioContext();
    audioContext.src = '/audio/notebook.mp3';
    
    audioContext.onPlay(() => {
      console.log('开始播放音频');
    });

    audioContext.onEnded(() => {
      this.setData({
        audioPlaying: false
      });
    });

    audioContext.onError((res) => {
      console.log('音频播放失败', res);
      this.setData({
        audioPlaying: false
      });
    });

    audioContext.play();

    // 触觉反馈
    wx.vibrateShort({
      type: 'light'
    });

    // 3秒后自动停止播放状态
    setTimeout(() => {
      this.setData({
        audioPlaying: false
      });
    }, 3000);
  },

  // 显示删除模态框
  showDeleteModal: function() {
    this.setData({
      deleteModalVisible: true
    });

    // 触觉反馈
    wx.vibrateShort({
      type: 'medium'
    });
  },

  // 关闭删除模态框
  closeDeleteModal: function() {
    this.setData({
      deleteModalVisible: false
    });
  },

  // 确认删除贴纸
  confirmDelete: function() {
    this.setData({
      deleteModalVisible: false
    });

    // 执行删除操作
    wx.showLoading({
      title: '删除中...'
    });

    setTimeout(() => {
      wx.hideLoading();
      this.showToast('删除成功');

      // 返回上一页
      setTimeout(() => {
        wx.navigateBack();
      }, 1500);
    }, 1000);

    // 触觉反馈
    wx.vibrateShort({
      type: 'heavy'
    });
  },

  // 分享贴纸
  shareSticker: function() {
    this.setData({
      shareModalVisible: true
    });

    // 触觉反馈
    wx.vibrateShort({
      type: 'medium'
    });
  },

  // 关闭分享模态框
  closeShareModal: function() {
    this.setData({
      shareModalVisible: false
    });
  },

  // 防止点击穿透
  preventClose: function() {
    // 空函数，防止点击穿透
  },

  // 导出贴纸
  exportSticker: function() {
    wx.showLoading({
      title: '导出中...'
    });

    // 模拟导出过程
    setTimeout(() => {
      wx.hideLoading();
      this.showToast('贴纸已导出为高清原图');
    }, 2000);

    // 触觉反馈
    wx.vibrateShort({
      type: 'medium'
    });
  },

  // 编辑贴纸
  editSticker: function() {
    wx.navigateTo({
      url: `/pages/sticker-edit/sticker-edit?id=${this.data.sticker.id}`
    });
  },

  // 保存海报到相册
  savePoster: function() {
    wx.showLoading({
      title: '生成中...'
    });

    // 模拟海报生成和保存
    setTimeout(() => {
      wx.hideLoading();
      this.showToast('海报已保存至相册');
      this.closeShareModal();
    }, 2000);

    // 触觉反馈
    wx.vibrateShort({
      type: 'heavy'
    });
  },

  // 显示Toast提示
  showToast: function(message) {
    this.setData({
      toastVisible: true,
      toastMessage: message
    });

    // 3秒后自动隐藏
    setTimeout(() => {
      this.setData({
        toastVisible: false
      });
    }, 3000);
  },

  // 页面分享配置
  onShareAppMessage: function() {
    return {
      title: `我的单词贴纸：${this.data.sticker.word}`,
      path: `/pages/sticker-detail/sticker-detail?id=${this.data.sticker.id}`,
      imageUrl: this.data.sticker.image
    };
  },

  onShareTimeline: function() {
    return {
      title: `LensVocab - ${this.data.sticker.word}`,
      imageUrl: this.data.sticker.image
    };
  }
});
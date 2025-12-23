// pages/adjust/adjust.js
Page({
  data: {
    imageUrl: '',
    adjustments: {
      brightness: 50,
      contrast: 50,
      saturation: 50
    }
  },

  onLoad: function (options) {
    if (options.imageUrl) {
      this.setData({
        imageUrl: decodeURIComponent(options.imageUrl)
      });
    }
  },

  onSliderChange: function(e) {
    const type = e.currentTarget.dataset.type;
    const value = e.detail.value;
    
    this.setData({
      [`adjustments.${type}`]: value
    });
  },

  onConfirm: function() {
    // 应用调整并返回
    wx.navigateBack();
  },

  onReset: function() {
    this.setData({
      adjustments: {
        brightness: 50,
        contrast: 50,
        saturation: 50
      }
    });
  }
});
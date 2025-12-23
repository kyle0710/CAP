// pages/assets/assets.js
Page({
  data: {
    assets: []
  },

  onLoad: function (options) {
    this.loadAssets();
  },

  loadAssets: function() {
    // 加载资源数据
    this.setData({
      assets: [
        { id: 1, name: '动物图标包', type: 'icons', size: '2.5MB', downloaded: true },
        { id: 2, name: '食物贴纸包', type: 'stickers', size: '5.1MB', downloaded: false },
        { id: 3, name: '交通工具音效', type: 'sounds', size: '8.3MB', downloaded: true }
      ]
    });
  },

  onAssetTap: function(e) {
    const assetId = e.currentTarget.dataset.id;
    const asset = this.data.assets.find(item => item.id === assetId);
    
    if (asset.downloaded) {
      wx.showToast({
        title: '已下载',
        icon: 'success'
      });
    } else {
      this.downloadAsset(assetId);
    }
  },

  downloadAsset: function(assetId) {
    wx.showLoading({
      title: '下载中...'
    });
    
    // 模拟下载
    setTimeout(() => {
      wx.hideLoading();
      wx.showToast({
        title: '下载完成',
        icon: 'success'
      });
      
      // 更新状态
      const assets = this.data.assets.map(item => {
        if (item.id === assetId) {
          return { ...item, downloaded: true };
        }
        return item;
      });
      
      this.setData({ assets });
    }, 2000);
  }
});
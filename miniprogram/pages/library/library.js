// pages/library/library.js
Page({
  data: {
    libraries: []
  },

  onLoad: function (options) {
    this.loadLibraries();
  },

  loadLibraries: function() {
    // 加载词库数据
    console.log('加载词库列表');
  },

  onLibraryTap: function(e) {
    const libraryId = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/word-library/word-library?id=${libraryId}`
    });
  }
});
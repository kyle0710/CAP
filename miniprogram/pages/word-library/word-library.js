// pages/word-library/word-library.js
Page({
  data: {
    library: null,
    words: [],
    searchText: ''
  },

  onLoad: function (options) {
    if (options.id) {
      this.loadLibrary(options.id);
    }
  },

  loadLibrary: function(id) {
    // 加载词库详情
    this.setData({
      library: {
        id: id,
        name: '基础英语词库',
        description: '包含日常生活中常用的英语单词',
        wordCount: 150
      },
      words: [
        { id: 1, word: 'hello', translation: '你好', category: '问候' },
        { id: 2, word: 'goodbye', translation: '再见', category: '问候' },
        { id: 3, word: 'apple', translation: '苹果', category: '食物' },
        { id: 4, word: 'book', translation: '书', category: '学习用品' }
      ]
    });
  },

  onSearchInput: function(e) {
    this.setData({
      searchText: e.detail.value
    });
    this.filterWords();
  },

  filterWords: function() {
    // 实现搜索过滤逻辑
    console.log('搜索:', this.data.searchText);
  },

  onWordTap: function(e) {
    const wordId = e.currentTarget.dataset.id;
    console.log('点击单词:', wordId);
  }
});
// pages/stats/stats.js
Page({
  data: {
    totalWords: 0,
    learnedWords: 0,
    studyDays: 0,
    accuracy: 0,
    recentStats: []
  },

  onLoad: function (options) {
    this.loadStats();
  },

  loadStats: function() {
    // 加载统计数据
    this.setData({
      totalWords: 150,
      learnedWords: 89,
      studyDays: 15,
      accuracy: 85,
      recentStats: [
        { date: '2023-12-20', words: 12 },
        { date: '2023-12-19', words: 8 },
        { date: '2023-12-18', words: 15 }
      ]
    });
  }
});
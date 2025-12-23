// pages/review-session/review-session.js
Page({
  data: {
    currentIndex: 0,
    words: [],
    showAnswer: false,
    score: 0
  },

  onLoad: function (options) {
    if (options.stickerId) {
      this.loadWords(options.stickerId);
    }
  },

  loadWords: function(stickerId) {
    // 加载复习单词
    this.setData({
      words: [
        { id: 1, word: 'cat', translation: '猫', image: '/images/cat.png' },
        { id: 2, word: 'dog', translation: '狗', image: '/images/dog.png' },
        { id: 3, word: 'bird', translation: '鸟', image: '/images/bird.png' }
      ]
    });
  },

  onShowAnswer: function() {
    this.setData({
      showAnswer: true
    });
  },

  onCorrect: function() {
    this.setData({
      score: this.data.score + 1
    });
    this.nextWord();
  },

  onWrong: function() {
    this.nextWord();
  },

  nextWord: function() {
    const nextIndex = this.data.currentIndex + 1;
    
    if (nextIndex >= this.data.words.length) {
      // 复习完成
      this.showResult();
    } else {
      this.setData({
        currentIndex: nextIndex,
        showAnswer: false
      });
    }
  },

  showResult: function() {
    const accuracy = Math.round((this.data.score / this.data.words.length) * 100);
    
    wx.showModal({
      title: '复习完成',
      content: `正确率: ${accuracy}%`,
      showCancel: false,
      success: () => {
        wx.navigateBack();
      }
    });
  }
});
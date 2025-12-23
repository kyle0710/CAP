// pages/font-demo/font-demo.js
Page({
  data: {
    examples: [
      {
        type: 'heading',
        font: 'Lora',
        text: 'LensVocab - 视觉语言学习',
        description: '标题使用 Lora 衬线体，带有书卷气息'
      },
      {
        type: 'content',
        font: 'Lora',
        text: '通过拍照识别物品，将真实世界转化为个性化的语言学习材料。每一次发现都是一次学习的机会。',
        description: '正文内容使用 Lora，优雅易读'
      },
      {
        type: 'word',
        font: 'Poppins',
        text: 'VOCABULARY',
        description: '英文单词使用 Poppins，现代清晰'
      },
      {
        type: 'translation',
        font: 'Lora',
        text: '词汇，单词',
        description: '翻译文本使用 Lora，人文感强'
      },
      {
        type: 'ui',
        font: 'Poppins',
        text: '开始学习',
        description: 'UI 按钮使用 Poppins，现代简洁'
      },
      {
        type: 'stats',
        font: 'Poppins',
        text: '1,250 PTS',
        description: '数据统计使用 Poppins，数字清晰'
      },
      {
        type: 'example',
        font: 'Lora',
        text: 'I need to expand my vocabulary to improve my English skills.',
        description: '例句使用 Lora，文学感强'
      }
    ]
  },

  onLoad: function (options) {
    
  },

  goBack: function() {
    wx.navigateBack()
  }
})
// pages/settings/settings.js
Page({
  data: {
    settings: [
      { key: 'notifications', title: '消息通知', type: 'switch', value: true },
      { key: 'sound', title: '音效', type: 'switch', value: true },
      { key: 'language', title: '语言设置', type: 'nav', value: '中文' },
      { key: 'about', title: '关于我们', type: 'nav', value: '' }
    ]
  },

  onLoad: function (options) {
    this.loadSettings();
  },

  loadSettings: function() {
    // 加载设置数据
    console.log('加载设置');
  },

  onSwitchChange: function(e) {
    const key = e.currentTarget.dataset.key;
    const value = e.detail.value;
    console.log(`设置 ${key} 为 ${value}`);
  },

  onSettingTap: function(e) {
    const key = e.currentTarget.dataset.key;
    console.log(`点击设置项: ${key}`);
  }
});
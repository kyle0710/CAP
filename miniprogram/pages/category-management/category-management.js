// pages/category-management/category-management.js
Page({
  data: {
    categories: [],
    showDeleteModal: false,
    categoryToDelete: {}
  },

  onLoad: function (options) {
    this.loadCategories();
  },

  loadCategories: function() {
    // 模拟从贴纸数据中提取分类信息
    // 在实际应用中，这里应该从全局数据或API获取
    const mockStickers = [
      { category: '食物', id: 1 },
      { category: '食物', id: 2 },
      { category: '文具', id: 3 },
      { category: '家具', id: 4 },
      { category: '自然', id: 5 }
    ];

    // 统计每个分类的贴纸数量
    const categoryStats = {};
    mockStickers.forEach(sticker => {
      if (categoryStats[sticker.category]) {
        categoryStats[sticker.category]++;
      } else {
        categoryStats[sticker.category] = 1;
      }
    });

    // 转换为分类数组
    const categories = Object.keys(categoryStats).map((name, index) => ({
      id: index + 1,
      name: name,
      count: categoryStats[name],
      isEditing: false
    }));

    this.setData({
      categories: categories
    });
  },

  // 返回上一页
  goBack: function() {
    wx.navigateBack();
  },

  // 点击分类卡片（可以扩展为查看分类详情）
  onCategoryTap: function(e) {
    const categoryId = e.currentTarget.dataset.id;
    const index = e.currentTarget.dataset.index;
    
    // 如果当前不在编辑模式，可以添加其他交互逻辑
    if (!this.data.categories[index].isEditing) {
      console.log('查看分类详情:', categoryId);
      // 这里可以跳转到分类详情页面或显示更多信息
    }
  },

  // 开始编辑分类名称
  onEditCategory: function(e) {
    const index = e.currentTarget.dataset.index;
    const categories = [...this.data.categories];
    
    // 先关闭其他正在编辑的项目
    categories.forEach((item, i) => {
      if (i !== index) {
        item.isEditing = false;
      }
    });
    
    // 切换当前项目的编辑状态
    categories[index].isEditing = true;
    
    this.setData({
      categories: categories
    });
  },

  // 输入分类名称
  onNameInput: function(e) {
    const index = e.currentTarget.dataset.index;
    const value = e.detail.value;
    const categories = [...this.data.categories];
    
    categories[index].name = value;
    this.setData({
      categories: categories
    });
  },

  // 保存编辑
  onSaveEdit: function(e) {
    const index = e.currentTarget.dataset.index;
    const categories = [...this.data.categories];
    
    // 验证名称不能为空
    if (!categories[index].name.trim()) {
      wx.showToast({
        title: '分类名称不能为空',
        icon: 'none',
        duration: 2000
      });
      return;
    }
    
    // 检查是否与其他分类重名
    const currentName = categories[index].name.trim();
    const isDuplicate = categories.some((cat, i) => 
      i !== index && cat.name === currentName
    );
    
    if (isDuplicate) {
      wx.showToast({
        title: '分类名称已存在',
        icon: 'none',
        duration: 2000
      });
      return;
    }
    
    categories[index].isEditing = false;
    categories[index].name = currentName;
    
    this.setData({
      categories: categories
    });
    
    // 这里可以调用API保存到后端
    wx.showToast({
      title: '保存成功',
      icon: 'success',
      duration: 1500
    });
    
    // 触发全局事件，通知其他页面分类已更新
    this.notifyGlobalCategoryUpdate(categories[index]);
  },

  // 删除分类
  onDeleteCategory: function(e) {
    const index = e.currentTarget.dataset.index;
    const category = this.data.categories[index];
    
    this.setData({
      categoryToDelete: { ...category, index: index },
      showDeleteModal: true
    });
  },

  // 确认删除
  onConfirmDelete: function() {
    const index = this.data.categoryToDelete.index;
    const categories = [...this.data.categories];
    const deletedCategory = categories[index];
    
    categories.splice(index, 1);
    
    this.setData({
      categories: categories,
      showDeleteModal: false,
      categoryToDelete: {}
    });
    
    wx.showToast({
      title: '删除成功',
      icon: 'success',
      duration: 1500
    });
    
    // 触发全局事件，通知其他页面分类已删除
    this.notifyGlobalCategoryDelete(deletedCategory);
  },

  // 关闭删除弹窗
  closeDeleteModal: function() {
    this.setData({
      showDeleteModal: false,
      categoryToDelete: {}
    });
  },

  // 通知全局分类更新
  notifyGlobalCategoryUpdate: function(category) {
    // 这里可以通过全局事件或存储来通知其他页面
    // 例如使用 getApp().globalData 或 wx.setStorageSync
    console.log('分类已更新:', category);
    
    // 发送自定义事件
    const eventChannel = this.getOpenerEventChannel();
    if (eventChannel) {
      eventChannel.emit('categoryUpdated', category);
    }
  },

  // 通知全局分类删除
  notifyGlobalCategoryDelete: function(category) {
    console.log('分类已删除:', category);
    
    // 发送自定义事件
    const eventChannel = this.getOpenerEventChannel();
    if (eventChannel) {
      eventChannel.emit('categoryDeleted', category);
    }
  },

  // 阻止事件冒泡
  stopPropagation: function() {
    // 阻止事件冒泡
  },

  // 页面分享
  onShareAppMessage: function() {
    return {
      title: 'LensVocab - 分类管理',
      path: '/pages/category-management/category-management'
    };
  }
});
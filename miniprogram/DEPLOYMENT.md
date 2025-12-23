# LensVocab 微信小程序部署指南

## 部署前准备

### 1. 微信小程序账号
- 注册微信小程序账号：https://mp.weixin.qq.com/
- 获取 AppID 并配置到 `project.config.json`
- 配置服务器域名白名单

### 2. 开发环境
- 安装微信开发者工具：https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html
- 版本要求：1.05.0 或更高
- 基础库版本：2.19.4 或更高

### 3. 后端服务（可选）
如需完整功能，需要部署后端 API 服务：
- AI 图像识别服务
- 用户数据存储
- 积分系统管理

## 快速部署步骤

### 步骤 1：项目配置

1. **修改 AppID**
   ```json
   // project.config.json
   {
     "appid": "你的小程序AppID",
     "projectname": "lensvocab-miniprogram"
   }
   ```

2. **配置服务器域名**
   ```json
   // app.json (如果需要网络请求)
   {
     "networkTimeout": {
       "request": 10000,
       "downloadFile": 10000
     }
   }
   ```

3. **更新 API 地址**
   ```javascript
   // utils/api.js
   const BASE_URL = 'https://your-api-domain.com'
   ```

### 步骤 2：功能测试

1. **基础功能测试**
   - [ ] 登录注册流程
   - [ ] 相机拍照功能
   - [ ] 贴纸保存和查看
   - [ ] 个人资料管理

2. **兼容性测试**
   - [ ] iOS 设备测试
   - [ ] Android 设备测试
   - [ ] 不同屏幕尺寸适配

3. **性能测试**
   - [ ] 页面加载速度
   - [ ] 图片加载优化
   - [ ] 内存使用情况

### 步骤 3：上传发布

1. **代码上传**
   ```bash
   # 在微信开发者工具中
   1. 点击工具栏"上传"按钮
   2. 填写版本号（如：1.0.0）
   3. 填写项目备注
   4. 点击"上传"
   ```

2. **提交审核**
   ```bash
   # 在微信公众平台
   1. 登录 mp.weixin.qq.com
   2. 进入"版本管理"
   3. 选择开发版本
   4. 提交审核
   ```

3. **发布上线**
   ```bash
   # 审核通过后
   1. 在"版本管理"中找到审核版本
   2. 点击"发布"
   3. 确认发布
   ```

## 环境配置

### 开发环境
```javascript
// 开发环境配置
const config = {
  debug: true,
  apiUrl: 'https://dev-api.lensvocab.com',
  mockData: true
}
```

### 生产环境
```javascript
// 生产环境配置
const config = {
  debug: false,
  apiUrl: 'https://api.lensvocab.com',
  mockData: false
}
```

## 权限配置

### 必需权限
```json
{
  "permission": {
    "scope.camera": {
      "desc": "用于拍照识别物品"
    },
    "scope.writePhotosAlbum": {
      "desc": "用于保存识别结果"
    }
  }
}
```

### 可选权限
```json
{
  "permission": {
    "scope.userLocation": {
      "desc": "用于提供本地化服务"
    },
    "scope.userInfo": {
      "desc": "用于个性化推荐"
    }
  }
}
```

## 性能优化

### 1. 图片优化
```javascript
// 图片懒加载
<image lazy-load="{{true}}" />

// 图片压缩
wx.compressImage({
  src: imagePath,
  quality: 80
})
```

### 2. 代码分包
```json
{
  "subpackages": [
    {
      "root": "pages/advanced/",
      "pages": [
        "stats/stats",
        "settings/settings"
      ]
    }
  ]
}
```

### 3. 缓存策略
```javascript
// 数据缓存
wx.setStorageSync('userData', userData)

// 图片缓存
wx.downloadFile({
  url: imageUrl,
  success: (res) => {
    wx.saveFile({
      tempFilePath: res.tempFilePath
    })
  }
})
```

## 监控和分析

### 1. 错误监控
```javascript
// 全局错误处理
App({
  onError(error) {
    console.error('App Error:', error)
    // 上报错误信息
  }
})
```

### 2. 用户行为分析
```javascript
// 页面访问统计
Page({
  onShow() {
    // 统计页面访问
    wx.reportAnalytics('page_view', {
      page: 'home'
    })
  }
})
```

### 3. 性能监控
```javascript
// 性能监控
wx.reportPerformance(1001, 'pageLoadTime', 500)
```

## 常见问题解决

### Q1: 上传失败
**问题**：代码包超过 2MB 限制
**解决**：
- 删除不必要的文件
- 压缩图片资源
- 使用分包加载

### Q2: 审核被拒
**常见原因**：
- 功能描述不清晰
- 缺少必要的用户协议
- 界面存在问题

**解决方案**：
- 完善小程序描述
- 添加隐私政策
- 优化用户体验

### Q3: 性能问题
**问题**：页面加载缓慢
**解决**：
- 优化图片大小
- 减少网络请求
- 使用本地缓存

## 版本管理

### 版本号规范
```
主版本号.次版本号.修订号
例如：1.0.0
```

### 更新日志模板
```markdown
## v1.0.1 (2024-12-24)

### 新增功能
- ✨ 添加语音识别功能

### 问题修复
- 🐛 修复相机权限问题
- 🐛 优化图片加载性能

### 优化改进
- 💄 优化界面交互效果
- ⚡ 提升页面加载速度
```

## 运营建议

### 1. 用户增长
- 完善分享功能
- 设计邀请奖励机制
- 优化搜索关键词

### 2. 用户留存
- 每日签到奖励
- 学习进度提醒
- 个性化推荐

### 3. 数据分析
- 用户行为分析
- 功能使用统计
- 留存率监控

## 技术支持

如遇到部署问题，可通过以下方式获取帮助：

- 📧 邮箱：dev@lensvocab.com
- 📱 微信群：扫描小程序码
- 📖 文档：https://docs.lensvocab.com
- 🐛 问题反馈：https://github.com/lensvocab/issues

---

**注意事项**：
1. 首次发布需要经过微信审核，通常需要 1-7 个工作日
2. 确保所有功能在真机上测试正常
3. 遵守微信小程序平台规范和政策
4. 定期更新维护，保持用户体验
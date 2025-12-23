# LensVocab 字体使用指南

## 字体组合

本项目采用两种经典的 Google 字体组合：

### 1. Lora (衬线体 / Serif)
- **主要用途**：正文内容、翻译、例句、标题、卡片背面详细信息
- **视觉感受**：优雅的"书卷气"和文学感，适合语言学习场景，增加学术和人文氛围
- **备用字体**：Georgia, serif

### 2. Poppins (无衬线体 / Sans)
- **主要用途**：UI 界面元素、按钮、标签(Tags)、积分显示(PTS)、数据统计、英文单词本身
- **视觉感受**：几何形无衬线体，现代、规整且清爽，提供极佳的数字化界面阅读体验
- **备用字体**：sans-serif

## CSS 类名规范

### 字体族类
```css
.font-serif    /* Lora 衬线体 */
.font-sans     /* Poppins 无衬线体 */
```

### 内容文本类 (使用 Lora)
```css
.content-primary    /* 主要内容文本 */
.content-secondary  /* 次要内容文本 */
.content-muted      /* 弱化内容文本 */
```

### UI 元素类 (使用 Poppins)
```css
.ui-primary    /* 主要UI文本 */
.ui-secondary  /* 次要UI文本 */
.ui-small      /* 小号UI文本 */
```

### 标题类 (使用 Lora)
```css
.heading-xl    /* 特大标题 */
.heading-lg    /* 大标题 */
.heading-md    /* 中标题 */
.heading-sm    /* 小标题 */
```

### 英文单词类 (使用 Poppins)
```css
.word-primary    /* 主要单词样式 */
.word-secondary  /* 次要单词样式 */
.word-small      /* 小号单词样式 */
```

### 翻译文本类 (使用 Lora)
```css
.translation-primary    /* 主要翻译文本 */
.translation-secondary  /* 次要翻译文本 */
```

### 特殊用途类
```css
.btn-text        /* 按钮文本 (Poppins) */
.tag-text        /* 标签文本 (Poppins) */
.stats-number    /* 统计数字 (Poppins) */
.stats-label     /* 统计标签 (Poppins) */
.example-text    /* 例句文本 (Lora) */
.nav-text        /* 导航文本 (Poppins) */
.input-text      /* 输入框文本 (Poppins) */
```

## 使用示例

### 页面标题
```html
<text class="heading-lg">我的贴纸集</text>
```

### 英文单词
```html
<text class="word-primary">VOCABULARY</text>
```

### 翻译文本
```html
<text class="translation-primary">词汇，单词</text>
```

### 正文内容
```html
<text class="content-primary">通过拍照识别物品，将真实世界转化为个性化的语言学习材料。</text>
```

### 按钮文本
```html
<button class="btn">
  <text class="btn-text">开始学习</text>
</button>
```

### 统计数据
```html
<view class="stats">
  <text class="stats-number">1,250</text>
  <text class="stats-label">PTS</text>
</view>
```

## 自动应用规则

以下元素会自动应用相应的字体：

### 自动使用 Poppins 的元素
- `button`
- `.btn`
- `.tag`
- `.badge`
- `.nav-item`
- `.tab-item`
- `.action-btn`
- `.filter-item`

### 自动使用 Lora 的元素
- `h1, h2, h3, h4, h5, h6`
- `.title`
- `.heading`

### 特殊类自动应用
- `.word-text, .english-word, .vocabulary` → Poppins
- `.content-text, .translation, .example, .description` → Lora
- `.stats, .points, .score, .number, .counter` → Poppins

## 注意事项

1. **小程序字体限制**：微信小程序可能不支持直接导入 Google Fonts，需要使用系统字体作为备用方案

2. **性能考虑**：字体文件较大时，考虑使用 CDN 或本地字体文件

3. **兼容性**：确保在不同设备上都有合适的备用字体

4. **一致性**：严格按照字体使用规范，保持整个应用的视觉一致性

## 字体演示页面

访问 `pages/font-demo/font-demo` 页面可以查看所有字体样式的实际效果。
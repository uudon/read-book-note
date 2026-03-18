# 看书笔记 H5

一个读书心得分享平台，用户可以分享自己的读书笔记，查看他人的心得感悟。

## 项目特性

- 📱 移动端优先设计，完美适配微信内置浏览器
- 🎨 基于 Vant 4 移动端组件库，UI 简洁美观
- ⚡️ Vite 5 构建，开发体验优秀
- 💪 TypeScript 5 类型安全
- 🔄 Pinia 状态管理
- 🎯 支持下拉刷新、上拉加载
- 📝 支持 Markdown 笔记内容
- 🔍 支持全文搜索

## 技术栈

- Vue 3.4+ (Composition API)
- Vite 5.0+
- TypeScript 5.0+
- Pinia 2.1+
- Vue Router 4.2+
- Vant 4.8+
- Axios
- Day.js
- Markdown-it

## 开始使用

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

访问 http://localhost:5173

### 生产构建

```bash
npm run build
```

部署说明见：[`docs/06-部署文档.md`](./docs/06-%E9%83%A8%E7%BD%B2%E6%96%87%E6%A1%A3.md)

### 预览构建

```bash
npm run preview
```

## 项目结构

```
read-book-note-h5/
├── public/                 # 静态资源
├── src/
│   ├── assets/            # 资源文件
│   │   └── styles/        # 样式文件
│   ├── components/        # 公共组件
│   ├── views/            # 页面组件
│   ├── stores/           # Pinia 状态管理
│   ├── api/              # API 接口
│   ├── router/           # 路由配置
│   ├── types/            # TypeScript 类型定义
│   ├── utils/            # 工具函数
│   ├── App.vue           # 根组件
│   └── main.ts           # 入口文件
├── docs/                 # 项目文档
├── index.html
├── vite.config.ts
├── tsconfig.json
└── package.json
```

## 核心功能

### 1. 首页卡片流
- 展示所有读书笔记
- 支持下拉刷新、上拉加载
- 卡片式布局，信息展示清晰

### 2. 笔记详情
- 完整的读书心得展示
- 支持 Markdown 渲染
- 精彩摘录列表
- 评论功能
- 点赞、收藏、分享

### 3. 发布笔记
- 上传书封图片
- 填写书籍信息
- 编写读书心得
- 添加精彩摘录
- 添加标签

### 4. 搜索功能
- 支持书名、作者、关键词搜索
- 热门标签推荐
- 搜索历史记录

### 5. 个人中心
- 用户信息展示
- 数据统计
- 我的笔记、点赞、收藏

## 环境变量

创建 `.env.development` 和 `.env.production` 文件：

```bash
# .env.development
VITE_API_BASE_URL=http://localhost:3000/api

# .env.production
VITE_API_BASE_URL=https://api.readbooknote.com/api
VITE_WECHAT_APPID=your_wechat_appid
```

## 浏览器支持

- iOS Safari 10+
- Android Chrome 5+
- 微信内置浏览器
- 最新版 Chrome/Firefox/Safari

## 开发规范

### 命名规范
- 组件：PascalCase (如 `NoteCard.vue`)
- 文件夹：kebab-case (如 `note-detail/`)
- 变量/函数：camelCase (如 `getNoteList`)
- 常量：UPPER_SNAKE_CASE (如 `API_BASE_URL`)

### 提交规范

```bash
feat: 新功能
fix: 修复bug
docs: 文档更新
style: 代码格式调整
refactor: 重构
test: 测试相关
chore: 构建/工具变动
```

## License

MIT

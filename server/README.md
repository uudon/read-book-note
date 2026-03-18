# 看书笔记后端服务

《看书笔记》H5 应用的后端 API 服务。

## 技术栈

- Node.js + Express
- TypeScript
- Prisma ORM
- SQLite (开发) / MySQL (生产)
- JWT 认证

## 快速开始

### 1. 安装依赖

```bash
cd server
npm install
```

### 2. 初始化数据库

```bash
# 生成 Prisma Client
npm run prisma:generate

# 运行数据库迁移
npm run prisma:migrate

# 播种测试数据
npm run seed
```

### 3. 启动开发服务器

```bash
npm run dev
```

服务器将运行在 http://localhost:3000

## API 文档

### 认证接口

#### 微信登录
```http
POST /api/auth/wechat/login

{
  "code": "string",
  "userInfo": {
    "nickname": "string",
    "avatar": "string"
  }
}
```

### 笔记接口

#### 获取笔记列表
```http
GET /api/notes?page=1&size=10&sort=latest
```

#### 获取笔记详情
```http
GET /api/notes/:id
```

#### 发布笔记
```http
POST /api/notes
Authorization: Bearer {token}

{
  "cover": "string",
  "bookName": "string",
  "author": "string",
  "thought": "string",
  "excerpts": [{ "content": "string" }],
  "tags": ["string"]
}
```

#### 点赞
```http
POST /api/notes/:id/like
Authorization: Bearer {token}
```

### 用户接口

#### 获取用户信息
```http
GET /api/user/info
Authorization: Bearer {token}
```

#### 获取我的笔记
```http
GET /api/user/notes?page=1&size=10
Authorization: Bearer {token}
```

### 搜索接口

#### 搜索笔记
```http
GET /api/search?keyword=关键词&type=all
```

#### 获取热门标签
```http
GET /api/tags/hot
```

### 文件上传

#### 上传图片
```http
POST /api/upload/image
Authorization: Bearer {token}
Content-Type: multipart/form-data
```

## 项目结构

```
server/
├── src/
│   ├── routes/        # 路由定义
│   ├── services/      # 业务逻辑
│   ├── middleware/    # 中间件
│   ├── utils/         # 工具函数
│   ├── types/         # 类型定义
│   ├── index.ts       # 入口文件
│   └── seed.ts        # 种子数据
├── prisma/
│   └── schema.prisma  # 数据库模型
├── uploads/           # 上传文件目录
├── package.json
└── tsconfig.json
```

## 开发命令

```bash
npm run dev          # 开发模式（热重载）
npm run build        # 构建项目
npm start            # 生产模式
npm run prisma:generate  # 生成 Prisma Client
npm run prisma:migrate    # 运行数据库迁移
npm run prisma:studio     # 打开 Prisma Studio
npm run seed          # 播种测试数据
```

## 环境变量

复制 `.env` 文件并配置以下变量：

```env
PORT=3000
DATABASE_URL="file:./dev.db"
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=7d
UPLOAD_DIR=./uploads
MAX_FILE_SIZE=5242880
```

## 数据库管理

使用 Prisma Studio 查看和编辑数据：

```bash
npm run prisma:studio
```

访问 http://localhost:5555

## 测试账号

开发环境下可以使用任意 code 登录，系统会自动创建用户。

## License

MIT

import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { errorHandler } from './middleware/error'
import authRoutes from './routes/auth'
import userRoutes from './routes/user'
import noteRoutes from './routes/notes'
import commentRoutes from './routes/comments'
import searchRoutes from './routes/search'
import userContentRoutes from './routes/userRoutes'
import uploadRoutes from './routes/upload'
import tagRoutes from './routes/tags'

// 加载环境变量
dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000

// 中间件
app.use(cors())
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))

// 静态文件服务（用于上传的图片）
app.use('/uploads', express.static('uploads'))

// 健康检查
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// API 路由
app.use('/api/auth', authRoutes)
app.use('/api/user', userRoutes)
app.use('/api/notes', noteRoutes)
app.use('/api', commentRoutes)
app.use('/api/search', searchRoutes)
app.use('/api/user', userContentRoutes)
app.use('/api/upload', uploadRoutes)
app.use('/api/tags', tagRoutes)

// 错误处理
app.use(errorHandler)

// 启动服务器
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`)
  console.log(`📚 API endpoint: http://localhost:${PORT}/api`)
  console.log(`💚 Health check: http://localhost:${PORT}/health`)
})

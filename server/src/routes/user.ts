import { Router } from 'express'
import { UserService } from '../services/userService'
import { authMiddleware } from '../middleware/auth'
import { successResponse } from '../utils/response'

const router = Router()
const userService = new UserService()

// 获取用户信息
router.get('/info', authMiddleware, async (req, res) => {
  try {
    const userId = (req as any).userId
    const user = await userService.getUserById(userId)

    if (!user) {
      return successResponse(res, {
        id: userId,
        nickname: '用户',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg',
        noteCount: 0,
        likeCount: 0,
        favoriteCount: 0
      })
    }

    const stats = await userService.getUserStats(userId)

    return successResponse(res, {
      id: user.id,
      nickname: user.nickname,
      avatar: user.avatar,
      bio: user.bio,
      noteCount: stats.noteCount,
      likeCount: stats.likeCount,
      favoriteCount: stats.favoriteCount,
      createdAt: user.createdAt
    })
  } catch (error) {
    console.error('Get user error:', error)
    throw error
  }
})

// 更新用户信息
router.put('/info', authMiddleware, async (req, res) => {
  try {
    const userId = (req as any).userId
    const user = await userService.updateUser(userId, req.body)

    return successResponse(res, user, '更新成功')
  } catch (error) {
    console.error('Update user error:', error)
    throw error
  }
})

export default router

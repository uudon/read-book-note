import { Router } from 'express'
import { UserService } from '../services/userService'
import { generateToken } from '../utils/jwt'
import { successResponse, errorResponse } from '../utils/response'

const router = Router()
const userService = new UserService()

// 微信登录（开发环境模拟）
router.post('/wechat/login', async (req, res) => {
  try {
    const { code, userInfo } = req.body

    if (!code) {
      return errorResponse(res, 1001, 'code 不能为空')
    }

    const user = await userService.wechatLogin(code, userInfo)
    const token = generateToken({
      userId: user.id,
      openid: user.openid
    })

    return successResponse(res, {
      token,
      userInfo: {
        id: user.id,
        nickname: user.nickname,
        avatar: user.avatar,
        bio: user.bio
      }
    })
  } catch (error) {
    console.error('Login error:', error)
    return errorResponse(res, 1005, '登录失败')
  }
})

export default router

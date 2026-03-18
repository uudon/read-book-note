import { Request, Response, NextFunction } from 'express'
import { verifyToken } from '../utils/jwt'
import { errorResponse } from '../utils/response'

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const token = req.headers.authorization?.replace('Bearer ', '')

  if (!token) {
    return errorResponse(res, 1002, '未登录')
  }

  const payload = verifyToken(token)
  if (!payload) {
    return errorResponse(res, 1002, 'Token 无效或已过期')
  }

  (req as any).userId = payload.userId
  next()
}

export const optionalAuth = (req: Request, res: Response, next: NextFunction) => {
  const token = req.headers.authorization?.replace('Bearer ', '')

  if (token) {
    const payload = verifyToken(token)
    if (payload) {
      (req as any).userId = payload.userId
    }
  }

  next()
}

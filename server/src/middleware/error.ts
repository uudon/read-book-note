import { Request, Response, NextFunction } from 'express'
import { errorResponse } from '../utils/response'

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error('Error:', err)

  if (err.name === 'ValidationError') {
    return errorResponse(res, 1001, '参数错误: ' + err.message)
  }

  if (err.name === 'UnauthorizedError') {
    return errorResponse(res, 1002, '未登录')
  }

  return errorResponse(res, 1005, '服务器错误')
}

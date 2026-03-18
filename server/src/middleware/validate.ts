import { body, validationResult } from 'express-validator'
import { Request, Response, NextFunction } from 'express'
import { errorResponse } from '../utils/response'

export const handleValidationErrors = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    return errorResponse(res, 1001, errors.array()[0].msg)
  }
  next()
}

export const validateCreateNote = [
  body('bookName').notEmpty().withMessage('书名不能为空').trim().isLength({ max: 50 }).withMessage('书名最多50字'),
  body('author').notEmpty().withMessage('作者不能为空').trim().isLength({ max: 30 }).withMessage('作者最多30字'),
  body('thought').notEmpty().withMessage('笔记内容不能为空').trim().isLength({ max: 5000 }).withMessage('笔记内容最多5000字'),
  body('cover').optional().isString(),
  body('summary').optional().isString().isLength({ max: 200 }).withMessage('感想最多200字'),
  body('tags').optional().isArray(),
  handleValidationErrors
]

export const validateComment = [
  body('content').notEmpty().withMessage('评论内容不能为空').trim().isLength({ min: 1, max: 500 }).withMessage('评论内容1-500字'),
  handleValidationErrors
]

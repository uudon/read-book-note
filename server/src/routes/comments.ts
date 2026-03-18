import { Router } from 'express'
import { CommentService } from '../services/commentService'
import { authMiddleware } from '../middleware/auth'
import { validateComment } from '../middleware/validate'
import { successResponse, paginationResponse } from '../utils/response'

const router = Router()
const commentService = new CommentService()

// 获取评论列表
router.get('/:noteId/comments', async (req, res) => {
  try {
    const result = await commentService.getComments(req.params.noteId, {
      page: Number(req.query.page) || 1,
      size: Number(req.query.size) || 20
    })

    return paginationResponse(res, result.list, result.total, result.page, result.size)
  } catch (error) {
    console.error('Get comments error:', error)
    throw error
  }
})

// 发表评论
router.post('/:noteId/comments', authMiddleware, validateComment, async (req, res) => {
  try {
    const userId = (req as any).userId
    const comment = await commentService.createComment(req.params.noteId, userId, req.body.content)

    return successResponse(res, comment, '评论成功')
  } catch (error) {
    console.error('Create comment error:', error)
    throw error
  }
})

// 删除评论
router.delete('/comments/:id', authMiddleware, async (req, res) => {
  try {
    const userId = (req as any).userId
    await commentService.deleteComment(req.params.id, userId)

    return successResponse(res, null, '删除成功')
  } catch (error) {
    console.error('Delete comment error:', error)
    throw error
  }
})

export default router

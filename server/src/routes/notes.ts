import { Router } from 'express'
import { NoteService } from '../services/noteService'
import { authMiddleware, optionalAuth } from '../middleware/auth'
import { validateCreateNote } from '../middleware/validate'
import { successResponse, paginationResponse } from '../utils/response'

const router = Router()
const noteService = new NoteService()

// 获取笔记列表
router.get('/', optionalAuth, async (req, res) => {
  try {
    const userId = (req as any).userId
    const result = await noteService.getNotes({
      ...req.query,
      userId,
      page: Number(req.query.page) || 1,
      size: Number(req.query.size) || 10
    })

    return paginationResponse(res, result.list, result.total, result.page, result.size)
  } catch (error) {
    console.error('Get notes error:', error)
    throw error
  }
})

// 获取笔记详情
router.get('/:id', optionalAuth, async (req, res) => {
  try {
    const userId = (req as any).userId
    const note = await noteService.getNoteById(req.params.id, userId)

    if (!note) {
      return successResponse(res, null, '笔记不存在')
    }

    // 异步增加浏览量
    noteService.addView(req.params.id, userId, req.ip, req.get('User-Agent')).catch(() => {})

    return successResponse(res, note)
  } catch (error) {
    console.error('Get note error:', error)
    throw error
  }
})

// 发布笔记
router.post('/', authMiddleware, validateCreateNote, async (req, res) => {
  try {
    const userId = (req as any).userId
    const note = await noteService.createNote(userId, req.body)

    return successResponse(res, { id: note.id, createdAt: note.createdAt }, '发布成功')
  } catch (error) {
    console.error('Create note error:', error)
    throw error
  }
})

// 更新笔记
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const userId = (req as any).userId
    const note = await noteService.updateNote(req.params.id, userId, req.body)

    return successResponse(res, note, '更新成功')
  } catch (error) {
    console.error('Update note error:', error)
    throw error
  }
})

// 删除笔记
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const userId = (req as any).userId
    await noteService.deleteNote(req.params.id, userId)

    return successResponse(res, null, '删除成功')
  } catch (error) {
    console.error('Delete note error:', error)
    throw error
  }
})

// 点赞/取消点赞
router.post('/:id/like', authMiddleware, async (req, res) => {
  try {
    const userId = (req as any).userId
    const result = await noteService.toggleLike(req.params.id, userId)

    return successResponse(res, result, '操作成功')
  } catch (error) {
    console.error('Like note error:', error)
    throw error
  }
})

router.delete('/:id/like', authMiddleware, async (req, res) => {
  try {
    const userId = (req as any).userId
    const result = await noteService.toggleLike(req.params.id, userId)

    return successResponse(res, result, '操作成功')
  } catch (error) {
    console.error('Unlike note error:', error)
    throw error
  }
})

// 收藏/取消收藏
router.post('/:id/favorite', authMiddleware, async (req, res) => {
  try {
    const userId = (req as any).userId
    const result = await noteService.toggleFavorite(req.params.id, userId)

    return successResponse(res, result, '操作成功')
  } catch (error) {
    console.error('Favorite note error:', error)
    throw error
  }
})

router.delete('/:id/favorite', authMiddleware, async (req, res) => {
  try {
    const userId = (req as any).userId
    const result = await noteService.toggleFavorite(req.params.id, userId)

    return successResponse(res, result, '操作成功')
  } catch (error) {
    console.error('Unfavorite note error:', error)
    throw error
  }
})

// 增加浏览量
router.post('/:id/view', async (req, res) => {
  try {
    await noteService.addView(req.params.id)
    return successResponse(res, null)
  } catch (error) {
    console.error('Add view error:', error)
    throw error
  }
})

export default router

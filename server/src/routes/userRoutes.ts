import { Router } from 'express'
import { NoteService } from '../services/noteService'
import { authMiddleware } from '../middleware/auth'
import { paginationResponse } from '../utils/response'

const router = Router()
const noteService = new NoteService()

// 获取我的笔记
router.get('/notes', authMiddleware, async (req, res) => {
  try {
    const userId = (req as any).userId
    const result = await noteService.getNotes({
      userId,
      page: Number(req.query.page) || 1,
      size: Number(req.query.size) || 10
    })

    return paginationResponse(res, result.list, result.total, result.page, result.size)
  } catch (error) {
    console.error('Get my notes error:', error)
    throw error
  }
})

// 获取我的点赞
router.get('/likes', authMiddleware, async (req, res) => {
  try {
    const userId = (req as any).userId

    // 通过 likes 表获取点赞的笔记
    const { PrismaClient } = await import('@prisma/client')
    const prisma = new PrismaClient()

    const likes = await prisma.like.findMany({
      where: { userId, targetType: 1 },
      include: {
        note: {
          include: {
            user: {
              select: {
                id: true,
                nickname: true,
                avatar: true
              }
            }
          }
        }
      },
      orderBy: { createdAt: 'desc' },
      take: Number(req.query.size) || 10,
      skip: ((Number(req.query.page) || 1) - 1) * (Number(req.query.size) || 10)
    })

    const notes = likes
      .filter(l => l.note.status === 1)
      .map(l => ({
        ...l.note,
        tags: l.note.tags ? JSON.parse(l.note.tags) : [],
        isLiked: true,
        isFavorited: false,
        createdAt: l.note.createdAt.toISOString()
      }))

    return paginationResponse(res, notes, notes.length, Number(req.query.page) || 1, Number(req.query.size) || 10)
  } catch (error) {
    console.error('Get my likes error:', error)
    throw error
  }
})

// 获取我的收藏
router.get('/favorites', authMiddleware, async (req, res) => {
  try {
    const userId = (req as any).userId

    const { PrismaClient } = await import('@prisma/client')
    const prisma = new PrismaClient()

    const favorites = await prisma.favorite.findMany({
      where: { userId },
      include: {
        note: {
          include: {
            user: {
              select: {
                id: true,
                nickname: true,
                avatar: true
              }
            }
          }
        }
      },
      orderBy: { createdAt: 'desc' },
      take: Number(req.query.size) || 10,
      skip: ((Number(req.query.page) || 1) - 1) * (Number(req.query.size) || 10)
    })

    const notes = favorites
      .filter(f => f.note.status === 1)
      .map(f => ({
        ...f.note,
        tags: f.note.tags ? JSON.parse(f.note.tags) : [],
        isLiked: false,
        isFavorited: true,
        createdAt: f.note.createdAt.toISOString()
      }))

    return paginationResponse(res, notes, notes.length, Number(req.query.page) || 1, Number(req.query.size) || 10)
  } catch (error) {
    console.error('Get my favorites error:', error)
    throw error
  }
})

export default router

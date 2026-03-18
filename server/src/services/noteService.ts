import { PrismaClient } from '@prisma/client'
import type { CreateNoteDto, UpdateNoteDto } from '../types'

const prisma = new PrismaClient()

export class NoteService {
  async getNotes(params: { page?: number; size?: number; sort?: string; userId?: string }) {
    const { page = 1, size = 10, sort = 'latest', userId } = params
    const skip = (page - 1) * size

    const orderBy: any = {}
    if (sort === 'hot') {
      orderBy.likeCount = 'desc'
    } else {
      orderBy.createdAt = 'desc'
    }

    const where: any = { status: 1 }

    const [list, total] = await Promise.all([
      prisma.note.findMany({
        where,
        skip,
        take: size,
        orderBy,
        include: {
          user: {
            select: {
              id: true,
              nickname: true,
              avatar: true
            }
          }
        }
      }),
      prisma.note.count({ where })
    ])

    // 获取当前用户的点赞和收藏状态（如果有 userId）
    let likedSet = new Set<string>()
    let favoritedSet = new Set<string>()

    if (userId) {
      const [likes, favorites] = await Promise.all([
        prisma.like.findMany({
          where: { userId, targetType: 1 },
          select: { targetId: true }
        }),
        prisma.favorite.findMany({
          where: { userId },
          select: { noteId: true }
        })
      ])

      likedSet = new Set(likes.map(l => l.targetId))
      favoritedSet = new Set(favorites.map(f => f.noteId))
    }

    const notes = list.map(note => ({
      ...note,
      thought: note.thought.substring(0, 200), // 列表页只返回前200字
      tags: note.tags ? JSON.parse(note.tags) : [],
      isLiked: likedSet.has(note.id),
      isFavorited: favoritedSet.has(note.id),
      createdAt: note.createdAt.toISOString()
    }))

    return {
      list: notes,
      total,
      page,
      size,
      hasMore: page * size < total
    }
  }

  async getNoteById(id: string, userId?: string) {
    const note = await prisma.note.findFirst({
      where: { id, status: 1 },
      include: {
        user: {
          select: {
            id: true,
            nickname: true,
            avatar: true
          }
        },
        excerpts: {
          orderBy: { sortOrder: 'asc' }
        }
      }
    })

    if (!note) {
      return null
    }

    let isLiked = false
    let isFavorited = false

    if (userId) {
      const [like, favorite] = await Promise.all([
        prisma.like.findFirst({
          where: { userId, targetId: id, targetType: 1 }
        }),
        prisma.favorite.findFirst({
          where: { userId, noteId: id }
        })
      ])

      isLiked = !!like
      isFavorited = !!favorite
    }

    return {
      ...note,
      tags: note.tags ? JSON.parse(note.tags) : [],
      isLiked,
      isFavorited,
      createdAt: note.createdAt.toISOString()
    }
  }

  async createNote(userId: string, data: CreateNoteDto) {
    const { excerpts, tags, ...noteData } = data

    const note = await prisma.note.create({
      data: {
        ...noteData,
        userId,
        publishDate: data.publishDate ? new Date(data.publishDate) : null,
        tags: tags ? JSON.stringify(tags) : null,
        excerpts: excerpts ? {
          create: excerpts.map((e, index) => ({
            content: e.content,
            sortOrder: index
          }))
        } : undefined
      },
      include: {
        user: {
          select: {
            id: true,
            nickname: true,
            avatar: true
          }
        }
      }
    })

    return {
      ...note,
      tags: note.tags ? JSON.parse(note.tags) : [],
      isLiked: false,
      isFavorited: false,
      createdAt: note.createdAt.toISOString()
    }
  }

  async updateNote(id: string, userId: string, data: UpdateNoteDto) {
    // 检查权限
    const note = await prisma.note.findUnique({
      where: { id }
    })

    if (!note || note.userId !== userId) {
      throw new Error('无权限')
    }

    const { excerpts, tags, ...noteData } = data

    // 删除旧的摘录
    if (excerpts) {
      await prisma.excerpt.deleteMany({
        where: { noteId: id }
      })
    }

    const updated = await prisma.note.update({
      where: { id },
      data: {
        ...noteData,
        ...(tags && { tags: JSON.stringify(tags) }),
        ...(excerpts && {
          excerpts: {
            create: excerpts.map((e, index) => ({
              content: e.content,
              sortOrder: index
            }))
          }
        })
      },
      include: {
        user: {
          select: {
            id: true,
            nickname: true,
            avatar: true
          }
        }
      }
    })

    return {
      ...updated,
      tags: updated.tags ? JSON.parse(updated.tags) : [],
      createdAt: updated.createdAt.toISOString()
    }
  }

  async deleteNote(id: string, userId: string) {
    const note = await prisma.note.findUnique({
      where: { id }
    })

    if (!note || note.userId !== userId) {
      throw new Error('无权限')
    }

    await prisma.note.update({
      where: { id },
      data: { status: 0 }
    })
  }

  async toggleLike(noteId: string, userId: string) {
    const existing = await prisma.like.findFirst({
      where: {
        userId,
        targetId: noteId,
        targetType: 1
      }
    })

    if (existing) {
      await prisma.like.delete({
        where: { id: existing.id }
      })

      await prisma.note.update({
        where: { id: noteId },
        data: { likeCount: { decrement: 1 } }
      })

      const note = await prisma.note.findUnique({
        where: { id: noteId },
        select: { likeCount: true }
      })

      return { likeCount: note?.likeCount || 0, isLiked: false }
    } else {
      await prisma.like.create({
        data: {
          userId,
          targetId: noteId,
          targetType: 1
        }
      })

      await prisma.note.update({
        where: { id: noteId },
        data: { likeCount: { increment: 1 } }
      })

      const note = await prisma.note.findUnique({
        where: { id: noteId },
        select: { likeCount: true }
      })

      return { likeCount: note?.likeCount || 0, isLiked: true }
    }
  }

  async toggleFavorite(noteId: string, userId: string) {
    const existing = await prisma.favorite.findFirst({
      where: {
        userId,
        noteId
      }
    })

    if (existing) {
      await prisma.favorite.delete({
        where: { id: existing.id }
      })

      await prisma.note.update({
        where: { id: noteId },
        data: { favoriteCount: { decrement: 1 } }
      })

      return { isFavorited: false }
    } else {
      await prisma.favorite.create({
        data: {
          userId,
          noteId
        }
      })

      await prisma.note.update({
        where: { id: noteId },
        data: { favoriteCount: { increment: 1 } }
      })

      return { isFavorited: true }
    }
  }

  async addView(noteId: string, userId?: string, ip?: string, userAgent?: string) {
    await prisma.view.create({
      data: {
        noteId,
        userId,
        ip,
        userAgent
      }
    })

    await prisma.note.update({
      where: { id: noteId },
      data: { viewCount: { increment: 1 } }
    })
  }
}

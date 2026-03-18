import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export class SearchService {
  async searchNotes(params: {
    keyword?: string
    type?: string
    page?: number
    size?: number
    userId?: string
  }) {
    const { keyword, type = 'all', page = 1, size = 10, userId } = params

    // 参数验证
    if (!keyword || keyword.trim() === '') {
      return {
        list: [],
        total: 0,
        page,
        size,
        hasMore: false
      }
    }

    const skip = (page - 1) * size

    const where: any = {
      status: 1,
      OR: []
    }

    if (type === 'all' || type === 'book') {
      where.OR.push({ bookName: { contains: keyword } })
    }

    if (type === 'all' || type === 'author') {
      where.OR.push({ author: { contains: keyword } })
    }

    if (type === 'all' || type === 'content') {
      where.OR.push({ summary: { contains: keyword } })
      where.OR.push({ thought: { contains: keyword } })
    }

    const [list, total] = await Promise.all([
      prisma.note.findMany({
        where,
        skip,
        take: size,
        orderBy: { createdAt: 'desc' },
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

    // 获取当前用户的点赞和收藏状态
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
      thought: note.thought.substring(0, 200),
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

  async getHotTags(limit = 20) {
    const notes = await prisma.note.findMany({
      where: { status: 1 },
      select: { tags: true }
    })

    const tagMap = new Map<string, number>()

    notes.forEach(note => {
      if (note.tags) {
        try {
          const tags = JSON.parse(note.tags)
          tags.forEach((tag: string) => {
            tagMap.set(tag, (tagMap.get(tag) || 0) + 1)
          })
        } catch (e) {
          // ignore
        }
      }
    })

    const sorted = Array.from(tagMap.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, limit)
      .map(([tag, count]) => ({ tag, count }))

    return sorted
  }

  async getHotSearch(limit = 10) {
    // 简单实现：返回热门标签
    const tags = await this.getHotTags(limit)
    return tags.map(t => ({ keyword: t.tag, count: t.count }))
  }
}

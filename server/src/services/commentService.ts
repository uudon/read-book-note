import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export class CommentService {
  async getComments(noteId: string, params: { page?: number; size?: number }) {
    const { page = 1, size = 20 } = params
    const skip = (page - 1) * size

    const [list, total] = await Promise.all([
      prisma.comment.findMany({
        where: { noteId, status: 1 },
        skip,
        take: size,
        orderBy: { createdAt: 'asc' },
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
      prisma.comment.count({ where: { noteId, status: 1 } })
    ])

    const comments = list.map(comment => ({
      ...comment,
      createdAt: comment.createdAt.toISOString()
    }))

    return {
      list: comments,
      total,
      page,
      size,
      hasMore: page * size < total
    }
  }

  async createComment(noteId: string, userId: string, content: string) {
    const comment = await prisma.comment.create({
      data: {
        noteId,
        userId,
        content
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

    // 更新评论数
    await prisma.note.update({
      where: { id: noteId },
      data: { commentCount: { increment: 1 } }
    })

    return {
      ...comment,
      createdAt: comment.createdAt.toISOString()
    }
  }

  async deleteComment(id: string, userId: string) {
    const comment = await prisma.comment.findUnique({
      where: { id }
    })

    if (!comment || comment.userId !== userId) {
      throw new Error('无权限')
    }

    await prisma.comment.update({
      where: { id },
      data: { status: 0 }
    })

    // 更新评论数
    await prisma.note.update({
      where: { id: comment.noteId },
      data: { commentCount: { decrement: 1 } }
    })
  }
}

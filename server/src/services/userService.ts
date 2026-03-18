import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export class UserService {
  // 模拟微信登录（开发环境使用）
  async wechatLogin(code: string, userInfo?: any) {
    // 开发环境：使用固定的 openid
    const openid = `wx_${code}`

    let user = await prisma.user.findUnique({
      where: { openid }
    })

    if (!user) {
      user = await prisma.user.create({
        data: {
          openid,
          nickname: userInfo?.nickname || '读书人',
          avatar: userInfo?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=' + openid,
          gender: userInfo?.gender || 0
        }
      })
    }

    return user
  }

  async getUserById(id: string) {
    return await prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        nickname: true,
        avatar: true,
        bio: true,
        gender: true,
        createdAt: true,
        _count: {
          select: {
            notes: true,
            likes: true,
            favorites: true
          }
        }
      }
    })
  }

  async updateUser(id: string, data: any) {
    return await prisma.user.update({
      where: { id },
      data: {
        ...(data.nickname && { nickname: data.nickname }),
        ...(data.avatar && { avatar: data.avatar }),
        ...(data.bio !== undefined && { bio: data.bio })
      },
      select: {
        id: true,
        nickname: true,
        avatar: true,
        bio: true,
        gender: true
      }
    })
  }

  async getUserStats(id: string) {
    const [noteCount, likeCount, favoriteCount] = await Promise.all([
      prisma.note.count({ where: { userId: id, status: 1 } }),
      prisma.like.count({ where: { userId: id } }),
      prisma.favorite.count({ where: { userId: id } })
    ])

    return { noteCount, likeCount, favoriteCount }
  }
}

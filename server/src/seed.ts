import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('开始播种数据...')

  // 创建测试用户
  const user1 = await prisma.user.upsert({
    where: { openid: 'wx_test_user_1' },
    update: {},
    create: {
      openid: 'wx_test_user_1',
      nickname: '读书爱好者',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user1',
      bio: '热爱阅读，热爱生活'
    }
  })

  const user2 = await prisma.user.upsert({
    where: { openid: 'wx_test_user_2' },
    update: {},
    create: {
      openid: 'wx_test_user_2',
      nickname: '书虫小王',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user2',
      bio: '每天都要读书'
    }
  })

  console.log('✅ 创建用户成功')

  // 创建测试笔记
  const note1 = await prisma.note.create({
    data: {
      userId: user1.id,
      cover: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop',
      bookName: '被讨厌的勇气',
      author: '岸见一郎',
      publisher: '机械工业出版社',
      publishDate: new Date('2023-01-01'),
      isbn: '9787111601292',
      summary: '阿德勒心理学给了我很大启发，原来幸福可以自己选择。',
      thought: `# 《被讨厌的勇气》读书笔记

## 关于自由

阿德勒说："所谓自由，就是被别人讨厌。"这句话让我深受触动。我们总是太在意别人的看法，活在他人的期待中，却忘了自己真正想要的是什么。

## 关于目的论

弗洛伊德的原因论认为，现在的状态是由过去的经历决定的。而阿德勒的目的论则认为，我们是为了达到某种目的而选择了现在的状态。

这两种观点的差别在于：原因论让我们找借口，目的论让我们找解决办法。

## 关于课题分离

"一切烦恼都来自人际关系。"而解决人际关系的烦恼，就是要学会课题分离——分清什么是我的课题，什么是别人的课题。

不要去干涉别人的课题，也不要让别人干涉自己的课题。`,
      tags: JSON.stringify(['心理学', '成长', '阿德勒']),
      likeCount: 123,
      commentCount: 8,
      viewCount: 456,
      excerpts: {
        create: [
          { content: '一切烦恼都来自人际关系。', sortOrder: 0 },
          { content: '决定我们自身的不是过去的经历，而是我们赋予经历的意义。', sortOrder: 1 },
          { content: '所谓自由，就是被别人讨厌。', sortOrder: 2 }
        ]
      }
    }
  })

  const note2 = await prisma.note.create({
    data: {
      userId: user2.id,
      cover: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop',
      bookName: '三体',
      author: '刘慈欣',
      publisher: '重庆出版社',
      publishDate: new Date('2008-01-01'),
      summary: '科幻巨作，展现了人类与外星文明的博弈。',
      thought: `# 《三体》读书笔记

## 黑暗森林法则

宇宙就是一座黑暗森林，每个文明都是带枪的猎人，像幽灵般潜行于林间，轻轻拨开挡路的树枝，竭力不让脚步发出一点儿声音，连呼吸都小心翼翼。

他必须小心，因为林中到处都有与他一样潜行的猎人。如果他发现了别的生命，能做的只有一件事：开枪消灭之。

在这片森林中，他人就是地狱，就是永恒的威胁，任何暴露自己存在的生命都将很快被消灭。

## 降维打击

"毁灭你，与你何干？"这句话让我不寒而栗。高级文明对低级文明的打击，就像我们踩死一只蚂蚁一样随意。

这让我重新审视了人类在宇宙中的位置。`,
      tags: JSON.stringify(['科幻', '小说', '刘慈欣']),
      likeCount: 256,
      commentCount: 15,
      viewCount: 890,
      excerpts: {
        create: [
          { content: '给岁月以文明，而不是给文明以岁月。', sortOrder: 0 },
          { content: '弱小和无知不是生存的障碍，傲慢才是。', sortOrder: 1 },
          { content: '你们是虫子！', sortOrder: 2 }
        ]
      }
    }
  })

  const note3 = await prisma.note.create({
    data: {
      userId: user1.id,
      cover: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=600&fit=crop',
      bookName: '人类简史',
      author: '尤瓦尔·赫拉利',
      publisher: '中信出版社',
      summary: '从认知革命到科学革命，重新审视人类历史。',
      thought: `# 《人类简史》读书笔记

## 认知革命

人类之所以能统治地球，是因为我们能虚构故事，并共同相信这些故事。国家、法律、公司、金钱，都是我们共同想象的产物。

## 农业革命

农业革命不是人类的进步，而是史上最大的骗局。我们以为自己驯化了小麦，其实是小麦驯化了我们。

## 科学革命

科学革命的本质是"承认无知"。只有承认自己不知道，才有可能去探索未知。

## 未来

作者在书中展望了人类的未来，包括生物工程、仿生工程和人工智能。这些技术可能会创造出一种新的生命形式——智人。`,
      tags: JSON.stringify(['历史', '科普', '人类学']),
      likeCount: 189,
      commentCount: 12,
      viewCount: 567
    }
  })

  console.log('✅ 创建笔记成功')

  // 创建一些评论
  await prisma.comment.create({
    data: {
      noteId: note1.id,
      userId: user2.id,
      content: '写得真好！这本书我也读过，确实很有启发。'
    }
  })

  await prisma.comment.create({
    data: {
      noteId: note2.id,
      userId: user1.id,
      content: '黑暗森林法则太震撼了！'
    }
  })

  console.log('✅ 创建评论成功')

  // 创建一些点赞和收藏
  await prisma.like.create({
    data: {
      userId: user1.id,
      targetId: note2.id,
      targetType: 1
    }
  })

  await prisma.favorite.create({
    data: {
      userId: user2.id,
      noteId: note1.id
    }
  })

  console.log('✅ 创建点赞和收藏成功')
  console.log('🎉 数据播种完成！')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

import type { NoteItem } from '@/types'

export const seedNotes: NoteItem[] = [
  {
    id: 'note-001',
    bookTitle: '人类简史',
    author: '尤瓦尔·赫拉利',
    cover:
      'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=480&q=80',
    quote:
      '所谓幸福，往往不是拥有更多，而是明白自己真正需要什么。',
    summary: '把宏大历史读成了关于“人如何讲故事”的启发录。',
    content:
      '这本书最打动我的，不是宏观叙事本身，而是它不断提醒我们：文明的推进，很多时候靠的是共同相信的故事。读完以后我重新理解了制度、组织和身份认同，也开始反思自己每天默认接受的“共识”到底从哪里来。',
    tags: ['历史', '认知', '社会'],
    createdAt: '2026-03-15T09:30:00.000Z',
    user: {
      nickname: '纸上拾光',
      avatar:
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=80'
    },
    comments: [
      {
        id: 'comment-001',
        noteId: 'note-001',
        content: '“共同想象”这个角度真的很有意思，立刻想重读了。',
        createdAt: '2026-03-15T10:10:00.000Z',
        user: {
          nickname: '山月',
          avatar:
            'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=160&q=80'
        }
      }
    ]
  },
  {
    id: 'note-002',
    bookTitle: '被讨厌的勇气',
    author: '岸见一郎 / 古贺史健',
    cover:
      'https://images.unsplash.com/photo-1511108690759-009324a90311?auto=format&fit=crop&w=480&q=80',
    quote:
      '真正的自由，是有被别人讨厌的勇气，也仍然能够选择自己的生活。',
    summary: '它让我不再一味解释自己，而是开始对自己的选择负责。',
    content:
      '以前总担心自己是不是不够让人满意，所以做决定前会先想“别人怎么看”。这本书很直接地戳中了这种状态。读到“课题分离”时，有一种突然松一口气的感觉。不是不在乎关系，而是终于明白，边界感本身也是一种温柔。',
    tags: ['成长', '心理学', '治愈'],
    createdAt: '2026-03-14T12:00:00.000Z',
    user: {
      nickname: '晚风书架',
      avatar:
        'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=160&q=80'
    },
    comments: [
      {
        id: 'comment-002',
        noteId: 'note-002',
        content: '边界感也是温柔，这句很喜欢。',
        createdAt: '2026-03-14T13:30:00.000Z',
        user: {
          nickname: '拾页',
          avatar:
            'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80'
        }
      },
      {
        id: 'comment-003',
        noteId: 'note-002',
        content: '这本书真的很适合反复读。',
        createdAt: '2026-03-14T14:10:00.000Z',
        user: {
          nickname: '阿宁',
          avatar:
            'https://images.unsplash.com/photo-1502685104226-ee32379fefbe?auto=format&fit=crop&w=160&q=80'
        }
      }
    ]
  },
  {
    id: 'note-003',
    bookTitle: '小王子',
    author: '圣埃克苏佩里',
    cover:
      'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=480&q=80',
    quote: '真正重要的东西，用眼睛是看不见的，只能用心。',
    summary: '童话外壳下，是关于爱、责任和告别的成人寓言。',
    content:
      '每次重读《小王子》，感受都不一样。小时候觉得它梦幻，长大以后才意识到那些看似轻盈的段落里，其实写满了孤独、连接与责任。尤其是“驯养”那部分，总让我重新审视自己和重要之人的关系。',
    tags: ['文学', '小说', '温暖'],
    createdAt: '2026-03-13T08:20:00.000Z',
    user: {
      nickname: '云边书房',
      avatar:
        'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=160&q=80'
    },
    comments: []
  }
]

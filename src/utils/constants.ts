export const STORAGE_KEYS = {
  profile: 'read-book-note/profile',
  notes: 'read-book-note/notes'
} as const

export const DEFAULT_PROFILE = {
  nickname: '书页旅人',
  avatar:
    'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=160&q=80'
}

export const DEFAULT_COVER =
  'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=400&q=80'

export const HOT_TAGS = [
  '文学',
  '成长',
  '心理学',
  '历史',
  '职场',
  '小说',
  '哲学',
  '商业',
  '治愈',
  '方法论'
]

export const LIMITS = {
  nickname: 12,
  bookTitle: 40,
  author: 24,
  summary: 36,
  quote: 240,
  content: 4000,
  comment: 200,
  tag: 10,
  tagCount: 5
} as const

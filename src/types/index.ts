export interface LocalProfile {
  nickname: string
  avatar: string
}

export interface NoteAuthor {
  nickname: string
  avatar: string
}

export interface NoteComment {
  id: string
  noteId: string
  content: string
  createdAt: string
  user: NoteAuthor
}

export interface NoteItem {
  id: string
  bookTitle: string
  author: string
  cover: string
  quote: string
  content: string
  summary: string
  tags: string[]
  createdAt: string
  user: NoteAuthor
  comments: NoteComment[]
}

export interface NoteCardItem extends NoteItem {
  commentCount: number
  excerptPreview: string
  contentPreview: string
}

export interface CreateNoteInput {
  bookTitle: string
  author: string
  cover: string
  quote: string
  content: string
  summary: string
  tags: string[]
}

export interface CreateCommentInput {
  noteId: string
  content: string
}

export interface HomeFeedResponse {
  list: NoteCardItem[]
  total: number
}

export interface NoteDetailResponse {
  note: NoteItem
}

export interface ApiResult<T> {
  code: number
  message: string
  data: T
}

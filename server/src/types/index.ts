export interface ApiResponse<T = any> {
  code: number
  message: string
  data: T
}

export interface PageInfo {
  page: number
  size: number
  total?: number
  hasMore?: boolean
}

export interface JwtPayload {
  userId: string
  openid: string
}

export interface AuthRequest extends Request {
  userId?: string
  user?: any
}

export interface CreateNoteDto {
  cover: string
  bookName: string
  author: string
  publisher?: string
  publishDate?: string
  isbn?: string
  summary?: string
  thought: string
  excerpts?: { content: string }[]
  tags?: string[]
}

export interface UpdateNoteDto {
  cover?: string
  bookName?: string
  author?: string
  publisher?: string
  publishDate?: string
  isbn?: string
  summary?: string
  thought?: string
  excerpts?: { content: string }[]
  tags?: string[]
}

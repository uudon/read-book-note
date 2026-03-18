import { DEFAULT_PROFILE, STORAGE_KEYS } from '@/utils/constants'
import { readStorage, writeStorage } from '@/utils/storage'
import { truncate } from '@/utils/format'
import { seedNotes } from '@/mock/seed'
import type {
  CreateCommentInput,
  CreateNoteInput,
  HomeFeedResponse,
  LocalProfile,
  NoteCardItem,
  NoteComment,
  NoteDetailResponse,
  NoteItem
} from '@/types'

function createId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

function ensureSeedData() {
  const notes = readStorage<NoteItem[]>(STORAGE_KEYS.notes, [])
  if (!notes.length) {
    writeStorage(STORAGE_KEYS.notes, seedNotes)
    return seedNotes
  }
  return notes
}

function toCardItem(note: NoteItem): NoteCardItem {
  return {
    ...note,
    commentCount: note.comments.length,
    excerptPreview: truncate(note.quote, 80),
    contentPreview: truncate(note.content, 88)
  }
}

function readNotes() {
  return ensureSeedData().sort(
    (left, right) => new Date(right.createdAt).getTime() - new Date(left.createdAt).getTime()
  )
}

function writeNotes(notes: NoteItem[]) {
  writeStorage(STORAGE_KEYS.notes, notes)
}

export const noteService = {
  list(): HomeFeedResponse {
    const list = readNotes().map(toCardItem)
    return {
      list,
      total: list.length
    }
  },

  detail(id: string): NoteDetailResponse {
    const note = readNotes().find((item) => item.id === id)
    if (!note) {
      throw new Error('笔记不存在')
    }
    return { note }
  },

  create(input: CreateNoteInput, profile: LocalProfile = DEFAULT_PROFILE): NoteItem {
    const notes = readNotes()
    const note: NoteItem = {
      id: createId('note'),
      bookTitle: input.bookTitle,
      author: input.author,
      cover: input.cover,
      quote: input.quote,
      content: input.content,
      summary: input.summary,
      tags: input.tags,
      createdAt: new Date().toISOString(),
      user: {
        nickname: profile.nickname,
        avatar: profile.avatar
      },
      comments: []
    }

    writeNotes([note, ...notes])
    return note
  },

  createComment(input: CreateCommentInput, profile: LocalProfile = DEFAULT_PROFILE): NoteComment {
    const notes = readNotes()
    const index = notes.findIndex((item) => item.id === input.noteId)
    if (index === -1) {
      throw new Error('评论的笔记不存在')
    }

    const comment: NoteComment = {
      id: createId('comment'),
      noteId: input.noteId,
      content: input.content,
      createdAt: new Date().toISOString(),
      user: {
        nickname: profile.nickname,
        avatar: profile.avatar
      }
    }

    notes[index] = {
      ...notes[index],
      comments: [...notes[index].comments, comment]
    }
    writeNotes(notes)
    return comment
  }
}

import { ref } from 'vue'
import { defineStore } from 'pinia'
import { noteService } from '@/services/noteService'
import type { CreateCommentInput, CreateNoteInput, NoteCardItem, NoteItem } from '@/types'

export const useNoteStore = defineStore('note', () => {
  const noteList = ref<NoteCardItem[]>([])
  const currentNote = ref<NoteItem | null>(null)
  const loading = ref(false)

  async function fetchNoteList() {
    loading.value = true
    try {
      noteList.value = noteService.list().list
    } finally {
      loading.value = false
    }
  }

  async function fetchNoteDetail(id: string) {
    loading.value = true
    try {
      currentNote.value = noteService.detail(id).note
      return currentNote.value
    } finally {
      loading.value = false
    }
  }

  async function createNote(input: CreateNoteInput, avatar: string, nickname: string) {
    noteService.create(input, { avatar, nickname })
    await fetchNoteList()
  }

  async function createComment(input: CreateCommentInput, avatar: string, nickname: string) {
    noteService.createComment(input, { avatar, nickname })
    if (currentNote.value?.id === input.noteId) {
      await fetchNoteDetail(input.noteId)
    }
    await fetchNoteList()
  }

  return {
    noteList,
    currentNote,
    loading,
    fetchNoteList,
    fetchNoteDetail,
    createNote,
    createComment
  }
})

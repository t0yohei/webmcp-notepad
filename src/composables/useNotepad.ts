import { ref, computed } from 'vue'
import type { Note } from '@/types/Note'

const notes = ref<Note[]>([])

export function useNotepad() {
  const generateId = () => crypto.randomUUID()

  const createNote = (title: string, content: string = ''): Note => {
    const now = new Date()
    const note: Note = {
      id: generateId(),
      title,
      content,
      createdAt: now,
      updatedAt: now
    }
    notes.value.push(note)
    return note
  }

  const getNote = (id: string): Note | undefined => {
    return notes.value.find(n => n.id === id)
  }

  const updateNote = (id: string, updates: { title?: string; content?: string }): Note | null => {
    const note = notes.value.find(n => n.id === id)
    if (!note) return null

    if (updates.title !== undefined) note.title = updates.title
    if (updates.content !== undefined) note.content = updates.content
    note.updatedAt = new Date()
    return note
  }

  const deleteNote = (id: string): boolean => {
    const index = notes.value.findIndex(n => n.id === id)
    if (index === -1) return false
    notes.value.splice(index, 1)
    return true
  }

  const searchNotes = (query: string): Note[] => {
    const q = query.toLowerCase()
    return notes.value.filter(n =>
      n.title.toLowerCase().includes(q) ||
      n.content.toLowerCase().includes(q)
    )
  }

  const listNotes = (): Note[] => {
    return [...notes.value].sort((a, b) => 
      b.updatedAt.getTime() - a.updatedAt.getTime()
    )
  }

  return {
    notes: computed(() => notes.value),
    createNote,
    getNote,
    updateNote,
    deleteNote,
    searchNotes,
    listNotes
  }
}

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useNotepad } from './composables/useNotepad'
import { useNotepadTools } from './composables/useNotepadTools'
import type { Note } from './types/Note'

// Register WebMCP tools
useNotepadTools()

const { notes, createNote, getNote, updateNote, deleteNote, searchNotes } = useNotepad()

// UI State
const searchQuery = ref('')
const newNoteTitle = ref('')
const newNoteContent = ref('')
const selectedNoteId = ref<string | null>(null)
const editTitle = ref('')
const editContent = ref('')

// Computed
const displayedNotes = computed(() => {
  if (searchQuery.value.trim()) {
    return searchNotes(searchQuery.value)
  }
  return [...notes.value].sort((a, b) => 
    b.updatedAt.getTime() - a.updatedAt.getTime()
  )
})

const selectedNote = computed(() => {
  if (!selectedNoteId.value) return null
  return getNote(selectedNoteId.value) || null
})

// Actions
const handleCreateNote = () => {
  if (!newNoteTitle.value.trim()) return
  const note = createNote(newNoteTitle.value.trim(), newNoteContent.value)
  newNoteTitle.value = ''
  newNoteContent.value = ''
  selectNote(note)
}

const selectNote = (note: Note) => {
  selectedNoteId.value = note.id
  editTitle.value = note.title
  editContent.value = note.content
}

const handleUpdateNote = () => {
  if (!selectedNoteId.value) return
  updateNote(selectedNoteId.value, {
    title: editTitle.value,
    content: editContent.value
  })
}

const handleDeleteNote = (id: string) => {
  if (confirm('Delete this note?')) {
    deleteNote(id)
    if (selectedNoteId.value === id) {
      selectedNoteId.value = null
    }
  }
}

const closeEditor = () => {
  selectedNoteId.value = null
}

const formatDate = (date: Date) => {
  return date.toLocaleString('ja-JP')
}
</script>

<template>
  <div class="app">
    <header>
      <h1>📝 WebMCP Notepad</h1>
      <p class="subtitle">AI-powered notepad with WebMCP tools</p>
    </header>

    <main>
      <!-- Left Panel: Note List -->
      <aside class="note-list">
        <!-- Search -->
        <div class="search-box">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search notes..."
          />
        </div>

        <!-- Create New Note -->
        <div class="create-note">
          <input
            v-model="newNoteTitle"
            type="text"
            placeholder="New note title"
            @keyup.enter="handleCreateNote"
          />
          <button @click="handleCreateNote" :disabled="!newNoteTitle.trim()">
            + Add
          </button>
        </div>

        <!-- Notes List -->
        <ul class="notes">
          <li
            v-for="note in displayedNotes"
            :key="note.id"
            :class="{ active: selectedNoteId === note.id }"
            @click="selectNote(note)"
          >
            <div class="note-item">
              <span class="note-title">{{ note.title }}</span>
              <span class="note-date">{{ formatDate(note.updatedAt) }}</span>
            </div>
            <button class="delete-btn" @click.stop="handleDeleteNote(note.id)">
              ×
            </button>
          </li>
          <li v-if="displayedNotes.length === 0" class="empty">
            {{ searchQuery ? 'No notes found' : 'No notes yet' }}
          </li>
        </ul>
      </aside>

      <!-- Right Panel: Editor -->
      <section class="editor" v-if="selectedNote">
        <div class="editor-header">
          <input
            v-model="editTitle"
            type="text"
            class="edit-title"
            placeholder="Note title"
            @input="handleUpdateNote"
          />
          <button class="close-btn" @click="closeEditor">×</button>
        </div>
        <textarea
          v-model="editContent"
          class="edit-content"
          placeholder="Write your note..."
          @input="handleUpdateNote"
        ></textarea>
        <div class="editor-footer">
          <span>Created: {{ formatDate(selectedNote.createdAt) }}</span>
          <span>Updated: {{ formatDate(selectedNote.updatedAt) }}</span>
        </div>
      </section>

      <section class="editor empty-state" v-else>
        <div class="placeholder">
          <p>📝 Select a note or create a new one</p>
          <p class="hint">WebMCP tools available:</p>
          <ul>
            <li><code>create_note</code> - Create a new note</li>
            <li><code>get_note</code> - Get note by ID</li>
            <li><code>update_note</code> - Update a note</li>
            <li><code>delete_note</code> - Delete a note</li>
            <li><code>search_notes</code> - Search notes</li>
            <li><code>list_notes</code> - List all notes</li>
          </ul>
        </div>
      </section>
    </main>
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background: #1a1a2e;
  color: #eee;
  min-height: 100vh;
}

.app {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

header {
  text-align: center;
  padding: 20px 0;
  border-bottom: 1px solid #333;
  margin-bottom: 20px;
}

header h1 {
  font-size: 2rem;
  margin-bottom: 5px;
}

.subtitle {
  color: #888;
  font-size: 0.9rem;
}

main {
  display: flex;
  gap: 20px;
  flex: 1;
  min-height: 0;
}

.note-list {
  width: 320px;
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.search-box input,
.create-note input {
  width: 100%;
  padding: 10px 15px;
  border: 1px solid #333;
  border-radius: 8px;
  background: #16213e;
  color: #eee;
  font-size: 0.95rem;
}

.search-box input:focus,
.create-note input:focus {
  outline: none;
  border-color: #0f3460;
}

.create-note {
  display: flex;
  gap: 10px;
}

.create-note input {
  flex: 1;
}

.create-note button {
  padding: 10px 20px;
  background: #e94560;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: bold;
}

.create-note button:disabled {
  background: #444;
  cursor: not-allowed;
}

.notes {
  list-style: none;
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.notes li {
  display: flex;
  align-items: center;
  padding: 12px 15px;
  background: #16213e;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.2s;
}

.notes li:hover {
  background: #1a2744;
}

.notes li.active {
  background: #0f3460;
  border-left: 3px solid #e94560;
}

.notes li.empty {
  color: #666;
  cursor: default;
  justify-content: center;
}

.notes li.empty:hover {
  background: #16213e;
}

.note-item {
  flex: 1;
  min-width: 0;
}

.note-title {
  display: block;
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.note-date {
  display: block;
  font-size: 0.75rem;
  color: #666;
  margin-top: 4px;
}

.delete-btn {
  background: none;
  border: none;
  color: #666;
  font-size: 1.2rem;
  cursor: pointer;
  padding: 5px;
  line-height: 1;
}

.delete-btn:hover {
  color: #e94560;
}

.editor {
  flex: 1;
  display: flex;
  flex-direction: column;
  background: #16213e;
  border-radius: 12px;
  padding: 20px;
}

.editor.empty-state {
  justify-content: center;
  align-items: center;
}

.placeholder {
  text-align: center;
  color: #666;
}

.placeholder p {
  margin-bottom: 15px;
}

.placeholder .hint {
  font-size: 0.9rem;
  margin-top: 30px;
}

.placeholder ul {
  list-style: none;
  text-align: left;
  display: inline-block;
  margin-top: 10px;
}

.placeholder li {
  margin: 8px 0;
  font-size: 0.85rem;
}

.placeholder code {
  background: #0f3460;
  padding: 3px 8px;
  border-radius: 4px;
  font-family: 'Fira Code', monospace;
  color: #e94560;
}

.editor-header {
  display: flex;
  gap: 10px;
  margin-bottom: 15px;
}

.edit-title {
  flex: 1;
  padding: 10px 15px;
  border: none;
  border-bottom: 2px solid #333;
  background: transparent;
  color: #eee;
  font-size: 1.3rem;
  font-weight: bold;
}

.edit-title:focus {
  outline: none;
  border-bottom-color: #e94560;
}

.close-btn {
  background: none;
  border: none;
  color: #666;
  font-size: 1.5rem;
  cursor: pointer;
  padding: 5px 10px;
}

.close-btn:hover {
  color: #eee;
}

.edit-content {
  flex: 1;
  padding: 15px;
  border: none;
  border-radius: 8px;
  background: #1a1a2e;
  color: #eee;
  font-size: 1rem;
  line-height: 1.6;
  resize: none;
}

.edit-content:focus {
  outline: none;
}

.editor-footer {
  display: flex;
  justify-content: space-between;
  margin-top: 15px;
  font-size: 0.75rem;
  color: #666;
}
</style>

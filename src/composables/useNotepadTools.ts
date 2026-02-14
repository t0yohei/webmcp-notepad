import { onMounted, onUnmounted } from 'vue'
import '@mcp-b/global'
import { useNotepad } from './useNotepad'

export function useNotepadTools() {
  const { createNote, getNote, updateNote, deleteNote, searchNotes, listNotes } = useNotepad()
  const registrations: { unregister: () => void }[] = []

  onMounted(() => {
    // Tool: Create a new note
    registrations.push(
      navigator.modelContext.registerTool({
        name: 'create_note',
        description: 'Create a new note with a title and optional content',
        inputSchema: {
          type: 'object',
          properties: {
            title: { type: 'string', description: 'Title of the note' },
            content: { type: 'string', description: 'Content of the note (optional)' }
          },
          required: ['title']
        },
        async execute({ title, content }) {
          const note = createNote(title as string, content as string | undefined)
          return {
            content: [{
              type: 'text',
              text: JSON.stringify({
                success: true,
                message: `Note "${note.title}" created`,
                note: { id: note.id, title: note.title }
              })
            }]
          }
        }
      })
    )

    // Tool: Get a note by ID
    registrations.push(
      navigator.modelContext.registerTool({
        name: 'get_note',
        description: 'Get a note by its ID',
        inputSchema: {
          type: 'object',
          properties: {
            id: { type: 'string', description: 'ID of the note to retrieve' }
          },
          required: ['id']
        },
        async execute({ id }) {
          const note = getNote(id as string)
          if (!note) {
            return {
              content: [{ type: 'text', text: JSON.stringify({ success: false, message: 'Note not found' }) }]
            }
          }
          return {
            content: [{
              type: 'text',
              text: JSON.stringify({
                success: true,
                note: {
                  id: note.id,
                  title: note.title,
                  content: note.content,
                  createdAt: note.createdAt.toISOString(),
                  updatedAt: note.updatedAt.toISOString()
                }
              })
            }]
          }
        }
      })
    )

    // Tool: Update a note
    registrations.push(
      navigator.modelContext.registerTool({
        name: 'update_note',
        description: 'Update an existing note by ID',
        inputSchema: {
          type: 'object',
          properties: {
            id: { type: 'string', description: 'ID of the note to update' },
            title: { type: 'string', description: 'New title (optional)' },
            content: { type: 'string', description: 'New content (optional)' }
          },
          required: ['id']
        },
        async execute({ id, title, content }) {
          const note = updateNote(id as string, {
            title: title as string | undefined,
            content: content as string | undefined
          })
          if (!note) {
            return {
              content: [{ type: 'text', text: JSON.stringify({ success: false, message: 'Note not found' }) }]
            }
          }
          return {
            content: [{
              type: 'text',
              text: JSON.stringify({
                success: true,
                message: `Note "${note.title}" updated`,
                note: { id: note.id, title: note.title }
              })
            }]
          }
        }
      })
    )

    // Tool: Delete a note
    registrations.push(
      navigator.modelContext.registerTool({
        name: 'delete_note',
        description: 'Delete a note by its ID',
        inputSchema: {
          type: 'object',
          properties: {
            id: { type: 'string', description: 'ID of the note to delete' }
          },
          required: ['id']
        },
        async execute({ id }) {
          const success = deleteNote(id as string)
          return {
            content: [{
              type: 'text',
              text: JSON.stringify({
                success,
                message: success ? 'Note deleted' : 'Note not found'
              })
            }]
          }
        }
      })
    )

    // Tool: Search notes
    registrations.push(
      navigator.modelContext.registerTool({
        name: 'search_notes',
        description: 'Search notes by title or content',
        inputSchema: {
          type: 'object',
          properties: {
            query: { type: 'string', description: 'Search query' }
          },
          required: ['query']
        },
        async execute({ query }) {
          const results = searchNotes(query as string)
          return {
            content: [{
              type: 'text',
              text: JSON.stringify({
                success: true,
                count: results.length,
                notes: results.map(n => ({ id: n.id, title: n.title }))
              })
            }]
          }
        }
      })
    )

    // Tool: List all notes
    registrations.push(
      navigator.modelContext.registerTool({
        name: 'list_notes',
        description: 'List all notes (sorted by last updated)',
        inputSchema: {
          type: 'object',
          properties: {}
        },
        async execute() {
          const allNotes = listNotes()
          return {
            content: [{
              type: 'text',
              text: JSON.stringify({
                success: true,
                count: allNotes.length,
                notes: allNotes.map(n => ({
                  id: n.id,
                  title: n.title,
                  updatedAt: n.updatedAt.toISOString()
                }))
              })
            }]
          }
        }
      })
    )
  })

  onUnmounted(() => {
    registrations.forEach(r => r.unregister())
  })
}

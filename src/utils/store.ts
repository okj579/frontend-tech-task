import { createGlobalState, useSessionStorage } from "@vueuse/core"
import { reactive } from "vue"

export interface Note {
  id: string
  text: string
  cards?: Flashcard[]
}
export interface Flashcard {
  front: string
  back: string
}

const getId = () => Math.random().toString(36).slice(2)

export const useStore = createGlobalState(() => {
  const notes = useSessionStorage<Note[]>("notes", [])

  function addNote(text: string) {
    notes.value = [...notes.value, { id: getId(), text }]
    console.log('addNote', notes.value);
  }
  function updateNote(id: Note['id'], note: Partial<Note>) {
    notes.value = notes.value.map(n => n.id === id ? { ...n, ...note } : n)
    console.log('updateNote', notes.value);
  }
  function deleteNote(id: Note['id']) {
    notes.value = notes.value.filter(n => n.id !== id)
    console.log('deleteNote', notes.value);
  }

  return reactive({ notes, addNote, updateNote, deleteNote })
});
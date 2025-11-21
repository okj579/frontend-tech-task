<script setup lang="ts">
import { ref } from "vue"
import { generateCards } from "../utils/aiLogic"
import { type Note, useStore } from "../utils/store"

const props = defineProps<{note: Note}>()
const store = useStore();

const isLoading = ref(false);
const generate = async () => {
  isLoading.value = true;
  const cards = await generateCards(props.note.text)
  store.updateNote(props.note.id, { cards })
  isLoading.value = false;
}
</script>

<template>
  <div class="note">
    <strong>Notes</strong>
    <div class="text">{{ note.text }}</div>
    <div class="buttons">
      <button @click="store.deleteNote(note.id)">Delete</button>
      <button @click="generate">Generate Flashcards</button>
    </div>
  </div>
  <div v-if="isLoading" class="loading card">Loading...</div>
  <div v-else-if="note.cards" class="cards">
    <div v-for="card in note.cards" class="card">
      <strong>{{ card.front }}</strong>
      <p>{{ card.back }}</p>
    </div>
  </div>
</template>

<style scoped>
.note {
  position: relative;
  overflow: hidden;
  border: 1px solid #444;
  @media (prefers-color-scheme: light) {
    border-color: #ddd;
  }
  padding: 1rem;
  border-radius: 20px;
}
.text {
  white-space: pre-wrap;
  text-align: left;
}
.buttons {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  font-size: 12px;
  align-self: flex-start;
  margin-top: 10px;
}
.loading {
  width: 300px;
  place-self: center;
  text-align: center;
  font-size: 1.2rem;
}
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1rem;
}
.card {
  padding: 1rem;
  background: #444;
  @media (prefers-color-scheme: light) {
    background: #eee;
  }
  border-radius: 20px;
}
</style>

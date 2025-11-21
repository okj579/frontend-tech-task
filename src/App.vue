<script setup lang="ts">
import { ref } from "vue"
import Note from "./components/Note.vue"
import { useStore } from "./utils/store.ts"

const store = useStore();
const text = ref("");

const addNote = () => {
  store.addNote(text.value);
  text.value = "";
}
</script>

<template>
  <div class="container">
    <Note v-for="note in store.notes" :note />
    <form>
      <textarea v-model="text" rows="15" placeholder="Enter your notes here"/>
      <button type="submit" @click.prevent="addNote">Add Note</button>
    </form>
  </div>
</template>

<style scoped>
.container {
  display: grid;
  max-width: 100%;
  gap: 1rem;
}
form {
  display: grid;
  gap: 8px;
  textarea {
    height: 100px;
  }
}
</style>

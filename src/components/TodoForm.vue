<script setup>
import { ref } from 'vue'
import { useTodoStore } from '../stores/todo'

const store = useTodoStore()
const newTodo = ref('')

function handleSubmit() {
  const title = newTodo.value.trim()
  if (title) {
    store.addTodo(title)
    newTodo.value = ''
  }
}
</script>

<template>
  <form @submit.prevent="handleSubmit" class="flex gap-4 mb-8">
    <input 
      v-model="newTodo"
      type="text" 
      placeholder="What needs to be done?"
      class="flex-1 px-4 py-3 text-base border border-gray-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all placeholder:text-gray-400"
      autofocus
    />
    <button 
      type="submit" 
      class="px-6 font-medium bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer" 
      :disabled="!newTodo.trim()"
    >
      Add
    </button>
  </form>
</template>

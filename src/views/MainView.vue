<script setup>
import { onMounted } from 'vue'
import { useTodoStore } from '../stores/todo'
import TodoForm from '../components/TodoForm.vue'
import TodoList from '../components/TodoList.vue'
import TodoFilters from '../components/TodoFilters.vue'
import TodoStats from '../components/TodoStats.vue'
import TodoPagination from '../components/TodoPagination.vue'

const store = useTodoStore()

onMounted(() => {
  store.fetchTodos()
})
</script>

<template>
  <main class="min-h-screen py-8 bg-gray-50 text-gray-900">
    <h1 class="text-3xl font-bold text-center mb-8 text-emerald-600 tracking-tight">TODO Application</h1>
    
    <div class="max-w-xl mx-auto px-4 w-full">
      <TodoForm />
      <TodoFilters />
      <TodoList />
      <TodoPagination />
      <TodoStats />
    </div>
  </main>
</template>
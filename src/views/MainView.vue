<script setup>
import { ref, computed } from 'vue'
import TodoForm from '../components/TodoForm.vue'
import TodoList from '../components/TodoList.vue'
import TodoFilters from '../components/TodoFilters.vue'
import TodoStats from '../components/TodoStats.vue'

const todos = ref([])
const filter = ref('all')

const filteredTodos = computed(() => {
  if (filter.value === 'active') return todos.value.filter(t => !t.completed)
  if (filter.value === 'completed') return todos.value.filter(t => t.completed)
  return todos.value
})

const stats = computed(() => {
  return {
    total: todos.value.length,
    active: todos.value.filter(t => !t.completed).length,
    completed: todos.value.filter(t => t.completed).length
  }
})

function addTodo(title) {
  todos.value.unshift({
    id: Date.now(),
    title,
    completed: false
  })
}

function removeTodo(id) {
  todos.value = todos.value.filter(t => t.id !== id)
}

function toggleTodo(id) {
  const todo = todos.value.find(t => t.id === id)
  if (todo) todo.completed = !todo.completed
}

function setFilter(newFilter) {
  filter.value = newFilter
}
</script>

<template>
  <main class="min-h-screen py-8 bg-gray-50 text-gray-900">
    <h1 class="text-3xl font-bold text-center mb-8 text-emerald-600 tracking-tight">TODO Application</h1>
    
    <div class="max-w-xl mx-auto px-4 w-full">
      <TodoForm @add-todo="addTodo" />
      <TodoFilters :filter="filter" @set-filter="setFilter" />
      <TodoList 
        :todos="filteredTodos" 
        @toggle-todo="toggleTodo" 
        @remove-todo="removeTodo" 
      />
      <TodoStats :stats="stats" />
    </div>
  </main>
</template>
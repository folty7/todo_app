<script setup>
import { useTodoStore } from '../stores/todo'
import TodoItem from './TodoItem.vue'
import LoadingSpinner from './LoadingSpinner.vue'

const store = useTodoStore()
</script>

<template>
  <div class="mt-8">
    <div v-if="store.loading">
      <LoadingSpinner />
    </div>
    
    <div v-else-if="store.error" class="text-center py-4 text-red-600 bg-red-50 rounded-lg border border-red-200">
      {{ store.error }}
    </div>

    <div v-else-if="store.filteredTodos.length === 0" class="text-center py-12 text-gray-500 bg-gray-50/50 rounded-lg border-2 border-dashed border-gray-200">
      <p>No todos yet! Add one above.</p>
    </div>

    <!-- 
      TransitionGroup handles the list animations:
      - enter: sliding in from the left
      - leave: sliding out to the left
      - move: smooth reordering when items are added/removed/filtered
    -->
    <TransitionGroup 
      tag="ul" 
      enter-active-class="transition-all duration-500 ease-out"
      leave-active-class="transition-all duration-500 ease-in absolute w-full"
      enter-from-class="opacity-0 translate-x-8"
      leave-to-class="opacity-0 translate-x-8"
      move-class="transition-all duration-500 ease-in-out"
      class="space-y-3 relative"
    >
      <li v-for="todo in store.paginatedTodos" :key="todo.id" class="w-full">
        <TodoItem :todo="todo" />
      </li>
    </TransitionGroup>
  </div>
</template>

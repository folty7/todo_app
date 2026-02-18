<script setup>
import { useTodoStore } from '../stores/todo'

defineProps({
  todo: {
    type: Object,
    required: true
  }
})

const store = useTodoStore()
</script>

<template>
  <div 
    class="group flex items-center p-4 bg-white rounded-lg border border-gray-200 mb-2 transition-all hover:border-gray-300 hover:-translate-y-px hover:shadow-sm"
    :class="{ 'bg-gray-50 opacity-75': todo.completed }"
  >
    <label class="relative flex items-center justify-center w-6 h-6 cursor-pointer">
      <input 
        type="checkbox" 
        :checked="todo.completed"
        @change="store.toggleTodo(todo.id)"
        class="appearance-none w-5 h-5 border-2 border-gray-300 rounded checked:bg-emerald-600 checked:border-emerald-600 transition-colors cursor-pointer"
      />
      <svg 
        class="absolute w-3.5 h-3.5 text-white pointer-events-none opacity-0 transition-opacity duration-200"
        :class="{ 'opacity-100': todo.completed }"
        fill="none" 
        stroke="currentColor" 
        viewBox="0 0 24 24"
      >
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path>
      </svg>
    </label>
    
    <span 
      class="flex-1 mx-4 text-base break-all transition-colors"
      :class="todo.completed ? 'line-through text-gray-400' : 'text-gray-700'"
    >
      {{ todo.title }}
    </span>
    
    <button 
      class="text-gray-400 hover:text-red-500 hover:bg-red-50 rounded p-1 transition-colors text-2xl leading-none pb-2" 
      @click="store.removeTodo(todo.id)" 
      title="Delete todo"
    >
      &times;
    </button>
  </div>
</template>

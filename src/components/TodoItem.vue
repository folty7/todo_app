<script setup>
import { ref, nextTick } from 'vue'
import { useTodoStore } from '../stores/todo'

const props = defineProps({
  todo: {
    type: Object,
    required: true
  }
})

const store = useTodoStore()
const isEditing = ref(false)
const editTitle = ref('')
const editInput = ref(null)

function startEditing() {
  editTitle.value = props.todo.title
  isEditing.value = true
  nextTick(() => {
    editInput.value?.focus()
  })
}

function saveEdit() {
  if (isEditing.value && editTitle.value.trim() !== props.todo.title) {
    store.editTodo(props.todo.id, editTitle.value)
  }
  isEditing.value = false
}

function cancelEdit() {
  isEditing.value = false
  editTitle.value = props.todo.title
}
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
    
    <div class="flex-1 mx-4">
      <input 
        v-if="isEditing"
        ref="editInput"
        v-model="editTitle"
        @blur="saveEdit"
        @keyup.enter="saveEdit"
        @keyup.escape="cancelEdit"
        type="text"
        class="w-full px-2 py-1 text-base border border-emerald-500 rounded focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
      />
      <span 
        v-else
        class="block text-base break-all transition-colors cursor-text"
        :class="todo.completed ? 'line-through text-gray-400' : 'text-gray-700'"
        @dblclick="startEditing"
      >
        {{ todo.title }}
      </span>
    </div>
    
    <div class="flex gap-2">
      <button 
        class="text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 rounded p-1 transition-colors"
        @click="startEditing"
        title="Edit todo"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
      </button>

      <button 
        class="text-gray-400 hover:text-red-500 hover:bg-red-50 rounded p-1 transition-colors text-2xl leading-none pb-1 h-7 flex items-center" 
        @click="store.removeTodo(todo.id)" 
        title="Delete todo"
      >
        &times;
      </button>
    </div>
  </div>
</template>

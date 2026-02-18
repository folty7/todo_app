<script setup>
import { useTodoStore } from '../stores/todo'

const store = useTodoStore()
</script>

<template>
  <div v-if="store.totalPages > 1" class="flex justify-center items-center gap-4 mt-8 pt-4 pb-4">
    <button 
      @click="store.setPage(store.currentPage - 1)"
      :disabled="store.currentPage === 1"
      class="px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
    >
      Previous
    </button>
    
    <span class="text-sm font-medium text-gray-700">
      Page {{ store.currentPage }} of {{ store.totalPages }}
    </span>
    
    <button 
      @click="store.setPage(store.currentPage + 1)"
      :disabled="store.currentPage === store.totalPages"
      class="px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
    >
      Next
    </button>
  </div>
</template>

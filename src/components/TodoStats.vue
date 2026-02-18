<script setup>
import { useTodoStore } from '../stores/todo'

const store = useTodoStore()
</script>

<template>
  <div class="flex justify-around mt-8 pt-4 border-t border-gray-200">
    <div class="flex flex-col items-center">
      <span class="text-2xl font-bold text-emerald-600">{{ store.stats.total }}</span>
      <span class="text-xs text-gray-500 uppercase tracking-widest">Total</span>
    </div>
    <div class="flex flex-col items-center">
      <span class="text-2xl font-bold text-emerald-600">{{ store.stats.completed }}</span>
      <span class="text-xs text-gray-500 uppercase tracking-widest">Completed</span>
    </div>
    <div class="flex flex-col items-center">
      <span class="text-2xl font-bold text-emerald-600">{{ store.stats.active }}</span>
      <span class="text-xs text-gray-500 uppercase tracking-widest">Pending</span>
    </div>
  </div>
</template>

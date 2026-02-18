<script setup>
defineProps({
  filter: {
    type: String,
    required: true
  }
})

const emit = defineEmits(['set-filter'])
</script>

<template>
  <div class="flex justify-center gap-2 mb-6 pb-4 border-b border-gray-200">
    <button 
      v-for="f in ['all', 'active', 'completed']"
      :key="f"
      class="px-4 py-2 rounded-md font-medium text-sm transition-all capitalize cursor-pointer"
      :class="filter === f 
        ? 'text-emerald-700 bg-emerald-50 hover:bg-emerald-100' 
        : 'text-gray-600 hover:bg-gray-100'"
      @click="emit('set-filter', f)"
    >
      {{ f }}
    </button>
  </div>
</template>

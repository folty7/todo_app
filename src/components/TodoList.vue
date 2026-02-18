<script setup>
import TodoItem from './TodoItem.vue'

defineProps({
  todos: {
    type: Array,
    required: true
  }
})

const emit = defineEmits(['toggle-todo', 'remove-todo'])
</script>

<template>
  <div class="mt-8">
    <div v-if="todos.length === 0" class="text-center py-12 text-gray-500 bg-gray-50/50 rounded-lg border-2 border-dashed border-gray-200">
      <p>No todos yet! Add one above.</p>
    </div>

    <TransitionGroup 
      tag="ul" 
      enter-active-class="transition-all duration-500 ease-out"
      leave-active-class="transition-all duration-500 ease-in absolute w-full"
      enter-from-class="opacity-0 translate-x-8"
      leave-to-class="opacity-0 translate-x-8"
      move-class="transition-all duration-500 ease-in-out"
      class="space-y-3 relative"
    >
      <li v-for="todo in todos" :key="todo.id" class="w-full">
        <TodoItem 
          :todo="todo"
          @toggle="emit('toggle-todo', $event)" 
          @remove="emit('remove-todo', $event)"
        />
      </li>
    </TransitionGroup>
  </div>
</template>

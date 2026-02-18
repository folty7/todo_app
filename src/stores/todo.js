import { defineStore } from 'pinia'
import axios from 'axios'

export const useTodoStore = defineStore('todo', {
  state: () => ({
    todos: [],
    loading: false,
    error: null,
    filter: 'all'
  }),

  getters: {
    filteredTodos: (state) => {
      if (state.filter === 'active') return state.todos.filter(t => !t.completed)
      if (state.filter === 'completed') return state.todos.filter(t => t.completed)
      return state.todos
    },
    
    stats: (state) => {
      const total = state.todos.length
      const completed = state.todos.filter(t => t.completed).length
      return {
        total,
        completed,
        active: total - completed
      }
    }
  },

  actions: {
    async fetchTodos() {
      this.loading = true
      this.error = null
      try {
        // Try local storage first
        const stored = localStorage.getItem('todos')
        if (stored) {
          this.todos = JSON.parse(stored)
        } else {
          // Fetch from API
          const response = await axios.get('https://jsonplaceholder.typicode.com/todos?_limit=20')
          this.todos = response.data
        }
      } catch (err) {
        this.error = 'Failed to fetch todos'
        console.error(err)
      } finally {
        this.loading = false
      }
    },

    async addTodo(title) {
      if (!title.trim()) return

      const tempId = Date.now()
      const newTodo = {
        userId: 1,
        id: tempId,
        title,
        completed: false
      }

      // Optimistic update
      this.todos.unshift(newTodo)
      this.saveToLocalStorage()

      try {
        const response = await axios.post('https://jsonplaceholder.typicode.com/todos', {
          userId: 1,
          title,
          completed: false
        })
        // Update ID from server response if needed, though for this mock API ID specific
        // logic might conflict with local IDs. We'll keep our optimistic update.
      } catch (err) {
        this.error = 'Failed to add todo'
        // Rollback
        this.todos = this.todos.filter(t => t.id !== tempId)
        console.error(err)
      }
    },

    async toggleTodo(id) {
      const todo = this.todos.find(t => t.id === id)
      if (!todo) return

      // Optimistic updatre
      const originalState = todo.completed
      todo.completed = !todo.completed
      this.saveToLocalStorage()

      try {
        await axios.patch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
          completed: todo.completed
        })
      } catch (err) {
        this.error = 'Failed to update todo'
        todo.completed = originalState // Rollback
        console.error(err)
      }
    },

    async removeTodo(id) {
      const index = this.todos.findIndex(t => t.id === id)
      if (index === -1) return

      const deletedTodo = this.todos[index]
      this.todos.splice(index, 1)
      this.saveToLocalStorage()

      try {
        await axios.delete(`https://jsonplaceholder.typicode.com/todos/${id}`)
      } catch (err) {
        this.error = 'Failed to delete todo'
        this.todos.splice(index, 0, deletedTodo) // Rollback
        console.error(err)
      }
    },

    setFilter(filter) {
      this.filter = filter
    },

    saveToLocalStorage() {
      localStorage.setItem('todos', JSON.stringify(this.todos))
    }
  }
})

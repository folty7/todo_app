import { defineStore } from 'pinia'
import axios from 'axios'

export const useTodoStore = defineStore('todo', {
  state: () => ({
    todos: [],
    loading: false,
    error: null,
    filter: 'all',
    currentPage: 1,
    itemsPerPage: 20
  }),

  getters: {
    filteredTodos: (state) => {
      if (state.filter === 'active') return state.todos.filter(t => !t.completed)
      if (state.filter === 'completed') return state.todos.filter(t => t.completed)
      return state.todos
    },

    paginatedTodos: (state) => {
      const start = (state.currentPage - 1) * state.itemsPerPage
      const end = start + state.itemsPerPage
      return state.filteredTodos.slice(start, end)
    },

    totalPages: (state) => {
      return Math.ceil(state.filteredTodos.length / state.itemsPerPage)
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
          const response = await axios.get('https://jsonplaceholder.typicode.com/todos')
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

      this.loading = true
      this.error = null

      try {
        const response = await axios.post('https://jsonplaceholder.typicode.com/todos', {
          userId: 1,
          title,
          completed: false
        })
        
        // Use the ID from the server response if possible, but JSONPlaceholder returns 201 
        // for all new items which causes key collisions. We'll use Date.now() for unique IDs 
        // but wait for the "server response" success before updating UI.
        const newTodo = {
          userId: 1,
          id: Date.now(),
          title,
          completed: false
        }

        this.todos.unshift(newTodo)
        this.saveToLocalStorage()
        this.currentPage = 1
      } catch (err) {
        this.error = 'Failed to add todo'
        console.error(err)
      } finally {
        this.loading = false
      }
    },

    async toggleTodo(id) {
      const todo = this.todos.find(t => t.id === id)
      if (!todo) return

      this.loading = true
      this.error = null

      try {
        await axios.patch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
          completed: !todo.completed
        })
        
        // Update state only after successful API call
        todo.completed = !todo.completed
        this.saveToLocalStorage()
      } catch (err) {
        this.error = 'Failed to update todo'
        console.error(err)
      } finally {
        this.loading = false
      }
    },

    async removeTodo(id) {
      this.loading = true
      this.error = null

      try {
        await axios.delete(`https://jsonplaceholder.typicode.com/todos/${id}`)
        
        // Update state only after successful API call
        const index = this.todos.findIndex(t => t.id === id)
        if (index !== -1) {
          this.todos.splice(index, 1)
          this.saveToLocalStorage()
          
          if (this.paginatedTodos.length === 0 && this.currentPage > 1) {
            this.currentPage--
          }
        }
      } catch (err) {
        this.error = 'Failed to delete todo'
        console.error(err)
      } finally {
        this.loading = false
      }
    },

    setFilter(filter) {
      this.filter = filter
      this.currentPage = 1
    },
    
    setPage(page) {
      if (page >= 1 && page <= this.totalPages) {
        this.currentPage = page
      }
    },

    saveToLocalStorage() {
      localStorage.setItem('todos', JSON.stringify(this.todos))
    }
  }
})

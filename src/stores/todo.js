import { defineStore } from 'pinia'
import axios from 'axios'

export const useTodoStore = defineStore('todo', {
  state: () => ({
    todos: [],
    loading: false,
    error: null,
    filter: 'all', // 'all' | 'active' | 'completed'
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
    /**
     * Initializes the store by loading from localStorage or fetching from API
     */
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

    /**
     * Adds a new todo item.
     * Uses PESSIMISTIC update pattern:
     * 1. Send request to API (Post payload does NOT include ID, as server generates it)
     * 2. Wait for success
     * 3. Update local state
     * 
     * Rationale for ID generation:
     * JSONPlaceholder always returns ID 201 for new items, which causes key collision errors locally.
     * In a real app, the server would return a unique UUID/ID.
     * Here, we simulate that unique ID using Date.now() + random() to ensure robustness.
     * 
     * @param {string} title 
     */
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
        // for all new items which causes key collisions (duplicate keys).
        // Solution: Use a client-side generator to ensure uniqueness for this demo.
        const newTodo = {
          userId: 1,
          id: Date.now() + Math.random(), // Ensuring uniqueness better than just Date.now()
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
        
        // Update state only after successful API call (Pessimistic update)
        // This ensures the UI reflects the actual server state
        todo.completed = !todo.completed
        this.saveToLocalStorage()
      } catch (err) {
        this.error = 'Failed to update todo'
        console.error(err)
      } finally {
        this.loading = false
      }
    },

    async editTodo(id, newTitle) {
      if (!newTitle.trim()) return

      const todo = this.todos.find(t => t.id === id)
      if (!todo) return

      this.loading = true
      this.error = null

      try {
        await axios.patch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
          title: newTitle
        })
        
        // Update state only after successful API call
        todo.title = newTitle
        this.saveToLocalStorage()
      } catch (err) {
        this.error = 'Failed to update todo title'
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
        
        // Update state only after successful API call (Pessimistic update)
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

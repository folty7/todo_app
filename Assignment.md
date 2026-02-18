# Finax - Junior Developer Technical Assignment
## Todo List Application

**Estimated Time:** 4-6 hours

---

## 📋 General Requirements

### What We'll Evaluate:
- Code quality and organization
- Component architecture (FE) / API design (BE)
- Best practices and coding standards
- Git usage and commit messages
- Documentation quality
- Problem-solving approach

### Submission:
1. Create a public GitHub repository
2. Include a comprehensive README.md with:
    - Setup instructions
    - How to run the application
    - Any assumptions or decisions you made
    - Technologies used
3. Send us the repository link

---

## 🎨 Frontend Assignment

### Tech Stack (Required):
- **Vue 3** with **Composition API**
- **Pinia** for state management
- **Axios** for HTTP requests
- **LocalStorage** for state initialization
- **JSONPlaceholder API** (https://jsonplaceholder.typicode.com/todos) as the backend
- Your choice of CSS framework or plain CSS

### Functional Requirements:

#### 1. Todo List Display
- Fetch todos from JSONPlaceholder API (`/todos`)
- Display todos in a clean, organized list
- Show todo title and completion status
- Implement pagination or lazy loading (max 20 todos per page)

#### 2. Todo Management
- **Create** new todos
- **Edit** existing todos (title)
- **Delete** todos
- **Toggle** completion status (completed/uncompleted)
- **Filter** todos by status (all/completed/uncompleted)

#### 3. State Persistence
- Save todos to **LocalStorage** on every change
- On app initialization, load todos from LocalStorage if available
- If LocalStorage is empty, fetch from API

#### 4. Component Structure (Important!)
Create **at least 4-5 reusable components**, for example:
- `TodoList.vue` - main container
- `TodoItem.vue` - individual todo item
- `TodoForm.vue` - form for creating/editing
- `TodoFilters.vue` - filter controls
- `TodoStats.vue` - statistics (total, completed, pending)

### Technical Requirements:

#### Composition API:
```javascript
// Example expected structure
<script setup>
import { ref, computed, onMounted } from 'vue'
import { useTodoStore } from '@/stores/todo'

const todoStore = useTodoStore()
// Your code here...
</script>
```

#### Pinia Store:
Create a store that handles:
- Todos state
- Actions for CRUD operations
- Getters for filtered/computed data
- LocalStorage sync

#### Bonus Points:
- Loading states during API calls
- Error handling with user feedback
- Input validation
- Responsive design
- Keyboard shortcuts
- Unit tests (Vitest/Jest) - **optional**
- Animations/transitions

---

## 📝 Additional Guidelines

### Code Quality:
- Follow language-specific coding standards (PSR-12 for PHP, ESLint for JS)
- Use meaningful variable and function names
- Add comments for complex logic
- Keep functions small and focused (Single Responsibility Principle)

### Git Best Practices:
- Meaningful commit messages
- Logical commit structure
- Create a `.gitignore` file
- Branch strategy is a bonus (feature branches)

### README.md Must Include:
- Brief description of your implementation
- Technologies used (list all)
- Setup instructions (step by step)
- How to run the application
- API documentation (for Backend)
- Project structure overview
- Design decisions and trade-offs
- Future improvements (what you would add with more time)

---

## 🎯 Evaluation Criteria

| Criteria | Weight |
|----------|--------|
| Functionality | 35% |
| Code Quality | 30% |
| Architecture & Organization | 20% |
| Documentation | 15% |

---

## ❓ Questions?

If you have any questions about the assignment, feel free to email us at **blaha@finax.eu** with the subject line "Technical Assignment - [Your Name]".

**Good luck! We're excited to see your solution! 🚀**

---

**Finax Development Team**  
*Building the future of investing, one line of code at a time*

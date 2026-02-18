# Vue 3 + Vite Todo Application

This is a modern Todo application built with Vue 3, showcasing robust state management, API integration, and a responsive UI.

## Features

- **CRUD Operations**: Create, Read, Update (edit title & toggle completion), and Delete todos.
- **State Management**: Powered by [Pinia](https://pinia.vuejs.org/) for centralized and reactive state.
- **Persistence**: Automatically syncs state with `localStorage` to preserve data between reloads, with a fallback to fetching from [JSONPlaceholder API](https://jsonplaceholder.typicode.com/).
- **Filtering & Pagination**: client-side filtering (All/Active/Completed) and pagination logic.
- **Responsive Design**: Mobile-first UI built with [Tailwind CSS](https://tailwindcss.com/).
- **UX Enhancements**: Loading states, error handling, and smooth list transitions.

## Technologies Used

- **Vue 3** (Composition API via `<script setup>`)
- **Vite** (Build tool)
- **Pinia** (State Management)
- **Axios** (HTTP Client)
- **Tailwind CSS** (Styling)

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── LoadingSpinner.vue
│   ├── TodoFilters.vue
│   ├── TodoForm.vue
│   ├── TodoItem.vue
│   ├── TodoList.vue
│   ├── TodoPagination.vue
│   └── TodoStats.vue
├── stores/
│   └── todo.js         # Main Pinia store (Actions, Getters, State)
├── views/
│   └── MainView.vue    # Main application layout
├── App.vue             # Root component
└── main.js             # App entry point
```

## Setup and Run

1.  **Install dependencies:**
    ```sh
    npm install
    ```

2.  **Run development server:**
    ```sh
    npm run dev
    ```

3.  **Build for production:**
    ```sh
    npm run build
    ```

## Development Workflow & Design Decisions

### Git Strategy: Feature Branch Workflow
This project was developed using a standard **Feature Branch Workflow** to simulate a professional team environment and ensure `main` always remains stable.

1.  **Main Branch (`main`)**: 
    - Holds the production-ready code.
    - Protected branch rules would typically apply here.
2.  **Feature Branches (`feat/stores`, etc.)**: 
    - All new features (e.g., implementing Pinia, adding persistence) were developed in isolated branches.
    - Naming convention: `feat/<feature-name>` or `fix/<bug-name>`.
3.  **Merge Strategy**: 
    - Features were merged into `main` only after verification.
    - Used `git merge` to integrate changes, keeping a clear history of development steps.

### State Persistence & ID Generation
- **Hybrid Source**: The app initializes from `localStorage`. If empty, it fetches seed data from the API.
- **ID Management**: `JSONPlaceholder` API is read-only and always returns ID `201` for new items. To prevent key duplication errors in Vue's `v-for` loops, I implemented a client-side ID generator (using `Date.now() + Math.random()`). In a real-world scenario, the backend would return a unique database ID.

## Future Improvements

- **End-to-End Testing**: Add Cypress or Playwright tests.
- **Backend Integration**: Replace the mock API/LocalStorage with a real database (e.g., Firebase or Node.js/PostgreSQL).
- **Drag and Drop**: Allow users to reorder todos manually.

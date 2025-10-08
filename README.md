# 📝 React Task Manager

A simple task manager app built with React functional components and Hooks. Users can add, delete, and mark tasks as complete. Tasks are saved in local storage for persistence.

## 🚀 Features

- Add new tasks
- Mark tasks as complete/incomplete
- Delete tasks
- Persist tasks using `localStorage`
- Auto-focus input field on load
- Filters All/Incomplete/Completed (bonus)

## 🧰 Technologies

- React
- JavaScript (ES6+)
- CSS

## Hooks Explained

### useState

- In App.js: manages the filter state
- In TaskForm.js: manages the controlled input text

### useReducer

- In App.js: manages the tasks array (actions include add, toggle, delete)

### useEffect

- In App.js: saves tasks to localStorage whenever tasks chnages
- Tasks are lazily loaded from localStorage via the reducer's initializer (initFromStorage)

### useRef (bonus)

- In TaskForm.js this hook was used to store a reference to the input element and focuses it on mount for faster task entry

## 📦 Setup Instructions

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/react-task-manager.git
   cd react-task-manager
   ```

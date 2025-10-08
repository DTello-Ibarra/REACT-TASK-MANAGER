import React, { useState, useEffect, useReducer } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

const STORAGE_KEY = 'tasks';

function initFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function taskReducer(state, action) {
  switch (action.type) {
    case 'add': {
      const { text } = action;
      const newTask = { id: Date.now(), text, completed: false };
      return [...state, newTask];
    }
    case 'toggle': {
      const { id } = action;
      return state.map(t => (t.id === id ? { ...t, completed: !t.completed } : t));
    }
    case 'delete': {
      const { id } = action;
      return state.filter(t => t.id !== id);
    }
    default:
      return state;
  }
}

function App() {
  const [tasks, dispatch] = useReducer(taskReducer, [], initFromStorage);

  const [filter, setFilter] = useState ('all');

  // Load tasks from localStorage (commenting this out since added init to code)
  //useEffect(() => {
  //  const storedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
  //  setTasks(storedTasks);
  //}, []);

  // Save tasks to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (text) => {
  dispatch({ type: 'add', text });
  };

  const toggleTask = (id) => {
    dispatch({ type: 'toggle', id });
   };

  const deleteTask = (id) => {
    dispatch({ type: 'delete', id });
  };

  const visibleTasks = tasks.filter(t =>
    filter === 'completed' ? t.completed :
    filter === 'active'    ? !t.completed :
    true
  );

  return (
    <div className="app">
      <h1>📝 Task Manager</h1>
      <TaskForm addTask={addTask} />


      <div style={{ display: 'flex', gap: '0.5rem', margin: '0.75rem 0' }}>
        <button onClick={() => setFilter('all')} disabled={filter === 'all'}>All</button>
        <button onClick={() => setFilter('active')} disabled={filter === 'active'}>Incomplete</button>
        <button onClick={() => setFilter('completed')} disabled={filter === 'completed'}>Completed</button>
      </div>

      {/* Pass filtered list to TaskList */}
      <TaskList
        tasks={visibleTasks}
        toggleTask={toggleTask}
        deleteTask={deleteTask}
      />
    </div>
  );
}

export default App;

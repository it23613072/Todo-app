// DOM Elements
const todoInput = document.getElementById('todoInput');
const todoDate = document.getElementById('todoDate');
const todoTime = document.getElementById('todoTime');
const addBtn = document.getElementById('addBtn');
const todosList = document.getElementById('todosList');
const completedList = document.getElementById('completedList');
const completedSection = document.getElementById('completedSection');
const emptyState = document.getElementById('emptyState');
const minimizeBtn = document.getElementById('minimizeBtn');

let todos = [];

// Initialize
document.addEventListener('DOMContentLoaded', async () => {
  await loadTodos();
  renderTodos();
  setTodayDate();
});

// Set today's date as default
function setTodayDate() {
  const today = new Date().toISOString().split('T')[0];
  todoDate.value = today;
}

// Load todos from main process
async function loadTodos() {
  try {
    todos = await window.todoAPI.loadTodos();
  } catch (error) {
    console.error('Error loading todos:', error);
  }
}

// Add todo
addBtn.addEventListener('click', async () => {
  const text = todoInput.value.trim();
  const date = todoDate.value;
  const time = todoTime.value;

  if (!text) {
    alert('Please enter a task!');
    return;
  }

  const todo = {
    text,
    date,
    reminder: time
  };

  try {
    const newTodo = await window.todoAPI.addTodo(todo);
    todos.push(newTodo);
    renderTodos();
    todoInput.value = '';
    todoTime.value = '';
    setTodayDate();
    todoInput.focus();

    // Show success animation
    showNotification('Task added! 🎉');
  } catch (error) {
    console.error('Error adding todo:', error);
  }
});

// Delete todo
async function deleteTodo(id) {
  try {
    await window.todoAPI.deleteTodo(id);
    todos = todos.filter(todo => todo.id !== id);
    renderTodos();
    showNotification('Task removed! ✨');
  } catch (error) {
    console.error('Error deleting todo:', error);
  }
}

// Toggle todo completion
async function toggleTodo(id) {
  try {
    const updatedTodo = await window.todoAPI.toggleTodo(id);
    const todoIndex = todos.findIndex(t => t.id === id);
    if (todoIndex !== -1) {
      todos[todoIndex] = updatedTodo;
    }
    renderTodos();

    if (updatedTodo.completed) {
      showNotification('Great job! 🌟');
    }
  } catch (error) {
    console.error('Error toggling todo:', error);
  }
}

// Render todos
function renderTodos() {
  const activeTodos = todos.filter(t => !t.completed);
  const completedTodos = todos.filter(t => t.completed);

  // Render active todos
  if (activeTodos.length === 0) {
    todosList.innerHTML = '';
    emptyState.style.display = 'flex';
  } else {
    emptyState.style.display = 'none';
    todosList.innerHTML = activeTodos.map(todo => createTodoElement(todo)).join('');
    attachTodoListeners();
  }

  // Render completed todos
  if (completedTodos.length > 0) {
    completedSection.style.display = 'block';
    completedList.innerHTML = completedTodos.map(todo => createTodoElement(todo, true)).join('');
    attachTodoListeners();
  } else {
    completedSection.style.display = 'none';
  }
}

// Create todo element HTML
function createTodoElement(todo, isCompleted = false) {
  const dateObj = new Date(todo.date);
  const formattedDate = dateObj.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric'
  });

  const reminderTime = todo.reminder ? todo.reminder : '';

  return `
    <div class="todo-item ${todo.completed ? 'completed' : ''}" data-id="${todo.id}">
      <input 
        type="checkbox" 
        class="todo-checkbox" 
        ${todo.completed ? 'checked' : ''}
        data-id="${todo.id}"
      >
      <div class="todo-content">
        <div class="todo-text">${escapeHtml(todo.text)}</div>
        <div class="todo-meta">
          ${todo.date ? `<div class="todo-date">📅 ${formattedDate}</div>` : ''}
          ${todo.reminder ? `<div class="todo-time">🕐 ${reminderTime}</div>` : ''}
        </div>
      </div>
      <button class="todo-delete-btn" data-id="${todo.id}">×</button>
    </div>
  `;
}

// Attach event listeners
function attachTodoListeners() {
  // Checkboxes
  document.querySelectorAll('.todo-checkbox').forEach(checkbox => {
    checkbox.addEventListener('change', () => {
      toggleTodo(parseInt(checkbox.dataset.id));
    });
  });

  // Delete buttons
  document.querySelectorAll('.todo-delete-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      deleteTodo(parseInt(btn.dataset.id));
    });
  });
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Show notification
function showNotification(message) {
  const notification = document.createElement('div');
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    background: linear-gradient(135deg, #90D890, #B8E6B8);
    color: white;
    padding: 12px 20px;
    border-radius: 20px;
    box-shadow: 0 6px 16px rgba(144, 216, 144, 0.3);
    animation: slideIn 0.3s ease;
    font-weight: 500;
    z-index: 1000;
    pointer-events: none;
  `;
  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.animation = 'fadeOut 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  }, 2000);
}

// Minimize/Restore window
minimizeBtn.addEventListener('click', () => {
  const { ipcRenderer } = window;
  // This will be handled by a new IPC call
  window.todoAPI.minimizeWindow?.();
});

// Enter key to add todo
todoInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    addBtn.click();
  }
});

// Reminder notifications
function checkReminders() {
  const now = new Date();
  const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  const today = now.toISOString().split('T')[0];

  todos.forEach(todo => {
    if (
      !todo.completed &&
      todo.date === today &&
      todo.reminder === currentTime &&
      !todo.reminderShown
    ) {
      showReminderNotification(todo);
      todo.reminderShown = true;
    }
  });
}

function showReminderNotification(todo) {
  const notification = new Notification('Kavi\'s Todo Reminder', {
    body: `Time to: ${todo.text}`,
    icon: '☁️'
  });
}

// Check reminders every minute
setInterval(checkReminders, 60000);

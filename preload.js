const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('todoAPI', {
  loadTodos: () => ipcRenderer.invoke('load-todos'),
  saveTodos: (todos) => ipcRenderer.invoke('save-todos', todos),
  addTodo: (todo) => ipcRenderer.invoke('add-todo', todo),
  deleteTodo: (id) => ipcRenderer.invoke('delete-todo', id),
  toggleTodo: (id) => ipcRenderer.invoke('toggle-todo', id),
  minimizeWindow: () => ipcRenderer.invoke('minimize-window')
});

const { app, BrowserWindow, ipcMain, Menu } = require('electron');
const path = require('path');
const fs = require('fs');
const os = require('os');

let mainWindow;
const dataFilePath = path.join(os.homedir(), '.kavis-todo', 'todos.json');

// Ensure data directory exists
function ensureDataDirectory() {
  const dataDir = path.dirname(dataFilePath);
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
}

// Load todos from file
function loadTodos() {
  try {
    if (fs.existsSync(dataFilePath)) {
      const data = fs.readFileSync(dataFilePath, 'utf-8');
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('Error loading todos:', error);
  }
  return [];
}

// Save todos to file
function saveTodos(todos) {
  try {
    ensureDataDirectory();
    fs.writeFileSync(dataFilePath, JSON.stringify(todos, null, 2), 'utf-8');
  } catch (error) {
    console.error('Error saving todos:', error);
  }
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 400,
    height: 550,
    frame: false,
    transparent: false,
    alwaysOnTop: true,
    skipTaskbar: false,
    icon: path.join(__dirname, 'node_modules', 'images', 'icon.jpg'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
      enableRemoteModule: false,
      sandbox: true
    }
  });

  mainWindow.loadFile('index.html');

  // Keep window on top
  mainWindow.setAlwaysOnTop(true, 'floating');

  // Position window
  const { screen } = require('electron');
  const displays = screen.getAllDisplays();
  const primaryDisplay = displays[0];
  mainWindow.setPosition(
    primaryDisplay.bounds.width - 420,
    primaryDisplay.bounds.height - 570
  );

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.on('ready', () => {
  ensureDataDirectory();
  createWindow();

  // Create context menu
  const template = [
    {
      label: 'File',
      submenu: [
        { label: 'Exit', accelerator: 'CmdOrCtrl+Q', click: () => app.quit() }
      ]
    }
  ];

  const menu = Menu.buildFromTemplate(template);
  Menu.setApplicationMenu(menu);
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (mainWindow === null) {
    createWindow();
  }
});

// IPC Handlers
ipcMain.handle('load-todos', () => {
  return loadTodos();
});

ipcMain.handle('save-todos', (event, todos) => {
  saveTodos(todos);
  return { success: true };
});

ipcMain.handle('add-todo', (event, todo) => {
  const todos = loadTodos();
  const newTodo = {
    id: Date.now(),
    text: todo.text,
    date: todo.date,
    reminder: todo.reminder,
    completed: false,
    createdAt: new Date().toISOString()
  };
  todos.push(newTodo);
  saveTodos(todos);
  return newTodo;
});

ipcMain.handle('delete-todo', (event, id) => {
  let todos = loadTodos();
  todos = todos.filter(todo => todo.id !== id);
  saveTodos(todos);
  return { success: true };
});

ipcMain.handle('toggle-todo', (event, id) => {
  let todos = loadTodos();
  const todo = todos.find(t => t.id === id);
  if (todo) {
    todo.completed = !todo.completed;
    saveTodos(todos);
  }
  return todo;
});

ipcMain.handle('minimize-window', () => {
  if (mainWindow) {
    mainWindow.minimize();
  }
  return { success: true };
});

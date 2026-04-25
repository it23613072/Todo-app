# 📁 Project Structure

```
Kavi's Todo App
├── 📄 package.json           (Project configuration & dependencies)
├── 📄 main.js                (Electron main process - handles windows & data)
├── 📄 preload.js             (Security layer for IPC communication)
├── 📄 renderer.js            (Frontend logic - handles UI interactions)
├── 📄 index.html             (HTML structure of the app)
├── 📄 styles.css             (Beautiful styling - all the cute colors!)
│
├── 📜 README.md              (Full documentation)
├── 📜 QUICK_START.md         (Quick setup guide)
├── 📜 start.bat              (Easy launcher script for Windows)
├── 📜 .gitignore             (Tells git what to ignore)
│
└── 📁 node_modules/          (Created after npm install - all dependencies)
    └── electron/
    └── ...other packages...
```

## 🔑 Key Files Explained

### Backend Files
- **main.js**: Controls the window, file saving, app lifecycle
- **preload.js**: Secure communication between frontend and backend

### Frontend Files
- **index.html**: Structure of the app (buttons, inputs, etc.)
- **styles.css**: All the cute styling (cloud shape, colors, animations)
- **renderer.js**: Makes everything interactive (clicking, adding todos, etc.)

### Configuration
- **package.json**: Lists all dependencies and scripts to run

### Documentation
- **README.md**: Full documentation with features and customization
- **QUICK_START.md**: Step-by-step setup guide
- **start.bat**: Windows batch file to easily start the app

## 🚀 Getting Started

1. **First time only**: `npm install`
2. **Every time you want to run**: `npm start` or double-click `start.bat`

## 💾 Data Storage

When you create your first todo, the app creates:
```
C:\Users\[YourUsername]\.kavis-todo\todos.json
```

This file stores all your tasks and persists between sessions!

## 🎨 Customizing Colors

To change the app's appearance, edit **styles.css**:

Search for these color values:
- `#B8E6B8` - Soft green (buttons)
- `#FFB6C1` - Soft pink (delete buttons)
- `#fdf6f0` - Cream background
- `#c9a875` - Warm brown (text)

Replace with your favorite pastel colors!

## 📦 Dependencies

The app uses:
- **Electron**: Framework for desktop apps
- **Node.js/npm**: Runtime and package manager

That's it! Very minimal and fast.

---

Everything you need is in this folder. Just run it and start managing your tasks! 🎉

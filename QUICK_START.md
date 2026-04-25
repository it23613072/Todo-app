# 🎀 Kavi's Todo - Quick Start Guide

## Step 1: Install Node.js

Before running the app, you need to install Node.js:

1. Go to https://nodejs.org/
2. Download the LTS (Long Term Support) version
3. Run the installer and follow the instructions
4. Verify installation by opening Command Prompt and typing:
   ```
   node --version
   npm --version
   ```

## Step 2: Navigate to the App Folder

Open Command Prompt and navigate to the app directory:

```
cd "C:\Users\hp\OneDrive\Desktop\Hiru & Kavi\Todo app"
```

Or simply open the folder in File Explorer, then right-click in an empty area and select "Open in Terminal" or "Open PowerShell window here"

## Step 3: Install Dependencies

Run this command to install all required packages:

```
npm install
```

This will download and install Electron and other dependencies. This may take a few minutes the first time.

## Step 4: Run the App

Start the app with:

```
npm start
```

Or simply double-click `start.bat` from the app folder!

## Using Kavi's Todo

### ✏️ Adding Tasks
- Type your task in the text field
- Pick a due date (defaults to today)
- Optionally set a reminder time
- Click "+ Add" or press Enter

### ✅ Completing Tasks
- Click the checkbox next to a task
- Completed tasks move to the "✓ Completed" section
- Uncheck to move them back

### 🗑️ Deleting Tasks
- Click the "×" button on the right side of any task

### 📅 Understanding Reminders
- **Date**: Shows when the task is due
- **Time**: Shows the reminder time you set
- You'll get a notification at the set time (if app is running)

## 📍 Where Are My Todos Saved?

Your tasks are automatically saved to:
```
C:\Users\[YourUsername]\.kavis-todo\todos.json
```

This means:
- ✅ Todos survive app closes
- ✅ Todos survive computer restarts
- ✅ Todos survive Windows updates
- ✅ All data stays on your computer (no cloud sync)

## 🎨 Features

- **Always On Top**: App stays visible above other windows
- **Cloud Shape**: Cute cloud-shaped window with soft aesthetics
- **Soft Colors**: Pastel greens, pinks, oranges, and creams
- **Fast & Lightweight**: Starts quickly and uses minimal resources
- **No Internet Required**: Everything works offline

## ⚙️ Troubleshooting

### "npm is not recognized"
- Node.js wasn't installed correctly
- Restart your computer after installing Node.js
- Try installing again from https://nodejs.org/

### "Cannot find module 'electron'"
- Run `npm install` again in the app folder
- Make sure you're in the correct directory

### App Won't Start
1. Delete the `node_modules` folder
2. Run `npm install` again
3. Try `npm start`

### Todos Disappeared
- Check if the `.kavis-todo` folder exists in your home directory
- If not, the app will recreate it next time it starts
- Your data file might be here: `C:\Users\[YourUsername]\.kavis-todo\todos.json`

## 💡 Tips

- **Quick Add**: Press Enter instead of clicking the button
- **Always Visible**: App stays on top of all windows
- **Set Tomorrow**: When adding a task, click the date field and pick tomorrow
- **Mobile Friendly Display**: Window is small and perfect for a corner of your screen

## 🚀 Making the App Start at Boot (Optional)

To have Kavi's Todo start when Windows boots:

1. Right-click on `start.bat`
2. Select "Create shortcut"
3. Press `Win + R` and type: `shell:startup`
4. Drag the shortcut into the Startup folder
5. Now the app will start automatically when you log in!

## 🎉 Enjoy Your Cute Todo App!

Happy tasking! 💕☁️

---

**Need help?** Make sure Node.js is installed and you're running the commands in the correct folder.

# 🎀 Kavi's Todo - Cute Sticky Todo App

A beautiful, cloud-shaped sticky todo app that stays on your screen even after restart. Perfect for keeping track of your daily tasks with a cute girly aesthetic!

## Features

✨ **Cloud-Shaped Window** - Floating sticky app with a cute cloud design  
📌 **Always On Top** - Stays visible above other windows  
💾 **Persistent Storage** - Your todos are saved automatically and restored after restart  
📅 **Date & Time Reminders** - Set due dates and reminder times for your tasks  
✅ **Check Off Tasks** - Mark tasks as complete and see them in a separate section  
🎨 **Cute Aesthetic** - Soft pastel colors inspired by your design reference  
🔔 **Smart Reminders** - Get notified when it's time to complete your task  

## Installation

1. **Install Node.js** (if not already installed)
   - Download from https://nodejs.org/

2. **Install dependencies**
   ```
   cd "C:\Users\hp\OneDrive\Desktop\Hiru & Kavi\Todo app"
   npm install
   ```

3. **Run the app**
   ```
   npm start
   ```

## How to Use

1. **Add a Task**
   - Type your task in the input field
   - Select a date (defaults to today)
   - Optionally set a reminder time
   - Click "+ Add" or press Enter

2. **Complete a Task**
   - Click the checkbox next to any task
   - It will move to the "✓ Completed" section

3. **Delete a Task**
   - Click the "×" button on any task

4. **View Completed Tasks**
   - Scroll down to see your completed tasks
   - Click the checkbox again to mark as incomplete

## Data Storage

Your todos are automatically saved to:
```
%USERPROFILE%\.kavis-todo\todos.json
```

(Usually: `C:\Users\[YourUsername]\.kavis-todo\todos.json`)

This means your tasks will persist even after:
- Closing the app
- Restarting your computer
- Windows updates

## Customization

Edit the colors in `styles.css` to customize the app's appearance. The main color variables are in the CSS:
- Background gradients: Soft cream/beige
- Primary colors: Soft greens, pinks, oranges
- Text colors: Warm browns and greens

## Troubleshooting

**App won't start:**
- Make sure Node.js is installed: `node --version`
- Run `npm install` again to ensure all dependencies are installed

**Can't find your todos:**
- Check if they're saved in `%USERPROFILE%\.kavis-todo\`
- The app creates this folder automatically on first run

**Reminders not working:**
- Make sure your browser allows notifications
- Set a specific reminder time when adding a task

## Create a Shortcut

To launch the app from anywhere:

1. Create a batch file `run-todo.bat` in the app folder:
   ```
   @echo off
   cd /d "%~dp0"
   npm start
   ```

2. Create a shortcut to this batch file and place it on your desktop or Start menu

## Enjoy! 🎉

Happy task management with Kavi's Todo! 💕☁️

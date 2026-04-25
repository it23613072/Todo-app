#!/usr/bin/env node
const { spawn } = require('child_process');
const path = require('path');

const electronPath = path.join(__dirname, 'node_modules', '.bin', 'electron.cmd');
const mainPath = path.join(__dirname, 'main.js');

console.log('Starting Kavi\'s Todo App...');
console.log(`Electron: ${electronPath}`);
console.log(`Main: ${mainPath}`);

const electron = spawn('node', [path.join(__dirname, 'node_modules', 'electron', 'cli.js'), mainPath], {
  stdio: 'inherit',
  cwd: __dirname
});

electron.on('exit', (code) => {
  process.exit(code);
});

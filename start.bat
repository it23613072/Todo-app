@echo off
REM Kavi's Todo - Start Script
REM This script will install dependencies and start the app

echo.
echo ========================================
echo  Kavi's Todo - Starting App
echo ========================================
echo.

REM Check if npm is installed
npm --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: npm is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

REM Check if node_modules exists
if not exist "node_modules" (
    echo Installing dependencies...
    call npm install
    if errorlevel 1 (
        echo ERROR: Failed to install dependencies
        pause
        exit /b 1
    )
)

echo Starting Kavi's Todo...
echo.

REM Start the app
call npm start

pause

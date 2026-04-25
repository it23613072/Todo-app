@echo off
REM Kavi's Todo - Installation Checker
REM This script checks if everything is installed correctly

echo.
echo ========================================
echo  Kavi's Todo - Installation Checker
echo ========================================
echo.

REM Check Node.js
echo Checking Node.js...
node --version >nul 2>&1
if errorlevel 1 (
    echo [X] Node.js is NOT installed
    echo Please download and install from https://nodejs.org/
    echo.
    pause
    exit /b 1
) else (
    for /f "tokens=*" %%i in ('node --version') do echo [OK] Node.js %%i found
)

REM Check npm
echo Checking npm...
npm --version >nul 2>&1
if errorlevel 1 (
    echo [X] npm is NOT installed
    echo Please reinstall Node.js from https://nodejs.org/
    echo.
    pause
    exit /b 1
) else (
    for /f "tokens=*" %%i in ('npm --version') do echo [OK] npm %%i found
)

REM Check if node_modules exists
echo Checking dependencies...
if not exist "node_modules" (
    echo [!] Dependencies not installed yet
    echo Run: npm install
) else (
    echo [OK] Dependencies installed
    if exist "node_modules\electron" (
        echo [OK] Electron found
    ) else (
        echo [X] Electron not found - run npm install
    )
)

REM Check main files
echo.
echo Checking app files...
if exist "main.js" (
    echo [OK] main.js found
) else (
    echo [X] main.js missing
)

if exist "index.html" (
    echo [OK] index.html found
) else (
    echo [X] index.html missing
)

if exist "styles.css" (
    echo [OK] styles.css found
) else (
    echo [X] styles.css missing
)

if exist "renderer.js" (
    echo [OK] renderer.js found
) else (
    echo [X] renderer.js missing
)

echo.
echo ========================================
echo All checks complete!
echo.
echo Next steps:
echo 1. If Node.js was not found, download it from https://nodejs.org/
echo 2. Run: npm install
echo 3. Run: npm start
echo.
echo ========================================
pause

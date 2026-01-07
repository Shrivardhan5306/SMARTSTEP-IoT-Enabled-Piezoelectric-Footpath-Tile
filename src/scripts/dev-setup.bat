@echo off
REM SMARTSTEP Development Setup Script (Windows)
REM This script helps you get started with the project

echo.
echo ==============================================
echo 🚀 SMARTSTEP IoT Monitor - Development Setup
echo ==============================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js is not installed. Please install Node.js first:
    echo    👉 https://nodejs.org/
    pause
    exit /b 1
)

echo ✅ Node.js is installed
node --version
npm --version
echo.

REM Check if node_modules exists
if not exist "node_modules" (
    echo 📦 Installing dependencies...
    call npm install
    echo ✅ Dependencies installed!
) else (
    echo ✅ Dependencies already installed
)

echo.
echo ================================
echo 🔥 Firebase Configuration Check
echo ================================

REM Check if firebase config exists
if exist "config\firebase.ts" (
    echo ✅ Firebase config file found
    
    REM Check if it has placeholder values
    findstr /C:"YOUR_API_KEY" "config\firebase.ts" >nul 2>nul
    if %ERRORLEVEL% EQU 0 (
        echo ⚠️  WARNING: Firebase config has placeholder values!
        echo    Please update config\firebase.ts with your Firebase credentials
        echo    Get them from: https://console.firebase.google.com
    ) else (
        echo ✅ Firebase config looks good!
    )
) else (
    echo ❌ Firebase config file not found!
    echo    Please create config\firebase.ts
)

echo.
echo ====================
echo 🎨 Project Structure
echo ====================
echo.

echo.
echo ==============
echo 🎯 Next Steps:
echo ==============
echo 1. Verify Firebase configuration in config\firebase.ts
echo 2. Run: npm run dev
echo 3. Open: http://localhost:5173
echo 4. Check the browser console for any errors
echo.
echo 📚 Documentation:
echo    - VSCODE_SETUP_GUIDE.md - VS Code setup instructions
echo    - FIREBASE_SETUP_GUIDE.md - Firebase configuration
echo    - ESP32_SETUP_GUIDE.md - Hardware setup
echo.
echo ✨ Ready to start development!
echo.
pause

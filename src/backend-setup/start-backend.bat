@echo off
REM SMARTSTEP Backend Startup Script for Windows
REM This script helps you start the backend server easily

echo 🚀 Starting SMARTSTEP Backend Server...
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is not installed. Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

REM Check if we're in the right directory
if not exist "package.json" (
    echo ❌ Please run this script from the smartstep-backend directory
    pause
    exit /b 1
)

REM Check if dependencies are installed
if not exist "node_modules" (
    echo 📦 Installing dependencies...
    npm install
)

REM Check if .env file exists
if not exist ".env" (
    echo ⚙️  Creating .env file from template...
    copy .env.example .env
    echo 📝 Please edit the .env file with your database credentials
    echo    - Update DB_PASSWORD with your MySQL password
    echo    - Update GOOGLE_CLIENT_ID with your Google OAuth credentials
    echo.
    echo Press Enter when you've updated the .env file...
    pause
)

echo ✅ Starting backend server...
echo 📊 Environment: development
echo 🔗 Server URL: http://localhost:3001
echo 🏥 Health check: http://localhost:3001/api/health
echo.
echo Press Ctrl+C to stop the server
echo.

REM Start the server
npm run dev
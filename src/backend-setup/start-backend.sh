#!/bin/bash

# SMARTSTEP Backend Startup Script
# This script helps you start the backend server easily

echo "🚀 Starting SMARTSTEP Backend Server..."
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js from https://nodejs.org/"
    exit 1
fi

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Please run this script from the smartstep-backend directory"
    exit 1
fi

# Check if dependencies are installed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Check if .env file exists
if [ ! -f ".env" ]; then
    echo "⚙️  Creating .env file from template..."
    cp .env.example .env
    echo "📝 Please edit the .env file with your database credentials"
    echo "   - Update DB_PASSWORD with your MySQL password"
    echo "   - Update GOOGLE_CLIENT_ID with your Google OAuth credentials"
    echo ""
    echo "Press Enter when you've updated the .env file..."
    read
fi

# Check if MySQL is running (basic check)
echo "🔍 Checking MySQL connection..."
if ! mysqladmin ping -h"${DB_HOST:-localhost}" --silent; then
    echo "⚠️  Warning: Cannot connect to MySQL. Make sure MySQL server is running."
    echo "   You can start MySQL with: sudo systemctl start mysql (Linux) or brew services start mysql (macOS)"
fi

echo "✅ Starting backend server..."
echo "📊 Environment: ${NODE_ENV:-development}"
echo "🔗 Server URL: http://localhost:${PORT:-3001}"
echo "🏥 Health check: http://localhost:${PORT:-3001}/api/health"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

# Start the server
npm run dev
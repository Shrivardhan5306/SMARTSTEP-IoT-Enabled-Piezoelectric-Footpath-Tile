#!/bin/bash

# SMARTSTEP Development Setup Script
# This script helps you get started with the project

echo "🚀 SMARTSTEP IoT Monitor - Development Setup"
echo "=============================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first:"
    echo "   👉 https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo "✅ npm version: $(npm --version)"
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    echo "✅ Dependencies installed!"
else
    echo "✅ Dependencies already installed"
fi

echo ""
echo "🔥 Firebase Configuration Check"
echo "================================"

# Check if firebase config exists
if [ -f "config/firebase.ts" ]; then
    echo "✅ Firebase config file found"
    
    # Check if it has the default placeholder values
    if grep -q "YOUR_API_KEY" config/firebase.ts; then
        echo "⚠️  WARNING: Firebase config has placeholder values!"
        echo "   Please update config/firebase.ts with your Firebase credentials"
        echo "   Get them from: https://console.firebase.google.com"
    else
        echo "✅ Firebase config looks good!"
    fi
else
    echo "❌ Firebase config file not found!"
    echo "   Please create config/firebase.ts"
fi

echo ""
echo "🎨 Project Structure"
echo "===================="
echo "✅ Components: $(find components -name '*.tsx' 2>/dev/null | wc -l) files"
echo "✅ Services: $(find services -name '*.ts' 2>/dev/null | wc -l) files"
echo "✅ Config: $(find config -name '*.ts' 2>/dev/null | wc -l) files"

echo ""
echo "🎯 Next Steps:"
echo "=============="
echo "1. Verify Firebase configuration in config/firebase.ts"
echo "2. Run: npm run dev"
echo "3. Open: http://localhost:5173"
echo "4. Check the browser console for any errors"
echo ""
echo "📚 Documentation:"
echo "   - VSCODE_SETUP_GUIDE.md - VS Code setup instructions"
echo "   - FIREBASE_SETUP_GUIDE.md - Firebase configuration"
echo "   - ESP32_SETUP_GUIDE.md - Hardware setup"
echo ""
echo "✨ Ready to start development!"
echo ""

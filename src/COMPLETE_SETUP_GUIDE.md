# 🚀 COMPLETE SETUP GUIDE - SMARTSTEP IoT Monitor

## 📋 Table of Contents
1. [Prerequisites](#prerequisites)
2. [VS Code Extensions](#vs-code-extensions)
3. [Project Dependencies](#project-dependencies)
4. [Firebase Setup](#firebase-setup)
5. [Installation Steps](#installation-steps)
6. [Running the Application](#running-the-application)
7. [Troubleshooting](#troubleshooting)
8. [ESP32 Hardware Setup](#esp32-hardware-setup)

---

## 🔧 Prerequisites

Before you begin, make sure you have the following installed:

### Required Software
- **Node.js** (v18.0.0 or higher) - [Download](https://nodejs.org/)
- **npm** (v9.0.0 or higher) - Comes with Node.js
- **Git** (optional but recommended) - [Download](https://git-scm.com/)
- **Visual Studio Code** - [Download](https://code.visualstudio.com/)

### Check Your Installation
Open a terminal and run:
```bash
node --version    # Should show v18.0.0 or higher
npm --version     # Should show v9.0.0 or higher
```

---

## 🔌 VS Code Extensions

Install these extensions in VS Code for the best development experience:

### Essential Extensions
1. **ES7+ React/Redux/React-Native snippets**
   - ID: `dsznajder.es7-react-js-snippets`
   - Provides React code snippets

2. **Tailwind CSS IntelliSense**
   - ID: `bradlc.vscode-tailwindcss`
   - Auto-completion for Tailwind CSS classes

3. **ESLint**
   - ID: `dbaeumer.vscode-eslint`
   - JavaScript/TypeScript linting

4. **Prettier - Code formatter**
   - ID: `esbenp.prettier-vscode`
   - Code formatting

5. **TypeScript and JavaScript Language Features** (Built-in)
   - Should be enabled by default

### Recommended Extensions
6. **Path Intellisense**
   - ID: `christian-kohler.path-intellisense`
   - Auto-completion for file paths

7. **Auto Rename Tag**
   - ID: `formulahendry.auto-rename-tag`
   - Automatically rename paired HTML/JSX tags

8. **Bracket Pair Colorizer 2** (or use VS Code's built-in bracket pair colorization)
   - ID: `coenraads.bracket-pair-colorizer-2`

9. **Material Icon Theme**
   - ID: `pkief.material-icon-theme`
   - Better file icons

### How to Install Extensions
1. Open VS Code
2. Press `Ctrl+Shift+X` (Windows/Linux) or `Cmd+Shift+X` (Mac)
3. Search for each extension by name or ID
4. Click "Install"

**OR** Use the command line:
```bash
code --install-extension dsznajder.es7-react-js-snippets
code --install-extension bradlc.vscode-tailwindcss
code --install-extension dbaeumer.vscode-eslint
code --install-extension esbenp.prettier-vscode
code --install-extension christian-kohler.path-intellisense
code --install-extension formulahendry.auto-rename-tag
code --install-extension pkief.material-icon-theme
```

---

## 📦 Project Dependencies

All dependencies are already listed in `package.json`. Here's what they do:

### Core Dependencies
| Package | Version | Purpose |
|---------|---------|---------|
| `react` | ^18.3.1 | React library |
| `react-dom` | ^18.3.1 | React DOM rendering |
| `firebase` | ^11.0.2 | Firebase SDK (Auth + Realtime DB) |
| `lucide-react` | ^0.462.0 | Icon library |
| `recharts` | ^2.15.0 | Charts for analytics |
| `motion` | ^11.15.0 | Animation library |
| `tailwindcss` | ^4.0.0 | CSS framework |
| `typescript` | ^5.7.2 | TypeScript support |
| `vite` | ^6.0.3 | Build tool |

### UI Component Libraries
- `@radix-ui/react-*` - Accessible UI components
- `class-variance-authority` - CSS class management
- `clsx` & `tailwind-merge` - Utility functions

### Form & Validation
- `react-hook-form` - Form management
- `sonner` - Toast notifications

---

## 🔥 Firebase Setup

### Step 1: Firebase Console Configuration

1. **Go to Firebase Console**: https://console.firebase.google.com/
2. **Select your project**: `smartstep-iot`

### Step 2: Enable Authentication Methods

#### Enable Email/Password Authentication ✅ (Already Working)
1. Go to **Authentication** → **Sign-in method**
2. Click **Email/Password**
3. Toggle **Enable**
4. Click **Save**

#### Enable Google Sign-In 🔴 (Needs Configuration)
1. Go to **Authentication** → **Sign-in method**
2. Click **Google**
3. Toggle **Enable**
4. Set **Project support email** (required)
5. Click **Save**

### Step 3: Authorize Domains
1. Go to **Authentication** → **Settings** → **Authorized domains**
2. By default, these should be authorized:
   - `localhost` (for local development)
   - `smartstep-iot.firebaseapp.com` (for production)
3. If you're deploying to a custom domain, add it here

### Step 4: Firebase Realtime Database
1. Go to **Realtime Database**
2. Your database URL should be:
   ```
   https://smartstep-iot-default-rtdb.asia-southeast1.firebasedatabase.app
   ```
3. Make sure **Rules** are set appropriately:
   ```json
   {
     "rules": {
       "users": {
         "$uid": {
           ".read": "$uid === auth.uid",
           ".write": "$uid === auth.uid"
         }
       },
       "iot_data": {
         ".read": "auth != null",
         ".write": true
       },
       "led_control": {
         ".read": true,
         ".write": "auth != null"
       }
     }
   }
   ```

---

## 💿 Installation Steps

### Step 1: Navigate to Project Directory
```bash
cd /path/to/smartstep-iot-monitor
```

### Step 2: Install Dependencies
```bash
npm install
```

This will install all packages listed in `package.json`.

**Note**: If you encounter any errors during installation:
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### Step 3: Verify Installation
```bash
npm list --depth=0
```

You should see all dependencies listed without errors.

---

## ▶️ Running the Application

### Method 1: Using npm Scripts (Recommended)

#### Development Mode
```bash
npm run dev
```

This will:
- Start the Vite development server
- Open the app at `http://localhost:5173`
- Enable hot module replacement (HMR)
- Show real-time errors in the browser

#### Production Build
```bash
npm run build
```

This will create an optimized production build in the `dist` folder.

#### Preview Production Build
```bash
npm run preview
```

This will serve the production build locally.

### Method 2: Using VS Code Tasks

1. Press `Ctrl+Shift+B` (Windows/Linux) or `Cmd+Shift+B` (Mac)
2. Select "npm: dev"
3. The terminal will open and run `npm run dev`

### Method 3: Using VS Code Debugger

1. Press `F5` or click the Run icon in the sidebar
2. Select "Chrome" or "Edge" as your browser
3. This will start the dev server and open the browser with debugging enabled

---

## 🌐 Accessing the Application

Once the development server is running:

1. **Open your browser** and go to:
   ```
   http://localhost:5173
   ```

2. **You should see**:
   - Splash screen with SMARTSTEP logo
   - Login screen after splash animation
   - Clean white design with green and blue accents

3. **Test the App**:
   - **Create an account** (email/password)
   - **Login** with your credentials
   - **Dashboard** shows IoT metrics
   - **Analytics** displays charts
   - **Control** manages LED
   - **Settings** for user preferences

---

## 🐛 Troubleshooting

### Common Issues and Solutions

#### Issue 1: "Cannot find module 'react'"
**Solution**:
```bash
npm install
```

#### Issue 2: Port 5173 is already in use
**Solution**:
```bash
# Kill the process using port 5173
# On Windows:
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# On Mac/Linux:
lsof -ti:5173 | xargs kill -9

# Or use a different port:
npm run dev -- --port 3000
```

#### Issue 3: Firebase errors on startup
**Solution**:
- Check `/config/firebase.ts` has correct credentials
- Verify Firebase Authentication is enabled in Firebase Console
- Check browser console for specific error messages

#### Issue 4: Google Sign-In not working
**Solution**:
1. Check `/config/features.ts` - `GOOGLE_SIGN_IN_ENABLED` should be `true`
2. Verify Google Sign-In is enabled in Firebase Console
3. Check that your domain is authorized in Firebase
4. Clear browser cache and cookies
5. Try in an incognito/private window

#### Issue 5: "Module not found" errors
**Solution**:
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

#### Issue 6: Tailwind styles not loading
**Solution**:
- Check `/styles/globals.css` exists and is imported in `main.tsx`
- Restart the dev server: `Ctrl+C` then `npm run dev`

#### Issue 7: TypeScript errors
**Solution**:
```bash
# Check TypeScript configuration
npx tsc --noEmit

# If errors persist, try:
npm install --save-dev @types/react @types/react-dom
```

---

## 🔌 ESP32 Hardware Setup

### Prerequisites
- Arduino IDE or PlatformIO
- ESP32 Development Board
- USB cable
- Piezoelectric sensors (for step detection)

### Step 1: Install Arduino Libraries
1. Open Arduino IDE
2. Go to **Sketch** → **Include Library** → **Manage Libraries**
3. Install:
   - `Firebase ESP32 Client` by Mobizt
   - `ArduinoJson` by Benoit Blanchon
   - `WiFi` (built-in)

### Step 2: Configure ESP32 Code
1. Open `/esp32/smartstep_firebase.ino`
2. Update WiFi credentials:
   ```cpp
   #define WIFI_SSID "Your_WiFi_Name"
   #define WIFI_PASSWORD "Your_WiFi_Password"
   ```
3. Update Firebase credentials (already set in the .ino file):
   ```cpp
   #define DATABASE_URL "https://smartstep-iot-default-rtdb.asia-southeast1.firebasedatabase.app"
   #define API_KEY "AIzaSyDpdSjlNjJWdE0HqNc9vcvwyd1okdlkOSs"
   ```

### Step 3: Upload to ESP32
1. Connect ESP32 to your computer via USB
2. Select the correct board: **Tools** → **Board** → **ESP32 Dev Module**
3. Select the correct port: **Tools** → **Port** → (your COM port)
4. Click **Upload** button

### Step 4: Monitor Serial Output
1. Open **Serial Monitor** (Tools → Serial Monitor)
2. Set baud rate to **115200**
3. You should see:
   ```
   Connecting to WiFi...
   WiFi connected
   Connecting to Firebase...
   Firebase connected!
   Sending data...
   ```

### Step 5: Verify Data in Web App
1. Open the SMARTSTEP web app
2. Go to **Dashboard**
3. You should see real-time data from ESP32:
   - Step count
   - Battery voltage
   - Energy generated
   - Timestamp

---

## 📱 Testing the Complete System

### Test 1: User Authentication
- [ ] Register a new account
- [ ] Login with email/password
- [ ] Login with Google (if enabled)
- [ ] Logout and login again

### Test 2: Dashboard
- [ ] View real-time step count
- [ ] See battery voltage
- [ ] Check energy metrics
- [ ] Verify last update timestamp

### Test 3: Analytics
- [ ] View step count chart (last 7 days)
- [ ] View energy generation chart
- [ ] Check statistics cards

### Test 4: Control
- [ ] Toggle LED on/off
- [ ] Verify LED state changes on ESP32
- [ ] Check connection status

### Test 5: Settings
- [ ] View user profile
- [ ] Update notification preferences
- [ ] Change theme (if implemented)
- [ ] Logout

---

## 🎯 Quick Start Checklist

- [ ] Node.js and npm installed
- [ ] VS Code installed with recommended extensions
- [ ] Firebase Console configured
  - [ ] Email/Password authentication enabled
  - [ ] Google Sign-In enabled (optional)
  - [ ] Authorized domains set
  - [ ] Realtime Database rules configured
- [ ] Project dependencies installed (`npm install`)
- [ ] Development server running (`npm run dev`)
- [ ] Application accessible at `http://localhost:5173`
- [ ] Can create account and login
- [ ] ESP32 hardware configured and connected
- [ ] Real-time data flowing from ESP32 to web app

---

## 📞 Need Help?

If you encounter issues not covered here:

1. **Check the browser console** (F12) for error messages
2. **Check the terminal** where `npm run dev` is running
3. **Review Firebase Console** for authentication/database errors
4. **Check ESP32 Serial Monitor** for hardware connection issues

### Additional Documentation
- `/FIREBASE_SETUP_COMPLETE_GUIDE.md` - Detailed Firebase setup
- `/ESP32_SETUP_GUIDE.md` - ESP32 hardware configuration
- `/TROUBLESHOOTING.md` - Common issues and solutions

---

## ✅ Success!

If you've completed all steps and the app is running:

🎉 **Congratulations!** Your SMARTSTEP IoT monitoring system is fully operational!

You can now:
- Monitor real-time step count and energy generation
- View analytics and historical data
- Control your ESP32 LED remotely
- Manage your user profile

**Next Steps**:
- Deploy to production (see deployment guide)
- Add more IoT devices
- Customize the dashboard
- Implement additional features

---

**SMARTSTEP Team** | © 2025 | Energy Harvesting IoT Monitor

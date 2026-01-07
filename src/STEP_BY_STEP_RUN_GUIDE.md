# 📝 STEP-BY-STEP GUIDE: Running SMARTSTEP in VS Code

## 🎯 Overview
This guide will walk you through running the SMARTSTEP IoT monitoring app from scratch in Visual Studio Code.

**Estimated Time**: 15-20 minutes (first time)  
**Difficulty**: Beginner-friendly

---

## ✅ Prerequisites Check

Before starting, verify you have:

### 1. Node.js Installed
Open a terminal (Command Prompt, PowerShell, or Terminal) and type:
```bash
node --version
```

**Expected Output**: `v18.0.0` or higher

**If not installed**:
1. Go to https://nodejs.org/
2. Download the LTS version
3. Run the installer
4. Restart your terminal
5. Verify again with `node --version`

### 2. npm Installed
```bash
npm --version
```

**Expected Output**: `v9.0.0` or higher

**If not showing**: npm comes with Node.js. Reinstall Node.js.

### 3. VS Code Installed
- Download from: https://code.visualstudio.com/
- Install and open VS Code

---

## 📂 Step 1: Open Project in VS Code

### Method A: From Terminal
```bash
# Navigate to project folder
cd /path/to/smartstep-iot-monitor

# Open in VS Code
code .
```

### Method B: From VS Code
1. Open VS Code
2. Click **File** → **Open Folder**
3. Navigate to your project folder
4. Click **Select Folder**

**✅ Checkpoint**: You should see the project files in the VS Code Explorer panel (left sidebar)

---

## 🔌 Step 2: Install VS Code Extensions

### Essential Extensions to Install:

1. **Open Extensions Panel**
   - Click the Extensions icon in the left sidebar (or press `Ctrl+Shift+X`)

2. **Install These Extensions One by One**:

   **a) ES7+ React/Redux/React-Native snippets**
   - Search: `ES7 React`
   - Click **Install** on `dsznajder.es7-react-js-snippets`
   - Wait for installation to complete

   **b) Tailwind CSS IntelliSense**
   - Search: `Tailwind CSS`
   - Click **Install** on `bradlc.vscode-tailwindcss`
   - Wait for installation to complete

   **c) ESLint**
   - Search: `ESLint`
   - Click **Install** on `dbaeumer.vscode-eslint`
   - Wait for installation to complete

   **d) Prettier - Code formatter**
   - Search: `Prettier`
   - Click **Install** on `esbenp.prettier-vscode`
   - Wait for installation to complete

### Quick Install via Terminal (Optional)
Copy and paste this into VS Code terminal:
```bash
code --install-extension dsznajder.es7-react-js-snippets && code --install-extension bradlc.vscode-tailwindcss && code --install-extension dbaeumer.vscode-eslint && code --install-extension esbenp.prettier-vscode
```

**✅ Checkpoint**: All 4 extensions should appear in your Extensions panel with "✓ Installed" status

---

## 📦 Step 3: Install Project Dependencies

### Open Integrated Terminal
1. In VS Code, click **Terminal** → **New Terminal** (or press `` Ctrl+` ``)
2. You should see a terminal panel at the bottom of VS Code

### Install Dependencies
Type this command and press Enter:
```bash
npm install
```

**What's happening?**
- npm is reading `package.json`
- Downloading all required packages
- Installing them into `node_modules` folder

**Expected Output**:
```
npm WARN deprecated ...
added 300+ packages in 30s
```

**⏱️ Time**: 1-3 minutes depending on internet speed

### If You See Errors:
```bash
# Clear npm cache
npm cache clean --force

# Delete old installations
rm -rf node_modules package-lock.json

# Try again
npm install
```

**✅ Checkpoint**: 
- Command completes without fatal errors
- `node_modules` folder appears in project root
- Terminal shows "added XXX packages"

---

## 🔥 Step 4: Configure Firebase (Important!)

### Check Firebase Configuration

1. **Open Firebase Config File**
   - In VS Code Explorer, navigate to `/config/firebase.ts`
   - Verify the Firebase credentials are present (they should already be there)

2. **Your Firebase Project**: `smartstep-iot`
   - Database URL: `https://smartstep-iot-default-rtdb.asia-southeast1.firebasedatabase.app`
   - API Key: Already configured

### Enable Authentication in Firebase Console

**⚠️ CRITICAL STEP - Don't Skip!**

1. **Go to Firebase Console**:
   - Open browser: https://console.firebase.google.com/
   - Select project: **smartstep-iot**

2. **Enable Email/Password Authentication**:
   - Click **Authentication** in left menu
   - Click **Get started** (if first time)
   - Click **Sign-in method** tab
   - Click **Email/Password**
   - Toggle **Enable**
   - Click **Save**

3. **Enable Google Sign-In (Optional)**:
   - Still in **Sign-in method** tab
   - Click **Google**
   - Toggle **Enable**
   - Set **Project support email** (required)
   - Click **Save**

4. **Authorize Domains**:
   - Click **Settings** tab (still in Authentication)
   - Scroll to **Authorized domains**
   - Make sure these are listed:
     - `localhost` (for development)
     - `smartstep-iot.firebaseapp.com` (for production)
   - If not, click **Add domain** and add them

**✅ Checkpoint**: 
- Email/Password sign-in method shows "Enabled" status
- Google sign-in shows "Enabled" (if you chose to enable it)
- `localhost` is in authorized domains list

---

## 🚀 Step 5: Run the Development Server

### Start the Server
In the VS Code terminal, type:
```bash
npm run dev
```

**Expected Output**:
```
VITE v6.0.3  ready in 500 ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
➜  press h + enter to show help
```

**✅ Checkpoint**: 
- Terminal shows "ready in XXX ms"
- Shows a localhost URL
- No red error messages

### If You See "Port 5173 is already in use":
```bash
# Use a different port
npm run dev -- --port 3000
```

---

## 🌐 Step 6: Open the App in Browser

### Manual Method
1. Open your web browser (Chrome, Firefox, Edge, Safari)
2. Go to: `http://localhost:5173`
3. Press Enter

### VS Code Method
1. `Ctrl+Click` on the URL in the terminal (http://localhost:5173)
2. It will open in your default browser

### What You Should See:

**Splash Screen (3-4 seconds)**:
- SMARTSTEP logo with green/blue gradient
- Lightning bolt icon
- Smooth fade-in animation
- "Energy Harvesting IoT Monitor" text

**Then Login Screen**:
- Clean white background
- SMARTSTEP branding at top
- Email and password input fields
- "Sign In" button (green/blue gradient)
- "Sign in with Google" button (if enabled)
- "Don't have an account? Create one" link

**✅ Checkpoint**: 
- Page loads without errors
- Splash screen appears and transitions to login
- Design looks clean with green/blue accents
- No console errors (press F12 → Console tab to check)

---

## 🔐 Step 7: Test Authentication

### Create a Test Account

1. **Click "Create one"** (below Sign In button)
2. **Fill in the registration form**:
   - **Name**: Test User
   - **Email**: test@example.com
   - **Password**: Test123!
   - **Confirm Password**: Test123!
3. **Click "Create Account"**
4. **Wait for success message** ✅

### Login

1. **Enter credentials**:
   - **Email**: test@example.com
   - **Password**: Test123!
2. **Click "Sign In"**
3. **Wait for redirect** to dashboard

### Test Google Sign-In (Optional)

1. **Click "Sign in with Google"**
2. **Select your Google account**
3. **Allow permissions**
4. **Wait for redirect** to dashboard

**✅ Checkpoint**: 
- Can create account successfully
- Can login with email/password
- Can login with Google (if enabled)
- Redirects to Dashboard screen after login

---

## 📱 Step 8: Explore the App

### Dashboard Screen
**What you should see**:
- Header: "Dashboard" with user info
- Stats cards showing:
  - Total Steps (with step icon)
  - Battery Voltage (with battery icon)
  - Energy Generated (with zap icon)
- Real-time data updates
- Last updated timestamp
- Bottom navigation bar

### Analytics Screen
1. **Click Analytics icon** (chart icon) in bottom navigation
2. **What you should see**:
   - "Analytics" header
   - Step count chart (last 7 days)
   - Energy generation chart
   - Statistics cards
   - Date range selector

### Control Screen
1. **Click Control icon** (sliders icon) in bottom navigation
2. **What you should see**:
   - "LED Control" section
   - ON/OFF toggle switch
   - LED status indicator
   - Connection status

### Settings Screen
1. **Click Settings icon** (gear icon) in bottom navigation
2. **What you should see**:
   - User profile section with avatar
   - Notification preferences
   - About section
   - "Logout" button

**✅ Checkpoint**: 
- All 4 screens load without errors
- Navigation between screens works smoothly
- Design is consistent across all screens
- Data displays correctly (even if simulated)

---

## 🔍 Step 9: Check for Errors

### Open Browser Console
1. **Press F12** (or right-click → Inspect)
2. **Click "Console" tab**
3. **Look for errors** (red text)

### Common Messages You Can Ignore:
- ✅ "Firebase initialized successfully" - This is good!
- ✅ Warnings about deprecated packages - Safe to ignore
- ✅ "Connected to Database URL" - This is good!

### Errors You Should Fix:
- ❌ "Firebase: Error (auth/configuration-not-found)" - Google Sign-In not configured
- ❌ "Firebase: Error (auth/unauthorized-domain)" - Domain not authorized
- ❌ Module import errors - Dependency issue, run `npm install` again

**✅ Checkpoint**: 
- No red error messages
- Only green success messages
- App functions normally

---

## 🎉 Step 10: Success!

If you've made it here, congratulations! Your SMARTSTEP app is fully running!

### What's Working:
- ✅ Development server running
- ✅ Firebase authentication working
- ✅ All 4 screens accessible
- ✅ Navigation working
- ✅ Clean design with green/blue theme
- ✅ No critical errors

### Next Steps:
1. **Connect ESP32 hardware** (see `/ESP32_SETUP_GUIDE.md`)
2. **Test with real IoT data**
3. **Customize the dashboard**
4. **Deploy to production** (optional)

---

## 🛑 Step 11: Stopping the Server

When you're done testing:

### Method 1: Terminal
1. Click in the terminal where `npm run dev` is running
2. Press `Ctrl+C`
3. Type `Y` and press Enter (if prompted)

### Method 2: Close Terminal
- Click the trash can icon in the terminal panel

**✅ Checkpoint**: 
- Terminal shows process terminated
- http://localhost:5173 no longer loads

---

## 🔄 Running Again Later

Next time you want to run the app:

1. **Open VS Code**
2. **Open Terminal** (`` Ctrl+` ``)
3. **Run**: `npm run dev`
4. **Open Browser**: http://localhost:5173

That's it! No need to reinstall dependencies unless you update `package.json`.

---

## 🐛 Troubleshooting Common Issues

### Issue 1: "npm: command not found"
**Cause**: Node.js/npm not installed or not in PATH  
**Solution**:
1. Reinstall Node.js from https://nodejs.org/
2. Restart VS Code
3. Try again

### Issue 2: "Cannot find module 'react'"
**Cause**: Dependencies not installed  
**Solution**:
```bash
npm install
```

### Issue 3: "Port 5173 is already in use"
**Cause**: Previous dev server still running  
**Solution**:
```bash
# On Windows:
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# On Mac/Linux:
lsof -ti:5173 | xargs kill -9

# Or use different port:
npm run dev -- --port 3000
```

### Issue 4: "Firebase Error: auth/operation-not-allowed"
**Cause**: Authentication method not enabled in Firebase Console  
**Solution**:
1. Go to Firebase Console
2. Enable Email/Password authentication
3. Save and try again

### Issue 5: Google Sign-In shows error
**Cause**: Google Sign-In not configured  
**Solution**:
- **Option A**: Disable it in `/config/features.ts` → set `GOOGLE_SIGN_IN_ENABLED: false`
- **Option B**: Configure it in Firebase Console (see Step 4)

### Issue 6: Blank white screen
**Cause**: JavaScript error or build issue  
**Solution**:
1. Press F12 → Check Console for errors
2. Clear browser cache (Ctrl+Shift+Delete)
3. Restart dev server (Ctrl+C then `npm run dev`)

### Issue 7: Styles not loading correctly
**Cause**: Tailwind not compiling  
**Solution**:
```bash
# Clear Vite cache
rm -rf node_modules/.vite
npm run dev
```

### Issue 8: Extensions not working
**Cause**: Extensions not loaded properly  
**Solution**:
1. Press `Ctrl+Shift+P`
2. Type "Reload Window"
3. Press Enter

---

## 📞 Still Having Issues?

### Check These Files:
- `/COMPLETE_SETUP_GUIDE.md` - Detailed setup instructions
- `/TROUBLESHOOTING.md` - More troubleshooting tips
- `/FIREBASE_SETUP_COMPLETE_GUIDE.md` - Firebase configuration help

### Debug Checklist:
- [ ] Node.js v18+ installed
- [ ] All VS Code extensions installed
- [ ] `npm install` completed successfully
- [ ] Firebase authentication enabled
- [ ] `localhost` in Firebase authorized domains
- [ ] No errors in browser console (F12)
- [ ] Dev server running without errors

---

## ✅ Final Checklist

Before you finish, verify everything is working:

- [ ] VS Code open with project folder
- [ ] All 4 essential extensions installed
- [ ] Dependencies installed (node_modules exists)
- [ ] Firebase Console configured
- [ ] `npm run dev` runs without errors
- [ ] Browser opens http://localhost:5173
- [ ] Splash screen appears with animation
- [ ] Login screen loads correctly
- [ ] Can create account
- [ ] Can login
- [ ] Dashboard shows data
- [ ] All 4 screens accessible
- [ ] Bottom navigation works
- [ ] Can logout
- [ ] No errors in console (F12)

---

## 🎊 Congratulations!

You've successfully set up and run the SMARTSTEP IoT monitoring app!

**You can now**:
- ✅ Monitor IoT data in real-time
- ✅ View analytics and charts
- ✅ Control ESP32 devices remotely
- ✅ Manage user settings
- ✅ Authenticate securely with Firebase

**Enjoy your Energy Harvesting IoT Monitor! ⚡**

---

**SMARTSTEP Team** | © 2025 | Step-by-Step Run Guide

# 🚀 COMPLETE SETUP AND RUN GUIDE - SMARTSTEP IoT App

## 📋 Table of Contents
1. [Prerequisites](#prerequisites)
2. [VS Code Extensions](#vs-code-extensions)
3. [Project Dependencies](#project-dependencies)
4. [Firebase Setup](#firebase-setup)
5. [Running the Application](#running-the-application)
6. [Troubleshooting](#troubleshooting)

---

## ✅ Prerequisites

Before you begin, make sure you have:

### Required Software
- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **VS Code** - [Download](https://code.visualstudio.com/)
- **Git** (optional but recommended)

### Check Installation
```bash
node --version    # Should be v18.x.x or higher
npm --version     # Should be 8.x.x or higher
```

---

## 🔌 VS Code Extensions

Install these recommended extensions for the best development experience:

### Essential Extensions

1. **ES7+ React/Redux/React-Native snippets**
   - Publisher: dsznajder
   - ID: `dsznajder.es7-react-js-snippets`
   - Purpose: React code snippets

2. **Tailwind CSS IntelliSense**
   - Publisher: Tailwind Labs
   - ID: `bradlc.vscode-tailwindcss`
   - Purpose: Tailwind CSS autocomplete

3. **ESLint**
   - Publisher: Microsoft
   - ID: `dbaeumer.vscode-eslint`
   - Purpose: Code linting

4. **Prettier - Code formatter**
   - Publisher: Prettier
   - ID: `esbenp.prettier-vscode`
   - Purpose: Code formatting

5. **TypeScript + JavaScript**
   - Built-in to VS Code
   - Purpose: TypeScript support

### Optional but Recommended

6. **Auto Rename Tag**
   - Publisher: Jun Han
   - ID: `formulahendry.auto-rename-tag`

7. **Color Highlight**
   - Publisher: Sergii Naumov
   - ID: `naumovs.color-highlight`

8. **Path Intellisense**
   - Publisher: Christian Kohler
   - ID: `christian-kohler.path-intellisense`

9. **GitLens** (if using Git)
   - Publisher: GitKraken
   - ID: `eamodio.gitlens`

### How to Install Extensions

**Method 1: VS Code Extensions Tab**
1. Open VS Code
2. Click Extensions icon (or press `Ctrl+Shift+X`)
3. Search for each extension by name
4. Click "Install"

**Method 2: Command Palette**
1. Press `Ctrl+Shift+P` (Windows/Linux) or `Cmd+Shift+P` (Mac)
2. Type: `Extensions: Install Extensions`
3. Search and install each extension

---

## 📦 Project Dependencies

All project dependencies are already listed in `package.json`. Here's what will be installed:

### Core Dependencies
- **React** (v18.3.1) - UI framework
- **Firebase** (v11.0.2) - Backend & Authentication
- **Tailwind CSS** (v4.0.0) - Styling
- **TypeScript** (v5.7.2) - Type safety
- **Vite** (v6.0.3) - Build tool

### UI & Animation Libraries
- **lucide-react** - Icons
- **motion** (Framer Motion) - Animations
- **recharts** - Charts and graphs
- **Radix UI** - Accessible components
- **sonner** - Toast notifications

### Full Dependency List
See `/package.json` for complete list of 50+ dependencies.

---

## 🔥 Firebase Setup

### Step 1: Create Firebase Project (If Not Done)

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Name it: `smartstep-iot` (or your preferred name)
4. Follow the wizard to complete setup

### Step 2: Get Firebase Configuration

1. In Firebase Console, go to **Project Settings** (gear icon)
2. Scroll to "Your apps" section
3. Click the **Web icon** (`</>`)
4. Register your app with nickname: "SMARTSTEP Web"
5. Copy the `firebaseConfig` object

### Step 3: Update Firebase Config File

1. Open `/config/firebase.ts` in VS Code
2. Replace the existing config with YOUR Firebase credentials:

```typescript
export const firebaseConfig = {
  apiKey: "YOUR_API_KEY_HERE",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  databaseURL: "https://YOUR_PROJECT_ID-default-rtdb.REGION.firebasedatabase.app",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.firebasestorage.app",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

**⚠️ IMPORTANT**: Keep your Firebase config secure!

### Step 4: Enable Authentication

#### Enable Email/Password Authentication
1. In Firebase Console → **Authentication** → **Sign-in method**
2. Click on **Email/Password**
3. Toggle **Enable**
4. Click **Save**

#### Enable Google Sign-In (REQUIRED for Google Auth button)

1. In Firebase Console → **Authentication** → **Sign-in method**
2. Click on **Google**
3. Toggle **Enable**
4. Set **Project support email** (your email)
5. Click **Save**

#### Add Authorized Domains

1. In Firebase Console → **Authentication** → **Settings** tab
2. Scroll to **Authorized domains**
3. Add these domains:
   - `localhost` (for local development)
   - Your production domain (when deployed)
4. Click **Add domain** for each

### Step 5: Enable Realtime Database

1. In Firebase Console → **Realtime Database**
2. Click **Create Database**
3. Choose location: `asia-southeast1` (or your preferred region)
4. Start in **Test mode** (for development)
5. Click **Enable**

#### Set Database Rules (Important!)

1. Go to **Realtime Database** → **Rules** tab
2. Replace with these rules:

```json
{
  "rules": {
    "iot_data": {
      ".read": "auth != null",
      ".write": true
    },
    "led_control": {
      ".read": "auth != null",
      ".write": "auth != null"
    },
    "users": {
      "$uid": {
        ".read": "$uid === auth.uid",
        ".write": "$uid === auth.uid"
      }
    }
  }
}
```

3. Click **Publish**

---

## 🏃 Running the Application

### Step 1: Open Project in VS Code

```bash
# Navigate to project folder
cd smartstep-iot-monitor

# Open in VS Code
code .
```

### Step 2: Open Integrated Terminal

- **Windows/Linux**: Press `Ctrl + \``
- **Mac**: Press `Cmd + \``

Or click: **Terminal → New Terminal** from menu

### Step 3: Install Dependencies

```bash
npm install
```

**This will take 2-5 minutes** depending on your internet speed.

You should see:
```
added 1234 packages in 3m
```

### Step 4: Start Development Server

```bash
npm run dev
```

You should see:
```
  VITE v6.0.3  ready in 1234 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

### Step 5: Open in Browser

1. Open your browser
2. Go to: `http://localhost:5173/`
3. You should see the SMARTSTEP splash screen!

### Step 6: Test the App

#### Test Email/Password Login

1. Click **"Create one"** to register
2. Fill in:
   - Name: Test User
   - Email: test@example.com
   - Password: Test123!
3. Click **Sign Up**
4. You should be logged in!

#### Test Google Sign-In

1. On login screen, click **"Sign in with Google"**
2. Choose your Google account
3. You should be logged in!

**If Google Sign-In doesn't work**, see [Troubleshooting](#troubleshooting) below.

---

## 🛠️ Troubleshooting

### Issue 1: `npm install` fails

**Error**: `npm ERR! code ENOENT`

**Solution**:
```bash
# Clean npm cache
npm cache clean --force

# Delete node_modules (if exists)
rm -rf node_modules

# Delete package-lock.json (if exists)
rm package-lock.json

# Try again
npm install
```

---

### Issue 2: Port 5173 already in use

**Error**: `Port 5173 is in use`

**Solution**:
```bash
# Stop the dev server (Ctrl+C)

# Use a different port
npm run dev -- --port 3000
```

Then open: `http://localhost:3000/`

---

### Issue 3: Google Sign-In Error - "not configured"

**Error**: `Google Sign-In is not configured`

**Solution**:

1. **Check Firebase Console**:
   - Go to: https://console.firebase.google.com/project/smartstep-iot/authentication/providers
   - Make sure **Google** is **Enabled**
   - Make sure **Support email** is set

2. **Check Authorized Domains**:
   - Go to: Authentication → Settings → Authorized domains
   - Make sure `localhost` is in the list

3. **Verify Config**:
   - Open `/config/firebase.ts`
   - Make sure your `authDomain` is correct

4. **Wait 5 minutes** after enabling (Firebase can take time to propagate)

5. **Clear browser cache** and try again

---

### Issue 4: Google Sign-In Error - "unauthorized domain"

**Error**: `Domain "localhost" is not authorized`

**Solution**:

1. Go to Firebase Console
2. **Authentication** → **Settings** tab
3. Scroll to **Authorized domains**
4. Click **Add domain**
5. Add: `localhost`
6. Click **Save**
7. Wait 2-3 minutes
8. Try again

---

### Issue 5: Google Sign-In Popup Blocked

**Error**: Pop-up was blocked by browser

**Solution**:

1. Look for popup blocker icon in browser address bar
2. Click it and select "Always allow popups from localhost"
3. Try signing in again

**OR**

- Temporarily disable popup blocker for localhost

---

### Issue 6: Firebase Connection Error

**Error**: `Firebase: Error (auth/network-request-failed)`

**Solution**:

1. **Check internet connection**
2. **Verify Firebase config** in `/config/firebase.ts`
3. **Check Firebase project status** (make sure it's not disabled)
4. **Try again** after a few minutes

---

### Issue 7: TypeScript Errors in VS Code

**Error**: Red squiggly lines everywhere

**Solution**:

1. **Restart VS Code**:
   - Close VS Code completely
   - Reopen the project

2. **Reload TypeScript Server**:
   - Press `Ctrl+Shift+P` (Windows/Linux) or `Cmd+Shift+P` (Mac)
   - Type: `TypeScript: Restart TS Server`
   - Press Enter

3. **Check node_modules**:
   ```bash
   # If nothing works, reinstall
   rm -rf node_modules
   npm install
   ```

---

### Issue 8: Styles Not Loading

**Error**: App looks unstyled (no colors, bad layout)

**Solution**:

1. **Check Tailwind CSS file**:
   - Make sure `/styles/globals.css` exists
   - Check it's imported in `/main.tsx`

2. **Restart dev server**:
   ```bash
   # Stop server (Ctrl+C)
   npm run dev
   ```

3. **Clear browser cache**:
   - Press `Ctrl+Shift+R` (Windows/Linux)
   - Press `Cmd+Shift+R` (Mac)

---

### Issue 9: "Module not found" Error

**Error**: `Cannot find module 'firebase'` or similar

**Solution**:

```bash
# Reinstall dependencies
npm install

# If that doesn't work, install specific package
npm install firebase
npm install lucide-react
npm install motion

# Restart dev server
npm run dev
```

---

## 🎯 Common Commands

### Development
```bash
# Start dev server
npm run dev

# Start on specific port
npm run dev -- --port 3000
```

### Building
```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

### Maintenance
```bash
# Check for outdated packages
npm outdated

# Update all packages
npm update

# Clean install (if things break)
rm -rf node_modules package-lock.json
npm install
```

---

## 📱 Testing the App Features

### 1. Authentication Flow
- ✅ Splash screen appears (3 seconds)
- ✅ Login screen with email/password
- ✅ Google Sign-In button (if enabled)
- ✅ Register new account
- ✅ Auto-login on return

### 2. Dashboard Screen
- ✅ Real-time step count
- ✅ Battery voltage display
- ✅ Energy generation metrics
- ✅ Status cards with colors

### 3. Analytics Screen
- ✅ Charts showing trends
- ✅ Time range selection (24h, 7d, 30d)
- ✅ Historical data visualization

### 4. Control Screen
- ✅ LED toggle button
- ✅ Real-time control status
- ✅ ESP32 connection indicator

### 5. Settings Screen
- ✅ User profile display
- ✅ Device information
- ✅ Logout button

---

## 🔐 Security Notes

### Firebase Config
- ⚠️ The Firebase config in `/config/firebase.ts` contains your API key
- ✅ This is safe to commit (API key is restricted in Firebase Console)
- ⚠️ **DO NOT** share your Firebase admin credentials

### Database Rules
- ⚠️ Test mode rules allow anyone to write to `iot_data`
- ⚠️ This is needed for ESP32 to write data
- ✅ Make sure to secure before production deployment

---

## 🚀 Next Steps

### After Getting It Running:

1. **Test All Features**
   - Try all 4 screens (Dashboard, Analytics, Control, Settings)
   - Test login/logout flow
   - Test Google Sign-In

2. **Connect ESP32 Hardware**
   - See `/ESP32_SETUP_GUIDE.md`
   - Upload firmware to ESP32
   - Configure WiFi and Firebase credentials

3. **Customize Design**
   - Edit colors in `/styles/globals.css`
   - Modify components in `/components/`
   - Update branding/text as needed

4. **Deploy to Production**
   - Build: `npm run build`
   - Deploy to hosting (Vercel, Netlify, Firebase Hosting)
   - Update authorized domains in Firebase

---

## 📞 Need Help?

### Resources
- **Firebase Docs**: https://firebase.google.com/docs
- **React Docs**: https://react.dev
- **Tailwind CSS Docs**: https://tailwindcss.com/docs
- **Vite Docs**: https://vite.dev

### Project Documentation
- `/FIREBASE_SETUP_COMPLETE_GUIDE.md` - Detailed Firebase setup
- `/ESP32_SETUP_GUIDE.md` - ESP32 hardware setup
- `/DESIGN_REFERENCE.md` - Design specifications
- `/TROUBLESHOOTING.md` - Common issues and solutions

---

## ✨ Summary Checklist

Before running the app, make sure:

- [x] Node.js v18+ installed
- [x] VS Code installed with recommended extensions
- [x] Project dependencies installed (`npm install`)
- [x] Firebase project created
- [x] Firebase config updated in `/config/firebase.ts`
- [x] Email/Password auth enabled in Firebase
- [x] Google Sign-In enabled in Firebase (for Google auth)
- [x] `localhost` added to authorized domains
- [x] Realtime Database created and rules set
- [x] Dev server running (`npm run dev`)
- [x] Browser opened to `http://localhost:5173/`

---

## 🎉 Success!

If you see the SMARTSTEP splash screen and can log in, **congratulations!** Your IoT monitoring app is running!

The app is now ready to receive real-time data from your ESP32 hardware.

---

**Last Updated**: November 28, 2025
**App Version**: 1.0.0
**Firebase Version**: 11.0.2

# 🚀 VS Code Setup and Run Guide for SMARTSTEP

## ✅ Prerequisites Checklist

Before running the project, ensure you have:

- [ ] **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- [ ] **npm** (comes with Node.js)
- [ ] **VS Code** - [Download here](https://code.visualstudio.com/)
- [ ] **Git** (optional but recommended)

## 📥 Step 1: Open Project in VS Code

### Option A: If you have the project folder
```bash
# Navigate to project directory
cd path/to/smartstep-project

# Open in VS Code
code .
```

### Option B: Using VS Code directly
1. Open VS Code
2. Click **File → Open Folder**
3. Select your SMARTSTEP project folder
4. Click **Select Folder**

## 📦 Step 2: Install Dependencies

Open the integrated terminal in VS Code:
- **Windows/Linux**: `` Ctrl + ` ``
- **Mac**: `` Cmd + ` ``

Then run:

```bash
npm install
```

**This will install all necessary packages** including:
- React 18
- Firebase SDK
- Tailwind CSS v4
- Lucide Icons
- Recharts
- Motion (animations)
- And all other dependencies

**Wait for installation to complete** (may take 1-3 minutes depending on internet speed)

## 🔧 Step 3: Configure Firebase (Important!)

### 3.1 Get Firebase Configuration

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project (or create a new one)
3. Click the **⚙️ Settings** icon → **Project settings**
4. Scroll down to **Your apps** section
5. Click the **</>** (Web) icon to add a web app
6. Copy your Firebase configuration

### 3.2 Update Firebase Config File

Open `/config/firebase.ts` and replace with your Firebase credentials:

```typescript
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  databaseURL: "YOUR_DATABASE_URL",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const database = getDatabase(app);
```

### 3.3 Enable Firebase Authentication

1. In Firebase Console, go to **Authentication**
2. Click **Get Started**
3. Enable **Email/Password** sign-in method
4. (Optional) Enable **Google Sign-In** - see `FIREBASE_SETUP_COMPLETE_GUIDE.md`

### 3.4 Enable Firebase Realtime Database

1. In Firebase Console, go to **Realtime Database**
2. Click **Create Database**
3. Choose a location (closest to your users)
4. Start in **Test mode** (you can secure it later)
5. Click **Enable**

## ▶️ Step 4: Run the Development Server

In the VS Code terminal, run:

```bash
npm run dev
```

You should see output like:

```
  VITE v6.0.3  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

## 🌐 Step 5: Open in Browser

The app should automatically open in your default browser at:
```
http://localhost:5173/
```

If it doesn't open automatically:
1. **Hold Ctrl (or Cmd on Mac)** and click the URL in the terminal
2. Or manually type `http://localhost:5173/` in your browser

## 🎨 What You Should See

### 1. Splash Screen (3 seconds)
- Beautiful gradient background (green to blue)
- SMARTSTEP logo with animation
- Loading indicator

### 2. Login Screen
- Clean white card design
- Email and password inputs
- Green gradient button
- (Optional) Google Sign-In button

### 3. Dashboard (after login)
- Real-time metrics cards
- Step counter
- Battery voltage
- Energy generation chart
- Device status

## 🔍 Common Issues and Solutions

### Issue 1: "npm: command not found"
**Solution**: Install Node.js from [nodejs.org](https://nodejs.org/)

### Issue 2: Port 5173 already in use
**Solution**: Kill the process using that port:
```bash
# Windows
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5173 | xargs kill -9
```

Or use a different port:
```bash
npm run dev -- --port 3000
```

### Issue 3: Firebase errors on startup
**Solution**: 
1. Check `/config/firebase.ts` has correct credentials
2. Ensure Firebase Authentication is enabled
3. Ensure Firebase Realtime Database is created

### Issue 4: Module not found errors
**Solution**: Delete node_modules and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue 5: Styles not loading correctly
**Solution**: 
1. Clear browser cache (Ctrl+Shift+R or Cmd+Shift+R)
2. Restart the dev server
3. Check that `/styles/globals.css` exists

### Issue 6: Google Sign-In not working
**Solution**: See `FIREBASE_SETUP_COMPLETE_GUIDE.md` for detailed setup instructions

## 📱 Testing on Mobile Device

### Option 1: Using ngrok (Recommended)
```bash
# Install ngrok
npm install -g ngrok

# In another terminal, expose your local server
ngrok http 5173
```

Then use the ngrok URL on your mobile device.

### Option 2: Using local network
```bash
npm run dev -- --host
```

This will show your network IP. Use this IP on your mobile device (must be on same Wi-Fi).

## 🎯 Quick Test Checklist

After starting the app:

- [ ] Splash screen appears with gradient background
- [ ] Transitions to login screen after 3 seconds
- [ ] Can type in email and password fields
- [ ] Sign-in button shows gradient (green to blue)
- [ ] Responsive design works (resize browser window)
- [ ] No console errors (press F12 to check)
- [ ] Firebase is configured correctly (check for auth errors)

## 🛠️ VS Code Recommended Extensions

Install these for better development experience:

1. **ES7+ React/Redux/React-Native snippets**
2. **Tailwind CSS IntelliSense**
3. **ESLint**
4. **Prettier - Code formatter**
5. **Auto Rename Tag**

Install via: Extensions sidebar (Ctrl+Shift+X) or from `.vscode/extensions.json`

## 📁 Project Structure Overview

```
smartstep-project/
├── components/
│   ├── splash-screen.tsx         # Splash screen
│   ├── login-screen.tsx          # Login UI
│   ├── dashboard-screen.tsx      # Main dashboard
│   ├── analytics-screen.tsx      # Analytics charts
│   ├── control-screen.tsx        # LED control
│   ├── settings-screen.tsx       # User settings
│   ├── bottom-navigation.tsx     # Bottom nav bar
│   └── ui/                       # Shadcn UI components
├── config/
│   ├── firebase.ts               # Firebase config ⚠️ EDIT THIS
│   └── features.ts               # Feature flags
├── services/
│   ├── firebase-api.ts           # Auth services
│   └── firebase-iot.ts           # IoT data services
├── styles/
│   └── globals.css               # Global styles & Tailwind
├── App.tsx                       # Main app component
├── main.tsx                      # Entry point
├── index.html                    # HTML template
├── package.json                  # Dependencies
└── vite.config.ts                # Vite configuration
```

## 🎨 Design System

### Colors
- **Primary Green**: `#28a745` (success, energy)
- **Secondary Blue**: `#007bff` (information)
- **Accent Teal**: `#20c997` (highlights)
- **Warning**: `#ffc107`
- **Danger**: `#dc3545`

### Typography
- **Font Family**: Inter, Roboto
- **Font Weights**: 400 (normal), 500 (medium), 700 (bold)

### Components
- **Cards**: White background, rounded-2xl, soft shadows
- **Buttons**: Gradient backgrounds, hover effects
- **Inputs**: Clean borders, icon prefixes

## 🔄 Development Workflow

1. **Make changes** in VS Code
2. **Save files** (Ctrl+S or Cmd+S)
3. **Vite will auto-reload** the browser (Hot Module Replacement)
4. **Check browser** for changes
5. **Check console** for errors (F12)

## 🏗️ Build for Production

When ready to deploy:

```bash
npm run build
```

This creates a `dist/` folder with optimized files ready for deployment.

## 📖 Additional Documentation

- `FIREBASE_SETUP_COMPLETE_GUIDE.md` - Detailed Firebase setup
- `ESP32_SETUP_GUIDE.md` - ESP32 hardware configuration
- `QUICK_START_GUIDE.md` - Quick start instructions
- `TROUBLESHOOTING.md` - Common issues and fixes

## 🆘 Need Help?

If you encounter issues:

1. Check the console for errors (F12)
2. Review the documentation files listed above
3. Verify Firebase configuration
4. Try clearing cache and restarting dev server
5. Check that all dependencies installed correctly

## ✅ Success Indicators

You know everything is working when:

1. ✅ No errors in terminal
2. ✅ No red errors in browser console
3. ✅ Splash screen animates smoothly
4. ✅ Login screen shows correctly
5. ✅ Can navigate between screens
6. ✅ Firebase connection established
7. ✅ All styles load correctly
8. ✅ Icons display properly
9. ✅ Responsive design works
10. ✅ Animations are smooth

---

## 🎉 You're All Set!

Your SMARTSTEP app should now be running beautifully in VS Code. 

Enjoy building your IoT energy monitoring application! 🌱⚡

---

**Last Updated**: November 28, 2025
**Version**: 1.0.0

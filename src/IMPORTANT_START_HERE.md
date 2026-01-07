# 🚀 IMPORTANT: START HERE

## Welcome to SMARTSTEP IoT Energy Monitoring App!

This is your complete guide to getting the SMARTSTEP app running in VS Code.

---

## ⚡ QUICK START (5 Minutes)

### Step 1: Open Terminal in VS Code
Press `` Ctrl + ` `` (Windows/Linux) or `` Cmd + ` `` (Mac)

### Step 2: Install Dependencies
```bash
npm install
```
Wait for installation to complete (1-3 minutes)

### Step 3: Configure Firebase
Edit `/config/firebase.ts` with your Firebase credentials:
```typescript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY_HERE",
  authDomain: "YOUR_AUTH_DOMAIN_HERE",
  databaseURL: "YOUR_DATABASE_URL_HERE",
  projectId: "YOUR_PROJECT_ID_HERE",
  storageBucket: "YOUR_STORAGE_BUCKET_HERE",
  messagingSenderId: "YOUR_SENDER_ID_HERE",
  appId: "YOUR_APP_ID_HERE"
};
```

### Step 4: Run the App
```bash
npm run dev
```

### Step 5: Open Browser
Open: `http://localhost:5173/`

---

## ✅ What You'll See

1. **Splash Screen** (3 seconds)
   - Beautiful green-to-blue gradient
   - SMARTSTEP logo animation
   - Loading indicator

2. **Login Screen**
   - Clean white design
   - Email/password inputs
   - Green gradient sign-in button

3. **Dashboard** (after login)
   - Real-time IoT metrics
   - Step counter card
   - Battery voltage card
   - Energy generation chart

4. **Bottom Navigation**
   - Dashboard (Home icon)
   - Analytics (Chart icon)
   - Control (Settings icon)
   - Settings (Gear icon)

---

## 🎨 Design Overview

### Color Scheme
- **Primary Green**: `#28a745` (Success, Energy)
- **Secondary Blue**: `#007bff` (Information)
- **Accent Teal**: `#20c997` (Highlights)
- **White Background**: `#ffffff` (Clean & Minimal)
- **Text Colors**: `#212529` (Dark), `#6c757d` (Muted)

### Typography
- **Fonts**: Inter, Roboto
- **Weights**: 400 (normal), 500 (medium), 700 (bold)

### Components
- **Cards**: White with rounded corners (rounded-2xl), soft shadows
- **Buttons**: Gradient backgrounds with hover effects
- **Icons**: Lucide React icons
- **Charts**: Recharts library with responsive containers

---

## 📱 Screens Overview

### 1. **Dashboard Screen**
- Step count card with green icon
- Battery voltage card with blue icon
- Energy generation card with green lightning icon
- Real-time chart showing hourly energy data
- Device status information
- Auto-refresh every 30 seconds

### 2. **Analytics Screen**
- Time filter dropdown (Today/Week/Month)
- Energy vs Time bar chart (green bars)
- Steps vs Energy correlation scatter plot (blue dots)
- Summary statistics cards
- Weekly/Monthly totals

### 3. **Control Screen**
- Device connection status
- LED control panel
  - On/Off switch
  - Mode selection (On, Blink, Pulse, Rainbow)
  - Brightness slider
  - RGB color sliders
  - Color preview circle
  - Blink speed control
- Data sync button
- Device information display

### 4. **Settings Screen**
- User profile card with avatar
- Device settings
  - WiFi connection status
  - Notification toggles
- App information
- Logout button

---

## 🔧 Project Structure

```
smartstep-project/
│
├── components/
│   ├── splash-screen.tsx         # Splash screen with animations
│   ├── login-screen.tsx          # Login UI with Firebase auth
│   ├── register-screen.tsx       # Registration UI
│   ├── dashboard-screen.tsx      # Main dashboard with metrics
│   ├── analytics-screen.tsx      # Analytics charts & insights
│   ├── control-screen.tsx        # ESP32 LED control panel
│   ├── settings-screen.tsx       # User settings & preferences
│   ├── bottom-navigation.tsx     # Bottom nav bar
│   └── ui/                       # Shadcn UI components (30+ components)
│
├── config/
│   ├── firebase.ts               # 🔥 EDIT THIS - Firebase configuration
│   └── features.ts               # Feature flags (Google login, etc.)
│
├── services/
│   ├── firebase-api.ts           # Authentication services
│   ├── firebase-iot.ts           # IoT data services
│   └── iot-service.ts            # Legacy service (not used)
│
├── styles/
│   └── globals.css               # Global styles, Tailwind config, fonts
│
├── App.tsx                       # Main app component & routing
├── main.tsx                      # Entry point
├── index.html                    # HTML template with meta tags
│
├── package.json                  # Dependencies & scripts
├── vite.config.ts                # Vite configuration
└── tsconfig.json                 # TypeScript configuration
```

---

## 🛠️ Common Issues & Solutions

### Issue 1: "Cannot find module 'firebase'"
**Solution**: Run `npm install`

### Issue 2: Firebase errors on startup
**Solution**: 
1. Check `/config/firebase.ts` has correct credentials
2. Enable Email/Password auth in Firebase Console
3. Create Realtime Database in Firebase Console

### Issue 3: Port 5173 already in use
**Solution**: 
```bash
# Use different port
npm run dev -- --port 3000
```

### Issue 4: Styles not loading
**Solution**: 
1. Clear browser cache (Ctrl+Shift+R)
2. Restart dev server (Ctrl+C, then `npm run dev`)

### Issue 5: Google Sign-In not working
**Solution**: 
1. Set `GOOGLE_SIGN_IN_ENABLED: true` in `/config/features.ts`
2. Follow setup in `FIREBASE_SETUP_COMPLETE_GUIDE.md`
3. Add authorized domain in Firebase Console

### Issue 6: Charts not displaying
**Solution**: 
- Check Firebase database has data
- Check browser console for errors
- Verify device is active in Firebase

---

## 🔐 Firebase Setup (Detailed)

### 1. Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add Project"
3. Enter project name: "smartstep-iot"
4. Follow the setup wizard

### 2. Get Web App Credentials
1. In Project Overview, click Web icon `</>`
2. Register app with nickname: "SMARTSTEP Web"
3. Copy the config object
4. Paste into `/config/firebase.ts`

### 3. Enable Authentication
1. Go to **Authentication** → **Get Started**
2. Click **Email/Password**
3. Enable and Save
4. (Optional) Enable **Google Sign-In**

### 4. Create Realtime Database
1. Go to **Realtime Database** → **Create Database**
2. Choose location (closest to you)
3. Start in **Test Mode** (secure it later)
4. Click **Enable**

### 5. Database Structure
Your Firebase database should have this structure:
```json
{
  "devices": {
    "ESP32_001": {
      "name": "Main Tile",
      "location": "Entrance Hall",
      "is_active": true,
      "firmware_version": "v1.0.0",
      "current_voltage": 3.85,
      "current_temperature": 25.5,
      "current_pressure": 101.3,
      "last_seen": "2025-11-28T10:30:00Z"
    }
  },
  "sensor_data": {
    "ESP32_001": {
      "2025-11-28": {
        "10:00": {
          "timestamp": "2025-11-28T10:00:00Z",
          "steps": 120,
          "voltage": 3.85,
          "temperature": 25.5,
          "pressure": 101.3,
          "energy": 15.2
        }
      }
    }
  },
  "led_settings": {
    "ESP32_001": {
      "led_mode": "off",
      "brightness": 100,
      "color_r": 0,
      "color_g": 255,
      "color_b": 0,
      "blink_interval": 1000
    }
  },
  "users": {
    "user_uid_here": {
      "email": "user@example.com",
      "name": "John Doe",
      "created_at": "2025-11-28T10:00:00Z",
      "devices": ["ESP32_001"]
    }
  }
}
```

---

## 📊 Testing the App

### Test Login
**Test Credentials** (if you set them up):
- Email: `test@smartstep.com`
- Password: `test123`

### Test Dashboard
1. Navigate to Dashboard (should be default)
2. Check if metrics cards display
3. Verify chart is visible
4. Click refresh button

### Test Analytics
1. Click Analytics in bottom nav
2. Change time filter (Today/Week/Month)
3. Check if charts update
4. Verify summary stats

### Test Control
1. Click Control in bottom nav
2. Toggle LED switch
3. Change LED mode
4. Adjust brightness slider
5. Modify RGB colors
6. Watch color preview update

### Test Settings
1. Click Settings in bottom nav
2. Verify user profile displays
3. Check WiFi status
4. Toggle notifications
5. Click Logout

---

## 🌐 Running on Mobile Device

### Option 1: Same WiFi Network
```bash
npm run dev -- --host
```
Use the network IP shown (e.g., `http://192.168.1.100:5173`)

### Option 2: ngrok (Recommended)
```bash
# Install ngrok
npm install -g ngrok

# Expose local server
ngrok http 5173
```
Use the https URL provided

---

## 🎯 Development Workflow

1. **Start Dev Server**: `npm run dev`
2. **Make Changes**: Edit files in VS Code
3. **Auto Reload**: Browser updates automatically
4. **Check Console**: Press F12 to see errors
5. **Test**: Verify changes work
6. **Build**: `npm run build` when ready

---

## 📚 Additional Documentation

- `VS_CODE_SETUP_AND_RUN.md` - Detailed VS Code setup
- `FIREBASE_SETUP_COMPLETE_GUIDE.md` - Complete Firebase guide
- `ESP32_SETUP_GUIDE.md` - ESP32 hardware setup
- `TROUBLESHOOTING.md` - Common issues
- `QUICK_START_GUIDE.md` - Quick reference

---

## 🆘 Getting Help

### Check These First:
1. ✅ Node.js installed? (`node --version`)
2. ✅ Dependencies installed? (`npm install` completed)
3. ✅ Firebase configured? (Check `/config/firebase.ts`)
4. ✅ Firebase services enabled? (Auth + Database)
5. ✅ No errors in terminal?
6. ✅ No errors in browser console? (F12)

### Debug Steps:
1. Stop dev server (Ctrl+C)
2. Clear cache: `rm -rf node_modules package-lock.json`
3. Reinstall: `npm install`
4. Restart: `npm run dev`
5. Check browser console (F12)
6. Check terminal for errors

---

## ✨ Key Features

### ✅ Authentication
- Email/Password login & registration
- Optional Google Sign-In
- Persistent sessions
- Secure Firebase Auth

### ✅ Real-Time Dashboard
- Live IoT data display
- Step counter
- Battery voltage monitoring
- Energy generation tracking
- Auto-refresh (30s intervals)

### ✅ Analytics
- Historical data visualization
- Energy vs Time charts
- Steps correlation analysis
- Time period filtering
- Summary statistics

### ✅ Remote Control
- ESP32 LED control
- Multiple LED modes
- RGB color picker
- Brightness adjustment
- Real-time sync

### ✅ Responsive Design
- Mobile-first layout
- Works on all screen sizes
- Touch-friendly interface
- Smooth animations

---

## 🎨 Design Highlights

### Clean & Minimal
- White background
- Soft shadows
- Rounded cards (2xl radius)
- Ample whitespace

### Eco-Friendly Theme
- Green primary color (#28a745)
- Blue secondary color (#007bff)
- Energy-focused iconography
- Nature-inspired accents

### Professional UI
- Inter & Roboto fonts
- Lucide React icons
- Smooth transitions
- Micro-animations
- Hover effects

### Mobile Optimized
- Bottom navigation
- Touch-friendly buttons
- Responsive charts
- Swipe gestures
- Portrait layout

---

## 🚀 Ready to Start?

### Run These Commands:

```bash
# 1. Install dependencies
npm install

# 2. Configure Firebase (edit /config/firebase.ts)

# 3. Start development server
npm run dev

# 4. Open browser
# http://localhost:5173/
```

---

## 🎉 Success Checklist

After running `npm run dev`, you should see:

- ✅ Terminal shows "ready in XXX ms"
- ✅ URL displayed: `http://localhost:5173/`
- ✅ Browser opens automatically
- ✅ Splash screen appears with gradient
- ✅ Transitions to login screen
- ✅ No errors in terminal
- ✅ No errors in browser console (F12)
- ✅ Fonts load correctly (Inter/Roboto)
- ✅ Icons display properly
- ✅ Responsive design works
- ✅ Animations are smooth

---

**🌱 Enjoy building with SMARTSTEP!**

**Harvesting Energy. Powering Tomorrow.**

---

**Version**: 1.0.0  
**Last Updated**: November 28, 2025  
**Support**: Check documentation files for detailed help

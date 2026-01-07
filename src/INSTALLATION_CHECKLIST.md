# ✅ INSTALLATION CHECKLIST - SMARTSTEP IoT Monitor

Complete this checklist step-by-step to ensure everything is properly configured.

---

## 🎯 Phase 1: System Requirements

### 1.1 Node.js & npm Installation

**Check if installed**:
```bash
node --version
npm --version
```

**Expected Output**:
```
node: v18.0.0 or higher
npm: v9.0.0 or higher
```

- [ ] Node.js v18+ installed
- [ ] npm v9+ installed

**If not installed**:
1. Go to https://nodejs.org/
2. Download LTS version
3. Run installer
4. Restart terminal
5. Verify with commands above

---

### 1.2 Visual Studio Code Installation

- [ ] VS Code installed
- [ ] VS Code can open terminal
- [ ] Project folder opened in VS Code

**Download**: https://code.visualstudio.com/

---

### 1.3 Web Browser

- [ ] Modern browser installed (Chrome, Firefox, Edge, Safari)
- [ ] Browser is up to date

---

## 🔌 Phase 2: VS Code Extensions

### 2.1 Install Essential Extensions

Open VS Code Extensions panel (`Ctrl+Shift+X`) and install:

**Method 1: Via Extensions Panel**
- [ ] ES7+ React/Redux/React-Native snippets (dsznajder.es7-react-js-snippets)
- [ ] Tailwind CSS IntelliSense (bradlc.vscode-tailwindcss)
- [ ] ESLint (dbaeumer.vscode-eslint)
- [ ] Prettier - Code formatter (esbenp.prettier-vscode)

**Method 2: Via Terminal** (Quick)
```bash
code --install-extension dsznajder.es7-react-js-snippets && \
code --install-extension bradlc.vscode-tailwindcss && \
code --install-extension dbaeumer.vscode-eslint && \
code --install-extension esbenp.prettier-vscode
```

### 2.2 Verify Extensions Installed

Run this command:
```bash
code --list-extensions
```

Should include:
- [ ] dsznajder.es7-react-js-snippets
- [ ] bradlc.vscode-tailwindcss
- [ ] dbaeumer.vscode-eslint
- [ ] esbenp.prettier-vscode

---

## 📦 Phase 3: Project Dependencies

### 3.1 Navigate to Project Directory

```bash
cd /path/to/smartstep-iot-monitor
```

- [ ] Terminal is in project root directory
- [ ] Can see `package.json` file

**Verify**:
```bash
ls -la package.json
# or on Windows:
dir package.json
```

---

### 3.2 Install Dependencies

```bash
npm install
```

**Expected Output**:
```
added 300+ packages in 30-60s
```

**Time**: 1-3 minutes depending on internet speed

- [ ] `npm install` completed without fatal errors
- [ ] `node_modules` folder created
- [ ] `package-lock.json` file created

### 3.3 Verify Installation

```bash
npm list --depth=0
```

**Expected**: List of all dependencies without error messages

- [ ] No "UNMET DEPENDENCY" errors
- [ ] No "missing" errors
- [ ] All 56 packages listed

**If errors occur**:
```bash
# Clean installation
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

---

## 🔥 Phase 4: Firebase Console Configuration

### 4.1 Access Firebase Console

1. Open browser
2. Go to: https://console.firebase.google.com/
3. Sign in with your Google account
4. Select project: **smartstep-iot**

- [ ] Firebase Console accessible
- [ ] Project "smartstep-iot" visible
- [ ] Can access Authentication section

---

### 4.2 Enable Email/Password Authentication

1. Click **Authentication** in left sidebar
2. Click **Get started** (if first time)
3. Click **Sign-in method** tab
4. Click **Email/Password** provider
5. Toggle **Enable** switch ON
6. Click **Save**

**Verify**:
- [ ] Email/Password shows status: "Enabled"
- [ ] Green checkmark visible

---

### 4.3 Enable Google Sign-In (Optional but Recommended)

1. Still in **Sign-in method** tab
2. Click **Google** provider
3. Toggle **Enable** switch ON
4. **IMPORTANT**: Set **Project support email** (required field!)
5. Select your email from dropdown
6. Click **Save**

**Verify**:
- [ ] Google shows status: "Enabled"
- [ ] Support email is set
- [ ] Green checkmark visible

**⚠️ CRITICAL**: If you don't set support email, Google Sign-In will fail!

---

### 4.4 Authorize Domains for Authentication

1. Still in **Authentication** section
2. Click **Settings** tab (next to Sign-in method)
3. Scroll down to **Authorized domains** section
4. Verify these domains are listed:
   - `localhost` ← **MUST BE HERE**
   - `smartstep-iot.firebaseapp.com`
   - `smartstep-iot.web.app`

**If `localhost` is missing**:
1. Click **Add domain**
2. Type: `localhost`
3. Click **Add**

- [ ] `localhost` is in authorized domains list
- [ ] `smartstep-iot.firebaseapp.com` is authorized
- [ ] At least 2 domains authorized

---

### 4.5 Verify Realtime Database

1. Click **Realtime Database** in left sidebar
2. Database should already exist
3. URL should be: `https://smartstep-iot-default-rtdb.asia-southeast1.firebasedatabase.app`

- [ ] Realtime Database is active
- [ ] Database URL is correct
- [ ] Database rules are set (should allow authenticated reads/writes)

---

## ⚙️ Phase 5: Application Configuration

### 5.1 Verify Firebase Configuration File

**Open**: `/config/firebase.ts`

**Check these values**:
```typescript
apiKey: "AIzaSyDpdSjlNjJWdE0HqNc9vcvwyd1okdlkOSs"
authDomain: "smartstep-iot.firebaseapp.com"
databaseURL: "https://smartstep-iot-default-rtdb.asia-southeast1.firebasedatabase.app"
projectId: "smartstep-iot"
```

- [ ] Firebase config file exists
- [ ] All credentials are present
- [ ] Database URL matches Firebase Console

---

### 5.2 Configure Feature Flags

**Open**: `/config/features.ts`

**Google Sign-In Setting**:
```typescript
GOOGLE_SIGN_IN_ENABLED: true  // ✅ Currently enabled
```

**Choose your configuration**:

**Option A: Keep Google Sign-In Enabled** (Recommended)
- [ ] `GOOGLE_SIGN_IN_ENABLED: true`
- [ ] Google provider enabled in Firebase Console
- [ ] Support email set

**Option B: Disable Google Sign-In** (If you don't want it)
- [ ] Change to: `GOOGLE_SIGN_IN_ENABLED: false`
- [ ] Save file
- [ ] Google button will not appear

**Current Status**: ✅ Enabled

---

### 5.3 Verify Project Files

Check that these files exist:

**Core Files**:
- [ ] `/App.tsx`
- [ ] `/main.tsx`
- [ ] `/index.html`
- [ ] `/package.json`
- [ ] `/vite.config.ts`
- [ ] `/tsconfig.json`

**Configuration**:
- [ ] `/config/firebase.ts`
- [ ] `/config/features.ts`

**Components**:
- [ ] `/components/splash-screen.tsx`
- [ ] `/components/login-screen.tsx`
- [ ] `/components/register-screen.tsx`
- [ ] `/components/dashboard-screen.tsx`
- [ ] `/components/analytics-screen.tsx`
- [ ] `/components/control-screen.tsx`
- [ ] `/components/settings-screen.tsx`
- [ ] `/components/bottom-navigation.tsx`

**Services**:
- [ ] `/services/firebase-api.ts`
- [ ] `/services/firebase-iot.ts`

**Styles**:
- [ ] `/styles/globals.css`

---

## 🚀 Phase 6: First Run

### 6.1 Start Development Server

**Open terminal in VS Code** (`` Ctrl+` ``)

**Run**:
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

**Verify**:
- [ ] No red error messages in terminal
- [ ] "ready in XXX ms" message appears
- [ ] Shows localhost URL
- [ ] Port 5173 is accessible

**If port 5173 is in use**:
```bash
npm run dev -- --port 3000
```

---

### 6.2 Open Application in Browser

**Method 1**: Manual
- [ ] Open browser
- [ ] Go to: `http://localhost:5173`
- [ ] Press Enter

**Method 2**: Auto (if configured)
- [ ] Browser opens automatically
- [ ] Shows SMARTSTEP app

---

### 6.3 Verify Splash Screen

**What you should see**:
- [ ] SMARTSTEP logo appears
- [ ] Green/blue gradient background
- [ ] Lightning bolt icon
- [ ] "Energy Harvesting IoT Monitor" text
- [ ] Smooth fade-in animation
- [ ] Lasts 3-4 seconds
- [ ] Transitions to login screen

**If blank screen**:
1. Press F12 to open console
2. Look for error messages
3. Check `/TROUBLESHOOTING.md`

---

### 6.4 Verify Login Screen

**What you should see**:
- [ ] Clean white background
- [ ] SMARTSTEP logo at top
- [ ] "Welcome Back" heading
- [ ] Email input field (with mail icon)
- [ ] Password input field (with lock icon)
- [ ] Eye icon to show/hide password
- [ ] "Sign In" button (green/blue gradient)
- [ ] "Sign in with Google" button (if enabled)
- [ ] "Don't have an account? Create one" link

**If Google button missing**:
- Check `/config/features.ts` → `GOOGLE_SIGN_IN_ENABLED: true`
- Restart dev server

---

### 6.5 Check Browser Console

**Press F12** → **Console tab**

**Expected messages**:
```
✅ SMARTSTEP Firebase initialized successfully!
🌐 Connected to Database URL: https://smartstep-iot-default-rtdb...
```

**Verify**:
- [ ] No red error messages
- [ ] Firebase initialized successfully
- [ ] Connected to database
- [ ] No "auth/configuration-not-found" errors

**Common errors and fixes**:
- `auth/configuration-not-found` → Enable Google in Firebase Console
- `auth/unauthorized-domain` → Add `localhost` to authorized domains
- Module errors → Run `npm install` again

---

## 🧪 Phase 7: Functional Testing

### 7.1 Test Account Registration

1. Click **"Create one"** link
2. Fill in registration form:
   - **Name**: Test User
   - **Email**: test@example.com
   - **Password**: Test123!
   - **Confirm Password**: Test123!
3. Click **"Create Account"**

**Expected**:
- [ ] Form validation works
- [ ] Success message appears
- [ ] Redirects to dashboard
- [ ] User is logged in

---

### 7.2 Test Email/Password Login

1. If logged in, logout first
2. Enter credentials:
   - **Email**: test@example.com
   - **Password**: Test123!
3. Click **"Sign In"**

**Expected**:
- [ ] "Login successful!" message
- [ ] Redirects to dashboard within 1 second
- [ ] User session persists on reload

---

### 7.3 Test Google Sign-In

**Prerequisites**:
- [ ] Google Sign-In enabled in Firebase Console
- [ ] Support email set
- [ ] `GOOGLE_SIGN_IN_ENABLED: true` in `/config/features.ts`

**Steps**:
1. If logged in, logout
2. Click **"Sign in with Google"** button
3. Google popup appears
4. Select your Google account
5. Allow permissions (if first time)

**Expected**:
- [ ] Google authentication popup opens
- [ ] Can select Google account
- [ ] "Google login successful!" message
- [ ] Redirects to dashboard
- [ ] User profile created automatically
- [ ] Avatar shows Google profile picture

**If popup blocked**:
- [ ] Allow popups for localhost in browser settings
- [ ] Try again

**If error occurs**:
- Check Firebase Console: Google provider enabled?
- Check Firebase Console: Support email set?
- Check authorized domains: `localhost` present?

---

### 7.4 Test Dashboard Screen

After successful login:

**Expected Elements**:
- [ ] Header shows "Dashboard"
- [ ] User name displayed in top-right
- [ ] Total Steps card (with footprints icon)
- [ ] Battery Voltage card (with battery icon)
- [ ] Energy Generated card (with zap icon)
- [ ] Numbers displayed in cards
- [ ] "Last updated" timestamp
- [ ] Bottom navigation bar with 4 icons

**Verify Data**:
- [ ] Step count shows number
- [ ] Battery voltage shows value (e.g., "3.85V")
- [ ] Energy shows value (e.g., "42.3 mWh")

---

### 7.5 Test Analytics Screen

1. Click **Analytics** icon (chart icon) in bottom navigation

**Expected Elements**:
- [ ] Header shows "Analytics"
- [ ] "Step Count Trends" chart
- [ ] Line chart with 7 days of data
- [ ] "Energy Generation" chart
- [ ] Bar chart showing energy data
- [ ] Statistics cards below charts
- [ ] All charts render without errors

---

### 7.6 Test Control Screen

1. Click **Control** icon (sliders icon) in bottom navigation

**Expected Elements**:
- [ ] Header shows "Control"
- [ ] "LED Control" section
- [ ] ON/OFF toggle switch
- [ ] LED status indicator
- [ ] Connection status
- [ ] Switch animates on toggle

---

### 7.7 Test Settings Screen

1. Click **Settings** icon (gear icon) in bottom navigation

**Expected Elements**:
- [ ] Header shows "Settings"
- [ ] User profile section
- [ ] Avatar image (or initials)
- [ ] User name
- [ ] Email address
- [ ] "Notification Preferences" section
- [ ] Toggle switches for notifications
- [ ] "About" section
- [ ] App version
- [ ] **"Logout"** button

---

### 7.8 Test Navigation

**Test switching between screens**:
1. Dashboard → Analytics
2. Analytics → Control
3. Control → Settings
4. Settings → Dashboard

**Verify**:
- [ ] Bottom navigation highlights active screen
- [ ] Transitions are smooth
- [ ] No flickering
- [ ] Data persists when returning to screens

---

### 7.9 Test Logout

1. Go to Settings screen
2. Scroll to bottom
3. Click **"Logout"** button

**Expected**:
- [ ] Returns to login screen
- [ ] User session cleared
- [ ] Cannot access dashboard without login
- [ ] Can login again successfully

---

## 🎨 Phase 8: Design Verification

### 8.1 Visual Design Checklist

**Colors**:
- [ ] Green (#28a745) used for primary actions
- [ ] Blue (#007bff) used as secondary color
- [ ] White background throughout
- [ ] Clean, minimal aesthetic

**Typography**:
- [ ] Headings are clear and readable
- [ ] Body text is legible
- [ ] Font sizes appropriate
- [ ] No typography bugs

**Components**:
- [ ] Cards have rounded corners
- [ ] Cards have soft shadows
- [ ] Buttons have gradient green-to-blue
- [ ] Icons are from Lucide React
- [ ] All icons render correctly

**Layout**:
- [ ] Mobile-first design (max-width: 448px)
- [ ] Centered on desktop
- [ ] Border on sides (desktop view)
- [ ] Bottom navigation fixed at bottom

**Animations**:
- [ ] Splash screen animates smoothly
- [ ] Login transitions are smooth
- [ ] Screen transitions are fluid
- [ ] No janky animations

---

### 8.2 Responsive Design Check

**Desktop View**:
- [ ] App centered with max-width
- [ ] Border shadows visible on sides
- [ ] Looks like mobile preview

**Mobile View** (or resize browser):
- [ ] Full width usage
- [ ] Bottom nav accessible
- [ ] Touch-friendly sizes
- [ ] No horizontal scroll

---

## 🔍 Phase 9: Error Checking

### 9.1 Browser Console Check

**Press F12** → **Console tab**

**Should NOT see**:
- [ ] No red error messages
- [ ] No "Cannot find module" errors
- [ ] No "undefined" errors
- [ ] No Firebase auth errors

**OK to see** (can ignore):
- ✅ Deprecation warnings
- ✅ "Firebase initialized successfully" (green)
- ✅ "Connected to Database URL" (green)

---

### 9.2 Network Tab Check

**Press F12** → **Network tab** → Reload page

**Verify**:
- [ ] All resources load (status 200)
- [ ] Firebase requests successful
- [ ] No 404 errors
- [ ] No CORS errors

---

### 9.3 Terminal Check

**Look at terminal where `npm run dev` is running**

**Verify**:
- [ ] No red error messages
- [ ] No "ELIFECYCLE" errors
- [ ] No port conflict errors
- [ ] Server running smoothly

---

## 🔌 Phase 10: ESP32 Hardware (Optional)

### 10.1 ESP32 Prerequisites

- [ ] ESP32 development board
- [ ] USB cable
- [ ] Arduino IDE installed
- [ ] Firebase ESP32 library installed
- [ ] ArduinoJson library installed

---

### 10.2 Configure ESP32 Firmware

**Open**: `/esp32/smartstep_firebase.ino`

**Update**:
```cpp
#define WIFI_SSID "Your_WiFi_Name"
#define WIFI_PASSWORD "Your_WiFi_Password"
```

- [ ] WiFi SSID set
- [ ] WiFi password set
- [ ] Firebase credentials already configured

---

### 10.3 Upload to ESP32

1. Connect ESP32 via USB
2. Select board: ESP32 Dev Module
3. Select correct COM port
4. Click Upload

**Verify**:
- [ ] Upload successful
- [ ] No compilation errors

---

### 10.4 Test ESP32 Connection

**Open Serial Monitor** (115200 baud)

**Expected Output**:
```
Connecting to WiFi...
WiFi connected
Connecting to Firebase...
Firebase connected!
Sending data...
```

**Verify**:
- [ ] Connects to WiFi
- [ ] Connects to Firebase
- [ ] Sends data successfully
- [ ] No error messages

---

### 10.5 Verify Real-Time Data

**In web app**:
1. Go to Dashboard
2. Watch for data updates

**Expected**:
- [ ] Step count updates from ESP32
- [ ] Battery voltage shows real readings
- [ ] Energy values update
- [ ] Timestamp updates
- [ ] Control commands work (LED toggle)

---

## ✅ Final Verification

### System Requirements ✅
- [ ] Node.js v18+ installed and verified
- [ ] npm v9+ installed and verified
- [ ] VS Code installed and configured
- [ ] All extensions installed

### Project Setup ✅
- [ ] Dependencies installed (npm install)
- [ ] No installation errors
- [ ] node_modules folder exists
- [ ] All 56 packages present

### Firebase Configuration ✅
- [ ] Firebase Console accessible
- [ ] Email/Password authentication enabled
- [ ] Google Sign-In enabled (or disabled by choice)
- [ ] Support email set (if Google enabled)
- [ ] `localhost` in authorized domains
- [ ] Realtime Database active

### Application Configuration ✅
- [ ] Firebase config file correct
- [ ] Feature flags configured
- [ ] All component files exist
- [ ] Styles loading correctly

### Running Application ✅
- [ ] `npm run dev` runs without errors
- [ ] App loads at http://localhost:5173
- [ ] Splash screen appears and works
- [ ] Login screen loads correctly
- [ ] Google button visible (if enabled)

### Authentication ✅
- [ ] Can create new account
- [ ] Can login with email/password
- [ ] Can login with Google (if enabled)
- [ ] Can logout successfully
- [ ] Session persists on reload

### Functionality ✅
- [ ] Dashboard shows data
- [ ] Analytics charts render
- [ ] Control screen works
- [ ] Settings screen accessible
- [ ] Bottom navigation works
- [ ] All screens load without errors

### Design ✅
- [ ] Colors match specification (green/blue)
- [ ] Typography is clean
- [ ] Layout is responsive
- [ ] Animations are smooth
- [ ] Icons render correctly

### Error-Free ✅
- [ ] No console errors (F12)
- [ ] No network errors
- [ ] No terminal errors
- [ ] Firebase connected successfully

### Optional Hardware ✅
- [ ] ESP32 configured (if using hardware)
- [ ] Real-time data flowing (if using hardware)
- [ ] Control commands working (if using hardware)

---

## 🎊 Installation Complete!

If all items above are checked, your SMARTSTEP IoT monitoring application is **fully functional** and **production-ready**!

### You can now:
- ✅ Monitor real-time IoT data
- ✅ Authenticate securely with Email or Google
- ✅ View analytics and charts
- ✅ Control ESP32 hardware remotely
- ✅ Manage user settings
- ✅ Deploy to production (if desired)

---

## 📚 Next Steps

### Immediate
1. **Test thoroughly**: Create multiple accounts, test all features
2. **Customize**: Modify colors, layout, or features as needed
3. **Deploy**: Consider deploying to Firebase Hosting or Vercel

### Future Enhancements
1. **Add more IoT devices**: Extend to multiple ESP32 boards
2. **Implement notifications**: Push notifications for alerts
3. **Add data export**: CSV or PDF export functionality
4. **User analytics**: Track usage patterns
5. **Mobile app**: Convert to React Native

---

## 📞 Support

### If You Encounter Issues

1. **Check**: [TROUBLESHOOTING.md](TROUBLESHOOTING.md)
2. **Review**: Browser console (F12) for error messages
3. **Verify**: Firebase Console authentication status
4. **Consult**: Documentation files in project root

### Documentation Quick Reference
- **Quick Start**: [QUICK_START_RUN_APP.md](QUICK_START_RUN_APP.md)
- **Step-by-Step**: [STEP_BY_STEP_RUN_GUIDE.md](STEP_BY_STEP_RUN_GUIDE.md)
- **Complete Guide**: [COMPLETE_SETUP_GUIDE.md](COMPLETE_SETUP_GUIDE.md)
- **Master Guide**: [START_HERE_MASTER_GUIDE.md](START_HERE_MASTER_GUIDE.md)

---

**SMARTSTEP Team** | © 2025  
**Installation Checklist v1.0**  
*Energy Harvesting Tile with Wireless Monitoring*

**Status**: ✅ Ready for Production  
**Last Updated**: November 28, 2025

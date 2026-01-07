# ⚡ QUICK START - Run SMARTSTEP App in VS Code

## 🚀 3-Step Quick Start

### Step 1: Install Dependencies (First Time Only)
```bash
npm install
```

### Step 2: Run Development Server
```bash
npm run dev
```

### Step 3: Open Browser
```
http://localhost:5173
```

---

## 🎮 VS Code Shortcuts

### Start Development Server
- Press `Ctrl+Shift+B` (Windows/Linux) or `Cmd+Shift+B` (Mac)
- Select "npm: dev"

### Stop Development Server
- Press `Ctrl+C` in the terminal

### Debug in Browser
- Press `F5`
- Select your browser (Chrome/Edge)

---

## 📋 First Time Setup Checklist

Before running for the first time:

- [ ] **Node.js installed** (v18+)
  ```bash
  node --version
  ```

- [ ] **VS Code Extensions installed**:
  - ES7+ React/Redux/React-Native snippets
  - Tailwind CSS IntelliSense
  - ESLint
  - Prettier

- [ ] **Dependencies installed**:
  ```bash
  npm install
  ```

- [ ] **Firebase Console configured**:
  - Email/Password authentication enabled
  - Google Sign-In enabled (if you want to use it)
  - Authorized domains include `localhost`

---

## 🔥 Enable/Disable Google Sign-In

### To Enable Google Sign-In:

1. **Open** `/config/features.ts`
2. **Change** `GOOGLE_SIGN_IN_ENABLED: false` to `true`
3. **Configure Firebase Console**:
   - Go to: https://console.firebase.google.com/project/smartstep-iot/authentication/providers
   - Enable "Google" provider
   - Set support email
   - Save
4. **Restart** the dev server

### To Disable Google Sign-In:

1. **Open** `/config/features.ts`
2. **Change** `GOOGLE_SIGN_IN_ENABLED: true` to `false`
3. **Restart** the dev server

**Current Status**: ✅ ENABLED

---

## 🐛 Common Issues

### Issue: Port 5173 already in use
**Solution**:
```bash
# Use a different port
npm run dev -- --port 3000
```

### Issue: "Cannot find module 'react'"
**Solution**:
```bash
npm install
```

### Issue: Google Sign-In not showing
**Solution**:
- Check `/config/features.ts` - `GOOGLE_SIGN_IN_ENABLED` should be `true`
- Restart dev server with `Ctrl+C` then `npm run dev`

### Issue: Styles not loading
**Solution**:
```bash
# Clear cache and restart
rm -rf node_modules/.vite
npm run dev
```

---

## 📱 Test the App

### 1. Create Account
- Email: `test@example.com`
- Password: `Test123!`
- Name: `Test User`

### 2. Login Options
- ✅ Email/Password (always works)
- ✅ Google Sign-In (if enabled in Firebase Console)

### 3. Navigate Screens
- 📊 Dashboard - Real-time IoT data
- 📈 Analytics - Charts and statistics
- 🎛️ Control - LED control
- ⚙️ Settings - User preferences

---

## 🔌 Connect ESP32 Hardware (Optional)

If you have ESP32 hardware:

1. Open Arduino IDE
2. Open `/esp32/smartstep_firebase.ino`
3. Update WiFi credentials
4. Upload to ESP32
5. Monitor serial output (115200 baud)
6. See real-time data in web app

**Without ESP32**: The app works with simulated data!

---

## 📞 Need Help?

See detailed guides:
- 📖 `/COMPLETE_SETUP_GUIDE.md` - Full setup instructions
- 🔥 `/FIREBASE_SETUP_COMPLETE_GUIDE.md` - Firebase configuration
- 🔧 `/TROUBLESHOOTING.md` - Common issues and fixes
- 🔌 `/ESP32_SETUP_GUIDE.md` - Hardware setup

---

## ✅ Success Indicators

When everything is working, you should see:

✅ Terminal shows:
```
VITE v6.0.3  ready in 500 ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
➜  press h + enter to show help
```

✅ Browser shows:
- Splash screen with SMARTSTEP logo and animation
- Login screen with email and Google sign-in options
- Clean white design with green/blue accents
- No console errors (press F12 to check)

✅ Features working:
- Can create account
- Can login with email/password
- Can login with Google (if enabled)
- Dashboard shows data
- Charts render correctly
- LED control responds
- Bottom navigation works
- Can logout

---

## 🎉 You're Ready!

Your SMARTSTEP IoT monitoring app is running!

**Enjoy monitoring your energy harvesting system! ⚡**

---

**SMARTSTEP Team** | © 2025 | Quick Start Guide

# 🚀 QUICK REFERENCE CARD - SMARTSTEP IoT Monitor

## ⚡ Super Quick Start
```bash
npm install          # First time only
npm run dev          # Start server
# Open: http://localhost:5173
```

---

## 📋 Essential Commands

### Development
```bash
npm run dev          # Start dev server (port 5173)
npm run dev -- --port 3000    # Use different port
npm run build        # Build for production
npm run preview      # Preview production build
```

### Maintenance
```bash
npm install          # Install dependencies
npm update           # Update dependencies
npm cache clean --force       # Clear npm cache
rm -rf node_modules package-lock.json && npm install   # Reinstall all
```

---

## 🔥 Firebase Quick Setup

### 1. Enable Authentication
https://console.firebase.google.com/project/smartstep-iot/authentication

**Email/Password**:
- Sign-in method → Email/Password → Enable → Save

**Google Sign-In**:
- Sign-in method → Google → Enable → Set email → Save

### 2. Authorize Domain
- Authentication → Settings → Authorized domains
- Add: `localhost`

---

## 🔧 Configuration Files

### Enable/Disable Google Sign-In
**File**: `/config/features.ts`
```typescript
GOOGLE_SIGN_IN_ENABLED: true   // Show Google button
GOOGLE_SIGN_IN_ENABLED: false  // Hide Google button
```

### Firebase Credentials
**File**: `/config/firebase.ts`  
Already configured for: `smartstep-iot`

---

## 🐛 Common Issues & Fixes

### "Cannot find module 'react'"
```bash
npm install
```

### Port 5173 already in use
```bash
npm run dev -- --port 3000
```

### Google Sign-In not working
1. Check `/config/features.ts` → `GOOGLE_SIGN_IN_ENABLED: true`
2. Enable Google in Firebase Console
3. Add `localhost` to authorized domains
4. Restart dev server

### Styles not loading
```bash
rm -rf node_modules/.vite
npm run dev
```

### Build errors
```bash
rm -rf node_modules package-lock.json
npm install
```

---

## 📱 Test Credentials

### Create Test Account
- Name: Test User
- Email: test@example.com
- Password: Test123!

### Or Use Google
- Click "Sign in with Google"
- Select your Google account

---

## 📊 Application Structure

### 4 Main Screens
1. **Dashboard** (Home) - IoT metrics
2. **Analytics** (Chart) - Charts & stats
3. **Control** (Sliders) - LED control
4. **Settings** (Gear) - User preferences

### Authentication Flow
```
Splash Screen (3s)
    ↓
Login Screen
    ↓ (email/password or Google)
Dashboard
    ↓
Main App (4 screens)
```

---

## 🔌 VS Code Extensions

### Essential (Install These)
```bash
code --install-extension dsznajder.es7-react-js-snippets
code --install-extension bradlc.vscode-tailwindcss
code --install-extension dbaeumer.vscode-eslint
code --install-extension esbenp.prettier-vscode
```

### Or Install via Extensions Panel
- ES7+ React snippets
- Tailwind CSS IntelliSense
- ESLint
- Prettier

---

## 🎯 Keyboard Shortcuts

### VS Code
- `` Ctrl+` `` - Toggle terminal
- `Ctrl+Shift+B` - Run build task
- `F5` - Start debugging
- `Ctrl+C` - Stop dev server (in terminal)

### Browser
- `F12` - Open DevTools
- `Ctrl+Shift+R` - Hard refresh
- `Ctrl+Shift+Delete` - Clear cache

---

## 🔍 Verify Installation

### Check Node.js
```bash
node --version    # Should be v18.0.0+
npm --version     # Should be v9.0.0+
```

### Check Dependencies
```bash
npm list --depth=0
# Should show all packages without errors
```

### Check Dev Server
```bash
npm run dev
# Should show: VITE v6.0.3  ready in XXX ms
```

### Check Browser
1. Open: http://localhost:5173
2. Press F12 → Console
3. Look for: "✅ SMARTSTEP Firebase initialized successfully!"

---

## 📚 Documentation Files

### Start Here
- **START_HERE_MASTER_GUIDE.md** - Navigation hub
- **QUICK_START_RUN_APP.md** - 5-minute guide
- **STEP_BY_STEP_RUN_GUIDE.md** - Detailed walkthrough

### Reference
- **COMPLETE_SETUP_GUIDE.md** - Full documentation
- **EXTENSIONS_AND_DEPENDENCIES.md** - Tools & packages
- **TROUBLESHOOTING.md** - Problem solving

### Specialized
- **ESP32_SETUP_GUIDE.md** - Hardware setup
- **FIREBASE_SETUP_COMPLETE_GUIDE.md** - Firebase config

---

## ✅ Pre-Launch Checklist

- [ ] Node.js v18+ installed
- [ ] npm dependencies installed
- [ ] VS Code extensions installed
- [ ] Firebase Email/Password enabled
- [ ] Firebase Google Sign-In enabled (optional)
- [ ] `localhost` in authorized domains
- [ ] `/config/features.ts` configured
- [ ] `npm run dev` runs successfully
- [ ] http://localhost:5173 loads
- [ ] Can create account
- [ ] Can login
- [ ] All screens accessible

---

## 🎨 Design System

### Colors
- **Green**: `#28a745` (primary, energy)
- **Blue**: `#007bff` (technology, IoT)
- **White**: `#ffffff` (background)

### Typography
- **Fonts**: Inter, Roboto, system fonts
- **Defined in**: `/styles/globals.css`

### Icons
- **Library**: Lucide React
- **Usage**: `import { IconName } from 'lucide-react'`

---

## 🔥 Firebase Project Info

- **Project ID**: smartstep-iot
- **Region**: Asia Southeast 1
- **Database URL**: https://smartstep-iot-default-rtdb.asia-southeast1.firebasedatabase.app
- **Auth Domain**: smartstep-iot.firebaseapp.com

---

## 📦 Tech Stack

- **React**: 18.3.1
- **TypeScript**: 5.7.2
- **Vite**: 6.0.3
- **Tailwind CSS**: 4.0.0
- **Firebase**: 11.0.2
- **Lucide React**: 0.462.0
- **Recharts**: 2.15.0
- **Motion**: 11.15.0

---

## 🎯 Success Indicators

### Terminal ✅
```
VITE v6.0.3  ready in 500 ms
➜  Local:   http://localhost:5173/
```

### Browser ✅
- Splash screen animates
- Login screen loads
- Google button visible (if enabled)
- Clean white design
- Green/blue accents

### Console (F12) ✅
```
✅ SMARTSTEP Firebase initialized successfully!
🌐 Connected to Database URL: ...
```

---

## 🚑 Emergency Troubleshooting

### Nuclear Option (Fresh Start)
```bash
# Delete everything and start over
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
npm run dev
```

### Clear Browser Cache
1. Press `Ctrl+Shift+Delete`
2. Clear "Cached images and files"
3. Click "Clear data"
4. Reload page

### Check Logs
1. **Terminal**: Look for red error messages
2. **Browser Console** (F12): Check for errors
3. **Firebase Console**: Verify auth is enabled

---

## 📞 Quick Help

### Firebase Issues
→ `/FIREBASE_SETUP_COMPLETE_GUIDE.md`

### Can't Run App
→ `/STEP_BY_STEP_RUN_GUIDE.md`

### Dependencies Problems
→ `/EXTENSIONS_AND_DEPENDENCIES.md`

### General Issues
→ `/TROUBLESHOOTING.md`

---

## 🎊 You're Ready!

**To start**: `npm run dev`  
**Then open**: http://localhost:5173

**Enjoy your IoT monitor! ⚡**

---

**SMARTSTEP** | © 2025 | Quick Reference v1.0

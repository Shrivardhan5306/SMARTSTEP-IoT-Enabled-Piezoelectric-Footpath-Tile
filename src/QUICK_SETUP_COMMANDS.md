# ⚡ QUICK SETUP COMMANDS - SMARTSTEP

## 🚀 Initial Setup (First Time Only)

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open browser to:
# http://localhost:5173/
```

---

## 🔥 Firebase Console Quick Links

### Enable Google Sign-In
```
https://console.firebase.google.com/project/smartstep-iot/authentication/providers
```
1. Click **Google**
2. Toggle **Enable**
3. Set **Support email**
4. Click **Save**

### Add Authorized Domain
```
https://console.firebase.google.com/project/smartstep-iot/authentication/settings
```
1. Scroll to **Authorized domains**
2. Click **Add domain**
3. Add: `localhost`
4. Click **Save**

---

## 🛠️ VS Code Extensions (Install These)

### Essential Extensions to Install:

1. **ES7+ React snippets** → `dsznajder.es7-react-js-snippets`
2. **Tailwind CSS IntelliSense** → `bradlc.vscode-tailwindcss`
3. **ESLint** → `dbaeumer.vscode-eslint`
4. **Prettier** → `esbenp.prettier-vscode`

### How to Install:
```
1. Press Ctrl+Shift+X (or Cmd+Shift+X on Mac)
2. Search for extension name
3. Click "Install"
```

---

## 🎯 Common Commands

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Clean reinstall (if errors occur)
rm -rf node_modules package-lock.json && npm install
```

---

## 🐛 Quick Fixes

### Google Sign-In Not Working?
```bash
# 1. Enable Google in Firebase Console (see link above)
# 2. Add localhost to authorized domains (see link above)
# 3. Wait 5 minutes
# 4. Clear browser cache (Ctrl+Shift+R)
# 5. Try again
```

### Port Already in Use?
```bash
npm run dev -- --port 3000
# Then open: http://localhost:3000/
```

### TypeScript Errors?
```
1. Press Ctrl+Shift+P (or Cmd+Shift+P)
2. Type: "TypeScript: Restart TS Server"
3. Press Enter
```

### Styles Not Loading?
```bash
# Restart dev server
Ctrl+C
npm run dev
```

---

## ✅ Setup Checklist

Before running, verify:

- [x] Node.js v18+ installed (`node --version`)
- [x] Firebase config updated in `/config/firebase.ts`
- [x] Email/Password auth enabled in Firebase Console
- [x] Google Sign-In enabled in Firebase Console
- [x] `localhost` added to authorized domains
- [x] Dependencies installed (`npm install`)
- [x] VS Code extensions installed

---

## 🎉 Test the App

### 1. Register New Account
```
Email: test@example.com
Password: Test123!
Name: Test User
```

### 2. Try Google Sign-In
Click "Sign in with Google" button

### 3. Check All Screens
- Dashboard (step count, battery, energy)
- Analytics (charts and graphs)
- Control (LED toggle)
- Settings (profile, logout)

---

## 📞 Having Issues?

See full guide: `/COMPLETE_SETUP_AND_RUN_GUIDE.md`

---

**Quick Start Time**: 5 minutes ⚡

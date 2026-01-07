# 🚀 VS Code Setup Guide - SMARTSTEP IoT Monitor

## Prerequisites

Before you start, make sure you have:

1. **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
2. **npm** (comes with Node.js) or **yarn**
3. **VS Code** - [Download here](https://code.visualstudio.com/)
4. **Git** (optional but recommended)

## Step-by-Step Setup

### 1. Open Project in VS Code

```bash
# Navigate to your project folder
cd path/to/smartstep-iot-monitor

# Open in VS Code
code .
```

### 2. Install Dependencies

Open the integrated terminal in VS Code (`Ctrl+`` or `View > Terminal`) and run:

```bash
npm install
```

This will install all required dependencies including:
- React & React DOM
- Firebase SDK
- Recharts (for charts)
- Lucide React (for icons)
- Motion (for animations)
- Tailwind CSS v4
- And more...

### 3. Verify Firebase Configuration

Check that `/config/firebase.ts` has your correct Firebase credentials:

```typescript
export const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  databaseURL: "https://YOUR_PROJECT.firebasedatabase.app",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.firebasestorage.app",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID",
};
```

### 4. Run Development Server

Start the development server:

```bash
npm run dev
```

You should see output like:

```
  VITE v6.0.3  ready in 450 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

The app will automatically open in your default browser at `http://localhost:5173/`

### 5. Verify the App is Working

You should see:

1. **Splash Screen** (3 seconds) - Green to blue gradient with SMARTSTEP logo
2. **Login Screen** - Email/Password and Google Sign-In buttons
3. After login: **Dashboard** with IoT data cards and charts

## Common Issues & Solutions

### Issue 1: "Cannot find module" errors

**Solution:**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Issue 2: Port 5173 already in use

**Solution:**
```bash
# Kill the process using port 5173
# On Windows:
netstat -ano | findstr :5173
taskkill /PID <PID_NUMBER> /F

# On Mac/Linux:
lsof -ti:5173 | xargs kill -9

# Or change the port in vite.config.ts
```

### Issue 3: Firebase connection errors

**Solution:**
1. Check your Firebase config in `/config/firebase.ts`
2. Verify your Firebase project is active in [Firebase Console](https://console.firebase.google.com)
3. Check that Realtime Database and Authentication are enabled
4. Make sure you've added your domain to Firebase authorized domains

### Issue 4: Styles not loading correctly

**Solution:**
```bash
# Restart the dev server
# Press Ctrl+C to stop, then:
npm run dev
```

### Issue 5: TypeScript errors

**Solution:**
```bash
# Check TypeScript configuration
npx tsc --noEmit

# If errors persist, try:
npm run build
```

## Project Structure

```
smartstep-iot-monitor/
├── components/           # React components
│   ├── ui/              # Shadcn UI components
│   ├── splash-screen.tsx
│   ├── login-screen.tsx
│   ├── dashboard-screen.tsx
│   ├── analytics-screen.tsx
│   ├── control-screen.tsx
│   └── settings-screen.tsx
├── config/              # Configuration files
│   ├── firebase.ts      # Firebase config
│   └── features.ts      # Feature flags
├── services/            # API services
│   ├── firebase-api.ts  # Firebase auth
│   └── firebase-iot.ts  # IoT data service
├── styles/              # Global styles
│   └── globals.css      # Tailwind + custom styles
├── App.tsx              # Main app component
├── main.tsx             # Entry point
├── index.html           # HTML template
├── package.json         # Dependencies
├── tsconfig.json        # TypeScript config
└── vite.config.ts       # Vite config
```

## Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint
```

## VS Code Extensions (Recommended)

Install these extensions for a better development experience:

1. **ES7+ React/Redux/React-Native snippets** - dsznajder.es7-react-js-snippets
2. **Tailwind CSS IntelliSense** - bradlc.vscode-tailwindcss
3. **ESLint** - dbaeumer.vscode-eslint
4. **Prettier - Code formatter** - esbenp.prettier-vscode
5. **TypeScript Importer** - pmneo.tsimporter
6. **Auto Rename Tag** - formulahendry.auto-rename-tag
7. **Path Intellisense** - christian-kohler.path-intellisense

## Keyboard Shortcuts

- `Ctrl + `` - Toggle terminal
- `Ctrl + P` - Quick file open
- `Ctrl + Shift + P` - Command palette
- `F5` - Start debugging
- `Ctrl + /` - Toggle comment
- `Alt + Shift + F` - Format document

## Design System Colors

Your SMARTSTEP app uses these brand colors:

- **Primary Green**: `#28a745` - Energy/eco-friendly theme
- **Primary Blue**: `#007bff` - Technology/wireless theme
- **White Background**: `#ffffff` - Clean, minimal design
- **Gradient**: Green → Teal → Blue (splash screen)

## Firebase Realtime Database Structure

Your ESP32 should send data in this format:

```json
{
  "devices": {
    "ESP32_001": {
      "name": "SMARTSTEP Tile 1",
      "status": "online",
      "lastUpdated": 1732800000000
    }
  },
  "readings": {
    "ESP32_001": {
      "current": {
        "stepCount": 156,
        "voltage": 3.45,
        "energy": 0.85,
        "timestamp": 1732800000000
      }
    }
  },
  "controls": {
    "ESP32_001": {
      "ledState": true
    }
  }
}
```

## Testing Firebase Connection

To test if Firebase is connected:

1. Open browser console (F12)
2. You should see: `✅ SMARTSTEP Firebase initialized successfully!`
3. Try registering a new account or logging in with Google
4. Check Firebase Console → Authentication → Users to see registered users
5. Check Realtime Database → Data to see IoT readings

## Need Help?

- Check the main README.md for complete documentation
- Review FIREBASE_SETUP_GUIDE.md for Firebase setup
- Check ESP32_SETUP_GUIDE.md for hardware setup
- Review TROUBLESHOOTING.md for common issues

## Next Steps

1. ✅ Run `npm install`
2. ✅ Verify Firebase config
3. ✅ Run `npm run dev`
4. ✅ Test the app in browser
5. 🚀 Connect your ESP32 device
6. 📊 Monitor real-time IoT data!

---

**Happy Coding! 🎉**

If the design doesn't match what you see in Figma, make sure:
- All dependencies are installed (`npm install`)
- Dev server is running (`npm run dev`)
- Browser cache is cleared (Ctrl+F5)
- You're viewing the correct URL (http://localhost:5173)

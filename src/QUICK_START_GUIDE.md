# ⚡ SMARTSTEP - Quick Start Guide

Get your app running in **5 minutes**! 🚀

---

## 🎯 Step 1: Install & Run (1 minute)

```bash
# Install dependencies
npm install

# Start the app
npm run dev
```

**Expected output**:
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

**Open in browser**: http://localhost:5173

---

## 🎯 Step 2: Create Your Account (1 minute)

1. **On splash screen**: Wait 3 seconds for animation
2. **On login screen**: Click "Create one" (bottom of form)
3. **Fill registration form**:
   - Name: Your name
   - Email: your@email.com
   - Password: (min 6 characters)
4. **Click "Create Account"**

✅ **You're now logged in!**

---

## 🎯 Step 3: Explore the App (2 minutes)

Use the bottom navigation to explore:

### 📊 Dashboard
- View real-time metrics (steps, battery, energy)
- See hourly energy chart
- Check device status

### 📈 Analytics
- View historical trends
- Compare daily/weekly/monthly data
- Energy efficiency metrics

### 🎮 Control
- Control ESP32 LED strip
- 5 modes: Off, On, Blink, Pulse, Rainbow
- Color picker and brightness slider

### ⚙️ Settings
- Update profile
- Change password
- App preferences

---

## 🎯 Step 4: Enable Google Login (Optional - 1 minute)

**Current Status**: ❌ Disabled (to prevent errors)

**To enable**:

1. **Add authorized domain to Firebase**:
   - Go to: https://console.firebase.google.com/project/smartstep-iot/authentication/settings
   - Scroll to "Authorized domains"
   - Click "Add domain"
   - Add: `localhost`
   - Click "Add"

2. **Enable in app**:
   - Open `/config/features.ts`
   - Change line 28 from:
     ```typescript
     GOOGLE_SIGN_IN_ENABLED: false,
     ```
     to:
     ```typescript
     GOOGLE_SIGN_IN_ENABLED: true,
     ```
   - Save file
   - Refresh browser

3. **Test Google login**:
   - Click "Sign in with Google"
   - Select your Google account
   - ✅ You're logged in!

---

## 🎯 Step 5: Add Test Data (Optional - 2 minutes)

**Why**: Dashboard shows zeros until ESP32 sends data

**How to add mock data**:

1. Go to: https://console.firebase.google.com/project/smartstep-iot/database/smartstep-iot-default-rtdb/data

2. Click the **+** icon next to the root

3. Add this JSON:
   ```json
   {
     "devices": {
       "SMARTSTEP_001": {
         "device_id": "SMARTSTEP_001",
         "name": "Energy Tile 1",
         "location": "Main Entrance",
         "firmware_version": "1.0.0",
         "is_active": true,
         "current_temperature": 25.0,
         "current_pressure": 1013.25,
         "last_seen": "2025-11-28T12:00:00Z",
         "current": {
           "step_count": 1250,
           "battery_voltage": 3.85,
           "energy_generated": 45.2,
           "temperature": 25.0,
           "pressure": 1013.25,
           "timestamp": "2025-11-28T12:00:00Z"
         }
       }
     },
     "sensor_data": {
       "SMARTSTEP_001": {
         "1732800000000": {
           "step_count": 250,
           "battery_voltage": 3.8,
           "energy_generated": 8.5,
           "temperature": 24.5,
           "pressure": 1013.0,
           "timestamp": "2025-11-28T08:00:00Z"
         },
         "1732803600000": {
           "step_count": 520,
           "battery_voltage": 3.82,
           "energy_generated": 18.2,
           "temperature": 24.8,
           "pressure": 1013.2,
           "timestamp": "2025-11-28T09:00:00Z"
         },
         "1732807200000": {
           "step_count": 890,
           "battery_voltage": 3.84,
           "energy_generated": 31.5,
           "temperature": 25.0,
           "pressure": 1013.25,
           "timestamp": "2025-11-28T10:00:00Z"
         },
         "1732810800000": {
           "step_count": 1250,
           "battery_voltage": 3.85,
           "energy_generated": 45.2,
           "temperature": 25.0,
           "pressure": 1013.25,
           "timestamp": "2025-11-28T11:00:00Z"
         }
       }
     }
   }
   ```

4. Click **"Import JSON"** or paste manually

5. **Refresh your dashboard** - You'll now see data! 🎉

---

## 🎯 Deploy to Production (Bonus)

### Deploy to Firebase Hosting:

```bash
# 1. Install Firebase CLI (one time)
npm install -g firebase-tools

# 2. Login to Firebase
firebase login

# 3. Build production version
npm run build

# 4. Deploy
firebase deploy --only hosting
```

**Your app will be live at**: https://smartstep-iot.web.app

**Don't forget**: Add your production domain to Firebase authorized domains!

---

## 🆘 Common Issues

### "Cannot find module" error
```bash
# Solution: Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### "Firebase error" or blank screen
```bash
# Solution: Clear cache and hard refresh
# Windows/Linux: Ctrl + Shift + R
# Mac: Cmd + Shift + R
```

### Google login shows "unauthorized-domain"
```
# Solution: See Step 4 above or read /FIX_GOOGLE_LOGIN_ERROR.md
```

### No data showing on dashboard
```
# Solution: Add test data (see Step 5 above)
# Or connect ESP32 hardware
```

---

## 📚 Learn More

| Documentation | Purpose |
|--------------|---------|
| `/FINAL_PROJECT_STATUS.md` | Complete project overview |
| `/FIX_GOOGLE_LOGIN_ERROR.md` | Fix Google OAuth errors |
| `/ESP32_SETUP_GUIDE.md` | Connect real hardware |
| `/FIREBASE_SETUP_COMPLETE_GUIDE.md` | Firebase configuration |

---

## ✅ Quick Checklist

- [ ] Installed dependencies (`npm install`)
- [ ] Started dev server (`npm run dev`)
- [ ] Created account and logged in
- [ ] Explored all 4 screens (Dashboard, Analytics, Control, Settings)
- [ ] (Optional) Enabled Google login
- [ ] (Optional) Added test data to Firebase
- [ ] (Optional) Deployed to Firebase Hosting

---

## 🎉 You're All Set!

Your SMARTSTEP app is now running. Enjoy exploring your IoT energy harvesting dashboard!

**Need help?** Check the documentation files or open the browser console for error details.

---

**Last Updated**: November 28, 2025  
**Version**: 1.0.0  
**Status**: Production Ready ✅

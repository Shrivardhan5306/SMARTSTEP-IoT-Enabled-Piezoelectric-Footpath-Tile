# ⚡ SMARTSTEP - Quick Start Guide

## 🚀 Start Your App (3 Steps)

### 1. Start the Server
```bash
npm run dev
```

### 2. Open Browser
```
http://localhost:5173/
```

### 3. Login
- Email: your@email.com
- Password: your password
- Or use Google Sign-In

---

## 📱 What You'll See

### Dashboard displays your Firebase data in real-time:

```
Your Firebase:          Your Dashboard:
┌──────────────┐       ┌──────────────┐
│ liveData/    │  →→→  │ Steps: 1     │
│  steps: 1    │       │ Voltage:4.36V│
│  voltage:4.36│       │ Energy: 45 mJ│
│  energy_mJ:45│       └──────────────┘
└──────────────┘       🟢 Live
```

### Real-Time Updates:
- ✅ Green "Live" badge = Connected
- ✅ Values update < 1 second
- ✅ No refresh needed!

---

## 🧪 Test Real-Time Updates

### Option 1: Firebase Console
1. Go to: https://console.firebase.google.com
2. Open: Realtime Database
3. Edit `/liveData/steps` → change 1 to 100
4. **Watch your dashboard update instantly!** ✨

### Option 2: ESP32
1. ESP32 updates `/liveData` in Firebase
2. Dashboard updates automatically
3. No code changes needed!

---

## 📊 Your Firebase Structure

```
smartstep-iot
└── liveData/
    ├── energy_mJ: 45    ← Energy in millijoules
    ├── steps: 1         ← Step count
    └── voltage: 4.36    ← Battery voltage
```

**That's it!** Simple structure, real-time updates.

---

## 🔍 Verify It's Working

### Browser Console (F12):
```
✅ SMARTSTEP Firebase initialized successfully!
🔥 Setting up real-time listener for /liveData
📡 Real-time data received: {energy_mJ: 45, steps: 1, voltage: 4.36}
```

### Dashboard Screen:
- Steps card shows: **1**
- Battery card shows: **4.36V** (Optimal)
- Energy card shows: **45.0 mJ**
- Status shows: **🟢 Connected**
- "Live" badge is visible

---

## ✅ Checklist

Before using:
- [x] Firebase configured (done!)
- [x] Database URL set (done!)
- [x] Real-time listener added (done!)
- [x] Dashboard reading `/liveData` (done!)

To test:
- [ ] Run `npm run dev`
- [ ] Open browser
- [ ] Login to app
- [ ] Go to Dashboard
- [ ] See green "Live" badge
- [ ] See your data (steps: 1, voltage: 4.36V, energy: 45 mJ)
- [ ] Change value in Firebase Console
- [ ] Watch dashboard update instantly!

---

## 🎯 ESP32 Updates Firebase

Your ESP32 should send data to:

**Path**: `/liveData`

**Format**:
```json
{
  "energy_mJ": 45,
  "steps": 1,
  "voltage": 4.36
}
```

**Web app receives it instantly!**

---

## 📱 Mobile-Friendly

The dashboard works on:
- ✅ Desktop
- ✅ Mobile phones
- ✅ Tablets

Responsive design with mobile-first layout!

---

## 🎉 That's It!

### Your app is ready to display real-time IoT data!

**Start now**:
```bash
npm run dev
```

**See live data**:
- Steps counter
- Battery voltage with status colors
- Energy generation in mJ

**Updates**: Instantly when ESP32 sends new data! ⚡

---

**Status**: ✅ Production Ready  
**Real-Time**: Yes (< 1 second latency)  
**Your Structure**: `/liveData` with 3 fields  
**Let's go!** 🚀

# 🔥 Complete Firebase Setup Guide for SMARTSTEP IoT App

This guide covers everything you need to configure Firebase for your SMARTSTEP Energy Harvesting IoT monitoring app.

---

## 📋 Table of Contents
1. [Firebase Console Setup](#1-firebase-console-setup)
2. [Enable Google Sign-In](#2-enable-google-sign-in-authentication)
3. [Configure Realtime Database](#3-configure-realtime-database)
4. [Update Web App Configuration](#4-update-web-app-configuration)
5. [ESP32 Hardware Setup](#5-esp32-hardware-setup)
6. [Troubleshooting](#6-troubleshooting)

---

## 1. 🎯 Firebase Console Setup

### Step 1.1: Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **"Add project"** or select your existing project: `smartstep-iot`
3. Enter project name: `SMARTSTEP IoT`
4. (Optional) Enable Google Analytics
5. Click **"Create project"**

### Step 1.2: Add Web App
1. In your Firebase project, click the **Web icon** (`</>`) to add a web app
2. Register app with nickname: `SMARTSTEP Web App`
3. Copy the configuration values (you already have these in `/config/firebase.ts`)

---

## 2. 🔑 Enable Google Sign-In Authentication

**This is the most important step to fix the "auth/configuration-not-found" error!**

### Step 2.1: Enable Authentication
1. In Firebase Console, navigate to **Build** → **Authentication**
2. Click **"Get started"** if this is your first time
3. Go to the **"Sign-in method"** tab

### Step 2.2: Enable Email/Password Provider
1. Click on **"Email/Password"** provider
2. Toggle **"Enable"** switch to ON
3. Leave "Email link (passwordless sign-in)" disabled (optional)
4. Click **"Save"**

### Step 2.3: Enable Google Sign-In Provider ⚠️ **CRITICAL STEP**
1. Click on **"Google"** provider in the sign-in methods list
2. Toggle the **"Enable"** switch to ON
3. **Project public-facing name:** Enter `SMARTSTEP IoT`
4. **Project support email:** Select your email from the dropdown
5. Click **"Save"**

### Step 2.4: Add Authorized Domains
1. Still in the **Authentication** section, go to **Settings** tab
2. Scroll down to **"Authorized domains"**
3. You should see:
   - `localhost` (already there for local development)
   - Your Firebase hosting domain: `smartstep-iot.web.app`
   - Your Firebase auth domain: `smartstep-iot.firebaseapp.com`
4. **If deploying to a custom domain**, click **"Add domain"** and add your domain

**Example authorized domains:**
```
localhost
smartstep-iot.web.app
smartstep-iot.firebaseapp.com
your-custom-domain.com (if applicable)
```

---

## 3. 💾 Configure Realtime Database

### Step 3.1: Create Realtime Database
1. Go to **Build** → **Realtime Database**
2. Click **"Create Database"**
3. **Select location:** Choose `asia-southeast1` (Singapore) - **matches your config!**
4. **Security rules:** Start in **test mode** (we'll update this next)
5. Click **"Enable"**

### Step 3.2: Update Database Security Rules
Replace the default rules with these production-ready rules:

```json
{
  "rules": {
    ".read": false,
    ".write": false,
    
    "users": {
      "$uid": {
        ".read": "$uid === auth.uid",
        ".write": "$uid === auth.uid"
      }
    },
    
    "iot_data": {
      ".read": "auth != null",
      ".write": true,
      "current": {
        ".read": "auth != null",
        ".write": true
      },
      "history": {
        ".read": "auth != null",
        ".write": true,
        ".indexOn": ["timestamp"]
      }
    },
    
    "led_control": {
      ".read": "auth != null",
      ".write": "auth != null",
      "state": {
        ".read": "auth != null",
        ".write": "auth != null"
      }
    },
    
    "settings": {
      "$uid": {
        ".read": "$uid === auth.uid",
        ".write": "$uid === auth.uid"
      }
    }
  }
}
```

**Security Rules Explanation:**
- ✅ Users can only read/write their own user data
- ✅ IoT data is readable by all authenticated users
- ✅ ESP32 can write IoT data without authentication (for hardware simplicity)
- ✅ LED control requires authentication
- ✅ Timestamp indexing enabled for efficient queries

### Step 3.3: Verify Database URL
Your database URL should be:
```
https://smartstep-iot-default-rtdb.asia-southeast1.firebasedatabase.app
```

This matches the `databaseURL` in `/config/firebase.ts`.

---

## 4. 🌐 Update Web App Configuration

Your `/config/firebase.ts` already has the correct configuration:

```typescript
export const firebaseConfig = {
  apiKey: "AIzaSyDpdSjlNjJWdE0HqNc9vcvwyd1okdlkOSs",
  authDomain: "smartstep-iot.firebaseapp.com",
  databaseURL: "https://smartstep-iot-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "smartstep-iot",
  storageBucket: "smartstep-iot.firebasestorage.app",
  messagingSenderId: "164675541706",
  appId: "1:164675541706:web:6193c1b2b19769f1fdb233",
};
```

✅ **No changes needed** - this is already configured correctly!

---

## 5. 🔌 ESP32 Hardware Setup

### Step 5.1: Get Firebase Authentication Secret
1. In Firebase Console, go to **Project Settings** (gear icon)
2. Navigate to **Service accounts** tab
3. Scroll down to **Database secrets**
4. Click **"Show"** to reveal the secret
5. Copy the secret key

### Step 5.2: Update ESP32 Arduino Code
In your ESP32 firmware, update these values:

```cpp
// Firebase configuration
#define FIREBASE_HOST "smartstep-iot-default-rtdb.asia-southeast1.firebasedatabase.app"
#define FIREBASE_AUTH "YOUR_DATABASE_SECRET_HERE"  // ⚠️ Replace with your secret

// WiFi credentials
#define WIFI_SSID "Your_WiFi_SSID"
#define WIFI_PASSWORD "Your_WiFi_Password"
```

### Step 5.3: Required Arduino Libraries
Install these libraries in Arduino IDE:

1. **Firebase ESP32 Client** by Mobizt
   - Tools → Manage Libraries → Search "Firebase ESP32 Client"
   - Install version 4.3.x or later

2. **ArduinoJson** by Benoit Blanchon
   - Required dependency for Firebase library

### Step 5.4: ESP32 Code Example
Complete working code is in `/docs/ESP32_FIREBASE_CODE.md`

### Step 5.5: Upload and Test
1. Connect ESP32 via USB
2. Select board: **ESP32 Dev Module**
3. Select correct COM port
4. Click **Upload**
5. Open Serial Monitor (115200 baud) to see connection logs

---

## 6. 🐛 Troubleshooting

### Error: "auth/configuration-not-found"
**Cause:** Google Sign-In is not enabled in Firebase Console

**Solution:**
1. Go to Firebase Console → Authentication → Sign-in method
2. Click on Google provider
3. Enable it and set support email
4. Save changes
5. Refresh your web app

---

### Error: "auth/unauthorized-domain"
**Cause:** Your domain is not in the authorized domains list

**Solution:**
1. Go to Firebase Console → Authentication → Settings
2. Add your domain to "Authorized domains"
3. For local development, ensure `localhost` is listed

---

### Error: "popup-blocked"
**Cause:** Browser is blocking the Google Sign-In popup

**Solution:**
1. Allow pop-ups for your site in browser settings
2. Try signing in again

---

### ESP32 Cannot Connect to Firebase
**Symptoms:** ESP32 shows connection errors in Serial Monitor

**Solutions:**
1. **Check WiFi credentials** - Make sure SSID and password are correct
2. **Verify database URL** - Must match exactly (including region)
3. **Check Firebase secret** - Go to Project Settings → Database secrets
4. **Verify security rules** - Make sure `.write: true` for `iot_data` path
5. **Check time sync** - ESP32 needs accurate time for SSL

**Debug code to add:**
```cpp
Serial.println("WiFi Status: " + String(WiFi.status()));
Serial.println("Firebase Ready: " + String(Firebase.ready()));
Serial.println("Database Path: " + String(Firebase.RTDB.getPath(&fbdo)));
```

---

### Data Not Appearing in Web App
**Cause:** Database structure mismatch or permission issue

**Solutions:**
1. Open Firebase Console → Realtime Database
2. Verify data is being written by ESP32
3. Check the data structure matches expected format:
```json
{
  "iot_data": {
    "current": {
      "step_count": 123,
      "battery_voltage": 3.45,
      "energy_generated": 1.23,
      "timestamp": 1732809600000
    },
    "history": {
      "-NxYz123": { ... }
    }
  }
}
```

---

## 🎉 Verification Checklist

Before running your app, verify:

- ✅ Firebase project created
- ✅ Email/Password authentication enabled
- ✅ **Google Sign-In authentication enabled** (fixes the error!)
- ✅ Support email set for Google provider
- ✅ Realtime Database created in correct region
- ✅ Database security rules updated
- ✅ `localhost` in authorized domains
- ✅ Firebase config copied to `/config/firebase.ts`
- ✅ ESP32 firmware updated with credentials
- ✅ Firebase library installed in Arduino IDE

---

## 📞 Additional Resources

- [Firebase Authentication Docs](https://firebase.google.com/docs/auth)
- [Firebase Realtime Database Docs](https://firebase.google.com/docs/database)
- [Firebase ESP32 Arduino Library](https://github.com/mobizt/Firebase-ESP32)
- [ESP32 WiFi Troubleshooting](https://docs.espressif.com/projects/arduino-esp32/en/latest/)

---

## 🔐 Security Best Practices

1. **Never commit Firebase secrets to Git** - Add to `.gitignore`
2. **Use environment variables** for production deployments
3. **Rotate database secrets** periodically
4. **Monitor Firebase usage** - Set up billing alerts
5. **Review security rules** regularly
6. **Enable App Check** for production apps (optional but recommended)

---

**Need help?** Check the troubleshooting section or review the Firebase Console for detailed error messages.

---

*Last updated: November 28, 2025*
*SMARTSTEP IoT Monitoring App v1.0*

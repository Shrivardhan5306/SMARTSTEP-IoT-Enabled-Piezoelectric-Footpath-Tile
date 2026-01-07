# 📡 Real-Time Data Display Guide - SMARTSTEP

## ✅ What's Been Done

Your web app is now configured to display **real-time data** from your ESP32 hardware through Firebase Realtime Database!

---

## 🔥 Firebase Database Structure

Your ESP32 should send data to Firebase in this exact structure:

### Main Structure:
```
smartstep-iot (Firebase Database Root)
│
├── devices/
│   └── {device_id}/              ← Your ESP32 device ID
│       ├── device_id: "ESP32_001"
│       ├── name: "SMARTSTEP Tile"
│       ├── location: "Lab"
│       ├── firmware_version: "1.0.0"
│       ├── is_active: true
│       ├── last_seen: "2025-11-28T10:30:00Z"
│       ├── user_id: "firebase_user_id"
│       │
│       ├── current/               ← REAL-TIME VALUES (ESP32 updates this)
│       │   ├── step_count: 1234
│       │   ├── battery_voltage: 4.15
│       │   ├── energy_generated: 25.5
│       │   ├── temperature: 28.5
│       │   ├── pressure: 101.3
│       │   └── timestamp: "2025-11-28T10:30:15Z"
│       │
│       └── led_settings/          ← LED CONTROL (ESP32 reads this)
│           ├── led_mode: "on"
│           ├── brightness: 100
│           ├── color_r: 0
│           ├── color_g: 255
│           └── color_b: 0
│
└── sensor_data/
    └── {device_id}/              ← Historical data (for charts)
        ├── 1701234567890/
        │   ├── step_count: 100
        │   ├── battery_voltage: 4.2
        │   ├── energy_generated: 5.2
        │   ├── temperature: 27.0
        │   ├── pressure: 101.2
        │   └── timestamp: "2025-11-28T08:00:00Z"
        │
        └── 1701234578900/
            ├── step_count: 150
            ├── battery_voltage: 4.18
            └── ...
```

---

## 📊 Where ESP32 Sends Data

### 1. Current/Live Data (Updates Dashboard Instantly)

**Path**: `devices/{device_id}/current`

**What to send**:
```json
{
  "step_count": 1234,
  "battery_voltage": 4.15,
  "energy_generated": 25.5,
  "temperature": 28.5,
  "pressure": 101.3,
  "timestamp": "2025-11-28T10:30:15Z"
}
```

**When to send**: Every time sensor values change (or every 5-10 seconds)

**What happens**: 
- ✅ Dashboard updates **instantly** with new values
- ✅ Step count, battery, energy cards refresh in real-time
- ✅ "Live" indicator shows green pulsing dot
- ✅ "Last updated" time refreshes

---

### 2. Historical Data (For Charts)

**Path**: `sensor_data/{device_id}/{timestamp_ms}`

**What to send**:
```json
{
  "step_count": 1234,
  "battery_voltage": 4.15,
  "energy_generated": 25.5,
  "temperature": 28.5,
  "pressure": 101.3,
  "timestamp": "2025-11-28T10:30:15Z"
}
```

**When to send**: Every 5-10 minutes for historical tracking

**What happens**:
- ✅ Data stored for analytics charts
- ✅ 24-hour energy chart updates
- ✅ Historical trends visible

---

## 🎯 How Real-Time Updates Work

### Flow Diagram:
```
ESP32 Sensor Readings
         ↓
    Update Firebase
    (devices/{id}/current)
         ↓
    Firebase Realtime DB
         ↓
    Web App Listener (INSTANT)
         ↓
    Dashboard UI Updates
    (No page refresh needed!)
```

### What You'll See:

1. **ESP32 sends new data** to Firebase
2. **Dashboard updates instantly** (< 1 second)
3. **Green "Live" badge** shows connection active
4. **Values animate** as they change
5. **"Last updated"** time refreshes automatically

---

## 🔧 ESP32 Firebase Code Example

Here's what your ESP32 code should look like:

```cpp
#include <Firebase_ESP_Client.h>
#include <WiFi.h>

// Firebase configuration
#define FIREBASE_HOST "smartstep-iot-default-rtdb.asia-southeast1.firebasedatabase.app"
#define FIREBASE_AUTH "YOUR_FIREBASE_DATABASE_SECRET"

// Your device ID
#define DEVICE_ID "ESP32_001"

FirebaseData fbdo;
FirebaseAuth auth;
FirebaseConfig config;

void setup() {
  Serial.begin(115200);
  
  // Connect to WiFi
  WiFi.begin("YOUR_WIFI_SSID", "YOUR_WIFI_PASSWORD");
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("\nWiFi Connected!");
  
  // Configure Firebase
  config.database_url = FIREBASE_HOST;
  config.signer.tokens.legacy_token = FIREBASE_AUTH;
  
  Firebase.begin(&config, &auth);
  Firebase.reconnectWiFi(true);
}

void loop() {
  // Read sensor values
  int stepCount = readStepCount();
  float batteryVoltage = readBatteryVoltage();
  float energyGenerated = calculateEnergy();
  float temperature = readTemperature();
  float pressure = readPressure();
  
  // Create Firebase path for current data
  String path = "devices/" + String(DEVICE_ID) + "/current";
  
  // Create JSON object
  FirebaseJson json;
  json.set("step_count", stepCount);
  json.set("battery_voltage", batteryVoltage);
  json.set("energy_generated", energyGenerated);
  json.set("temperature", temperature);
  json.set("pressure", pressure);
  json.set("timestamp", getISOTimestamp());
  
  // Send to Firebase (Dashboard updates instantly!)
  if (Firebase.RTDB.setJSON(&fbdo, path.c_str(), &json)) {
    Serial.println("✅ Data sent to Firebase!");
    Serial.println("Steps: " + String(stepCount));
    Serial.println("Battery: " + String(batteryVoltage) + "V");
    Serial.println("Energy: " + String(energyGenerated) + "J");
  } else {
    Serial.println("❌ Firebase Error: " + fbdo.errorReason());
  }
  
  // Also update device last_seen
  String lastSeenPath = "devices/" + String(DEVICE_ID);
  FirebaseJson deviceUpdate;
  deviceUpdate.set("last_seen", getISOTimestamp());
  Firebase.RTDB.updateNode(&fbdo, lastSeenPath.c_str(), &deviceUpdate);
  
  // Wait before next update (5 seconds for real-time feel)
  delay(5000);
}

// Helper function to get ISO timestamp
String getISOTimestamp() {
  time_t now;
  time(&now);
  char buf[25];
  strftime(buf, sizeof(buf), "%Y-%m-%dT%H:%M:%SZ", gmtime(&now));
  return String(buf);
}
```

---

## 📱 What You'll See in the Web App

### Before ESP32 Sends Data:
```
┌─────────────────────────────┐
│ SMARTSTEP Dashboard    🔄   │
│ Energy Harvesting Monitor   │
│ Last updated: 10:30:00      │
├─────────────────────────────┤
│ 🔴 System Offline           │
├─────────────────────────────┤
│  Steps Today    Battery     │
│      0           0.00V      │
│                             │
│  Energy                     │
│   0.0J                      │
└─────────────────────────────┘
```

### After ESP32 Sends Data (REAL-TIME):
```
┌─────────────────────────────┐
│ SMARTSTEP Dashboard    🔄   │
│ SMARTSTEP Tile - Lab        │
│ Last updated: 10:30:15      │
├─────────────────────────────┤
│ 🟢 System Active (1.0.0)    │
│           🟢 Live           │ ← NEW! Real-time indicator
├─────────────────────────────┤
│  Steps Today    Battery     │
│    1,234         4.15V      │ ← Updates instantly!
│                  Optimal    │
│  Energy                     │
│   25.5J                     │
└─────────────────────────────┘
```

---

## 🎮 Testing Real-Time Updates

### Step 1: Check Firebase Console
1. Go to: https://console.firebase.google.com/project/smartstep-iot/database
2. Navigate to: `devices/{your_device_id}/current`
3. You should see your ESP32 data updating

### Step 2: Open Web App
```bash
npm run dev
# Open: http://localhost:5173/
```

### Step 3: Watch Real-Time Updates
1. Login to the app
2. Go to Dashboard
3. Look for green **"Live"** badge (means real-time connected!)
4. Send data from ESP32
5. **Watch the numbers change instantly!** ✨

### Step 4: Verify in Console
Open browser console (F12) and you should see:
```
🔥 Setting up real-time listener for device: ESP32_001
📡 Real-time data received: {step_count: 1234, battery_voltage: 4.15, ...}
📡 Real-time data received: {step_count: 1235, battery_voltage: 4.14, ...}
```

---

## 🐛 Troubleshooting

### Issue: No "Live" badge appears

**Causes**:
1. No device registered in Firebase
2. Device not sending data to `/current` path
3. User not logged in

**Solution**:
1. Check Firebase Console → `devices/` has your device
2. Verify ESP32 is sending to correct path
3. Make sure you're logged in to the web app

---

### Issue: Numbers not updating

**Causes**:
1. ESP32 not connected to Firebase
2. Wrong Firebase path
3. Firebase database rules blocking writes

**Solution**:
1. Check ESP32 serial monitor for "✅ Data sent"
2. Verify path: `devices/{device_id}/current`
3. Check database rules allow writes

---

### Issue: Old data showing

**Causes**:
1. ESP32 not sending timestamp
2. Browser cache

**Solution**:
1. Make sure timestamp field is included
2. Hard refresh: `Ctrl+Shift+R`

---

## 📝 Firebase Database Rules

Make sure your Firebase rules allow ESP32 to write:

```json
{
  "rules": {
    "devices": {
      "$device_id": {
        "current": {
          ".read": "auth != null",
          ".write": true
        },
        ".read": "auth != null",
        ".write": "auth != null"
      }
    },
    "sensor_data": {
      "$device_id": {
        ".read": "auth != null",
        ".write": true
      }
    }
  }
}
```

**Important**: `.write: true` allows ESP32 to write without authentication (needed for hardware)

---

## ✅ Summary Checklist

Before testing real-time updates:

- [ ] ESP32 connected to WiFi
- [ ] ESP32 Firebase library installed
- [ ] Firebase credentials in ESP32 code
- [ ] Device ID set in ESP32 code
- [ ] ESP32 sending data to `/devices/{id}/current`
- [ ] Web app running (`npm run dev`)
- [ ] Logged in to web app
- [ ] Dashboard screen open
- [ ] Browser console open (F12) to see logs

When everything is working:
- [ ] See green "Live" badge on dashboard
- [ ] Numbers update instantly when ESP32 sends data
- [ ] Console shows "📡 Real-time data received"
- [ ] Last updated time refreshes automatically
- [ ] No page refresh needed!

---

## 🎉 Expected Behavior

### Real-Time Updates:
- **Latency**: < 1 second from ESP32 to dashboard
- **Update Frequency**: As fast as ESP32 sends (recommended: 5-10 seconds)
- **Connection**: Persistent WebSocket (no polling!)
- **Efficiency**: Only changed data is transmitted

### What Updates Instantly:
✅ Step count  
✅ Battery voltage  
✅ Energy generated  
✅ Temperature  
✅ Pressure  
✅ Last seen time  
✅ System status  

### What Needs Manual Refresh:
- Energy chart (historical data)
- Click the 🔄 refresh button to update charts

---

## 📞 Need Help?

### Check These:
1. **Firebase Console** - Is data arriving?
2. **ESP32 Serial Monitor** - Any error messages?
3. **Browser Console (F12)** - See real-time logs?
4. **Network Tab** - WebSocket connection established?

### Common Data Format Issues:

❌ **Wrong**:
```json
{
  "steps": 1234,  // Wrong field name
  "voltage": 4.15  // Wrong field name
}
```

✅ **Correct**:
```json
{
  "step_count": 1234,
  "battery_voltage": 4.15,
  "energy_generated": 25.5,
  "temperature": 28.5,
  "pressure": 101.3,
  "timestamp": "2025-11-28T10:30:15Z"
}
```

---

## 🚀 Quick Start Commands

```bash
# Start the web app
npm run dev

# Open browser to
# http://localhost:5173/

# Login and go to Dashboard

# Send data from ESP32

# Watch it update in real-time! ✨
```

---

**Last Updated**: November 28, 2025  
**Feature**: ✅ Real-Time Dashboard Updates  
**Latency**: < 1 second  
**Status**: Production Ready 🚀

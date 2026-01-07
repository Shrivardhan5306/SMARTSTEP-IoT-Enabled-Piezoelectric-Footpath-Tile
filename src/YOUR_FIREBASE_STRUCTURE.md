# 📡 Your Firebase Structure - SMARTSTEP

## ✅ Current Setup

Your web app is now reading from your **actual Firebase structure**!

---

## 🔥 Firebase Database Structure

Your Firebase Realtime Database has this simple structure:

```
smartstep-iot (Database Root)
│
└── liveData/
    ├── energy_mJ: 45
    ├── steps: 1
    └── voltage: 4.36
```

### Field Names:
- `energy_mJ` - Energy in millijoules (mJ)
- `steps` - Step count
- `voltage` - Battery voltage in volts

---

## 📱 What Displays on Dashboard

When you run `npm run dev` and login:

### Dashboard Shows:

```
┌─────────────────────────────────────┐
│  SMARTSTEP Dashboard                │
│  Energy Harvesting Monitor          │
│  Last updated: 10:30:15             │
├─────────────────────────────────────┤
│  🟢 System Active        🟢 Live    │ ← Real-time indicator
├─────────────────────────────────────┤
│                                     │
│  ┌─────────┐  ┌─────────┐  ┌─────┐│
│  │ Steps   │  │ Battery │  │Energy││
│  │   1     │  │ 4.36V   │  │45 mJ││ ← Your live data!
│  │         │  │ Optimal │  │     ││
│  └─────────┘  └─────────┘  └─────┘│
│                                     │
│  Device Status                      │
│  • Steps: 1                         │
│  • Voltage: 4.36V                   │
│  • Energy: 45.0 mJ                  │
│  • Status: 🟢 Connected             │
│                                     │
│  Listening to: /liveData            │
└─────────────────────────────────────┘
```

---

## 🎯 How It Works

### Real-Time Updates:

1. **ESP32 updates Firebase** at path `/liveData`:
   ```json
   {
     "energy_mJ": 45,
     "steps": 1,
     "voltage": 4.36
   }
   ```

2. **Web app listens** to `/liveData` using Firebase real-time listener

3. **Dashboard updates instantly** (< 1 second) when values change

4. **No polling, no refresh** needed - pure real-time!

---

## 🧪 Test It Now

### Step 1: Start the App
```bash
npm run dev
```

### Step 2: Open Browser
```
http://localhost:5173/
```

### Step 3: Login
- Use your email/password or Google Sign-In

### Step 4: Go to Dashboard
- Click on "Dashboard" tab
- You should see your current values:
  - Steps: 1
  - Voltage: 4.36V
  - Energy: 45.0 mJ
- Green "Live" badge confirms real-time connection

### Step 5: Update Firebase
- Change values in Firebase Console
- **Watch dashboard update instantly!**

---

## 🔧 ESP32 Code for Your Structure

Your ESP32 should update Firebase like this:

```cpp
#include <Firebase_ESP_Client.h>
#include <WiFi.h>

FirebaseData fbdo;
FirebaseAuth auth;
FirebaseConfig config;

void setup() {
  Serial.begin(115200);
  
  // Connect to WiFi
  WiFi.begin("YOUR_SSID", "YOUR_PASSWORD");
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  
  // Configure Firebase
  config.database_url = "YOUR_FIREBASE_URL";
  config.signer.tokens.legacy_token = "YOUR_DATABASE_SECRET";
  
  Firebase.begin(&config, &auth);
  Firebase.reconnectWiFi(true);
}

void loop() {
  // Read sensor values
  int steps = readSteps();
  float voltage = readVoltage();
  float energy_mJ = readEnergy();
  
  // Update Firebase at /liveData
  FirebaseJson json;
  json.set("steps", steps);
  json.set("voltage", voltage);
  json.set("energy_mJ", energy_mJ);
  
  if (Firebase.RTDB.setJSON(&fbdo, "/liveData", &json)) {
    Serial.println("✅ Data updated!");
    Serial.println("Steps: " + String(steps));
    Serial.println("Voltage: " + String(voltage) + "V");
    Serial.println("Energy: " + String(energy_mJ) + " mJ");
  } else {
    Serial.println("❌ Error: " + fbdo.errorReason());
  }
  
  delay(5000); // Update every 5 seconds
}
```

---

## 📊 Field Mapping

Your Firebase → Dashboard:

| Firebase Field | Dashboard Display | Unit |
|---------------|------------------|------|
| `energy_mJ`   | Energy card      | mJ   |
| `steps`       | Steps card       | count|
| `voltage`     | Battery card     | V    |

### Battery Status Colors:
- **Green (Optimal)**: voltage ≥ 3.7V
- **Yellow (Good)**: 3.5V ≤ voltage < 3.7V  
- **Red (Low)**: voltage < 3.5V

---

## ✅ Browser Console Logs

When connected, press `F12` and you should see:

```
🔥 Setting up real-time listener for /liveData
📡 Real-time data received: {energy_mJ: 45, steps: 1, voltage: 4.36}
```

Every time ESP32 updates Firebase:
```
📡 Real-time data received: {energy_mJ: 46, steps: 2, voltage: 4.35}
📡 Real-time data received: {energy_mJ: 47, steps: 3, voltage: 4.34}
```

---

## 🎉 What's Different from Before

### Old (Complex):
- Device management system
- User associations
- Multiple database paths
- Device registration required

### New (Simple):
- ✅ Direct path: `/liveData`
- ✅ Three simple fields
- ✅ No device setup needed
- ✅ Just works!

---

## 🔍 Firebase Console Test

### To Manually Test:

1. Go to Firebase Console:
   ```
   https://console.firebase.google.com
   ```

2. Open your project → Realtime Database

3. Navigate to `/liveData`

4. Click on a value and edit it:
   - Change `steps` from 1 to 100
   - Press Enter

5. **Look at your web app** - it updates instantly! ✨

---

## ✅ Verification Checklist

Make sure everything works:

- [ ] Web app running (`npm run dev`)
- [ ] Logged in to the app
- [ ] Dashboard screen open
- [ ] See green "Live" badge (means connected!)
- [ ] Steps showing: **1**
- [ ] Voltage showing: **4.36V**
- [ ] Energy showing: **45.0 mJ**
- [ ] Change a value in Firebase Console
- [ ] Dashboard updates instantly (no refresh!)
- [ ] Browser console shows "📡 Real-time data received"

---

## 🚀 What Happens When ESP32 Sends Data

### Sequence:

```
1. ESP32 reads sensors
   ↓
2. ESP32 updates Firebase /liveData
   ↓
3. Firebase pushes update to web app
   ↓
4. Dashboard updates instantly (<1 sec)
   ↓
5. "Last updated" time refreshes
   ↓
6. No page refresh needed! ✨
```

---

## 🎯 Summary

### Firebase Path:
```
/liveData
```

### Fields:
- `energy_mJ` (number)
- `steps` (number)
- `voltage` (number)

### Web App:
- Listens to `/liveData` in real-time
- Updates dashboard instantly when data changes
- Shows green "Live" badge when connected
- Displays: Steps, Battery Voltage, Energy

### Test:
```bash
npm run dev
# Login → Dashboard → See live data!
```

---

**Status**: ✅ Connected to Your Firebase Structure  
**Path**: `/liveData`  
**Fields**: `energy_mJ`, `steps`, `voltage`  
**Updates**: Real-time (< 1 second)  
**Ready**: YES! 🚀

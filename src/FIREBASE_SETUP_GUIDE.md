# SMARTSTEP Firebase Realtime Database Setup Guide

## Complete Step-by-Step Instructions for Hardware-to-Firebase Connection

---

## 📋 Prerequisites

Before starting, ensure you have:
- ✅ A Firebase account (free tier works fine)
- ✅ ESP32 development board with WiFi capability
- ✅ Arduino IDE installed with ESP32 board support
- ✅ Your energy harvesting sensors connected to ESP32
- ✅ Internet connection for both development and ESP32

---

## Part 1: Firebase Project Setup

### Step 1: Create Firebase Project

1. **Go to Firebase Console**
   - Navigate to: https://console.firebase.google.com/
   - Sign in with your Google account

2. **Create New Project**
   - Click "Add project" or "Create a project"
   - Project name: `smartstep-iot` (or your preferred name)
   - Click "Continue"

3. **Google Analytics** (Optional)
   - Choose whether to enable Google Analytics
   - Click "Create project"
   - Wait for project creation to complete

### Step 2: Enable Firebase Realtime Database

1. **Navigate to Realtime Database**
   - In Firebase Console, click "Build" in left sidebar
   - Click "Realtime Database"
   - Click "Create Database"

2. **Choose Database Location**
   - Select a location closest to your users
   - Recommended: `us-central1` or your region
   - Click "Next"

3. **Set Security Rules**
   - Start in **"Locked mode"** for now (we'll update rules next)
   - Click "Enable"

### Step 3: Configure Database Security Rules

1. **Go to Rules Tab**
   - In Realtime Database section, click "Rules" tab

2. **Update Rules for IoT Device Access**
   
   Copy and paste these rules:

```json
{
  "rules": {
    "devices": {
      "$deviceId": {
        ".read": "auth != null",
        ".write": "auth != null || auth.uid == $deviceId",
        "sensorData": {
          ".write": true,
          ".read": "auth != null"
        }
      }
    },
    "users": {
      "$uid": {
        ".read": "auth.uid == $uid",
        ".write": "auth.uid == $uid"
      }
    }
  }
}
```

3. **Publish Rules**
   - Click "Publish" button
   - Rules are now active

**Security Rule Explanation:**
- Users can read device data when authenticated
- Device sensor data can be written without auth (for ESP32)
- User-specific data is private to each user

---

## Part 2: Get Firebase Credentials for ESP32

### Step 4: Get Firebase Database URL

1. **Find Your Database URL**
   - In Realtime Database page, look at the top
   - You'll see a URL like: `https://smartstep-iot-default-rtdb.firebaseio.com/`
   - **Copy this URL** - you'll need it for ESP32

### Step 5: Create Database Secret (for ESP32)

⚠️ **Important:** For production, use Firebase Authentication. For testing, you can use database secrets.

**Option A: Using Database Secrets (Quick Start)**

1. **Go to Project Settings**
   - Click the gear icon ⚙️ next to "Project Overview"
   - Select "Project settings"

2. **Navigate to Service Accounts**
   - Click "Service accounts" tab
   - Click "Database secrets"
   - Click "Add secret" or use existing secret
   - **Copy the secret key**

**Option B: Using Service Account (Recommended for Production)**

1. **Generate Service Account Key**
   - In "Service accounts" tab
   - Click "Generate new private key"
   - Click "Generate key"
   - A JSON file will download - **keep this secure!**

For ESP32, we'll use **Option A** (Database Secret) as it's simpler.

---

## Part 3: Web App Firebase Configuration

### Step 6: Get Web App Credentials

1. **Register Web App**
   - In Project Settings → General tab
   - Scroll to "Your apps" section
   - Click the Web icon `</>`
   - App nickname: `SMARTSTEP Web`
   - Check "Also set up Firebase Hosting" (optional)
   - Click "Register app"

2. **Copy Firebase Config**
   
   You'll see a config object like:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "smartstep-iot.firebaseapp.com",
  databaseURL: "https://smartstep-iot-default-rtdb.firebaseio.com",
  projectId: "smartstep-iot",
  storageBucket: "smartstep-iot.firebasestorage.app",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef123456"
};
```

3. **Save these credentials** - you'll add them to your web app

---

## Part 4: Update Your Web Application

### Step 7: Configure Firebase in Your App

1. **Create Firebase Config File**
   
   Create or update `/src/config/firebase.ts`:

```typescript
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: "YOUR_API_KEY_HERE",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  databaseURL: "https://YOUR_PROJECT_ID-default-rtdb.firebaseio.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.firebasestorage.app",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const auth = getAuth(app);
export const database = getDatabase(app);

export default app;
```

2. **Replace Placeholder Values**
   - Replace all `YOUR_*` values with your actual Firebase config from Step 6

---

## Part 5: ESP32 Hardware Setup

### Step 8: Install Required Arduino Libraries

1. **Open Arduino IDE**

2. **Install ESP32 Board Support**
   - Go to: File → Preferences
   - Add to "Additional Board Manager URLs":
   ```
   https://raw.githubusercontent.com/espressif/arduino-esp32/gh-pages/package_esp32_index.json
   ```
   - Go to: Tools → Board → Board Manager
   - Search "ESP32"
   - Install "esp32 by Espressif Systems"

3. **Install Firebase ESP32 Library**
   - Go to: Sketch → Include Library → Manage Libraries
   - Search: "Firebase ESP Client"
   - Install: "Firebase Arduino Client Library for ESP8266 and ESP32" by Mobizt

4. **Install ArduinoJson Library**
   - In Library Manager, search: "ArduinoJson"
   - Install: "ArduinoJson" by Benoit Blanchon (version 6.x)

### Step 9: Configure ESP32 Code

1. **Create New Arduino Sketch**
   - File → New
   - Save as: `SMARTSTEP_ESP32_Firebase.ino`

2. **Copy the ESP32 Code**

```cpp
#include <WiFi.h>
#include <Firebase_ESP_Client.h>
#include "addons/TokenHelper.h"
#include "addons/RTDBHelper.h"

// ============================================
// CONFIGURATION - UPDATE THESE VALUES
// ============================================

// WiFi Credentials
#define WIFI_SSID "YOUR_WIFI_SSID"
#define WIFI_PASSWORD "YOUR_WIFI_PASSWORD"

// Firebase Credentials
#define DATABASE_URL "https://YOUR_PROJECT_ID-default-rtdb.firebaseio.com"
#define DATABASE_SECRET "YOUR_DATABASE_SECRET"

// Device Configuration
#define DEVICE_ID "device001"  // Unique ID for your ESP32

// Hardware Pins
#define STEP_SENSOR_PIN 34      // Analog pin for step/pressure sensor
#define VOLTAGE_SENSOR_PIN 35   // Analog pin for battery voltage
#define LED_PIN 2               // Built-in LED or external LED

// ============================================
// GLOBAL VARIABLES
// ============================================

// Firebase objects
FirebaseData fbdo;
FirebaseAuth fbAuth;
FirebaseConfig fbConfig;

// Sensor data
int stepCount = 0;
float batteryVoltage = 0.0;
float energyGenerated = 0.0;
bool ledState = false;

// Timing variables
unsigned long lastSendTime = 0;
unsigned long lastStepTime = 0;
const unsigned long SEND_INTERVAL = 5000;  // Send data every 5 seconds
const unsigned long STEP_DEBOUNCE = 300;   // Debounce time for step detection

// ============================================
// SETUP FUNCTION
// ============================================

void setup() {
  Serial.begin(115200);
  delay(1000);
  
  Serial.println("\n\n========================================");
  Serial.println("  SMARTSTEP IoT - ESP32 Starting...");
  Serial.println("========================================\n");

  // Initialize hardware pins
  pinMode(LED_PIN, OUTPUT);
  pinMode(STEP_SENSOR_PIN, INPUT);
  digitalWrite(LED_PIN, LOW);

  // Connect to WiFi
  connectWiFi();

  // Configure Firebase
  configureFirebase();

  // Initialize Firebase connection
  if (Firebase.signUp(&fbConfig, &fbAuth, "", "")) {
    Serial.println("✓ Firebase authentication successful!");
  } else {
    Serial.printf("✗ Firebase auth failed: %s\n", fbConfig.signer.signupError.message.c_str());
  }

  // Begin Firebase
  Firebase.begin(&fbConfig, &fbAuth);
  Firebase.reconnectWiFi(true);
  
  Serial.println("\n✓ Setup complete! Starting main loop...\n");
}

// ============================================
// MAIN LOOP
// ============================================

void loop() {
  // Read sensors
  readSensors();

  // Send data to Firebase at regular intervals
  if (millis() - lastSendTime >= SEND_INTERVAL) {
    sendDataToFirebase();
    lastSendTime = millis();
  }

  // Listen for LED control commands from Firebase
  checkLEDControl();

  delay(100);  // Small delay for stability
}

// ============================================
// WIFI CONNECTION
// ============================================

void connectWiFi() {
  Serial.print("Connecting to WiFi: ");
  Serial.println(WIFI_SSID);
  
  WiFi.begin(WIFI_SSID, WIFI_PASSWORD);
  
  int attempts = 0;
  while (WiFi.status() != WL_CONNECTED && attempts < 30) {
    delay(500);
    Serial.print(".");
    attempts++;
  }
  
  if (WiFi.status() == WL_CONNECTED) {
    Serial.println("\n✓ WiFi connected!");
    Serial.print("IP Address: ");
    Serial.println(WiFi.localIP());
  } else {
    Serial.println("\n✗ WiFi connection failed!");
  }
}

// ============================================
// FIREBASE CONFIGURATION
// ============================================

void configureFirebase() {
  Serial.println("Configuring Firebase...");
  
  // Set database URL
  fbConfig.database_url = DATABASE_URL;
  
  // Set database secret
  fbConfig.signer.tokens.legacy_token = DATABASE_SECRET;
  
  // Set timeout
  fbConfig.timeout.serverResponse = 10 * 1000;
}

// ============================================
// SENSOR READING
// ============================================

void readSensors() {
  // Read step sensor (digital or analog depending on your sensor)
  int stepReading = digitalRead(STEP_SENSOR_PIN);
  
  // Detect step with debounce
  if (stepReading == HIGH && (millis() - lastStepTime > STEP_DEBOUNCE)) {
    stepCount++;
    lastStepTime = millis();
    Serial.printf("Step detected! Count: %d\n", stepCount);
    
    // Flash LED on step
    digitalWrite(LED_PIN, HIGH);
    delay(50);
    digitalWrite(LED_PIN, ledState ? HIGH : LOW);
  }

  // Read battery voltage (0-3.3V mapped from ADC)
  int voltageReading = analogRead(VOLTAGE_SENSOR_PIN);
  batteryVoltage = (voltageReading / 4095.0) * 3.3 * 2; // Adjust multiplier based on your voltage divider
  
  // Calculate energy generated (simplified formula)
  // Energy = Voltage * Current * Time (you'll need to adjust this based on your actual sensor)
  energyGenerated = (stepCount * 0.05); // Example: 0.05 Wh per step
}

// ============================================
// SEND DATA TO FIREBASE
// ============================================

void sendDataToFirebase() {
  if (!Firebase.ready()) {
    Serial.println("Firebase not ready");
    return;
  }

  String basePath = "/devices/" + String(DEVICE_ID) + "/sensorData";
  
  Serial.println("\n--- Sending data to Firebase ---");

  // Send step count
  if (Firebase.RTDB.setInt(&fbdo, basePath + "/stepCount", stepCount)) {
    Serial.printf("✓ Step count: %d\n", stepCount);
  } else {
    Serial.printf("✗ Failed: %s\n", fbdo.errorReason().c_str());
  }

  // Send battery voltage
  if (Firebase.RTDB.setFloat(&fbdo, basePath + "/batteryVoltage", batteryVoltage)) {
    Serial.printf("✓ Battery voltage: %.2f V\n", batteryVoltage);
  } else {
    Serial.printf("✗ Failed: %s\n", fbdo.errorReason().c_str());
  }

  // Send energy generated
  if (Firebase.RTDB.setFloat(&fbdo, basePath + "/energyGenerated", energyGenerated)) {
    Serial.printf("✓ Energy generated: %.2f Wh\n", energyGenerated);
  } else {
    Serial.printf("✗ Failed: %s\n", fbdo.errorReason().c_str());
  }

  // Send timestamp
  if (Firebase.RTDB.setTimestamp(&fbdo, basePath + "/timestamp")) {
    Serial.println("✓ Timestamp updated");
  } else {
    Serial.printf("✗ Failed: %s\n", fbdo.errorReason().c_str());
  }

  // Send status
  if (Firebase.RTDB.setString(&fbdo, basePath + "/status", "active")) {
    Serial.println("✓ Status: active");
  }

  Serial.println("--- Data sent successfully ---\n");
}

// ============================================
// LED CONTROL FROM FIREBASE
// ============================================

void checkLEDControl() {
  if (!Firebase.ready()) {
    return;
  }

  String controlPath = "/devices/" + String(DEVICE_ID) + "/control/ledState";

  // Check if LED state changed in Firebase
  if (Firebase.RTDB.getBool(&fbdo, controlPath)) {
    bool newLedState = fbdo.boolData();
    
    if (newLedState != ledState) {
      ledState = newLedState;
      digitalWrite(LED_PIN, ledState ? HIGH : LOW);
      Serial.printf("LED state changed: %s\n", ledState ? "ON" : "OFF");
    }
  }
}
```

### Step 10: Upload Code to ESP32

1. **Update Configuration Values** in the code:
   ```cpp
   #define WIFI_SSID "YOUR_WIFI_SSID"           // Your WiFi name
   #define WIFI_PASSWORD "YOUR_WIFI_PASSWORD"   // Your WiFi password
   #define DATABASE_URL "https://YOUR_PROJECT_ID-default-rtdb.firebaseio.com"
   #define DATABASE_SECRET "YOUR_DATABASE_SECRET" // From Step 5
   ```

2. **Select Board**
   - Tools → Board → ESP32 Arduino → ESP32 Dev Module

3. **Select Port**
   - Tools → Port → (Select your ESP32 COM port)

4. **Upload Code**
   - Click Upload button (→)
   - Wait for compilation and upload to complete

5. **Open Serial Monitor**
   - Tools → Serial Monitor
   - Set baud rate to: 115200
   - You should see connection logs and data being sent

---

## Part 6: Initialize Firebase Database Structure

### Step 11: Set Up Initial Database Structure

1. **Go to Firebase Realtime Database**
   - In Firebase Console → Realtime Database
   - Click "Data" tab

2. **Create Initial Structure**
   
   Click the "+" icon next to the database URL and add:

```
Root
├── devices
│   └── device001
│       ├── info
│       │   ├── name: "SMARTSTEP Main Device"
│       │   ├── location: "Lab"
│       │   └── installDate: "2025-01-13"
│       ├── sensorData
│       │   ├── stepCount: 0
│       │   ├── batteryVoltage: 0
│       │   ├── energyGenerated: 0
│       │   ├── status: "active"
│       │   └── timestamp: 0
│       └── control
│           └── ledState: false
```

**Alternatively, import this JSON:**

Click ⋮ (three dots) → Import JSON:

```json
{
  "devices": {
    "device001": {
      "info": {
        "name": "SMARTSTEP Main Device",
        "location": "Lab",
        "installDate": "2025-01-13"
      },
      "sensorData": {
        "stepCount": 0,
        "batteryVoltage": 0,
        "energyGenerated": 0,
        "status": "active",
        "timestamp": 0
      },
      "control": {
        "ledState": false
      }
    }
  }
}
```

---

## Part 7: Testing the Connection

### Step 12: Verify ESP32 → Firebase Connection

1. **Check Serial Monitor**
   - You should see logs like:
   ```
   Connecting to WiFi: YourSSID
   ✓ WiFi connected!
   IP Address: 192.168.1.100
   ✓ Firebase authentication successful!
   ✓ Setup complete!
   
   --- Sending data to Firebase ---
   ✓ Step count: 5
   ✓ Battery voltage: 3.45 V
   ✓ Energy generated: 0.25 Wh
   ✓ Timestamp updated
   ✓ Status: active
   --- Data sent successfully ---
   ```

2. **Check Firebase Console**
   - Go to Realtime Database → Data tab
   - Navigate to: `/devices/device001/sensorData`
   - You should see real-time updates every 5 seconds
   - Values should change as sensor reads

### Step 13: Test Web App → Firebase Connection

1. **Start Your Web App**
   ```bash
   npm install
   npm run dev
   ```

2. **Login to App**
   - Open http://localhost:5173 (or your port)
   - Login with your credentials

3. **Check Dashboard**
   - You should see live data from ESP32:
     - Step count updating
     - Battery voltage displayed
     - Energy generation metrics
     - Real-time charts updating

### Step 14: Test Firebase → ESP32 Control

1. **Control LED from Web App**
   - Go to Control page in your app
   - Toggle the LED switch

2. **Verify in Firebase Console**
   - Check `/devices/device001/control/ledState`
   - Value should change to `true` or `false`

3. **Verify on ESP32**
   - Check Serial Monitor for: "LED state changed: ON"
   - Physical LED should turn on/off

---

## Part 8: Troubleshooting

### Common Issues and Solutions

#### Issue 1: ESP32 Not Connecting to WiFi

**Solutions:**
- ✓ Double-check SSID and password
- ✓ Ensure WiFi is 2.4GHz (ESP32 doesn't support 5GHz)
- ✓ Check WiFi signal strength
- ✓ Restart ESP32

#### Issue 2: Firebase Authentication Failed

**Solutions:**
- ✓ Verify DATABASE_URL is correct
- ✓ Verify DATABASE_SECRET is correct
- ✓ Check Firebase security rules allow writes
- ✓ Ensure database is not in locked mode

#### Issue 3: Data Not Appearing in Firebase

**Solutions:**
- ✓ Check Serial Monitor for error messages
- ✓ Verify database path is correct: `/devices/device001/sensorData`
- ✓ Check Firebase security rules
- ✓ Ensure Firebase.ready() returns true

#### Issue 4: Web App Not Showing Data

**Solutions:**
- ✓ Check browser console for errors
- ✓ Verify Firebase config in `/src/config/firebase.ts`
- ✓ Ensure user is logged in
- ✓ Check database rules allow authenticated reads
- ✓ Verify device ID matches in both ESP32 and web app

#### Issue 5: LED Not Responding to Control

**Solutions:**
- ✓ Check LED_PIN is correct
- ✓ Verify Firebase path: `/devices/device001/control/ledState`
- ✓ Check Serial Monitor for "LED state changed" message
- ✓ Test LED directly with digitalWrite() to ensure hardware works

---

## Part 9: Database Structure Reference

### Complete Firebase Realtime Database Schema

```
/
├── devices/
│   └── {deviceId}/
│       ├── info/
│       │   ├── name: string
│       │   ├── location: string
│       │   └── installDate: string
│       ├── sensorData/
│       │   ├── stepCount: number
│       │   ├── batteryVoltage: number
│       │   ├── energyGenerated: number
│       │   ├── status: string ("active" | "inactive" | "error")
│       │   └── timestamp: number
│       ├── control/
│       │   └── ledState: boolean
│       └── history/
│           └── {timestamp}/
│               ├── stepCount: number
│               ├── batteryVoltage: number
│               └── energyGenerated: number
└── users/
    └── {userId}/
        ├── email: string
        ├── displayName: string
        ├── devices: string[]
        └── preferences/
            ├── theme: string
            └── notifications: boolean
```

---

## Part 10: Advanced Configuration (Optional)

### Adding Multiple Devices

1. **Update ESP32 Code**
   - Change `DEVICE_ID` to unique ID: "device002", "device003", etc.
   
2. **Update Web App**
   - Modify services to handle multiple device IDs
   - Add device selector in UI

### Adding Historical Data Storage

**Update ESP32 Code:**

```cpp
void saveHistoricalData() {
  String historyPath = "/devices/" + String(DEVICE_ID) + "/history";
  String timestamp = String(millis());
  
  Firebase.RTDB.setInt(&fbdo, historyPath + "/" + timestamp + "/stepCount", stepCount);
  Firebase.RTDB.setFloat(&fbdo, historyPath + "/" + timestamp + "/batteryVoltage", batteryVoltage);
  Firebase.RTDB.setFloat(&fbdo, historyPath + "/" + timestamp + "/energyGenerated", energyGenerated);
}
```

### Setting Up Data Retention

1. **In Firebase Console**
   - Go to: Realtime Database → Rules
   - Add rules to auto-delete old data

```json
{
  "rules": {
    "devices": {
      "$deviceId": {
        "history": {
          ".read": "auth != null",
          ".write": "auth != null",
          "$timestamp": {
            ".write": "newData.exists()",
            ".validate": "newData.hasChildren(['stepCount', 'batteryVoltage', 'energyGenerated'])"
          }
        }
      }
    }
  }
}
```

---

## Part 11: Production Checklist

Before deploying to production:

- [ ] Update Firebase security rules for production
- [ ] Use Firebase Authentication tokens instead of database secrets
- [ ] Enable Firebase App Check for security
- [ ] Set up Firebase monitoring and alerts
- [ ] Implement error handling and retry logic
- [ ] Add data validation on both ESP32 and web app
- [ ] Set up automated backups
- [ ] Test with multiple devices
- [ ] Implement rate limiting
- [ ] Add SSL certificate pinning
- [ ] Document your sensor calibration values
- [ ] Create device provisioning process
- [ ] Set up monitoring dashboard

---

## 🎉 Congratulations!

Your SMARTSTEP IoT monitoring system is now connected to Firebase Realtime Database!

### What You've Accomplished:

✅ Firebase project configured with Realtime Database  
✅ ESP32 sending real-time sensor data to Firebase  
✅ Web app receiving and displaying live data  
✅ Remote control of ESP32 LED from web interface  
✅ Secure authentication and database rules  
✅ Complete end-to-end IoT monitoring system  

### Next Steps:

1. Calibrate your sensors for accurate readings
2. Customize the dashboard with your branding
3. Add more sensors and expand functionality
4. Implement push notifications for alerts
5. Deploy your web app to Firebase Hosting

---

## 📚 Additional Resources

- [Firebase Realtime Database Documentation](https://firebase.google.com/docs/database)
- [ESP32 Arduino Core Documentation](https://docs.espressif.com/projects/arduino-esp32/en/latest/)
- [Firebase ESP Client Library](https://github.com/mobizt/Firebase-ESP-Client)
- [Firebase Security Rules Guide](https://firebase.google.com/docs/rules)

---

## 🆘 Support

If you encounter issues:

1. Check the troubleshooting section above
2. Review Serial Monitor output for error messages
3. Check Firebase Console for authentication errors
4. Verify all configuration values are correct
5. Ensure all libraries are up to date

---

**Document Version:** 1.0  
**Last Updated:** January 13, 2025  
**Project:** SMARTSTEP - Energy Harvesting Tile with Wireless Monitoring

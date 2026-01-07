# 🔌 ESP32 Setup Guide - SMARTSTEP IoT Device

## 📋 Overview
This guide will help you set up your ESP32 microcontroller to work with the SMARTSTEP IoT monitoring system.

---

## 🛠️ Hardware Requirements

### Required Components:
- ✅ **ESP32 Development Board** (any variant: ESP32-WROOM, ESP32-DevKit, etc.)
- ✅ **USB Cable** (for programming and power)
- ✅ **Piezoelectric Sensor** (for step detection)
- ✅ **Voltage Sensor Module** (for battery monitoring)

### Optional Components:
- 🔵 **WS2812B LED Strip** (8 LEDs recommended, for visual feedback)
- 🌡️ **DHT22 or BMP280** (temperature/pressure sensor)
- 🔋 **Battery Pack** (for portable operation)
- 📦 **Enclosure** (for final deployment)

---

## 💻 Software Requirements

### 1. Install Arduino IDE
Download from: https://www.arduino.cc/en/software

**Recommended version**: Arduino IDE 2.x (latest)

### 2. Add ESP32 Board Support
1. Open Arduino IDE
2. Go to **File** → **Preferences**
3. In "Additional Board Manager URLs", add:
   ```
   https://raw.githubusercontent.com/espressif/arduino-esp32/gh-pages/package_esp32_index.json
   ```
4. Click **OK**
5. Go to **Tools** → **Board** → **Boards Manager**
6. Search for "ESP32"
7. Install **"esp32" by Espressif Systems**

### 3. Install Required Libraries
Go to **Sketch** → **Include Library** → **Manage Libraries**

Install these libraries:
- **Firebase ESP32 Client** by Mobizt (version 4.x or higher)
- **ArduinoJson** by Benoit Blanchon (version 6.x or higher)
- **Adafruit NeoPixel** (if using LEDs)

---

## 🔌 Hardware Connections

### Pin Configuration (Default):

| Component | ESP32 Pin | Wire Color (Suggested) |
|-----------|-----------|------------------------|
| Piezoelectric Sensor | GPIO 34 (ADC1) | Yellow |
| Voltage Sensor | GPIO 35 (ADC1) | Orange |
| WS2812B LED Data | GPIO 13 | Green |
| Ground (GND) | GND | Black |
| Power (3.3V) | 3.3V | Red |

### Wiring Diagram:

```
ESP32 Board
┌─────────────────────┐
│                     │
│  GPIO 34 ←── Piezo Sensor
│  GPIO 35 ←── Voltage Sensor
│  GPIO 13 ←── LED Strip (Data)
│                     │
│  3.3V    ←── Sensors VCC
│  GND     ←── Sensors GND
│  GND     ←── LED GND
│  5V      ←── LED VCC (if separate power)
│                     │
└─────────────────────┘
```

### Important Notes:
- ⚠️ **GPIO 34 and 35 are input-only** (ADC pins, perfect for sensors)
- ⚠️ **3.3V max** for ESP32 ADC inputs
- ⚠️ LED strip may need **separate 5V power** if using many LEDs
- ⚠️ Add **220Ω resistor** between ESP32 and LED data pin (recommended)

---

## ⚙️ Configure the Code

### Step 1: Open the Firmware
1. Open Arduino IDE
2. Open `/esp32/smartstep_firebase.ino`

### Step 2: Update WiFi Credentials
Find lines 33-34 and update:

```cpp
#define WIFI_SSID "YOUR_WIFI_NAME"
#define WIFI_PASSWORD "YOUR_WIFI_PASSWORD"
```

**Example:**
```cpp
#define WIFI_SSID "MyHomeWiFi"
#define WIFI_PASSWORD "MySecurePassword123"
```

### Step 3: Configure Device Settings (Optional)
Lines 46-49:

```cpp
#define DEVICE_ID "SMARTSTEP_001"        // Unique ID for each device
#define DEVICE_NAME "Energy Tile 1"      // Friendly name
#define DEVICE_LOCATION "Main Entrance"  // Where it's installed
#define FIRMWARE_VERSION "1.0.0"         // Version tracking
```

**For multiple devices**, change DEVICE_ID:
- Device 1: `SMARTSTEP_001`
- Device 2: `SMARTSTEP_002`
- Device 3: `SMARTSTEP_003`
- etc.

### Step 4: Adjust Pin Configuration (if needed)
Lines 52-55:

```cpp
#define PIEZO_PIN 34          // Piezoelectric sensor input
#define VOLTAGE_SENSOR_PIN 35 // Battery voltage sensor
#define LED_PIN 13            // WS2812B LED strip data pin
#define LED_COUNT 8           // Number of LEDs in strip
```

### Step 5: Calibrate Sensor Thresholds (if needed)
Lines 58-60:

```cpp
#define STEP_THRESHOLD 2000   // Analog threshold for step detection (0-4095)
#define VOLTAGE_DIVIDER 4.096 // Voltage divider ratio
#define UPDATE_INTERVAL 5000  // Send data every 5 seconds (milliseconds)
```

**Firebase credentials are already configured!** ✅ No changes needed.

---

## 📤 Upload to ESP32

### Step 1: Select Board
1. Go to **Tools** → **Board**
2. Select your ESP32 board (e.g., "ESP32 Dev Module")

### Step 2: Select Port
1. Connect ESP32 via USB
2. Go to **Tools** → **Port**
3. Select the COM port (e.g., COM3 on Windows, /dev/ttyUSB0 on Linux)

### Step 3: Configure Upload Settings
**Recommended settings:**
- **Upload Speed**: 115200
- **Flash Frequency**: 80MHz
- **Flash Mode**: QIO
- **Flash Size**: 4MB (or your board's size)
- **Partition Scheme**: Default 4MB with spiffs

### Step 4: Upload
1. Click the **Upload** button (→ arrow icon)
2. Wait for compilation and upload
3. Monitor progress in the console below

**If upload fails:**
- Hold **BOOT** button on ESP32 while uploading
- Try lower upload speed (e.g., 921600 → 115200)
- Check USB cable (use data cable, not charge-only)
- Verify correct COM port

---

## 🔍 Monitor Serial Output

### Step 1: Open Serial Monitor
- Click **Tools** → **Serial Monitor**
- Or press **Ctrl+Shift+M**

### Step 2: Set Baud Rate
- Select **115200** from dropdown

### Step 3: Observe Output
You should see:
```
🚀 SMARTSTEP ESP32 - Firebase Edition
======================================
📡 Connecting to WiFi: YourWiFiName
....
✅ WiFi Connected!
📍 IP Address: 192.168.1.xxx

🔥 Configuring Firebase...
✅ Firebase configured!

📝 Registering device in Firebase...
✅ Device registered successfully!

✅ Setup complete! Starting monitoring...

📤 Sending data to Firebase...
✅ Current data updated!
✅ Sensor data logged!
✅ Device heartbeat sent!

📊 Current Status:
   Steps: 0
   Voltage: 3.25 V
   Energy: 0.00 Wh
   Temp: 25.0 °C
```

---

## 🧪 Testing

### Test 1: WiFi Connection
- ✅ Serial Monitor shows "WiFi Connected!"
- ✅ IP address displayed
- ⚠️ If failed: Check WiFi credentials

### Test 2: Firebase Connection
- ✅ "Firebase configured!"
- ✅ "Device registered successfully!"
- ⚠️ If failed: Check internet connection

### Test 3: Sensor Reading
- ✅ Tap the piezo sensor → step count increases
- ✅ Voltage reading shows ~3.3V (or your actual voltage)
- ⚠️ If no response: Check sensor connections

### Test 4: Data Upload
- ✅ "Current data updated!" every 5 seconds
- ✅ Check Firebase Console → Realtime Database
- ✅ Should see data under `/devices/SMARTSTEP_001/current`

### Test 5: LED Control
- ✅ Open web app → Control screen
- ✅ Toggle LED on/off
- ✅ Change colors
- ✅ Try different patterns (blink, pulse, rainbow)
- ✅ LED should respond within 1 second

---

## 🎛️ Calibration

### Calibrate Step Threshold:
1. Open Serial Monitor
2. Tap the sensor and note the value
3. Set `STEP_THRESHOLD` to ~70% of peak value

**Example:**
- Peak value: 3000
- Set threshold: 2000

### Calibrate Voltage Divider:
1. Measure actual battery voltage with multimeter
2. Compare with displayed voltage
3. Adjust `VOLTAGE_DIVIDER` ratio

**Formula:**
```
VOLTAGE_DIVIDER = (R1 + R2) / R2
```

Where R1 and R2 are your voltage divider resistors.

---

## 🔧 Troubleshooting

### Problem: "WiFi Connection Failed!"
**Solutions:**
- Verify WiFi SSID and password are correct
- Check WiFi is 2.4GHz (ESP32 doesn't support 5GHz)
- Ensure WiFi is within range
- Try different WiFi network

### Problem: "Device registration failed!"
**Solutions:**
- Check Firebase Database URL is correct
- Verify internet connection is working
- Ensure Firebase Database rules allow writes
- Check Serial Monitor for specific error

### Problem: "No step detection"
**Solutions:**
- Verify piezo sensor is connected to GPIO 34
- Check sensor polarity (+ to GPIO, - to GND)
- Lower STEP_THRESHOLD value
- Test with a voltmeter while tapping sensor

### Problem: "LED not responding"
**Solutions:**
- Verify LED is connected to GPIO 13
- Check LED power supply (needs 5V)
- Ensure correct LED_COUNT
- Test with simple blink pattern
- Check data line has 220Ω resistor

### Problem: "Upload fails"
**Solutions:**
- Hold BOOT button during upload
- Try lower upload speed (115200)
- Check USB cable (must be data cable)
- Reinstall USB drivers (CP2102 or CH340)
- Try different USB port

---

## 📊 Understanding the Data Flow

### ESP32 → Firebase:
```
Every 5 seconds:
1. Read sensors (steps, voltage, energy, temp, pressure)
2. Update /devices/{DEVICE_ID}/current (latest values)
3. Log to /sensor_data/{DEVICE_ID}/{timestamp} (history)
4. Update device heartbeat (last_seen timestamp)
```

### Firebase → ESP32:
```
Every 1 second:
1. Check /devices/{DEVICE_ID}/led_settings
2. Update LED mode, color, brightness
3. Apply changes to LED strip
```

### ESP32 ↔ Web App (via Firebase):
```
Real-time bidirectional sync:
- Web app reads current sensor data
- Web app writes LED control commands
- ESP32 reads LED commands
- ESP32 writes sensor data
```

---

## 🔋 Power Options

### Option 1: USB Power (Development)
- Connect via USB cable
- Always powered
- Easy for testing

### Option 2: Battery Power (Portable)
- Use LiPo battery (3.7V)
- Add battery monitoring circuit
- Typical runtime: 6-12 hours (depending on battery)

### Option 3: Solar + Battery (Sustainable)
- Solar panel (5V, 1-2W)
- LiPo battery + charge controller
- Continuous operation

---

## 🎨 LED Patterns

### Available Modes:
- **off**: All LEDs off
- **on**: Solid color
- **blink**: On/off blinking
- **pulse**: Smooth fade in/out
- **rainbow**: Cycling rainbow effect

### Control from Web App:
- Go to **Control** screen
- Select LED mode
- Choose color (RGB)
- Adjust brightness (0-100%)
- Set blink speed (for blink mode)

---

## 📈 Data Logging

### What Gets Logged:
- **Step count**: Cumulative steps detected
- **Battery voltage**: Current voltage (V)
- **Energy generated**: Calculated energy (Wh)
- **Temperature**: Optional sensor reading (°C)
- **Pressure**: Optional sensor reading (hPa)
- **Timestamp**: ISO format timestamp

### Data Retention:
- **Current values**: Always available
- **Historical data**: Stored indefinitely (Firebase limit: 1GB free)
- **Analytics**: Daily summaries

### Accessing Data:
- **Web App**: Dashboard and Analytics screens
- **Firebase Console**: Direct database access
- **REST API**: Export via Firebase REST API

---

## 🚀 Advanced Customization

### Add More Sensors:
```cpp
// Add DHT22 temperature sensor
#include <DHT.h>
#define DHTPIN 4
#define DHTTYPE DHT22
DHT dht(DHTPIN, DHTTYPE);

void setup() {
  dht.begin();
}

void readSensors() {
  temperature = dht.readTemperature();
  // ... rest of sensor reading
}
```

### Change Update Interval:
```cpp
#define UPDATE_INTERVAL 10000  // 10 seconds
// Or
#define UPDATE_INTERVAL 1000   // 1 second (high frequency)
```

### Add Multiple Devices:
Just change DEVICE_ID for each ESP32:
- Device 1: `SMARTSTEP_001`
- Device 2: `SMARTSTEP_002`
- Device 3: `SMARTSTEP_003`

All will appear in the web app dashboard!

---

## 📦 Final Deployment

### Checklist:
- [ ] Code configured and tested
- [ ] Sensors working correctly
- [ ] LED control functional
- [ ] Firebase connection stable
- [ ] Power supply tested
- [ ] Enclosure ready (optional)

### Installation:
1. Flash final firmware to ESP32
2. Connect all sensors securely
3. Seal connections (heat shrink, hot glue)
4. Mount in enclosure
5. Install at desired location
6. Power on and verify in web app

---

## 📞 Support

### Common Questions:

**Q: Can I use multiple ESP32s with one app?**
A: Yes! Just use different DEVICE_IDs for each.

**Q: What's the maximum distance from WiFi?**
A: ~50 meters indoors (depends on obstacles)

**Q: Can I use 5GHz WiFi?**
A: No, ESP32 only supports 2.4GHz

**Q: How many LEDs can I control?**
A: Recommended: 8-30 LEDs. More requires external power supply.

**Q: What if I don't have a piezo sensor?**
A: You can simulate steps for testing (see code comments)

---

## 🎉 You're Ready!

Your ESP32 is now configured and ready to monitor energy harvesting data in real-time!

**Next steps:**
1. Upload the code
2. Monitor Serial output
3. Check Firebase database
4. View data in web app
5. Deploy at final location

**Happy monitoring!** 🚀

---

**Last Updated**: November 28, 2025
**Firmware Version**: 1.0.0
**Tested on**: ESP32-WROOM-32, ESP32-DevKit v1

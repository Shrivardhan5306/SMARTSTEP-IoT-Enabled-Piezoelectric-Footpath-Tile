/*
 * SMARTSTEP ESP32 - Firebase Integration
 * Energy Harvesting Tile with Wireless Monitoring
 * 
 * This code enables ESP32 to communicate directly with Firebase Realtime Database
 * No MySQL or backend server needed!
 * 
 * Hardware Requirements:
 * - ESP32 Development Board
 * - Piezoelectric sensors for step counting
 * - Voltage sensors for battery monitoring
 * - WS2812B LED strip (optional)
 * - Temperature sensor (optional - DHT22 or BMP280)
 * 
 * Libraries Required:
 * - Firebase ESP32 Client by Mobizt
 * - ArduinoJson by Benoit Blanchon
 * - Adafruit NeoPixel (for LED control)
 */

#include <WiFi.h>
#include <Firebase_ESP_Client.h>
#include <addons/TokenHelper.h>
#include <addons/RTDBHelper.h>
#include <ArduinoJson.h>
#include <Adafruit_NeoPixel.h>

// ============================================
// CONFIGURATION - REPLACE WITH YOUR VALUES
// ============================================

// WiFi Credentials
#define WIFI_SSID "YOUR_WIFI_SSID"
#define WIFI_PASSWORD "YOUR_WIFI_PASSWORD"

// Firebase Project Configuration
// Get these from: Firebase Console > Project Settings > General
#define FIREBASE_HOST "YOUR_PROJECT_ID-default-rtdb.firebaseio.com"
#define API_KEY "YOUR_FIREBASE_API_KEY"

// Firebase Database Secret (for authentication)
// Get this from: Firebase Console > Project Settings > Service Accounts > Database Secrets
#define DATABASE_SECRET "YOUR_DATABASE_SECRET"

// Device Configuration
#define DEVICE_ID "SMARTSTEP_001"  // Unique device identifier
#define DEVICE_NAME "Energy Tile 1"
#define DEVICE_LOCATION "Main Entrance"
#define FIRMWARE_VERSION "1.0.0"

// Pin Configuration
#define PIEZO_PIN 34          // Piezoelectric sensor input
#define VOLTAGE_SENSOR_PIN 35 // Battery voltage sensor
#define LED_PIN 13            // WS2812B LED strip data pin
#define LED_COUNT 8           // Number of LEDs

// Sensor Settings
#define STEP_THRESHOLD 2000   // Analog threshold for step detection
#define VOLTAGE_DIVIDER 4.096 // Voltage divider ratio (adjust based on your circuit)
#define UPDATE_INTERVAL 5000  // Send data every 5 seconds
#define LED_CHECK_INTERVAL 1000 // Check LED settings every second

// ============================================
// GLOBAL VARIABLES
// ============================================

// Firebase objects
FirebaseData fbdo;
FirebaseAuth firebaseAuth;
FirebaseConfig firebaseConfig;

// LED strip
Adafruit_NeoPixel strip(LED_COUNT, LED_PIN, NEO_GRB + NEO_KHZ800);

// Sensor data
int stepCount = 0;
float batteryVoltage = 0.0;
float energyGenerated = 0.0;
float temperature = 25.0;  // Default temperature
float pressure = 1013.25;  // Default pressure

// LED settings
String ledMode = "off";
int ledBrightness = 100;
int ledColorR = 0;
int ledColorG = 255;
int ledColorB = 0;
int ledBlinkInterval = 1000;

// Timing
unsigned long lastUpdateTime = 0;
unsigned long lastLEDCheckTime = 0;
unsigned long lastBlinkTime = 0;
bool blinkState = false;

// Step detection
int lastPiezoValue = 0;
bool stepDetected = false;

// ============================================
// SETUP
// ============================================

void setup() {
  Serial.begin(115200);
  Serial.println("\n\n🚀 SMARTSTEP ESP32 - Firebase Edition");
  Serial.println("======================================");
  
  // Initialize pins
  pinMode(PIEZO_PIN, INPUT);
  pinMode(VOLTAGE_SENSOR_PIN, INPUT);
  
  // Initialize LED strip
  strip.begin();
  strip.show(); // Initialize all pixels to 'off'
  strip.setBrightness(255);
  
  // Connect to WiFi
  connectWiFi();
  
  // Configure Firebase
  configureFirebase();
  
  // Register device in Firebase
  registerDevice();
  
  Serial.println("✅ Setup complete! Starting monitoring...\n");
}

// ============================================
// MAIN LOOP
// ============================================

void loop() {
  unsigned long currentTime = millis();
  
  // Read sensors
  readSensors();
  
  // Update Firebase periodically
  if (currentTime - lastUpdateTime >= UPDATE_INTERVAL) {
    lastUpdateTime = currentTime;
    sendDataToFirebase();
  }
  
  // Check for LED setting updates
  if (currentTime - lastLEDCheckTime >= LED_CHECK_INTERVAL) {
    lastLEDCheckTime = currentTime;
    checkLEDSettings();
  }
  
  // Update LED display
  updateLEDs();
  
  delay(10); // Small delay to prevent watchdog issues
}

// ============================================
// WIFI CONNECTION
// ============================================

void connectWiFi() {
  Serial.print("📡 Connecting to WiFi: ");
  Serial.println(WIFI_SSID);
  
  WiFi.begin(WIFI_SSID, WIFI_PASSWORD);
  
  int attempts = 0;
  while (WiFi.status() != WL_CONNECTED && attempts < 20) {
    delay(500);
    Serial.print(".");
    attempts++;
  }
  
  if (WiFi.status() == WL_CONNECTED) {
    Serial.println("\n✅ WiFi Connected!");
    Serial.print("📍 IP Address: ");
    Serial.println(WiFi.localIP());
  } else {
    Serial.println("\n❌ WiFi Connection Failed!");
    Serial.println("Please check your credentials and try again.");
    while(1); // Stop execution
  }
}

// ============================================
// FIREBASE CONFIGURATION
// ============================================

void configureFirebase() {
  Serial.println("\n🔥 Configuring Firebase...");
  
  // Configure Firebase
  firebaseConfig.host = FIREBASE_HOST;
  firebaseConfig.api_key = API_KEY;
  firebaseConfig.database_url = "https://" + String(FIREBASE_HOST);
  
  // Use database secret for authentication (legacy mode)
  // Note: For production, use Firebase Authentication tokens
  firebaseAuth.user.email = "";
  firebaseAuth.user.password = "";
  
  // Initialize Firebase
  Firebase.begin(&firebaseConfig, &firebaseAuth);
  Firebase.reconnectWiFi(true);
  
  // Set database read timeout to 10 seconds
  fbdo.setBSSLBufferSize(4096, 1024);
  
  Serial.println("✅ Firebase configured!");
}

// ============================================
// DEVICE REGISTRATION
// ============================================

void registerDevice() {
  Serial.println("\n📝 Registering device in Firebase...");
  
  String devicePath = "/devices/" + String(DEVICE_ID);
  
  FirebaseJson deviceInfo;
  deviceInfo.set("device_id", DEVICE_ID);
  deviceInfo.set("name", DEVICE_NAME);
  deviceInfo.set("location", DEVICE_LOCATION);
  deviceInfo.set("firmware_version", FIRMWARE_VERSION);
  deviceInfo.set("is_active", true);
  deviceInfo.set("last_seen", getTimestamp());
  
  if (Firebase.RTDB.setJSON(&fbdo, devicePath.c_str(), &deviceInfo)) {
    Serial.println("✅ Device registered successfully!");
  } else {
    Serial.println("❌ Device registration failed!");
    Serial.println("Error: " + fbdo.errorReason());
  }
  
  // Initialize default LED settings
  String ledPath = devicePath + "/led_settings";
  FirebaseJson ledSettings;
  ledSettings.set("led_mode", "off");
  ledSettings.set("brightness", 100);
  ledSettings.set("color_r", 0);
  ledSettings.set("color_g", 255);
  ledSettings.set("color_b", 0);
  ledSettings.set("blink_interval", 1000);
  
  Firebase.RTDB.setJSON(&fbdo, ledPath.c_str(), &ledSettings);
}

// ============================================
// SENSOR READING
// ============================================

void readSensors() {
  // Read piezoelectric sensor for step detection
  int piezoValue = analogRead(PIEZO_PIN);
  
  // Detect step (rising edge detection)
  if (piezoValue > STEP_THRESHOLD && lastPiezoValue <= STEP_THRESHOLD) {
    stepCount++;
    stepDetected = true;
    
    // Calculate energy generated (simplified model)
    // Typical piezo tile generates 0.1-0.5 Wh per step
    energyGenerated += 0.2; // Wh per step
    
    Serial.print("👟 Step detected! Total steps: ");
    Serial.println(stepCount);
  }
  lastPiezoValue = piezoValue;
  
  // Read battery voltage
  int rawVoltage = analogRead(VOLTAGE_SENSOR_PIN);
  batteryVoltage = (rawVoltage / 4095.0) * 3.3 * VOLTAGE_DIVIDER;
  
  // Optional: Read temperature sensor (add DHT22 or BMP280 code here)
  // temperature = dht.readTemperature();
  // pressure = bmp.readPressure() / 100.0; // Convert to hPa
}

// ============================================
// SEND DATA TO FIREBASE
// ============================================

void sendDataToFirebase() {
  Serial.println("\n📤 Sending data to Firebase...");
  
  String timestamp = getTimestamp();
  
  // Update current sensor values
  String currentPath = "/devices/" + String(DEVICE_ID) + "/current";
  FirebaseJson currentData;
  currentData.set("step_count", stepCount);
  currentData.set("battery_voltage", String(batteryVoltage, 2));
  currentData.set("energy_generated", String(energyGenerated, 2));
  currentData.set("temperature", String(temperature, 1));
  currentData.set("pressure", String(pressure, 2));
  currentData.set("timestamp", timestamp);
  
  if (Firebase.RTDB.setJSON(&fbdo, currentPath.c_str(), &currentData)) {
    Serial.println("✅ Current data updated!");
  } else {
    Serial.println("❌ Failed to update current data!");
    Serial.println("Error: " + fbdo.errorReason());
  }
  
  // Add to sensor_data history
  String dataPath = "/sensor_data/" + String(DEVICE_ID) + "/" + String(millis());
  FirebaseJson sensorData;
  sensorData.set("step_count", stepCount);
  sensorData.set("battery_voltage", batteryVoltage);
  sensorData.set("energy_generated", energyGenerated);
  sensorData.set("temperature", temperature);
  sensorData.set("pressure", pressure);
  sensorData.set("timestamp", timestamp);
  
  if (Firebase.RTDB.setJSON(&fbdo, dataPath.c_str(), &sensorData)) {
    Serial.println("✅ Sensor data logged!");
  } else {
    Serial.println("❌ Failed to log sensor data!");
  }
  
  // Update device last_seen
  String devicePath = "/devices/" + String(DEVICE_ID);
  if (Firebase.RTDB.setString(&fbdo, (devicePath + "/last_seen").c_str(), timestamp)) {
    Serial.println("✅ Device heartbeat sent!");
  }
  
  // Print summary
  Serial.println("\n📊 Current Status:");
  Serial.print("   Steps: ");
  Serial.println(stepCount);
  Serial.print("   Voltage: ");
  Serial.print(batteryVoltage, 2);
  Serial.println(" V");
  Serial.print("   Energy: ");
  Serial.print(energyGenerated, 2);
  Serial.println(" Wh");
  Serial.print("   Temp: ");
  Serial.print(temperature, 1);
  Serial.println(" °C");
}

// ============================================
// CHECK LED SETTINGS FROM FIREBASE
// ============================================

void checkLEDSettings() {
  String ledPath = "/devices/" + String(DEVICE_ID) + "/led_settings";
  
  if (Firebase.RTDB.getJSON(&fbdo, ledPath.c_str())) {
    FirebaseJson &json = fbdo.jsonObject();
    FirebaseJsonData result;
    
    // Parse LED settings
    if (json.get(result, "led_mode")) {
      ledMode = result.stringValue;
    }
    if (json.get(result, "brightness")) {
      ledBrightness = result.intValue;
    }
    if (json.get(result, "color_r")) {
      ledColorR = result.intValue;
    }
    if (json.get(result, "color_g")) {
      ledColorG = result.intValue;
    }
    if (json.get(result, "color_b")) {
      ledColorB = result.intValue;
    }
    if (json.get(result, "blink_interval")) {
      ledBlinkInterval = result.intValue;
    }
  }
}

// ============================================
// UPDATE LED DISPLAY
// ============================================

void updateLEDs() {
  if (ledMode == "off") {
    // Turn off all LEDs
    for (int i = 0; i < LED_COUNT; i++) {
      strip.setPixelColor(i, 0, 0, 0);
    }
    strip.show();
  } 
  else if (ledMode == "on") {
    // Solid color
    uint8_t brightness = map(ledBrightness, 0, 100, 0, 255);
    uint32_t color = strip.Color(
      (ledColorR * brightness) / 255,
      (ledColorG * brightness) / 255,
      (ledColorB * brightness) / 255
    );
    
    for (int i = 0; i < LED_COUNT; i++) {
      strip.setPixelColor(i, color);
    }
    strip.show();
  }
  else if (ledMode == "blink") {
    // Blink mode
    unsigned long currentTime = millis();
    if (currentTime - lastBlinkTime >= ledBlinkInterval) {
      lastBlinkTime = currentTime;
      blinkState = !blinkState;
      
      if (blinkState) {
        uint8_t brightness = map(ledBrightness, 0, 100, 0, 255);
        uint32_t color = strip.Color(
          (ledColorR * brightness) / 255,
          (ledColorG * brightness) / 255,
          (ledColorB * brightness) / 255
        );
        for (int i = 0; i < LED_COUNT; i++) {
          strip.setPixelColor(i, color);
        }
      } else {
        for (int i = 0; i < LED_COUNT; i++) {
          strip.setPixelColor(i, 0, 0, 0);
        }
      }
      strip.show();
    }
  }
  else if (ledMode == "pulse") {
    // Pulse effect
    static int brightness = 0;
    static int direction = 1;
    
    brightness += direction * 2;
    if (brightness >= 255 || brightness <= 0) {
      direction *= -1;
    }
    
    uint8_t finalBrightness = (brightness * ledBrightness) / 100;
    uint32_t color = strip.Color(
      (ledColorR * finalBrightness) / 255,
      (ledColorG * finalBrightness) / 255,
      (ledColorB * finalBrightness) / 255
    );
    
    for (int i = 0; i < LED_COUNT; i++) {
      strip.setPixelColor(i, color);
    }
    strip.show();
    delay(10);
  }
  else if (ledMode == "rainbow") {
    // Rainbow effect
    static uint16_t hue = 0;
    for (int i = 0; i < LED_COUNT; i++) {
      uint32_t color = strip.ColorHSV(hue + (i * 65536L / LED_COUNT), 255, (255 * ledBrightness) / 100);
      strip.setPixelColor(i, color);
    }
    strip.show();
    hue += 256;
    if (hue >= 65536) hue = 0;
    delay(20);
  }
}

// ============================================
// HELPER FUNCTIONS
// ============================================

String getTimestamp() {
  // Get current timestamp in ISO format
  // Note: For accurate timestamps, use NTP time sync
  unsigned long epochTime = millis() / 1000;
  return String(epochTime);
}

// ===========================================================
// 🔥 Firebase Configuration for SMARTSTEP IoT Monitoring App
// ===========================================================
//
// This file initializes Firebase for your SMARTSTEP project.
// It enables Authentication (Email/Google) and Realtime Database
// access for receiving data from your ESP32 IoT hardware.
//
// Make sure you have installed Firebase in your project:
// 👉 npm install firebase
//
// ===========================================================

// --- Import Required Firebase SDK Modules ---
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getDatabase } from "firebase/database";

// --- Firebase Project Configuration ---
// Copy these values from: Firebase Console → Project Settings → General → Your apps (Web)
export const firebaseConfig = {
  apiKey: "AIzaSyDpdSjlNjJWdE0HqNc9vcvwyd1okdlkOSs",
  authDomain: "smartstep-iot.firebaseapp.com",
  databaseURL:
    "https://smartstep-iot-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "smartstep-iot",
  storageBucket: "smartstep-iot.firebasestorage.app",
  messagingSenderId: "164675541706",
  appId: "1:164675541706:web:6193c1b2b19769f1fdb233",
};

// --- Initialize Firebase ---
export const app = initializeApp(firebaseConfig);

// --- Firebase Authentication ---
export const auth = getAuth(app);

// --- Google Sign-In Provider (Optional) ---
export const googleProvider = new GoogleAuthProvider();

// --- Realtime Database Initialization ---
export const database = getDatabase(app);

// --- Export Database URL for ESP32 Firmware ---
export const DATABASE_URL = firebaseConfig.databaseURL;

// --- Optional: Debugging Logs ---
console.log("✅ SMARTSTEP Firebase initialized successfully!");
console.log("🌐 Connected to Database URL:", DATABASE_URL);
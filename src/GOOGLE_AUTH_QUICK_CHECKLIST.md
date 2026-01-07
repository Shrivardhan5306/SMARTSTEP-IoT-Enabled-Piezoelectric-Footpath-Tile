# ✅ Google Authentication - 5-Minute Setup Checklist

## 🎯 Current Status

✅ **Your app code is ready!** Google Sign-In is enabled.  
⏳ **Firebase Console setup needed** (follow checklist below)

---

## 📋 Setup Checklist

### Step 1: Access Firebase Console (1 minute)
- [ ] Go to https://console.firebase.google.com/
- [ ] Select project: `smartstep-iot`
- [ ] Click left sidebar: **Build** → **Authentication**

### Step 2: Enable Google Provider (2 minutes)
- [ ] Click **"Sign-in method"** tab at the top
- [ ] Find **"Google"** in the providers list
- [ ] Click on **"Google"** row
- [ ] Toggle **"Enable"** switch to **ON**
- [ ] Select **support email** from dropdown
- [ ] Click **"Save"** button
- [ ] Verify status shows **"Enabled"** (green)

### Step 3: Verify Authorized Domains (1 minute)
- [ ] Click **"Settings"** tab at the top
- [ ] Scroll to **"Authorized domains"** section
- [ ] Confirm these domains exist:
  - [ ] `localhost`
  - [ ] `smartstep-iot.firebaseapp.com`
  - [ ] `smartstep-iot.web.app`

### Step 4: Test in Your App (1 minute)
- [ ] Open/refresh your SMARTSTEP app
- [ ] See **"Sign in with Google"** button on login screen
- [ ] Click the Google button
- [ ] Google popup opens
- [ ] Select your Google account
- [ ] Successfully logged in!
- [ ] See your Google photo in Settings

---

## ✅ Success Indicators

You're done when you see:
- ✅ Firebase Console: Google shows "Enabled"
- ✅ App: Google button appears on login screen
- ✅ App: Google button appears on register screen
- ✅ Test: Can login with Google account
- ✅ Test: Profile shows Google photo and name

---

## 🐛 Quick Troubleshooting

| Problem | Solution |
|---------|----------|
| Google button doesn't appear | Hard refresh: `Ctrl+Shift+R` (Win) or `Cmd+Shift+R` (Mac) |
| "Pop-up blocked" error | Allow popups in browser settings |
| "Configuration not found" error | Complete Step 2 above, wait 1 minute, try again |
| Popup closes immediately | Disable ad blocker extensions |

---

## 📚 Need More Help?

**Detailed Guides:**
- 📖 Complete visual guide: `/FIREBASE_GOOGLE_AUTH_STEPS.md`
- 📖 Comprehensive setup: `/GOOGLE_AUTH_SETUP_GUIDE.md`
- 📖 Quick reference: `/HOW_TO_ENABLE_GOOGLE_LOGIN.md`

**Direct Links:**
- 🔗 Firebase Auth: https://console.firebase.google.com/project/smartstep-iot/authentication/providers
- 🔗 Settings: https://console.firebase.google.com/project/smartstep-iot/authentication/settings

---

## ⏱️ Time Required

- **Firebase Console Setup:** 3 minutes
- **Testing:** 2 minutes
- **Total:** 5 minutes

---

✨ **That's it! You're ready to use Google Sign-In!**

*Last updated: November 28, 2025*

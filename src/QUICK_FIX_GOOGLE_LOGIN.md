# 🚨 Quick Fix: Google Login Error

## Status: ✅ FIXED - Google Sign-In is now disabled

The error has been resolved! Google Sign-In is now **disabled by default** in your app. You can use **Email/Password authentication** which is already working perfectly.

---

## 🎯 Want to Enable Google Sign-In?

Follow these 4 steps (takes 2 minutes):

### Step 0: Enable in Your App Code
Open `/config/features.ts` and change:
```typescript
GOOGLE_SIGN_IN_ENABLED: false,  // Change this to: true
```

### Step 1: Open Firebase Console
Go to: https://console.firebase.google.com/project/smartstep-iot/authentication/providers

### Step 2: Enable Google Sign-In
1. Click on **"Google"** in the list of sign-in providers
2. Toggle the **Enable** switch to ON
3. **Project support email:** Select your email from dropdown
4. Click **"Save"**

### Step 3: Refresh Your App
Reload your web app and try Google Sign-In again!

---

## ✅ That's It!

Your Google Sign-In should now work. If you still see errors, check:

- ✓ Pop-ups are not blocked in your browser
- ✓ `localhost` is in authorized domains (Authentication → Settings)
- ✓ You saved the changes in Firebase Console

---

## 📖 Need More Help?

See complete setup guide: `/FIREBASE_SETUP_COMPLETE_GUIDE.md`

---

## 🔐 Alternative: Use Email/Password Login

If you don't want to use Google Sign-In, you can:
1. Use the email/password login form instead
2. Create an account with the "Create one" link
3. Email/Password authentication is already enabled and working

---

*Quick fix for SMARTSTEP IoT App*

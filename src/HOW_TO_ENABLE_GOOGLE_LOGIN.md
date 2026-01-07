# 🔓 How to Enable Google Sign-In (Optional)

Google Sign-In is currently **disabled** in your SMARTSTEP app. Email/Password authentication is working and ready to use!

If you want to enable Google Sign-In, follow these simple steps:

---

## 📋 Prerequisites

You need:
- ✅ Firebase Console access
- ✅ Project: `smartstep-iot`
- ⏱️ Time needed: **2-3 minutes**

---

## 🚀 4 Simple Steps

### Step 1: Enable in Firebase Console
1. Go to: https://console.firebase.google.com/project/smartstep-iot/authentication/providers
2. Click on **"Google"** provider in the list
3. Toggle the **"Enable"** switch to **ON**
4. **Project support email:** Select your email from the dropdown
5. Click **"Save"**

✅ That's it for Firebase!

---

### Step 2: Enable in Your App Code
1. Open the file: `/config/features.ts`
2. Find this line:
   ```typescript
   GOOGLE_SIGN_IN_ENABLED: false,
   ```
3. Change it to:
   ```typescript
   GOOGLE_SIGN_IN_ENABLED: true,
   ```
4. Save the file

✅ Google Sign-In button will now appear!

---

### Step 3: Test It
1. Refresh your app
2. You should now see the **"Sign in with Google"** button
3. Click it and sign in with your Google account
4. Done! 🎉

---

### Step 4: Verify Authorized Domains (Production Only)

**For local development:** This step is not needed - `localhost` is already authorized.

**For production deployment:**
1. Go to: Firebase Console → Authentication → Settings
2. Scroll to **"Authorized domains"**
3. Add your production domain (e.g., `smartstep.yourdomain.com`)
4. Click **"Add domain"** and save

---

## 🎨 What Changes When You Enable It?

### Before (Google Sign-In Disabled):
- ✅ Login screen shows email/password form only
- ✅ Register screen shows email/password form only
- ✅ Clean, simple interface

### After (Google Sign-In Enabled):
- ✅ Login screen shows email/password form
- ✅ **+ "Or continue with" divider**
- ✅ **+ "Sign in with Google" button**
- ✅ Register screen also gets Google Sign-Up button

---

## ❓ Should You Enable Google Sign-In?

### ✅ Enable it if:
- You want users to sign in quickly without creating passwords
- You want to support multiple authentication methods
- You're okay with Google OAuth setup and policies

### ⛔ Keep it disabled if:
- Email/password authentication is sufficient for your needs
- You want to keep the authentication flow simple
- You don't want to manage Google OAuth configuration

---

## 🐛 Troubleshooting

### Problem: "Pop-up was blocked"
**Solution:** Allow pop-ups for your site in browser settings

### Problem: "Unauthorized domain"
**Solution:** Add your domain to Firebase Console → Authentication → Settings → Authorized domains

### Problem: Button appears but nothing happens
**Solution:**
1. Check browser console for errors
2. Verify Firebase Console has Google Sign-In enabled
3. Check that support email is set

---

## 🔙 How to Disable It Again

Just change `/config/features.ts` back to:
```typescript
GOOGLE_SIGN_IN_ENABLED: false,
```

The Google Sign-In buttons will disappear and you'll be back to email/password only.

---

## 📖 Related Documentation

- **Complete Firebase Setup:** `/FIREBASE_SETUP_COMPLETE_GUIDE.md`
- **Feature Configuration:** `/config/features.ts`
- **Login Component:** `/components/login-screen.tsx`
- **Register Component:** `/components/register-screen.tsx`

---

## 💡 Pro Tip

You can use this same pattern to enable/disable other features in your app! Just add more feature flags to `/config/features.ts`:

```typescript
export const FEATURES = {
  GOOGLE_SIGN_IN_ENABLED: false,
  APPLE_SIGN_IN_ENABLED: false,    // Future feature
  BIOMETRIC_AUTH_ENABLED: false,   // Future feature
  DARK_MODE_ENABLED: true,         // Future feature
  // ... more features
};
```

---

*Configuration file: `/config/features.ts`*
*Last updated: November 28, 2025*

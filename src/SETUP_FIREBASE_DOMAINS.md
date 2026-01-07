# 🔧 Firebase Domain Setup - Complete Guide

## ⚠️ IMPORTANT: Complete This Before Using Google Login

**Time Required**: 2 minutes  
**Difficulty**: Easy  
**Required For**: Google Sign-In feature

---

## 🎯 What You Need to Do

Add `localhost` (and your deployment domain) to Firebase's authorized domains list.

---

## 📝 Step-by-Step Instructions

### Step 1: Go to Firebase Console

Click this link (opens Firebase Console):
👉 **https://console.firebase.google.com/project/smartstep-iot/authentication/settings**

Or navigate manually:
1. Go to https://console.firebase.google.com
2. Click on **smartstep-iot** project
3. Click **Authentication** in left sidebar
4. Click **Settings** tab at the top
5. Scroll down to **Authorized domains** section

---

### Step 2: Current Domains

You should see these domains already authorized (auto-added by Firebase):

```
✅ smartstep-iot.web.app
✅ smartstep-iot.firebaseapp.com
```

These are your Firebase Hosting domains and work automatically.

---

### Step 3: Add localhost

For **local development**, you MUST add `localhost`:

1. Click the **"Add domain"** button
2. Type: `localhost`
3. Click **"Add"**

**Screenshot guide**:
```
┌─────────────────────────────────────┐
│  Authorized domains                 │
│                                     │
│  ✓ smartstep-iot.web.app           │
│  ✓ smartstep-iot.firebaseapp.com   │
│  ✓ localhost                 ← ADD THIS
│                                     │
│  [+ Add domain]                     │
└─────────────────────────────────────┘
```

---

### Step 4: Add Production Domain (If Deploying)

If you're deploying to a custom domain (not Firebase Hosting):

1. Click **"Add domain"** again
2. Type your production domain (e.g., `smartstep.example.com`)
3. Click **"Add"**

**Examples**:
- ✅ `example.com`
- ✅ `www.example.com`
- ✅ `smartstep.mycompany.com`

**Don't include**:
- ❌ `https://example.com` (no protocol)
- ❌ `example.com/` (no trailing slash)
- ❌ `example.com:3000` (no port)

---

### Step 5: Verify Setup

After adding domains, your list should look like:

```
Authorized domains:
┌──────────────────────────────────┐
│ ✓ localhost                      │
│ ✓ smartstep-iot.web.app         │
│ ✓ smartstep-iot.firebaseapp.com │
│ ✓ [your-custom-domain.com]      │ (if applicable)
└──────────────────────────────────┘
```

---

## 🚀 Enable Google Login in App

After adding domains to Firebase:

### Option 1: Using Code Editor

1. Open `/config/features.ts` in your code editor
2. Find line 28 (around there)
3. Change from:
   ```typescript
   GOOGLE_SIGN_IN_ENABLED: false,
   ```
   to:
   ```typescript
   GOOGLE_SIGN_IN_ENABLED: true,
   ```
4. Save the file
5. Refresh your browser

### Option 2: Quick Command

```bash
# Open the file and edit manually
nano config/features.ts
# or
code config/features.ts
```

---

## ✅ Test Google Login

1. **Refresh** your SMARTSTEP app
2. You should now see **"Sign in with Google"** button on login screen
3. Click it
4. Choose your Google account
5. **Success!** You're logged in 🎉

---

## 🐛 Troubleshooting

### Error: "auth/unauthorized-domain"
**Still getting this error?**

Check these:
1. ✅ Domain is correctly spelled in Firebase Console
2. ✅ No typos: `localhost` not `localHost` or `local-host`
3. ✅ You clicked "Add" button (not just typed it)
4. ✅ You refreshed your browser with `Ctrl+Shift+R` (hard refresh)
5. ✅ You're accessing the app from the correct URL

### Error: "auth/popup-blocked"
**Browser blocked the popup?**

1. Allow popups for `localhost` in browser settings
2. Or try a different browser
3. Check browser console for popup blocker notification

### Error: "auth/popup-closed-by-user"
**Closed the popup by accident?**

1. Just try again
2. Click "Sign in with Google"
3. Complete the flow

### Google Login Button Doesn't Appear
**Button missing on login screen?**

1. Check `/config/features.ts`
2. Ensure `GOOGLE_SIGN_IN_ENABLED: true`
3. Save file and hard refresh browser

---

## 📋 Complete Setup Checklist

- [ ] Opened Firebase Console
- [ ] Navigated to Authentication → Settings
- [ ] Found "Authorized domains" section
- [ ] Added `localhost` domain
- [ ] (Optional) Added production domain
- [ ] Verified domains appear in list
- [ ] Opened `/config/features.ts`
- [ ] Changed `GOOGLE_SIGN_IN_ENABLED` to `true`
- [ ] Saved the file
- [ ] Refreshed browser (hard refresh)
- [ ] Tested Google login
- [ ] Successfully logged in! ✅

---

## 🎯 Visual Summary

```
Firebase Console Setup:
1. console.firebase.google.com
2. Select "smartstep-iot"
3. Click "Authentication"
4. Click "Settings" tab
5. Scroll to "Authorized domains"
6. Click "Add domain"
7. Type "localhost"
8. Click "Add"
9. ✅ Done!

App Configuration:
1. Open /config/features.ts
2. Change GOOGLE_SIGN_IN_ENABLED to true
3. Save file
4. Refresh browser
5. ✅ Google login now works!
```

---

## 🌐 Domain Examples by Environment

| Environment | Domain to Add | Example |
|-------------|---------------|---------|
| Local Development | `localhost` | `localhost` |
| Firebase Hosting | Auto-added ✅ | `smartstep-iot.web.app` |
| Vercel | Your Vercel domain | `smartstep.vercel.app` |
| Netlify | Your Netlify domain | `smartstep.netlify.app` |
| Custom Domain | Your domain | `app.yourdomain.com` |

---

## 🔒 Security Notes

### Safe to Add
- ✅ Domains you own and control
- ✅ `localhost` for development
- ✅ Staging/testing domains

### Don't Add
- ❌ Random domains
- ❌ Competitor domains
- ❌ Domains you don't control

### Why It Matters
Firebase uses authorized domains to:
- Prevent unauthorized sites from using your Firebase project
- Protect against OAuth redirect attacks
- Ensure only your apps can authenticate users

---

## 📞 Need Help?

### Quick Links
- 🔗 Firebase Console: https://console.firebase.google.com/project/smartstep-iot
- 🔗 Auth Settings: https://console.firebase.google.com/project/smartstep-iot/authentication/settings
- 📄 Error Fix Guide: [FIX_GOOGLE_LOGIN_ERROR.md](./FIX_GOOGLE_LOGIN_ERROR.md)
- 📄 Quick Start: [QUICK_START_GUIDE.md](./QUICK_START_GUIDE.md)

### Still Stuck?
1. Check browser console (F12) for error details
2. Verify Firebase project is active
3. Try incognito/private browsing mode
4. Clear browser cache and cookies

---

## ✨ What Happens After Setup?

Once configured, users can:
- ✅ Click "Sign in with Google"
- ✅ Choose Google account
- ✅ Auto-create profile in your app
- ✅ Access dashboard immediately
- ✅ No password to remember!

---

**🎉 That's it! Google login is now fully functional.**

---

**Last Updated**: November 28, 2025  
**Status**: Required for Google Sign-In  
**Time to Complete**: 2 minutes

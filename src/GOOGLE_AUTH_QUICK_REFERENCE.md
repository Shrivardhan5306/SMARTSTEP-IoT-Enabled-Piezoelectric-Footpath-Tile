# ⚡ Google Authentication - Quick Reference Card

One-page reference for Google Sign-In setup and troubleshooting.

---

## 🎯 Setup in 3 Steps

### 1️⃣ Firebase Console
```
URL: https://console.firebase.google.com/project/smartstep-iot/authentication/providers
Action: Click "Google" → Enable → Set email → Save
```

### 2️⃣ Verify Config (Already Done!)
```
File: /config/features.ts
Setting: GOOGLE_SIGN_IN_ENABLED: true ✅
```

### 3️⃣ Test
```
Action: Refresh app → Click "Sign in with Google" → Done!
```

---

## 🔗 Quick Links

| What | URL |
|------|-----|
| **Firebase Auth** | https://console.firebase.google.com/project/smartstep-iot/authentication/providers |
| **Settings** | https://console.firebase.google.com/project/smartstep-iot/authentication/settings |
| **Google Cloud** | https://console.cloud.google.com/ |

---

## 📂 Key Files

| File | Purpose | Action |
|------|---------|--------|
| `/config/features.ts` | Enable/disable | Set to `true` ✅ |
| `/config/firebase.ts` | Firebase config | Already set ✅ |
| `/services/firebase-api.ts` | Auth logic | Implemented ✅ |
| `/components/login-screen.tsx` | Login UI | Has button ✅ |
| `/components/register-screen.tsx` | Register UI | Has button ✅ |

---

## 🐛 Quick Troubleshooting

| Problem | Solution |
|---------|----------|
| Button doesn't appear | `Ctrl+Shift+R` (hard refresh) |
| "Pop-up blocked" | Allow popups in browser |
| "Configuration not found" | Enable in Firebase Console |
| "Unauthorized domain" | Add domain in Firebase Settings |
| Popup closes instantly | Disable ad blockers |
| "Sign-in cancelled" | Normal - user closed popup |

---

## 📋 Quick Checklist

- [ ] Firebase Console: Google enabled
- [ ] Firebase Console: Support email set
- [ ] App: Feature flag is `true`
- [ ] App: Hard refreshed
- [ ] Test: Button appears
- [ ] Test: Popup opens
- [ ] Test: Can select account
- [ ] Test: Successfully logs in

---

## 📖 Documentation Quick Guide

| Need | File | Time |
|------|------|------|
| **Fastest setup** | `/GOOGLE_AUTH_QUICK_CHECKLIST.md` | 5 min |
| **Visual guide** | `/FIREBASE_GOOGLE_AUTH_STEPS.md` | 10 min |
| **Complete info** | `/GOOGLE_AUTH_SETUP_GUIDE.md` | 15 min |
| **Everything** | `/GOOGLE_AUTH_COMPLETE_SUMMARY.md` | 20 min |
| **Start point** | `/START_HERE_GOOGLE_AUTH.md` | 2 min |
| **Visual examples** | `/GOOGLE_AUTH_VISUAL_SUMMARY.md` | 10 min |

---

## 🎨 What You'll See

### Login Screen
```
Before: [Email] [Password] [Sign In]

After:  [Email] [Password] [Sign In]
        ─── Or continue with ───
        [🔵 Sign in with Google]  ← NEW
```

### Settings → Profile
```
Email User:  [JD] John Doe
             john@example.com

Google User: [📸] John Doe        ← Photo!
             john.doe@gmail.com
             🔵 Signed in with Google
```

---

## ⚙️ Enable/Disable

### Enable (Current State ✅)
```typescript
// /config/features.ts
GOOGLE_SIGN_IN_ENABLED: true
```

### Disable
```typescript
// /config/features.ts
GOOGLE_SIGN_IN_ENABLED: false
```

---

## 🔐 What Data is Stored

### From Google
- ✅ Email address
- ✅ Display name
- ✅ Profile photo URL

### NOT Stored
- ❌ Google password
- ❌ Google contacts
- ❌ Other Google data

---

## 🚀 User Flow

```
Click "Sign in with Google"
  → Popup opens
  → Select account
  → Grant permission (first time)
  → Profile auto-created
  → Logged in
  → Redirect to Dashboard
```

---

## 📱 Browser Compatibility

- ✅ Chrome (best)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile browsers
- ✅ PWA mode

---

## 💡 Pro Tips

1. **Hard refresh** after changes: `Ctrl+Shift+R`
2. **Check console** (F12) for errors
3. **Wait 1 minute** after Firebase changes
4. **Disable ad blockers** for testing
5. **Allow popups** in browser settings

---

## 📞 Need Help?

### Check These First
1. Browser console (F12)
2. Firebase Console status
3. Feature flag value
4. This troubleshooting section

### Then Read
1. `/START_HERE_GOOGLE_AUTH.md`
2. `/FIREBASE_GOOGLE_AUTH_STEPS.md`
3. Relevant troubleshooting section

---

## ✅ Success Indicators

You're done when:
- ✅ Firebase: Google shows "Enabled"
- ✅ App: Google button visible
- ✅ Test: Can login with Google
- ✅ Profile: Shows Google photo/name

---

## 🔄 Common Commands

```bash
# Hard refresh browser
Ctrl+Shift+R  # Windows/Linux
Cmd+Shift+R   # Mac

# Check feature flag
cat config/features.ts | grep GOOGLE_SIGN_IN_ENABLED

# Open browser console
F12
```

---

## 📊 Firebase Console Quick Guide

### Enable Google Provider
```
1. Sign-in method tab
2. Click "Google"
3. Toggle Enable ON
4. Select support email
5. Save
```

### Check Authorized Domains
```
1. Settings tab
2. Authorized domains section
3. Verify: localhost, *.firebaseapp.com, *.web.app
4. Add custom domain if needed
```

---

## 🎯 Decision Tree

```
Need to enable Google Auth?
├─ Need it now?
│  └─ /GOOGLE_AUTH_QUICK_CHECKLIST.md
├─ First time?
│  └─ /FIREBASE_GOOGLE_AUTH_STEPS.md
├─ Want details?
│  └─ /GOOGLE_AUTH_SETUP_GUIDE.md
└─ Want everything?
   └─ /GOOGLE_AUTH_COMPLETE_SUMMARY.md
```

---

## ⏱️ Time Estimates

- **Firebase setup:** 3 minutes
- **Testing:** 2 minutes
- **Reading quick guide:** 5 minutes
- **Reading full guide:** 15 minutes
- **Total to production:** 5 minutes

---

## 🔢 By The Numbers

- **Documentation files:** 9
- **Setup steps:** 3
- **Time to setup:** 5 minutes
- **Code files modified:** 0 (already done!)
- **Firebase clicks:** 4

---

## 🎉 Quick Win

**Fastest path to success:**
1. Click: https://console.firebase.google.com/project/smartstep-iot/authentication/providers
2. Google → Enable → Email → Save
3. Refresh app
4. Test!

**Done!** 🎊

---

*Print this page for quick reference while setting up!*

*Last updated: November 28, 2025*

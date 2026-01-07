# 🔧 Fix Google Login Error Now!

## ❌ You're seeing this error:
```
Firebase: Error (auth/unauthorized-domain)
```

---

## ✅ Fix it in 1 Minute:

### 🔥 Go to Firebase Console

**Click this link:**
```
https://console.firebase.google.com/project/smartstep-iot/authentication/settings
```

---

### 📍 Add "localhost" to Authorized Domains

**You'll see a page that looks like this:**

```
┌─────────────────────────────────────────┐
│ Authentication → Settings               │
├─────────────────────────────────────────┤
│                                         │
│ Sign-in method                          │
│ User actions                            │
│ Authorized domains          ← Find this!│
│                                         │
│ ┌─────────────────────────────────────┐ │
│ │ Authorized domains                  │ │
│ │                                     │ │
│ │ ✅ smartstep-iot.firebaseapp.com   │ │
│ │ ✅ smartstep-iot.web.app            │ │
│ │                                     │ │
│ │ [+ Add domain]       ← Click here! │ │
│ └─────────────────────────────────────┘ │
│                                         │
└─────────────────────────────────────────┘
```

---

### ➕ Click "Add domain"

**A popup appears:**

```
┌────────────────────────────┐
│ Add a domain               │
├────────────────────────────┤
│                            │
│ Domain name:               │
│ ┌────────────────────────┐ │
│ │ localhost              │ │ ← Type this
│ └────────────────────────┘ │
│                            │
│  [Cancel]      [Add]       │ ← Click Add
│                            │
└────────────────────────────┘
```

---

### ✅ Done!

**You should now see:**

```
Authorized domains:
✅ localhost                         ← NEW!
✅ smartstep-iot.firebaseapp.com
✅ smartstep-iot.web.app
```

---

### 🔄 Refresh Your App

Go back to: http://localhost:5173/

Click: **"Sign in with Google"**

**Should work now!** 🎉

---

## 🎯 Quick Summary:

1. **Go to**: https://console.firebase.google.com/project/smartstep-iot/authentication/settings
2. **Find**: "Authorized domains" section
3. **Click**: "+ Add domain"
4. **Type**: `localhost`
5. **Click**: "Add"
6. **Refresh**: Your web app
7. **Try**: Google Sign-In again

---

## ⏱️ Time Required:
**30 seconds** ⚡

---

## 🎉 Result:

**Before:**
```
❌ auth/unauthorized-domain
```

**After:**
```
✅ Google Sign-In popup opens
✅ Select your account
✅ Successfully logged in!
```

---

## 📱 Alternative (While You Fix):

**Use Email/Password login instead:**
- Works immediately
- No domain setup needed
- Click "Create one" to register first

---

**That's it! Just add `localhost` and you're good to go!** 🚀

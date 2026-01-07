# ⚡ Google Login Quick Fix - 30 Seconds

## 🔴 Error:
```
auth/unauthorized-domain
```

## ✅ Fix in 4 Steps:

### 1. Open Firebase Console
```
https://console.firebase.google.com/
```

### 2. Go to Authentication → Settings
```
Your Project (smartstep-iot)
  └── Authentication
      └── Settings (tab at top)
          └── Authorized domains (scroll down)
```

### 3. Add Domain
Click **"Add domain"** button

Type:
```
localhost
```

Click **Add**

### 4. Test
Refresh your app: http://localhost:5173/

Try Google Sign-In again → **Should work!** ✅

---

## 📸 Visual Steps:

```
┌────────────────────────────────────────┐
│ Firebase Console                       │
├────────────────────────────────────────┤
│ 🔥 smartstep-iot                      │
│                                        │
│ ⚙️  Authentication          ← Click   │
│    ├─ Users                            │
│    ├─ Sign-in method                   │
│    └─ Settings              ← Click   │
│        │                               │
│        └─ Authorized domains           │
│           ├─ ✅ localhost              │
│           ├─ ✅ 127.0.0.1              │
│           └─ [Add domain]  ← Click    │
│                                        │
│  Type: localhost                       │
│  Click: Add                            │
└────────────────────────────────────────┘
```

---

## ✅ That's It!

**Time**: 30 seconds  
**Fix**: Add `localhost` to authorized domains  
**Result**: Google Sign-In works! 🎉

---

## 🔄 Alternative: Use Email Login

While you fix this, you can use:

**Email/Password login** (works without domain setup)

---

## 📋 Checklist:

- [ ] Open Firebase Console
- [ ] Go to Authentication → Settings
- [ ] Find "Authorized domains"
- [ ] Click "Add domain"
- [ ] Type: `localhost`
- [ ] Click Add
- [ ] Refresh your app
- [ ] Try Google Sign-In
- [ ] ✅ Works!

---

**Quick Link**: https://console.firebase.google.com/project/smartstep-iot/authentication/settings

Just add `localhost` and you're done! 🚀

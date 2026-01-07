# 🔧 Fix Google Login Error - SMARTSTEP

## ❌ Error:
```
FirebaseError: Firebase: Error (auth/unauthorized-domain).
```

## ✅ Solution: Add Your Domain to Firebase

### Step-by-Step Fix:

---

## 1️⃣ Go to Firebase Console

Open: https://console.firebase.google.com/

---

## 2️⃣ Select Your Project

Click on: **smartstep-iot**

---

## 3️⃣ Go to Authentication Settings

1. Click **"Authentication"** in the left sidebar
2. Click **"Settings"** tab at the top
3. Scroll down to **"Authorized domains"** section

---

## 4️⃣ Add Your Domain

Click **"Add domain"** button and add these:

### For Local Development (Vite):
```
localhost
```

### If that doesn't work, also add:
```
127.0.0.1
```

### For Production (after deployment):
```
your-app.web.app
your-custom-domain.com
```

---

## 📸 Visual Guide:

```
Firebase Console
├── Authentication
│   ├── Sign-in method
│   └── Settings ← Click here!
│       └── Authorized domains
│           ├── ✅ localhost (already there usually)
│           ├── ✅ 127.0.0.1 (add this)
│           ├── ✅ smartstep-iot.firebaseapp.com
│           └── ✅ smartstep-iot.web.app
│
└── Click "Add domain" to add more
```

---

## 5️⃣ Save and Test

1. Click **"Add domain"** after entering each domain
2. Wait a few seconds for changes to propagate
3. Refresh your web app
4. Try Google Sign-In again

---

## ✅ Expected Result:

After adding the domains, Google Sign-In should work:

```
Before:
❌ FirebaseError: auth/unauthorized-domain

After:
✅ Google Sign-In popup opens
✅ Select Google account
✅ Successfully logged in!
```

---

## 🔍 Common Issues:

### Issue 1: Still Getting Error After Adding Domain

**Solution**:
- Wait 1-2 minutes for Firebase to update
- Hard refresh browser: `Ctrl + Shift + R` (Windows/Linux) or `Cmd + Shift + R` (Mac)
- Clear browser cache
- Try incognito/private browsing mode

### Issue 2: Different Port Number

If you're running on a different port (e.g., localhost:5174):

**Solution**:
- Add just `localhost` (it covers all ports)
- Or add specific: `localhost:5174`

### Issue 3: Using IP Address

If accessing via IP (e.g., 192.168.1.100):

**Solution**:
- Add that IP to authorized domains
- Example: `192.168.1.100`

---

## 📋 Authorized Domains Checklist

Make sure these are added:

- [ ] `localhost` (for local development)
- [ ] `127.0.0.1` (alternative localhost)
- [ ] `smartstep-iot.firebaseapp.com` (Firebase hosting)
- [ ] `smartstep-iot.web.app` (Firebase hosting alternative)
- [ ] Your custom domain (if you have one)

---

## 🎯 Quick Fix Summary

1. **Firebase Console** → **Authentication** → **Settings**
2. Scroll to **"Authorized domains"**
3. Click **"Add domain"**
4. Type: `localhost`
5. Click **Add**
6. Refresh your app
7. Try Google Sign-In again ✅

---

## 🔐 Why This Happens

Firebase requires domain authorization for security:

- ✅ Prevents unauthorized websites from using your Firebase project
- ✅ Protects your users from phishing attacks
- ✅ Ensures only your domains can authenticate users

By default, Firebase includes:
- `localhost`
- Your Firebase hosting domains

But sometimes `localhost` needs to be manually added.

---

## 📱 Alternative: Use Email Login Instead

If Google Sign-In is urgent and you need to test now:

**Use Email/Password login** (already working!):
```
Email: test@example.com
Password: your-password
```

Email login doesn't require domain authorization and should work immediately.

---

## ✅ Verification

After adding domains, you should see in Firebase Console:

```
Authorized domains:
✅ localhost
✅ 127.0.0.1
✅ smartstep-iot.firebaseapp.com
✅ smartstep-iot.web.app
```

---

## 🚀 Test Google Sign-In

1. Go to: http://localhost:5173/
2. Click **"Continue with Google"**
3. Select your Google account
4. **Should work now!** ✅

---

## 📞 Still Having Issues?

### Check Browser Console (F12):

**If you see**:
```
❌ auth/unauthorized-domain
```
→ Domain not added correctly in Firebase

**If you see**:
```
❌ auth/popup-blocked
```
→ Browser blocked popup, allow popups for localhost

**If you see**:
```
❌ auth/popup-closed-by-user
```
→ User closed popup before completing sign-in

**If you see**:
```
✅ User signed in successfully
```
→ It's working! 🎉

---

## 🎉 Done!

After adding `localhost` to authorized domains:

- ✅ Google Sign-In works
- ✅ Email/Password login works
- ✅ Dashboard displays data
- ✅ Real-time updates working

**Your SMARTSTEP app is fully functional!** 🚀

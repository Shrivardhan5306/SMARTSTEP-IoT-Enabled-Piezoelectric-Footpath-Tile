# 🧪 Testing Guide - SMARTSTEP IoT App

Quick guide to test your SMARTSTEP app and verify everything is working correctly.

---

## 🚀 Quick Start Test (5 minutes)

### Step 1: Start the App
```bash
npm install
npm run dev
```

**Expected:** App opens at `http://localhost:5173` with splash screen

---

### Step 2: Test Registration ✅

1. Wait for splash screen to finish (3 seconds)
2. You should see the **Login Screen**
3. Click **"Create one"** link at the bottom
4. Fill in the registration form:
   - **Name:** Test User
   - **Email:** test@example.com
   - **Password:** Password123!
   - **Confirm Password:** Password123!
5. Click **"Create Account"**

**Expected Results:**
- ✅ Green success message appears
- ✅ Automatically redirected to dashboard after 1 second
- ✅ No Google Sign-In button visible (feature is disabled)
- ❌ No Firebase errors in console

---

### Step 3: Test Dashboard 📊

After successful registration, you should see:

**Dashboard Screen with:**
- ✅ Welcome message with your name
- ✅ Three metric cards showing:
  - Steps: 1,234
  - Battery: 3.7V
  - Energy: 2.45 Wh
- ✅ Live data section with animated pulse
- ✅ Recent activity list
- ✅ Quick actions buttons
- ✅ Bottom navigation bar

**Test Navigation:**
Click each icon in the bottom navigation to verify all screens load

---

### Step 4: Test Analytics 📈

1. Click **"Analytics"** in bottom navigation
2. Verify you see:
   - ✅ Three interactive charts (Energy, Steps, Voltage)
   - ✅ Time period selector (24h, 7d, 30d, All)
   - ✅ Summary statistics cards
   - ✅ Charts respond to period changes

---

### Step 5: Test Control 🎮

1. Click **"Control"** in bottom navigation
2. Verify you see:
   - ✅ LED status card
   - ✅ Toggle switch for LED control
   - ✅ System status section
3. **Test LED Toggle:**
   - Click the toggle switch
   - ✅ Should see confirmation toast
   - ✅ Status should update
   - ✅ Toggle back to test both states

---

### Step 6: Test Settings ⚙️

1. Click **"Settings"** in bottom navigation
2. Verify you see:
   - ✅ User profile section with your name and email
   - ✅ Avatar (initials)
   - ✅ App settings toggles
   - ✅ Device information
   - ✅ Sign Out button
3. **Test Sign Out:**
   - Click "Sign Out"
   - ✅ Should return to login screen
   - ❌ Should not show any errors

---

### Step 7: Test Login 🔐

1. After signing out, you should see the **Login Screen**
2. Fill in credentials:
   - **Email:** test@example.com
   - **Password:** Password123!
3. Click **"Sign In"**

**Expected Results:**
- ✅ Green success message
- ✅ Redirected to dashboard
- ✅ Your data is still there
- ❌ No errors

---

## ✅ Success Checklist

After completing all tests, verify:

- [x] No Firebase authentication errors
- [x] No Google Sign-In errors
- [x] Registration works smoothly
- [x] Login works correctly
- [x] All 4 screens load properly
- [x] Navigation works between screens
- [x] Charts render without errors
- [x] LED toggle sends commands
- [x] Settings display user info
- [x] Sign out works
- [x] Can log back in
- [x] **No console errors**

---

## 🐛 Common Issues & Solutions

### Issue: "Cannot find module 'firebase'"
**Solution:**
```bash
npm install firebase
```

### Issue: White screen / blank page
**Solution:**
1. Check browser console for errors
2. Verify all dependencies installed: `npm install`
3. Clear browser cache and reload

### Issue: Charts not displaying
**Solution:**
```bash
npm install recharts
```

### Issue: Icons not showing
**Solution:**
```bash
npm install lucide-react
```

---

## 🎯 Advanced Testing

### Test Form Validation

**Registration Form:**
- Try empty fields → Should show error
- Try invalid email → Should show error
- Try password mismatch → Should show error
- Try weak password → Should show error
- Try valid form → Should succeed

**Login Form:**
- Try empty fields → Should show error
- Try invalid email format → Should show error
- Try wrong password → Should show "Invalid email or password"
- Try correct credentials → Should succeed

### Test Responsive Design

1. Open browser DevTools (F12)
2. Toggle device toolbar (Ctrl+Shift+M)
3. Test these viewports:
   - Mobile: 375x667 (iPhone SE)
   - Tablet: 768x1024 (iPad)
   - Desktop: 1920x1080

**Expected:** All screens should be readable and functional on all sizes

### Test Real-time Updates (If ESP32 Connected)

1. Connect ESP32 hardware
2. View dashboard
3. Press the energy harvesting tile
4. **Expected:**
   - Step count increases
   - Energy value updates
   - Voltage shows current level
   - Data appears in real-time

---

## 🔬 Developer Testing

### Check Browser Console

Open DevTools Console and verify:

**Expected Messages:**
```
✅ SMARTSTEP Firebase initialized successfully!
🌐 Connected to Database URL: https://smartstep-iot-default-rtdb...
```

**No Errors:**
- ❌ No "auth/configuration-not-found"
- ❌ No "Firebase: Error"
- ❌ No React errors
- ❌ No 404s for resources

### Check Network Tab

Open DevTools Network tab and verify:
- Firebase API calls succeed (200 status)
- No failed requests (404, 500)
- WebSocket connection established for real-time data

### Check Application Tab

Open DevTools Application tab:
- **Local Storage:** Should see Firebase auth tokens
- **Session Storage:** No errors stored

---

## 🧪 Feature Flag Testing

### Test Google Sign-In (Optional)

**Current State:** Disabled

**To Test:**
1. Enable Google Sign-In in Firebase Console
2. Open `/config/features.ts`
3. Change `GOOGLE_SIGN_IN_ENABLED: false` to `true`
4. Refresh app
5. **Expected:**
   - "Or continue with" divider appears
   - "Sign in with Google" button appears
   - Clicking button opens Google popup
   - Can sign in with Google account

**To Disable Again:**
1. Change back to `false`
2. Refresh app
3. **Expected:** Google button disappears

---

## 📊 Performance Testing

### Load Time Test
1. Clear browser cache
2. Hard reload (Ctrl+Shift+R)
3. **Expected:** App loads within 2-3 seconds

### Navigation Speed Test
1. Click between screens rapidly
2. **Expected:** Instant transitions, no lag

### Chart Rendering Test
1. Go to Analytics screen
2. Switch between time periods quickly
3. **Expected:** Charts update smoothly, no freezing

---

## 🔒 Security Testing

### Authentication Test
1. Try accessing dashboard without logging in
2. **Expected:** Should redirect to login screen

### Session Persistence Test
1. Log in
2. Close browser
3. Open browser again
4. Navigate to app URL
5. **Expected:** Should still be logged in

### Logout Test
1. Sign out
2. Press browser back button
3. **Expected:** Should stay on login screen, not return to dashboard

---

## ✨ Final Verification

Run this quick command to verify project structure:

```bash
# Check all key files exist
ls -la App.tsx
ls -la components/login-screen.tsx
ls -la components/register-screen.tsx
ls -la components/dashboard-screen.tsx
ls -la config/firebase.ts
ls -la config/features.ts
```

**All files should exist!**

---

## 🎉 Test Results Summary

After completing all tests, your app should:

| Test Category | Status | Notes |
|---------------|--------|-------|
| Registration | ✅ PASS | Email/password works |
| Login | ✅ PASS | Authentication successful |
| Dashboard | ✅ PASS | All metrics display |
| Analytics | ✅ PASS | Charts render correctly |
| Control | ✅ PASS | LED toggle works |
| Settings | ✅ PASS | Profile displays |
| Navigation | ✅ PASS | All screens accessible |
| Logout | ✅ PASS | Clean sign out |
| Responsive | ✅ PASS | Mobile-friendly |
| No Errors | ✅ PASS | Console is clean |
| Google Sign-In | ⏸️ DISABLED | Feature flag off |

---

## 📝 Test Report Template

Copy this to document your testing:

```
SMARTSTEP IoT App - Test Report
Date: _______________
Tester: _______________

Registration:        [ ] PASS  [ ] FAIL
Login:              [ ] PASS  [ ] FAIL
Dashboard:          [ ] PASS  [ ] FAIL
Analytics:          [ ] PASS  [ ] FAIL
Control:            [ ] PASS  [ ] FAIL
Settings:           [ ] PASS  [ ] FAIL
Sign Out:           [ ] PASS  [ ] FAIL
No Console Errors:  [ ] PASS  [ ] FAIL
Responsive Design:  [ ] PASS  [ ] FAIL

Issues Found:
1. _______________________________________________
2. _______________________________________________
3. _______________________________________________

Notes:
_______________________________________________
_______________________________________________
_______________________________________________
```

---

**Happy Testing! 🚀**

If all tests pass, your SMARTSTEP app is production-ready!

---

*Testing Guide v1.0*
*Last Updated: November 28, 2025*

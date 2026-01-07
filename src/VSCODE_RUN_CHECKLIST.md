# ✅ VS Code Run Checklist - SMARTSTEP

Use this checklist to ensure everything is set up correctly before running `npm run dev`.

## Pre-Flight Checklist

### 1. System Requirements ✓

- [ ] Node.js v18+ installed (`node --version`)
- [ ] npm installed (`npm --version`)
- [ ] VS Code installed
- [ ] Project folder opened in VS Code

### 2. Dependencies ✓

```bash
# Install all dependencies
npm install
```

- [ ] `node_modules` folder exists
- [ ] No installation errors
- [ ] All packages installed successfully

### 3. Firebase Configuration ✓

Check `/config/firebase.ts`:

- [ ] `apiKey` is set (not "YOUR_API_KEY")
- [ ] `authDomain` is correct
- [ ] `databaseURL` is set
- [ ] `projectId` matches your Firebase project
- [ ] Console shows: "✅ SMARTSTEP Firebase initialized successfully!"

### 4. File Structure ✓

Verify these files exist:

- [ ] `/App.tsx` - Main app component
- [ ] `/main.tsx` - Entry point
- [ ] `/index.html` - HTML template
- [ ] `/vite.config.ts` - Vite configuration
- [ ] `/tsconfig.json` - TypeScript config
- [ ] `/package.json` - Dependencies
- [ ] `/styles/globals.css` - Global styles

### 5. Component Files ✓

Check that all screen components exist in `/components/`:

- [ ] `splash-screen.tsx`
- [ ] `login-screen.tsx`
- [ ] `register-screen.tsx`
- [ ] `dashboard-screen.tsx`
- [ ] `analytics-screen.tsx`
- [ ] `control-screen.tsx`
- [ ] `settings-screen.tsx`
- [ ] `bottom-navigation.tsx`

### 6. Service Files ✓

Check that service files exist in `/services/`:

- [ ] `firebase-api.ts` - Authentication service
- [ ] `firebase-iot.ts` - IoT data service

### 7. UI Components ✓

Verify shadcn/ui components in `/components/ui/`:

- [ ] `button.tsx`
- [ ] `card.tsx`
- [ ] `input.tsx`
- [ ] `switch.tsx`
- [ ] Other UI components as needed

## Running the Project

### Step 1: Open Terminal in VS Code

- Press `` Ctrl + ` `` or go to `View > Terminal`
- Make sure you're in the project root directory

### Step 2: Start Development Server

```bash
npm run dev
```

### Step 3: Expected Output

You should see something like:

```
  VITE v6.0.3  ready in 450 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

### Step 4: Open Browser

- [ ] Browser automatically opens to `http://localhost:5173/`
- [ ] Or manually navigate to `http://localhost:5173/`

## Verification Steps

### Visual Verification ✓

When the app loads, you should see:

**1. Splash Screen (3 seconds)**
- [ ] Green to blue gradient background
- [ ] White circle with green Zap icon
- [ ] "SMARTSTEP" title in white
- [ ] "Energy Harvesting Tile with Wireless Monitoring" subtitle
- [ ] Loading spinner at bottom
- [ ] Smooth fade-in animation

**2. Login Screen**
- [ ] "Welcome Back" title
- [ ] Email input field
- [ ] Password input field
- [ ] "Sign In" button (green)
- [ ] "Sign in with Google" button
- [ ] "Don't have an account? Sign up" link
- [ ] White card on gray background

**3. Dashboard Screen (after login)**
- [ ] Header with "Dashboard" title and refresh button
- [ ] Four metric cards:
  - Steps Today (with Footprints icon)
  - Battery Voltage (with Battery icon)
  - Energy Generated (with Zap icon)
  - Device Status (with Circle icon)
- [ ] "Today's Energy Generation" chart
- [ ] Bottom navigation bar (green accents)

### Console Verification ✓

Open browser DevTools (F12) and check Console:

**Should See:**
- [ ] ✅ SMARTSTEP Firebase initialized successfully!
- [ ] 🌐 Connected to Database URL: ...
- [ ] No red errors (warnings are okay)

**Should NOT See:**
- [ ] ❌ Module not found errors
- [ ] ❌ Firebase configuration errors
- [ ] ❌ Import errors
- [ ] ❌ TypeScript compilation errors

### Network Verification ✓

In DevTools Network tab:

- [ ] `main.tsx` loads successfully
- [ ] All CSS files load
- [ ] Firebase SDK loads
- [ ] No 404 errors

## Troubleshooting

### Issue: Port Already in Use

```bash
# On Windows
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# On Mac/Linux
lsof -ti:5173 | xargs kill -9
```

### Issue: Module Not Found

```bash
# Clear and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Issue: Styles Not Loading

```bash
# Restart dev server
# Press Ctrl+C, then:
npm run dev
```

### Issue: TypeScript Errors

```bash
# Check for errors
npx tsc --noEmit

# Restart VS Code's TypeScript server
# Ctrl+Shift+P > "TypeScript: Restart TS Server"
```

### Issue: Firebase Not Connecting

1. Check `/config/firebase.ts` has correct credentials
2. Verify Firebase project is active
3. Check browser console for specific errors
4. Ensure internet connection is working

### Issue: White/Blank Screen

1. Check browser console for errors
2. Verify all components are exported correctly
3. Check `/App.tsx` imports
4. Clear browser cache (Ctrl+Shift+Delete)
5. Try hard refresh (Ctrl+F5)

## Design Verification

### Colors ✓

Verify the color scheme matches SMARTSTEP brand:

- [ ] Primary Green: `#28a745` (buttons, accents)
- [ ] Primary Blue: `#007bff` (links, secondary accents)
- [ ] Background: White/Light Gray
- [ ] Splash: Green → Teal → Blue gradient
- [ ] Cards: White with soft shadows
- [ ] Text: Dark gray on light backgrounds

### Typography ✓

- [ ] Clean, modern sans-serif font
- [ ] Good contrast and readability
- [ ] Proper heading hierarchy
- [ ] Consistent spacing

### Layout ✓

- [ ] Mobile-first responsive design
- [ ] Max width container (centered on desktop)
- [ ] Proper padding and margins
- [ ] Rounded corners on cards
- [ ] Smooth shadows

### Animations ✓

- [ ] Splash screen fade-in
- [ ] Loading spinner rotation
- [ ] Button hover effects
- [ ] Card hover lift
- [ ] Bottom nav active state

## Firebase Integration

### Authentication ✓

- [ ] Email/password registration works
- [ ] Email/password login works
- [ ] Google Sign-In works (if configured)
- [ ] Logout functionality works
- [ ] Auth state persists on refresh

### Realtime Database ✓

- [ ] Dashboard loads data
- [ ] Data updates in real-time
- [ ] Charts display correctly
- [ ] Refresh button works

## Performance Checks

### Load Time ✓

- [ ] Initial page load < 2 seconds
- [ ] Splash screen displays immediately
- [ ] No layout shift
- [ ] Smooth transitions

### Responsiveness ✓

Test different screen sizes:
- [ ] Mobile (375px)
- [ ] Tablet (768px)
- [ ] Desktop (1920px)

## Final Checklist

Before considering the setup complete:

- [ ] `npm run dev` starts without errors
- [ ] App opens in browser automatically
- [ ] Splash screen appears and transitions
- [ ] Login screen is visible and styled correctly
- [ ] Can create account and login
- [ ] Dashboard loads with proper styling
- [ ] All 4 screens accessible via bottom nav
- [ ] Firebase connection successful
- [ ] No console errors
- [ ] Design matches SMARTSTEP specifications

## Success Criteria

✅ **Project is ready when:**

1. Development server runs without errors
2. All screens load and display correctly
3. Colors match SMARTSTEP brand (#28a745 green, #007bff blue)
4. Firebase authentication works
5. Dashboard shows IoT data (even if mock data)
6. Bottom navigation works
7. No critical errors in console
8. Design is responsive

## Need Help?

If any items in this checklist fail:

1. **Check Documentation:**
   - VSCODE_SETUP_GUIDE.md
   - TROUBLESHOOTING.md
   - FIREBASE_SETUP_GUIDE.md

2. **Common Commands:**
   ```bash
   npm install          # Install dependencies
   npm run dev          # Start dev server
   npm run build        # Build for production
   npm run preview      # Preview production build
   ```

3. **Clean Slate:**
   ```bash
   # Complete reset
   rm -rf node_modules package-lock.json dist
   npm install
   npm run dev
   ```

---

**Once all items are checked, you're ready to develop! 🚀**

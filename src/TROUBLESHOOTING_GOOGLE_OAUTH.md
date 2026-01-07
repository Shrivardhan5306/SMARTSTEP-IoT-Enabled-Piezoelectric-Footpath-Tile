# Google OAuth Troubleshooting for SMARTSTEP

## Error: FedCM (Federated Credential Management) Warnings

These warnings indicate that Google is transitioning to FedCM for better security. The errors you're seeing are:

1. **"identity-credentials-get feature is not enabled"** - Missing Permissions-Policy header
2. **"FedCM becomes mandatory"** - Using deprecated methods

### ✅ FIXED: The app now includes proper FedCM support with:
- Permissions-Policy meta tag in the frontend
- Permissions-Policy header in the backend
- Updated Google Sign-In implementation
- Proper CSP (Content Security Policy) headers

These are just informational warnings and won't prevent Google Sign-In from working. The app will work both now and when FedCM becomes mandatory.

---

## Error: "redirect_uri_mismatch"

This error occurs when the redirect URIs in your Google Cloud Console don't match what your application is trying to use.

### Step-by-Step Fix:

#### 1. Go to Google Cloud Console
- Visit: https://console.cloud.google.com/apis/credentials
- Select your project
- Click on your OAuth 2.0 Client ID

#### 2. Add ALL These URLs to "Authorized JavaScript origins":
```
http://localhost:3000
http://localhost:5173  
http://127.0.0.1:3000
http://127.0.0.1:5173
```

#### 3. Add ALL These URLs to "Authorized redirect URIs":
```
http://localhost:3000
http://localhost:5173
http://127.0.0.1:3000
http://127.0.0.1:5173
http://localhost:3000/auth/callback
http://localhost:5173/auth/callback
http://127.0.0.1:3000/auth/callback
http://127.0.0.1:5173/auth/callback
```

#### 4. Important Notes:
- ❌ **NO trailing slashes** (http://localhost:3000/ is WRONG)
- ✅ **Exact URLs only** (http://localhost:3000 is CORRECT)
- ⏰ **Wait 5-10 minutes** after saving for Google to propagate changes
- 🔄 **Try both localhost and 127.0.0.1** (some systems prefer one over the other)

#### 5. If Still Not Working:

**Check Your Current URL:**
1. Open your browser developer tools (F12)
2. Go to Console tab
3. Type: `window.location.origin`
4. Add this EXACT URL to both sections in Google Cloud Console

**Common Issues:**
- Using `https://` instead of `http://` for local development
- Port numbers not matching (3000 vs 5173 vs other)
- Having trailing slashes in the URLs
- Not waiting long enough for Google's changes to take effect

### Alternative Quick Fix:

If you're still having issues, try this simplified setup:

#### In Google Cloud Console, set:

**Authorized JavaScript origins:**
```
http://localhost:3000
http://127.0.0.1:3000
```

**Authorized redirect URIs:**
```
http://localhost:3000
http://127.0.0.1:3000
```

Then test again in 5-10 minutes.

### Error Messages and Solutions:

#### "Access blocked: SmartStep: IOT Enabled Piezoelectric Footpath's request is invalid"
- This means your app name in Google Cloud Console is too long or has special characters
- Go to OAuth consent screen and use a shorter, simpler name like "SMARTSTEP"

#### "Error 400: redirect_uri_mismatch" 
- Follow the steps above to add all necessary URLs

#### "Error 403: access_denied"
- Check if your Google account has permission to access the app
- If using a Google Workspace account, check admin restrictions

#### Google sign-in popup blocked
- Allow popups for your domain in browser settings
- Try in incognito/private browsing mode
- Disable popup blockers temporarily

### Testing Steps:

1. ✅ Save changes in Google Cloud Console
2. ⏰ Wait 10 minutes for propagation  
3. 🔄 Clear browser cache and cookies
4. 🆕 Try in incognito/private browsing window
5. 🖱️ Click Google sign-in button
6. ✅ Should work without redirect_uri_mismatch error

### Production Setup:

When deploying to production, add your production domain:

**Example for deployed app:**
```
https://yourdomain.com
https://www.yourdomain.com
```

### Need More Help?

1. Check browser console for detailed error messages
2. Verify your Client ID is correctly set in `/services/api.ts`
3. Ensure backend `.env` has the same Client ID
4. Test with a fresh browser session
5. Try both Chrome and Firefox to rule out browser-specific issues

### Contact Support:

If you're still having issues after following this guide:
1. Note the exact error message
2. Check what URL shows in browser address bar when error occurs
3. Verify all URLs in Google Cloud Console match exactly
4. Wait at least 10 minutes after making changes before testing again
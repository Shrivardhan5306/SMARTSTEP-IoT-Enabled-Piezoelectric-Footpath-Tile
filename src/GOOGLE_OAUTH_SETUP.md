# Google OAuth Setup for SMARTSTEP

This guide helps you set up Google OAuth authentication for your SMARTSTEP IoT monitoring app.

## Prerequisites

1. A Google Cloud Platform account
2. A running MySQL backend (see backend-setup/README.md)

## Step 1: Create Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Name it something like "SMARTSTEP IoT App"

## Step 2: Enable Google+ API

1. Go to **APIs & Services** > **Library**
2. Search for "Google+ API" and enable it
3. Also enable "Google Identity API" if available

## Step 3: Create OAuth Credentials

1. Go to **APIs & Services** > **Credentials**
2. Click **+ CREATE CREDENTIALS** > **OAuth client ID**
3. Choose **Web application**
4. Name it "SMARTSTEP Web Client"

### Configure Authorized URLs

**Authorized JavaScript origins:**
```
http://localhost:3000
http://localhost:5173
http://127.0.0.1:3000
http://127.0.0.1:5173
```

**Authorized redirect URIs:**
```
http://localhost:3000/auth/callback
http://localhost:5173/auth/callback
http://127.0.0.1:3000/auth/callback
http://127.0.0.1:5173/auth/callback
http://localhost:3000
http://localhost:5173
http://127.0.0.1:3000
http://127.0.0.1:5173
```

**IMPORTANT: Fix for "redirect_uri_mismatch" Error**

If you see this error, you need to:
1. Go to your Google Cloud Console > APIs & Services > Credentials
2. Click on your OAuth 2.0 Client ID
3. Add ALL of these URLs to both "Authorized JavaScript origins" AND "Authorized redirect URIs"
4. Make sure there are no trailing slashes
5. Wait 5-10 minutes for Google's changes to propagate

## Step 4: Get Your Client ID

1. After creating the OAuth client, copy your **Client ID**
2. It looks like: `123456789-abcdefg.apps.googleusercontent.com`

## Step 5: Configure Frontend

1. Open `/services/api.ts`
2. Find this line:
   ```typescript
   private static readonly CLIENT_ID = 'YOUR_GOOGLE_CLIENT_ID_HERE.apps.googleusercontent.com';
   ```
3. Replace `YOUR_GOOGLE_CLIENT_ID_HERE` with your actual Client ID:
   ```typescript
   private static readonly CLIENT_ID = '123456789-abcdefg.apps.googleusercontent.com';
   ```

## Step 6: Configure Backend

1. Open `/backend-setup/.env`
2. Add your Google Client ID:
   ```
   GOOGLE_CLIENT_ID=123456789-abcdefg.apps.googleusercontent.com
   ```

## Step 7: Update Database

1. Run the updated database setup script:
   ```bash
   cd backend-setup
   mysql -u root -p < utils/database-setup.sql
   ```

2. This creates the separate `google_users` table for Google OAuth users

## Step 8: Test Google Login

1. Start your backend server:
   ```bash
   cd backend-setup
   npm start
   ```

2. Start your frontend development server
3. Try logging in with Google - the button should now be enabled

## Database Structure

The app now uses two separate user tables:

### Regular Users (`users` table)
- Email/password authentication
- Required password field
- Can change password in settings

### Google Users (`google_users` table)  
- Google OAuth authentication only
- No password field
- Cannot set password (managed by Google)

## Device Association

IoT devices can be associated with either user type:
- `user_type` field in devices table: 'regular' or 'google'
- `user_id` points to the appropriate user table based on `user_type`

## Troubleshooting

### "Google OAuth not configured" message
- Check that your Client ID is properly set in `/services/api.ts`
- Make sure the Client ID ends with `.apps.googleusercontent.com`

### "Invalid Google token" error
- Check that GOOGLE_CLIENT_ID is set in backend `.env` file
- Make sure the same Client ID is used in both frontend and backend

### CORS errors
- Add your frontend URL to "Authorized JavaScript origins" in Google Cloud Console
- Make sure no trailing slashes in the URLs

### Google sign-in popup blocked
- Allow popups for your domain in browser settings
- Try disabling popup blockers temporarily

## Security Notes

1. **Never commit your Client ID to public repositories** if it contains sensitive data
2. Use environment variables for production deployments
3. Regularly rotate your Client Secret (not used in this frontend-only setup)
4. Set up proper domain restrictions in Google Cloud Console for production

## Production Deployment

For production:

1. Update authorized origins in Google Cloud Console
2. Use environment variables:
   ```bash
   export GOOGLE_CLIENT_ID=your-production-client-id
   ```
3. Update both frontend and backend configurations

## Support

If you encounter issues:
1. Check the browser console for detailed error messages
2. Verify all URLs match exactly in Google Cloud Console
3. Test with a fresh incognito browser window
4. Check the backend logs for authentication errors

The Google OAuth integration creates a seamless experience where users can choose between:
- Traditional email/password authentication (stored in `users` table)
- Google OAuth authentication (stored in `google_users` table)

Both authentication methods provide full access to the SMARTSTEP IoT monitoring features.
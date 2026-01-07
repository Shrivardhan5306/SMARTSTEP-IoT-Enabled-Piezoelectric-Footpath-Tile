# SMARTSTEP Complete Setup Checklist ✅

Quick reference guide to get your SMARTSTEP IoT monitoring app running.

---

## 📋 Prerequisites

- [ ] Node.js 16+ installed
- [ ] MySQL 8.0+ installed and running
- [ ] Google Cloud Console account
- [ ] Text editor / IDE

---

## 🗄️ MySQL Database Setup

### Option A: Automated Setup (Recommended)

**Windows:**
```bash
cd backend-setup
setup-database.bat
```

**Linux/Mac:**
```bash
cd backend-setup
chmod +x setup-database.sh
./setup-database.sh
```

### Option B: Manual Setup

```bash
mysql -u root -p < backend-setup/utils/database-setup.sql
```

### ✅ Verify Database Created
- Database: `smartstepdb`
- Tables: `users`, `google_users`, `devices`, `sensor_data`, `led_settings`, `daily_analytics`
- Test users created with password: `password123`

---

## 🔐 Google OAuth Setup

### Step 1: Create OAuth Credentials

1. Go to [Google Cloud Console](https://console.cloud.google.com/apis/credentials)
2. Create new project or select existing one
3. Go to **APIs & Services** > **Credentials**
4. Click **+ CREATE CREDENTIALS** > **OAuth client ID**
5. Choose **Web application**

### Step 2: Configure Authorized URLs

**Authorized JavaScript origins:**
```
http://localhost:3000
http://localhost:5173
http://127.0.0.1:3000
http://127.0.0.1:5173
```

**Authorized redirect URIs:**
```
http://localhost:3000
http://localhost:5173
http://127.0.0.1:3000
http://127.0.0.1:5173
```

⚠️ **IMPORTANT:** 
- No trailing slashes!
- Wait 5-10 minutes after saving
- Include both `localhost` and `127.0.0.1`

### Step 3: Get Your Client ID

Copy your Client ID (format: `xxxxx-xxxxx.apps.googleusercontent.com`)

---

## ⚙️ Backend Configuration

### 1. Install Dependencies

```bash
cd backend-setup
npm install
```

### 2. Configure .env File

Create/edit `backend-setup/.env`:

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=Shree@536
DB_NAME=smartstepdb

# Server Configuration
PORT=3001
NODE_ENV=development

# JWT Secret (change this to a random string)
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Google OAuth
GOOGLE_CLIENT_ID=496234433200-v1fu6o73r33ab8dnthn8a6juqbmj4oer.apps.googleusercontent.com

# CORS Origins
CORS_ORIGINS=http://localhost:3000,http://localhost:5173,http://127.0.0.1:3000,http://127.0.0.1:5173
```

### 3. Start Backend Server

**Windows:**
```bash
start-backend.bat
```

**Linux/Mac:**
```bash
chmod +x start-backend.sh
./start-backend.sh
```

**Or manually:**
```bash
npm start
```

### ✅ Verify Backend Running
- Server should start on port 3001
- Visit: http://localhost:3001/api/health
- Should return: `{"status":"OK",...}`

---

## 🎨 Frontend Configuration

### 1. Install Dependencies (if needed)

Frontend dependencies are auto-installed by the platform.

### 2. Verify Google Client ID

Check that `/services/api.ts` has your Client ID:
```typescript
private static readonly CLIENT_ID = '496234433200-v1fu6o73r33ab8dnthn8a6juqbmj4oer.apps.googleusercontent.com';
```

### 3. Start Frontend

The frontend is already running in your current environment.

---

## 🧪 Testing

### Test Email/Password Login

1. Open the app
2. Use one of these test accounts:
   - Email: `admin@smartstep.com` | Password: `password123`
   - Email: `user@smartstep.com` | Password: `password123`
   - Email: `demo@smartstep.com` | Password: `password123`

### Test Google OAuth Login

1. Click "Continue with Google" button
2. Select your Google account
3. Allow permissions
4. Should redirect to dashboard

### Test IoT Features

1. Go to Dashboard tab - see IoT data
2. Go to Analytics tab - view charts
3. Go to Control tab - test LED controls
4. Go to Settings tab - update profile

---

## 🔧 Troubleshooting

### ❌ Database Connection Error

**Problem:** Backend can't connect to MySQL

**Solutions:**
- [ ] Verify MySQL is running: `mysql -u root -p`
- [ ] Check credentials in `.env` file
- [ ] Verify database exists: `SHOW DATABASES;`
- [ ] Check firewall isn't blocking port 3306

### ❌ Google OAuth: "redirect_uri_mismatch"

**Problem:** URLs don't match in Google Cloud Console

**Solutions:**
- [ ] Add ALL URLs (localhost AND 127.0.0.1)
- [ ] Remove trailing slashes
- [ ] Wait 5-10 minutes for changes to propagate
- [ ] Clear browser cache
- [ ] Try incognito mode

### ❌ FedCM Warnings in Console

**Problem:** See "identity-credentials-get" errors

**Status:** ✅ **FIXED** - These are just informational warnings

**What we did:**
- Added Permissions-Policy header (frontend & backend)
- Enabled FedCM in Google Sign-In
- Updated CSP headers

**Result:** Sign-in works perfectly, app is future-proof!

### ❌ CORS Errors

**Problem:** Frontend can't connect to backend

**Solutions:**
- [ ] Verify backend is running on port 3001
- [ ] Check `CORS_ORIGINS` in `.env`
- [ ] Ensure frontend URL matches CORS origins
- [ ] Restart backend after changing `.env`

### ❌ JWT Token Errors

**Problem:** "Invalid token" or "Token expired"

**Solutions:**
- [ ] Clear localStorage in browser
- [ ] Log out and log back in
- [ ] Check `JWT_SECRET` is set in `.env`
- [ ] Verify backend is using same secret

---

## 📱 ESP32 Device Setup

### Configure Your ESP32 Tiles

Update your ESP32 code to send data to:

**Base URL:** `http://YOUR_SERVER_IP:3001/api/iot`

**Endpoints:**
- POST `/data` - Send sensor data
- GET `/devices` - List devices
- POST `/devices` - Register new device
- PUT `/led/:deviceId` - Update LED settings

**Example Data Payload:**
```json
{
  "device_id": "ESP32-TILE-001",
  "step_count": 124,
  "battery_voltage": 3.84,
  "energy_generated": 21.456,
  "temperature": 24.1,
  "pressure": 198.4
}
```

See `/backend-setup/routes/iot.js` for complete API documentation.

---

## 🚀 Production Deployment

### Frontend

1. Update API base URL in `/services/api.ts`:
   ```typescript
   const API_BASE_URL = 'https://api.yourdomain.com/api';
   ```

2. Update Google OAuth redirect URIs in Google Cloud Console:
   ```
   https://yourdomain.com
   https://www.yourdomain.com
   ```

3. Build and deploy frontend

### Backend

1. Update `.env` for production:
   ```env
   NODE_ENV=production
   DB_HOST=your-production-db-host
   CORS_ORIGINS=https://yourdomain.com,https://www.yourdomain.com
   ```

2. Use a strong JWT secret
3. Set up SSL/TLS certificates
4. Use a process manager (PM2, systemd)
5. Set up reverse proxy (nginx, Apache)

---

## 📚 Documentation Files

- **`QUICK_START.md`** - Fast setup guide
- **`GOOGLE_OAUTH_SETUP.md`** - Detailed OAuth instructions
- **`TROUBLESHOOTING_GOOGLE_OAUTH.md`** - OAuth error fixes
- **`FEDCM_SETUP.md`** - FedCM explanation and setup
- **`PRODUCTION_SETUP.md`** - Production deployment guide
- **`backend-setup/README.md`** - Backend API documentation

---

## ✅ Setup Complete!

You should now have:
- [x] MySQL database running with sample data
- [x] Backend server running on port 3001
- [x] Frontend connected and working
- [x] Google OAuth configured and working
- [x] FedCM support enabled
- [x] Test accounts available
- [x] Sample IoT devices with data

### Next Steps:

1. **Test all features** - Dashboard, Analytics, Control, Settings
2. **Configure ESP32 devices** - Connect real hardware
3. **Customize styling** - Update colors, branding
4. **Add users** - Register new accounts
5. **Monitor data** - Watch real-time IoT metrics

### Need Help?

- Check the troubleshooting guides in the documentation files
- Verify all setup steps were completed
- Check browser console for errors
- Check backend logs for API errors
- Ensure all services are running

---

## 🎉 Enjoy Your SMARTSTEP IoT App!

Your energy harvesting tile monitoring system is ready to use! 🚶‍♂️⚡📱
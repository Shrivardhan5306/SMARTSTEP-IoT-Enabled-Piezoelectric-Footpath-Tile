# SMARTSTEP API Troubleshooting Guide

## 🚨 Getting 404 API Errors?

This guide will help you fix the 404 errors and get your SMARTSTEP app working with either the backend server or mock data.

## 🔍 Quick Diagnosis

### 1. Check the Debug Panel
- Look for a small bug icon (🐛) in the bottom-right corner of your app
- Click it to open the Debug Panel
- Click "Run API Tests" to see what's working

### 2. Check Browser Console
- Open Developer Tools (F12)
- Look for messages starting with "🔗 SMARTSTEP API URL:"
- Check for any red error messages

## 🛠️ Solutions

### Option A: Start the Backend Server (Recommended)

**Step 1: Navigate to Backend Directory**
```bash
cd backend-setup
```

**Step 2: Install Dependencies**
```bash
npm install
```

**Step 3: Set up Environment**
```bash
# Copy environment template
cp .env.example .env

# Edit .env file with your MySQL settings
# At minimum, update:
# DB_PASSWORD=your_mysql_password
```

**Step 4: Set up MySQL Database**
```bash
# Connect to MySQL
mysql -u root -p

# Run the setup script
source utils/database-setup.sql
```

**Step 5: Start Backend**
```bash
npm run dev
```

**Expected Output:**
```
🚀 SMARTSTEP Backend Server running on port 3001
📊 Environment: development
🔗 Health check: http://localhost:3001/api/health
```

### Option B: Use Mock Data Only

If you don't want to set up the backend right now, the app should automatically use mock data. If it's not working:

**Step 1: Clear Browser Cache**
- Clear localStorage: Application tab → Storage → Local Storage → Clear
- Refresh the page

**Step 2: Check Network Connection**
- Make sure nothing is blocking localhost connections
- Try disabling browser extensions temporarily

## 🔧 Common Issues & Fixes

### Issue: "Network Error" or "Failed to fetch"

**Cause:** Backend server not running or wrong port

**Fix:**
1. Make sure backend is running on port 3001
2. Check if any other service is using port 3001:
   ```bash
   # On Windows
   netstat -ano | findstr :3001
   
   # On Mac/Linux
   lsof -i :3001
   ```
3. If port is in use, either stop the other service or change the port in backend `.env`

### Issue: "CORS Error"

**Cause:** Frontend and backend running on different domains

**Fix:**
1. Make sure CORS_ORIGINS in backend `.env` includes your frontend URL:
   ```
   CORS_ORIGINS=http://localhost:3000,http://localhost:5173,http://127.0.0.1:3000
   ```
2. Restart backend server after changing `.env`

### Issue: "MySQL Connection Error"

**Cause:** Database not running or wrong credentials

**Fix:**
1. Start MySQL service:
   ```bash
   # Windows
   net start mysql80
   
   # Mac
   brew services start mysql
   
   # Linux
   sudo systemctl start mysql
   ```
2. Check credentials in `.env` file
3. Make sure database `smartstep_db` exists

### Issue: "Google OAuth Not Working"

**Cause:** Google Client ID not configured

**Fix:**
1. Get Google OAuth credentials from [Google Cloud Console](https://console.cloud.google.com/)
2. Update `GOOGLE_CLIENT_ID` in backend `.env`
3. Update `CLIENT_ID` in frontend `/services/api.ts`
4. For development, you can skip Google OAuth - regular login works with mock data

## 📊 Backend Status Indicators

### Green Badge: "Live Backend" ✅
- Backend server is running and responding
- Database connection working
- All API endpoints available

### Gray Badge: "Mock Data" ⚪
- Backend not available
- Using simulated data
- All features work but data isn't persistent

### Red Badge: "Error" ❌
- Connection issues
- Check debug panel for details

## 🚀 Quick Start Commands

```bash
# Backend setup (one-time)
cd backend-setup
npm install
cp .env.example .env
# Edit .env with your MySQL password
mysql -u root -p < utils/database-setup.sql

# Start backend (every time)
cd backend-setup
npm run dev

# In another terminal, start frontend
npm run dev
```

## 🔍 Testing Your Setup

### 1. Health Check
Visit: http://localhost:3001/api/health

Expected response:
```json
{
  "status": "OK",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "uptime": 123.456,
  "environment": "development"
}
```

### 2. Test Login Endpoint
```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### 3. Frontend Debug Panel
- Click the 🐛 icon in your app
- Run "API Tests"
- All tests should show green checkmarks

## 📞 Still Having Issues?

### Check These Files:
1. `/services/api.ts` - API configuration
2. `/backend-setup/.env` - Backend environment
3. `/backend-setup/server.js` - Server configuration

### Debug Information to Collect:
1. Frontend URL (usually http://localhost:3000 or :5173)
2. Backend status (running/not running)
3. Browser console errors
4. Network tab in developer tools
5. Debug panel test results

### Working in Mock Mode?
If you see "Mock Data" badge and your app is working, you're all set! The backend is optional for testing and development. Your data won't persist between sessions, but all features will work.

---

**Quick Fix Summary:**
1. ✅ App working with "Mock Data" badge = You're good to go!
2. ❌ Getting 404 errors = Start backend server (`cd backend-setup && npm run dev`)
3. ⚠️ Need persistent data = Set up MySQL database following setup instructions
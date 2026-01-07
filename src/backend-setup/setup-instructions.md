# SMARTSTEP Backend Setup Instructions

Follow these step-by-step instructions to set up your complete SMARTSTEP backend with MySQL database.

## 📋 Prerequisites

1. **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
2. **MySQL Server** (v8.0 or higher) - [Download here](https://dev.mysql.com/downloads/mysql/)
3. **Git** (optional) - [Download here](https://git-scm.com/)

## 🗄️ Step 1: MySQL Database Setup

### Option A: Using MySQL Command Line

1. **Start MySQL Server**
   ```bash
   # On Windows
   net start mysql80
   
   # On macOS (if installed via Homebrew)
   brew services start mysql
   
   # On Linux
   sudo systemctl start mysql
   ```

2. **Connect to MySQL**
   ```bash
   mysql -u root -p
   ```

3. **Run the Database Setup Script**
   ```sql
   source /path/to/smartstep-backend/utils/database-setup.sql
   ```

### Option B: Using MySQL Workbench

1. Open MySQL Workbench
2. Connect to your local MySQL server
3. Open the `utils/database-setup.sql` file
4. Execute the entire script

### Option C: Using phpMyAdmin

1. Open phpMyAdmin in your browser
2. Click "Import" tab
3. Choose the `utils/database-setup.sql` file
4. Click "Go" to execute

## 🚀 Step 2: Backend Server Setup

1. **Navigate to backend directory**
   ```bash
   cd smartstep-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   # Copy the example file
   cp .env.example .env
   
   # Edit the .env file with your settings
   nano .env  # or use your preferred editor
   ```

4. **Update .env file with your settings:**
   ```env
   # Database Configuration
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=smartstep_db
   DB_PORT=3306

   # JWT Configuration (generate a random secret)
   JWT_SECRET=your-super-secret-jwt-key-here-make-it-long-and-random
   JWT_EXPIRES_IN=7d

   # Google OAuth (we'll set this up next)
   GOOGLE_CLIENT_ID=your-google-client-id
   GOOGLE_CLIENT_SECRET=your-google-client-secret

   # Server Configuration
   PORT=3001
   NODE_ENV=development

   # Frontend URLs (adjust if your frontend runs on different ports)
   CORS_ORIGINS=http://localhost:3000,http://localhost:5173
   ```

## 🔐 Step 3: Google OAuth Setup

1. **Go to Google Cloud Console**
   - Visit: https://console.cloud.google.com/

2. **Create a New Project (or select existing)**
   - Click "New Project"
   - Name it "SMARTSTEP" or similar
   - Click "Create"

3. **Enable Google+ API**
   - Go to "APIs & Services" > "Library"
   - Search for "Google+ API"
   - Click on it and enable

4. **Create OAuth 2.0 Credentials**
   - Go to "APIs & Services" > "Credentials"
   - Click "Create Credentials" > "OAuth 2.0 Client IDs"
   - Choose "Web application"
   - Name: "SMARTSTEP Web Client"

5. **Configure OAuth Settings**
   - **Authorized JavaScript origins:**
     ```
     http://localhost:3000
     http://localhost:5173
     http://127.0.0.1:3000
     http://127.0.0.1:5173
     ```
   
   - **Authorized redirect URIs:**
     ```
     http://localhost:3000
     http://localhost:5173
     ```

6. **Copy Your Credentials**
   - Copy the "Client ID" and "Client Secret"
   - Add them to your `.env` file

7. **Update Frontend Configuration**
   - Open `/services/api.ts` in your frontend
   - Replace `YOUR_GOOGLE_CLIENT_ID` with your actual Client ID

## 🔧 Step 4: Test Backend Server

1. **Start the server**
   ```bash
   npm run dev
   ```

2. **Verify server is running**
   - You should see: "🚀 SMARTSTEP Backend Server running on port 3001"
   - Test health endpoint: http://localhost:3001/api/health

3. **Test API endpoints**
   ```bash
   # Test registration
   curl -X POST http://localhost:3001/api/auth/register \
     -H "Content-Type: application/json" \
     -d '{"email":"newuser@test.com","password":"password123","name":"New User"}'

   # Test login
   curl -X POST http://localhost:3001/api/auth/login \
     -H "Content-Type: application/json" \
     -d '{"email":"test@example.com","password":"password123"}'
   ```

## 🌐 Step 5: Connect Frontend

1. **Update API URL in frontend**
   - Open `/services/api.ts`
   - Ensure `API_BASE_URL` is set to `http://localhost:3001/api`

2. **Start your frontend**
   ```bash
   # In your frontend directory
   npm run dev
   ```

3. **Test the complete flow**
   - Open your frontend (usually http://localhost:3000 or http://localhost:5173)
   - Try registering a new account
   - Try logging in
   - Try Google OAuth

## 🔍 Step 6: Verify Everything Works

### Test User Accounts (from sample data):
- **Email:** `test@example.com`
- **Password:** `password123`

### Database Verification:
```sql
-- Check users
SELECT id, email, name, created_at FROM users;

-- Check IoT data
SELECT user_id, device_id, step_count, battery_voltage, timestamp 
FROM iot_data 
ORDER BY timestamp DESC 
LIMIT 10;
```

### API Endpoints Available:
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/google` - Google OAuth
- `POST /api/auth/verify` - Verify JWT token
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/:id` - Update user profile
- `GET /api/health` - Health check

## 🚨 Troubleshooting

### Common Issues:

1. **Database Connection Error**
   ```
   Error: ER_ACCESS_DENIED_FOR_USER
   ```
   - Check your MySQL username/password in `.env`
   - Ensure MySQL server is running

2. **Port Already in Use**
   ```
   Error: listen EADDRINUSE :::3001
   ```
   - Change PORT in `.env` to different number (e.g., 3002)
   - Or kill the process using port 3001

3. **CORS Errors in Frontend**
   ```
   Access to fetch at 'http://localhost:3001' has been blocked
   ```
   - Check CORS_ORIGINS in `.env`
   - Ensure your frontend URL is included

4. **Google OAuth Not Working**
   - Verify Client ID in both backend `.env` and frontend code
   - Check authorized origins in Google Cloud Console
   - Ensure Google+ API is enabled

5. **JWT Token Errors**
   - Ensure JWT_SECRET is set in `.env`
   - Try clearing localStorage in browser

### Getting Help:

1. **Check server logs** - Look at the terminal where you ran `npm run dev`
2. **Check browser console** - Open Developer Tools in your browser
3. **Verify database** - Use MySQL Workbench or command line to check data

## 🎉 Success!

If everything is working:
- ✅ Backend server running on port 3001
- ✅ Database connected and tables created
- ✅ Frontend can register/login users
- ✅ Google OAuth working
- ✅ User data stored in MySQL

Your SMARTSTEP app is now ready for development!
@echo off

REM SMARTSTEP Database Setup Script for Windows
REM This script sets up the complete MySQL database for your SMARTSTEP IoT app

echo 🚀 SMARTSTEP Database Setup
echo ==========================
echo.

REM Check if MySQL is available
mysql --version >nul 2>&1
if errorlevel 1 (
    echo ❌ MySQL is not installed or not in PATH
    echo Please install MySQL first: https://dev.mysql.com/downloads/mysql/
    pause
    exit /b 1
)

REM Check if .env file exists
if not exist ".env" (
    echo ❌ .env file not found!
    echo Please create a .env file with your database credentials.
    pause
    exit /b 1
)

echo ✅ Found .env file with database configuration
echo.

echo 🔑 Connecting to MySQL...
echo You will be prompted for your MySQL root password
echo.

REM Test MySQL connection
mysql -h localhost -P 3306 -u root -p -e "SELECT 'Connection successful!' as status;" 2>nul

if errorlevel 1 (
    echo ❌ Failed to connect to MySQL
    echo Please check your credentials in .env file
    pause
    exit /b 1
)

echo ✅ MySQL connection successful
echo.

echo 📊 Setting up SMARTSTEP database and tables...
echo.

REM Run the database setup script
mysql -h localhost -P 3306 -u root -p < utils\database-setup.sql

if errorlevel 1 (
    echo ❌ Database setup failed!
    echo Please check the error messages above
    pause
    exit /b 1
)

echo.
echo 🎉 Database setup completed successfully!
echo.
echo 📋 What was created:
echo    ✅ Database: smartstepdb
echo    ✅ Tables: users, google_users, devices, sensor_data, led_settings, daily_analytics
echo    ✅ Sample data for testing
echo    ✅ Database views for easy querying
echo.
echo 🔐 Test accounts created:
echo    📧 Email: admin@smartstep.com ^| Password: password123
echo    📧 Email: user@smartstep.com ^| Password: password123
echo    📧 Email: demo@smartstep.com ^| Password: password123
echo.
echo 📱 Sample IoT devices:
echo    🟢 ESP32-TILE-001 - Main Entrance Tile
echo    🟢 ESP32-TILE-002 - Lobby Tile
echo    🟢 ESP32-TILE-003 - Corridor Tile
echo    🟢 ESP32-TILE-004 - Google User Tile
echo.
echo 🚀 Next steps:
echo    1. Start the backend server: npm start
echo    2. Start your frontend development server
echo    3. Test login with the accounts above
echo    4. Configure your ESP32 devices to send data to /api/iot endpoints
echo.
pause
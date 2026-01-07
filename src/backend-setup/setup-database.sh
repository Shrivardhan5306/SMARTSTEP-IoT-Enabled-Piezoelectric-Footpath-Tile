#!/bin/bash

# SMARTSTEP Database Setup Script
# This script sets up the complete MySQL database for your SMARTSTEP IoT app

echo "🚀 SMARTSTEP Database Setup"
echo "=========================="
echo

# Check if MySQL is running
if ! command -v mysql &> /dev/null; then
    echo "❌ MySQL is not installed or not in PATH"
    echo "Please install MySQL first: https://dev.mysql.com/downloads/mysql/"
    exit 1
fi

# Read database credentials from .env file
if [ -f ".env" ]; then
    export $(cat .env | grep -v '^#' | xargs)
    echo "✅ Loaded database config from .env file"
    echo "   Database: $DB_NAME"
    echo "   Host: $DB_HOST:$DB_PORT"
    echo "   User: $DB_USER"
else
    echo "❌ .env file not found!"
    echo "Please create a .env file with your database credentials."
    exit 1
fi

echo
echo "🔑 Connecting to MySQL..."
echo "You will be prompted for your MySQL root password"
echo

# Test MySQL connection
mysql -h"$DB_HOST" -P"$DB_PORT" -u"$DB_USER" -p -e "SELECT 'Connection successful!' as status;" 2>/dev/null

if [ $? -eq 0 ]; then
    echo "✅ MySQL connection successful"
else
    echo "❌ Failed to connect to MySQL"
    echo "Please check your credentials in .env file"
    exit 1
fi

echo
echo "📊 Setting up SMARTSTEP database and tables..."
echo

# Run the database setup script
mysql -h"$DB_HOST" -P"$DB_PORT" -u"$DB_USER" -p < utils/database-setup.sql

if [ $? -eq 0 ]; then
    echo
    echo "🎉 Database setup completed successfully!"
    echo
    echo "📋 What was created:"
    echo "   ✅ Database: $DB_NAME"
    echo "   ✅ Tables: users, google_users, devices, sensor_data, led_settings, daily_analytics"
    echo "   ✅ Sample data for testing"
    echo "   ✅ Database views for easy querying"
    echo
    echo "🔐 Test accounts created:"
    echo "   📧 Email: admin@smartstep.com | Password: password123"
    echo "   📧 Email: user@smartstep.com | Password: password123"
    echo "   📧 Email: demo@smartstep.com | Password: password123"
    echo
    echo "📱 Sample IoT devices:"
    echo "   🟢 ESP32-TILE-001 - Main Entrance Tile"
    echo "   🟢 ESP32-TILE-002 - Lobby Tile" 
    echo "   🟢 ESP32-TILE-003 - Corridor Tile"
    echo "   🟢 ESP32-TILE-004 - Google User Tile"
    echo
    echo "🚀 Next steps:"
    echo "   1. Start the backend server: npm start"
    echo "   2. Start your frontend development server"
    echo "   3. Test login with the accounts above"
    echo "   4. Configure your ESP32 devices to send data to /api/iot endpoints"
    echo
else
    echo "❌ Database setup failed!"
    echo "Please check the error messages above"
    exit 1
fi
# 🏭 SMARTSTEP Production Setup Guide

## 📋 Prerequisites

Before setting up SMARTSTEP, ensure you have:

- **Node.js** 18+ and npm
- **MySQL** 8.0+ database server
- **ESP32** development board with SMARTSTEP firmware
- **Google Cloud Platform** account (for OAuth, optional)

## 🗄️ Database Setup

### 1. Install MySQL
```bash
# Ubuntu/Debian
sudo apt update && sudo apt install mysql-server

# macOS
brew install mysql && brew services start mysql

# Windows
# Download MySQL installer from https://dev.mysql.com/downloads/installer/
```

### 2. Create Database and Tables
```bash
# Login to MySQL
mysql -u root -p

# Run the setup script
mysql -u root -p < backend-setup/utils/database-setup.sql
```

### 3. Verify Database Setup
```sql
USE smartstep_db;
SHOW TABLES;
SELECT COUNT(*) FROM users;
SELECT COUNT(*) FROM devices;
```

## 🚀 Backend API Setup

### 1. Install Dependencies
```bash
cd backend-setup
npm install
```

### 2. Configure Environment
```bash
# Copy environment template
cp .env.example .env

# Edit .env file with your settings
nano .env
```

Add your database credentials:
```env
# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=smartstep_db

# JWT Secret (generate a secure random string)
JWT_SECRET=your_super_secure_jwt_secret_key_here

# Google OAuth (optional)
GOOGLE_CLIENT_ID=your_google_client_id_here

# Server Configuration
PORT=3001
NODE_ENV=production
```

### 3. Start Backend Server
```bash
# Development mode
npm run dev

# Production mode
npm start
```

### 4. Test API Connection
```bash
# Test health endpoint
curl http://localhost:3001/api/health

# Should return: {"status":"OK","message":"SMARTSTEP API is running"}
```

## 🔐 Google OAuth Setup (Optional)

### 1. Create Google Cloud Project
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create new project: "SMARTSTEP IoT App"
3. Enable Google Identity Services API

### 2. Create OAuth Credentials
1. Go to **APIs & Services** → **Credentials**
2. Click **"+ Create Credentials"** → **"OAuth client ID"**
3. Application type: **Web application**
4. Authorized origins: `http://localhost:3000`, `http://localhost:5173`
5. Copy the **Client ID**

### 3. Update Frontend Configuration
Edit `/services/api.ts`:
```typescript
// Replace this line:
private static readonly CLIENT_ID = 'YOUR_GOOGLE_CLIENT_ID_HERE';

// With your actual Client ID:
private static readonly CLIENT_ID = '1234567890-abcdefghijklmnop.apps.googleusercontent.com';
```

### 4. Update Backend Configuration
Add to `/backend-setup/.env`:
```env
GOOGLE_CLIENT_ID=1234567890-abcdefghijklmnop.apps.googleusercontent.com
```

## 🔧 ESP32 Device Setup

### 1. Flash SMARTSTEP Firmware
```bash
# Clone SMARTSTEP firmware repository
git clone https://github.com/your-repo/smartstep-esp32-firmware.git
cd smartstep-esp32-firmware

# Configure WiFi and API endpoint
cp config.example.h config.h
nano config.h
```

Configure your WiFi and API settings:
```cpp
// config.h
#define WIFI_SSID "your_wifi_network"
#define WIFI_PASSWORD "your_wifi_password"
#define API_ENDPOINT "http://your-server-ip:3001/api"
#define DEVICE_ID "ESP32-TILE-001"
```

### 2. Upload to ESP32
```bash
# Using Arduino IDE or PlatformIO
pio run --target upload --environment esp32
```

### 3. Register Device in Database
```sql
USE smartstep_db;
INSERT INTO devices (device_id, name, location, user_id, firmware_version) 
VALUES ('ESP32-TILE-001', 'Main Entrance Tile', 'Building Entrance', 1, 'v2.1.0');
```

## 🌐 Frontend Deployment

### 1. Build for Production
```bash
# Install dependencies
npm install

# Build production bundle
npm run build
```

### 2. Deploy to Web Server
```bash
# Copy build files to your web server
scp -r dist/* user@your-server:/var/www/smartstep/

# Or use your preferred deployment method
```

### 3. Configure Web Server
**Nginx configuration:**
```nginx
server {
    listen 80;
    server_name your-domain.com;
    
    root /var/www/smartstep;
    index index.html;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    location /api {
        proxy_pass http://localhost:3001;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

## 📊 Production Monitoring

### 1. Database Health Checks
```sql
-- Check device status
SELECT device_id, name, is_active, last_seen FROM devices;

-- Check recent sensor data
SELECT device_id, step_count, battery_voltage, energy_generated, timestamp 
FROM sensor_data 
ORDER BY timestamp DESC 
LIMIT 10;

-- Check daily analytics
SELECT device_id, date, total_steps, total_energy 
FROM daily_analytics 
ORDER BY date DESC 
LIMIT 7;
```

### 2. API Health Monitoring
```bash
# Monitor API health
watch -n 30 'curl -s http://localhost:3001/api/health | jq'

# Monitor database connections
mysql -u root -p -e "SHOW PROCESSLIST;"
```

### 3. Log Management
```bash
# Backend logs
tail -f backend-setup/logs/app.log

# System logs
sudo journalctl -u smartstep-api -f
```

## 🔒 Security Configuration

### 1. Database Security
```sql
-- Create dedicated application user
CREATE USER 'smartstep_app'@'localhost' IDENTIFIED BY 'secure_app_password';
GRANT SELECT, INSERT, UPDATE, DELETE ON smartstep_db.* TO 'smartstep_app'@'localhost';
FLUSH PRIVILEGES;
```

### 2. API Security
```bash
# Enable firewall for API port
sudo ufw allow 3001/tcp

# Use HTTPS in production
# Install SSL certificate (Let's Encrypt recommended)
sudo certbot --nginx -d your-domain.com
```

### 3. Environment Variables
```bash
# Secure .env file permissions
chmod 600 backend-setup/.env

# Use secure JWT secret (64+ characters)
openssl rand -hex 64
```

## 📈 Performance Optimization

### 1. Database Indexing
```sql
-- Optimize sensor data queries
CREATE INDEX idx_sensor_device_timestamp ON sensor_data(device_id, timestamp);
CREATE INDEX idx_analytics_device_date ON daily_analytics(device_id, date);

-- Monitor query performance
SHOW INDEX FROM sensor_data;
```

### 2. API Caching
Add to your backend:
```javascript
// Add Redis caching for frequently accessed data
const redis = require('redis');
const client = redis.createClient();

// Cache device status for 30 seconds
app.get('/api/iot/devices', async (req, res) => {
  const cacheKey = `devices:${req.user.id}`;
  const cached = await client.get(cacheKey);
  
  if (cached) {
    return res.json(JSON.parse(cached));
  }
  
  // ... fetch from database
  await client.setex(cacheKey, 30, JSON.stringify(result));
});
```

## 🧪 Testing & Validation

### 1. API Testing
```bash
# Test authentication
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@smartstep.com","password":"password123"}'

# Test device endpoints
curl -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  http://localhost:3001/api/iot/devices
```

### 2. ESP32 Testing
```bash
# Monitor ESP32 serial output
pio device monitor

# Test sensor data posting
curl -X POST http://localhost:3001/api/iot/devices/ESP32-TILE-001/data \
  -H "Content-Type: application/json" \
  -d '{"step_count":150,"battery_voltage":3.75,"energy_generated":25.5}'
```

### 3. Frontend Testing
```bash
# Test in production mode
npm run build && npm run preview

# Check browser console for errors
# Verify all API calls work correctly
```

## 🚨 Troubleshooting

### Common Issues:

#### **Database Connection Failed**
```bash
# Check MySQL service
sudo systemctl status mysql

# Check database exists
mysql -u root -p -e "SHOW DATABASES;"

# Verify credentials in .env file
```

#### **ESP32 Not Connecting**
```bash
# Check WiFi credentials
# Verify API endpoint URL
# Monitor serial output for error messages
# Check firewall settings
```

#### **Google OAuth Not Working**
```bash
# Verify Client ID is correct
# Check authorized origins in Google Console
# Ensure HTTPS for production
```

#### **API Timeouts**
```bash
# Check database performance
# Monitor CPU/memory usage
# Optimize slow queries
# Add connection pooling
```

## 📞 Production Support

### Monitoring Checklist:
- [ ] Database connections active
- [ ] API health endpoint responding
- [ ] ESP32 devices reporting data
- [ ] Frontend loading correctly
- [ ] SSL certificates valid
- [ ] Logs being written
- [ ] Backup procedures working

### Maintenance Tasks:
- [ ] Weekly database backup
- [ ] Monthly log rotation
- [ ] Quarterly security updates
- [ ] Semi-annual firmware updates

---

**🎉 Your SMARTSTEP IoT monitoring system is now ready for production use!**

For support or additional features, consult the API documentation and ESP32 firmware guides.
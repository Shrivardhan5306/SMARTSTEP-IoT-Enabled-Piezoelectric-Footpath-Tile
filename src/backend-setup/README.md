# SMARTSTEP Backend Setup Guide

This guide will help you set up a Node.js/Express backend with MySQL database integration for your SMARTSTEP IoT monitoring app.

## Prerequisites

1. Node.js (v16 or higher)
2. MySQL Server (v8.0 or higher)
3. npm or yarn package manager

## Backend Setup Steps

### 1. Create Backend Project Structure

```bash
mkdir smartstep-backend
cd smartstep-backend
npm init -y
```

### 2. Install Dependencies

```bash
npm install express mysql2 bcryptjs jsonwebtoken cors google-auth-library dotenv helmet express-rate-limit
npm install -D nodemon @types/node
```

### 3. Create Database Schema

Connect to your MySQL server and run these commands:

```sql
-- Create database
CREATE DATABASE smartstep_db;
USE smartstep_db;

-- Create users table
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255), -- Hashed password (nullable for Google OAuth users)
  name VARCHAR(255) NOT NULL,
  google_id VARCHAR(255), -- Google OAuth ID (nullable)
  avatar_url TEXT, -- Profile picture URL
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_google_id (google_id)
);

-- Create IoT data table (for future use)
CREATE TABLE iot_data (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  device_id VARCHAR(100),
  step_count INT DEFAULT 0,
  battery_voltage DECIMAL(5,2),
  energy_generated DECIMAL(10,2),
  timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user_device (user_id, device_id),
  INDEX idx_timestamp (timestamp)
);

-- Insert sample data
INSERT INTO users (email, password, name) VALUES 
('admin@smartstep.com', '$2a$10$rQZ9WqLqZqLQzQzQzQzQzO', 'Admin User'),
('test@example.com', '$2a$10$rQZ9WqLqZqLQzQzQzQzQzO', 'Test User');
```

### 4. Environment Configuration

Create `.env` file:

```env
# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=smartstep_db
DB_PORT=3306

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-here
JWT_EXPIRES_IN=7d

# Google OAuth
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

# Server Configuration
PORT=3001
NODE_ENV=development

# CORS Origins (add your frontend URL)
CORS_ORIGINS=http://localhost:3000,http://localhost:5173
```

### 5. Backend Code Files

The complete backend code structure is provided in the following files.

## File Structure

```
smartstep-backend/
├── server.js              # Main server file
├── config/
│   └── database.js         # Database connection
├── controllers/
│   ├── authController.js   # Authentication logic
│   └── userController.js   # User management
├── middleware/
│   ├── auth.js            # JWT authentication middleware
│   └── validation.js      # Input validation
├── routes/
│   ├── auth.js            # Authentication routes
│   └── users.js           # User routes
├── utils/
│   ├── password.js        # Password hashing utilities
│   └── googleAuth.js      # Google OAuth utilities
├── .env                   # Environment variables
├── package.json
└── README.md
```

## Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized origins: `http://localhost:3000` (your frontend URL)
6. Copy Client ID and Client Secret to `.env` file
7. Update the CLIENT_ID in `/services/api.ts` frontend file

## Testing the Backend

1. Start your MySQL server
2. Run the backend:
   ```bash
   npm run dev
   ```
3. Test endpoints using curl or Postman:

### Test Registration
```bash
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123","name":"Test User"}'
```

### Test Login
```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

## Frontend Integration

Update the `API_BASE_URL` in `/services/api.ts`:

```typescript
const API_BASE_URL = 'http://localhost:3001/api';
```

Replace `YOUR_GOOGLE_CLIENT_ID` in `/services/api.ts` with your actual Google Client ID.

## Security Features

- Password hashing with bcrypt
- JWT token authentication
- Rate limiting
- CORS protection
- Input validation
- SQL injection prevention
- XSS protection with helmet

## Production Deployment

1. Set `NODE_ENV=production` in `.env`
2. Use a production MySQL database
3. Set secure JWT secret
4. Configure proper CORS origins
5. Use HTTPS
6. Set up SSL certificates
7. Use a process manager like PM2

## Troubleshooting

1. **Database connection issues**: Check MySQL credentials and server status
2. **CORS errors**: Verify CORS_ORIGINS in `.env`
3. **JWT errors**: Ensure JWT_SECRET is set and consistent
4. **Google OAuth issues**: Verify Client ID and authorized origins

## Next Steps

1. Set up the backend following this guide
2. Test all endpoints
3. Configure Google OAuth
4. Connect your frontend
5. Add IoT data collection endpoints
6. Implement real-time data sync
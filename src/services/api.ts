// API service for MySQL backend integration
// Configure your local MySQL connection details here

// Production API service for SMARTSTEP IoT monitoring app
const API_BASE_URL = 'http://localhost:3001/api';

console.log('🔗 SMARTSTEP API connecting to:', API_BASE_URL);

export interface User {
  id?: number;
  email: string;
  password?: string;
  name: string;
  google_id?: string;
  avatar_url?: string;
  user_type?: 'regular' | 'google';
  created_at?: string;
  updated_at?: string;
}

export interface LoginResponse {
  success: boolean;
  user?: User;
  token?: string;
  message?: string;
}

export interface RegisterResponse {
  success: boolean;
  user?: User;
  message?: string;
}

// MySQL Database Schema (for reference)
/*
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255), -- Hashed password (nullable for Google OAuth users)
  name VARCHAR(255) NOT NULL,
  google_id VARCHAR(255), -- Google OAuth ID (nullable)
  avatar_url TEXT, -- Profile picture URL
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE INDEX idx_email ON users(email);
CREATE INDEX idx_google_id ON users(google_id);
*/

export class ApiService {
  private static async makeRequest(endpoint: string, options: RequestInit = {}) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout for backend requests
      
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: 'Network error' }));
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }

      return await response.json();
      
    } catch (error) {
      console.error('SMARTSTEP API Error:', error);
      if (error instanceof Error && error.name === 'AbortError') {
        throw new Error('Request timeout - please check if the backend server is running on port 3001');
      }
      throw error;
    }
  }

  // User Authentication Methods
  static async login(email: string, password: string): Promise<LoginResponse> {
    return this.makeRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  static async register(userData: {
    email: string;
    password: string;
    name: string;
  }): Promise<RegisterResponse> {
    return this.makeRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  static async googleLogin(googleToken: string): Promise<LoginResponse> {
    return this.makeRequest('/auth/google', {
      method: 'POST',
      body: JSON.stringify({ google_token: googleToken }),
    });
  }

  static async verifyToken(token: string): Promise<LoginResponse> {
    return this.makeRequest('/auth/verify', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
  }

  static async updateProfile(userId: number, userData: Partial<User>, token: string): Promise<{ success: boolean; user?: User; message?: string }> {
    return this.makeRequest(`/users/${userId}`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(userData),
    });
  }

  static async getUserProfile(userId: number, token: string): Promise<{ success: boolean; user?: User; message?: string }> {
    return this.makeRequest(`/users/${userId}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
  }
}

// Google OAuth Integration
export class GoogleAuth {
  // Add your Google Client ID here from Google Cloud Console
  // Get it from: https://console.cloud.google.com/apis/credentials
  private static readonly CLIENT_ID = '496234433200-v1fu6o73r33ab8dnthn8a6juqbmj4oer.apps.googleusercontent.com'; 
  private static readonly REDIRECT_URI = typeof window !== 'undefined' ? window.location.origin : '';

  static initGoogleAuth(): Promise<any> {
    return new Promise((resolve, reject) => {
      if (typeof window === 'undefined') {
        reject(new Error('Google Auth only works in browser'));
        return;
      }

      // Check if Google Client ID is configured
      if (!this.CLIENT_ID || this.CLIENT_ID === 'YOUR_GOOGLE_CLIENT_ID_HERE.apps.googleusercontent.com') {
        reject(new Error('Google Client ID not configured. Please add your Google OAuth credentials.'));
        return;
      }

      // Load Google Identity Services
      if (!(window as any).google) {
        const script = document.createElement('script');
        script.src = 'https://accounts.google.com/gsi/client';
        script.onload = () => {
          resolve((window as any).google);
        };
        script.onerror = reject;
        document.head.appendChild(script);
      } else {
        resolve((window as any).google);
      }
    });
  }

  static async signInWithGoogle(): Promise<LoginResponse> {
    // Check if Google OAuth is configured
    if (!this.CLIENT_ID || this.CLIENT_ID === 'YOUR_GOOGLE_CLIENT_ID_HERE.apps.googleusercontent.com') {
      throw new Error('Google OAuth is not configured. Please use email login or contact administrator.');
    }

    try {
      const google = await this.initGoogleAuth();
      
      return new Promise((resolve, reject) => {
        // Set up the callback for when Google auth succeeds
        const handleCredentialResponse = async (response: any) => {
          try {
            const result = await ApiService.googleLogin(response.credential);
            resolve(result);
          } catch (error) {
            reject(error);
          }
        };

        // Initialize Google Sign-In with FedCM support
        google.accounts.id.initialize({
          client_id: this.CLIENT_ID,
          callback: handleCredentialResponse,
          auto_select: false,
          cancel_on_tap_outside: true,
          use_fedcm_for_prompt: true, // Enable FedCM
        });

        // Use the One Tap prompt without deprecated methods
        try {
          google.accounts.id.prompt();
        } catch (error) {
          // If One Tap fails, reject with helpful message
          reject(new Error('Google sign-in cancelled or not available. Please try again or use email login.'));
        }
      });
    } catch (error) {
      console.error('Google Sign-In error:', error);
      throw new Error('Google authentication failed. Please try email login.');
    }
  }

  // Check if Google OAuth is available
  static isGoogleOAuthConfigured(): boolean {
    return this.CLIENT_ID && this.CLIENT_ID !== 'YOUR_GOOGLE_CLIENT_ID_HERE.apps.googleusercontent.com';
  }

  private static handleGoogleCallback = async (response: any) => {
    try {
      const result = await ApiService.googleLogin(response.credential);
      window.dispatchEvent(new CustomEvent('googleLoginSuccess', { detail: result }));
    } catch (error) {
      window.dispatchEvent(new CustomEvent('googleLoginError', { detail: error }));
    }
  };
}

// Backend API Setup Instructions (for your local MySQL setup)
/*
BACKEND SETUP INSTRUCTIONS:

1. Create a Node.js/Express backend with the following structure:

package.json dependencies:
{
  "express": "^4.18.2",
  "mysql2": "^3.6.5",
  "bcryptjs": "^2.4.3",
  "jsonwebtoken": "^9.0.2",
  "cors": "^2.8.5",
  "google-auth-library": "^9.4.1",
  "dotenv": "^16.3.1"
}

2. Create .env file:
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=smartstep_db
JWT_SECRET=your-secret-key
GOOGLE_CLIENT_ID=your-google-client-id

3. Database connection (db/connection.js):
const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

4. API Routes (routes/auth.js):
- POST /api/auth/login
- POST /api/auth/register  
- POST /api/auth/google
- POST /api/auth/verify
- GET /api/users/:id
- PUT /api/users/:id

5. Start backend: node server.js (on port 3001)

Full backend code available upon request!
*/
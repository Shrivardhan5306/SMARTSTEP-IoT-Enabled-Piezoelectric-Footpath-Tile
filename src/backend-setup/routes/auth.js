const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { OAuth2Client } = require('google-auth-library');
const db = require('../config/database');
const { validateEmail, validatePassword, validateName } = require('../middleware/validation');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();
const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// Helper function to generate JWT token
function generateToken(user, userType = 'regular') {
  return jwt.sign(
    { 
      id: user.id, 
      email: user.email,
      name: user.name,
      user_type: userType
    },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
}

// Helper function to format user response
function formatUserResponse(user, userType = 'regular') {
  if (userType === 'google') {
    return { ...user, user_type: 'google' };
  }
  const { password, ...userWithoutPassword } = user;
  return { ...userWithoutPassword, user_type: 'regular' };
}

// POST /api/auth/register
router.post('/register', validateEmail, validatePassword, validateName, async (req, res) => {
  try {
    const { email, password, name } = req.body;
    
    // Check if user already exists
    const [existingUsers] = await db.execute(
      'SELECT id FROM users WHERE email = ?',
      [email]
    );
    
    if (existingUsers.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'User with this email already exists'
      });
    }
    
    // Hash password
    const saltRounds = 12;
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    
    // Insert new user
    const [result] = await db.execute(
      'INSERT INTO users (email, password, name) VALUES (?, ?, ?)',
      [email, hashedPassword, name]
    );
    
    // Get the created user
    const [newUser] = await db.execute(
      'SELECT id, email, name, avatar_url, created_at FROM users WHERE id = ?',
      [result.insertId]
    );
    
    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      user: newUser[0]
    });
    
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to register user'
    });
  }
});

// POST /api/auth/login
router.post('/login', validateEmail, async (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!password) {
      return res.status(400).json({
        success: false,
        message: 'Password is required'
      });
    }
    
    // Find user by email
    const [users] = await db.execute(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );
    
    if (users.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }
    
    const user = users[0];
    
    // Check if user has a password (could be Google OAuth only user)
    if (!user.password) {
      return res.status(401).json({
        success: false,
        message: 'This account was created with Google. Please use Google Sign-In.'
      });
    }
    
    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password);
    
    if (!isValidPassword) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }
    
    // Generate JWT token
    const token = generateToken(user);
    
    res.json({
      success: true,
      message: 'Login successful',
      user: formatUserResponse(user),
      token
    });
    
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to login'
    });
  }
});

// POST /api/auth/google
router.post('/google', async (req, res) => {
  try {
    const { google_token } = req.body;
    
    if (!google_token) {
      return res.status(400).json({
        success: false,
        message: 'Google token is required'
      });
    }
    
    // Verify Google token
    const ticket = await googleClient.verifyIdToken({
      idToken: google_token,
      audience: process.env.GOOGLE_CLIENT_ID
    });
    
    const payload = ticket.getPayload();
    const { sub: googleId, email, name, picture } = payload;
    
    // Check if Google user exists
    const [existingGoogleUsers] = await db.execute(
      'SELECT * FROM google_users WHERE google_id = ? OR email = ?',
      [googleId, email]
    );
    
    let user;
    
    if (existingGoogleUsers.length > 0) {
      // Google user exists, update if needed
      user = existingGoogleUsers[0];
      
      // Update avatar if changed
      if (picture && picture !== user.avatar_url) {
        await db.execute(
          'UPDATE google_users SET avatar_url = ? WHERE id = ?',
          [picture, user.id]
        );
        user.avatar_url = picture;
      }
    } else {
      // Create new Google user
      const [result] = await db.execute(
        'INSERT INTO google_users (email, name, google_id, avatar_url) VALUES (?, ?, ?, ?)',  
        [email, name, googleId, picture]
      );
      
      const [newUser] = await db.execute(
        'SELECT * FROM google_users WHERE id = ?',
        [result.insertId]
      );
      
      user = newUser[0];
    }
    
    // Generate JWT token for Google user
    const token = generateToken(user, 'google');
    
    res.json({
      success: true,
      message: 'Google authentication successful',
      user: formatUserResponse(user, 'google'),
      token
    });
    
  } catch (error) {
    console.error('Google auth error:', error);
    res.status(401).json({
      success: false,
      message: 'Invalid Google token'
    });
  }
});

// POST /api/auth/verify
router.post('/verify', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const userType = req.user.user_type || 'regular';
    
    let user;
    
    if (userType === 'google') {
      // Get Google user data
      const [googleUsers] = await db.execute(
        'SELECT id, email, name, google_id, avatar_url, created_at FROM google_users WHERE id = ?',
        [userId]
      );
      
      if (googleUsers.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'Google user not found'
        });
      }
      
      user = formatUserResponse(googleUsers[0], 'google');
    } else {
      // Get regular user data
      const [users] = await db.execute(
        'SELECT id, email, name, avatar_url, created_at FROM users WHERE id = ?',
        [userId]
      );
      
      if (users.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'User not found'
        });
      }
      
      user = formatUserResponse(users[0], 'regular');
    }
    
    res.json({
      success: true,
      user: user
    });
    
  } catch (error) {
    console.error('Token verification error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to verify token'
    });
  }
});

module.exports = router;
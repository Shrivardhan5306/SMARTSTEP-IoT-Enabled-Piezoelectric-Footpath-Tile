const express = require('express');
const bcrypt = require('bcryptjs');
const db = require('../config/database');
const { authenticateToken } = require('../middleware/auth');
const { validateName } = require('../middleware/validation');

const router = express.Router();

// GET /api/users/:id - Get user profile
router.get('/:id', authenticateToken, async (req, res) => {
  try {  
    const userId = parseInt(req.params.id);
    const currentUserId = req.user.id;
    const userType = req.user.user_type || 'regular';
    
    // Users can only access their own profile
    if (userId !== currentUserId) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }
    
    let user;
    
    if (userType === 'google') {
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
      
      user = { ...googleUsers[0], user_type: 'google' };
    } else {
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
      
      user = { ...users[0], user_type: 'regular' };
    }
    
    res.json({
      success: true,
      user: user
    });
    
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get user profile'
    });
  }
});

// PUT /api/users/:id - Update user profile
router.put('/:id', authenticateToken, validateName, async (req, res) => {
  try {
    const userId = parseInt(req.params.id);
    const currentUserId = req.user.id;
    const userType = req.user.user_type || 'regular';
    
    // Users can only update their own profile
    if (userId !== currentUserId) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }
    
    const { name, avatar_url, current_password, new_password } = req.body;
    const updateFields = [];
    const updateValues = [];
    
    // Update name if provided
    if (name) {
      updateFields.push('name = ?');
      updateValues.push(name);
    }
    
    // Update avatar URL if provided
    if (avatar_url) {
      updateFields.push('avatar_url = ?');
      updateValues.push(avatar_url);
    }
    
    // Handle password change (only for regular users)
    if (new_password) {
      if (userType === 'google') {
        return res.status(400).json({
          success: false,
          message: 'Cannot set password for Google OAuth account'
        });
      }
      
      if (!current_password) {
        return res.status(400).json({
          success: false,
          message: 'Current password is required to set new password'
        });
      }
      
      // Get current user to verify password
      const [users] = await db.execute(
        'SELECT password FROM users WHERE id = ?',
        [userId]
      );
      
      if (users.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'User not found'
        });
      }
      
      const user = users[0];
      
      // Verify current password
      const isValidPassword = await bcrypt.compare(current_password, user.password);
      if (!isValidPassword) {
        return res.status(400).json({
          success: false,
          message: 'Current password is incorrect'
        });
      }
      
      // Validate new password
      if (new_password.length < 6) {
        return res.status(400).json({
          success: false,
          message: 'New password must be at least 6 characters long'
        });
      }
      
      // Hash new password
      const saltRounds = 12;
      const hashedPassword = await bcrypt.hash(new_password, saltRounds);
      
      updateFields.push('password = ?');
      updateValues.push(hashedPassword);
    }
    
    if (updateFields.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No fields to update'
      });
    }
    
    // Add updated_at timestamp
    updateFields.push('updated_at = CURRENT_TIMESTAMP');
    updateValues.push(userId);
    
    let updatedUser;
    
    if (userType === 'google') {
      // Update Google user
      await db.execute(
        `UPDATE google_users SET ${updateFields.join(', ')} WHERE id = ?`,
        updateValues
      );
      
      // Get updated Google user data
      const [result] = await db.execute(
        'SELECT id, email, name, google_id, avatar_url, created_at, updated_at FROM google_users WHERE id = ?',
        [userId]
      );
      
      updatedUser = { ...result[0], user_type: 'google' };
    } else {
      // Update regular user
      await db.execute(
        `UPDATE users SET ${updateFields.join(', ')} WHERE id = ?`,
        updateValues
      );
      
      // Get updated user data
      const [result] = await db.execute(
        'SELECT id, email, name, avatar_url, created_at, updated_at FROM users WHERE id = ?',
        [userId]
      );
      
      updatedUser = { ...result[0], user_type: 'regular' };
    }
    
    res.json({
      success: true,
      message: 'Profile updated successfully',
      user: updatedUser
    });
    
  } catch (error) {
    console.error('Update user error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update profile'
    });
  }
});

// DELETE /api/users/:id - Delete user account
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const userId = parseInt(req.params.id);
    const currentUserId = req.user.id;
    const userType = req.user.user_type || 'regular';
    
    // Users can only delete their own account
    if (userId !== currentUserId) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }
    
    let result;
    
    if (userType === 'google') {
      // Delete Google user and associated devices
      await db.execute(
        'DELETE FROM devices WHERE user_id = ? AND user_type = ?',
        [userId, 'google']
      );
      
      [result] = await db.execute(
        'DELETE FROM google_users WHERE id = ?',
        [userId]
      );
    } else {
      // Delete regular user (this will cascade delete IoT data due to foreign key)
      [result] = await db.execute(
        'DELETE FROM users WHERE id = ?',
        [userId]
      );
    }
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Account deleted successfully'
    });
    
  } catch (error) {
    console.error('Delete user error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete account'
    });
  }
});

module.exports = router;
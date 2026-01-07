// Email validation middleware
function validateEmail(req, res, next) {
  const { email } = req.body;
  
  if (!email) {
    return res.status(400).json({
      success: false,
      message: 'Email is required'
    });
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: 'Please enter a valid email address'
    });
  }
  
  next();
}

// Password validation middleware
function validatePassword(req, res, next) {
  const { password } = req.body;
  
  if (!password) {
    return res.status(400).json({
      success: false,
      message: 'Password is required'
    });
  }
  
  if (password.length < 6) {
    return res.status(400).json({
      success: false,
      message: 'Password must be at least 6 characters long'
    });
  }
  
  if (password.length > 128) {
    return res.status(400).json({
      success: false,
      message: 'Password must be less than 128 characters'
    });
  }
  
  next();
}

// Name validation middleware
function validateName(req, res, next) {
  const { name } = req.body;
  
  if (!name || typeof name !== 'string') {
    return res.status(400).json({
      success: false,
      message: 'Name is required'
    });
  }
  
  if (name.trim().length < 2) {
    return res.status(400).json({
      success: false,
      message: 'Name must be at least 2 characters long'
    });
  }
  
  if (name.trim().length > 100) {
    return res.status(400).json({
      success: false,
      message: 'Name must be less than 100 characters'
    });
  }
  
  // Update the name to trimmed version
  req.body.name = name.trim();
  
  next();
}

// General input sanitization
function sanitizeInput(req, res, next) {
  for (const key in req.body) {
    if (typeof req.body[key] === 'string') {
      // Remove any HTML tags and trim whitespace
      req.body[key] = req.body[key].replace(/<[^>]*>/g, '').trim();
    }
  }
  next();
}

module.exports = {
  validateEmail,
  validatePassword,
  validateName,
  sanitizeInput
};
// ================================================================
// 🎛️  SMARTSTEP IoT App - Feature Configuration
// ================================================================
//
// This file controls which features are enabled in your app.
// Change these flags to enable/disable features as needed.
//
// ================================================================

export const FEATURES = {
  // ------------------------------------------------------------------
  // 🔐 GOOGLE SIGN-IN (Currently: ENABLED)
  // ------------------------------------------------------------------
  // ✅ Google Sign-In is now ENABLED
  // 
  // ⚠️ IMPORTANT: Before using Google Sign-In, you MUST:
  // 1. Go to: https://console.firebase.google.com/project/smartstep-iot/authentication/providers
  // 2. Enable "Google" provider and set support email
  // 3. Go to: Authentication → Settings → Authorized domains
  // 4. Add your domain (e.g., localhost for local development)
  //
  // If you see errors, follow the setup guide in: /COMPLETE_SETUP_AND_RUN_GUIDE.md
  // 
  // To disable temporarily: Change this to false
  // ------------------------------------------------------------------
  GOOGLE_SIGN_IN_ENABLED: true,

  // ------------------------------------------------------------------
  // 📧 EMAIL/PASSWORD AUTHENTICATION (Currently: ENABLED)
  // ------------------------------------------------------------------
  // Email and password authentication is fully functional
  // Status: ✅ WORKING
  // ------------------------------------------------------------------
  EMAIL_PASSWORD_ENABLED: true,

  // ------------------------------------------------------------------
  // 🐛 DEBUG MODE (Currently: DISABLED)
  // ------------------------------------------------------------------
  // Shows additional debug information in the app
  // Useful for development and troubleshooting
  // ------------------------------------------------------------------
  DEBUG_MODE: false,
};

// Helper function to check if a feature is enabled
export const isFeatureEnabled = (feature: keyof typeof FEATURES): boolean => {
  return FEATURES[feature] === true;
};

// Helper to get feature status as a string
export const getFeatureStatus = (feature: keyof typeof FEATURES): string => {
  return FEATURES[feature] ? "✅ Enabled" : "❌ Disabled";
};

// Export feature names for easy reference
export type FeatureName = keyof typeof FEATURES;

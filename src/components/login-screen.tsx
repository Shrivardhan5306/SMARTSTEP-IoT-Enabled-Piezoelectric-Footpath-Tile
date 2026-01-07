import React, { useState } from "react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { EyeIcon, EyeOffIcon, ZapIcon, MailIcon, LockIcon, AlertCircleIcon, CheckCircleIcon } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { FirebaseApiService } from "../services/firebase-api";
import { FEATURES } from "../config/features";

interface LoginScreenProps {
  onLogin: (user?: any) => void;
  onRegister: () => void;
}

export function LoginScreen({
  onLogin,
  onRegister,
}: LoginScreenProps) {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setError("");
  };

  const validateForm = () => {
    if (!formData.email || !formData.password) {
      setError("Please fill in all required fields");
      return false;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError("Please enter a valid email address");
      return false;
    }
    
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsLoading(true);
    setError("");
    
    try {
      const response = await FirebaseApiService.login(formData.email, formData.password);
      
      if (response.success && response.user) {
        setSuccess("Login successful!");
        setTimeout(() => onLogin(response.user), 1000);
      } else {
        setError(response.message || "Login failed");
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : "An unexpected error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleAuth = async () => {
    setIsGoogleLoading(true);
    setError("");
    
    try {
      const response = await FirebaseApiService.googleLogin();
      
      if (response.success && response.user) {
        setSuccess("Google login successful!");
        setTimeout(() => onLogin(response.user), 1000);
      } else {
        // Show detailed error message with configuration hint
        const errorMsg = response.message || "Google authentication failed";
        
        if (errorMsg.includes("not configured")) {
          setError(
            "⚠️ Google Sign-In is not enabled. To fix this:\n" +
            "1. Go to Firebase Console → Authentication\n" +
            "2. Enable Google Sign-In provider\n" +
            "3. Set support email and save\n\n" +
            "See FIREBASE_SETUP_COMPLETE_GUIDE.md for detailed instructions."
          );
        } else if (errorMsg.includes("unauthorized-domain") || errorMsg.includes("auth/unauthorized-domain")) {
          setError(
            "🔒 Domain Not Authorized\n\n" +
            "To fix this:\n" +
            "1. Go to Firebase Console → Authentication → Settings\n" +
            "2. Scroll to 'Authorized domains'\n" +
            "3. Click 'Add domain'\n" +
            "4. Add: localhost\n" +
            "5. Click Add and refresh this page\n\n" +
            "See GOOGLE_LOGIN_QUICK_FIX.md for detailed instructions."
          );
        } else {
          setError(errorMsg);
        }
      }
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : "Google authentication failed";
      
      // Check for unauthorized-domain error in catch block too
      if (errorMsg.includes("unauthorized-domain") || errorMsg.includes("auth/unauthorized-domain")) {
        setError(
          "🔒 Domain Not Authorized\n\n" +
          "To fix this:\n" +
          "1. Go to Firebase Console → Authentication → Settings\n" +
          "2. Scroll to 'Authorized domains'\n" +
          "3. Click 'Add domain'\n" +
          "4. Add: localhost\n" +
          "5. Click Add and refresh this page\n\n" +
          "Quick link: https://console.firebase.google.com/project/smartstep-iot/authentication/settings\n\n" +
          "See GOOGLE_LOGIN_QUICK_FIX.md for more help."
        );
      } else {
        setError(errorMsg);
      }
    } finally {
      setIsGoogleLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-400 to-blue-500 rounded-full mb-4">
            <ZapIcon className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-green-600 mb-2">SMARTSTEP</h1>
          <p className="text-gray-600">Energy Harvesting IoT Monitor</p>
        </div>

        <Card className="shadow-lg border-0">
          <CardContent className="p-8">
            <h2 className="mb-2 text-center">Welcome Back</h2>
            <p className="text-gray-600 text-center mb-6">Sign in to your account</p>

            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2"
                >
                  <AlertCircleIcon className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <p className="text-red-700 text-sm whitespace-pre-line">{error}</p>
                </motion.div>
              )}
              
              {success && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg flex items-start gap-2"
                >
                  <CheckCircleIcon className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <p className="text-green-700 text-sm">{success}</p>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <MailIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="your.email@example.com"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    className="pl-10"
                    disabled={isLoading || isGoogleLoading}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <LockIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={(e) => handleInputChange("password", e.target.value)}
                    className="pl-10 pr-10"
                    disabled={isLoading || isGoogleLoading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    tabIndex={-1}
                  >
                    {showPassword ? (
                      <EyeOffIcon className="w-5 h-5" />
                    ) : (
                      <EyeIcon className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600"
                disabled={isLoading || isGoogleLoading}
              >
                {isLoading ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2"
                    />
                    Signing in...
                  </>
                ) : (
                  "Sign In"
                )}
              </Button>
            </form>

            {FEATURES.GOOGLE_SIGN_IN_ENABLED && (
              <>
                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-200"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-white text-gray-500">Or continue with</span>
                  </div>
                </div>

                <Button
                  type="button"
                  variant="outline"
                  className="w-full"
                  onClick={handleGoogleAuth}
                  disabled={isLoading || isGoogleLoading}
                >
                  {isGoogleLoading ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-5 h-5 border-2 border-gray-600 border-t-transparent rounded-full mr-2"
                      />
                      Connecting...
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                        <path
                          fill="#4285F4"
                          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                        />
                        <path
                          fill="#34A853"
                          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        />
                        <path
                          fill="#FBBC05"
                          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                        />
                        <path
                          fill="#EA4335"
                          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                        />
                      </svg>
                      Sign in with Google
                    </>
                  )}
                </Button>
              </>
            )}

            <div className="mt-6 text-center">
              <p className="text-gray-600 text-sm">
                Don't have an account?{" "}
                <button
                  type="button"
                  onClick={onRegister}
                  className="text-blue-500 hover:text-blue-600"
                  disabled={isLoading || isGoogleLoading}
                >
                  Create one
                </button>
              </p>
            </div>
          </CardContent>
        </Card>

        <p className="text-center text-gray-500 text-sm mt-6">
          © 2025 SMARTSTEP. All rights reserved.
        </p>
      </motion.div>
    </div>
  );
}
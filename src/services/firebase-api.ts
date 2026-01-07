// Firebase API Service for SMARTSTEP IoT monitoring app
// This replaces the MySQL backend with Firebase Realtime Database

import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  User as FirebaseUser
} from 'firebase/auth';
import { ref, set, get, update, query, orderByChild, limitToLast, push } from 'firebase/database';
import { auth, database, googleProvider } from '../config/firebase';

export interface User {
  uid: string;
  email: string;
  name: string;
  avatar_url?: string;
  created_at?: string;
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

export class FirebaseApiService {
  // Convert Firebase User to our User type
  private static async getUserData(firebaseUser: FirebaseUser): Promise<User> {
    const userRef = ref(database, `users/${firebaseUser.uid}`);
    const snapshot = await get(userRef);
    
    if (snapshot.exists()) {
      return {
        uid: firebaseUser.uid,
        ...snapshot.val()
      };
    }
    
    // Return basic user data if profile doesn't exist
    return {
      uid: firebaseUser.uid,
      email: firebaseUser.email || '',
      name: firebaseUser.displayName || 'User',
      avatar_url: firebaseUser.photoURL || undefined
    };
  }

  // Register with email and password
  static async register(userData: {
    email: string;
    password: string;
    name: string;
  }): Promise<RegisterResponse> {
    try {
      // Create user account
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        userData.email,
        userData.password
      );

      // Create user profile in database
      const userRef = ref(database, `users/${userCredential.user.uid}`);
      const userProfile = {
        email: userData.email,
        name: userData.name,
        created_at: new Date().toISOString()
      };

      await set(userRef, userProfile);

      return {
        success: true,
        user: {
          uid: userCredential.user.uid,
          ...userProfile
        },
        message: 'Account created successfully'
      };
    } catch (error: any) {
      console.error('Registration error:', error);
      return {
        success: false,
        message: error.message || 'Registration failed'
      };
    }
  }

  // Login with email and password
  static async login(email: string, password: string): Promise<LoginResponse> {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = await this.getUserData(userCredential.user);
      
      // Get Firebase ID token
      const token = await userCredential.user.getIdToken();

      return {
        success: true,
        user,
        token,
        message: 'Login successful'
      };
    } catch (error: any) {
      console.error('Login error:', error);
      return {
        success: false,
        message: error.code === 'auth/wrong-password' || error.code === 'auth/user-not-found'
          ? 'Invalid email or password'
          : error.message || 'Login failed'
      };
    }
  }

  // Login with Google
  static async googleLogin(): Promise<LoginResponse> {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const firebaseUser = result.user;

      // Check if user profile exists, if not create it
      const userRef = ref(database, `users/${firebaseUser.uid}`);
      const snapshot = await get(userRef);

      if (!snapshot.exists()) {
        // Create new user profile for Google user
        const userProfile = {
          email: firebaseUser.email || '',
          name: firebaseUser.displayName || 'Google User',
          avatar_url: firebaseUser.photoURL || '',
          created_at: new Date().toISOString()
        };
        await set(userRef, userProfile);
      }

      const user = await this.getUserData(firebaseUser);
      const token = await firebaseUser.getIdToken();

      return {
        success: true,
        user,
        token,
        message: 'Google login successful'
      };
    } catch (error: any) {
      console.error('Google login error:', error);
      
      // Handle specific Firebase Auth errors
      let errorMessage = 'Google authentication failed';
      
      if (error.code === 'auth/configuration-not-found') {
        errorMessage = 'Google Sign-In is not configured. Please enable it in Firebase Console.';
      } else if (error.code === 'auth/popup-blocked') {
        errorMessage = 'Pop-up was blocked by your browser. Please allow pop-ups for this site.';
      } else if (error.code === 'auth/popup-closed-by-user') {
        errorMessage = 'Sign-in cancelled. Please try again.';
      } else if (error.code === 'auth/unauthorized-domain') {
        const currentDomain = window.location.hostname;
        errorMessage = `🚫 Domain "${currentDomain}" is not authorized.\n\n` +
          `To fix this:\n` +
          `1. Go to Firebase Console → Authentication → Settings\n` +
          `2. Scroll to "Authorized domains"\n` +
          `3. Click "Add domain"\n` +
          `4. Add: ${currentDomain}\n` +
          `5. Save and try again\n\n` +
          `For localhost, add: localhost`;
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      return {
        success: false,
        message: errorMessage
      };
    }
  }

  // Sign out
  static async signOut(): Promise<void> {
    await firebaseSignOut(auth);
  }

  // Get current user
  static getCurrentUser(): Promise<User | null> {
    return new Promise((resolve) => {
      const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
        unsubscribe();
        if (firebaseUser) {
          const user = await this.getUserData(firebaseUser);
          resolve(user);
        } else {
          resolve(null);
        }
      });
    });
  }

  // Update user profile
  static async updateProfile(uid: string, userData: Partial<User>): Promise<{ success: boolean; user?: User; message?: string }> {
    try {
      const userRef = ref(database, `users/${uid}`);
      await update(userRef, {
        ...userData,
        updated_at: new Date().toISOString()
      });

      const user = auth.currentUser;
      if (user) {
        const updatedUser = await this.getUserData(user);
        return {
          success: true,
          user: updatedUser,
          message: 'Profile updated successfully'
        };
      }

      return {
        success: false,
        message: 'User not authenticated'
      };
    } catch (error: any) {
      console.error('Update profile error:', error);
      return {
        success: false,
        message: error.message || 'Failed to update profile'
      };
    }
  }

  // Get user profile
  static async getUserProfile(uid: string): Promise<{ success: boolean; user?: User; message?: string }> {
    try {
      const userRef = ref(database, `users/${uid}`);
      const snapshot = await get(userRef);

      if (snapshot.exists()) {
        return {
          success: true,
          user: {
            uid,
            ...snapshot.val()
          }
        };
      }

      return {
        success: false,
        message: 'User not found'
      };
    } catch (error: any) {
      console.error('Get user profile error:', error);
      return {
        success: false,
        message: error.message || 'Failed to get user profile'
      };
    }
  }

  // Listen to authentication state changes
  static onAuthStateChange(callback: (user: User | null) => void): () => void {
    return onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const user = await this.getUserData(firebaseUser);
        callback(user);
      } else {
        callback(null);
      }
    });
  }
}

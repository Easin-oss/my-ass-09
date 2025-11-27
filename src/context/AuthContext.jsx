import React, { createContext, useState, useEffect, useContext } from 'react';
// import { auth } from '../firebase/config'; // Commented out until we implement real Firebase
import toast from 'react-hot-toast';

// Create Context
const AuthContext = createContext();

// Custom Hook
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Auth Provider Component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  // Initialize loading to true to check for persisted user first
  const [loading, setLoading] = useState(true);

  // Check for persisted user on mount (Simulating Firebase onAuthStateChanged)
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  // Mock login function
  const login = async (email, password) => {
    setLoading(true); // Start loading
    try {
      console.log('Login attempt:', email);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock user data
      const mockUser = {
        uid: '123',
        email: email,
        displayName: 'Test User',
        photoURL: null
      };
      
      setUser(mockUser);
      localStorage.setItem('user', JSON.stringify(mockUser)); // Persist session
      toast.success('Logged in successfully!');
      return { user: mockUser };
    } catch (error) {
      toast.error('Login failed: Invalid credentials');
      throw error;
    } finally {
      setLoading(false); // Stop loading regardless of success/error
    }
  };

  // Mock register function
  const register = async (email, password) => {
    setLoading(true);
    try {
      console.log('Register attempt:', email);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockUser = {
        uid: '456',
        email: email,
        displayName: 'New User',
        photoURL: null
      };
      
      setUser(mockUser);
      localStorage.setItem('user', JSON.stringify(mockUser));
      toast.success('Account created successfully!');
      return { user: mockUser };
    } catch (error) {
      toast.error('Registration failed');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Mock logout function
  const logout = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      setUser(null);
      localStorage.removeItem('user'); // Clear session
      toast.success('Logged out successfully!');
    } catch (error) {
      toast.error('Logout failed');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Mock update profile function
  const updateUserProfile = async (profile) => {
    setLoading(true);
    try {
      // Simulate delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setUser(prev => {
        const updated = { ...prev, ...profile };
        localStorage.setItem('user', JSON.stringify(updated)); // Update storage
        return updated;
      });
      toast.success('Profile updated successfully!');
    } catch (error) {
      toast.error('Profile update failed');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Mock reset password function
  const resetPassword = async (email) => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      toast.success('Password reset email sent to: ' + email);
    } catch (error) {
      toast.error('Password reset failed');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Mock Google sign in function
  const googleSignIn = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      const mockUser = {
        uid: 'google-123',
        email: 'user@gmail.com',
        displayName: 'Google User',
        photoURL: null
      };
      setUser(mockUser);
      localStorage.setItem('user', JSON.stringify(mockUser));
      toast.success('Signed in with Google successfully!');
      return { user: mockUser };
    } catch (error) {
      toast.error('Google sign-in failed');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Context value
  const value = {
    user,
    login,
    register,
    logout,
    updateUserProfile,
    resetPassword,
    googleSignIn,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
import React, { createContext, useState, useEffect, useContext } from 'react';
import { auth } from '../firebase/config';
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
  const [loading, setLoading] = useState(false);

  // Mock login function
  const login = async (email, password) => {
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
      toast.success('Logged in successfully!');
      return { user: mockUser };
    } catch (error) {
      toast.error('Login failed: Invalid credentials');
      throw error;
    }
  };

  // Mock register function
  const register = async (email, password) => {
    try {
      console.log('Register attempt:', email);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock user data
      const mockUser = {
        uid: '456',
        email: email,
        displayName: 'New User',
        photoURL: null
      };
      setUser(mockUser);
      toast.success('Account created successfully!');
      return { user: mockUser };
    } catch (error) {
      toast.error('Registration failed');
      throw error;
    }
  };

  // Mock logout function
  const logout = async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      setUser(null);
      toast.success('Logged out successfully!');
    } catch (error) {
      toast.error('Logout failed');
      throw error;
    }
  };

  // Mock update profile function
  const updateUserProfile = async (profile) => {
    try {
      setUser(prev => ({ 
        ...prev, 
        ...profile 
      }));
      toast.success('Profile updated successfully!');
    } catch (error) {
      toast.error('Profile update failed');
      throw error;
    }
  };

  // Mock reset password function
  const resetPassword = async (email) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      toast.success('Password reset email sent to: ' + email);
    } catch (error) {
      toast.error('Password reset failed');
      throw error;
    }
  };

  // Mock Google sign in function
  const googleSignIn = async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      const mockUser = {
        uid: 'google-123',
        email: 'user@gmail.com',
        displayName: 'Google User',
        photoURL: null
      };
      setUser(mockUser);
      toast.success('Signed in with Google successfully!');
      return { user: mockUser };
    } catch (error) {
      toast.error('Google sign-in failed');
      throw error;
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
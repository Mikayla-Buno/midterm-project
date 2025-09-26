/**
 * AuthContext.jsx - Global Authentication State Management
 * 
 * Requirements fulfilled:
 * - Global State Management: Context API for user authentication
 * - React Hooks: Integration with custom useLocalStorage hook
 * - Authentication: Simulated user authentication system
 * - Data Persistence: User session persistence across browser refreshes
 * - Code Quality: Clean, documented authentication provider
 * 
 * This context manages authentication state throughout the application,
 * providing login/logout functionality with localStorage persistence.
 */

import React, { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

// Create authentication context for global state management
const AuthContext = createContext();

/**
 * Custom hook for accessing authentication context
 * 
 * Purpose: Provides type-safe access to authentication state and functions
 * Error boundary prevents usage outside of AuthProvider
 * 
 * @returns {Object} Authentication context value with user state and auth functions
 * @throws {Error} If used outside AuthProvider
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  
  // Error boundary: Ensure hook is used within provider
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  
  return context;
};

/**
 * AuthProvider Component
 * 
 * Global State Management: Provides authentication state to entire application
 * Uses localStorage to persist user sessions across browser sessions
 * 
 * @param {Object} children - React components that need access to auth state
 */
export const AuthProvider = ({ children }) => {
  // Data Persistence: Store user data in localStorage
  // Key: 'user' - consistent storage identifier for user session
  // Default: null - represents logged out state
  const [user, setUser] = useLocalStorage('user', null);

  /**
   * Login function - Simulated authentication
   * 
   * Authentication: Creates a demo user session
   * In a real app, this would validate credentials against a backend
   * Sets user data in both local state and localStorage
   */
  const login = () => {
    // Create simulated user data
    // In production, this would come from authentication API
    const userData = {
      id: '1',                        // Unique user identifier
      name: 'Study Buddy',            // Display name
      email: 'user@studyspot.ph'      // User email
    };
    
    // Global State Management: Update user state
    // This triggers localStorage save via useLocalStorage hook
    setUser(userData);
  };

  /**
   * Logout function - Clear user session
   * 
   * Authentication: Removes user data and clears session
   * Sets user state to null, representing logged out state
   */
  const logout = () => {
    // Clear user state and localStorage
    setUser(null);
  };

  /**
   * Toggle login function - Convenience method
   * 
   * Real-world Features: Handles both login and logout in one function
   * Useful for login/logout buttons that change based on current state
   */
  const toggleLogin = () => {
    if (user) {
      logout();  // User is logged in, so log them out
    } else {
      login();   // User is logged out, so log them in
    }
  };

  /**
   * Context value object
   * 
   * Component-Based Architecture: Centralized authentication API
   * Provides all necessary authentication state and functions
   */
  const value = {
    user,                           // Current user object (null if not logged in)
    login,                         // Function to log user in
    logout,                        // Function to log user out
    toggleLogin,                   // Function to toggle login state
    isAuthenticated: !!user        // Boolean flag for authentication status
  };

  // Provide authentication context to all child components
  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
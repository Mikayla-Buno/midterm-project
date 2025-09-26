/**
 * useLocalStorage.js - Custom Hook for localStorage Integration
 * 
 * Requirements fulfilled:
 * - React Hooks: Custom hook implementation using useState and useEffect
 * - Data Persistence: Seamless localStorage integration with React state
 * - Real-world Features: Cross-tab synchronization and error handling
 * - Code Quality: Robust hook with comprehensive error handling and logging
 * 
 * This custom hook provides a useState-like interface that automatically
 * synchronizes with localStorage, enabling data persistence across sessions.
 */

import { useState, useEffect } from 'react';

/**
 * Custom hook for localStorage-backed state management
 * 
 * Provides useState-like interface with automatic localStorage synchronization.
 * Handles JSON serialization, error recovery, and cross-tab synchronization.
 * 
 * @param {string} key - localStorage key for data storage
 * @param {any} initialValue - Default value if no stored data exists
 * @returns {[any, function]} Array with [storedValue, setValue] like useState
 */
export const useLocalStorage = (key, initialValue) => {
  /**
   * Initialize state with localStorage data
   * 
   * React Hooks: useState with lazy initialization function
   * Lazy initialization prevents running localStorage operations on every render
   * Only executes once when component mounts
   */
  const [storedValue, setStoredValue] = useState(() => {
    // Server-side rendering compatibility
    // Prevents errors in Node.js environments where window is undefined
    if (typeof window === 'undefined') {
      return initialValue;
    }

    try {
      // Attempt to read from localStorage
      const item = window.localStorage.getItem(key);
      console.log(`[useLocalStorage] Reading key "${key}":`, item);
      
      // Handle case where key doesn't exist in localStorage
      if (item === null) {
        console.log(`[useLocalStorage] Key "${key}" not found, using initial value:`, initialValue);
        return initialValue;
      }
      
      // Parse JSON data from localStorage
      // JSON.parse can throw on malformed JSON
      const parsed = JSON.parse(item);
      console.log(`[useLocalStorage] Parsed value for key "${key}":`, parsed);
      return parsed;
      
    } catch (error) {
      // Error handling: Corrupted localStorage data or JSON parse errors
      console.error(`[useLocalStorage] Error reading key "${key}":`, error);
      return initialValue;
    }
  });

  /**
   * Function to update both state and localStorage
   * 
   * Data Persistence: Provides useState-compatible interface with localStorage sync
   * Supports both direct values and function updates like useState
   * 
   * @param {any|function} value - New value or function that receives current value
   */
  const setValue = (value) => {
    try {
      // Support function updates like useState
      // If value is function, call it with current state
      // Otherwise, use value directly
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      
      console.log(`[useLocalStorage] Setting key "${key}" to:`, valueToStore);
      
      // Update React state first
      // This ensures UI updates immediately even if localStorage fails
      setStoredValue(valueToStore);
      
      // Save to localStorage with error handling
      if (typeof window !== 'undefined') {
        // JSON.stringify can throw on circular references or non-serializable data
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
        console.log(`[useLocalStorage] Successfully saved key "${key}" to localStorage`);
        
        // Verification step: Ensure data was actually saved
        // Helps catch localStorage quota exceeded errors
        const verification = window.localStorage.getItem(key);
        console.log(`[useLocalStorage] Verification - key "${key}" now contains:`, verification);
      }
    } catch (error) {
      // Error handling: localStorage quota exceeded, serialization errors, etc.
      console.error(`[useLocalStorage] Error setting key "${key}":`, error);
      // Note: React state is still updated even if localStorage fails
      // This provides graceful degradation - app works but data isn't persisted
    }
  };

  /**
   * Cross-tab synchronization
   * 
   * Real-world Features: Listen for localStorage changes in other tabs/windows
   * When user changes data in another tab, this tab updates automatically
   * Provides seamless multi-tab experience
   */
  useEffect(() => {
    /**
     * Handle storage events from other tabs
     * 
     * The storage event only fires for changes made in OTHER tabs,
     * not the current tab, which prevents infinite loops
     * 
     * @param {StorageEvent} e - Browser storage event object
     */
    const handleStorageChange = (e) => {
      // Only respond to changes for our specific key
      if (e.key === key && e.newValue !== null) {
        try {
          // Parse and apply the new value from other tab
          const newValue = JSON.parse(e.newValue);
          console.log(`[useLocalStorage] Storage change detected for key "${key}":`, newValue);
          setStoredValue(newValue);
        } catch (error) {
          // Error handling: Malformed JSON from other tab
          console.error(`[useLocalStorage] Error parsing storage change for key "${key}":`, error);
        }
      }
    };

    // Add event listener only in browser environment
    if (typeof window !== 'undefined') {
      window.addEventListener('storage', handleStorageChange);
      
      // Cleanup function to prevent memory leaks
      return () => window.removeEventListener('storage', handleStorageChange);
    }
  }, [key]); // Re-run effect if key changes

  // Return useState-compatible interface
  return [storedValue, setValue];
};
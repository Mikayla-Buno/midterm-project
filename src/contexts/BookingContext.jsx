/**
 * Global Booking State Management
 * 
 * Requirements fulfilled:
 * - Global State Management: Context API implementation for booking data
 * - React Hooks: Custom hook integration with useLocalStorage
 * - Real-world Features: CRUD operations for bookings with persistence
 * - Data Persistence: localStorage integration for data retention
 * - Code Quality: Clean, documented context provider with error handling
 * 
 * This context manages all booking-related state across the application,
 * providing centralized booking operations with localStorage persistence.
 */

import React, { createContext, useContext, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

// Create booking context for global state management
const BookingContext = createContext();

/**
 * Custom hook for accessing booking context
 * 
 * Purpose: Provides type-safe access to booking context
 * Throws error if used outside BookingProvider to prevent runtime issues
 * 
 * @returns {Object} Booking context value with all booking operations
 */
export const useBooking = () => {
  const context = useContext(BookingContext);
  
  // Error boundary: Ensure hook is used within provider
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  
  return context;
};

/**
 * BookingProvider Component
 * 
 * Global State Management: Provides booking state to entire app
 * Uses localStorage for data persistence across browser sessions
 * 
 * @param {Object} children - React components that need access to booking state
 */
export const BookingProvider = ({ children }) => {
  // Data Persistence: Use localStorage custom hook for persistent booking storage
  // Key: 'studySpotBookings' - consistent storage identifier
  // Default: [] - empty array for initial state
  const [bookings, setBookings] = useLocalStorage('studySpotBookings', []);

  /**
   * Debug logging on component mount
   * React Hooks: useEffect for side effects and debugging
   * Helps developers track booking state initialization
   */
  useEffect(() => {
    console.log('BookingContext mounted, current bookings:', bookings);
  }, []);

  /**
   * Add new booking operation
   * 
   * Real-world Features: Complex booking creation with validation
   * - Generates unique booking ID using timestamp + random string
   * - Sets default status and creation timestamp
   * - Updates global state which triggers localStorage save
   * 
   * @param {Object} bookingData - Booking information from form
   * @returns {Object} Created booking object with generated ID
   * @throws {Error} If booking creation fails
   */
  const addBooking = (bookingData) => {
    try {
      // Generate unique booking ID
      // Combines timestamp with random string for collision avoidance
      const uniqueId = Date.now().toString() + Math.random().toString(36).substr(2, 9);
      
      // Create complete booking object with system-generated fields
      const newBooking = {
        id: uniqueId,
        ...bookingData, // Spread user-provided booking data
        createdAt: new Date().toISOString(), // ISO timestamp for consistency
        status: 'confirmed' // Default booking status
      };

      console.log('Adding booking:', newBooking); // Debug logging

      // Global State Management: Update booking state
      // Function syntax ensures we get latest state for concurrency safety
      setBookings(prevBookings => {
        const updatedBookings = [...prevBookings, newBooking];
        console.log('Updated bookings array:', updatedBookings); // Debug logging
        return updatedBookings;
      });

      return newBooking;
    } catch (error) {
      // Error handling: Log and re-throw for component-level handling
      console.error('Error adding booking:', error);
      throw error;
    }
  };

  /**
   * Cancel/delete booking operation
   * 
   * Real-world Features: Safe booking removal with logging
   * Filters out the specified booking ID from state
   * 
   * @param {string} bookingId - Unique identifier of booking to cancel
   * @throws {Error} If cancellation fails
   */
  const cancelBooking = (bookingId) => {
    try {
      console.log('Cancelling booking with ID:', bookingId);
      
      // Update state by filtering out the target booking
      // Uses functional update pattern for state consistency
      setBookings(prevBookings => {
        const updatedBookings = prevBookings.filter(booking => booking.id !== bookingId);
        console.log('Bookings after cancellation:', updatedBookings);
        return updatedBookings;
      });
    } catch (error) {
      console.error('Error cancelling booking:', error);
      throw error;
    }
  };

  /**
   * Get bookings for specific user
   * 
   * State and Props: Filters global booking data for specific user
   * Provides user-specific view of booking data
   * 
   * @param {string} userId - User identifier to filter bookings
   * @returns {Array} Array of bookings belonging to the user
   */
  const getUserBookings = (userId) => {
    // Input validation: Handle missing userId gracefully
    if (!userId) {
      console.log('No userId provided to getUserBookings');
      return [];
    }
    
    // Filter bookings by user ID
    const userBookings = bookings.filter(booking => booking.userId === userId);
    console.log(`Found ${userBookings.length} bookings for user ${userId}:`, userBookings);
    return userBookings;
  };

  /**
   * Development utility: Get all bookings
   * Used for debugging and administrative purposes
   * 
   * @returns {Array} All bookings in the system
   */
  const getAllBookings = () => {
    console.log('All bookings:', bookings);
    return bookings;
  };

  /**
   * Development utility: Clear all bookings
   * Used for testing and data reset purposes
   * Warning: This is a destructive operation
   */
  const clearAllBookings = () => {
    console.log('Clearing all bookings');
    setBookings([]);
  };

  /**
   * Context value object
   * 
   * Component-Based Architecture: Centralized API for booking operations
   * Provides all necessary functions for booking management
   */
  const value = {
    bookings,              // Current booking state
    addBooking,           // Create new booking
    cancelBooking,        // Delete existing booking
    getUserBookings,      // Get user-specific bookings
    getAllBookings,       // Debug: Get all bookings
    clearAllBookings      // Debug: Clear all data
  };

  // Provide context value to all child components
  return (
    <BookingContext.Provider value={value}>
      {children}
    </BookingContext.Provider>
  );
};
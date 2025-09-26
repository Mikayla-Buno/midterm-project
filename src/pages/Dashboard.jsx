/**
 * Requirements fulfilled:
 * - Global State Management: Uses Context API for auth and booking state
 * - Protected Dashboard: Route protection handled by ProtectedRoute wrapper
 * - Booking Management: Display and cancel user bookings
 * - React Hooks: useState for modal state management
 * - Real-world Features: Formatted dates, confirmation modals
 * - Code Quality: Clean component structure with proper documentation
 */

import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useBooking } from '../contexts/BookingContext';
import ConfirmationModal from '../components/ConfirmationModal';

const Dashboard = () => {
  // Global State Management: Context API usage for user and booking data
  const { user } = useAuth();
  const { getUserBookings, cancelBooking } = useBooking();
  
  // React Hooks: Local state for modal management
  const [cancelModal, setCancelModal] = useState({ isOpen: false, booking: null });

  // Get user's bookings from global state
  const userBookings = getUserBookings(user?.id);

  /**
   * Modal handlers for booking cancellation
   * Real-world Features: Confirmation before destructive actions
   */
  const handleCancelClick = (booking) => {
    setCancelModal({ isOpen: true, booking });
  };

  const handleCancelConfirm = () => {
    if (cancelModal.booking) {
      // Global State Management: Update booking state
      cancelBooking(cancelModal.booking.id);
      setCancelModal({ isOpen: false, booking: null });
    }
  };

  const handleCancelClose = () => {
    setCancelModal({ isOpen: false, booking: null });
  };

  /**
   * Date formatting utility
   * Real-world Features: User-friendly date display
   */
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  /**
   * Time formatting utility
   * Real-world Features: 12-hour time format display
   */
  const formatTime = (timeString) => {
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          {/* Page header */}
          <div className="text-center mb-10">
            <h1 className="text-4xl font-elegant gradient-text mb-3">
              My Dashboard
            </h1>
            <p className="text-gray-600 font-base text-lg">
              Welcome back, <span className="font-medium text-gray-800">{user?.name}</span>. 
              Here are your study space reservations.
            </p>
          </div>

          {/* Empty state handling */}
          {userBookings.length === 0 ? (
            <div className="refined-card p-12 text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-6 gentle-float">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#9B7EBD" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 19.5C4 18.837 4.263 18.201 4.732 17.732C5.201 17.263 5.837 17 6.5 17H20V4H6.5C5.837 4 5.201 4.263 4.732 4.732C4.263 5.201 4 5.837 4 6.5V19.5Z"/>
                  <path d="M4 19.5C4 18.837 4.263 18.201 4.732 17.732C5.201 17.263 5.837 17 6.5 17H20V20H6.5C5.837 20 5.201 19.737 4.732 19.268C4.263 18.799 4 18.163 4 17.5V19.5Z"/>
                </svg>
              </div>
              <h3 className="text-2xl font-elegant text-gray-800 mb-3">No bookings yet</h3>
              <p className="text-gray-600 mb-6 font-base">
                Start exploring premium study spaces and create your perfect learning environment.
              </p>
              <a
                href="/"
                className="elegant-button px-8 py-3 inline-block font-base font-medium text-white no-underline"
              >
                Explore Study Spaces
              </a>
            </div>
          ) : (
            // Booking list display
            <div className="space-y-6">
              {userBookings.map(booking => (
                <div key={booking.id} className="refined-card p-6">
                  <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-6">
                    {/* Booking information */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-4">
                        <h3 className="text-2xl font-elegant text-gray-800">{booking.spaceName}</h3>
                        {/* Status badge using palette colors only */}
                        <span className="status-badge px-3 py-1 rounded-full text-sm font-medium">
                          {booking.status}
                        </span>
                      </div>
                      
                      {/* Booking details grid - removed guests section */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-600 font-base">
                        <div className="flex items-center space-x-3">
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                            <line x1="16" y1="2" x2="16" y2="6"/>
                            <line x1="8" y1="2" x2="8" y2="6"/>
                            <line x1="3" y1="10" x2="21" y2="10"/>
                          </svg>
                          <span>{formatDate(booking.date)}</span>
                        </div>
                        
                        <div className="flex items-center space-x-3">
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="10"/>
                            <polyline points="12,6 12,12 16,14"/>
                          </svg>
                          <div>
                            <span>{formatTime(booking.startTime)} - {formatTime(booking.endTime)}</span>
                            {booking.description && (
                              <p className="text-xs text-gray-500">{booking.description}</p>
                            )}
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-3">
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                            <path d="M2 17l10 5 10-5"/>
                            <path d="M2 12l10 5 10-5"/>
                          </svg>
                          <span>Booking ID: #{booking.id.slice(-6)}</span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Action buttons using only palette colors */}
                    <div className="flex flex-col sm:flex-row gap-3">
                      <button
                        onClick={() => handleCancelClick(booking)}
                        className="warning-button px-6 py-2.5 font-base font-medium"
                      >
                        Cancel Booking
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Real-world Features: Confirmation modal for destructive actions */}
      <ConfirmationModal
        isOpen={cancelModal.isOpen}
        onClose={handleCancelClose}
        onConfirm={handleCancelConfirm}
        booking={cancelModal.booking}
      />
    </div>
  );
};

export default Dashboard;
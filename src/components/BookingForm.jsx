/**
 * Requirements fulfilled:
 * - Form Handling: Controlled components for user input
 * - State and Props: Managing form data flow
 * - React Hooks: useState for form state management
 * - Global State Management: Auth and Booking contexts
 * - Real-world Features: Enhanced conflict checking, user double-booking prevention, overnight confirmation
 * - Code Quality: Clean, documented component structure
 */

import React, { useState, useMemo } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useBooking } from '../contexts/BookingContext';
import { useNavigate } from 'react-router-dom';
import spacesData from '../data/spaces.json';

const BookingForm = ({ spaceId, spaceName }) => {
  // Global State Management: Using Context API for authentication and booking state
  const { user, isAuthenticated } = useAuth();
  const { addBooking, bookings } = useBooking();
  const navigate = useNavigate();
 
  // State and Props: Local state management for form data
  const [formData, setFormData] = useState({
    date: '',
    startTime: '09:00',
    endTime: '17:00'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState({ type: '', content: '' });
  const [errors, setErrors] = useState({});
  
  // States for overnight booking confirmation
  const [showOvernightConfirm, setShowOvernightConfirm] = useState(false);
  const [pendingBooking, setPendingBooking] = useState(null);

  // Get space data for operating hours validation
  const space = spacesData.find(s => s.id === parseInt(spaceId));
  const is24_7 = space && (space.hours.toLowerCase().includes('24/7') || space.hours.toLowerCase().includes('open 24'));
  
  /**
   * Generate time options based on space operating hours
   * Real-world Features: Dynamic time slots based on business hours
   */
  const timeOptions = useMemo(() => {
    if (!space) return [];

    const hours = space.hours.toLowerCase();
    
    // Handle 24/7 operations - show all 24 hours
    if (hours.includes('24/7') || hours.includes('open 24')) {
      return Array.from({ length: 24 }, (_, i) => {
        const hour = i;
        const time24 = `${hour.toString().padStart(2, '0')}:00`;
        const time12 = hour === 0 ? '12:00 AM' : 
                     hour < 12 ? `${hour}:00 AM` : 
                     hour === 12 ? '12:00 PM' : 
                     `${hour - 12}:00 PM`;
        return { value: time24, label: time12 };
      });
    }

    // Parse operating hours (e.g., "9:00 AM - 9:00 PM")
    const timeMatch = hours.match(/(\d+):?(\d+)?\s*(am|pm).*?(\d+):?(\d+)?\s*(am|pm)/i);
    
    if (timeMatch) {
      let [, startHour, startMin = '00', startPeriod, endHour, endMin = '00', endPeriod] = timeMatch;
      
      // Convert to 24-hour format
      startHour = parseInt(startHour);
      endHour = parseInt(endHour);
      
      if (startPeriod.toLowerCase() === 'pm' && startHour !== 12) startHour += 12;
      if (startPeriod.toLowerCase() === 'am' && startHour === 12) startHour = 0;
      if (endPeriod.toLowerCase() === 'pm' && endHour !== 12) endHour += 12;
      if (endPeriod.toLowerCase() === 'am' && endHour === 12) endHour = 0;

      // Generate hourly slots within operating hours (inclusive of end hour)
      const options = [];
      for (let hour = startHour; hour <= endHour; hour++) {
        const time24 = `${hour.toString().padStart(2, '0')}:00`;
        const time12 = hour === 0 ? '12:00 AM' : 
                      hour < 12 ? `${hour}:00 AM` : 
                      hour === 12 ? '12:00 PM' : 
                      `${hour - 12}:00 PM`;
        options.push({ value: time24, label: time12 });
      }
      return options;
    }

    // Default fallback (9 AM - 9 PM)
    return Array.from({ length: 13 }, (_, i) => {
      const hour = i + 9;
      const time24 = `${hour.toString().padStart(2, '0')}:00`;
      const time12 = hour <= 12 ? `${hour}:00 AM` : `${hour - 12}:00 PM`;
      return { value: time24, label: time12 };
    });
  }, [space]);

  /**
   * Check if booking is overnight and requires confirmation
   */
  const isOvernightBooking = (startTime, endTime) => {
    const startHour = parseInt(startTime.split(':')[0]);
    const endHour = parseInt(endTime.split(':')[0]);
    return endHour < startHour || (endHour === startHour && endTime < startTime);
  };

  /**
   * Convert time to minutes for easier comparison
   */
  const timeToMinutes = (time) => {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
  };

  /**
   * Check if two time ranges overlap
   */
  const timesOverlap = (start1, end1, start2, end2) => {
    const start1Min = timeToMinutes(start1);
    const end1Min = timeToMinutes(end1);
    const start2Min = timeToMinutes(start2);
    const end2Min = timeToMinutes(end2);

    // Handle overnight bookings by adding 24 hours (1440 minutes) to end times that are smaller than start times
    const adjustedEnd1 = end1Min < start1Min ? end1Min + 1440 : end1Min;
    const adjustedEnd2 = end2Min < start2Min ? end2Min + 1440 : end2Min;

    // Check for overlap: start1 < end2 && start2 < end1
    return start1Min < adjustedEnd2 && start2Min < adjustedEnd1;
  };

  /**
   * Get booking description with clear day information
   * Real-world Features: Clear description of booking duration including multi-day scenarios
   */
  const getBookingDescription = (startTime, endTime, date) => {
    if (!startTime || !endTime || !date) return '';

    const startHour = parseInt(startTime.split(':')[0]);
    const endHour = parseInt(endTime.split(':')[0]);
    const startTime12 = timeOptions.find(t => t.value === startTime)?.label || startTime;
    const endTime12 = timeOptions.find(t => t.value === endTime)?.label || endTime;

    const bookingDate = new Date(date);
    const nextDay = new Date(bookingDate);
    nextDay.setDate(nextDay.getDate() + 1);
    
    const formatDate = (dateObj) => {
      return dateObj.toLocaleDateString('en-US', { 
        weekday: 'short', 
        month: 'short', 
        day: 'numeric' 
      });
    };

    // Same time = full day (24 hours)
    if (startTime === endTime) {
      return `Full day: ${startTime12} (${formatDate(bookingDate)}) to ${endTime12} (${formatDate(nextDay)})`;
    }

    // End time is earlier in the day than start time = overnight booking
    if (isOvernightBooking(startTime, endTime)) {
      return `Overnight: ${startTime12} (${formatDate(bookingDate)}) to ${endTime12} (${formatDate(nextDay)})`;
    }

    // Regular same-day booking
    return `Same day: ${startTime12} to ${endTime12} on ${formatDate(bookingDate)}`;
  };

  /**
   * Calculate booking duration in hours
   * Handles overnight and multi-day bookings
   */
  const getBookingDuration = () => {
    const startHour = parseInt(formData.startTime.split(':')[0]);
    const endHour = parseInt(formData.endTime.split(':')[0]);

    if (formData.startTime === formData.endTime) {
      return 24; // Full day
    }

    if (endHour < startHour) {
      return (24 - startHour) + endHour; // Overnight
    }

    return endHour - startHour; // Same day
  };

  /**
   * ENHANCED: Check for booking conflicts with detailed conflict detection
   * Real-world Features: Prevent double-booking validation with multi-day support
   */
  const checkBookingConflicts = (newBooking) => {
    if (!user) return { hasConflict: false };

    const conflicts = {
      sameSpaceConflicts: [],
      userDoubleBookings: [],
      exactDuplicates: []
    };

    bookings.forEach(existingBooking => {
      // Skip if same booking (for updates) or different date
      if (existingBooking.date !== newBooking.date) return;

      // Check for exact duplicate bookings (same user, same space, same time)
      if (existingBooking.spaceId === newBooking.spaceId && 
          existingBooking.userId === newBooking.userId &&
          existingBooking.startTime === newBooking.startTime &&
          existingBooking.endTime === newBooking.endTime) {
        conflicts.exactDuplicates.push(existingBooking);
        return;
      }

      // Check if times overlap
      const timesConflict = timesOverlap(
        newBooking.startTime, 
        newBooking.endTime,
        existingBooking.startTime, 
        existingBooking.endTime
      );

      if (timesConflict) {
        // Same space conflict (space is already booked by someone else)
        if (existingBooking.spaceId === newBooking.spaceId && 
            existingBooking.userId !== user.id) {
          conflicts.sameSpaceConflicts.push(existingBooking);
        }

        // User double-booking (user trying to be in two places at once)
        if (existingBooking.userId === user.id && 
            existingBooking.spaceId !== newBooking.spaceId) {
          conflicts.userDoubleBookings.push(existingBooking);
        }
      }
    });

    return {
      hasConflict: conflicts.sameSpaceConflicts.length > 0 || 
                   conflicts.userDoubleBookings.length > 0 || 
                   conflicts.exactDuplicates.length > 0,
      ...conflicts
    };
  };

  /**
   * Generate conflict message based on conflict type
   */
  const getConflictMessage = (conflicts) => {
    const messages = [];
    
    if (conflicts.exactDuplicates.length > 0) {
      messages.push("⚠️ You already have an identical booking for this exact time and space.");
    }
    
    if (conflicts.sameSpaceConflicts.length > 0) {
      const conflict = conflicts.sameSpaceConflicts[0];
      const conflictStartTime = timeOptions.find(t => t.value === conflict.startTime)?.label || conflict.startTime;
      const conflictEndTime = timeOptions.find(t => t.value === conflict.endTime)?.label || conflict.endTime;
      
      messages.push(
        `🚫 This space is already booked by ${conflict.userName} from ${conflictStartTime} to ${conflictEndTime}. Please choose a different time or date.`
      );
    }
    
    if (conflicts.userDoubleBookings.length > 0) {
      const conflict = conflicts.userDoubleBookings[0];
      const conflictStartTime = timeOptions.find(t => t.value === conflict.startTime)?.label || conflict.startTime;
      const conflictEndTime = timeOptions.find(t => t.value === conflict.endTime)?.label || conflict.endTime;
      
      messages.push(
        `📅 You already have a booking at "${conflict.spaceName}" from ${conflictStartTime} to ${conflictEndTime} on this date. You cannot be in two places at once! Please check your bookings and choose a different time.`
      );
    }

    return messages.join('\n\n');
  };

  /**
   * Form validation with operating hours check
   * Form Handling: Comprehensive input validation
   */
  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.date) {
      newErrors.date = 'Please select a date';
    }
    
    // For regular spaces, end time should be after start time on same day
    // For 24/7 spaces, allow overnight bookings
    if (!is24_7 && formData.startTime >= formData.endTime) {
      newErrors.time = 'End time must be after start time for regular operating hours';
    }

    // Validate minimum booking duration (1 hour)
    const duration = getBookingDuration();
    if (duration < 1) {
      newErrors.time = 'Minimum booking duration is 1 hour';
    }

    // Validate maximum booking duration (24 hours)
    if (duration > 24) {
      newErrors.time = 'Maximum booking duration is 24 hours';
    }

    // Validate times are within operating hours
    if (space && timeOptions.length > 0) {
      const validTimes = timeOptions.map(option => option.value);
      if (!validTimes.includes(formData.startTime) || !validTimes.includes(formData.endTime)) {
        newErrors.time = `Booking times must be within operating hours: ${space.hours}`;
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * UPDATED: Handle form submission with enhanced conflict checking and overnight confirmation
   * React Hooks: useState for managing submission state
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: '', content: '' });
    setErrors({});
   
    // Authentication check
    if (!isAuthenticated) {
      setMessage({ 
        type: 'warning', 
        content: 'Please login to make a booking. You will be redirected to the login page.' 
      });
      setTimeout(() => navigate('/login'), 2000);
      return;
    }

    if (!validateForm()) {
      return;
    }

    // Create the booking object for conflict checking
    const booking = {
      spaceId: parseInt(spaceId),
      spaceName,
      userId: user.id,
      userName: user.name,
      date: formData.date,
      startTime: formData.startTime,
      endTime: formData.endTime,
      duration: getBookingDuration(),
      description: getBookingDescription(formData.startTime, formData.endTime, formData.date),
      status: 'pending',
      createdAt: new Date().toISOString()
    };

    // ENHANCED: Check for conflicts before proceeding
    const conflictCheck = checkBookingConflicts(booking);
    
    if (conflictCheck.hasConflict) {
      const conflictMessage = getConflictMessage(conflictCheck);
      setMessage({ 
        type: 'error', 
        content: conflictMessage
      });
      return;
    }

    // Check if this is an overnight booking that needs confirmation
    if (is24_7 && isOvernightBooking(formData.startTime, formData.endTime) && !showOvernightConfirm) {
      setPendingBooking(booking);
      setShowOvernightConfirm(true);
      return;
    }

    await processBooking();
  };

  /**
   *Process the actual booking after confirmation
   */
  const processBooking = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);

    try {
      const booking = pendingBooking || {
        spaceId: parseInt(spaceId),
        spaceName,
        userId: user.id,
        userName: user.name,
        date: formData.date,
        startTime: formData.startTime,
        endTime: formData.endTime,
        duration: getBookingDuration(),
        description: getBookingDescription(formData.startTime, formData.endTime, formData.date),
        status: 'confirmed',
        createdAt: new Date().toISOString()
      };

      // Final conflict check (in case something changed while confirming overnight booking)
      const conflictCheck = checkBookingConflicts(booking);
      
      if (conflictCheck.hasConflict) {
        const conflictMessage = getConflictMessage(conflictCheck);
        setMessage({ 
          type: 'error', 
          content: conflictMessage
        });
        return;
      }

      // Global State Management: Add booking to context
      addBooking(booking);
      
      setMessage({ 
        type: 'success', 
        content: `Booking confirmed! ${getBookingDescription(formData.startTime, formData.endTime, formData.date)}` 
      });
      
      // Reset form and confirmation state
      setFormData({
        date: '',
        startTime: timeOptions[0]?.value || '09:00',
        endTime: timeOptions[timeOptions.length - 1]?.value || '17:00'
      });
      setShowOvernightConfirm(false);
      setPendingBooking(null);

      // Routing: Navigate to dashboard
      setTimeout(() => {
        navigate('/dashboard/my-bookings');
      }, 3000);

    } catch (error) {
      console.error('Error creating booking:', error);
      setMessage({ 
        type: 'error', 
        content: 'There was an error processing your booking. Please try again.' 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  /**
   * Handle confirmation of overnight booking
   */
  const confirmOvernightBooking = () => {
    setShowOvernightConfirm(false);
    processBooking();
  };

  /**
   * Cancel overnight booking confirmation
   */
  const cancelOvernightBooking = () => {
    setShowOvernightConfirm(false);
    setPendingBooking(null);
    setMessage({ type: 'info', content: 'Please adjust your booking times if needed.' });
  };

  /**
   * Form input change handler
   * Form Handling: Controlled component implementation
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear errors when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }

    // Clear messages when user changes form data
    if (message.content) {
      setMessage({ type: '', content: '' });
    }
  };

  const handleDateClick = () => {
    if (!isAuthenticated) {
      setMessage({ 
        type: 'warning', 
        content: 'Please login first to select a booking date.' 
      });
    }
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="refined-card p-6 sticky top-24">
      <h3 className="text-2xl font-elegant text-gray-800 mb-6">Reserve Your Spot</h3>
      
      {/* Operating Hours Display */}
      {space && (
        <div className="mb-4 p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-100">
          <p className="text-sm font-base text-gray-700">
            <span className="font-medium">Operating Hours:</span> {space.hours}
          </p>
          {is24_7 && (
            <p className="text-xs font-base text-purple-600 mt-1">
              • Overnight bookings available<br/>
              • 7PM-11PM = Same day unless crossing midnight
            </p>
          )}
        </div>
      )}

      {/* Overnight Booking Confirmation Modal */}
      {showOvernightConfirm && pendingBooking && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 max-w-md mx-4">
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🌙</span>
              </div>
              
              <h3 className="text-xl font-bold text-gray-800 mb-2">Overnight Booking</h3>
              
              <p className="text-gray-600 mb-4">
                Your booking crosses midnight. This is an <strong>overnight reservation</strong>:
              </p>
              
              <div className="bg-yellow-50 p-4 rounded-lg mb-4">
                <p className="font-medium">
                  {getBookingDescription(
                    pendingBooking.startTime, 
                    pendingBooking.endTime, 
                    pendingBooking.date
                  )}
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  Duration: {getBookingDuration()} hours
                </p>
              </div>
              
              <p className="text-sm text-gray-500 mb-4">
                Please confirm this is correct before proceeding.
              </p>
              
              <div className="flex space-x-4">
                <button
                  onClick={cancelOvernightBooking}
                  className="flex-1 bg-gray-200 text-gray-800 py-2 rounded-full hover:bg-gray-300 transition-colors"
                >
                  Adjust Times
                </button>
                <button
                  onClick={confirmOvernightBooking}
                  className="flex-1 bg-green-500 text-white py-2 rounded-full hover:bg-green-600 transition-colors"
                >
                  Confirm Overnight
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
     
      {/* State and Props: Message display system */}
      {message.content && (
        <div className={`mb-6 p-4 ${
          message.type === 'success' ? 'message-success' : 
          message.type === 'error' ? 'message-error' : 
          message.type === 'info' ? 'message-info' : 'message-warning'
        }`}>
          <div className="font-base font-medium whitespace-pre-line">{message.content}</div>
          {(message.type === 'error' && (message.content.includes('already have a booking') || message.content.includes('already booked'))) && (
            <div className="mt-3 pt-3 border-t border-white border-opacity-20">
              <button
                onClick={() => navigate('/dashboard/my-bookings')}
                className="text-sm underline hover:no-underline font-medium text-current"
              >
                View Your Bookings →
              </button>
            </div>
          )}
        </div>
      )}

      {/* Form Handling: Controlled form component */}
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 font-base">Date</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            onClick={handleDateClick}
            min={today}
            required
            disabled={!isAuthenticated}
            className={`w-full px-4 py-3 refined-input ${errors.date ? 'border-red-400' : ''} ${!isAuthenticated ? 'opacity-60 cursor-not-allowed' : ''}`}
          />
          {errors.date && <p className="text-red-500 text-sm mt-1 font-base">{errors.date}</p>}
        </div>
       
        {/* Real-world Features: Dynamic time slots based on operating hours */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 font-base">Start Time</label>
            <select
              name="startTime"
              value={formData.startTime}
              onChange={handleChange}
              disabled={!isAuthenticated}
              className={`w-full px-4 py-3 refined-input ${!isAuthenticated ? 'opacity-60 cursor-not-allowed' : ''}`}
            >
              {timeOptions.map((time) => (
                <option key={time.value} value={time.value}>
                  {time.label}
                </option>
              ))}
            </select>
          </div>
         
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 font-base">End Time</label>
            <select
              name="endTime"
              value={formData.endTime}
              onChange={handleChange}
              disabled={!isAuthenticated}
              className={`w-full px-4 py-3 refined-input ${!isAuthenticated ? 'opacity-60 cursor-not-allowed' : ''}`}
            >
              {timeOptions.map((time) => (
                <option key={time.value} value={time.value}>
                  {time.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        {errors.time && <p className="text-red-500 text-sm font-base">{errors.time}</p>}
        
        {/* Booking Duration Preview with overnight indication */}
        {formData.startTime && formData.endTime && formData.date && (
          <div className={`p-3 rounded-lg border ${
            isOvernightBooking(formData.startTime, formData.endTime) 
              ? 'bg-yellow-50 border-yellow-200' 
              : 'bg-blue-50 border-blue-100'
          }`}>
            <p className="text-sm font-base text-gray-700">
              <span className="font-medium">Booking Schedule:</span>{' '}
              {getBookingDescription(formData.startTime, formData.endTime, formData.date)}
            </p>
            <p className="text-xs font-base text-gray-600 mt-1">
              Total: {getBookingDuration()} hours •{' '}
              {isOvernightBooking(formData.startTime, formData.endTime) 
                ? '🌙 Overnight booking' 
                : '☀️ Same day booking'
              }
            </p>
          </div>
        )}
       
        {/* Form submission button */}
        <button
          type="submit"
          disabled={isSubmitting || !isAuthenticated}
          className={`w-full elegant-button py-4 font-base text-lg font-medium ${
            (isSubmitting || !isAuthenticated) ? 'opacity-60 cursor-not-allowed' : ''
          }`}
        >
          {isSubmitting 
            ? 'Processing Booking...' 
            : isAuthenticated 
              ? 'Confirm Booking'
              : 'Login to Book'
          }
        </button>
      </form>
      
      {/* Authentication prompt */}
      {!isAuthenticated && (
        <div className="mt-4 text-center">
          <p className="text-gray-500 text-sm font-base">
            Please log in to access booking functionality
          </p>
        </div>
      )}
    </div>
  );
};

export default BookingForm;
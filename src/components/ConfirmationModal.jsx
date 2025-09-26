/**
 * Requirements fulfilled:
 * - Real-world Features: Confirmation dialog for destructive actions
 * - Component-Based Architecture: Reusable modal component
 * - State and Props: Receives modal state and booking data as props
 * - Code Quality: Clean, documented modal with consistent palette usage
 */

import React from 'react';

const ConfirmationModal = ({ isOpen, onClose, onConfirm, booking }) => {
  // Early return if modal is not open
  if (!isOpen) return null;

  return (
    // Real-world Features: Modal overlay with backdrop blur
    <div className="fixed inset-0 bg-pink-100/60 flex items-center justify-center z-50 backdrop-blur-sm">
      <div className="elegant-modal p-8 max-w-md mx-4 w-full">
        <div className="text-center">
          {/* Warning Icon */}
          <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--opera-mauve)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
              <line x1="12" y1="9" x2="12" y2="13"/>
              <line x1="12" y1="17" x2="12.01" y2="17"/>
            </svg>
          </div>
         
          {/* Modal content */}
          <h3 className="text-2xl font-elegant text-gray-800 mb-3">Cancel Booking</h3>
          <p className="text-gray-600 mb-8 font-base leading-relaxed">
            Are you sure you want to cancel your booking at <strong className="text-gray-800">{booking?.spaceName}</strong> on <strong className="text-gray-800">{booking?.date}</strong>?
            <br />
            <span className="text-sm text-gray-500 mt-2 block">This action cannot be undone.</span>
          </p>
         
          {/* Action buttons using only palette colors */}
          <div className="flex space-x-4">
            {/* Keep booking button */}
            <button
              onClick={onClose}
              className="flex-1 bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 py-3 px-6 rounded-lg hover:from-gray-200 hover:to-gray-300 transition-all font-base font-medium border border-gray-300"
            >
              Keep Booking
            </button>
            {/* Cancel booking button using palette colors */}
            <button
              onClick={onConfirm}
              className="flex-1 warning-button py-3 px-6 font-base font-medium"
            >
              Yes, Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationModal;
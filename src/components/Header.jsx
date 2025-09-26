/**
 * Header Component
 * 
 * Requirements fulfilled:
 * - Global State Management: Uses Auth Context for authentication state
 * - Component-Based Architecture: Reusable header component
 * - Routing: Navigation between pages using React Router
 * - Real-world Features: Responsive design, visual feedback for auth state
 * - Code Quality: Clean, documented component with mobile-first approach
 */

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Header = () => {
  // Global State Management: Auth context for user state
  const { user, toggleLogin, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  /**
   * Authentication handler
   * Real-world Features: Login/logout functionality with navigation
   */
  const handleAuthClick = () => {
    if (isAuthenticated) {
      toggleLogin();
      navigate('/');
    } else {
      navigate('/login');
    }
  };

  return (
    <header className="elegant-header sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 py-4">
        {/* Responsive grid layout */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
          
          {/* Logo Section - Component-Based Architecture: Reusable logo component */}
          <Link to="/" className="flex items-center space-x-3 sm:space-x-4 group self-center sm:self-auto">
            {/* Refined Logo with book and glasses icon */}
            <div className="relative w-10 h-10 sm:w-12 sm:h-12 logo-container rounded-2xl flex items-center justify-center transform group-hover:scale-105 transition-all duration-300">
              <div className="relative">
                <svg width="20" height="20" className="sm:w-6 sm:h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Book icon */}
                  <path d="M4 19.5C4 18.837 4.263 18.201 4.732 17.732C5.201 17.263 5.837 17 6.5 17H20V4H6.5C5.837 4 5.201 4.263 4.732 4.732C4.263 5.201 4 5.837 4 6.5V19.5Z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M4 19.5C4 18.837 4.263 18.201 4.732 17.732C5.201 17.263 5.837 17 6.5 17H20V20H6.5C5.837 20 5.201 19.737 4.732 19.268C4.263 18.799 4 18.163 4 17.5V19.5Z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M9 9H16" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                  <path d="M9 13H16" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                {/* Glasses overlay */}
                <div className="absolute -top-1 -right-1">
                  <svg width="14" height="10" className="sm:w-4 sm:h-3" viewBox="0 0 16 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="4" cy="6" r="3" stroke="white" strokeWidth="1" fill="none"/>
                    <circle cx="12" cy="6" r="3" stroke="white" strokeWidth="1" fill="none"/>
                    <path d="M7 6H9" stroke="white" strokeWidth="1"/>
                  </svg>
                </div>
              </div>
            </div>
            
            {/* Brand text */}
            <div className="group-hover:transform group-hover:scale-105 transition-all duration-300">
              <h1 className="text-2xl sm:text-3xl font-elegant gradient-text leading-tight">
                StudySpot PH
              </h1>
              <p className="text-xs sm:text-sm text-gray-600 font-base italic -mt-1 hidden sm:block">
                Premium study experiences
              </p>
            </div>
          </Link>

          {/* Navigation Section - Real-world Features: Responsive navigation */}
          <nav className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8">
            
            {/* Navigation Links */}
            <div className="flex items-center gap-6">
              <Link 
                to="/" 
                className="nav-link text-gray-700 hover:text-purple-600 transition-all duration-300 font-base text-base font-medium px-2 py-1"
              >
                Home
              </Link>
             
              {/* Conditional navigation based on authentication state */}
              {isAuthenticated && (
                <Link 
                  to="/dashboard/my-bookings" 
                  className="nav-link text-gray-700 hover:text-purple-600 transition-all duration-300 font-base text-base font-medium px-2 py-1"
                >
                  My Bookings
                </Link>
              )}
            </div>
            
            {/* Authentication Section - Global State Management: Visual feedback for auth state */}
            <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6">
              {isAuthenticated ? (
                <>
                  {/* Welcome message - responsive text sizing */}
                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 px-3 sm:px-4 py-2 rounded-xl border border-purple-100">
                    <span className="text-gray-700 font-base font-medium text-sm sm:text-base">
                      Welcome, <span className="text-purple-600 font-semibold">{user?.name}</span>
                    </span>
                  </div>
                  
                  {/* Logout button */}
                  <button
                    onClick={handleAuthClick}
                    className="elegant-button px-4 sm:px-6 py-2 sm:py-2.5 text-sm sm:text-base font-medium"
                  >
                    Logout
                  </button>
                </>
              ) : (
                // Login button for non-authenticated users
                <button
                  onClick={handleAuthClick}
                  className="elegant-button px-4 sm:px-6 py-2 sm:py-2.5 text-sm sm:text-base font-medium"
                >
                  Login
                </button>
              )}
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
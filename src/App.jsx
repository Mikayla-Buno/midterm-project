/**
 * Root Application Component
 * 
 * Requirements fulfilled:
 * - Component-Based Architecture: Root component organizing entire app structure
 * - Routing: Multi-page navigation using react-router-dom with dynamic and protected routes
 * - Global State Management: Context providers for authentication and booking state
 * - Protected Dashboard: Route protection using ProtectedRoute component
 * - Code Quality: Clean application structure with proper component hierarchy
 * 
 * This is the root component that sets up the entire application architecture,
 * including routing, global state providers, and layout structure.
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Global State Management: Context providers
import { AuthProvider } from './contexts/AuthContext';
import { BookingProvider } from './contexts/BookingContext';

// Component-Based Architecture: Import all page and component modules
import Header from './components/Header';
import Home from './pages/Home';
import SpaceDetail from './pages/SpaceDetail';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import ProtectedRoute from './components/ProtectedRoute';

/**
 * Main App Component
 * 
 * Component-Based Architecture: Root component that orchestrates entire app
 * Sets up the provider hierarchy for global state management
 * Configures routing for multi-page navigation experience
 */
function App() {
  return (
    /**
     * Global State Management: Provider Hierarchy
     * 
     * AuthProvider: Provides authentication state to entire app
     * BookingProvider: Provides booking management state to entire app
     * 
     * Provider nesting order is important:
     * - AuthProvider first (booking operations depend on user authentication)
     * - BookingProvider second (can access auth context for user-specific operations)
     */
    <AuthProvider>
      <BookingProvider>
        {/* 
          Routing: React Router setup for single-page application
          BrowserRouter provides routing context for entire app
        */}
        <Router>
          {/* 
            Layout Structure: App-level styling and consistent layout
            app-background class provides consistent styling across all pages
          */}
          <div className="min-h-screen app-background">
            
            {/* 
              Component-Based Architecture: Global header component
              Appears on all pages, contains navigation and auth controls
              Uses auth context to show different UI based on login state
            */}
            <Header />
            
            {/* 
              Routing: Route definitions for all pages
              Implements both public and protected routes
            */}
            <Routes>
              
              {/* 
                Homepage Route: Public route displaying all study spaces
                Requirements: Homepage with search functionality
                Path: "/" (root path)
              */}
              <Route path="/" element={<Home />} />
              
              {/* 
                Space Detail Route: Dynamic route with parameter
                Requirements: Dynamic routing with space ID parameter
                Path: "/space/:id" where :id is the space identifier
                Routing: Uses useParams hook to access route parameters
              */}
              <Route path="/space/:id" element={<SpaceDetail />} />
              
              {/* 
                Login Route: Public authentication page
                Requirements: Authentication system entry point
                Path: "/login"
              */}
              <Route path="/login" element={<Login />} />
              
              {/* 
                Dashboard Route: Protected route requiring authentication
                Requirements: Protected dashboard accessible only to logged-in users
                Path: "/dashboard/my-bookings"
                
                Protected Dashboard: Uses ProtectedRoute wrapper component
                - Checks authentication status from AuthContext
                - Redirects to login if user not authenticated
                - Renders Dashboard component if authenticated
              */}
              <Route
                path="/dashboard/my-bookings"
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />
              
            </Routes>
          </div>
        </Router>
      </BookingProvider>
    </AuthProvider>
  );
}

export default App;
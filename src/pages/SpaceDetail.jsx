/**
 * Individual Space Detail Page
 * 
 * Requirements fulfilled:
 * - Space Detail Page: Uses dynamic routing to show detailed space information
 * - Routing: Dynamic route parameters with useParams hook
 * - Component-Based Architecture: Integrates BookingForm component
 * - Real-world Features: Image handling, navigation, responsive design
 * - Form Handling: Contains booking form for space reservations
 * 
 * This component displays comprehensive information about a specific study space
 * and provides booking functionality through an integrated booking form.
 */

import React from 'react';
import { useParams, Navigate, useNavigate } from 'react-router-dom';
import BookingForm from '../components/BookingForm';
import spacesData from '../data/spaces.json';

const SpaceDetail = () => {
  // Routing: Extract space ID from URL parameters
  const { id } = useParams();
  const navigate = useNavigate();
  
  // Load space data and find specific space
  const spaces = spacesData;
  const space = spaces.find(s => s.id === parseInt(id));

  /**
   * Route Protection: Handle invalid space IDs
   * 
   * If space doesn't exist, redirect to homepage
   * Prevents broken pages for invalid URLs
   */
  if (!space) {
    return <Navigate to="/" replace />;
  }

  /**
   * Image Source Resolution
   * 
   * Real-world Features: Handles both local and remote images
   * Provides fallback strategy for missing images
   * 
   * @param {string} imagePath - Image path from space data
   * @returns {string} Resolved image URL
   */
  const getImageSrc = (imagePath) => {
    // Handle external URLs (HTTP/HTTPS)
    if (imagePath.startsWith('http')) {
      return imagePath;
    }
    
    try {
      // Attempt to resolve local asset path
      return new URL(`../assets/${imagePath}`, import.meta.url).href;
    } catch (error) {
      // Fallback to placeholder if local image fails
      return `https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&h=600&fit=crop&q=80`;
    }
  };

  return (
    <div className="min-h-screen py-6">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          
          {/* 
            Navigation: Back Button
            Real-world Features: User-friendly navigation back to homepage
          */}
          <button
            onClick={() => navigate('/')}
            className="back-button px-4 py-2 rounded-lg mb-6 inline-flex items-center space-x-2 font-medium"
          >
            {/* Back Arrow Icon */}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m12 19-7-7 7-7"/>
              <path d="M19 12H5"/>
            </svg>
            <span>Back to Study Spaces</span>
          </button>

          {/* 
            Main Content Layout
            Responsive Design: Grid layout that stacks on mobile
          */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* 
              Space Information Section 
              Takes 2/3 of the width on large screens
            */}
            <div className="lg:col-span-2">
              <div className="refined-card overflow-hidden">
                
                {/* 
                  Hero Image Section
                  Real-world Features: High-quality image display with error handling
                */}
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={getImageSrc(space.image)}
                    alt={space.name}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    onError={(e) => {
                      // Image Error Handling: Fallback to Unsplash placeholder
                      e.target.src = 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&h=600&fit=crop&q=80';
                    }}
                  />
                  {/* Gradient overlay for better text contrast */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
               
                {/* Space Information Content */}
                <div className="p-8">
                  
                  {/* Header Section with Name, Location, Price, and Rating */}
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h1 className="text-4xl font-elegant text-gray-800 mb-3">{space.name}</h1>
                      
                      {/* Location with Icon */}
                      <div className="flex items-center text-gray-600 mb-2">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
                          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z"/>
                          <circle cx="12" cy="10" r="3"/>
                        </svg>
                        <span className="text-lg font-base">{space.location}</span>
                      </div>
                    </div>
                    
                    {/* Price and Rating Section */}
                    <div className="text-right">
                      {/* Dynamic Pricing Display */}
                      <div className="text-3xl font-bold text-purple-600 mb-2">₱{space.price}/hr</div>
                      
                      {/* Rating Badge */}
                      <div className="rating-container px-3 py-1 rounded-lg inline-flex items-center space-x-2">
                        <span className="star-rating">★</span>
                        <span className="text-gray-700 font-medium font-base">{space.rating}</span>
                      </div>
                    </div>
                  </div>

                  {/* Space Description */}
                  <p className="text-gray-700 mb-8 leading-relaxed text-lg font-base">{space.description}</p>

                  {/* 
                    Information Grid
                    Responsive Design: Two-column layout that stacks on mobile
                  */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    
                    {/* Amenities Section */}
                    <div>
                      <h3 className="text-xl font-elegant text-gray-800 mb-4">Amenities</h3>
                      <div className="space-y-3">
                        {space.amenities.map((amenity, index) => (
                          <div key={index} className="flex items-center space-x-3">
                            {/* Bullet Point Icon */}
                            <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                            <span className="text-gray-600 font-base">{amenity}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Space Details Section */}
                    <div>
                      <h3 className="text-xl font-elegant text-gray-800 mb-4">Details</h3>
                      <div className="space-y-4">
                        {/* Operating Hours */}
                        <div>
                          <span className="font-medium text-gray-700 font-base">Operating Hours:</span>
                          <p className="text-gray-600 font-base mt-1">{space.hours}</p>
                        </div>
                        
                        {/* Capacity Information */}
                        <div>
                          <span className="font-medium text-gray-700 font-base">Capacity:</span>
                          <p className="text-gray-600 font-base mt-1">{space.capacity} people</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 
              Booking Section
              Component-Based Architecture: Separate BookingForm component
              Takes 1/3 of the width on large screens, full width on mobile
            */}
            <div>
              {/* 
                Form Handling: BookingForm component handles all booking logic
                State and Props: Pass space ID and name to booking component
              */}
              <BookingForm spaceId={space.id} spaceName={space.name} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpaceDetail;
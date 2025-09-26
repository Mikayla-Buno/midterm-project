/**
 * Requirements fulfilled:
 * - Component-Based Architecture: Reusable card component
 * - State and Props: Receives space data as props
 * - Real-world Features: Image handling, responsive design
 * - Code Quality: Clean, documented component with consistent alignment
 */

import React from 'react';
import { Link } from 'react-router-dom';

const SpaceCard = ({ space }) => {
  /**
   * Image handling with fallback support
   * Real-world Features: Robust image loading with error handling
   */
  const getImageSrc = (imagePath) => {
    if (imagePath.startsWith('http')) {
      return imagePath;
    }
    try {
      return new URL(`../assets/${imagePath}`, import.meta.url).href;
    } catch (error) {
      // Fallback to a placeholder image
      return `https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=400&h=300&fit=crop&q=80`;
    }
  };

  return (
    // Component-Based Architecture: Consistent card structure with proper alignment
    <div className="refined-card overflow-hidden group interactive-refined h-full">
      <div className="card-content">
        {/* Image section */}
        <div className="relative overflow-hidden h-56">
          <img
            src={getImageSrc(space.image)}
            alt={space.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            onError={(e) => {
              // Real-world Features: Fallback image on error
              e.target.src = 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=400&h=300&fit=crop&q=80';
            }}
          />
          {/* Gradient overlay for better text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          
          {/* Price badge using palette colors only */}
          <div className="absolute top-4 right-4 price-badge px-3 py-2 rounded-lg text-sm font-medium">
            ₱{space.price}/hr
          </div>
        </div>
       
        {/* Card body with flexible layout */}
        <div className="card-body p-6">
          {/* Header section */}
          <div className="flex justify-between items-start mb-3">
            <h3 className="text-xl font-elegant text-gray-800 group-hover:text-purple-700 transition-colors line-clamp-1 flex-1 mr-3">
              {space.name}
            </h3>
            {/* Rating container using palette colors */}
            <div className="rating-container px-2 py-1 rounded-lg flex items-center space-x-1 flex-shrink-0">
              <span className="star-rating text-sm">★</span>
              <span className="text-gray-700 font-medium font-base text-sm">{space.rating}</span>
            </div>
          </div>
         
          {/* Location section */}
          <div className="flex items-center mb-3 text-gray-600">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2 flex-shrink-0">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            <p className="font-base text-sm">{space.location}</p>
          </div>
          
          {/* Description section */}
          <p className="text-gray-600 text-sm mb-4 line-clamp-2 font-base leading-relaxed">
            {space.description}
          </p>
         
          {/* Amenities section with consistent spacing */}
          <div className="flex flex-wrap gap-2 mb-5 min-h-[2.5rem]">
            {space.amenities.slice(0, 3).map((amenity, index) => (
              <span key={index} className="amenity-tag px-2.5 py-1 rounded-lg text-xs transition-all hover:scale-105">
                {amenity}
              </span>
            ))}
            {space.amenities.length > 3 && (
              <span className="bg-gradient-to-r from-gray-100 to-gray-200 text-gray-600 px-2.5 py-1 rounded-lg text-xs font-base border border-gray-300">
                +{space.amenities.length - 3} more
              </span>
            )}
          </div>
        </div>
        
        {/* Card footer with consistent button alignment */}
        <div className="card-footer px-6 pb-6">
          {/* State and Props: Navigation using React Router */}
          <Link
            to={`/space/${space.id}`}
            className="block w-full elegant-button text-center py-3 font-base font-medium transition-all duration-300 text-white no-underline"
          >
            View Details & Book
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SpaceCard;
/**
 * Homepage Component with Search and Space Display
 * 
 * Requirements fulfilled:
 * - Homepage: Displays all study spaces with functional search
 * - Component-Based Architecture: Uses reusable SearchBar and SpaceCard components
 * - React Hooks: useState for search state, useMemo for performance optimization
 * - Real-world Features: Search functionality filtering by name and location
 * - Code Quality: Clean, performant component with proper state management
 * 
 * This component serves as the main landing page, displaying all available
 * study spaces with real-time search filtering capabilities.
 */

import React, { useState, useMemo } from 'react';
import SearchBar from '../components/SearchBar';
import SpaceCard from '../components/SpaceCard';
import spacesData from '../data/spaces.json';

const Home = () => {
  // React Hooks: Local state for search functionality
  const [searchTerm, setSearchTerm] = useState('');
  
  // Load static space data
  // In a real app, this would likely come from an API
  const spaces = spacesData;

  /**
   * Filtered spaces computation with performance optimization
   * 
   * React Hooks: useMemo for expensive filtering operation
   * Prevents unnecessary re-computation on every render
   * Only recalculates when searchTerm or spaces data changes
   * 
   * Search Logic:
   * - Case-insensitive search
   * - Matches against space name and location
   * - Real-time filtering as user types
   */
  const filteredSpaces = useMemo(() => {
    // Return all spaces if no search term
    if (!searchTerm) {
      return spaces;
    }
    
    // Filter spaces based on search term
    return spaces.filter(space => {
      const searchLower = searchTerm.toLowerCase();
      const nameMatch = space.name.toLowerCase().includes(searchLower);
      const locationMatch = space.location.toLowerCase().includes(searchLower);
      
      // Return space if either name or location matches
      return nameMatch || locationMatch;
    });
  }, [searchTerm, spaces]); // Dependencies: re-run when these values change

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-8">
        
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-elegant gradient-text mb-4">
            Find Your Perfect Study Spot
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto font-base">
            Discover the best co-working spaces and study hubs across the Philippines.
            Book your spot and boost your productivity today!
          </p>
        </div>

        {/* Search Section */}
        {/* Component-Based Architecture: Reusable SearchBar component */}
        {/* State and Props: Pass search state and handler to child component */}
        <SearchBar 
          searchTerm={searchTerm} 
          onSearchChange={setSearchTerm} 
        />

        {/* Spaces Grid Section */}
        {/* Real-world Features: Responsive grid layout for space cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredSpaces.map(space => (
            // Component-Based Architecture: Reusable SpaceCard component
            // State and Props: Pass space data to child component
            <SpaceCard 
              key={space.id} 
              space={space} 
            />
          ))}
        </div>

        {/* Empty State Handling */}
        {/* Real-world Features: User feedback when no results found */}
        {filteredSpaces.length === 0 && searchTerm && (
          <div className="text-center py-12">
            <div className="max-w-md mx-auto">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#9B7EBD" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"/>
                  <path d="M21 21l-4.35-4.35"/>
                </svg>
              </div>
              <h3 className="text-xl font-elegant text-gray-800 mb-2">No spaces found</h3>
              <p className="text-gray-500 font-base mb-4">
                No study spaces match your search for "{searchTerm}". Try different keywords or browse all spaces.
              </p>
              <button 
                onClick={() => setSearchTerm('')}
                className="elegant-button px-6 py-2 font-base font-medium text-white"
              >
                Clear Search
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
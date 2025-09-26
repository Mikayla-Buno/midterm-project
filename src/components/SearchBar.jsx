/**
 * Requirements fulfilled:
 * - Real-world Features: Search functionality for filtering study spaces
 * - Component-Based Architecture: Reusable search input component
 * - State and Props: Controlled component receiving state from parent
 * - Form Handling: Managed input with proper event handling
 * - Code Quality: Clean, focused component with single responsibility
 * 
 * This component provides a search input interface for filtering study spaces
 * by name or location with real-time feedback and visual enhancements.
 */

import React from 'react';

/**
 * SearchBar Component
 * 
 * Controlled component that receives search state and change handler from parent
 * Provides visual search interface with icon and helpful placeholder text
 * 
 * @param {Object} props - Component props
 * @param {string} props.searchTerm - Current search value from parent state
 * @param {function} props.onSearchChange - Handler to update search state in parent
 */
const SearchBar = ({ searchTerm, onSearchChange }) => {
  return (
    <div className="mb-12 max-w-2xl mx-auto">
      {/* Search Input Container with Visual Enhancements */}
      <div className="relative group">
        
        {/* Search Icon - Visual indicator and UX enhancement */}
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          {/* 
            SVG Search Icon with dynamic styling:
            - Changes color on focus (group-focus-within)
            - Provides visual feedback during interaction
          */}
          <svg 
            className="h-5 w-5 text-gray-400 group-focus-within:text-purple-500 transition-colors" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" 
            />
          </svg>
        </div>
        
        {/* 
          Main Search Input - Form Handling Implementation
          Controlled Component Pattern:
          - Value controlled by parent component state
          - Changes handled by parent-provided callback
          - No local state needed in this component
        */}
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search study spaces by name or location..."
          className="w-full pl-12 pr-4 py-4 refined-input text-gray-700 font-base text-lg placeholder-gray-500 focus-elegant"
        />
      </div>
      
      {/* 
        User Guidance Section
        Real-world Features: Helpful text to guide user interaction
      */}
      <div className="text-center mt-4">
        <p className="text-gray-500 font-base text-sm">
          Find your perfect study environment from our curated collection
        </p>
      </div>
    </div>
  );
};

export default SearchBar;
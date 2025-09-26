import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = () => {
    login();
    navigate('/dashboard/my-bookings');
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full">
        <div className="refined-card p-8">
          <div className="text-center mb-8">
            {/* Matching logo from header */}
            <div className="w-16 h-16 logo-container rounded-2xl flex items-center justify-center mx-auto mb-6 gentle-float">
              <div className="relative">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Book */}
                  <path d="M4 19.5C4 18.837 4.263 18.201 4.732 17.732C5.201 17.263 5.837 17 6.5 17H20V4H6.5C5.837 4 5.201 4.263 4.732 4.732C4.263 5.201 4 5.837 4 6.5V19.5Z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M4 19.5C4 18.837 4.263 18.201 4.732 17.732C5.201 17.263 5.837 17 6.5 17H20V20H6.5C5.837 20 5.201 19.737 4.732 19.268C4.263 18.799 4 18.163 4 17.5V19.5Z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M9 9H16" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                  <path d="M9 13H16" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                {/* Glasses overlay */}
                <div className="absolute -top-1 -right-1">
                  <svg width="18" height="14" viewBox="0 0 16 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="4" cy="6" r="3" stroke="white" strokeWidth="1" fill="none"/>
                    <circle cx="12" cy="6" r="3" stroke="white" strokeWidth="1" fill="none"/>
                    <path d="M7 6H9" stroke="white" strokeWidth="1"/>
                  </svg>
                </div>
              </div>
            </div>

            <h1 className="text-3xl font-elegant gradient-text mb-2">
              Welcome to StudySpot
            </h1>
            <p className="text-gray-600 font-base">
              Access your personalized study experience
            </p>
          </div>

          <div className="space-y-6">
            <button
              onClick={handleLogin}
              className="w-full elegant-button py-4 text-lg font-medium"
            >
              Login to Continue
            </button>
           
            <div className="text-center">
              <p className="text-gray-500 text-sm font-base">
                Secure access to premium study spaces across the Philippines
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
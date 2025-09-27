import React from 'react';
import config from '../constants.js';

/**
 * The landing page for the application.
 * @param {{ onLogin: (email, password) => void }} props - Component props.
 */
const LandingPage = ({ onLogin }) => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center font-sans">
      <div className="max-w-2xl mx-auto text-center p-8">
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-4">
          Welcome to MonkeyTracker
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Your central hub for observing and documenting primate behavior. Log in to start tracking.
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4">
          <button 
            onClick={() => onLogin('researcher@manifest.build', 'password')}
            className="w-full sm:w-auto bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors duration-300 shadow-md"
          >
            Login as Demo Researcher
          </button>
          <a 
            href={`${config.BACKEND_URL}/admin`} 
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-gray-700 text-white px-8 py-3 rounded-lg font-semibold text-lg hover:bg-gray-800 transition-colors duration-300 shadow-md"
          >
            Admin Panel
          </a>
        </div>
         <p className="text-sm text-gray-500 mt-8">
          Default admin credentials: admin@manifest.build / admin
        </p>
      </div>
    </div>
  );
};

export default LandingPage;

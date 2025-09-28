import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const [showDropdown, setShowDropdown] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <nav className="bg-slate-900/95 backdrop-blur-sm border-b border-slate-700/50 text-white shadow-xl relative z-[99998]" style={{ zIndex: 99998 }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="font-bold text-xl bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent hover:from-blue-300 hover:to-purple-300 transition-all duration-300">
              Career Assistant
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            {user && (
              <>
                <Link to="/dashboard" className="text-slate-300 hover:text-blue-400 transition-colors font-medium">
                  Dashboard
                </Link>
                
                <div className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => setShowDropdown(!showDropdown)}
                    className="text-slate-300 hover:text-blue-400 transition-colors focus:outline-none font-medium flex items-center space-x-1"
                  >
                    <span>Features</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  
                  {showDropdown && (
                    <div className="absolute top-full left-0 mt-2 w-56 bg-slate-800/95 backdrop-blur-sm border border-slate-700/50 rounded-lg shadow-2xl py-2 z-[99999]" style={{ zIndex: 99999 }}>
                      <Link
                        to="/personality-assessment"
                        className="block px-4 py-2 text-slate-300 hover:text-blue-400 hover:bg-slate-700/50 transition-colors"
                        onClick={() => setShowDropdown(false)}
                      >
                        Personality Assessment
                      </Link>
                      <Link
                        to="/skills-analysis"
                        className="block px-4 py-2 text-slate-300 hover:text-blue-400 hover:bg-slate-700/50 transition-colors"
                        onClick={() => setShowDropdown(false)}
                      >
                        Skills Analysis
                      </Link>
                      <Link
                        to="/job-market-trends"
                        className="block px-4 py-2 text-slate-300 hover:text-blue-400 hover:bg-slate-700/50 transition-colors"
                        onClick={() => setShowDropdown(false)}
                      >
                        Job Market Trends
                      </Link>
                      {/* 🔥 ADDED: Networking Opportunities for Desktop */}
                      <Link
                        to="/career-planning"
                        className="block px-4 py-2 text-slate-300 hover:text-blue-400 hover:bg-slate-700/50 transition-colors"
                        onClick={() => setShowDropdown(false)}
                      >
                        Career Planning
                      </Link>
                      <Link
                        to="/interview-preparation"
                        className="block px-4 py-2 text-slate-300 hover:text-blue-400 hover:bg-slate-700/50 transition-colors"
                        onClick={() => setShowDropdown(false)}
                      >
                        Interview Preparation
                      </Link>
                      <Link
                        to="/networking-opportunities"
                        className="block px-4 py-2 text-slate-300 hover:text-blue-400 hover:bg-slate-700/50 transition-colors"
                        onClick={() => setShowDropdown(false)}
                      >
                        Networking Opportunities
                      </Link>
                      <Link
                        to="/career-quiz"
                        className="block px-4 py-2 text-slate-300 hover:text-blue-400 hover:bg-slate-700/50 transition-colors"
                        onClick={() => setShowDropdown(false)}
                      >
                        Career Quiz
                      </Link>
                      <Link
                        to="/skill-enhancement"
                        className="block px-4 py-2 text-slate-300 hover:text-blue-400 hover:bg-slate-700/50 transition-colors"
                        onClick={() => setShowDropdown(false)}
                      >
                        Skill Enhancement
                      </Link>
                      <Link
                        to="/progress-tracker"
                        className="block px-4 py-2 text-slate-300 hover:text-blue-400 hover:bg-slate-700/50 transition-colors"
                        onClick={() => setShowDropdown(false)}
                      >
                        Progress Tracker
                      </Link>
                    </div>
                  )}
                </div>
              </>
            )}
            
            {!user && (
              <>
                <Link to="/login" className="text-slate-300 hover:text-blue-400 transition-colors font-medium">
                  Login
                </Link>
                <Link to="/register" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white px-4 py-2 rounded-lg font-medium transition-all duration-300 shadow-lg hover:shadow-xl">
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Desktop User Info */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <>
                <span className="text-slate-300 text-sm font-medium">Hello, {user.name}!</span>
                <button 
                  onClick={logout}
                  className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white px-4 py-2 rounded-lg transition-all duration-300 text-sm font-medium shadow-lg hover:shadow-xl"
                >
                  Logout
                </button>
              </>
            ) : (
              <span className="text-slate-400 text-sm">Welcome, Guest!</span>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className="text-gray-300 hover:text-white focus:outline-none focus:text-white"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {showMobileMenu && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t border-gray-700">
              {user && (
                <>
                  <Link
                    to="/dashboard"
                    className="block px-3 py-2 text-base font-medium text-slate-300 hover:bg-slate-700 rounded-md transition-colors"
                    onClick={() => setShowMobileMenu(false)}
                  >
                    Dashboard
                  </Link>
                  <Link
                    to="/personality-assessment"
                    className="block px-3 py-2 text-base font-medium text-slate-300 hover:bg-slate-700 rounded-md transition-colors"
                    onClick={() => setShowMobileMenu(false)}
                  >
                    Personality Assessment
                  </Link>
                  <Link
                    to="/skills-analysis"
                    className="block px-3 py-2 text-base font-medium text-slate-300 hover:bg-slate-700 rounded-md transition-colors"
                    onClick={() => setShowMobileMenu(false)}
                  >
                    Skills Analysis
                  </Link>
                  <Link
                    to="/job-market-trends"
                    className="block px-3 py-2 text-base font-medium text-slate-300 hover:bg-slate-700 rounded-md transition-colors"
                    onClick={() => setShowMobileMenu(false)}
                  >
                    Job Market Trends
                  </Link>
                  <Link
                    to="/career-planning"
                    className="block px-3 py-2 text-base font-medium text-slate-300 hover:bg-slate-700 rounded-md transition-colors"
                    onClick={() => setShowMobileMenu(false)}
                  >
                    Career Planning
                  </Link>
                  <Link
                    to="/interview-preparation"
                    className="block px-3 py-2 text-base font-medium text-slate-300 hover:bg-slate-700 rounded-md transition-colors"
                    onClick={() => setShowMobileMenu(false)}
                  >
                    Interview Preparation
                  </Link>
                  <Link
                    to="/networking-opportunities"
                    className="block px-3 py-2 text-base font-medium text-slate-300 hover:bg-slate-700 rounded-md transition-colors"
                    onClick={() => setShowMobileMenu(false)}
                  >
                    Networking Opportunities
                  </Link>
                  <Link
                    to="/career-quiz"
                    className="block px-3 py-2 text-base font-medium text-slate-300 hover:bg-slate-700 rounded-md transition-colors"
                    onClick={() => setShowMobileMenu(false)}
                  >
                    Career Quiz
                  </Link>
                  <Link
                    to="/skill-enhancement"
                    className="block px-3 py-2 text-base font-medium text-slate-300 hover:bg-slate-700 rounded-md transition-colors"
                    onClick={() => setShowMobileMenu(false)}
                  >
                    Skill Enhancement
                  </Link>
                  <Link
                    to="/progress-tracker"
                    className="block px-3 py-2 text-base font-medium text-slate-300 hover:bg-slate-700 rounded-md transition-colors"
                    onClick={() => setShowMobileMenu(false)}
                  >
                    Progress Tracker
                  </Link>
                </>
              )}

              {!user && (
                <>
                  <Link
                    to="/login"
                    className="block px-3 py-2 text-base font-medium text-slate-300 hover:bg-slate-700 rounded-md transition-colors"
                    onClick={() => setShowMobileMenu(false)}
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="block px-3 py-2 text-base font-medium text-slate-300 hover:bg-slate-700 rounded-md transition-colors"
                    onClick={() => setShowMobileMenu(false)}
                  >
                    Register
                  </Link>
                </>
              )}

              {/* Mobile User Info */}
              <div className="border-t border-slate-700 pt-4 pb-3">
                {user ? (
                  <div className="flex items-center px-3">
                    <div className="flex-shrink-0">
                      <span className="text-slate-300 text-sm">Hello, {user.name}!</span>
                    </div>
                    <button
                      onClick={logout}
                      className="ml-auto bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white px-3 py-1 rounded transition-all duration-300 text-sm font-medium"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <div className="px-3">
                    <span className="text-slate-400 text-sm">Welcome, Guest!</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

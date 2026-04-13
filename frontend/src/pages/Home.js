import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import Test from '../Test';

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-dark via-deepPurple to-richPurple">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%239C92AC%22%20fill-opacity%3D%220.1%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-lightPink to-secondary bg-clip-text text-transparent">
                Strengthen Your Career
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-lightPink mb-8 max-w-3xl mx-auto leading-relaxed">
              Find out what's working and what's not to get more career opportunities. Like a career consultant who can analyze your potential.
            </p>
            
            {user ? (
              <div className="space-y-4">
                <h3 className="text-2xl font-semibold text-primary-300 mb-4">Welcome back, {user.name}! 👋</h3>
                <p className="text-lightPink mb-6">Ready to continue your career journey?</p>
                <Link 
                  to="/dashboard" 
                  className="inline-flex items-center bg-gradient-to-r from-richPurple to-deepPink hover:from-richPurple/90 hover:to-deepPink/90 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 shadow-2xl hover:shadow-primary-500/25 hover:scale-105"
                >
                  Go to Dashboard
                  <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-lightPink mb-6">Get started by creating an account or logging in:</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link 
                    to="/register" 
                    className="inline-flex items-center bg-gradient-to-r from-richPurple to-deepPink hover:from-richPurple/90 hover:to-deepPink/90 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 shadow-2xl hover:shadow-primary-500/25 hover:scale-105"
                  >
                    Get Started
                    <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </Link>
                  <Link 
                    to="/login" 
                    className="inline-flex items-center bg-dark/50 hover:bg-dark/70 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 border border-deepPurple hover:border-primary-300"
                  >
                    Login
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-dark/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-lightPink to-secondary bg-clip-text text-transparent">
                Comprehensive Career Solutions
              </span>
            </h2>
            <p className="text-xl text-lightPink max-w-3xl mx-auto">
              Your personal career guidance platform to help you discover, plan, and achieve your career goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-dark/50 backdrop-blur-sm border border-deepPurple/50 rounded-xl p-8 hover:border-primary-300/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary-500/10">
              <div className="w-12 h-12 bg-gradient-to-r from-primary-400 to-secondary rounded-lg flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white">Personality Assessment</h3>
              <p className="text-lightPink leading-relaxed">
                Discover your career personality and get matched with suitable career paths through advanced analytics.
              </p>
            </div>

            <div className="bg-dark/50 backdrop-blur-sm border border-deepPurple/50 rounded-xl p-8 hover:border-secondary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-secondary/10">
              <div className="w-12 h-12 bg-gradient-to-r from-secondary to-accent rounded-lg flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white">Skills Analysis</h3>
              <p className="text-lightPink leading-relaxed">
                Identify skill gaps and get personalized recommendations for improvement with AI-powered insights.
              </p>
            </div>

            <div className="bg-dark/50 backdrop-blur-sm border border-deepPurple/50 rounded-xl p-8 hover:border-primary-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary-500/10">
              <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-primary-700 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white">Career Planning</h3>
              <p className="text-lightPink leading-relaxed">
                Plan your career path with comprehensive tools and get insights into market trends and opportunities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-richPurple to-deepPink">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            Ready to Transform Your Career?
          </h2>
          <p className="text-xl text-lightPink mb-8">
            Join thousands of professionals who have already discovered their ideal career path.
          </p>
          {!user && (
            <Link 
              to="/register" 
              className="inline-flex items-center bg-gradient-to-r from-dark to-deepPurple hover:from-dark/90 hover:to-deepPurple/90 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 shadow-2xl hover:shadow-xl hover:scale-105"
            >
              Get Started Now
              <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
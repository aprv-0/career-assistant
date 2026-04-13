import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import EventCard from '../components/EventCard';
import { fetchUpcomingEvents } from '../services/eventService';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('overview');
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [eventsLoading, setEventsLoading] = useState(false);
  const [eventsError, setEventsError] = useState(null);

  useEffect(() => {
    fetchAllData();
    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    if (activeSection === 'events') {
      fetchUpcomingEventsData();
    }
  }, [activeSection]);

  const fetchAllData = async () => {
    try {
      setLoading(true);
      const dashboardResponse = await axios.get('http://localhost:5000/api/dashboard');
      setDashboardData(dashboardResponse.data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchUpcomingEventsData = async () => {
    try {
      setEventsLoading(true);
      setEventsError(null);
      const eventsData = await fetchUpcomingEvents();
      setUpcomingEvents(eventsData.events || []);
    } catch (error) {
      console.error('Error fetching upcoming events:', error);
      setEventsError('Failed to load upcoming events');
    } finally {
      setEventsLoading(false);
    }
  };

  const handleLearnSkillsClick = () => {
    navigate('/skill-enhancement');
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-lightPink mx-auto"></div>
        <div className="ml-4 text-lg text-lightPink">Loading dashboard...</div>
      </div>
    );
  }


  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-lightPink to-secondary bg-clip-text text-transparent mb-2">
          Dashboard
        </h1>
        <p className="text-lightPink text-lg">Welcome back, {user.name}! Here's your career overview.</p>
      </div>

      {dashboardData && (
        <div className="bg-gradient-to-r from-richPurple/20 to-deepPink/20 backdrop-blur-sm border border-primary-500/30 rounded-xl p-6 shadow-2xl">
          <h2 className="text-2xl font-bold mb-2 text-white">{dashboardData.message}</h2>
          <p className="text-lightPink">Welcome back! Here's your career development overview.</p>
        </div>
      )}

      {user && (
        <div className="border-b border-deepPurple/50 mb-6">
          <nav className="-mb-px flex space-x-8">
            {[
              { id: 'overview', name: 'Overview', icon: '📊' },
              { id: 'profile', name: 'Profile', icon: '👤' },
              { id: 'events', name: 'Events', icon: '🎯' }
            ].map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`py-2 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                  activeSection === section.id
                    ? 'border-lightPink text-lightPink'
                    : 'border-transparent text-lightPink hover:text-primary-300 hover:border-primary-500'
                }`}
              >
                {section.icon} {section.name}
              </button>
            ))}
          </nav>
        </div>
      )}

      {activeSection === 'overview' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-dark backdrop-blur-sm border border-deepPurple/50 rounded-xl shadow-2xl p-6 hover:border-lightPink/50 transition-all duration-300">
            <h4 className="text-xl font-semibold text-lightPink mb-4 flex items-center">
              👤 Your Profile
            </h4>
            <div className="space-y-3 text-lightPink">
              <div className="flex justify-between">
                <span className="font-medium">Name:</span>
                <span>{user?.name || 'Not set'}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Email:</span>
                <span className="text-sm">{user?.email || 'Not set'}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Skills:</span>
                <span className="text-sm">{user?.skills?.length > 0 ? user.skills.length : 0}</span>
              </div>
            </div>
          </div>

          <div className="bg-dark backdrop-blur-sm border border-deepPurple/50 rounded-xl shadow-2xl p-6 hover:border-lightPink/50 transition-all duration-300">
            <h4 className="text-xl font-semibold text-lightPink mb-4 flex items-center">
              📊 Statistics
            </h4>
            <div className="space-y-3 text-lightPink">
              <div className="flex justify-between">
                <span className="font-medium">Skills Count:</span>
                <span>{dashboardData?.stats?.skillsCount || 0}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Member Since:</span>
                <span className="text-sm">
                  {dashboardData?.stats?.memberSince
                    ? new Date(dashboardData.stats.memberSince).toLocaleDateString()
                    : 'Recently'
                  }
                </span>
              </div>
            </div>
          </div>

          <div className="bg-dark backdrop-blur-sm border border-deepPurple/50 rounded-xl shadow-2xl p-6 hover:border-secondary/50 transition-all duration-300">
            <h4 className="text-xl font-semibold text-secondary mb-4 flex items-center">
              🚀 Quick Actions
            </h4>
            <div className="space-y-3">
              <button
                onClick={() => setActiveSection('profile')}
                className="w-full bg-gradient-to-r from-richPurple to-deepPink hover:from-richPurple/90 hover:to-deepPink/90 text-white py-2 px-4 rounded-lg text-sm font-medium transition-all duration-300 shadow-lg hover:shadow-lightPink/25"
              >
                Edit Profile
              </button>
              <button
                onClick={() => navigate('/progress-tracker')}
                className="w-full bg-gradient-to-r from-richPurple to-deepPink hover:from-richPurple/90 hover:to-deepPink/90 text-white py-2 px-4 rounded-lg text-sm font-medium transition-all duration-300 shadow-lg hover:shadow-lightPink/25"
              >
                View Progress
              </button>
              <button
                onClick={handleLearnSkillsClick}
                className="w-full bg-gradient-to-r from-secondary to-accent hover:from-secondary/90 hover:to-accent/90 text-white py-2 px-4 rounded-lg text-sm font-medium transition-all duration-300 shadow-lg hover:shadow-secondary/25"
              >
                Learn Skills
              </button>
            </div>
          </div>
        </div>
      )}

      {activeSection === 'profile' && (
        <ProfileSection user={user} />
      )}

      {activeSection === 'events' && (
        <div className="space-y-6">
          <div className="bg-dark backdrop-blur-sm border border-deepPurple/50 rounded-xl shadow-2xl p-6">
            <h3 className="text-2xl font-bold text-lightPink mb-6 flex items-center">
              🎯 Upcoming Events
            </h3>
            
            {eventsLoading && (
              <div className="flex justify-center items-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-lightPink"></div>
                <div className="ml-3 text-lightPink">Loading events...</div>
              </div>
            )}

            {eventsError && (
              <div className="bg-deepPurple/20 border border-deepPink/30 rounded-lg p-4 text-center">
                <div className="text-lightPink font-medium mb-2">Error Loading Events</div>
                <div className="text-lightPink text-sm mb-4">{eventsError}</div>
                <button 
                  onClick={fetchUpcomingEventsData}
                  className="bg-gradient-to-r from-deepPink to-richPurple hover:from-deepPink/90 hover:to-richPurple/90 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300"
                >
                  Try Again
                </button>
              </div>
            )}

            {!eventsLoading && !eventsError && upcomingEvents.length === 0 && (
              <div className="bg-dark/30 border border-deepPurple/30 rounded-lg p-8 text-center">
                <div className="text-lightPink text-4xl mb-4">🎪</div>
                <div className="text-lightPink mb-2 font-medium">No upcoming events found</div>
                <div className="text-lightPink text-sm">Check back later for new networking opportunities</div>
              </div>
            )}

            {!eventsLoading && !eventsError && upcomingEvents.length > 0 && (
              <div className="space-y-4">
                {upcomingEvents.slice(0, 5).map((event, index) => (
                  <EventCard key={event.id || index} event={event} />
                ))}
                {upcomingEvents.length > 5 && (
                  <div className="text-center pt-4">
                    <button
                      onClick={() => navigate('/networking-opportunities')}
                      className="bg-gradient-to-r from-richPurple to-deepPink hover:from-richPurple/90 hover:to-deepPink/90 text-white px-6 py-3 rounded-lg transition-all duration-300 font-medium shadow-lg hover:shadow-xl"
                    >
                      View All Events ({upcomingEvents.length})
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {!user && (
        <div className="bg-dark backdrop-blur-sm border border-deepPurple/50 rounded-xl shadow-2xl p-6 text-center">
          <h3 className="text-xl font-semibold text-white mb-4">Welcome to Career Assistant!</h3>
          <p className="text-lightPink mb-6">
            Please log in to access your personalized dashboard with career insights, skill tracking, and progress analytics.
          </p>
          <div className="space-x-4">
            <a href="/login" className="bg-gradient-to-r from-richPurple to-deepPink hover:from-richPurple/90 hover:to-deepPink/90 text-white px-6 py-2 rounded-lg transition-all duration-300 inline-block font-medium shadow-lg hover:shadow-xl">
              Login
            </a>
            <a href="/register" className="bg-gradient-to-r from-richPurple to-deepPink hover:from-richPurple/90 hover:to-deepPink/90 text-white px-6 py-2 rounded-lg transition-all duration-300 inline-block font-medium shadow-lg hover:shadow-xl">
              Sign Up
            </a>
          </div>
        </div>
      )}
    </div>
  );
};

// Add this ProfileSection component before export default Dashboard
const ProfileSection = ({ user }) => {
  const [editing, setEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    bio: '',
    skills: user?.skills?.join(', ') || '',
    experience: '',
    education: '',
    location: ''
  });

  const handleInputChange = (field, value) => {
    setProfileData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = () => {
    // Here you would normally save to backend
    // For now, just update local state and show success
    setEditing(false);
    alert('Profile updated successfully!');
  };

  const handleCancel = () => {
    // Reset form to original values
    setProfileData({
      name: user?.name || '',
      email: user?.email || '',
      phone: '',
      bio: '',
      skills: user?.skills?.join(', ') || '',
      experience: '',
      education: '',
      location: ''
    });
    setEditing(false);
  };

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="bg-dark backdrop-blur-sm border border-deepPurple/50 rounded-xl shadow-2xl p-6">
        <div className="flex justify-between items-start mb-6">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-gradient-to-r from-lightPink to-secondary rounded-full flex items-center justify-center">
              <span className="text-2xl">👤</span>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">
                {profileData.name || 'Your Name'}
              </h2>
              <p className="text-lightPink">
                {profileData.bio || 'Add your professional bio'}
              </p>
              <p className="text-sm text-lightPink">
                {profileData.location || 'Add your location'}
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setEditing(!editing)}
              className="bg-gradient-to-r from-richPurple to-deepPink hover:from-richPurple/90 hover:to-deepPink/90 text-white px-4 py-2 rounded-lg transition-all duration-300 font-medium shadow-lg hover:shadow-xl"
            >
              {editing ? 'Cancel' : 'Edit Profile'}
            </button>
          </div>
        </div>

        {editing ? (
          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-lightPink mb-1">Full Name</label>
                <input
                  type="text"
                  value={profileData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full bg-dark border border-deepPurple/50 rounded-lg px-3 py-2 text-white placeholder-lightPink focus:outline-none focus:ring-2 focus:ring-lightPink focus:border-transparent"
                  placeholder="Enter your full name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-lightPink mb-1">Email</label>
                <input
                  type="email"
                  value={profileData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="w-full bg-dark border border-deepPurple/50 rounded-lg px-3 py-2 text-white placeholder-lightPink focus:outline-none focus:ring-2 focus:ring-lightPink focus:border-transparent"
                  placeholder="your.email@example.com"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-lightPink mb-1">Phone</label>
                <input
                  type="tel"
                  value={profileData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  className="w-full bg-dark border border-deepPurple/50 rounded-lg px-3 py-2 text-white placeholder-lightPink focus:outline-none focus:ring-2 focus:ring-lightPink focus:border-transparent"
                  placeholder="+91 98765 43210"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-lightPink mb-1">Location</label>
                <input
                  type="text"
                  value={profileData.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                  className="w-full bg-dark border border-deepPurple/50 rounded-lg px-3 py-2 text-white placeholder-lightPink focus:outline-none focus:ring-2 focus:ring-lightPink focus:border-transparent"
                  placeholder="City, Country"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-lightPink mb-1">Professional Bio</label>
              <textarea
                value={profileData.bio}
                onChange={(e) => handleInputChange('bio', e.target.value)}
                rows={3}
                className="w-full bg-dark border border-deepPurple/50 rounded-lg px-3 py-2 text-white placeholder-lightPink focus:outline-none focus:ring-2 focus:ring-lightPink focus:border-transparent"
                placeholder="Tell us about yourself, your experience, and career goals..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-lightPink mb-1">Skills</label>
              <textarea
                value={profileData.skills}
                onChange={(e) => handleInputChange('skills', e.target.value)}
                rows={2}
                className="w-full bg-dark border border-deepPurple/50 rounded-lg px-3 py-2 text-white placeholder-lightPink focus:outline-none focus:ring-2 focus:ring-lightPink focus:border-transparent"
                placeholder="JavaScript, React, Node.js, Python, etc."
              />
              <p className="text-xs text-lightPink mt-1">Separate skills with commas</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-lightPink mb-1">Experience</label>
              <textarea
                value={profileData.experience}
                onChange={(e) => handleInputChange('experience', e.target.value)}
                rows={3}
                className="w-full bg-dark border border-deepPurple/50 rounded-lg px-3 py-2 text-white placeholder-lightPink focus:outline-none focus:ring-2 focus:ring-lightPink focus:border-transparent"
                placeholder="Brief description of your work experience..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-lightPink mb-1">Education</label>
              <textarea
                value={profileData.education}
                onChange={(e) => handleInputChange('education', e.target.value)}
                rows={2}
                className="w-full bg-dark border border-deepPurple/50 rounded-lg px-3 py-2 text-white placeholder-lightPink focus:outline-none focus:ring-2 focus:ring-lightPink focus:border-transparent"
                placeholder="Your educational background..."
              />
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={handleSave}
                className="bg-gradient-to-r from-richPurple to-deepPink hover:from-richPurple/90 hover:to-deepPink/90 text-white px-6 py-2 rounded-lg transition-all duration-300 font-medium shadow-lg hover:shadow-xl"
              >
                Save Changes
              </button>
              <button
                type="button"
                onClick={handleCancel}
                className="bg-accent/70 hover:bg-accent text-lightPink px-6 py-2 rounded-lg transition-all duration-300 font-medium"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <h4 className="font-medium text-lightPink mb-3">Contact Information</h4>
                <div className="mt-2 space-y-2 text-sm">
                  <p className="text-lightPink"><span className="font-medium text-lightPink">Email:</span> {profileData.email || 'Not specified'}</p>
                  <p className="text-lightPink"><span className="font-medium text-lightPink">Phone:</span> {profileData.phone || 'Not specified'}</p>
                  <p className="text-lightPink"><span className="font-medium text-lightPink">Location:</span> {profileData.location || 'Not specified'}</p>
                </div>
              </div>

              <div>
                <h4 className="font-medium text-lightPink mb-3">Skills</h4>
                <div className="mt-2">
                  {profileData.skills ? (
                    <div className="flex flex-wrap gap-2">
                      {profileData.skills.split(',').map((skill, index) => (
                        <span key={index} className="bg-lightPink/20 text-lightPink text-xs px-3 py-1 rounded-full border border-primary-500/30">
                          {skill.trim()}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-lightPink">No skills added yet</p>
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="font-medium text-secondary mb-3">Experience</h4>
                <p className="mt-2 text-sm text-lightPink">
                  {profileData.experience || 'No experience added yet'}
                </p>
              </div>

              <div>
                <h4 className="font-medium text-secondary mb-3">Education</h4>
                <p className="mt-2 text-sm text-lightPink">
                  {profileData.education || 'No education added yet'}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-dark backdrop-blur-sm border border-deepPurple/50 rounded-xl shadow-lg p-4 text-center hover:border-lightPink/50 transition-all duration-300">
          <div className="text-2xl font-bold text-lightPink">
            {profileData.skills ? profileData.skills.split(',').length : 0}
          </div>
          <div className="text-sm text-lightPink">Skills</div>
        </div>
        <div className="bg-dark backdrop-blur-sm border border-deepPurple/50 rounded-xl shadow-lg p-4 text-center hover:border-lightPink/50 transition-all duration-300">
          <div className="text-2xl font-bold text-lightPink">
            {profileData.experience ? '✓' : '0'}
          </div>
          <div className="text-sm text-lightPink">Experience</div>
        </div>
        <div className="bg-dark backdrop-blur-sm border border-deepPurple/50 rounded-xl shadow-lg p-4 text-center hover:border-secondary/50 transition-all duration-300">
          <div className="text-2xl font-bold text-secondary">
            {profileData.education ? '✓' : '0'}
          </div>
          <div className="text-sm text-lightPink">Education</div>
        </div>
        <div className="bg-dark backdrop-blur-sm border border-deepPurple/50 rounded-xl shadow-lg p-4 text-center hover:border-secondary/50 transition-all duration-300">
          <div className="text-2xl font-bold text-secondary">
            {Math.round((Object.values(profileData).filter(v => v && v.trim()).length / Object.keys(profileData).length) * 100)}%
          </div>
          <div className="text-sm text-lightPink">Complete</div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

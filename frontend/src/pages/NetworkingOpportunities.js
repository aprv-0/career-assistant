import React, { useState, useEffect } from 'react';
import { fetchEvents, fetchUpcomingEvents } from '../services/eventService';
import EventFilters from '../components/EventFilters';
import EventsList from '../components/EventsList';

const NetworkingOpportunities = () => {
  const [events, setEvents] = useState([]);
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({});
  const [pagination, setPagination] = useState(null);
  const [activeTab, setActiveTab] = useState('all'); // 'all' or 'upcoming'

  useEffect(() => {
    if (activeTab === 'all') {
      loadEvents();
    } else {
      loadUpcomingEvents();
    }
  }, [filters, activeTab]);

  const loadEvents = async (page = 1) => {
    try {
      setLoading(true);
      setError(null);
      
      const searchParams = { ...filters, page, limit: 20 };
      const response = await fetchEvents(searchParams);
      
      setEvents(response.events || []);
      setPagination({
        currentPage: response.currentPage,
        totalPages: response.totalPages,
        totalEvents: response.totalEvents,
        hasNext: response.hasNext,
        hasPrev: response.hasPrev
      });
    } catch (err) {
      setError('Failed to load events. Please try again.');
      console.error('Error loading events:', err);
    } finally {
      setLoading(false);
    }
  };

  const loadUpcomingEvents = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetchUpcomingEvents();
      setUpcomingEvents(response.events || []);
      setPagination(null); // No pagination for upcoming events
    } catch (err) {
      setError('Failed to load upcoming events. Please try again.');
      console.error('Error loading upcoming events:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handlePageChange = (newPage) => {
    if (activeTab === 'all') {
      loadEvents(newPage);
    }
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setError(null);
  };

  const getEventCountText = () => {
    if (activeTab === 'all') {
      return pagination?.totalEvents || events.length;
    }
    return upcomingEvents.length;
  };

  return (
    <div className="min-h-screen py-4 px-2 sm:py-8 sm:px-4">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8 px-2">
          <div className="inline-block bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-full p-4 mb-4 shadow-lg">
            <span className="text-4xl">🤝</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2 sm:mb-4">
            Networking Opportunities
          </h1>
          <p className="text-sm sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Discover local and online networking events, tech meetups, career fairs, 
            and professional workshops to grow your network and advance your career.
          </p>
        </div>

        {/* Stats Banner */}
        {!loading && !error && (
          <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 backdrop-blur-sm border border-blue-500/30 rounded-lg p-4 sm:p-6 mb-6 mx-2 sm:mx-0">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <div className="mb-2 sm:mb-0">
                <div className="text-2xl sm:text-3xl font-bold text-white">
                  {getEventCountText()}
                </div>
                <div className="text-blue-200">
                  {activeTab === 'all' ? 'networking events available' : 'upcoming this month'}
                </div>
              </div>
              <div className="flex items-center space-x-4 text-blue-200 text-sm">
                <span className="flex items-center">
                  <span className="mr-1">🏙️</span>
                  Local & Online
                </span>
                <span className="flex items-center">
                  <span className="mr-1">📅</span>
                  Updated Daily
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div className="flex justify-center mb-4 sm:mb-6">
          <div className="bg-slate-900/50 backdrop-blur-sm rounded-lg p-1 shadow-lg border border-slate-700/50 w-full max-w-md sm:w-auto">
            <button
              onClick={() => handleTabChange('all')}
              className={`w-1/2 sm:w-auto px-4 sm:px-6 py-2 rounded-md font-medium transition-all duration-300 text-sm sm:text-base ${
                activeTab === 'all'
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              <span className="mr-2">📋</span>
              All Events
            </button>
            <button
              onClick={() => handleTabChange('upcoming')}
              className={`w-1/2 sm:w-auto px-4 sm:px-6 py-2 rounded-md font-medium transition-all duration-300 text-sm sm:text-base ${
                activeTab === 'upcoming'
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              <span className="mr-2">⭐</span>
              Upcoming
            </button>
          </div>
        </div>

        {/* Filters - Only show for 'all' tab */}
        {activeTab === 'all' && (
          <EventFilters 
            onFiltersChange={handleFiltersChange} 
            currentFilters={filters}
          />
        )}

        {/* Events List */}
        <div className="mx-2 sm:mx-0">
          <EventsList 
            events={activeTab === 'all' ? events : upcomingEvents}
            loading={loading}
            error={error}
            pagination={activeTab === 'all' ? pagination : null}
            onPageChange={handlePageChange}
          />
        </div>

        {/* Help Section */}
        {!loading && !error && (events.length > 0 || upcomingEvents.length > 0) && (
          <div className="mt-8 bg-yellow-900/20 border border-yellow-500/30 rounded-lg p-4 sm:p-6 mx-2 sm:mx-0">
            <div className="flex items-start">
              <span className="text-2xl mr-3 flex-shrink-0">💡</span>
              <div>
                <h4 className="font-semibold text-yellow-400 mb-2">
                  Make the Most of Networking Events
                </h4>
                <div className="text-sm text-yellow-300 space-y-1">
                  <p>• <strong>Prepare:</strong> Research attendees and organizers beforehand</p>
                  <p>• <strong>Engage:</strong> Ask questions, share experiences, and exchange contacts</p>
                  <p>• <strong>Follow up:</strong> Connect on LinkedIn within 24 hours after the event</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default NetworkingOpportunities;

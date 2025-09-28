import React from 'react';

const EventCard = ({ event }) => {
  const formatEventDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(date - now);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    // Format the date
    const options = { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric',
      year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined
    };
    
    const formattedDate = date.toLocaleDateString('en-US', options);
    
    if (diffDays === 0) return `Today - ${formattedDate}`;
    if (diffDays === 1) return `Tomorrow - ${formattedDate}`;
    if (diffDays <= 7) return `In ${diffDays} days - ${formattedDate}`;
    return formattedDate;
  };

  const formatEventTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
  };

  const getCategoryColor = (category) => {
    const colors = {
      'networking': 'bg-blue-100 text-blue-800',
      'tech-meetup': 'bg-purple-100 text-purple-800',
      'career-fair': 'bg-green-100 text-green-800',
      'workshop': 'bg-yellow-100 text-yellow-800',
      'conference': 'bg-red-100 text-red-800',
      'general': 'bg-gray-100 text-slate-200'
    };
    return colors[category] || 'bg-gray-100 text-slate-200';
  };

  const getCategoryIcon = (category) => {
    const icons = {
      'networking': '🤝',
      'tech-meetup': '💻',
      'career-fair': '💼',
      'workshop': '🎓',
      'conference': '🎤',
      'general': '📅'
    };
    return icons[category] || '📅';
  };

  const getLocationIcon = (location) => {
    if (location.toLowerCase().includes('online') || location.toLowerCase().includes('virtual')) {
      return '🌐';
    }
    return '📍';
  };

  return (
    <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-lg p-4 sm:p-6 mb-4 hover:shadow-xl transition-all duration-200 hover:border-blue-400/50">
      {/* Header with Category Badge */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-4 space-y-3 sm:space-y-0">
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2 mb-2">
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getCategoryColor(event.category)}`}>
              <span className="mr-1">{getCategoryIcon(event.category)}</span>
              {event.category.replace('-', ' ').toUpperCase()}
            </span>
            {event.attendees > 0 && (
              <span className="text-xs text-slate-400">
                👥 {event.attendees} attending
              </span>
            )}
          </div>
          
          <h3 className="text-lg sm:text-xl font-semibold text-white mb-2 leading-tight break-words">
            {event.title}
          </h3>
          
          <div className="flex flex-col space-y-1 text-sm text-slate-400">
            <div className="flex items-center">
              <span className="mr-2">🏢</span>
              <span className="font-medium">{event.organizer}</span>
            </div>
            <div className="flex items-center">
              <span className="mr-2">{getLocationIcon(event.location)}</span>
              <span>{event.location}</span>
            </div>
          </div>
        </div>
        
        {/* Date & Time Section */}
        <div className="flex flex-col items-start sm:items-end space-y-1 min-w-0 sm:ml-4">
          <div className="bg-blue-50 rounded-lg p-3 text-center min-w-[120px]">
            <div className="text-xs text-blue-600 font-medium uppercase tracking-wide">
              {formatEventDate(event.eventDate)}
            </div>
            <div className="text-sm font-semibold text-blue-800 mt-1">
              {formatEventTime(event.eventDate)}
            </div>
          </div>
        </div>
      </div>

      {/* Description */}
      <p className="text-slate-300 text-sm mb-4 line-clamp-3 leading-relaxed">
        {event.description.length > 150 
          ? `${event.description.substring(0, 150)}...` 
          : event.description
        }
      </p>

      {/* Footer with Action Button */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center space-y-3 sm:space-y-0 pt-3 border-t border-gray-100">
        <div className="flex items-center text-xs text-slate-400 space-x-3">
          <span>📊 {event.source}</span>
          <span>•</span>
          <span className="capitalize">{event.category.replace('-', ' ')}</span>
        </div>
        
        <a
          href={event.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg text-sm font-medium transition-colors duration-200 w-full sm:w-auto"
        >
          <span className="mr-2">🎟️</span>
          View Event
        </a>
      </div>
    </div>
  );
};

export default EventCard;

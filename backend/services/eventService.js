const Parser = require('rss-parser');
const NodeCache = require('node-cache');

const parser = new Parser({
  customFields: {
    item: ['description', 'content:encoded', 'category', 'location', 'eventDate']
  }
});

// Cache for 1 hour (3600 seconds)
const cache = new NodeCache({ stdTTL: 3600 });

// Event RSS feeds and sources
const eventFeedUrls = [
  {
    name: 'Meetup Tech Events',
    url: 'https://www.meetup.com/find/tech/rss/',
    category: 'tech-meetup'
  },
  {
    name: 'Eventbrite Tech',
    url: 'https://www.eventbrite.com/rss/organizer_list_events/123456789',
    category: 'networking'
  },
  // Note: These URLs might not work due to API restrictions
  // We'll add mock events for demonstration
  {
    name: 'Mock Events',
    url: 'mock',
    category: 'general'
  }
];

// Enhanced location extraction for events
function extractEventLocation(text) {
  if (!text) return 'Online';
  
  const locationPatterns = [
    /\b(Online|Virtual|Remote|Zoom|Teams)\b/i,
    /\b(New York|NYC|Manhattan|Brooklyn)\b/i,
    /\b(San Francisco|SF|Bay Area|Silicon Valley)\b/i,
    /\b(Los Angeles|LA|Santa Monica)\b/i,
    /\b(Seattle|Austin|Boston|Denver|Chicago)\b/i,
    /\b(London|Berlin|Amsterdam|Paris|Madrid)\b/i,
    /\b(Toronto|Vancouver|Montreal|Sydney)\b/i,
    /\b(Bangalore|Mumbai|Delhi|Hyderabad)\b/i,
    /\b(\d+\s+\w+\s+(Street|St|Avenue|Ave|Road|Rd))/i
  ];

  for (let pattern of locationPatterns) {
    const match = text.match(pattern);
    if (match) {
      return match[0];
    }
  }
  
  return 'TBD';
}

// Event category detection
function detectEventCategory(item, feedCategory) {
  const title = (item.title || '').toLowerCase();
  const description = (item.contentSnippet || item.description || '').toLowerCase();
  const text = `${title} ${description}`;

  if (/\b(networking|network|professional|business|career)\b/.test(text)) {
    return 'networking';
  }
  if (/\b(meetup|tech talk|developer|programming|coding)\b/.test(text)) {
    return 'tech-meetup';
  }
  if (/\b(career fair|job fair|hiring|recruitment)\b/.test(text)) {
    return 'career-fair';
  }
  if (/\b(workshop|training|bootcamp|course)\b/.test(text)) {
    return 'workshop';
  }
  if (/\b(conference|summit|convention|expo)\b/.test(text)) {
    return 'conference';
  }

  return feedCategory || 'general';
}

// Extract event date from text
function extractEventDate(item) {
  // Try to parse date from various fields
  if (item.pubDate) {
    const date = new Date(item.pubDate);
    if (date > new Date()) { // Future date
      return date;
    }
  }
  
  // Look for date patterns in title/description
  const text = `${item.title || ''} ${item.contentSnippet || ''}`;
  const datePatterns = [
    /(\d{1,2}\/\d{1,2}\/\d{4})/,
    /(\d{4}-\d{2}-\d{2})/,
    /(January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{1,2},?\s+\d{4}/i
  ];
  
  for (let pattern of datePatterns) {
    const match = text.match(pattern);
    if (match) {
      const date = new Date(match[0]);
      if (date > new Date()) {
        return date;
      }
    }
  }
  
  // Default to next week if no date found
  const nextWeek = new Date();
  nextWeek.setDate(nextWeek.getDate() + 7);
  return nextWeek;
}

// Generate mock events with REAL working URLs
function generateMockEvents() {
  const userLocation = "Mumbai";
  const userCountry = "India";
  
  const mockEvents = [
    {
      id: 'event-mock-1',
      title: `Tech Networking Night - ${userLocation}`,
      description: `Join local developers in ${userLocation} for an evening of networking and tech discussions.`,
      organizer: `${userLocation} Tech Community`,
      location: userLocation,
      eventDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      link: 'https://www.meetup.com/', // ✅ FIXED - General Meetup homepage
      category: 'tech-meetup',
      attendees: 85,
      source: 'Mock Events'
    },
    {
      id: 'event-mock-2',
      title: `Career Fair 2025 - ${userCountry}`,
      description: `Meet recruiters from top companies in ${userCountry}. Great opportunity for job seekers.`,
      organizer: `${userCountry} Career Center`,
      location: userLocation,
      eventDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
      link: 'https://www.naukri.com/', // ✅ FIXED - General Naukri homepage
      category: 'career-fair',
      attendees: 200,
      source: 'Mock Events'
    },
    {
      id: 'event-mock-3',
      title: 'Online Professional Development',
      description: 'Virtual workshop accessible from anywhere. Perfect for working professionals.',
      organizer: 'Global Learning Hub',
      location: 'Online',
      eventDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
      link: 'https://www.coursera.org/', // ✅ WORKING - Coursera homepage
      category: 'workshop',
      attendees: 150,
      source: 'Mock Events'
    }
  ]; 
  return mockEvents;
}

async function fetchEventFeeds() {
  const cacheKey = 'allEventFeeds';
  const cachedEvents = cache.get(cacheKey);
  
  if (cachedEvents) {
    console.log('Returning cached event feeds');
    return cachedEvents;
  }

  let allEvents = [];
  
  // Add mock events for testing
  allEvents = [...allEvents, ...generateMockEvents()];
  console.log(`Added ${generateMockEvents().length} mock events for testing`);
  
  for (const feedSource of eventFeedUrls) {
    if (feedSource.url === 'mock') continue;
    
    try {
      console.log(`Fetching events from ${feedSource.name}...`);
      const feed = await parser.parseURL(feedSource.url);
      
      const events = feed.items.slice(0, 10).map(item => {
        const location = extractEventLocation(`${item.title} ${item.contentSnippet || ''}`);
        const category = detectEventCategory(item, feedSource.category);
        const eventDate = extractEventDate(item);
        
        return {
          id: item.guid || item.link || `${Date.now()}-${Math.random()}`,
          title: (item.title || 'Networking Event').replace(/<[^>]*>/g, '').trim(),
          description: (item.contentSnippet || item.description || '').replace(/<[^>]*>/g, '').substring(0, 300),
          organizer: item.creator || feedSource.name,
          location: location,
          eventDate: eventDate,
          link: item.link,
          category: category,
          attendees: Math.floor(Math.random() * 200) + 10, // Random attendee count
          source: feedSource.name
        };
      });
      
      allEvents = [...allEvents, ...events];
      console.log(`Added ${events.length} events from ${feedSource.name}`);
      
    } catch (error) {
      console.error(`Error fetching ${feedSource.name}:`, error.message);
    }
  }

  // Remove duplicates and sort by date
  const uniqueEvents = allEvents.filter((event, index, self) =>
    index === self.findIndex(e => e.title === event.title && e.organizer === event.organizer)
  );
  
  uniqueEvents.sort((a, b) => new Date(a.eventDate) - new Date(b.eventDate));
  
  cache.set(cacheKey, uniqueEvents);
  console.log(`Cached ${uniqueEvents.length} unique events`);
  
  return uniqueEvents;
}

async function searchEvents(query = '', location = '', category = '') {
  const allEvents = await fetchEventFeeds();
  
  return allEvents.filter(event => {
    const matchesQuery = !query || 
      event.title.toLowerCase().includes(query.toLowerCase()) ||
      event.description.toLowerCase().includes(query.toLowerCase()) ||
      event.organizer.toLowerCase().includes(query.toLowerCase());
    
    const matchesLocation = !location || 
      event.location.toLowerCase().includes(location.toLowerCase());
    
    const matchesCategory = !category || 
      event.category.toLowerCase().includes(category.toLowerCase());
    
    return matchesQuery && matchesLocation && matchesCategory;
  });
}

async function getUpcomingEvents(limit = 10) {
  const events = await fetchEventFeeds();
  const now = new Date();
  
  return events
    .filter(event => new Date(event.eventDate) > now)
    .slice(0, limit);
}

module.exports = {
  fetchEventFeeds,
  searchEvents,
  getUpcomingEvents
};

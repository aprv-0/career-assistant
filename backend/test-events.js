const { fetchEventFeeds, searchEvents, getUpcomingEvents } = require('./services/eventService');

async function testEvents() {
  console.log('Testing event feeds...');
  
  try {
    const events = await fetchEventFeeds();
    console.log(`✅ Fetched ${events.length} events`);
    
    if (events.length > 0) {
      const sample = events[0];
      console.log('Sample event:', {
        title: sample.title || 'N/A',
        organizer: sample.organizer || 'N/A', 
        location: sample.location || 'N/A',
        category: sample.category || 'N/A',
        date: sample.eventDate || 'N/A'  // Note: eventDate not date
      });
    }
    
    const searchResults = await searchEvents('networking');
    console.log(`✅ Search found ${searchResults.length} networking events`);
    
    const upcoming = await getUpcomingEvents(5);
    console.log(`✅ Found ${upcoming.length} upcoming events`);
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

testEvents();

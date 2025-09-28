const Parser = require('rss-parser');
const NodeCache = require('node-cache');

// Filter Out Invalid Job Links
function isValidJobLink(link) {
  if (!link) return false;
  if (link.includes('example.com')) return false;
  if (link.includes('localhost')) return false;
  if (link.includes('test.com')) return false;
  
  try {
    const url = new URL(link);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}


const parser = new Parser({
  customFields: {
    item: ['description', 'content:encoded', 'category', 'location']
  }
});

// Cache for 30 minutes
const cache = new NodeCache({ stdTTL: 1800 });

// WORKING RSS feeds only
const jobFeedUrls = [
  {
    name: 'We Work Remotely',
    url: 'https://weworkremotely.com/categories/remote-programming-jobs.rss',
    category: 'remote'
  },
  {
    name: 'We Work Remotely - All',
    url: 'https://weworkremotely.com/remote-jobs.rss',
    category: 'general'
  },
  {
    name: 'Remote OK',
    url: 'https://remoteok.io/remote-jobs.rss',
    category: 'remote'
  },
  // Adding mock data for testing different categories and locations
  {
    name: 'Mock Tech Jobs',
    url: 'mock',
    category: 'tech'
  }
];

// Enhanced location extraction
function extractLocation(text) {
  if (!text) return 'Various';
  
  const locationPatterns = [
    /\b(Remote|Work from Home|WFH|Anywhere|Virtual|Distributed)\b/i,
    /\b(New York|NYC|Manhattan|Brooklyn)\b/i,
    /\b(San Francisco|SF|Bay Area|Silicon Valley)\b/i,
    /\b(Los Angeles|LA|Santa Monica)\b/i,
    /\b(Seattle|Austin|Boston|Denver|Chicago)\b/i,
    /\b(London|Berlin|Amsterdam|Paris)\b/i,
    /\b(Toronto|Vancouver|Sydney|Melbourne)\b/i,
    /\b(Bangalore|Mumbai|Delhi|Hyderabad)\b/i
  ];

  for (let pattern of locationPatterns) {
    const match = text.match(pattern);
    if (match) {
      return match[0];
    }
  }
  
  return 'Various';
}

// Enhanced category detection
function detectJobCategory(item, feedCategory) {
  const title = (item.title || '').toLowerCase();
  const description = (item.contentSnippet || item.description || '').toLowerCase();
  const text = `${title} ${description}`;

  if (/\b(senior|lead|principal|staff|architect)\b/.test(text)) {
    return 'senior';
  }
  if (/\b(junior|entry|graduate|intern)\b/.test(text)) {
    return 'entry';
  }
  if (/\b(frontend|front-end|react|vue|angular)\b/.test(text)) {
    return 'frontend';
  }
  if (/\b(backend|back-end|node|python|api)\b/.test(text)) {
    return 'backend';
  }
  if (/\b(fullstack|full-stack|full stack)\b/.test(text)) {
    return 'fullstack';
  }
  if (/\b(data scientist|machine learning|analytics)\b/.test(text)) {
    return 'data';
  }
  if (/\b(devops|cloud|aws|docker)\b/.test(text)) {
    return 'devops';
  }
  if (/\b(mobile|ios|android)\b/.test(text)) {
    return 'mobile';
  }

  return feedCategory || 'general';
}

// Mock data generator for testing
function generateMockJobs() {
  const mockJobs = [
    {
      id: 'mock-1',
      title: 'Remote Developer Jobs',
      company: 'We Work Remotely',
      link: 'https://weworkremotely.com/categories/remote-programming-jobs',
      description: 'Browse remote programming jobs from companies worldwide.',
      pubDate: new Date().toISOString(),
      category: 'remote',
      source: 'Mock Tech Jobs',
      location: 'Remote'
    },
    {
      id: 'mock-2',
      title: 'Startup Developer Positions',
      company: 'AngelList',
      link: 'https://angel.co/jobs',
      description: 'Find developer jobs at startups and tech companies.',
      pubDate: new Date().toISOString(),
      category: 'startup',
      source: 'Mock Tech Jobs',
      location: 'Various'
    }
  ];
  
  return mockJobs;
}

async function fetchJobFeeds() {
  const cacheKey = 'allJobFeeds';
  const cachedJobs = cache.get(cacheKey);
  
  if (cachedJobs) {
    console.log('Returning cached job feeds');
    return cachedJobs;
  }

  let allJobs = [];
  
  // Add mock jobs for testing
  allJobs = [...allJobs, ...generateMockJobs()];
  console.log(`Added ${generateMockJobs().length} mock jobs for testing`);
  
  for (const feedSource of jobFeedUrls) {
    if (feedSource.url === 'mock') continue; // Skip mock feed URLs
    
    try {
      console.log(`Fetching jobs from ${feedSource.name}...`);
      const feed = await parser.parseURL(feedSource.url);
      
      const jobs = feed.items.slice(0, 20).map(item => {
        // Skip jobs with invalid links
        if (!isValidJobLink(item.link)) {
          return null;
        }
        const fullText = `${item.title || ''} ${item.contentSnippet || item.description || ''}`;
        const location = extractLocation(fullText);
        const category = detectJobCategory(item, feedSource.category);
        
        return {
          id: item.guid || item.link || `${Date.now()}-${Math.random()}`,
          title: (item.title || 'Job Opportunity').replace(/<[^>]*>/g, '').trim(),
          company: item.creator || feedSource.name,
          link: item.link,
          description: (item.contentSnippet || item.description || '').replace(/<[^>]*>/g, '').substring(0, 300),
          pubDate: item.pubDate || new Date().toISOString(),
          category: category,
          source: feedSource.name,
          location: location
        };
      }).filter(Boolean); // Remove null entries
      
      allJobs = [...allJobs, ...jobs];
      console.log(`Added ${jobs.length} jobs from ${feedSource.name}`);
      
    } catch (error) {
      console.error(`Error fetching ${feedSource.name}:`, error.message);
    }
  }

  // Remove duplicates
  const uniqueJobs = allJobs.filter((job, index, self) =>
    index === self.findIndex(j => j.title === job.title && j.company === job.company)
  );
  
  // Sort by date
  uniqueJobs.sort((a, b) => new Date(b.pubDate) - new Date(a.pubDate));
  
  cache.set(cacheKey, uniqueJobs);
  console.log(`Cached ${uniqueJobs.length} unique jobs`);
  
  return uniqueJobs;
}

async function searchJobs(query = '', location = '', category = '') {
  const allJobs = await fetchJobFeeds();
  
  console.log(`Filtering jobs with: query="${query}", location="${location}", category="${category}"`);
  
  const filteredJobs = allJobs.filter(job => {
    // Clean and normalize inputs
    const cleanQuery = query.toLowerCase().trim();
    const cleanLocation = location.toLowerCase().trim();
    const cleanCategory = category.toLowerCase().trim();
    
    // Query matching (more flexible)
    const matchesQuery = !cleanQuery || 
      job.title.toLowerCase().includes(cleanQuery) ||
      job.description.toLowerCase().includes(cleanQuery) ||
      job.company.toLowerCase().includes(cleanQuery);
    
    // Location matching (more flexible)
    const matchesLocation = !cleanLocation || 
      job.location.toLowerCase().includes(cleanLocation) ||
      cleanLocation.includes(job.location.toLowerCase()) ||
      (cleanLocation === 'remote' && job.location.toLowerCase().includes('remote')) ||
      (cleanLocation === 'various' && job.location.toLowerCase().includes('various'));
    
    // Category matching (more flexible)
    const matchesCategory = !cleanCategory || 
      job.category.toLowerCase().includes(cleanCategory) ||
      cleanCategory.includes(job.category.toLowerCase());
    
    return matchesQuery && matchesLocation && matchesCategory;
  });
  
  console.log(`Found ${filteredJobs.length} jobs after filtering`);
  return filteredJobs;
}

module.exports = {
  fetchJobFeeds,
  searchJobs
};

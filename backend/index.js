require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const connectDB = require('./config/db');
const User = require('./models/User');
const Job = require('./models/Job');
const auth = require('./middleware/auth');
const { fetchJobFeeds, searchJobs } = require('./services/rssService');
const Event = require('./models/Event');
const skillRoutes = require('./routes/skillRoutes');
const progressRoutes = require('./routes/progressRoutes');
const profileRoutes = require('./routes/profileRoutes');
const { fetchEventFeeds, searchEvents, getUpcomingEvents } = require('./services/eventService');
const { 
  initializeCareerData,
  getAllRoles,
  getAllPaths,
  getRoleById,
  getCareerRecommendations,
  analyzeSkillsGap
} = require('./services/careerService');
const { 
  initializeInterviewData,
  getInterviewQuestions,
  createMockInterviewSession,
  updateSessionAnswer,
  completeInterviewSession,
  getUserProgress,
  getInterviewResources
} = require('./services/interviewService');
const {
  initializeQuizData,
  getQuizTemplates,
  startQuizSession,
  saveQuizResponse,
  calculateQuizResults,
  getUserQuizHistory,
  forceResetQuizData 
} = require('./services/careerQuizService');

const app = express();

// Connect to database
connectDB().then(() => {
  initializeCareerData();
  initializeInterviewData();
  forceResetQuizData();
});

// Middleware
app.use(cors());
app.use(express.json());
app.use('/api/skills', skillRoutes);
app.use('/api/progress', progressRoutes);
app.use('/api/profile', profileRoutes);

// Test route
app.get('/api/ping', (req, res) => {
  res.json({ message: 'Server is working!' });
});

// User Registration
app.post('/api/register', async (req, res) => {
  try {
    const { name, email, password, skills, goals } = req.body;

    // Validation
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Please provide name, email, and password' });
    }

    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters' });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists with this email' });
    }

    // Hash password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Create new user
    const newUser = new User({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      skills: skills || [],
      goals: goals || ''
    });

    const savedUser = await newUser.save();

    // Generate JWT token
    const token = jwt.sign(
      { userId: savedUser._id },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        id: savedUser._id,
        name: savedUser.name,
        email: savedUser.email,
        skills: savedUser.skills,
        goals: savedUser.goals
      }
    });

  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Server error during registration' });
  }
});

// User Login
app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({ error: 'Please provide email and password' });
    }

    // Find user
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(400).json({ error: 'Invalid email or password' });
    }

    // Check password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(400).json({ error: 'Invalid email or password' });
    }

    // Generate JWT token
    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        skills: user.skills,
        goals: user.goals
      }
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Server error during login' });
  }
});

// Protected route - Get current user
app.get('/api/me', auth, (req, res) => {
  res.json({
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      skills: req.user.skills,
      goals: req.user.goals
    }
  });
});

// Protected route - Dashboard data
app.get('/api/dashboard', auth, (req, res) => {
  res.json({
    message: `Welcome to your dashboard, ${req.user.name}!`,
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      skills: req.user.skills,
      goals: req.user.goals
    },
    stats: {
      skillsCount: req.user.skills.length,
      memberSince: req.user.createdAt
    }
  });
});

// Public route - Get all users (remove password)
app.get('/api/users', async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Job Market Trends Routes - FIXED VERSION
app.get('/api/jobs', async (req, res) => {
  try {
    const { 
      query = '', 
      location = '', 
      category = '', 
      page = 1, 
      limit = 20 
    } = req.query;

    console.log(`API Request - Query: "${query}", Location: "${location}", Category: "${category}"`);

    let jobs;
    if (query || location || category) {
      jobs = await searchJobs(query, location, category);
    } else {
      jobs = await fetchJobFeeds();
    }

    console.log(`Total jobs found: ${jobs.length}`);

    // Pagination
    const startIndex = (parseInt(page) - 1) * parseInt(limit);
    const endIndex = startIndex + parseInt(limit);
    const paginatedJobs = jobs.slice(startIndex, endIndex);

    res.json({
      jobs: paginatedJobs,
      totalJobs: jobs.length,
      currentPage: parseInt(page),
      totalPages: Math.ceil(jobs.length / parseInt(limit)),
      hasNext: endIndex < jobs.length,
      hasPrev: startIndex > 0
    });

  } catch (error) {
    console.error('Jobs API error:', error);
    res.status(500).json({ error: 'Failed to fetch jobs' });
  }
});

// Get trending jobs (most recent)
app.get('/api/jobs/trending', async (req, res) => {
  try {
    const jobs = await fetchJobFeeds();
    const trendingJobs = jobs.slice(0, 10); // Top 10 most recent
    
    res.json({
      jobs: trendingJobs,
      message: 'Latest job postings'
    });
  } catch (error) {
    console.error('Trending jobs error:', error);
    res.status(500).json({ error: 'Failed to fetch trending jobs' });
  }
});

// Get job categories - UPDATED WITH MORE OPTIONS
app.get('/api/jobs/categories', (req, res) => {
  res.json({
    categories: [
      { value: 'remote', label: 'Remote Jobs' },
      { value: 'startup', label: 'Startup Jobs' },
      { value: 'general', label: 'General Tech' },
      { value: 'tech', label: 'Technology' },
      { value: 'frontend', label: 'Frontend Development' },
      { value: 'backend', label: 'Backend Development' },
      { value: 'fullstack', label: 'Full Stack Development' },
      { value: 'data', label: 'Data Science & Analytics' },
      { value: 'devops', label: 'DevOps & Infrastructure' },
      { value: 'mobile', label: 'Mobile Development' },
      { value: 'senior', label: 'Senior Level' },
      { value: 'entry', label: 'Entry Level' }
    ]
  });
});

// Force refresh job feeds (for testing)
app.post('/api/jobs/refresh', auth, async (req, res) => {
  try {
    // Clear cache and fetch fresh data
    const rssService = require('./services/rssService');
    const NodeCache = require('node-cache');
    const cache = new NodeCache();
    cache.flushAll();
    
    const jobs = await fetchJobFeeds();
    
    res.json({
      message: 'Job feeds refreshed successfully',
      jobCount: jobs.length
    });
  } catch (error) {
    console.error('Refresh jobs error:', error);
    res.status(500).json({ error: 'Failed to refresh jobs' });
  }
});

// Add this to your index.js temporarily for testing
app.post('/api/jobs/clear-cache', (req, res) => {
  const NodeCache = require('node-cache');
  const cache = new NodeCache();
  cache.flushAll();
  res.json({ message: 'Cache cleared successfully' });
});

// Networking Events Routes
app.get('/api/events', async (req, res) => {
  try {
    const { 
      query = '', 
      location = '', 
      category = '', 
      page = 1, 
      limit = 20 
    } = req.query;

    console.log(`Events API Request - Query: "${query}", Location: "${location}", Category: "${category}"`);

    let events;
    if (query || location || category) {
      events = await searchEvents(query, location, category);
    } else {
      events = await fetchEventFeeds();
    }

    console.log(`Total events found: ${events.length}`);

    // Pagination
    const startIndex = (parseInt(page) - 1) * parseInt(limit);
    const endIndex = startIndex + parseInt(limit);
    const paginatedEvents = events.slice(startIndex, endIndex);

    res.json({
      events: paginatedEvents,
      totalEvents: events.length,
      currentPage: parseInt(page),
      totalPages: Math.ceil(events.length / parseInt(limit)),
      hasNext: endIndex < events.length,
      hasPrev: startIndex > 0
    });

  } catch (error) {
    console.error('Events API error:', error);
    res.status(500).json({ error: 'Failed to fetch events' });
  }
});

// Get upcoming events (next 7 days)
app.get('/api/events/upcoming', async (req, res) => {
  try {
    const events = await getUpcomingEvents(10);
    
    res.json({
      events: events,
      message: 'Upcoming networking events'
    });
  } catch (error) {
    console.error('Upcoming events error:', error);
    res.status(500).json({ error: 'Failed to fetch upcoming events' });
  }
});

// Get event categories
app.get('/api/events/categories', (req, res) => {
  res.json({
    categories: [
      { value: 'networking', label: 'Networking Events' },
      { value: 'tech-meetup', label: 'Tech Meetups' },
      { value: 'career-fair', label: 'Career Fairs' },
      { value: 'workshop', label: 'Workshops & Training' },
      { value: 'conference', label: 'Conferences' },
      { value: 'general', label: 'General Events' }
    ]
  });
});

// Clear events cache (for testing)
app.post('/api/events/clear-cache', (req, res) => {
  const NodeCache = require('node-cache');
  const cache = new NodeCache();
  cache.flushAll();
  res.json({ message: 'Events cache cleared successfully' });
});

// Career Planning Routes
app.get('/api/careers/roles', async (req, res) => {
  try {
    const { category, level, remoteAvailable } = req.query;
    const filters = { category, level, remoteAvailable };
    
    const roles = await getAllRoles(filters);
    
    res.json({
      roles,
      totalRoles: roles.length
    });
  } catch (error) {
    console.error('Roles API error:', error);
    res.status(500).json({ error: 'Failed to fetch career roles' });
  }
});

app.get('/api/careers/paths', async (req, res) => {
  try {
    const { category, difficulty } = req.query;
    const filters = { category, difficulty };
    
    const paths = await getAllPaths(filters);
    
    res.json({
      paths,
      totalPaths: paths.length
    });
  } catch (error) {
    console.error('Paths API error:', error);
    res.status(500).json({ error: 'Failed to fetch career paths' });
  }
});

app.get('/api/careers/roles/:roleId', async (req, res) => {
  try {
    const { roleId } = req.params;
    const role = await getRoleById(roleId);
    
    if (!role) {
      return res.status(404).json({ error: 'Role not found' });
    }
    
    res.json({ role });
  } catch (error) {
    console.error('Role details API error:', error);
    res.status(500).json({ error: 'Failed to fetch role details' });
  }
});

app.post('/api/careers/recommendations', auth, async (req, res) => {
  try {
    const userSkills = req.user.skills || [];
    const recommendations = await getCareerRecommendations(userSkills);
    
    res.json({
      recommendations,
      userSkills,
      message: 'Career recommendations based on your skills'
    });
  } catch (error) {
    console.error('Recommendations API error:', error);
    res.status(500).json({ error: 'Failed to generate career recommendations' });
  }
});

app.post('/api/careers/skills-gap', auth, async (req, res) => {
  try {
    const { roleId } = req.body;
    const userSkills = req.user.skills || [];
    
    if (!roleId) {
      return res.status(400).json({ error: 'Role ID is required' });
    }
    
    const analysis = await analyzeSkillsGap(roleId, userSkills);
    
    res.json({
      analysis,
      userSkills
    });
  } catch (error) {
    console.error('Skills gap API error:', error);
    res.status(500).json({ error: 'Failed to analyze skills gap' });
  }
});

// Get career categories
app.get('/api/careers/categories', (req, res) => {
  res.json({
    categories: [
      { value: 'development', label: 'Software Development' },
      { value: 'design', label: 'Design & UX' },
      { value: 'data', label: 'Data Science & Analytics' },
      { value: 'product', label: 'Product Management' },
      { value: 'management', label: 'Engineering Management' },
      { value: 'devops', label: 'DevOps & Infrastructure' },
      { value: 'security', label: 'Cybersecurity' }
    ]
  });
});

// Interview Preparation Routes
app.get('/api/interviews/questions', async (req, res) => {
  try {
    const { 
      category, 
      difficulty, 
      jobRole, 
      experienceLevel, 
      tags, 
      limit = 10 
    } = req.query;
    
    const filters = { 
      category, 
      difficulty, 
      jobRole, 
      experienceLevel, 
      limit,
      tags: tags ? tags.split(',') : undefined
    };

    const questions = await getInterviewQuestions(filters);
    
    res.json({
      questions,
      totalQuestions: questions.length,
      filters: filters
    });
  } catch (error) {
    console.error('Interview questions API error:', error);
    res.status(500).json({ error: 'Failed to fetch interview questions' });
  }
});

app.post('/api/interviews/sessions', auth, async (req, res) => {
  try {
    const sessionConfig = {
      sessionType: req.body.sessionType || 'practice',
      targetRole: req.body.targetRole,
      difficulty: req.body.difficulty || 'medium',
      category: req.body.category,
      experienceLevel: req.body.experienceLevel,
      questionCount: req.body.questionCount || 5
    };

    const session = await createMockInterviewSession(req.user._id, sessionConfig);
    
    res.json({
      session: {
        sessionId: session.sessionId,
        questions: session.questions.map(q => ({
          questionId: q.questionId,
          question: q.question
        })),
        sessionType: session.sessionType,
        targetRole: session.targetRole,
        difficulty: session.difficulty
      }
    });
  } catch (error) {
    console.error('Create interview session API error:', error);
    res.status(500).json({ error: 'Failed to create interview session' });
  }
});

app.patch('/api/interviews/sessions/:sessionId/answers/:questionIndex', auth, async (req, res) => {
  try {
    const { sessionId, questionIndex } = req.params;
    const { answer, timeSpent, confidence } = req.body;
    
    const answerData = {
      answer,
      timeSpent: parseInt(timeSpent) || 0,
      confidence: parseInt(confidence) || null
    };

    const updatedSession = await updateSessionAnswer(sessionId, parseInt(questionIndex), answerData);
    
    res.json({
      success: true,
      question: updatedSession.questions[parseInt(questionIndex)]
    });
  } catch (error) {
    console.error('Update answer API error:', error);
    res.status(500).json({ error: 'Failed to update answer' });
  }
});

app.post('/api/interviews/sessions/:sessionId/complete', auth, async (req, res) => {
  try {
    const { sessionId } = req.params;
    const completedSession = await completeInterviewSession(sessionId);
    
    res.json({
      session: {
        sessionId: completedSession.sessionId,
        overallScore: completedSession.overallScore,
        strengths: completedSession.strengths,
        improvements: completedSession.improvements,
        nextSteps: completedSession.nextSteps,
        questions: completedSession.questions
      }
    });
  } catch (error) {
    console.error('Complete session API error:', error);
    res.status(500).json({ error: 'Failed to complete interview session' });
  }
});

app.get('/api/interviews/progress', auth, async (req, res) => {
  try {
    const progress = await getUserProgress(req.user._id);
    
    res.json({
      progress: {
        totalSessions: progress.totalSessions,
        totalQuestionsAnswered: progress.totalQuestionsAnswered,
        averageScore: progress.averageScore,
        categoryProgress: progress.categoryProgress,
        roleProgress: progress.roleProgress
      }
    });
  } catch (error) {
    console.error('User progress API error:', error);
    res.status(500).json({ error: 'Failed to fetch user progress' });
  }
});

app.get('/api/interviews/resources', async (req, res) => {
  try {
    const { type, category, targetAudience } = req.query;
    const filters = { type, category, targetAudience };
    
    const resources = await getInterviewResources(filters);
    
    res.json({
      resources,
      totalResources: resources.length
    });
  } catch (error) {
    console.error('Interview resources API error:', error);
    res.status(500).json({ error: 'Failed to fetch interview resources' });
  }
});

// Get interview categories and metadata
app.get('/api/interviews/metadata', (req, res) => {
  res.json({
    categories: [
      { value: 'technical', label: 'Technical Questions' },
      { value: 'behavioral', label: 'Behavioral Questions' },
      { value: 'situational', label: 'Situational Questions' },
      { value: 'company-specific', label: 'Company Specific' },
      { value: 'general', label: 'General Questions' }
    ],
    difficulties: [
      { value: 'easy', label: 'Easy' },
      { value: 'medium', label: 'Medium' },
      { value: 'hard', label: 'Hard' },
      { value: 'mixed', label: 'Mixed Difficulty' }
    ],
    jobRoles: [
      { value: 'frontend-developer', label: 'Frontend Developer' },
      { value: 'backend-developer', label: 'Backend Developer' },
      { value: 'full-stack-developer', label: 'Full Stack Developer' },
      { value: 'data-scientist', label: 'Data Scientist' },
      { value: 'product-manager', label: 'Product Manager' },
      { value: 'ui-ux-designer', label: 'UI/UX Designer' },
      { value: 'devops-engineer', label: 'DevOps Engineer' },
      { value: 'general', label: 'General (Any Role)' }
    ],
    experienceLevels: [
      { value: 'entry', label: 'Entry Level (0-2 years)' },
      { value: 'mid', label: 'Mid Level (2-5 years)' },
      { value: 'senior', label: 'Senior Level (5+ years)' },
      { value: 'lead', label: 'Lead/Principal' },
      { value: 'executive', label: 'Executive' }
    ]
  });
});

// Career Quiz Routes
app.get('/api/quiz/templates', async (req, res) => {
  try {
    const templates = await getQuizTemplates();
    
    res.json({
      templates,
      totalTemplates: templates.length
    });
  } catch (error) {
    console.error('Quiz templates API error:', error);
    res.status(500).json({ error: 'Failed to fetch quiz templates' });
  }
});

app.post('/api/quiz/start', auth, async (req, res) => {
  try {
    const { templateId = 'comprehensive-career-quiz' } = req.body;
    
    const session = await startQuizSession(req.user._id, templateId);
    
    res.json({
      sessionId: session.sessionId,
      template: {
        name: session.template.name,
        description: session.template.description,
        duration: session.template.duration,
        questionCount: session.questions.length
      },
      questions: session.questions
    });
  } catch (error) {
    console.error('Start quiz API error:', error);
    res.status(500).json({ error: 'Failed to start quiz session' });
  }
});

app.post('/api/quiz/response', auth, async (req, res) => {
  try {
    const { sessionId, questionId, selectedOption, value, timeSpent } = req.body;
    
    if (!sessionId || !questionId) {
      return res.status(400).json({ error: 'Session ID and Question ID are required' });
    }

    const response = {
      selectedOption,
      value,
      timeSpent: parseInt(timeSpent) || 0
    };

    const updatedSession = await saveQuizResponse(sessionId, questionId, response);
    
    res.json({
      success: true,
      sessionId: updatedSession.sessionId,
      totalResponses: updatedSession.responses.length
    });
  } catch (error) {
    console.error('Save quiz response API error:', error);
    res.status(500).json({ error: 'Failed to save quiz response' });
  }
});

app.post('/api/quiz/complete', auth, async (req, res) => {
  try {
    const { sessionId } = req.body;
    
    if (!sessionId) {
      return res.status(400).json({ error: 'Session ID is required' });
    }

    const completedSession = await calculateQuizResults(sessionId);
    
    res.json({
      sessionId: completedSession.sessionId,
      results: completedSession.results,
      completedAt: completedSession.completedAt
    });
  } catch (error) {
    console.error('Complete quiz API error:', error);
    res.status(500).json({ error: 'Failed to complete quiz' });
  }
});

app.get('/api/quiz/history', auth, async (req, res) => {
  try {
    const history = await getUserQuizHistory(req.user._id);
    
    res.json({
      sessions: history.map(session => ({
        sessionId: session.sessionId,
        status: session.status,
        createdAt: session.createdAt,
        completedAt: session.completedAt,
        results: session.results
      })),
      totalSessions: history.length
    });
  } catch (error) {
    console.error('Quiz history API error:', error);
    res.status(500).json({ error: 'Failed to fetch quiz history' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
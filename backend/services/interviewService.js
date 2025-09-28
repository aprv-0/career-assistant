const { 
  InterviewQuestion, 
  MockInterviewSession, 
  UserInterviewProgress, 
  InterviewResource 
} = require('../models/Interview');
const { v4: uuidv4 } = require('uuid');

// Comprehensive interview questions database covering all filters
const sampleInterviewQuestions = [
  // FRONTEND DEVELOPER QUESTIONS
  // Entry Level - Technical
  {
    questionId: 'tech-fe-001',
    question: 'Explain the difference between let, const, and var in JavaScript. When would you use each?',
    category: 'technical',
    difficulty: 'easy',
    jobRole: 'frontend-developer',
    experienceLevel: 'entry',
    tags: ['javascript', 'variables', 'scope'],
    suggestedAnswer: 'var has function scope and can be redeclared, let has block scope and cannot be redeclared, const has block scope and cannot be reassigned after declaration.',
    answerFramework: 'Technical-Explanation',
    timeToAnswer: 3,
    tips: ['Mention hoisting behavior', 'Give practical examples', 'Discuss scope differences']
  },
  {
    questionId: 'tech-fe-002',
    question: 'What is the difference between == and === in JavaScript?',
    category: 'technical',
    difficulty: 'easy',
    jobRole: 'frontend-developer',
    experienceLevel: 'entry',
    tags: ['javascript', 'comparison', 'operators'],
    suggestedAnswer: '== performs type coercion before comparison, === performs strict comparison without type conversion.',
    answerFramework: 'Technical-Explanation',
    timeToAnswer: 2,
    tips: ['Give examples of type coercion', 'Mention best practices', 'Show practical cases']
  },
  
  // Mid Level - Technical
  {
    questionId: 'tech-fe-003',
    question: 'How do you optimize React application performance?',
    category: 'technical',
    difficulty: 'medium',
    jobRole: 'frontend-developer',
    experienceLevel: 'mid',
    tags: ['react', 'performance', 'optimization'],
    suggestedAnswer: 'Use React.memo, useMemo, useCallback, code splitting with lazy loading, virtual scrolling, avoid inline functions, optimize bundle size.',
    answerFramework: 'Technical-Explanation',
    timeToAnswer: 4,
    tips: ['Mention specific React hooks', 'Discuss bundle optimization', 'Give real-world examples']
  },
  {
    questionId: 'tech-fe-004',
    question: 'Explain the concept of closures in JavaScript with an example.',
    category: 'technical',
    difficulty: 'medium',
    jobRole: 'frontend-developer',
    experienceLevel: 'mid',
    tags: ['javascript', 'closures', 'scope'],
    suggestedAnswer: 'A closure is when an inner function has access to outer function variables even after the outer function returns. Used for data privacy and factory functions.',
    answerFramework: 'Technical-Explanation',
    timeToAnswer: 4,
    tips: ['Provide code examples', 'Explain practical use cases', 'Mention memory implications']
  },

  // Senior Level - Technical
  {
    questionId: 'tech-fe-005',
    question: 'How would you implement a micro-frontend architecture?',
    category: 'technical',
    difficulty: 'hard',
    jobRole: 'frontend-developer',
    experienceLevel: 'senior',
    tags: ['architecture', 'micro-frontends', 'scalability'],
    suggestedAnswer: 'Use module federation, single-spa, or iframe approaches. Consider shared dependencies, routing, state management, and deployment strategies.',
    answerFramework: 'Technical-Explanation',
    timeToAnswer: 6,
    tips: ['Discuss trade-offs', 'Mention tooling options', 'Address team coordination']
  },

  // BACKEND DEVELOPER QUESTIONS
  // Entry Level - Technical
  {
    questionId: 'tech-be-001',
    question: 'What is the difference between SQL and NoSQL databases?',
    category: 'technical',
    difficulty: 'easy',
    jobRole: 'backend-developer',
    experienceLevel: 'entry',
    tags: ['database', 'sql', 'nosql'],
    suggestedAnswer: 'SQL databases are relational with fixed schema, ACID compliance. NoSQL databases are non-relational, flexible schema, horizontally scalable.',
    answerFramework: 'Technical-Explanation',
    timeToAnswer: 3,
    tips: ['Give examples of each type', 'Mention use cases', 'Discuss scalability']
  },
  {
    questionId: 'tech-be-002',
    question: 'Explain what RESTful APIs are and their key principles.',
    category: 'technical',
    difficulty: 'easy',
    jobRole: 'backend-developer',
    experienceLevel: 'entry',
    tags: ['api', 'rest', 'http'],
    suggestedAnswer: 'REST uses HTTP methods (GET, POST, PUT, DELETE), stateless communication, resource-based URLs, and standard status codes.',
    answerFramework: 'Technical-Explanation',
    timeToAnswer: 3,
    tips: ['Mention HTTP methods', 'Explain statelessness', 'Give URL examples']
  },

  // Mid Level - Technical
  {
    questionId: 'tech-be-003',
    question: 'Explain the concept of database indexing and its impact on query performance.',
    category: 'technical',
    difficulty: 'medium',
    jobRole: 'backend-developer',
    experienceLevel: 'mid',
    tags: ['database', 'indexing', 'performance'],
    suggestedAnswer: 'Database indexes are data structures that improve query speed by creating shortcuts to data. They speed up SELECT operations but can slow down INSERT/UPDATE/DELETE operations.',
    answerFramework: 'Technical-Explanation',
    timeToAnswer: 4,
    tips: ['Explain different types of indexes', 'Discuss trade-offs', 'Mention when to use/avoid indexes']
  },
  {
    questionId: 'tech-be-004',
    question: 'How do you handle authentication and authorization in web applications?',
    category: 'technical',
    difficulty: 'medium',
    jobRole: 'backend-developer',
    experienceLevel: 'mid',
    tags: ['authentication', 'authorization', 'security'],
    suggestedAnswer: 'Use JWT tokens, OAuth 2.0, session-based auth. Implement role-based access control (RBAC), secure password hashing, and HTTPS.',
    answerFramework: 'Technical-Explanation',
    timeToAnswer: 4,
    tips: ['Mention security best practices', 'Discuss token management', 'Explain different auth methods']
  },

  // Senior Level - Technical
  {
    questionId: 'tech-be-005',
    question: 'How would you design a REST API for a social media application?',
    category: 'technical',
    difficulty: 'hard',
    jobRole: 'backend-developer',
    experienceLevel: 'senior',
    tags: ['api-design', 'rest', 'system-design'],
    suggestedAnswer: 'Design endpoints for users, posts, comments, likes. Use proper HTTP methods, status codes, authentication, pagination, rate limiting, and caching.',
    answerFramework: 'Technical-Explanation',
    timeToAnswer: 5,
    tips: ['Discuss authentication strategy', 'Mention scalability considerations', 'Talk about API versioning']
  },

  // DATA SCIENTIST QUESTIONS
  // Entry Level - Technical
  {
    questionId: 'tech-ds-001',
    question: 'What is the difference between supervised and unsupervised learning?',
    category: 'technical',
    difficulty: 'easy',
    jobRole: 'data-scientist',
    experienceLevel: 'entry',
    tags: ['machine-learning', 'supervised', 'unsupervised'],
    suggestedAnswer: 'Supervised learning uses labeled data to predict outcomes (classification, regression). Unsupervised learning finds patterns in unlabeled data (clustering, dimensionality reduction).',
    answerFramework: 'Technical-Explanation',
    timeToAnswer: 3,
    tips: ['Give examples of each', 'Mention common algorithms', 'Explain use cases']
  },
  
  // Mid Level - Technical
  {
    questionId: 'tech-ds-002',
    question: 'Explain the bias-variance tradeoff in machine learning.',
    category: 'technical',
    difficulty: 'medium',
    jobRole: 'data-scientist',
    experienceLevel: 'mid',
    tags: ['machine-learning', 'bias', 'variance', 'modeling'],
    suggestedAnswer: 'Bias is error from oversimplification, variance is error from sensitivity to training data. High bias = underfitting, high variance = overfitting. Goal is to minimize both.',
    answerFramework: 'Technical-Explanation',
    timeToAnswer: 3,
    tips: ['Use simple examples', 'Mention overfitting/underfitting', 'Discuss regularization techniques']
  },

  // FULL STACK DEVELOPER QUESTIONS
  {
    questionId: 'tech-fs-001',
    question: 'How do you ensure data consistency between frontend and backend?',
    category: 'technical',
    difficulty: 'medium',
    jobRole: 'full-stack-developer',
    experienceLevel: 'mid',
    tags: ['full-stack', 'data-consistency', 'synchronization'],
    suggestedAnswer: 'Use state management libraries, implement proper error handling, utilize caching strategies, and maintain single source of truth through APIs.',
    answerFramework: 'Technical-Explanation',
    timeToAnswer: 4,
    tips: ['Mention specific tools', 'Discuss error scenarios', 'Explain caching strategies']
  },

  // UI/UX DESIGNER QUESTIONS
  {
    questionId: 'tech-ux-001',
    question: 'What is the difference between UX and UI design?',
    category: 'technical',
    difficulty: 'easy',
    jobRole: 'ui-ux-designer',
    experienceLevel: 'entry',
    tags: ['ux', 'ui', 'design'],
    suggestedAnswer: 'UX focuses on user experience, research, and user journey. UI focuses on visual design, interface elements, and interaction design.',
    answerFramework: 'Technical-Explanation',
    timeToAnswer: 3,
    tips: ['Give practical examples', 'Mention design processes', 'Explain user research methods']
  },

  // PRODUCT MANAGER QUESTIONS
  {
    questionId: 'tech-pm-001',
    question: 'How do you prioritize features in a product roadmap?',
    category: 'technical',
    difficulty: 'medium',
    jobRole: 'product-manager',
    experienceLevel: 'mid',
    tags: ['product-management', 'prioritization', 'roadmap'],
    suggestedAnswer: 'Use frameworks like RICE (Reach, Impact, Confidence, Effort), consider user feedback, business goals, technical constraints, and market research.',
    answerFramework: 'Technical-Explanation',
    timeToAnswer: 4,
    tips: ['Mention specific frameworks', 'Discuss stakeholder input', 'Explain trade-offs']
  },

  // DEVOPS ENGINEER QUESTIONS
  {
    questionId: 'tech-do-001',
    question: 'Explain the difference between Docker containers and virtual machines.',
    category: 'technical',
    difficulty: 'medium',
    jobRole: 'devops-engineer',
    experienceLevel: 'mid',
    tags: ['docker', 'containers', 'virtualization'],
    suggestedAnswer: 'Containers share the host OS kernel and are lightweight. VMs include a full OS and are more resource-intensive but provide better isolation.',
    answerFramework: 'Technical-Explanation',
    timeToAnswer: 3,
    tips: ['Discuss resource usage', 'Mention use cases', 'Explain orchestration']
  },

  // BEHAVIORAL QUESTIONS (All Roles)
  {
    questionId: 'behav-001',
    question: 'Tell me about a time when you had to work with a difficult team member. How did you handle the situation?',
    category: 'behavioral',
    difficulty: 'medium',
    jobRole: 'general',
    experienceLevel: 'mid',
    tags: ['teamwork', 'conflict-resolution', 'communication'],
    suggestedAnswer: 'Use STAR method: Describe the situation, task, action you took, and positive result. Focus on communication, empathy, and problem-solving.',
    answerFramework: 'STAR',
    timeToAnswer: 4,
    tips: ['Use STAR framework', 'Focus on your actions', 'Highlight positive outcome', 'Show emotional intelligence']
  },
  {
    questionId: 'behav-002',
    question: 'Describe a project where you had to learn a new technology quickly. How did you approach it?',
    category: 'behavioral',
    difficulty: 'easy',
    jobRole: 'general',
    experienceLevel: 'entry',
    tags: ['learning', 'adaptability', 'self-motivation'],
    suggestedAnswer: 'Describe your learning process: research, hands-on practice, seeking help from colleagues, applying the technology to solve real problems.',
    answerFramework: 'STAR',
    timeToAnswer: 3,
    tips: ['Show learning methodology', 'Mention specific resources used', 'Highlight quick adaptation']
  },
  {
    questionId: 'behav-003',
    question: 'Tell me about a time when you failed at something. What did you learn?',
    category: 'behavioral',
    difficulty: 'medium',
    jobRole: 'general',
    experienceLevel: 'mid',
    tags: ['failure', 'learning', 'growth'],
    suggestedAnswer: 'Use STAR method. Be honest about the failure, focus on lessons learned, and demonstrate how you applied those lessons to future situations.',
    answerFramework: 'STAR',
    timeToAnswer: 4,
    tips: ['Be genuine and honest', 'Focus on learning outcomes', 'Show growth mindset']
  },
  {
    questionId: 'behav-004',
    question: 'How do you handle tight deadlines and pressure?',
    category: 'behavioral',
    difficulty: 'easy',
    jobRole: 'general',
    experienceLevel: 'entry',
    tags: ['pressure', 'time-management', 'stress'],
    suggestedAnswer: 'Prioritize tasks, break down complex work, communicate early about potential issues, and maintain quality while being efficient.',
    answerFramework: 'STAR',
    timeToAnswer: 3,
    tips: ['Give specific examples', 'Mention time management techniques', 'Show stress management skills']
  },
  {
    questionId: 'behav-005',
    question: 'Describe a time when you had to convince someone to accept your idea.',
    category: 'behavioral',
    difficulty: 'medium',
    jobRole: 'general',
    experienceLevel: 'senior',
    tags: ['persuasion', 'leadership', 'influence'],
    suggestedAnswer: 'Use STAR method. Focus on understanding their perspective, presenting data-driven arguments, and finding common ground.',
    answerFramework: 'STAR',
    timeToAnswer: 4,
    tips: ['Show empathy and listening skills', 'Mention data or evidence used', 'Highlight collaborative approach']
  },

  // SITUATIONAL QUESTIONS
  {
    questionId: 'situ-001',
    question: 'How would you handle a situation where you disagree with your manager\'s technical decision?',
    category: 'situational',
    difficulty: 'medium',
    jobRole: 'general',
    experienceLevel: 'mid',
    tags: ['leadership', 'communication', 'conflict-resolution'],
    suggestedAnswer: 'Present data-driven arguments respectfully, seek to understand their perspective, propose alternatives, escalate if necessary while maintaining professionalism.',
    answerFramework: 'Problem-Solution',
    timeToAnswer: 3,
    tips: ['Show respect for hierarchy', 'Emphasize data-driven decisions', 'Mention willingness to compromise']
  },
  {
    questionId: 'situ-002',
    question: 'What would you do if you discovered a critical bug in production just before a major release?',
    category: 'situational',
    difficulty: 'hard',
    jobRole: 'general',
    experienceLevel: 'senior',
    tags: ['crisis-management', 'decision-making', 'prioritization'],
    suggestedAnswer: 'Assess severity and impact, communicate immediately to stakeholders, evaluate fix options, implement hotfix or delay release based on risk assessment.',
    answerFramework: 'Problem-Solution',
    timeToAnswer: 4,
    tips: ['Show systematic thinking', 'Mention communication importance', 'Discuss risk assessment']
  },
  {
    questionId: 'situ-003',
    question: 'How would you approach working with a team member who consistently misses deadlines?',
    category: 'situational',
    difficulty: 'medium',
    jobRole: 'general',
    experienceLevel: 'mid',
    tags: ['team-management', 'accountability', 'communication'],
    suggestedAnswer: 'Have a private conversation to understand underlying issues, offer support and resources, set clear expectations, monitor progress, escalate if needed.',
    answerFramework: 'Problem-Solution',
    timeToAnswer: 3,
    tips: ['Show empathy first', 'Mention support and resources', 'Discuss progressive approach']
  },

  // GENERAL QUESTIONS
  {
    questionId: 'general-001',
    question: 'Why do you want to work for our company?',
    category: 'general',
    difficulty: 'easy',
    jobRole: 'general',
    experienceLevel: 'entry',
    tags: ['motivation', 'company-research', 'career-goals'],
    suggestedAnswer: 'Research the company\'s mission, values, products, and culture. Connect your skills and career goals with what the company offers.',
    answerFramework: 'Problem-Solution',
    timeToAnswer: 3,
    tips: ['Research company thoroughly', 'Connect to personal goals', 'Show genuine interest', 'Mention specific company aspects']
  },
  {
    questionId: 'general-002',
    question: 'Where do you see yourself in 5 years?',
    category: 'general',
    difficulty: 'easy',
    jobRole: 'general',
    experienceLevel: 'entry',
    tags: ['career-goals', 'ambition', 'planning'],
    suggestedAnswer: 'Show ambition but realistic expectations. Mention skill development, increasing responsibilities, and potential leadership roles aligned with the company\'s growth.',
    answerFramework: 'Problem-Solution',
    timeToAnswer: 2,
    tips: ['Be realistic but ambitious', 'Align with company growth', 'Mention continuous learning']
  },
  {
    questionId: 'general-003',
    question: 'What are your greatest strengths and weaknesses?',
    category: 'general',
    difficulty: 'medium',
    jobRole: 'general',
    experienceLevel: 'mid',
    tags: ['self-awareness', 'strengths', 'weaknesses'],
    suggestedAnswer: 'Choose strengths relevant to the role. For weaknesses, pick something you\'re actively working to improve and show specific steps you\'re taking.',
    answerFramework: 'Problem-Solution',
    timeToAnswer: 3,
    tips: ['Choose relevant strengths', 'Show self-awareness', 'Demonstrate improvement efforts']
  },
  {
    questionId: 'general-004',
    question: 'Why are you leaving your current job?',
    category: 'general',
    difficulty: 'medium',
    jobRole: 'general',
    experienceLevel: 'mid',
    tags: ['career-transition', 'motivation', 'growth'],
    suggestedAnswer: 'Focus on positive reasons: seeking growth opportunities, new challenges, better alignment with career goals. Avoid negativity about current employer.',
    answerFramework: 'Problem-Solution',
    timeToAnswer: 3,
    tips: ['Stay positive', 'Focus on growth', 'Avoid criticizing current employer']
  },
  {
    questionId: 'general-005',
    question: 'What motivates you at work?',
    category: 'general',
    difficulty: 'easy',
    jobRole: 'general',
    experienceLevel: 'entry',
    tags: ['motivation', 'work-style', 'values'],
    suggestedAnswer: 'Discuss intrinsic motivators like learning, solving problems, making impact, collaborating with teams, and achieving goals.',
    answerFramework: 'Problem-Solution',
    timeToAnswer: 2,
    tips: ['Be authentic', 'Mention intrinsic motivators', 'Connect to role requirements']
  },

  // COMPANY-SPECIFIC QUESTIONS
  {
    questionId: 'company-001',
    question: 'What do you know about our company and why do you want to work here?',
    category: 'company-specific',
    difficulty: 'medium',
    jobRole: 'general',
    experienceLevel: 'mid',
    tags: ['company-research', 'preparation', 'interest'],
    suggestedAnswer: 'Research company mission, values, recent news, products/services. Connect your skills and interests to their needs and culture.',
    answerFramework: 'Problem-Solution',
    timeToAnswer: 4,
    tips: ['Do thorough research', 'Mention recent company news', 'Connect your value proposition']
  },
  {
    questionId: 'company-002',
    question: 'How would you contribute to our team and company culture?',
    category: 'company-specific',
    difficulty: 'medium',
    jobRole: 'general',
    experienceLevel: 'mid',
    tags: ['culture-fit', 'teamwork', 'contribution'],
    suggestedAnswer: 'Research company culture, mention specific skills and experiences that align, give examples of how you\'ve contributed to teams before.',
    answerFramework: 'Problem-Solution',
    timeToAnswer: 3,
    tips: ['Research company culture', 'Give specific examples', 'Show alignment with values']
  }
];

// Sample interview resources (keeping existing ones)
const sampleInterviewResources = [
  {
    resourceId: 'tip-001',
    title: 'STAR Method for Behavioral Questions',
    type: 'tip',
    category: 'behavioral',
    content: 'STAR stands for Situation, Task, Action, Result. Use this framework to structure your behavioral interview answers: 1) Set the scene (Situation), 2) Describe what you needed to accomplish (Task), 3) Explain what you did (Action), 4) Share the outcome (Result).',
    targetAudience: 'all',
    tags: ['star-method', 'behavioral-questions', 'interview-framework']
  },
  {
    resourceId: 'tip-002',
    title: 'Technical Interview Preparation Checklist',
    type: 'checklist',
    category: 'technical',
    content: '□ Review fundamental concepts for your role\n□ Practice coding problems on platforms like LeetCode\n□ Prepare to explain your past projects in detail\n□ Practice system design questions for senior roles\n□ Review the company\'s tech stack\n□ Prepare thoughtful questions about the technology and team',
    targetAudience: 'all',
    tags: ['technical-preparation', 'checklist', 'coding-interview']
  },
  {
    resourceId: 'tip-003',
    title: 'Body Language Tips for Video Interviews',
    type: 'tip',
    category: 'during-interview',
    content: 'Maintain good eye contact by looking at the camera, not the screen. Sit up straight and keep your hands visible. Use gestures naturally but avoid being too animated. Ensure good lighting on your face and minimize background distractions.',
    targetAudience: 'all',
    tags: ['video-interview', 'body-language', 'remote-interview']
  },
  {
    resourceId: 'tip-004',
    title: 'How to Research a Company Before Your Interview',
    type: 'tip',
    category: 'preparation',
    content: 'Visit the company website, read recent news and press releases, check their social media, review their products/services, understand their mission and values, research the interviewer on LinkedIn, and prepare specific questions about the role and company.',
    targetAudience: 'all',
    tags: ['company-research', 'preparation', 'due-diligence']
  }
];

// Initialize interview data in database
async function initializeInterviewData() {
  try {
    // Check if data already exists
    const existingQuestions = await InterviewQuestion.countDocuments();
    if (existingQuestions > 0) {
      console.log('Interview data already initialized');
      return;
    }

    // Insert sample questions
    await InterviewQuestion.insertMany(sampleInterviewQuestions);
    console.log(`Inserted ${sampleInterviewQuestions.length} interview questions`);

    // Insert sample resources
    await InterviewResource.insertMany(sampleInterviewResources);
    console.log(`Inserted ${sampleInterviewResources.length} interview resources`);

  } catch (error) {
    console.error('Error initializing interview data:', error);
  }
}

// Get questions based on filters
async function getInterviewQuestions(filters = {}) {
  try {
    const query = { isActive: true };
    
    if (filters.category) query.category = filters.category;
    if (filters.difficulty) query.difficulty = filters.difficulty;
    if (filters.jobRole) query.jobRole = filters.jobRole;
    if (filters.experienceLevel) query.experienceLevel = filters.experienceLevel;
    if (filters.tags && filters.tags.length > 0) {
      query.tags = { $in: filters.tags };
    }

    const questions = await InterviewQuestion.find(query)
      .sort({ usage_count: 1, createdAt: -1 }) // Less used questions first
      .limit(parseInt(filters.limit) || 10);
    
    return questions;
  } catch (error) {
    console.error('Error fetching interview questions:', error);
    throw error;
  }
}

// Create a new mock interview session
async function createMockInterviewSession(userId, sessionConfig) {
  try {
    const sessionId = uuidv4();
    
    // Get questions based on session config
    const questions = await getInterviewQuestions({
      category: sessionConfig.category,
      difficulty: sessionConfig.difficulty,
      jobRole: sessionConfig.targetRole,
      experienceLevel: sessionConfig.experienceLevel,
      limit: sessionConfig.questionCount || 5
    });

    const session = new MockInterviewSession({
      sessionId,
      userId,
      sessionType: sessionConfig.sessionType || 'practice',
      targetRole: sessionConfig.targetRole,
      difficulty: sessionConfig.difficulty || 'medium',
      questions: questions.map(q => ({
        questionId: q.questionId,
        question: q.question,
        userAnswer: '',
        timeSpent: 0,
        confidence: null,
        aiScore: null,
        feedback: ''
      }))
    });

    await session.save();
    return session;
  } catch (error) {
    console.error('Error creating mock interview session:', error);
    throw error;
  }
}

// Update session with user answers
async function updateSessionAnswer(sessionId, questionIndex, answerData) {
  try {
    const session = await MockInterviewSession.findOne({ sessionId });
    if (!session) throw new Error('Session not found');

    if (questionIndex >= 0 && questionIndex < session.questions.length) {
      session.questions[questionIndex].userAnswer = answerData.answer;
      session.questions[questionIndex].timeSpent = answerData.timeSpent;
      session.questions[questionIndex].confidence = answerData.confidence;
      
      // Simple AI scoring (can be enhanced with actual AI)
      session.questions[questionIndex].aiScore = calculateAnswerScore(
        answerData.answer, 
        session.questions[questionIndex].question
      );
      
      session.questions[questionIndex].feedback = generateFeedback(
        answerData.answer,
        session.questions[questionIndex].aiScore
      );
      
      await session.save();
    }
    
    return session;
  } catch (error) {
    console.error('Error updating session answer:', error);
    throw error;
  }
}

// Simple answer scoring function (can be enhanced with AI)
function calculateAnswerScore(answer, question) {
  if (!answer || answer.trim().length < 10) return 20;
  
  const wordCount = answer.trim().split(' ').length;
  let score = Math.min(wordCount * 2, 80); // Base score on word count
  
  // Bonus for structure indicators
  if (answer.includes('first') || answer.includes('then') || answer.includes('finally')) {
    score += 10;
  }
  
  // Bonus for examples
  if (answer.includes('example') || answer.includes('for instance')) {
    score += 10;
  }
  
  return Math.min(score, 100);
}

// Generate simple feedback
function generateFeedback(answer, score) {
  if (score >= 80) {
    return 'Great answer! Your response was well-structured and detailed. Consider adding specific examples to make it even stronger.';
  } else if (score >= 60) {
    return 'Good answer! Try to provide more specific details and structure your response with clear points.';
  } else if (score >= 40) {
    return 'Your answer addresses the question but could benefit from more detail and examples. Consider using the STAR method for behavioral questions.';
  } else {
    return 'Your answer could be more comprehensive. Try to provide more context, specific examples, and a clear structure to your response.';
  }
}

// Complete interview session
async function completeInterviewSession(sessionId) {
  try {
    const session = await MockInterviewSession.findOne({ sessionId });
    if (!session) throw new Error('Session not found');

    // Calculate overall score
    const answeredQuestions = session.questions.filter(q => q.userAnswer && q.userAnswer.trim());
    const totalScore = answeredQuestions.reduce((sum, q) => sum + (q.aiScore || 0), 0);
    session.overallScore = answeredQuestions.length > 0 ? totalScore / answeredQuestions.length : 0;
    
    // Generate strengths and improvements
    session.strengths = generateStrengths(session.questions);
    session.improvements = generateImprovements(session.questions);
    session.nextSteps = generateNextSteps(session.overallScore);
    
    session.status = 'completed';
    await session.save();

    // Update user progress
    await updateUserProgress(session.userId, session);
    
    return session;
  } catch (error) {
    console.error('Error completing interview session:', error);
    throw error;
  }
}

// Generate strengths based on performance
function generateStrengths(questions) {
  const strengths = [];
  const highScoreQuestions = questions.filter(q => q.aiScore >= 80);
  
  if (highScoreQuestions.length > 0) {
    strengths.push('Strong communication skills demonstrated in detailed responses');
  }
  
  const structuredAnswers = questions.filter(q => 
    q.userAnswer && (q.userAnswer.includes('first') || q.userAnswer.includes('then'))
  );
  
  if (structuredAnswers.length > 0) {
    strengths.push('Good at structuring responses clearly');
  }
  
  if (strengths.length === 0) {
    strengths.push('Completion of the interview practice session');
  }
  
  return strengths;
}

// Generate improvement suggestions
function generateImprovements(questions) {
  const improvements = [];
  const lowScoreQuestions = questions.filter(q => q.aiScore < 60);
  
  if (lowScoreQuestions.length > 0) {
    improvements.push('Provide more detailed and specific examples in your responses');
  }
  
  const shortAnswers = questions.filter(q => 
    q.userAnswer && q.userAnswer.trim().split(' ').length < 30
  );
  
  if (shortAnswers.length > 0) {
    improvements.push('Elaborate more on your answers to demonstrate depth of knowledge');
  }
  
  improvements.push('Practice using the STAR method for behavioral questions');
  
  return improvements;
}

// Generate next steps
function generateNextSteps(overallScore) {
  const nextSteps = [];
  
  if (overallScore >= 80) {
    nextSteps.push('You\'re well-prepared! Focus on company-specific research and prepare thoughtful questions');
    nextSteps.push('Practice with more challenging questions to stay sharp');
  } else if (overallScore >= 60) {
    nextSteps.push('Continue practicing with similar questions to build confidence');
    nextSteps.push('Work on providing more specific examples and details');
  } else {
    nextSteps.push('Focus on fundamental interview preparation and practice basic questions');
    nextSteps.push('Study common interview frameworks like STAR method');
    nextSteps.push('Schedule additional practice sessions to improve');
  }
  
  return nextSteps;
}

// Update user interview progress
async function updateUserProgress(userId, session) {
  try {
    let progress = await UserInterviewProgress.findOne({ userId });
    
    if (!progress) {
      progress = new UserInterviewProgress({ userId });
    }
    
    progress.totalSessions += 1;
    progress.totalQuestionsAnswered += session.questions.filter(q => q.userAnswer).length;
    
    // Update average score
    const previousTotal = progress.averageScore * (progress.totalSessions - 1);
    progress.averageScore = (previousTotal + session.overallScore) / progress.totalSessions;
    
    await progress.save();
    return progress;
  } catch (error) {
    console.error('Error updating user progress:', error);
    throw error;
  }
}

// Get user interview progress
async function getUserProgress(userId) {
  try {
    const progress = await UserInterviewProgress.findOne({ userId });
    if (!progress) {
      return new UserInterviewProgress({ userId });
    }
    return progress;
  } catch (error) {
    console.error('Error fetching user progress:', error);
    throw error;
  }
}

// Get interview resources
async function getInterviewResources(filters = {}) {
  try {
    const query = { isActive: true };
    
    if (filters.type) query.type = filters.type;
    if (filters.category) query.category = filters.category;
    if (filters.targetAudience && filters.targetAudience !== 'all') {
      query.$or = [
        { targetAudience: filters.targetAudience },
        { targetAudience: 'all' }
      ];
    }

    const resources = await InterviewResource.find(query)
      .sort({ views: -1, createdAt: -1 });
    
    return resources;
  } catch (error) {
    console.error('Error fetching interview resources:', error);
    throw error;
  }
}

module.exports = {
  initializeInterviewData,
  getInterviewQuestions,
  createMockInterviewSession,
  updateSessionAnswer,
  completeInterviewSession,
  getUserProgress,
  getInterviewResources,
  InterviewQuestion,
  MockInterviewSession,
  UserInterviewProgress,
  InterviewResource
};

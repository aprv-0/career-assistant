const mongoose = require('mongoose');

// Interview Question Schema
const interviewQuestionSchema = new mongoose.Schema({
  questionId: {
    type: String,
    required: true,
    unique: true
  },
  question: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: ['technical', 'behavioral', 'situational', 'company-specific', 'general'],
    required: true
  },
  difficulty: {
    type: String,
    enum: ['easy', 'medium', 'hard'],
    default: 'medium'
  },
  jobRole: {
    type: String,
    enum: ['frontend-developer', 'backend-developer', 'full-stack-developer', 'data-scientist', 
           'product-manager', 'ui-ux-designer', 'devops-engineer', 'general'],
    default: 'general'
  },
  experienceLevel: {
    type: String,
    enum: ['entry', 'mid', 'senior', 'lead', 'executive'],
    default: 'mid'
  },
  tags: [String], // e.g., ['react', 'javascript', 'algorithms', 'leadership']
  suggestedAnswer: {
    type: String,
    required: false
  },
  answerFramework: {
    type: String, // e.g., 'STAR', 'Problem-Solution', 'Technical-Explanation'
    required: false
  },
  timeToAnswer: {
    type: Number, // minutes
    default: 3
  },
  tips: [String],
  isActive: {
    type: Boolean,
    default: true
  },
  usage_count: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Mock Interview Session Schema
const mockInterviewSessionSchema = new mongoose.Schema({
  sessionId: {
    type: String,
    required: true,
    unique: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  sessionType: {
    type: String,
    enum: ['practice', 'mock-interview', 'quick-prep'],
    default: 'practice'
  },
  targetRole: String,
  difficulty: {
    type: String,
    enum: ['easy', 'medium', 'hard', 'mixed'],
    default: 'medium'
  },
  questions: [{
    questionId: String,
    question: String,
    userAnswer: String,
    timeSpent: Number, // seconds
    confidence: {
      type: Number,
      min: 1,
      max: 5
    },
    aiScore: {
      type: Number,
      min: 0,
      max: 100
    },
    feedback: String
  }],
  totalDuration: Number, // minutes
  overallScore: {
    type: Number,
    min: 0,
    max: 100
  },
  status: {
    type: String,
    enum: ['in-progress', 'completed', 'abandoned'],
    default: 'in-progress'
  },
  strengths: [String],
  improvements: [String],
  nextSteps: [String]
}, {
  timestamps: true
});

// User Interview Progress Schema
const userInterviewProgressSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  totalSessions: {
    type: Number,
    default: 0
  },
  totalQuestionsAnswered: {
    type: Number,
    default: 0
  },
  averageScore: {
    type: Number,
    default: 0
  },
  categoryProgress: [{
    category: String, // 'technical', 'behavioral', etc.
    questionsAnswered: Number,
    averageScore: Number,
    improvementTrend: String // 'improving', 'stable', 'declining'
  }],
  roleProgress: [{
    role: String,
    practiceCount: Number,
    latestScore: Number,
    confidence: Number
  }],
  skillsAssessed: [{
    skill: String,
    proficiency: String,
    assessmentDate: Date
  }],
  goals: [{
    goal: String,
    targetDate: Date,
    status: String, // 'active', 'completed', 'paused'
    progress: Number // 0-100
  }],
  preferences: {
    preferredSessionDuration: Number, // minutes
    difficultyPreference: String,
    focusAreas: [String]
  }
}, {
  timestamps: true
});

// Interview Tips & Resources Schema
const interviewResourceSchema = new mongoose.Schema({
  resourceId: {
    type: String,
    required: true,
    unique: true
  },
  title: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['tip', 'article', 'video', 'checklist', 'template'],
    required: true
  },
  category: {
    type: String,
    enum: ['preparation', 'during-interview', 'follow-up', 'technical', 'behavioral'],
    required: true
  },
  content: {
    type: String,
    required: true
  },
  targetAudience: {
    type: String,
    enum: ['entry', 'mid', 'senior', 'all'],
    default: 'all'
  },
  tags: [String],
  isActive: {
    type: Boolean,
    default: true
  },
  views: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Indexes for better performance
interviewQuestionSchema.index({ category: 1, difficulty: 1, jobRole: 1 });
interviewQuestionSchema.index({ tags: 1 });
mockInterviewSessionSchema.index({ userId: 1, createdAt: -1 });
userInterviewProgressSchema.index({ userId: 1 });

const InterviewQuestion = mongoose.model('InterviewQuestion', interviewQuestionSchema);
const MockInterviewSession = mongoose.model('MockInterviewSession', mockInterviewSessionSchema);
const UserInterviewProgress = mongoose.model('UserInterviewProgress', userInterviewProgressSchema);
const InterviewResource = mongoose.model('InterviewResource', interviewResourceSchema);

module.exports = {
  InterviewQuestion,
  MockInterviewSession,
  UserInterviewProgress,
  InterviewResource
};

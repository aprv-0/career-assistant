const mongoose = require('mongoose');

// Quiz Question Schema
const quizQuestionSchema = new mongoose.Schema({
  questionId: {
    type: String,
    required: true,
    unique: true
  },
  question: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['multiple-choice', 'rating-scale', 'yes-no', 'ranking'],
    required: true
  },
  category: {
    type: String,
    enum: ['personality', 'interests', 'work-style', 'skills', 'preferences', 'values', 'background', 'motivation', 'lifestyle'],
    required: true
  },
  options: [{
    optionId: String,
    text: String,
    weight: Number, // Weight for scoring different career paths
    careerAffinities: [{
      career: String, // career role ID
      score: Number   // how much this option favors this career
    }]
  }],
  isActive: {
    type: Boolean,
    default: true
  },
  order: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// User Quiz Response Schema
const userQuizResponseSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  sessionId: {
    type: String,
    required: true,
    unique: true
  },
  responses: [{
    questionId: String,
    selectedOption: String, // optionId
    value: mongoose.Schema.Types.Mixed, // for different question types
    timeSpent: Number // seconds
  }],
  results: {
    topCareers: [{
      careerRole: String,
      matchScore: Number,
      reasoning: [String]
    }],
    personalityProfile: {
      traits: [{
        trait: String,
        score: Number,
        description: String
      }]
    },
    recommendations: [String],
    overallConfidence: Number
  },
  status: {
    type: String,
    enum: ['in-progress', 'completed', 'abandoned'],
    default: 'in-progress'
  },
  completedAt: Date
}, {
  timestamps: true
});

// Quiz Template Schema (for different quiz types)
const quizTemplateSchema = new mongoose.Schema({
  templateId: {
    type: String,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  duration: Number, // estimated minutes
  questionIds: [String], // ordered list of question IDs
  targetAudience: {
    type: String,
    enum: ['students', 'career-changers', 'professionals', 'all'],
    default: 'all'
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

const QuizQuestion = mongoose.model('QuizQuestion', quizQuestionSchema);
const UserQuizResponse = mongoose.model('UserQuizResponse', userQuizResponseSchema);
const QuizTemplate = mongoose.model('QuizTemplate', quizTemplateSchema);

module.exports = {
  QuizQuestion,
  UserQuizResponse,
  QuizTemplate
};

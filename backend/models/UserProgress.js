const mongoose = require('mongoose');

const userProgressSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  resourceId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'LearningResource',
    required: true
  },
  skillId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Skill',
    required: true
  },
  status: {
    type: String,
    enum: ['Not Started', 'In Progress', 'Completed', 'Paused', 'Abandoned'],
    default: 'Not Started'
  },
  progress: {
    percentage: {
      type: Number,
      min: 0,
      max: 100,
      default: 0
    },
    currentSection: {
      type: String,
      default: ''
    },
    sectionsCompleted: [{
      sectionName: String,
      completedAt: {
        type: Date,
        default: Date.now
      }
    }],
    timeSpent: {
      type: Number, // in minutes
      default: 0
    },
    lastAccessed: {
      type: Date,
      default: Date.now
    }
  },
  timeline: {
    startDate: {
      type: Date,
      default: Date.now
    },
    targetCompletionDate: Date,
    actualCompletionDate: Date,
    estimatedTimeToComplete: {
      type: Number, // in hours
      default: 0
    }
  },
  engagement: {
    rating: {
      type: Number,
      min: 1,
      max: 5
    },
    review: String,
    difficulty: {
      type: String,
      enum: ['Too Easy', 'Just Right', 'Too Hard']
    },
    wouldRecommend: {
      type: Boolean,
      default: false
    }
  },
  notes: [{
    content: String,
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  certificates: [{
    name: String,
    issuer: String,
    url: String,
    earnedAt: {
      type: Date,
      default: Date.now
    }
  }],
  streakData: {
    currentStreak: {
      type: Number,
      default: 0
    },
    longestStreak: {
      type: Number,
      default: 0
    },
    lastStudyDate: Date
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Indexes for efficient querying
userProgressSchema.index({ userId: 1, status: 1 });
userProgressSchema.index({ userId: 1, skillId: 1 });
userProgressSchema.index({ userId: 1, 'timeline.targetCompletionDate': 1 });
userProgressSchema.index({ 'progress.lastAccessed': -1 });

// Compound unique index to prevent duplicate progress entries
userProgressSchema.index({ userId: 1, resourceId: 1 }, { unique: true });

const UserProgress = mongoose.model('UserProgress', userProgressSchema);
module.exports = UserProgress;

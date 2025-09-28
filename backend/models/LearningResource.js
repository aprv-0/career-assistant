const mongoose = require('mongoose');

const learningResourceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  provider: {
    type: String,
    required: true,
    enum: [
      'YouTube',
      'Coursera',
      'Udemy',
      'freeCodeCamp',
      'Khan Academy',
      'edX',
      'Pluralsight',
      'LinkedIn Learning',
      'Skillshare',
      'Codecademy',
      'W3Schools',
      'MDN',
      'GeeksforGeeks',
      'Tutorialspoint',
      'Other'
    ]
  },
  resourceType: {
    type: String,
    required: true,
    enum: [
      'Video Course',
      'Tutorial Series',
      'Interactive Course',
      'Article',
      'Documentation',
      'Practice Platform',
      'Project Based',
      'Certification Course'
    ]
  },
  url: {
    type: String,
    required: true
  },
  thumbnailUrl: {
    type: String
  },
  targetedSkills: [{
    skillId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Skill',
      required: true
    },
    proficiencyLevel: {
      type: String,
      enum: ['Beginner', 'Intermediate', 'Advanced'],
      required: true
    }
  }],
  difficulty: {
    type: String,
    enum: ['Beginner', 'Intermediate', 'Advanced'],
    required: true
  },
  duration: {
    hours: {
      type: Number,
      required: true
    },
    weeks: {
      type: Number,
      default: 0
    }
  },
  rating: {
    type: Number,
    min: 0,
    max: 5,
    default: 0
  },
  reviewCount: {
    type: Number,
    default: 0
  },
  price: {
    amount: {
      type: Number,
      default: 0
    },
    currency: {
      type: String,
      default: 'INR'
    },
    isFree: {
      type: Boolean,
      default: true
    }
  },
  language: {
    type: String,
    default: 'English'
  },
  prerequisites: [{
    type: String
  }],
  learningOutcomes: [{
    type: String
  }],
  tags: [{
    type: String
  }],
  addedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  isActive: {
    type: Boolean,
    default: true
  },
  lastUpdated: {
    type: Date,
    default: Date.now
  },
  completionRate: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

learningResourceSchema.index({ provider: 1, resourceType: 1 });
learningResourceSchema.index({ 'targetedSkills.skillId': 1, 'targetedSkills.proficiencyLevel': 1 });
learningResourceSchema.index({ difficulty: 1, 'price.isFree': 1 });
learningResourceSchema.index({ rating: -1, reviewCount: -1 });
learningResourceSchema.index({ tags: 1 });

const LearningResource = mongoose.model('LearningResource', learningResourceSchema);
module.exports = LearningResource;

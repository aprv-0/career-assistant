const mongoose = require('mongoose');

const achievementSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true
  },
  description: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true,
    enum: [
      'Learning Streak',
      'Course Completion',
      'Skill Mastery',
      'Time Investment',
      'Goal Achievement',
      'Social Learning',
      'Platform Diversity',
      'Speed Learning'
    ]
  },
  type: {
    type: String,
    required: true,
    enum: ['Bronze', 'Silver', 'Gold', 'Platinum', 'Special']
  },
  icon: {
    type: String,
    required: true // emoji or icon name
  },
  color: {
    type: String,
    default: '#6B7280' // gray as default
  },
  criteria: {
    type: {
      type: String,
      required: true,
      enum: [
        'courses_completed',
        'learning_streak',
        'skills_mastered',
        'time_spent',
        'goals_achieved',
        'platforms_used',
        'speed_completion'
      ]
    },
    value: {
      type: Number,
      required: true
    },
    condition: {
      type: String,
      enum: ['equals', 'greater_than', 'less_than'],
      default: 'greater_than'
    }
  },
  rewards: {
    points: {
      type: Number,
      default: 0
    },
    badgeUrl: String,
    unlocks: [String] // Features or content unlocked
  },
  rarity: {
    type: String,
    enum: ['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary'],
    default: 'Common'
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// User Achievement Junction
const userAchievementSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  achievementId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Achievement',
    required: true
  },
  earnedAt: {
    type: Date,
    default: Date.now
  },
  progress: {
    current: {
      type: Number,
      default: 0
    },
    target: {
      type: Number,
      required: true
    }
  },
  isCompleted: {
    type: Boolean,
    default: false
  },
  notificationSent: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Indexes
userAchievementSchema.index({ userId: 1, isCompleted: 1 });
userAchievementSchema.index({ userId: 1, achievementId: 1 }, { unique: true });

const Achievement = mongoose.model('Achievement', achievementSchema);
const UserAchievement = mongoose.model('UserAchievement', userAchievementSchema);

module.exports = { Achievement, UserAchievement };

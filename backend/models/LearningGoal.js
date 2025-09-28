const mongoose = require('mongoose');

const learningGoalSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true,
    enum: [
      'Skill Development',
      'Career Advancement', 
      'Certification',
      'Project Completion',
      'Learning Habit',
      'Knowledge Expansion'
    ]
  },
  priority: {
    type: String,
    enum: ['Low', 'Medium', 'High', 'Critical'],
    default: 'Medium'
  },
  targetSkills: [{
    skillId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Skill'
    },
    targetLevel: {
      type: String,
      enum: ['Basic', 'Intermediate', 'Advanced', 'Expert']
    }
  }],
  targetResources: [{
    resourceId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'LearningResource'
    },
    isRequired: {
      type: Boolean,
      default: false
    }
  }],
  timeline: {
    startDate: {
      type: Date,
      default: Date.now
    },
    targetDate: {
      type: Date,
      required: true
    },
    completedDate: Date
  },
  progress: {
    percentage: {
      type: Number,
      min: 0,
      max: 100,
      default: 0
    },
    milestones: [{
      title: String,
      description: String,
      dueDate: Date,
      isCompleted: {
        type: Boolean,
        default: false
      },
      completedAt: Date
    }],
    resourcesCompleted: {
      type: Number,
      default: 0
    },
    totalResources: {
      type: Number,
      default: 0
    }
  },
  metrics: {
    timeInvested: {
      type: Number, // in minutes
      default: 0
    },
    studyStreak: {
      type: Number,
      default: 0
    },
    averageSessionTime: {
      type: Number, // in minutes
      default: 0
    }
  },
  motivation: {
    reason: {
      type: String,
      required: true
    },
    benefits: [String],
    rewards: [String]
  },
  status: {
    type: String,
    enum: ['Planning', 'Active', 'On Hold', 'Completed', 'Cancelled'],
    default: 'Planning'
  },
  sharing: {
    isPublic: {
      type: Boolean,
      default: false
    },
    allowComments: {
      type: Boolean,
      default: true
    }
  },
  reminders: [{
    type: {
      type: String,
      enum: ['Daily', 'Weekly', 'Custom']
    },
    time: String, // HH:MM format
    message: String,
    isActive: {
      type: Boolean,
      default: true
    }
  }],
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Indexes for efficient querying
learningGoalSchema.index({ userId: 1, status: 1 });
learningGoalSchema.index({ userId: 1, priority: -1 });
learningGoalSchema.index({ 'timeline.targetDate': 1 });
learningGoalSchema.index({ userId: 1, 'timeline.targetDate': 1 });

const LearningGoal = mongoose.model('LearningGoal', learningGoalSchema);
module.exports = LearningGoal;

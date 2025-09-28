const mongoose = require('mongoose');

const userSkillSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  skillId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Skill',
    required: true
  },
  currentLevel: {
    type: String,
    enum: ['None', 'Basic', 'Intermediate', 'Advanced', 'Expert'],
    default: 'None'
  },
  targetLevel: {
    type: String,
    enum: ['Basic', 'Intermediate', 'Advanced', 'Expert'],
    default: 'Basic'
  },
  selfAssessment: {
    confidence: {
      type: Number,
      min: 1,
      max: 10,
      default: 1
    },
    experience: {
      type: String,
      enum: ['No Experience', '< 6 months', '6-12 months', '1-2 years', '2+ years'],
      default: 'No Experience'
    },
    lastUsed: {
      type: String,
      enum: ['Never', 'Currently Using', '< 1 month', '1-6 months', '6+ months ago'],
      default: 'Never'
    }
  },
  learningPath: [{
    resourceId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'LearningResource'
    },
    status: {
      type: String,
      enum: ['Recommended', 'In Progress', 'Completed', 'Skipped'],
      default: 'Recommended'
    },
    startDate: Date,
    completionDate: Date,
    progress: {
      type: Number,
      min: 0,
      max: 100,
      default: 0
    }
  }],
  skillGap: {
    identified: {
      type: Boolean,
      default: false
    },
    priority: {
      type: String,
      enum: ['Low', 'Medium', 'High', 'Critical'],
      default: 'Medium'
    },
    impactOnCareer: {
      type: String,
      enum: ['Low', 'Medium', 'High'],
      default: 'Medium'
    }
  },
  achievements: [{
    milestone: String,
    achievedDate: {
      type: Date,
      default: Date.now
    },
    certificateUrl: String
  }],
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

userSkillSchema.index({ userId: 1, skillId: 1 }, { unique: true });
userSkillSchema.index({ userId: 1, currentLevel: 1 });
userSkillSchema.index({ userId: 1, 'skillGap.priority': -1 });
userSkillSchema.index({ userId: 1, 'learningPath.status': 1 });

const UserSkill = mongoose.model('UserSkill', userSkillSchema);
module.exports = UserSkill;

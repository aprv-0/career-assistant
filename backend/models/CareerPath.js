const mongoose = require('mongoose');

// Individual Career Role Schema
const careerRoleSchema = new mongoose.Schema({
  roleId: {
    type: String,
    required: true,
    unique: true
  },
  title: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: ['development', 'design', 'data', 'product', 'management', 'devops', 'security'],
    required: true
  },
  level: {
    type: String,
    enum: ['entry', 'mid', 'senior', 'lead', 'executive'],
    required: true
  },
  description: {
    type: String,
    required: true
  },
  averageSalary: {
    type: Number,
    min: 0
  },
  requiredSkills: [{
    skill: String,
    proficiency: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced', 'expert'],
      default: 'intermediate'
    }
  }],
  preferredSkills: [String],
  responsibilities: [String],
  careerProgression: {
    nextRoles: [String], // Array of roleIds
    timeToAdvance: Number, // months
    promotionRequirements: [String]
  },
  industry: [String],
  remoteAvailable: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Career Path Schema (tracks progression between roles)
const careerPathSchema = new mongoose.Schema({
  pathId: {
    type: String,
    required: true,
    unique: true
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: ['development', 'design', 'data', 'product', 'management', 'devops', 'security'],
    required: true
  },
  roles: [{
    roleId: String,
    order: Number,
    estimatedTime: Number // months to reach this role
  }],
  totalDuration: Number, // total months for complete path
  difficulty: {
    type: String,
    enum: ['beginner-friendly', 'moderate', 'challenging', 'expert'],
    default: 'moderate'
  },
  popularity: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// User Career Progress Schema
const userCareerProgressSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  currentRole: String, // roleId
  targetRole: String, // roleId
  selectedPath: String, // pathId
  completedMilestones: [String],
  skillsProgress: [{
    skill: String,
    currentLevel: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced', 'expert']
    },
    targetLevel: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced', 'expert']
    },
    lastUpdated: {
      type: Date,
      default: Date.now
    }
  }],
  notes: String,
  startDate: {
    type: Date,
    default: Date.now
  },
  targetCompletionDate: Date
}, {
  timestamps: true
});

const CareerRole = mongoose.model('CareerRole', careerRoleSchema);
const CareerPath = mongoose.model('CareerPath', careerPathSchema);
const UserCareerProgress = mongoose.model('UserCareerProgress', userCareerProgressSchema);

module.exports = {
  CareerRole,
  CareerPath,
  UserCareerProgress
};

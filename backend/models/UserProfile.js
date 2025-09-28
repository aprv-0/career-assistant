const mongoose = require('mongoose');

const userProfileSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  
  // Personal Information
  personalInfo: {
    firstName: {
      type: String,
      required: true,
      trim: true
    },
    lastName: {
      type: String,
      required: true,
      trim: true
    },
    displayName: String,
    headline: {
      type: String,
      maxlength: 120
    },
    bio: {
      type: String,
      maxlength: 500
    },
    profilePicture: String,
    dateOfBirth: Date,
    gender: {
      type: String,
      enum: ['Male', 'Female', 'Non-binary', 'Prefer not to say']
    },
    phoneNumber: String,
    alternateEmail: String
  },

  // Location Information
  location: {
    country: String,
    state: String,
    city: String,
    postalCode: String,
    address: String,
    preferredWorkLocation: {
      type: String,
      enum: ['Remote', 'On-site', 'Hybrid', 'Flexible']
    },
    willingToRelocate: {
      type: Boolean,
      default: false
    }
  },

  // Education Details
  education: [{
    degree: {
      type: String,
      required: true,
      enum: [
        '10th Grade',
        '12th Grade', 
        'Diploma',
        "Bachelor's",
        "Master's",
        'PhD',
        'Professional Certification',
        'Other'
      ]
    },
    field: {
      type: String,
      required: true
    },
    institution: {
      type: String,
      required: true
    },
    location: String,
    startDate: Date,
    endDate: Date,
    isCurrentlyStudying: {
      type: Boolean,
      default: false
    },
    grade: String,
    percentage: Number,
    cgpa: Number,
    maxCgpa: Number,
    achievements: [String],
    projects: [String],
    isVerified: {
      type: Boolean,
      default: false
    }
  }],

  // Work Experience
  experience: [{
    jobTitle: {
      type: String,
      required: true
    },
    company: {
      type: String,
      required: true
    },
    industry: String,
    location: String,
    employmentType: {
      type: String,
      enum: ['Full-time', 'Part-time', 'Contract', 'Freelance', 'Internship']
    },
    startDate: {
      type: Date,
      required: true
    },
    endDate: Date,
    isCurrentPosition: {
      type: Boolean,
      default: false
    },
    description: String,
    responsibilities: [String],
    achievements: [String],
    skillsUsed: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Skill'
    }],
    salary: {
      amount: Number,
      currency: {
        type: String,
        default: 'INR'
      },
      period: {
        type: String,
        enum: ['Hourly', 'Monthly', 'Yearly']
      }
    }
  }],

  // Certifications & Licenses
  certifications: [{
    name: {
      type: String,
      required: true
    },
    issuingOrganization: {
      type: String,
      required: true
    },
    issueDate: Date,
    expirationDate: Date,
    credentialId: String,
    credentialUrl: String,
    description: String,
    skillsValidated: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Skill'
    }],
    isVerified: {
      type: Boolean,
      default: false
    }
  }],

  // Projects Portfolio
  projects: [{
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
      enum: [
        'Web Development',
        'Mobile App',
        'Data Science',
        'Machine Learning',
        'Design',
        'Research',
        'Business',
        'Other'
      ]
    },
    status: {
      type: String,
      enum: ['Planning', 'In Progress', 'Completed', 'Paused'],
      default: 'Completed'
    },
    startDate: Date,
    endDate: Date,
    technologies: [String],
    skillsUsed: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Skill'
    }],
    teamSize: Number,
    myRole: String,
    projectUrl: String,
    repositoryUrl: String,
    images: [String],
    achievements: [String]
  }],

  // Career Preferences
  careerPreferences: {
    interestedRoles: [String],
    interestedIndustries: [String],
    careerGoals: {
      shortTerm: String, // 1-2 years
      longTerm: String   // 5+ years
    },
    preferredCompanySize: {
      type: String,
      enum: ['Startup (1-50)', 'Small (51-200)', 'Medium (201-1000)', 'Large (1000+)', 'No Preference']
    },
    salaryExpectations: {
      minimum: Number,
      maximum: Number,
      currency: {
        type: String,
        default: 'INR'
      },
      period: {
        type: String,
        enum: ['Monthly', 'Yearly'],
        default: 'Yearly'
      }
    },
    workCulture: {
      type: String,
      enum: ['Collaborative', 'Independent', 'Fast-paced', 'Structured', 'Creative', 'No Preference']
    },
    availabilityToStart: {
      type: String,
      enum: ['Immediately', '2 weeks', '1 month', '2-3 months', 'More than 3 months']
    }
  },

  // Social & Professional Links
  socialLinks: {
    linkedin: String,
    github: String,
    portfolio: String,
    twitter: String,
    instagram: String,
    behance: String,
    dribbble: String,
    other: [{
      platform: String,
      url: String
    }]
  },

  // Languages
  languages: [{
    language: {
      type: String,
      required: true
    },
    proficiency: {
      type: String,
      enum: ['Basic', 'Conversational', 'Fluent', 'Native'],
      required: true
    }
  }],

  // Profile Settings
  settings: {
    profileVisibility: {
      type: String,
      enum: ['Public', 'Private', 'Connections Only'],
      default: 'Private'
    },
    searchableByRecruiters: {
      type: Boolean,
      default: false
    },
    showSalaryExpectations: {
      type: Boolean,
      default: false
    },
    allowContactFromRecruiters: {
      type: Boolean,
      default: true
    },
    emailNotifications: {
      profileViews: {
        type: Boolean,
        default: true
      },
      skillEndorsements: {
        type: Boolean,
        default: true
      },
      jobRecommendations: {
        type: Boolean,
        default: true
      },
      learningReminders: {
        type: Boolean,
        default: true
      }
    }
  },

  // Analytics & Metrics
  analytics: {
    profileViews: {
      type: Number,
      default: 0
    },
    searchAppearances: {
      type: Number,
      default: 0
    },
    profileCompletionScore: {
      type: Number,
      min: 0,
      max: 100,
      default: 0
    },
    lastProfileUpdate: {
      type: Date,
      default: Date.now
    },
    skillEndorsements: {
      type: Number,
      default: 0
    }
  },

  // Profile Status
  isComplete: {
    type: Boolean,
    default: false
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  isPremium: {
    type: Boolean,
    default: false
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Indexes for efficient querying
userProfileSchema.index({ userId: 1 });
userProfileSchema.index({ 'personalInfo.firstName': 1, 'personalInfo.lastName': 1 });
userProfileSchema.index({ 'location.city': 1, 'location.country': 1 });
userProfileSchema.index({ 'careerPreferences.interestedRoles': 1 });
userProfileSchema.index({ 'analytics.profileCompletionScore': -1 });
userProfileSchema.index({ 'settings.searchableByRecruiters': 1 });

// Calculate profile completion score before saving
userProfileSchema.pre('save', function(next) {
  this.analytics.profileCompletionScore = this.calculateCompletionScore();
  this.analytics.lastProfileUpdate = new Date();
  next();
});

// Method to calculate profile completion score
userProfileSchema.methods.calculateCompletionScore = function() {
  let score = 0;
  const weights = {
    personalInfo: 20,
    education: 15,
    experience: 20,
    skills: 15,
    projects: 10,
    certifications: 10,
    careerPreferences: 10
  };

  // Personal Info (20 points)
  if (this.personalInfo.firstName && this.personalInfo.lastName) score += 5;
  if (this.personalInfo.headline) score += 5;
  if (this.personalInfo.bio) score += 5;
  if (this.personalInfo.profilePicture) score += 5;

  // Education (15 points)
  if (this.education.length > 0) {
    score += Math.min(this.education.length * 5, 15);
  }

  // Experience (20 points)
  if (this.experience.length > 0) {
    score += Math.min(this.experience.length * 7, 20);
  }

  // Projects (10 points)
  if (this.projects.length > 0) {
    score += Math.min(this.projects.length * 3, 10);
  }

  // Certifications (10 points)
  if (this.certifications.length > 0) {
    score += Math.min(this.certifications.length * 5, 10);
  }

  // Career Preferences (10 points)
  if (this.careerPreferences.interestedRoles.length > 0) score += 3;
  if (this.careerPreferences.careerGoals.shortTerm) score += 3;
  if (this.careerPreferences.salaryExpectations.minimum) score += 2;
  if (this.careerPreferences.availabilityToStart) score += 2;

  // Location (10 points) - bonus
  if (this.location.city && this.location.country) score += 5;
  if (this.socialLinks.linkedin) score += 3;
  if (this.languages.length > 0) score += 2;

  return Math.min(Math.round(score), 100);
};

const UserProfile = mongoose.model('UserProfile', userProfileSchema);
module.exports = UserProfile;

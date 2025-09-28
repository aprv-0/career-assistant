const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  category: {
    type: String,
    required: true,
    enum: [
      'Technical', 
      'Soft Skills', 
      'Domain Specific',
      'Language',
      'Tools & Software',
      'Business',
      'Creative',
      'Leadership'
    ]
  },
  subcategory: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  difficulty: {
    type: String,
    enum: ['Beginner', 'Intermediate', 'Advanced'],
    default: 'Beginner'
  },
  relatedCareers: [{
    type: String,
    ref: 'Career'
  }],
  prerequisites: [{
    skillId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Skill'
    },
    level: {
      type: String,
      enum: ['Basic', 'Intermediate', 'Advanced']
    }
  }],
  marketDemand: {
    type: String,
    enum: ['High', 'Medium', 'Low'],
    default: 'Medium'
  },
  averageSalaryImpact: {
    type: Number,
    default: 0
  },
  learningTimeEstimate: {
    type: Number,
    default: 20
  },
  tags: [{
    type: String
  }],
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

skillSchema.index({ category: 1, subcategory: 1 });
skillSchema.index({ marketDemand: -1 });
skillSchema.index({ tags: 1 });

const Skill = mongoose.model('Skill', skillSchema);
module.exports = Skill;

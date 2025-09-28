const mongoose = require('mongoose');
const { Achievement } = require('../models/Achievement');
require('dotenv').config();

const sampleAchievements = [
  // Learning Streak Achievements
  {
    name: 'First Steps',
    description: 'Complete your first day of learning',
    category: 'Learning Streak',
    type: 'Bronze',
    icon: '🎯',
    color: '#CD7F32',
    criteria: {
      type: 'learning_streak',
      value: 1,
      condition: 'greater_than'
    },
    rewards: {
      points: 10,
      unlocks: ['Basic Progress Tracking']
    },
    rarity: 'Common'
  },
  {
    name: 'Week Warrior',
    description: 'Maintain a 7-day learning streak',
    category: 'Learning Streak',
    type: 'Silver',
    icon: '🔥',
    color: '#C0C0C0',
    criteria: {
      type: 'learning_streak',
      value: 7,
      condition: 'greater_than'
    },
    rewards: {
      points: 50,
      unlocks: ['Advanced Analytics']
    },
    rarity: 'Uncommon'
  },
  {
    name: 'Streak Master',
    description: 'Achieve a 30-day learning streak',
    category: 'Learning Streak',
    type: 'Gold',
    icon: '⚡',
    color: '#FFD700',
    criteria: {
      type: 'learning_streak',
      value: 30,
      condition: 'greater_than'
    },
    rewards: {
      points: 200,
      unlocks: ['Streak Leaderboard', 'Custom Goals']
    },
    rarity: 'Rare'
  },
  {
    name: 'Consistency Champion',
    description: 'Maintain a 100-day learning streak',
    category: 'Learning Streak',
    type: 'Platinum',
    icon: '👑',
    color: '#E5E4E2',
    criteria: {
      type: 'learning_streak',
      value: 100,
      condition: 'greater_than'
    },
    rewards: {
      points: 1000,
      unlocks: ['Platinum Badge', 'Mentor Status']
    },
    rarity: 'Epic'
  },

  // Course Completion Achievements
  {
    name: 'Getting Started',
    description: 'Complete your first course',
    category: 'Course Completion',
    type: 'Bronze',
    icon: '📚',
    color: '#CD7F32',
    criteria: {
      type: 'courses_completed',
      value: 1,
      condition: 'greater_than'
    },
    rewards: {
      points: 25,
      unlocks: ['Course Reviews']
    },
    rarity: 'Common'
  },
  {
    name: 'Knowledge Seeker',
    description: 'Complete 5 courses',
    category: 'Course Completion',
    type: 'Silver',
    icon: '🎓',
    color: '#C0C0C0',
    criteria: {
      type: 'courses_completed',
      value: 5,
      condition: 'greater_than'
    },
    rewards: {
      points: 100,
      unlocks: ['Learning Recommendations']
    },
    rarity: 'Uncommon'
  },
  {
    name: 'Dedicated Learner',
    description: 'Complete 10 courses',
    category: 'Course Completion',
    type: 'Gold',
    icon: '🌟',
    color: '#FFD700',
    criteria: {
      type: 'courses_completed',
      value: 10,
      condition: 'greater_than'
    },
    rewards: {
      points: 250,
      unlocks: ['Advanced Filtering', 'Priority Support']
    },
    rarity: 'Rare'
  },
  {
    name: 'Learning Machine',
    description: 'Complete 25 courses',
    category: 'Course Completion',
    type: 'Platinum',
    icon: '🚀',
    color: '#E5E4E2',
    criteria: {
      type: 'courses_completed',
      value: 25,
      condition: 'greater_than'
    },
    rewards: {
      points: 500,
      unlocks: ['Expert Status', 'Course Creation']
    },
    rarity: 'Epic'
  },

  // Time Investment Achievements
  {
    name: 'Time Keeper',
    description: 'Spend 10 hours learning',
    category: 'Time Investment',
    type: 'Bronze',
    icon: '⏰',
    color: '#CD7F32',
    criteria: {
      type: 'time_spent',
      value: 10,
      condition: 'greater_than'
    },
    rewards: {
      points: 30,
      unlocks: ['Time Tracking']
    },
    rarity: 'Common'
  },
  {
    name: 'Dedicated Student',
    description: 'Spend 50 hours learning',
    category: 'Time Investment',
    type: 'Silver',
    icon: '📖',
    color: '#C0C0C0',
    criteria: {
      type: 'time_spent',
      value: 50,
      condition: 'greater_than'
    },
    rewards: {
      points: 120,
      unlocks: ['Detailed Analytics']
    },
    rarity: 'Uncommon'
  },
  {
    name: 'Learning Enthusiast',
    description: 'Spend 100 hours learning',
    category: 'Time Investment',
    type: 'Gold',
    icon: '💪',
    color: '#FFD700',
    criteria: {
      type: 'time_spent',
      value: 100,
      condition: 'greater_than'
    },
    rewards: {
      points: 300,
      unlocks: ['Time Mastery Badge']
    },
    rarity: 'Rare'
  },

  // Goal Achievement Achievements
  {
    name: 'Goal Setter',
    description: 'Create your first learning goal',
    category: 'Goal Achievement',
    type: 'Bronze',
    icon: '🎯',
    color: '#CD7F32',
    criteria: {
      type: 'goals_achieved',
      value: 1,
      condition: 'greater_than'
    },
    rewards: {
      points: 20,
      unlocks: ['Goal Templates']
    },
    rarity: 'Common'
  },
  {
    name: 'Goal Crusher',
    description: 'Achieve 5 learning goals',
    category: 'Goal Achievement',
    type: 'Silver',
    icon: '🏆',
    color: '#C0C0C0',
    criteria: {
      type: 'goals_achieved',
      value: 5,
      condition: 'greater_than'
    },
    rewards: {
      points: 150,
      unlocks: ['Advanced Goal Tracking']
    },
    rarity: 'Uncommon'
  },
  {
    name: 'Achievement Unlocked',
    description: 'Achieve 10 learning goals',
    category: 'Goal Achievement',
    type: 'Gold',
    icon: '⭐',
    color: '#FFD700',
    criteria: {
      type: 'goals_achieved',
      value: 10,
      condition: 'greater_than'
    },
    rewards: {
      points: 400,
      unlocks: ['Goal Master Badge']
    },
    rarity: 'Rare'
  },

  // Special Achievements
  {
    name: 'Early Adopter',
    description: 'Welcome to the learning journey!',
    category: 'Social Learning',
    type: 'Special',
    icon: '🌱',
    color: '#4CAF50',
    criteria: {
      type: 'courses_completed',
      value: 0,
      condition: 'equals'
    },
    rewards: {
      points: 5,
      unlocks: ['Welcome Bonus']
    },
    rarity: 'Common'
  },
  {
    name: 'Speed Runner',
    description: 'Complete a course in record time',
    category: 'Speed Learning',
    type: 'Gold',
    icon: '⚡',
    color: '#FF9800',
    criteria: {
      type: 'courses_completed',
      value: 1,
      condition: 'greater_than'
    },
    rewards: {
      points: 100,
      unlocks: ['Speed Learning Badge']
    },
    rarity: 'Rare'
  }
];

async function addAchievementsData() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB...');
    
    // Clear existing achievements
    await Achievement.deleteMany({});
    console.log('Cleared existing achievements...');
    
    // Insert new achievements
    const createdAchievements = await Achievement.insertMany(sampleAchievements);
    console.log(`Added ${createdAchievements.length} achievements to database`);
    
    // Group by category for summary
    const summary = createdAchievements.reduce((acc, achievement) => {
      acc[achievement.category] = (acc[achievement.category] || 0) + 1;
      return acc;
    }, {});
    
    console.log('Achievements by category:');
    Object.entries(summary).forEach(([category, count]) => {
      console.log(`  ${category}: ${count} achievements`);
    });
    
    console.log('✅ Achievements data added successfully!');
    mongoose.connection.close();
  } catch (error) {
    console.error('❌ Error adding achievements data:', error);
    mongoose.connection.close();
  }
}

addAchievementsData();

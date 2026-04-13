const mongoose = require('mongoose');
const { Achievement, UserAchievement } = require('../models/Achievement');
const LearningGoal = require('../models/LearningGoal');
const progressAnalyticsService = require('../services/progressAnalyticsService');

describe('Achievements System', () => {
  let userId;
  
  beforeAll(async () => {
    // Connect to test database
    await mongoose.connect('mongodb://localhost:27017/career-assistant-test', {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    
    // Create a test user ID
    userId = new mongoose.Types.ObjectId();
  });
  
  afterAll(async () => {
    // Clean up test data
    await Achievement.deleteMany({});
    await UserAchievement.deleteMany({});
    await LearningGoal.deleteMany({});
    await mongoose.connection.close();
  });
  
  beforeEach(async () => {
    // Clear collections before each test
    await Achievement.deleteMany({});
    await UserAchievement.deleteMany({});
    await LearningGoal.deleteMany({});
  });
  
  test('should unlock "Goal Setter" achievement when first goal is completed', async () => {
    // Create goal achievement
    const goalSetter = await Achievement.create({
      name: 'Goal Setter',
      description: 'Create your first learning goal',
      category: 'Goal Achievement',
      type: 'Bronze',
      icon: '',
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
    });
    
    // Create a completed goal
    await LearningGoal.create({
      userId,
      title: 'Test Goal',
      description: 'Test Description',
      category: 'Technical',
      priority: 'Medium',
      timeline: {
        targetDate: new Date(),
        completedDate: new Date()
      },
      status: 'Completed',
      isActive: true
    });
    
    // Check achievements
    await progressAnalyticsService.checkAchievements(userId);
    
    // Verify achievement was unlocked
    const userAchievement = await UserAchievement.findOne({
      userId,
      achievementId: goalSetter._id
    });
    
    expect(userAchievement).not.toBeNull();
    expect(userAchievement.isCompleted).toBe(true);
  });
  
  test('should unlock "Goal Crusher" achievement when 5 goals are completed', async () => {
    // Create goal crusher achievement
    const goalCrusher = await Achievement.create({
      name: 'Goal Crusher',
      description: 'Achieve 5 learning goals',
      category: 'Goal Achievement',
      type: 'Silver',
      icon: '',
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
    });
    
    // Create 5 completed goals
    for (let i = 0; i < 5; i++) {
      await LearningGoal.create({
        userId,
        title: `Test Goal ${i+1}`,
        description: 'Test Description',
        category: 'Technical',
        priority: 'Medium',
        timeline: {
          targetDate: new Date(),
          completedDate: new Date()
        },
        status: 'Completed',
        isActive: true
      });
    }
    
    // Check achievements
    await progressAnalyticsService.checkAchievements(userId);
    
    // Verify achievement was unlocked
    const userAchievement = await UserAchievement.findOne({
      userId,
      achievementId: goalCrusher._id
    });
    
    expect(userAchievement).not.toBeNull();
    expect(userAchievement.isCompleted).toBe(true);
  });
});
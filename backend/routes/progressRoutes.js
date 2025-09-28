const express = require('express');
const router = express.Router();
const UserProgress = require('../models/UserProgress');
const { Achievement, UserAchievement } = require('../models/Achievement');
const LearningGoal = require('../models/LearningGoal');
const progressAnalyticsService = require('../services/progressAnalyticsService');
const auth = require('../middleware/auth');

// ===== DASHBOARD ROUTES =====

// GET /api/progress/dashboard - Get complete user dashboard
router.get('/dashboard', auth, async (req, res) => {
  try {
    const result = await progressAnalyticsService.getUserDashboard(req.user.userId);
    
    if (!result.success) {
      return res.status(400).json(result);
    }
    
    res.json(result);
  } catch (error) {
    console.error('Error getting dashboard:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching dashboard data',
      error: error.message
    });
  }
});

// GET /api/progress/stats - Get overall statistics
router.get('/stats', auth, async (req, res) => {
  try {
    const stats = await progressAnalyticsService.getOverallStats(req.user.userId);
    
    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    console.error('Error getting stats:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching statistics',
      error: error.message
    });
  }
});

// ===== PROGRESS TRACKING ROUTES =====

// GET /api/progress/resources - Get user's resource progress
router.get('/resources', auth, async (req, res) => {
  try {
    const { status, skillId, limit = 20 } = req.query;
    
    let filter = { userId: req.user.userId, isActive: true };
    
    if (status) {
      filter.status = status;
    }
    
    if (skillId) {
      filter.skillId = skillId;
    }
    
    const progress = await UserProgress.find(filter)
      .populate('resourceId', 'title provider resourceType duration rating')
      .populate('skillId', 'name category')
      .sort({ 'progress.lastAccessed': -1 })
      .limit(parseInt(limit));
    
    res.json({
      success: true,
      data: progress,
      count: progress.length
    });
  } catch (error) {
    console.error('Error getting resource progress:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching resource progress',
      error: error.message
    });
  }
});

// POST /api/progress/resources/:resourceId - Start or update resource progress
router.post('/resources/:resourceId', auth, async (req, res) => {
  try {
    const { resourceId } = req.params;
    const {
      skillId,
      percentage = 0,
      currentSection = '',
      timeSpent = 0,
      status = 'In Progress',
      sectionCompleted,
      targetCompletionDate
    } = req.body;
    
    if (!skillId) {
      return res.status(400).json({
        success: false,
        message: 'skillId is required'
      });
    }
    
    const progressData = {
      percentage: Math.max(0, Math.min(100, percentage)), // Ensure 0-100 range
      currentSection,
      timeSpent,
      status,
      sectionCompleted
    };
    
    const result = await progressAnalyticsService.updateProgress(
      req.user.userId,
      resourceId,
      progressData
    );
    
    if (!result.success) {
      return res.status(400).json(result);
    }
    
    res.json({
      success: true,
      data: result.data,
      message: 'Progress updated successfully'
    });
  } catch (error) {
    console.error('Error updating progress:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating progress',
      error: error.message
    });
  }
});

// PUT /api/progress/resources/:resourceId/rating - Add rating and review
router.put('/resources/:resourceId/rating', auth, async (req, res) => {
  try {
    const { resourceId } = req.params;
    const { rating, review, difficulty, wouldRecommend } = req.body;
    
    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: 'Rating must be between 1 and 5'
      });
    }
    
    const updatedProgress = await UserProgress.findOneAndUpdate(
      { userId: req.user.userId, resourceId },
      {
        $set: {
          'engagement.rating': rating,
          'engagement.review': review || '',
          'engagement.difficulty': difficulty,
          'engagement.wouldRecommend': wouldRecommend || false
        }
      },
      { new: true }
    );
    
    if (!updatedProgress) {
      return res.status(404).json({
        success: false,
        message: 'Progress record not found'
      });
    }
    
    res.json({
      success: true,
      data: updatedProgress,
      message: 'Rating added successfully'
    });
  } catch (error) {
    console.error('Error adding rating:', error);
    res.status(500).json({
      success: false,
      message: 'Error adding rating',
      error: error.message
    });
  }
});

// ===== ACHIEVEMENT ROUTES =====

// GET /api/progress/achievements - Get user achievements
router.get('/achievements', auth, async (req, res) => {
  try {
    const achievements = await progressAnalyticsService.getUserAchievements(req.user.userId);
    
    res.json({
      success: true,
      data: achievements
    });
  } catch (error) {
    console.error('Error getting achievements:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching achievements',
      error: error.message
    });
  }
});

// GET /api/progress/achievements/available - Get all available achievements
router.get('/achievements/available', async (req, res) => {
  try {
    const achievements = await Achievement.find({ isActive: true })
      .sort({ 'criteria.value': 1, rarity: 1 });
    
    const categorizedAchievements = achievements.reduce((acc, achievement) => {
      if (!acc[achievement.category]) {
        acc[achievement.category] = [];
      }
      acc[achievement.category].push(achievement);
      return acc;
    }, {});
    
    res.json({
      success: true,
      data: {
        all: achievements,
        byCategory: categorizedAchievements,
        count: achievements.length
      }
    });
  } catch (error) {
    console.error('Error getting available achievements:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching available achievements',
      error: error.message
    });
  }
});

// ===== LEARNING GOALS ROUTES =====

// GET /api/progress/goals - Get user's learning goals
router.get('/goals', auth, async (req, res) => {
  try {
    const { status, priority } = req.query;
    
    let filter = { userId: req.user.userId, isActive: true };
    
    if (status) {
      filter.status = status;
    }
    
    if (priority) {
      filter.priority = priority;
    }
    
    const goals = await LearningGoal.find(filter)
      .populate('targetSkills.skillId', 'name category')
      .populate('targetResources.resourceId', 'title provider')
      .sort({ priority: -1, 'timeline.targetDate': 1 });
    
    res.json({
      success: true,
      data: goals,
      count: goals.length
    });
  } catch (error) {
    console.error('Error getting goals:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching learning goals',
      error: error.message
    });
  }
});

// POST /api/progress/goals - Create new learning goal
router.post('/goals', auth, async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      priority = 'Medium',
      targetSkills = [],
      targetResources = [],
      targetDate,
      milestones = [],
      reason,
      benefits = [],
      rewards = []
    } = req.body;
    
    if (!title || !description || !category || !targetDate || !reason) {
      return res.status(400).json({
        success: false,
        message: 'title, description, category, targetDate, and reason are required'
      });
    }
    
    const goal = new LearningGoal({
      userId: req.user.userId,
      title,
      description,
      category,
      priority,
      targetSkills,
      targetResources,
      timeline: {
        targetDate: new Date(targetDate)
      },
      progress: {
        milestones,
        totalResources: targetResources.length
      },
      motivation: {
        reason,
        benefits,
        rewards
      },
      status: 'Planning'
    });
    
    const savedGoal = await goal.save();
    
    res.status(201).json({
      success: true,
      data: savedGoal,
      message: 'Learning goal created successfully'
    });
  } catch (error) {
    console.error('Error creating goal:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating learning goal',
      error: error.message
    });
  }
});

// PUT /api/progress/goals/:goalId - Update learning goal
router.put('/goals/:goalId', auth, async (req, res) => {
  try {
    const { goalId } = req.params;
    const updateData = req.body;
    
    // Remove userId from update data to prevent modification
    delete updateData.userId;
    
    const updatedGoal = await LearningGoal.findOneAndUpdate(
      { _id: goalId, userId: req.user.userId },
      { $set: updateData },
      { new: true, runValidators: true }
    )
    .populate('targetSkills.skillId', 'name category')
    .populate('targetResources.resourceId', 'title provider');
    
    if (!updatedGoal) {
      return res.status(404).json({
        success: false,
        message: 'Learning goal not found'
      });
    }
    
    res.json({
      success: true,
      data: updatedGoal,
      message: 'Learning goal updated successfully'
    });
  } catch (error) {
    console.error('Error updating goal:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating learning goal',
      error: error.message
    });
  }
});

// DELETE /api/progress/goals/:goalId - Delete learning goal
router.delete('/goals/:goalId', auth, async (req, res) => {
  try {
    const { goalId } = req.params;
    
    const deletedGoal = await LearningGoal.findOneAndUpdate(
      { _id: goalId, userId: req.user.userId },
      { $set: { isActive: false } },
      { new: true }
    );
    
    if (!deletedGoal) {
      return res.status(404).json({
        success: false,
        message: 'Learning goal not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Learning goal deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting goal:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting learning goal',
      error: error.message
    });
  }
});

// ===== STREAK ROUTES =====

// GET /api/progress/streak - Get user's learning streak data
router.get('/streak', auth, async (req, res) => {
  try {
    const streakData = await progressAnalyticsService.getStreakData(req.user.userId);
    
    res.json({
      success: true,
      data: streakData
    });
  } catch (error) {
    console.error('Error getting streak data:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching streak data',
      error: error.message
    });
  }
});

// POST /api/progress/streak/update - Manually update streak (for study session)
router.post('/streak/update', auth, async (req, res) => {
  try {
    const result = await progressAnalyticsService.updateStreakData(req.user.userId);
    
    if (!result) {
      return res.status(400).json({
        success: false,
        message: 'Failed to update streak data'
      });
    }
    
    res.json({
      success: true,
      data: result,
      message: 'Streak updated successfully'
    });
  } catch (error) {
    console.error('Error updating streak:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating streak',
      error: error.message
    });
  }
});

module.exports = router;

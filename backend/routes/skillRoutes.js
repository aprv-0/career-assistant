const express = require('express');
const router = express.Router();
const Skill = require('../models/Skill');
const LearningResource = require('../models/LearningResource');
const UserSkill = require('../models/UserSkill');
const auth = require('../middleware/auth');
const resourceProviderService = require('../services/resourceProviderService');

// GET /api/skills - Get all skills with optional filtering
router.get('/', async (req, res) => {
  try {
    const { category, difficulty, search } = req.query;
    
    let filter = { isActive: true };
    
    if (category) {
      filter.category = category;
    }
    
    if (difficulty) {
      filter.difficulty = difficulty;
    }
    
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } }
      ];
    }
    
    const skills = await Skill.find(filter)
      .sort({ marketDemand: -1, name: 1 })
      .limit(100);
      
    res.json({
      success: true,
      data: skills,
      count: skills.length
    });
  } catch (error) {
    console.error('Error fetching skills:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching skills',
      error: error.message
    });
  }
});

// GET /api/skills/categories - Get all skill categories
router.get('/categories', async (req, res) => {
  try {
    const categories = await Skill.distinct('category', { isActive: true });
    const categoriesWithCounts = await Promise.all(
      categories.map(async (category) => {
        const count = await Skill.countDocuments({ category, isActive: true });
        return { category, count };
      })
    );
    
    res.json({
      success: true,
      data: categoriesWithCounts
    });
  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching categories',
      error: error.message
    });
  }
});

// GET /api/skills/user - Get user's skills (requires auth)
router.get('/user', auth, async (req, res) => {
  try {
    const userSkills = await UserSkill.find({ userId: req.user.userId })
      .populate('skillId')
      .sort({ 'skillGap.priority': -1, updatedAt: -1 });
      
    res.json({
      success: true,
      data: userSkills
    });
  } catch (error) {
    console.error('Error fetching user skills:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching user skills',
      error: error.message
    });
  }
});

// POST /api/skills/user - Add/Update user skill (requires auth)
router.post('/user', auth, async (req, res) => {
  try {
    const {
      skillId,
      currentLevel,
      targetLevel,
      selfAssessment
    } = req.body;
    
    if (!skillId || !currentLevel || !targetLevel) {
      return res.status(400).json({
        success: false,
        message: 'skillId, currentLevel, and targetLevel are required'
      });
    }
    
    const skill = await Skill.findById(skillId);
    if (!skill) {
      return res.status(404).json({
        success: false,
        message: 'Skill not found'
      });
    }
    
    const userSkill = await UserSkill.findOneAndUpdate(
      { userId: req.user.userId, skillId },
      {
        userId: req.user.userId,
        skillId,
        currentLevel,
        targetLevel,
        selfAssessment: selfAssessment || {}
      },
      { 
        new: true, 
        upsert: true,
        runValidators: true
      }
    ).populate('skillId');
    
    res.json({
      success: true,
      data: userSkill,
      message: 'User skill updated successfully'
    });
  } catch (error) {
    console.error('Error updating user skill:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating user skill',
      error: error.message
    });
  }
});

// ===== SPECIFIC ROUTES (MUST COME BEFORE PARAMETERIZED ROUTES) =====

// GET /api/skills/resources/popular - Get popular resources across all skills
router.get('/resources/popular', async (req, res) => {
  try {
    const { limit = 20, category } = req.query;
    
    let matchFilter = {
      isActive: true,
      rating: { $gte: 4.0 }
    };
    
    if (category) {
      const skillsInCategory = await Skill.find({ category, isActive: true });
      const skillIds = skillsInCategory.map(skill => skill._id);
      matchFilter['targetedSkills.skillId'] = { $in: skillIds };
    }
    
    const popularResources = await LearningResource.find(matchFilter)
      .populate('targetedSkills.skillId', 'name category')
      .sort({ reviewCount: -1, rating: -1 })
      .limit(parseInt(limit));
    
    res.json({
      success: true,
      data: popularResources,
      count: popularResources.length,
      message: 'Popular learning resources'
    });
  } catch (error) {
    console.error('Error getting popular resources:', error);
    res.status(500).json({
      success: false,
      message: 'Error getting popular resources',
      error: error.message
    });
  }
});

// GET /api/skills/recommendations/personalized - Get personalized resource recommendations
router.get('/recommendations/personalized', auth, async (req, res) => {
  try {
    const { targetCareer } = req.query;
    
    const result = await resourceProviderService.getPersonalizedRecommendations(
      req.user.userId, 
      targetCareer
    );
    
    res.json(result);
  } catch (error) {
    console.error('Error getting personalized recommendations:', error);
    res.status(500).json({
      success: false,
      message: 'Error getting personalized recommendations',
      error: error.message
    });
  }
});

// POST /api/skills/resources/refresh - Refresh resources for a skill
router.post('/resources/refresh', auth, async (req, res) => {
  try {
    const { skillId } = req.body;
    
    if (!skillId) {
      return res.status(400).json({
        success: false,
        message: 'skillId is required'
      });
    }
    
    await LearningResource.deleteMany({
      'targetedSkills.skillId': skillId,
      isVerified: false
    });
    
    const result = await resourceProviderService.getResourcesForSkill(skillId, {
      limit: 15
    });
    
    if (result.success && result.data.length > 0) {
      await resourceProviderService.cacheResources(result.data);
    }
    
    res.json({
      success: true,
      message: `Refreshed resources for ${result.skill}`,
      data: result.data,
      count: result.data.length
    });
  } catch (error) {
    console.error('Error refreshing resources:', error);
    res.status(500).json({
      success: false,
      message: 'Error refreshing resources',
      error: error.message
    });
  }
});

// POST /api/skills/analyze - Analyze user skills gap (requires auth)
router.post('/analyze', auth, async (req, res) => {
  try {
    const { targetCareer } = req.body;
    
    const userSkills = await UserSkill.find({ userId: req.user.userId })
      .populate('skillId');
    
    const skillGaps = [];
    const recommendations = [];
    
    for (const userSkill of userSkills) {
      if (userSkill.currentLevel !== userSkill.targetLevel) {
        skillGaps.push({
          skill: userSkill.skillId.name,
          currentLevel: userSkill.currentLevel,
          targetLevel: userSkill.targetLevel,
          priority: userSkill.skillGap.priority || 'Medium'
        });
        
        const resources = await LearningResource.find({
          'targetedSkills.skillId': userSkill.skillId._id,
          isActive: true
        }).limit(3);
        
        recommendations.push(...resources);
      }
    }
    
    res.json({
      success: true,
      data: {
        skillGaps,
        recommendations: recommendations.slice(0, 10),
        analysis: {
          totalSkills: userSkills.length,
          skillsWithGaps: skillGaps.length,
          averageConfidence: userSkills.reduce((acc, skill) => acc + (skill.selfAssessment?.confidence || 1), 0) / userSkills.length || 1
        }
      }
    });
  } catch (error) {
    console.error('Error analyzing skills:', error);
    res.status(500).json({
      success: false,
      message: 'Error analyzing skills',
      error: error.message
    });
  }
});

// ===== PARAMETERIZED ROUTES (MUST COME AFTER SPECIFIC ROUTES) =====

// GET /api/skills/resources/:skillId/enhanced - Get enhanced resources with fresh data
router.get('/resources/:skillId/enhanced', async (req, res) => {
  try {
    const { skillId } = req.params;
    const { difficulty, provider, free, limit } = req.query;
    
    const options = {
      difficulty,
      provider,
      free,
      limit: parseInt(limit) || 20
    };
    
    const result = await resourceProviderService.getResourcesForSkill(skillId, options);
    
    if (!result.success) {
      return res.status(400).json(result);
    }
    
    if (result.data.length > 0) {
      await resourceProviderService.cacheResources(result.data);
    }
    
    res.json(result);
  } catch (error) {
    console.error('Error fetching enhanced resources:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching enhanced learning resources',
      error: error.message
    });
  }
});

// GET /api/skills/resources/:skillId - Get learning resources for a skill
router.get('/resources/:skillId', async (req, res) => {
  try {
    const { skillId } = req.params;
    const { difficulty, provider, free } = req.query;
    
    let filter = {
      'targetedSkills.skillId': skillId,
      isActive: true
    };
    
    if (difficulty) {
      filter.difficulty = difficulty;
    }
    
    if (provider) {
      filter.provider = provider;
    }
    
    if (free === 'true') {
      filter['price.isFree'] = true;
    }
    
    const resources = await LearningResource.find(filter)
      .populate('targetedSkills.skillId', 'name')
      .sort({ rating: -1, reviewCount: -1 })
      .limit(50);
      
    res.json({
      success: true,
      data: resources,
      count: resources.length
    });
  } catch (error) {
    console.error('Error fetching resources:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching learning resources',
      error: error.message
    });
  }
});

module.exports = router;

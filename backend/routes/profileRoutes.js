const express = require('express');
const router = express.Router();
const profileService = require('../services/profileService');
const auth = require('../middleware/auth');

// ===== PROFILE MANAGEMENT ROUTES =====

// GET /api/profile - Get user profile
router.get('/', auth, async (req, res) => {
  try {
    const result = await profileService.getUserProfile(req.user.userId);
    
    if (!result.success) {
      return res.status(400).json(result);
    }
    
    res.json(result);
  } catch (error) {
    console.error('Error getting profile:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching profile',
      error: error.message
    });
  }
});

// PUT /api/profile/:section - Update profile section
router.put('/:section', auth, async (req, res) => {
  try {
    const { section } = req.params;
    const updateData = req.body;
    
    const validSections = [
      'personalInfo', 
      'location', 
      'careerPreferences', 
      'socialLinks', 
      'settings',
      'education',
      'experience',
      'certifications',
      'projects',
      'languages'
    ];
    
    if (!validSections.includes(section)) {
      return res.status(400).json({
        success: false,
        message: `Invalid section. Valid sections: ${validSections.join(', ')}`
      });
    }
    
    const result = await profileService.updateProfile(req.user.userId, section, updateData);
    
    if (!result.success) {
      return res.status(400).json(result);
    }
    
    res.json(result);
  } catch (error) {
    console.error('Error updating profile:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating profile',
      error: error.message
    });
  }
});

// DELETE /api/profile/:section/:itemId - Delete profile item
router.delete('/:section/:itemId', auth, async (req, res) => {
  try {
    const { section, itemId } = req.params;
    
    const validSections = ['education', 'experience', 'certifications', 'projects'];
    
    if (!validSections.includes(section)) {
      return res.status(400).json({
        success: false,
        message: `Invalid section. Valid sections: ${validSections.join(', ')}`
      });
    }
    
    const result = await profileService.deleteProfileItem(req.user.userId, section, itemId);
    
    if (!result.success) {
      return res.status(400).json(result);
    }
    
    res.json(result);
  } catch (error) {
    console.error('Error deleting profile item:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting profile item',
      error: error.message
    });
  }
});

// ===== PROFILE ANALYTICS ROUTES =====

// GET /api/profile/analytics - Get profile analytics
router.get('/analytics', auth, async (req, res) => {
  try {
    const result = await profileService.getProfileAnalytics(req.user.userId);
    
    if (!result.success) {
      return res.status(400).json(result);
    }
    
    res.json(result);
  } catch (error) {
    console.error('Error getting profile analytics:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching profile analytics',
      error: error.message
    });
  }
});

// POST /api/profile/view - Increment profile views (can be called by others viewing profile)
router.post('/view/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    
    const result = await profileService.incrementProfileViews(userId);
    
    res.json(result);
  } catch (error) {
    console.error('Error incrementing profile views:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating profile views',
      error: error.message
    });
  }
});

// ===== PROFILE EXPORT/SHARING ROUTES =====

// GET /api/profile/summary - Get profile summary for export
router.get('/summary', auth, async (req, res) => {
  try {
    const result = await profileService.generateProfileSummary(req.user.userId);
    
    if (!result.success) {
      return res.status(400).json(result);
    }
    
    res.json(result);
  } catch (error) {
    console.error('Error generating profile summary:', error);
    res.status(500).json({
      success: false,
      message: 'Error generating profile summary',
      error: error.message
    });
  }
});

// GET /api/profile/export/json - Export profile as JSON
router.get('/export/json', auth, async (req, res) => {
  try {
    const profileResult = await profileService.getUserProfile(req.user.userId);
    
    if (!profileResult.success) {
      return res.status(400).json(profileResult);
    }
    
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Content-Disposition', 'attachment; filename="profile.json"');
    res.json({
      exportDate: new Date().toISOString(),
      profile: profileResult.data
    });
  } catch (error) {
    console.error('Error exporting profile:', error);
    res.status(500).json({
      success: false,
      message: 'Error exporting profile',
      error: error.message
    });
  }
});

// ===== PROFILE SEARCH ROUTES =====

// GET /api/profile/search - Search profiles (for networking/recruiting)
router.get('/search', auth, async (req, res) => {
  try {
    const searchCriteria = {
      location: req.query.location,
      skills: req.query.skills ? req.query.skills.split(',') : undefined,
      roles: req.query.roles ? req.query.roles.split(',') : undefined,
      experience: req.query.experience,
      education: req.query.education,
      availability: req.query.availability,
      page: parseInt(req.query.page) || 1,
      limit: parseInt(req.query.limit) || 20
    };
    
    const result = await profileService.searchProfiles(searchCriteria);
    
    if (!result.success) {
      return res.status(400).json(result);
    }
    
    res.json(result);
  } catch (error) {
    console.error('Error searching profiles:', error);
    res.status(500).json({
      success: false,
      message: 'Error searching profiles',
      error: error.message
    });
  }
});

// ===== PROFILE TEMPLATES/HELPERS =====

// GET /api/profile/templates/education - Get education degree options
router.get('/templates/education', (req, res) => {
  const degrees = [
    '10th Grade',
    '12th Grade',
    'Diploma',
    "Bachelor's",
    "Master's",
    'PhD',
    'Professional Certification',
    'Other'
  ];
  
  const fields = [
    'Computer Science',
    'Information Technology',
    'Electronics & Communication',
    'Mechanical Engineering',
    'Civil Engineering',
    'Business Administration',
    'Commerce',
    'Economics',
    'Mathematics',
    'Physics',
    'Chemistry',
    'Biology',
    'Medicine',
    'Nursing',
    'Arts',
    'Literature',
    'Psychology',
    'Other'
  ];
  
  res.json({
    success: true,
    data: {
      degrees,
      fields
    }
  });
});

// GET /api/profile/templates/experience - Get experience templates
router.get('/templates/experience', (req, res) => {
  const industries = [
    'Information Technology',
    'Healthcare',
    'Finance & Banking',
    'Education',
    'Manufacturing',
    'Retail',
    'Consulting',
    'Government',
    'Non-profit',
    'Startup',
    'Other'
  ];
  
  const employmentTypes = [
    'Full-time',
    'Part-time',
    'Contract',
    'Freelance',
    'Internship'
  ];
  
  res.json({
    success: true,
    data: {
      industries,
      employmentTypes
    }
  });
});

// GET /api/profile/templates/career - Get career preferences templates
router.get('/templates/career', (req, res) => {
  const roles = [
    'Software Developer',
    'Data Scientist',
    'Product Manager',
    'Business Analyst',
    'UI/UX Designer',
    'Marketing Manager',
    'Sales Representative',
    'Project Manager',
    'HR Specialist',
    'Financial Analyst',
    'Operations Manager',
    'Customer Success Manager',
    'DevOps Engineer',
    'Quality Assurance',
    'Research Analyst',
    'Other'
  ];
  
  const industries = [
    'Technology',
    'Healthcare',
    'Finance',
    'Education',
    'E-commerce',
    'Media & Entertainment',
    'Automotive',
    'Real Estate',
    'Travel & Tourism',
    'Food & Beverage',
    'Other'
  ];
  
  const companySizes = [
    'Startup (1-50)',
    'Small (51-200)',
    'Medium (201-1000)',
    'Large (1000+)',
    'No Preference'
  ];
  
  res.json({
    success: true,
    data: {
      roles,
      industries,
      companySizes
    }
  });
});

module.exports = router;

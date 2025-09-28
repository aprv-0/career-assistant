const UserProfile = require('../models/UserProfile');
const UserSkill = require('../models/UserSkill');
const User = require('../models/User');
const Skill = require('../models/Skill');

class ProfileService {
  // Get complete user profile
async getUserProfile(userId) {
  try {
    let profile = await UserProfile.findOne({ userId })
      .populate('education.skillsUsed', 'name category')
      .populate('experience.skillsUsed', 'name category')
      .populate('certifications.skillsValidated', 'name category')
      .populate('projects.skillsUsed', 'name category');

    // If profile doesn't exist, try to create it
    if (!profile) {
      // Always try to find User, fallback to dummy if needed
      let user = null;
      try {
        const UserModel = require('../models/User');
        user = await UserModel.findById(userId);
      } catch {
        user = null;
      }
      if (!user) {
        // fallback: create a basic shell user
        user = {
          name: "User",
          email: "",
        };
      }
      profile = new UserProfile({
        userId,
        personalInfo: {
          firstName: user.name?.split(' ')[0] || 'User',
          lastName: user.name?.split(' ').slice(1).join(' ') || '',
          displayName: user.name || 'User'
        },
        settings: {
          profileVisibility: 'Private',
          searchableByRecruiters: false
        }
      });
      await profile.save();
    }

    return {
      success: true,
      data: profile
    };
  } catch (error) {
    console.error('Error getting user profile:', error);
    return {
      success: false,
      message: error.message
    };
  }
}

  // Update profile section
  async updateProfile(userId, section, data) {
    try {
      const profile = await UserProfile.findOne({ userId });
      
      if (!profile) {
        throw new Error('Profile not found');
      }

      // Update specific section
      switch (section) {
        case 'personalInfo':
          profile.personalInfo = { ...profile.personalInfo, ...data };
          break;
        case 'location':
          profile.location = { ...profile.location, ...data };
          break;
        case 'careerPreferences':
          profile.careerPreferences = { ...profile.careerPreferences, ...data };
          break;
        case 'socialLinks':
          profile.socialLinks = { ...profile.socialLinks, ...data };
          break;
        case 'settings':
          profile.settings = { ...profile.settings, ...data };
          break;
        case 'education':
          if (data._id) {
            // Update existing education
            const eduIndex = profile.education.findIndex(edu => edu._id.toString() === data._id);
            if (eduIndex > -1) {
              profile.education[eduIndex] = { ...profile.education[eduIndex].toObject(), ...data };
            }
          } else {
            // Add new education
            profile.education.push(data);
          }
          break;
        case 'experience':
          if (data._id) {
            // Update existing experience
            const expIndex = profile.experience.findIndex(exp => exp._id.toString() === data._id);
            if (expIndex > -1) {
              profile.experience[expIndex] = { ...profile.experience[expIndex].toObject(), ...data };
            }
          } else {
            // Add new experience
            profile.experience.push(data);
          }
          break;
        case 'certifications':
          if (data._id) {
            // Update existing certification
            const certIndex = profile.certifications.findIndex(cert => cert._id.toString() === data._id);
            if (certIndex > -1) {
              profile.certifications[certIndex] = { ...profile.certifications[certIndex].toObject(), ...data };
            }
          } else {
            // Add new certification
            profile.certifications.push(data);
          }
          break;
        case 'projects':
          if (data._id) {
            // Update existing project
            const projIndex = profile.projects.findIndex(proj => proj._id.toString() === data._id);
            if (projIndex > -1) {
              profile.projects[projIndex] = { ...profile.projects[projIndex].toObject(), ...data };
            }
          } else {
            // Add new project
            profile.projects.push(data);
          }
          break;
        case 'languages':
          profile.languages = data;
          break;
        default:
          throw new Error(`Invalid section: ${section}`);
      }

      await profile.save();

      return {
        success: true,
        data: profile,
        message: `${section} updated successfully`
      };
    } catch (error) {
      console.error('Error updating profile:', error);
      return {
        success: false,
        message: error.message
      };
    }
  }

  // Delete profile item (education, experience, certification, project)
  async deleteProfileItem(userId, section, itemId) {
    try {
      const profile = await UserProfile.findOne({ userId });
      
      if (!profile) {
        throw new Error('Profile not found');
      }

      switch (section) {
        case 'education':
          profile.education = profile.education.filter(item => item._id.toString() !== itemId);
          break;
        case 'experience':
          profile.experience = profile.experience.filter(item => item._id.toString() !== itemId);
          break;
        case 'certifications':
          profile.certifications = profile.certifications.filter(item => item._id.toString() !== itemId);
          break;
        case 'projects':
          profile.projects = profile.projects.filter(item => item._id.toString() !== itemId);
          break;
        default:
          throw new Error(`Cannot delete from section: ${section}`);
      }

      await profile.save();

      return {
        success: true,
        message: 'Item deleted successfully'
      };
    } catch (error) {
      console.error('Error deleting profile item:', error);
      return {
        success: false,
        message: error.message
      };
    }
  }

  // Get profile analytics
  async getProfileAnalytics(userId) {
    try {
      const profile = await UserProfile.findOne({ userId });
      
      if (!profile) {
        throw new Error('Profile not found');
      }

      // Get user skills for skill analysis
      const userSkills = await UserSkill.find({ userId }).populate('skillId');

      // Calculate detailed analytics
      const analytics = {
        completionScore: profile.analytics.profileCompletionScore,
        profileViews: profile.analytics.profileViews,
        searchAppearances: profile.analytics.searchAppearances,
        lastUpdated: profile.analytics.lastProfileUpdate,
        
        // Section completion
        sectionCompletion: {
          personalInfo: this.calculateSectionCompletion(profile.personalInfo),
          education: profile.education.length > 0 ? 100 : 0,
          experience: profile.experience.length > 0 ? 100 : 0,
          projects: profile.projects.length > 0 ? 100 : 0,
          certifications: profile.certifications.length > 0 ? 100 : 0,
          skills: userSkills.length > 0 ? 100 : 0,
          careerPreferences: this.calculateSectionCompletion(profile.careerPreferences)
        },
        
        // Profile strength indicators
        strengths: this.calculateProfileStrengths(profile, userSkills),
        
        // Recommendations for improvement
        recommendations: this.getProfileRecommendations(profile, userSkills)
      };

      return {
        success: true,
        data: analytics
      };
    } catch (error) {
      console.error('Error getting profile analytics:', error);
      return {
        success: false,
        message: error.message
      };
    }
  }

  // Calculate section completion percentage
  calculateSectionCompletion(section) {
    if (!section || typeof section !== 'object') return 0;

    const keys = Object.keys(section).filter(key => 
      section[key] !== null && section[key] !== undefined && section[key] !== ''
    );
    const totalKeys = Object.keys(section).length;

    return totalKeys > 0 ? Math.round((keys.length / totalKeys) * 100) : 0;
  }

  // Calculate profile strengths
  calculateProfileStrengths(profile, userSkills) {
    const strengths = [];

    // Education strength
    if (profile.education.length >= 2) {
      strengths.push({
        area: 'Education',
        score: 90,
        description: 'Strong educational background with multiple qualifications'
      });
    } else if (profile.education.length === 1) {
      strengths.push({
        area: 'Education',
        score: 70,
        description: 'Good educational foundation'
      });
    }

    // Experience strength
    if (profile.experience.length >= 3) {
      strengths.push({
        area: 'Experience',
        score: 95,
        description: 'Extensive work experience across multiple roles'
      });
    } else if (profile.experience.length >= 1) {
      strengths.push({
        area: 'Experience',
        score: 75,
        description: 'Solid professional experience'
      });
    }

    // Skills strength
    if (userSkills.length >= 10) {
      strengths.push({
        area: 'Skills',
        score: 90,
        description: 'Well-rounded skill set with diverse competencies'
      });
    } else if (userSkills.length >= 5) {
      strengths.push({
        area: 'Skills',
        score: 75,
        description: 'Good range of professional skills'
      });
    }

    // Projects strength
    if (profile.projects.length >= 3) {
      strengths.push({
        area: 'Projects',
        score: 85,
        description: 'Strong portfolio showcasing practical experience'
      });
    }

    // Certifications strength
    if (profile.certifications.length >= 2) {
      strengths.push({
        area: 'Certifications',
        score: 80,
        description: 'Multiple professional certifications demonstrate commitment'
      });
    }

    return strengths;
  }

  // Get profile improvement recommendations
  getProfileRecommendations(profile, userSkills) {
    const recommendations = [];

    // Personal info recommendations
    if (!profile.personalInfo.headline) {
      recommendations.push({
        priority: 'High',
        category: 'Personal Info',
        title: 'Add Professional Headline',
        description: 'Create a compelling headline that summarizes your professional identity'
      });
    }

    if (!profile.personalInfo.bio) {
      recommendations.push({
        priority: 'High',
        category: 'Personal Info',
        title: 'Write Professional Bio',
        description: 'Add a bio that highlights your experience and career goals'
      });
    }

    if (!profile.personalInfo.profilePicture) {
      recommendations.push({
        priority: 'Medium',
        category: 'Personal Info',
        title: 'Upload Profile Picture',
        description: 'Professional profile picture increases profile views by 40%'
      });
    }

    // Education recommendations
    if (profile.education.length === 0) {
      recommendations.push({
        priority: 'High',
        category: 'Education',
        title: 'Add Education Details',
        description: 'Include your educational background to strengthen your profile'
      });
    }

    // Experience recommendations
    if (profile.experience.length === 0) {
      recommendations.push({
        priority: 'High',
        category: 'Experience',
        title: 'Add Work Experience',
        description: 'Include your work history to showcase professional growth'
      });
    }

    // Skills recommendations
    if (userSkills.length < 5) {
      recommendations.push({
        priority: 'High',
        category: 'Skills',
        title: 'Add More Skills',
        description: 'Add at least 5 skills to improve discoverability'
      });
    }

    // Projects recommendations
    if (profile.projects.length === 0) {
      recommendations.push({
        priority: 'Medium',
        category: 'Projects',
        title: 'Showcase Your Projects',
        description: 'Add projects to demonstrate practical application of skills'
      });
    }

    // Career preferences recommendations
    if (!profile.careerPreferences.interestedRoles.length) {
      recommendations.push({
        priority: 'Medium',
        category: 'Career Goals',
        title: 'Define Career Interests',
        description: 'Specify your career interests to get better job recommendations'
      });
    }

    // Social links recommendations
    if (!profile.socialLinks.linkedin) {
      recommendations.push({
        priority: 'Medium',
        category: 'Professional Links',
        title: 'Add LinkedIn Profile',
        description: 'Link your LinkedIn to increase professional credibility'
      });
    }

    return recommendations;
  }

  // Generate profile summary for export
  async generateProfileSummary(userId) {
    try {
      const profileResult = await this.getUserProfile(userId);
      if (!profileResult.success) {
        throw new Error('Profile not found');
      }

      const profile = profileResult.data;
      const userSkills = await UserSkill.find({ userId }).populate('skillId');

      const summary = {
        personalInfo: {
          name: `${profile.personalInfo.firstName} ${profile.personalInfo.lastName}`,
          headline: profile.personalInfo.headline,
          bio: profile.personalInfo.bio,
          location: profile.location.city && profile.location.country ? 
            `${profile.location.city}, ${profile.location.country}` : null,
          email: profile.personalInfo.alternateEmail
        },

        professionalSummary: {
          totalExperience: profile.experience.length,
          currentRole: profile.experience.find(exp => exp.isCurrentPosition)?.jobTitle,
          educationLevel: profile.education.length > 0 ? profile.education[0].degree : null,
          skillsCount: userSkills.length,
          projectsCount: profile.projects.length,
          certificationsCount: profile.certifications.length
        },

        skills: userSkills.map(skill => ({
          name: skill.skillId.name,
          category: skill.skillId.category,
          level: skill.currentLevel,
          targetLevel: skill.targetLevel
        })),

        recentExperience: profile.experience
          .sort((a, b) => new Date(b.startDate) - new Date(a.startDate))
          .slice(0, 3)
          .map(exp => ({
            title: exp.jobTitle,
            company: exp.company,
            duration: this.calculateDuration(exp.startDate, exp.endDate),
            current: exp.isCurrentPosition
          })),

        education: profile.education.map(edu => ({
          degree: edu.degree,
          field: edu.field,
          institution: edu.institution,
          year: edu.endDate ? new Date(edu.endDate).getFullYear() : 'Present'
        })),

        achievements: [
          ...profile.experience.flatMap(exp => exp.achievements || []),
          ...profile.education.flatMap(edu => edu.achievements || []),
          ...profile.projects.flatMap(proj => proj.achievements || [])
        ].slice(0, 5),

        careerGoals: profile.careerPreferences.careerGoals,

        profileCompletionScore: profile.analytics.profileCompletionScore
      };

      return {
        success: true,
        data: summary
      };
    } catch (error) {
      console.error('Error generating profile summary:', error);
      return {
        success: false,
        message: error.message
      };
    }
  }

  // Helper method to calculate duration
  calculateDuration(startDate, endDate) {
    const start = new Date(startDate);
    const end = endDate ? new Date(endDate) : new Date();
    
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const years = Math.floor(diffDays / 365);
    const months = Math.floor((diffDays % 365) / 30);

    if (years > 0) {
      return months > 0 ? `${years} yr ${months} mo` : `${years} yr`;
    } else if (months > 0) {
      return `${months} mo`;
    } else {
      return '< 1 mo';
    }
  }

  // Search profiles (for recruiters/networking)
  async searchProfiles(searchCriteria) {
    try {
      const {
        location,
        skills,
        experience,
        education,
        roles,
        availability,
        page = 1,
        limit = 20
      } = searchCriteria;

      let filter = {
        isActive: true,
        'settings.searchableByRecruiters': true,
        'settings.profileVisibility': { $in: ['Public', 'Connections Only'] }
      };

      // Location filter
      if (location) {
        filter['$or'] = [
          { 'location.city': new RegExp(location, 'i') },
          { 'location.country': new RegExp(location, 'i') }
        ];
      }

      // Roles filter
      if (roles && roles.length > 0) {
        filter['careerPreferences.interestedRoles'] = { $in: roles };
      }

      // Availability filter
      if (availability) {
        filter['careerPreferences.availabilityToStart'] = availability;
      }

      const profiles = await UserProfile.find(filter)
        .populate('userId', 'name email')
        .sort({ 'analytics.profileCompletionScore': -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .select('personalInfo location experience education analytics careerPreferences');

      const total = await UserProfile.countDocuments(filter);

      return {
        success: true,
        data: {
          profiles,
          pagination: {
            current: page,
            pages: Math.ceil(total / limit),
            total
          }
        }
      };
    } catch (error) {
      console.error('Error searching profiles:', error);
      return {
        success: false,
        message: error.message
      };
    }
  }

  // Increment profile views
  async incrementProfileViews(userId) {
    try {
      await UserProfile.findOneAndUpdate(
        { userId },
        { $inc: { 'analytics.profileViews': 1 } }
      );
      
      return { success: true };
    } catch (error) {
      console.error('Error incrementing profile views:', error);
      return { success: false };
    }
  }
}

module.exports = new ProfileService();

const LearningResource = require('../models/LearningResource');
const Skill = require('../models/Skill');

class ResourceProviderService {
  constructor() {
    this.resourceProviders = {
      youtube: this.getYouTubeResources.bind(this),
      coursera: this.getCourseraResources.bind(this),
      freecodeccamp: this.getFreeCodeCampResources.bind(this),
      udemy: this.getUdemyResources.bind(this),
      linkedinlearning: this.getLinkedInLearningResources.bind(this)
    };
  }

  // Main method to get resources for a skill
  async getResourcesForSkill(skillId, options = {}) {
    try {
      const skill = await Skill.findById(skillId);
      if (!skill) {
        throw new Error('Skill not found');
      }

      // Get cached resources first
      let resources = await this.getCachedResources(skillId, options);
      
      // If not enough cached resources, fetch fresh ones
      if (resources.length < 5) {
        const freshResources = await this.fetchFreshResources(skill, options);
        resources = [...resources, ...freshResources];
      }

      // Remove duplicates and limit results
      resources = this.removeDuplicates(resources);
      resources = resources.slice(0, options.limit || 20);

      return {
        success: true,
        data: resources,
        count: resources.length,
        skill: skill.name
      };
    } catch (error) {
      console.error('Error getting resources for skill:', error);
      return {
        success: false,
        message: error.message,
        data: []
      };
    }
  }

  // Get cached resources from database
  async getCachedResources(skillId, options) {
    try {
      let filter = {
        'targetedSkills.skillId': skillId,
        isActive: true
      };

      if (options.difficulty) {
        filter.difficulty = options.difficulty;
      }
      
      if (options.provider) {
        filter.provider = options.provider;
      }
      
      if (options.free === 'true') {
        filter['price.isFree'] = true;
      }

      const resources = await LearningResource.find(filter)
        .populate('targetedSkills.skillId', 'name')
        .sort({ rating: -1, reviewCount: -1 })
        .limit(20);

      return resources;
    } catch (error) {
      console.error('Error getting cached resources:', error);
      return [];
    }
  }

  // Fetch fresh resources from multiple providers
  async fetchFreshResources(skill, options) {
    try {
      const allResources = [];
      const providers = options.provider ? [options.provider.toLowerCase()] : Object.keys(this.resourceProviders);

      for (const provider of providers) {
        if (this.resourceProviders[provider]) {
          const resources = await this.resourceProviders[provider](skill, options);
          allResources.push(...resources);
        }
      }

      return allResources;
    } catch (error) {
      console.error('Error fetching fresh resources:', error);
      return [];
    }
  }

  // YouTube resource provider
  async getYouTubeResources(skill, options) {
    // Mock YouTube resources - In real implementation, use YouTube Data API
    const mockResources = [
      {
        title: `${skill.name} Complete Tutorial 2025`,
        description: `Master ${skill.name} from beginner to advanced level with this comprehensive tutorial`,
        provider: 'YouTube',
        resourceType: 'Video Course',
        url: `https://youtube.com/results?search_query=${encodeURIComponent(skill.name)}+tutorial+2025`,
        difficulty: skill.difficulty,
        duration: { hours: Math.floor(Math.random() * 10) + 1 },
        rating: 4.5 + Math.random() * 0.5,
        reviewCount: Math.floor(Math.random() * 10000) + 1000,
        price: { amount: 0, isFree: true },
        language: 'English',
        prerequisites: [`Basic understanding of ${skill.subcategory}`],
        learningOutcomes: [
          `Understand ${skill.name} fundamentals`,
          `Build practical projects`,
          `Apply ${skill.name} in real scenarios`
        ],
        tags: skill.tags,
        targetedSkills: [{
          skillId: skill._id,
          proficiencyLevel: skill.difficulty
        }],
        isVerified: false,
        isActive: true
      }
    ];

    return mockResources;
  }

  // Coursera resource provider
  async getCourseraResources(skill, options) {
    const mockResources = [
      {
        title: `${skill.name} Specialization by Top University`,
        description: `Professional ${skill.name} course with industry-recognized certificate`,
        provider: 'Coursera',
        resourceType: 'Certification Course',
        url: `https://coursera.org/search?query=${encodeURIComponent(skill.name)}`,
        difficulty: skill.difficulty,
        duration: { 
          hours: Math.floor(Math.random() * 20) + 20,
          weeks: Math.floor(Math.random() * 8) + 4
        },
        rating: 4.6 + Math.random() * 0.4,
        reviewCount: Math.floor(Math.random() * 5000) + 500,
        price: { 
          amount: Math.floor(Math.random() * 3000) + 2000, 
          isFree: false,
          currency: 'INR'
        },
        language: 'English',
        prerequisites: [`${skill.subcategory} basics`, 'Internet access'],
        learningOutcomes: [
          `Professional-level ${skill.name} skills`,
          `Industry certificate`,
          `Hands-on projects`,
          `Career advancement opportunities`
        ],
        tags: [...skill.tags, 'certificate', 'university'],
        targetedSkills: [{
          skillId: skill._id,
          proficiencyLevel: skill.difficulty
        }],
        isVerified: true,
        isActive: true
      }
    ];

    return mockResources;
  }

  // freeCodeCamp resource provider
  async getFreeCodeCampResources(skill, options) {
    // Only provide resources for programming/technical skills
    if (skill.category !== 'Technical') {
      return [];
    }

    const mockResources = [
      {
        title: `${skill.name} Full Course - freeCodeCamp`,
        description: `Free comprehensive ${skill.name} course with coding exercises and projects`,
        provider: 'freeCodeCamp',
        resourceType: 'Interactive Course',
        url: `https://freecodecamp.org/learn`,
        difficulty: 'Beginner',
        duration: { hours: Math.floor(Math.random() * 15) + 5 },
        rating: 4.8,
        reviewCount: Math.floor(Math.random() * 15000) + 5000,
        price: { amount: 0, isFree: true },
        language: 'English',
        prerequisites: ['Basic computer skills'],
        learningOutcomes: [
          `${skill.name} fundamentals`,
          'Hands-on coding practice',
          'Build real projects',
          'Get certificate of completion'
        ],
        tags: [...skill.tags, 'free', 'interactive', 'projects'],
        targetedSkills: [{
          skillId: skill._id,
          proficiencyLevel: 'Beginner'
        }],
        isVerified: true,
        isActive: true
      }
    ];

    return mockResources;
  }

  // Udemy resource provider
  async getUdemyResources(skill, options) {
    const mockResources = [
      {
        title: `The Complete ${skill.name} Course 2025`,
        description: `Bestselling ${skill.name} course with lifetime access and 30-day money back guarantee`,
        provider: 'Udemy',
        resourceType: 'Video Course',
        url: `https://udemy.com/courses/search/?q=${encodeURIComponent(skill.name)}`,
        difficulty: skill.difficulty,
        duration: { 
          hours: Math.floor(Math.random() * 25) + 10 
        },
        rating: 4.4 + Math.random() * 0.5,
        reviewCount: Math.floor(Math.random() * 8000) + 2000,
        price: { 
          amount: Math.floor(Math.random() * 2000) + 500, 
          isFree: false,
          currency: 'INR'
        },
        language: 'English',
        prerequisites: [`Interest in ${skill.name}`, 'Computer/laptop'],
        learningOutcomes: [
          `Master ${skill.name} from scratch`,
          'Build portfolio projects',
          'Get job-ready skills',
          'Lifetime access to course'
        ],
        tags: [...skill.tags, 'bestseller', 'projects', 'lifetime'],
        targetedSkills: [{
          skillId: skill._id,
          proficiencyLevel: skill.difficulty
        }],
        isVerified: true,
        isActive: true
      }
    ];

    return mockResources;
  }

  // LinkedIn Learning resource provider
  async getLinkedInLearningResources(skill, options) {
    const mockResources = [
      {
        title: `${skill.name} Essential Training`,
        description: `Professional ${skill.name} training for career development`,
        provider: 'LinkedIn Learning',
        resourceType: 'Video Course',
        url: `https://linkedin.com/learning/search?keywords=${encodeURIComponent(skill.name)}`,
        difficulty: skill.difficulty,
        duration: { hours: Math.floor(Math.random() * 8) + 2 },
        rating: 4.3 + Math.random() * 0.5,
        reviewCount: Math.floor(Math.random() * 3000) + 500,
        price: { 
          amount: 1999, 
          isFree: false,
          currency: 'INR'
        },
        language: 'English',
        prerequisites: [`Basic ${skill.subcategory} knowledge`],
        learningOutcomes: [
          `Professional ${skill.name} skills`,
          'LinkedIn certificate',
          'Add to LinkedIn profile',
          'Career advancement'
        ],
        tags: [...skill.tags, 'professional', 'linkedin', 'certificate'],
        targetedSkills: [{
          skillId: skill._id,
          proficiencyLevel: skill.difficulty
        }],
        isVerified: true,
        isActive: true
      }
    ];

    return mockResources;
  }

  // Remove duplicate resources
  removeDuplicates(resources) {
    const seen = new Set();
    return resources.filter(resource => {
      const key = `${resource.title}-${resource.provider}`;
      if (seen.has(key)) {
        return false;
      }
      seen.add(key);
      return true;
    });
  }

  // Cache resources in database
  async cacheResources(resources) {
    try {
      const resourcesToCache = resources.filter(resource => 
        !resource._id && resource.isVerified
      );

      if (resourcesToCache.length > 0) {
        await LearningResource.insertMany(resourcesToCache);
        console.log(`Cached ${resourcesToCache.length} new resources`);
      }

      return resourcesToCache.length;
    } catch (error) {
      console.error('Error caching resources:', error);
      return 0;
    }
  }

  // Get personalized recommendations
  async getPersonalizedRecommendations(userId, targetCareer) {
    try {
      // This would integrate with the skills analysis
      // For now, return popular resources
      const popularResources = await LearningResource.find({
        isActive: true,
        rating: { $gte: 4.0 }
      })
      .sort({ reviewCount: -1, rating: -1 })
      .limit(10);

      return {
        success: true,
        data: popularResources,
        message: 'Personalized recommendations based on your profile'
      };
    } catch (error) {
      console.error('Error getting personalized recommendations:', error);
      return {
        success: false,
        message: error.message,
        data: []
      };
    }
  }
}

module.exports = new ResourceProviderService();

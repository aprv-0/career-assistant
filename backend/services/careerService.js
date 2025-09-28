const { CareerRole, CareerPath, UserCareerProgress } = require('../models/CareerPath');

// Sample career data - we'll populate this with comprehensive data
const sampleCareerData = {
  roles: [
    {
      roleId: 'junior-frontend-dev',
      title: 'Junior Frontend Developer',
      category: 'development',
      level: 'entry',
      description: 'Entry-level position focusing on building user interfaces with HTML, CSS, and JavaScript.',
      averageSalary: 450000, // INR per year
      requiredSkills: [
        { skill: 'HTML', proficiency: 'intermediate' },
        { skill: 'CSS', proficiency: 'intermediate' },
        { skill: 'JavaScript', proficiency: 'intermediate' },
        { skill: 'React', proficiency: 'beginner' }
      ],
      preferredSkills: ['TypeScript', 'Sass', 'Git', 'Responsive Design'],
      responsibilities: [
        'Build responsive web components',
        'Implement UI designs',
        'Debug frontend issues',
        'Collaborate with designers and backend developers'
      ],
      careerProgression: {
        nextRoles: ['frontend-dev', 'full-stack-dev'],
        timeToAdvance: 18,
        promotionRequirements: [
          'Master React and state management',
          'Lead a frontend feature project',
          'Mentor new developers'
        ]
      },
      industry: ['Technology', 'Startups', 'E-commerce'],
      remoteAvailable: true
    },
    {
      roleId: 'frontend-dev',
      title: 'Frontend Developer',
      category: 'development',
      level: 'mid',
      description: 'Mid-level developer responsible for complex frontend applications and user experience.',
      averageSalary: 800000,
      requiredSkills: [
        { skill: 'React', proficiency: 'advanced' },
        { skill: 'JavaScript', proficiency: 'advanced' },
        { skill: 'TypeScript', proficiency: 'intermediate' },
        { skill: 'State Management', proficiency: 'intermediate' }
      ],
      preferredSkills: ['Next.js', 'Testing', 'Performance Optimization', 'Accessibility'],
      responsibilities: [
        'Architect frontend applications',
        'Optimize application performance',
        'Lead frontend development projects',
        'Mentor junior developers'
      ],
      careerProgression: {
        nextRoles: ['senior-frontend-dev', 'frontend-architect', 'full-stack-dev'],
        timeToAdvance: 24,
        promotionRequirements: [
          'Demonstrate system design skills',
          'Lead multiple projects successfully',
          'Contribute to technical decisions'
        ]
      },
      industry: ['Technology', 'Finance', 'Healthcare'],
      remoteAvailable: true
    },
    {
      roleId: 'senior-frontend-dev',
      title: 'Senior Frontend Developer',
      category: 'development',
      level: 'senior',
      description: 'Senior role involving technical leadership, architecture decisions, and complex problem solving.',
      averageSalary: 1400000,
      requiredSkills: [
        { skill: 'React', proficiency: 'expert' },
        { skill: 'System Design', proficiency: 'advanced' },
        { skill: 'TypeScript', proficiency: 'advanced' },
        { skill: 'Performance Optimization', proficiency: 'advanced' }
      ],
      preferredSkills: ['Microservices', 'CI/CD', 'Team Leadership', 'Technical Writing'],
      responsibilities: [
        'Design scalable frontend architectures',
        'Lead technical discussions and decisions',
        'Mentor development teams',
        'Drive best practices and standards'
      ],
      careerProgression: {
        nextRoles: ['frontend-architect', 'engineering-manager', 'tech-lead'],
        timeToAdvance: 36,
        promotionRequirements: [
          'Lead large-scale projects',
          'Demonstrate architectural expertise',
          'Build and manage technical teams'
        ]
      },
      industry: ['Technology', 'Finance', 'Enterprise'],
      remoteAvailable: true
    },
    {
      roleId: 'data-analyst',
      title: 'Data Analyst',
      category: 'data',
      level: 'entry',
      description: 'Analyze data to derive business insights and create reports for decision making.',
      averageSalary: 500000,
      requiredSkills: [
        { skill: 'SQL', proficiency: 'intermediate' },
        { skill: 'Excel', proficiency: 'advanced' },
        { skill: 'Python', proficiency: 'beginner' },
        { skill: 'Statistics', proficiency: 'intermediate' }
      ],
      preferredSkills: ['Tableau', 'Power BI', 'R', 'Data Visualization'],
      responsibilities: [
        'Collect and analyze business data',
        'Create reports and dashboards',
        'Identify trends and patterns',
        'Support data-driven decision making'
      ],
      careerProgression: {
        nextRoles: ['data-scientist', 'business-analyst'],
        timeToAdvance: 20,
        promotionRequirements: [
          'Master advanced analytics tools',
          'Lead data analysis projects',
          'Develop business intelligence solutions'
        ]
      },
      industry: ['Technology', 'Finance', 'Healthcare', 'Retail'],
      remoteAvailable: true
    },
    {
      roleId: 'data-scientist',
      title: 'Data Scientist',
      category: 'data',
      level: 'mid',
      description: 'Use machine learning and statistical methods to solve complex business problems.',
      averageSalary: 1200000,
      requiredSkills: [
        { skill: 'Python', proficiency: 'advanced' },
        { skill: 'Machine Learning', proficiency: 'intermediate' },
        { skill: 'Statistics', proficiency: 'advanced' },
        { skill: 'SQL', proficiency: 'advanced' }
      ],
      preferredSkills: ['TensorFlow', 'PyTorch', 'Cloud Platforms', 'Big Data'],
      responsibilities: [
        'Build predictive models',
        'Design and run experiments',
        'Communicate insights to stakeholders',
        'Deploy machine learning solutions'
      ],
      careerProgression: {
        nextRoles: ['senior-data-scientist', 'ml-engineer', 'data-science-manager'],
        timeToAdvance: 30,
        promotionRequirements: [
          'Lead ML projects end-to-end',
          'Demonstrate business impact',
          'Mentor junior team members'
        ]
      },
      industry: ['Technology', 'Finance', 'Healthcare', 'AI Companies'],
      remoteAvailable: true
    }
  ],
  paths: [
    {
      pathId: 'frontend-development-path',
      title: 'Frontend Development Career Path',
      description: 'Complete journey from junior to senior frontend developer with modern web technologies.',
      category: 'development',
      roles: [
        { roleId: 'junior-frontend-dev', order: 1, estimatedTime: 0 },
        { roleId: 'frontend-dev', order: 2, estimatedTime: 18 },
        { roleId: 'senior-frontend-dev', order: 3, estimatedTime: 42 }
      ],
      totalDuration: 78, // months
      difficulty: 'moderate',
      popularity: 95
    },
    {
      pathId: 'data-science-path',
      title: 'Data Science Career Path',
      description: 'Transform from data analyst to data scientist with machine learning expertise.',
      category: 'data',
      roles: [
        { roleId: 'data-analyst', order: 1, estimatedTime: 0 },
        { roleId: 'data-scientist', order: 2, estimatedTime: 20 }
      ],
      totalDuration: 50,
      difficulty: 'challenging',
      popularity: 88
    }
  ]
};

// Initialize career data in database
async function initializeCareerData() {
  try {
    // Check if data already exists
    const existingRoles = await CareerRole.countDocuments();
    if (existingRoles > 0) {
      console.log('Career data already initialized');
      return;
    }

    // Insert sample roles
    await CareerRole.insertMany(sampleCareerData.roles);
    console.log(`Inserted ${sampleCareerData.roles.length} career roles`);

    // Insert sample paths
    await CareerPath.insertMany(sampleCareerData.paths);
    console.log(`Inserted ${sampleCareerData.paths.length} career paths`);

  } catch (error) {
    console.error('Error initializing career data:', error);
  }
}

// Get all career roles
async function getAllRoles(filters = {}) {
  try {
    const query = {};
    
    if (filters.category) query.category = filters.category;
    if (filters.level) query.level = filters.level;
    if (filters.remoteAvailable) query.remoteAvailable = filters.remoteAvailable === 'true';

    const roles = await CareerRole.find(query).sort({ level: 1, averageSalary: 1 });
    return roles;
  } catch (error) {
    console.error('Error fetching roles:', error);
    throw error;
  }
}

// Get all career paths
async function getAllPaths(filters = {}) {
  try {
    const query = {};
    
    if (filters.category) query.category = filters.category;
    if (filters.difficulty) query.difficulty = filters.difficulty;

    const paths = await CareerPath.find(query).sort({ popularity: -1 });
    return paths;
  } catch (error) {
    console.error('Error fetching paths:', error);
    throw error;
  }
}

// Get role by ID
async function getRoleById(roleId) {
  try {
    return await CareerRole.findOne({ roleId });
  } catch (error) {
    console.error('Error fetching role:', error);
    throw error;
  }
}

// Get career recommendations based on user skills
async function getCareerRecommendations(userSkills = []) {
  try {
    const allRoles = await CareerRole.find();
    
    // Calculate match scores for each role
    const recommendations = allRoles.map(role => {
      let matchScore = 0;
      let totalSkills = role.requiredSkills.length;
      
      if (totalSkills === 0) return { role, matchScore: 0 };
      
      role.requiredSkills.forEach(reqSkill => {
        const userSkill = userSkills.find(s => 
          s.toLowerCase().includes(reqSkill.skill.toLowerCase()) ||
          reqSkill.skill.toLowerCase().includes(s.toLowerCase())
        );
        if (userSkill) matchScore++;
      });
      
      matchScore = (matchScore / totalSkills) * 100;
      return { role, matchScore: Math.round(matchScore) };
    });
    
    // Return top 5 recommendations
    return recommendations
      .sort((a, b) => b.matchScore - a.matchScore)
      .slice(0, 5);
      
  } catch (error) {
    console.error('Error generating recommendations:', error);
    throw error;
  }
}

// Analyze skills gap for a specific role
async function analyzeSkillsGap(roleId, userSkills = []) {
  try {
    const role = await getRoleById(roleId);
    if (!role) throw new Error('Role not found');
    
    const skillsAnalysis = {
      roleTitle: role.title,
      matchingSkills: [],
      missingSkills: [],
      additionalSkills: [],
      overallMatch: 0
    };
    
    // Find matching and missing skills
    role.requiredSkills.forEach(reqSkill => {
      const hasSkill = userSkills.some(userSkill => 
        userSkill.toLowerCase().includes(reqSkill.skill.toLowerCase()) ||
        reqSkill.skill.toLowerCase().includes(userSkill.toLowerCase())
      );
      
      if (hasSkill) {
        skillsAnalysis.matchingSkills.push(reqSkill);
      } else {
        skillsAnalysis.missingSkills.push(reqSkill);
      }
    });
    
    // Find additional skills user has
    userSkills.forEach(userSkill => {
      const isRequired = role.requiredSkills.some(reqSkill => 
        reqSkill.skill.toLowerCase().includes(userSkill.toLowerCase())
      );
      const isPreferred = role.preferredSkills.some(prefSkill => 
        prefSkill.toLowerCase().includes(userSkill.toLowerCase())
      );
      
      if (!isRequired && !isPreferred) {
        skillsAnalysis.additionalSkills.push(userSkill);
      }
    });
    
    // Calculate overall match percentage
    const totalRequired = role.requiredSkills.length;
    const matched = skillsAnalysis.matchingSkills.length;
    skillsAnalysis.overallMatch = totalRequired > 0 ? Math.round((matched / totalRequired) * 100) : 0;
    
    return skillsAnalysis;
    
  } catch (error) {
    console.error('Error analyzing skills gap:', error);
    throw error;
  }
}

module.exports = {
  initializeCareerData,
  getAllRoles,
  getAllPaths,
  getRoleById,
  getCareerRecommendations,
  analyzeSkillsGap,
  CareerRole,
  CareerPath,
  UserCareerProgress
};

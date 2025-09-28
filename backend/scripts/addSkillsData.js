const mongoose = require('mongoose');
const Skill = require('../models/Skill');
const LearningResource = require('../models/LearningResource');
require('dotenv').config();

const sampleSkills = [
  {
    name: 'JavaScript',
    category: 'Technical',
    subcategory: 'Programming Language',
    description: 'Dynamic programming language for web development',
    difficulty: 'Intermediate',
    marketDemand: 'High',
    averageSalaryImpact: 15000,
    learningTimeEstimate: 60,
    tags: ['programming', 'web development', 'frontend', 'backend']
  },
  {
    name: 'Python',
    category: 'Technical',
    subcategory: 'Programming Language',
    description: 'Versatile programming language for data science and web development',
    difficulty: 'Beginner',
    marketDemand: 'High',
    averageSalaryImpact: 20000,
    learningTimeEstimate: 50,
    tags: ['programming', 'data science', 'AI', 'machine learning']
  },
  {
    name: 'Communication Skills',
    category: 'Soft Skills',
    subcategory: 'Interpersonal',
    description: 'Ability to convey information effectively',
    difficulty: 'Intermediate',
    marketDemand: 'High',
    averageSalaryImpact: 10000,
    learningTimeEstimate: 30,
    tags: ['communication', 'interpersonal', 'leadership']
  },
  {
    name: 'Data Analysis',
    category: 'Technical',
    subcategory: 'Data Science',
    description: 'Analyzing and interpreting complex datasets',
    difficulty: 'Advanced',
    marketDemand: 'High',
    averageSalaryImpact: 25000,
    learningTimeEstimate: 80,
    tags: ['data', 'analytics', 'statistics', 'excel']
  },
  {
    name: 'Project Management',
    category: 'Business',
    subcategory: 'Management',
    description: 'Planning, executing, and closing projects effectively',
    difficulty: 'Intermediate',
    marketDemand: 'High',
    averageSalaryImpact: 18000,
    learningTimeEstimate: 40,
    tags: ['management', 'planning', 'leadership', 'agile']
  },
  {
    name: 'React',
    category: 'Technical',
    subcategory: 'Framework',
    description: 'JavaScript library for building user interfaces',
    difficulty: 'Intermediate',
    marketDemand: 'High',
    averageSalaryImpact: 18000,
    learningTimeEstimate: 45,
    tags: ['react', 'javascript', 'frontend', 'web development']
  },
  {
    name: 'Node.js',
    category: 'Technical',
    subcategory: 'Backend Technology',
    description: 'JavaScript runtime for server-side development',
    difficulty: 'Intermediate',
    marketDemand: 'High',
    averageSalaryImpact: 16000,
    learningTimeEstimate: 40,
    tags: ['nodejs', 'backend', 'javascript', 'server']
  },
  {
    name: 'Leadership',
    category: 'Leadership',
    subcategory: 'Management',
    description: 'Ability to guide and inspire teams',
    difficulty: 'Advanced',
    marketDemand: 'High',
    averageSalaryImpact: 30000,
    learningTimeEstimate: 100,
    tags: ['leadership', 'management', 'team', 'motivation']
  },
  {
    name: 'SQL',
    category: 'Technical',
    subcategory: 'Database',
    description: 'Query language for managing databases',
    difficulty: 'Intermediate',
    marketDemand: 'High',
    averageSalaryImpact: 12000,
    learningTimeEstimate: 35,
    tags: ['sql', 'database', 'data', 'queries']
  },
  {
    name: 'Digital Marketing',
    category: 'Business',
    subcategory: 'Marketing',
    description: 'Online marketing strategies and techniques',
    difficulty: 'Intermediate',
    marketDemand: 'High',
    averageSalaryImpact: 14000,
    learningTimeEstimate: 50,
    tags: ['marketing', 'digital', 'social media', 'seo']
  }
];

async function addSkillsData() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB...');
    
    // Clear existing skills
    await Skill.deleteMany({});
    console.log('Cleared existing skills...');
    
    // Insert new skills
    const createdSkills = await Skill.insertMany(sampleSkills);
    console.log(`Added ${createdSkills.length} skills to database`);
    
    // Create some sample resources
    const sampleResources = [
      {
        title: 'JavaScript Crash Course For Beginners',
        description: 'Complete JavaScript tutorial for beginners',
        provider: 'YouTube',
        resourceType: 'Video Course',
        url: 'https://youtube.com/watch?v=hdI2bqOjy3c',
        difficulty: 'Beginner',
        duration: { hours: 1.5 },
        rating: 4.8,
        reviewCount: 50000,
        price: { amount: 0, isFree: true },
        prerequisites: ['Basic HTML knowledge'],
        learningOutcomes: ['Variables and data types', 'Functions', 'DOM manipulation'],
        tags: ['javascript', 'programming', 'web development'],
        targetedSkills: [{ skillId: createdSkills.find(s => s.name === 'JavaScript')._id, proficiencyLevel: 'Beginner' }]
      },
      {
        title: 'Python for Everybody Specialization',
        description: 'Comprehensive Python course series',
        provider: 'Coursera',
        resourceType: 'Interactive Course',
        url: 'https://coursera.org/specializations/python',
        difficulty: 'Beginner',
        duration: { hours: 40, weeks: 8 },
        rating: 4.7,
        reviewCount: 25000,
        price: { amount: 2999, isFree: false },
        prerequisites: ['No prior programming experience'],
        learningOutcomes: ['Python syntax', 'Data structures', 'Web scraping'],
        tags: ['python', 'programming', 'data science'],
        targetedSkills: [{ skillId: createdSkills.find(s => s.name === 'Python')._id, proficiencyLevel: 'Beginner' }]
      },
      {
        title: 'Effective Communication Skills',
        description: 'Master the art of clear and persuasive communication',
        provider: 'LinkedIn Learning',
        resourceType: 'Video Course',
        url: 'https://linkedin.com/learning/effective-communication',
        difficulty: 'Intermediate',
        duration: { hours: 2 },
        rating: 4.6,
        reviewCount: 8000,
        price: { amount: 1499, isFree: false },
        prerequisites: ['Basic workplace experience'],
        learningOutcomes: ['Active listening', 'Presentation skills', 'Written communication'],
        tags: ['communication', 'soft skills', 'leadership'],
        targetedSkills: [{ skillId: createdSkills.find(s => s.name === 'Communication Skills')._id, proficiencyLevel: 'Intermediate' }]
      }
    ];
    
    await LearningResource.insertMany(sampleResources);
    console.log(`Added ${sampleResources.length} learning resources`);
    
    console.log('✅ Skills data added successfully!');
    mongoose.connection.close();
  } catch (error) {
    console.error('❌ Error adding skills data:', error);
    mongoose.connection.close();
  }
}

addSkillsData();

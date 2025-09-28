const mongoose = require('mongoose');
const Skill = require('../models/Skill');
const LearningResource = require('../models/LearningResource');
require('dotenv').config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected for seeding...');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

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
  }
];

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
    tags: ['javascript', 'programming', 'web development']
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
    tags: ['python', 'programming', 'data science']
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
    tags: ['communication', 'soft skills', 'leadership']
  }
];

const seedData = async () => {
  try {
    // Clear existing data
    await Skill.deleteMany({});
    await LearningResource.deleteMany({});
    
    console.log('Cleared existing skills and resources...');
    
    // Insert skills
    const createdSkills = await Skill.insertMany(sampleSkills);
    console.log(`Created ${createdSkills.length} skills`);
    
    // Update resources with actual skill IDs
    const skillMap = {};
    createdSkills.forEach(skill => {
      skillMap[skill.name] = skill._id;
    });
    
    // Add targetedSkills to resources
    sampleResources[0].targetedSkills = [{ skillId: skillMap['JavaScript'], proficiencyLevel: 'Beginner' }];
    sampleResources[1].targetedSkills = [{ skillId: skillMap['Python'], proficiencyLevel: 'Beginner' }];
    sampleResources[2].targetedSkills = [{ skillId: skillMap['Communication Skills'], proficiencyLevel: 'Intermediate' }];
    
    const createdResources = await LearningResource.insertMany(sampleResources);
    console.log(`Created ${createdResources.length} learning resources`);
    
    console.log('Seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

connectDB().then(() => seedData());

const { QuizQuestion, UserQuizResponse, QuizTemplate } = require('../models/CareerQuiz');
const { analyzePersonalityWithAI, generateAICareerRecommendations } = require('./huggingFaceService');
const { CareerRole } = require('../models/CareerPath');
const { v4: uuidv4 } = require('uuid');

// Add this comprehensive career database covering ALL fields for Indian students
const comprehensiveCareerDatabase = [
  // MEDICAL & HEALTHCARE FIELDS
  {
    careerRole: 'doctor-mbbs',
    title: 'Medical Doctor (MBBS)',
    field: 'healthcare',
    description: 'Diagnose and treat patients, work in hospitals or private practice',
    educationPath: '10th → 12th (PCB) → NEET → MBBS → Specialization',
    averageSalary: 800000,
    suitableFor: ['12th-science', 'graduate', 'compassionate', 'analytical'],
    personalityMatch: ['conscientiousness', 'agreeableness', 'openness']
  },
  {
    careerRole: 'nurse',
    title: 'Registered Nurse',
    field: 'healthcare',
    description: 'Provide patient care, assist doctors, work in hospitals and clinics',
    educationPath: '10th → 12th → B.Sc Nursing or Diploma in Nursing',
    averageSalary: 350000,
    suitableFor: ['12th-any', 'caring', 'organized'],
    personalityMatch: ['agreeableness', 'conscientiousness']
  },
  {
    careerRole: 'pharmacist',
    title: 'Pharmacist',
    field: 'healthcare',
    description: 'Dispense medications, provide drug information, work in pharmacies or hospitals',
    educationPath: '10th → 12th (PCM/PCB) → B.Pharm → D.Pharm',
    averageSalary: 400000,
    suitableFor: ['12th-science', 'detail-oriented', 'service-minded'],
    personalityMatch: ['conscientiousness', 'openness']
  },

  // ENGINEERING & TECHNICAL FIELDS  
  {
    careerRole: 'software-engineer',
    title: 'Software Engineer',
    field: 'technology',
    description: 'Design and develop software applications, work in IT companies',
    educationPath: '10th → 12th (PCM) → JEE → B.Tech/B.E. CS/IT',
    averageSalary: 600000,
    suitableFor: ['12th-science', 'logical', 'problem-solver'],
    personalityMatch: ['openness', 'conscientiousness']
  },
  {
    careerRole: 'civil-engineer',
    title: 'Civil Engineer',
    field: 'engineering',
    description: 'Design and supervise construction projects, infrastructure development',
    educationPath: '10th → 12th (PCM) → JEE → B.Tech/B.E. Civil',
    averageSalary: 450000,
    suitableFor: ['12th-science', 'practical', 'leadership'],
    personalityMatch: ['conscientiousness', 'extraversion']
  },
  {
    careerRole: 'mechanical-engineer',
    title: 'Mechanical Engineer',
    field: 'engineering',
    description: 'Design machines and mechanical systems, work in manufacturing',
    educationPath: '10th → 12th (PCM) → JEE → B.Tech/B.E. Mechanical',
    averageSalary: 500000,
    suitableFor: ['12th-science', 'hands-on', 'innovative'],
    personalityMatch: ['openness', 'conscientiousness']
  },

  // BUSINESS & FINANCE
  {
    careerRole: 'ca-chartered-accountant',
    title: 'Chartered Accountant (CA)',
    field: 'finance',
    description: 'Handle accounting, taxation, auditing, financial consulting',
    educationPath: '10th → 12th → CA Foundation → CA Intermediate → CA Final',
    averageSalary: 800000,
    suitableFor: ['12th-commerce', 'detail-oriented', 'analytical'],
    personalityMatch: ['conscientiousness', 'openness']
  },
  {
    careerRole: 'mba-manager',
    title: 'Business Manager (MBA)',
    field: 'business',
    description: 'Manage business operations, lead teams, strategic planning',
    educationPath: '10th → 12th → Graduation → CAT/MAT → MBA',
    averageSalary: 900000,
    suitableFor: ['graduate', 'leadership', 'communication'],
    personalityMatch: ['extraversion', 'openness', 'conscientiousness']
  },
  {
    careerRole: 'banker',
    title: 'Bank Officer',
    field: 'finance',
    description: 'Handle banking operations, customer service, loan processing',
    educationPath: '10th → 12th → Graduation → Bank PO/Clerk Exam',
    averageSalary: 500000,
    suitableFor: ['graduate', 'people-skills', 'organized'],
    personalityMatch: ['agreeableness', 'conscientiousness']
  },

  // EDUCATION & TEACHING
  {
    careerRole: 'school-teacher',
    title: 'School Teacher',
    field: 'education',
    description: 'Teach students, develop curriculum, shape young minds',
    educationPath: '10th → 12th → B.Ed → Teaching Certification',
    averageSalary: 350000,
    suitableFor: ['graduate', 'patient', 'communicative'],
    personalityMatch: ['agreeableness', 'extraversion', 'conscientiousness']
  },
  {
    careerRole: 'professor',
    title: 'College Professor',
    field: 'education',
    description: 'Teach undergraduate/graduate students, conduct research',
    educationPath: '10th → 12th → Graduation → Post-graduation → PhD → NET/SET',
    averageSalary: 600000,
    suitableFor: ['postgraduate', 'research-oriented', 'knowledgeable'],
    personalityMatch: ['openness', 'conscientiousness', 'extraversion']
  },

  // GOVERNMENT & CIVIL SERVICES
  {
    careerRole: 'ias-officer',
    title: 'IAS Officer',
    field: 'government',
    description: 'Administrative services, policy implementation, public service',
    educationPath: '10th → 12th → Graduation → UPSC Civil Services Exam',
    averageSalary: 800000,
    suitableFor: ['graduate', 'leadership', 'service-minded'],
    personalityMatch: ['conscientiousness', 'extraversion', 'agreeableness']
  },
  {
    careerRole: 'police-officer',
    title: 'Police Officer',
    field: 'government',
    description: 'Law enforcement, maintaining public order, crime prevention',
    educationPath: '10th → 12th → Graduation → State Police Exam',
    averageSalary: 450000,
    suitableFor: ['graduate', 'brave', 'disciplined'],
    personalityMatch: ['conscientiousness', 'extraversion']
  },

  // ARTS & CREATIVE FIELDS
  {
    careerRole: 'graphic-designer',
    title: 'Graphic Designer',
    field: 'creative',
    description: 'Create visual designs for print and digital media',
    educationPath: '10th → 12th → B.Des/BFA → Portfolio Development',
    averageSalary: 400000,
    suitableFor: ['12th-any', 'creative', 'artistic'],
    personalityMatch: ['openness', 'extraversion']
  },
  {
    careerRole: 'journalist',
    title: 'Journalist',
    field: 'media',
    description: 'Report news, write articles, work in newspapers/TV/online media',
    educationPath: '10th → 12th → B.A./B.J.M.C → Mass Communication',
    averageSalary: 450000,
    suitableFor: ['graduate', 'curious', 'writing-skills'],
    personalityMatch: ['openness', 'extraversion', 'conscientiousness']
  },

  // SCIENCE & RESEARCH
  {
    careerRole: 'scientist',
    title: 'Research Scientist',
    field: 'science',
    description: 'Conduct research, work in labs, contribute to scientific knowledge',
    educationPath: '10th → 12th (PCM/PCB) → B.Sc → M.Sc → PhD',
    averageSalary: 600000,
    suitableFor: ['postgraduate', 'curious', 'analytical'],
    personalityMatch: ['openness', 'conscientiousness']
  },

  // AGRICULTURE
  {
    careerRole: 'agricultural-engineer',
    title: 'Agricultural Engineer',
    field: 'agriculture',
    description: 'Improve farming techniques, develop agricultural technology',
    educationPath: '10th → 12th (PCM/PCB) → B.Tech Agriculture',
    averageSalary: 400000,
    suitableFor: ['12th-science', 'nature-lover', 'innovative'],
    personalityMatch: ['openness', 'conscientiousness']
  },

  // ENTREPRENEURSHIP
  {
    careerRole: 'entrepreneur',
    title: 'Entrepreneur/Startup Founder',
    field: 'business',
    description: 'Start and run your own business, create innovative solutions',
    educationPath: 'Any educational background + Business Skills + Idea',
    averageSalary: 1000000, // Highly variable
    suitableFor: ['any-level', 'risk-taker', 'innovative', 'leadership'],
    personalityMatch: ['openness', 'extraversion', 'conscientiousness']
  }
];

// Enhanced matching algorithm for Indian students
function matchCareersToIndianStudent(responses, personalityProfile, educationLevel, interests) {
  const careerMatches = [];
  
  comprehensiveCareerDatabase.forEach(career => {
    let matchScore = 0;
    
    // Education level compatibility
    if (career.suitableFor.includes(educationLevel) || career.suitableFor.includes('any-level')) {
      matchScore += 30;
    }
    
    // Personality compatibility
    if (personalityProfile && personalityProfile.traits) {
      personalityProfile.traits.forEach(trait => {
        if (career.personalityMatch && career.personalityMatch.includes(trait.trait.toLowerCase()) && trait.score >= 4) {
          matchScore += 20;
        }
      });
    }
    
    // Interest-based matching from quiz responses
    const interestKeywords = extractInterestKeywords(responses);
    interestKeywords.forEach(keyword => {
      if (career.description.toLowerCase().includes(keyword.toLowerCase()) ||
          career.field.toLowerCase().includes(keyword.toLowerCase())) {
        matchScore += 15;
      }
    });
    
    // Field diversity bonus for comprehensive recommendations
    if (matchScore > 20) { // Lower threshold to get more matches
      careerMatches.push({
        careerRole: career.careerRole,
        title: career.title, // ✅ ENSURE TITLE IS INCLUDED
        description: career.description,
        field: career.field,
        averageSalary: career.averageSalary,
        matchScore: Math.min(100, matchScore),
        reasoning: generateReasoningForIndianCareer(career, personalityProfile, educationLevel)
      });
    }
  });
  
  // Sort by match score and return top 5 with field diversity
  return diversifyCareerRecommendations(careerMatches).slice(0, 5);
}

function extractInterestKeywords(responses) {
  const keywords = [];
  responses.forEach(response => {
    if (response.selectedOption && response.selectedOption.includes('creative')) {
      keywords.push('creative', 'design', 'art');
    }
    if (response.selectedOption && response.selectedOption.includes('analytical')) {
      keywords.push('analytical', 'problem', 'research');
    }
    if (response.selectedOption && response.selectedOption.includes('people')) {
      keywords.push('people', 'social', 'communication');
    }
    if (response.selectedOption && response.selectedOption.includes('technical')) {
      keywords.push('technical', 'engineering', 'technology');
    }
  });
  return [...new Set(keywords)]; // Remove duplicates
}

function generateReasoningForIndianCareer(career, personalityProfile, educationLevel) {
  const reasons = [];
  
  reasons.push(`Your ${educationLevel} background aligns well with the educational requirements`);
  reasons.push(`This career offers good growth opportunities in India with average salary of ₹${(career.averageSalary/100000).toFixed(1)}L`);
  reasons.push(`The field of ${career.field} has strong demand in the current Indian job market`);
  
  if (career.field === 'healthcare') {
    reasons.push('Healthcare is always in demand and provides job security');
  } else if (career.field === 'technology') {
    reasons.push('Technology sector is booming in India with excellent career prospects');
  } else if (career.field === 'government') {
    reasons.push('Government jobs offer stability and social prestige');
  }
  
  return reasons.slice(0, 3);
}

function diversifyCareerRecommendations(matches) {
  const diversified = [];
  const fieldsSeen = new Set();
  
  // First, add the highest match from each field
  matches.sort((a, b) => b.matchScore - a.matchScore);
  
  matches.forEach(match => {
    if (!fieldsSeen.has(match.field)) {
      diversified.push(match);
      fieldsSeen.add(match.field);
    }
  });
  
  // Then add remaining high-scoring matches
  matches.forEach(match => {
    if (!diversified.find(d => d.careerRole === match.careerRole)) {
      diversified.push(match);
    }
  });
  
  return diversified;
}

// Comprehensive quiz questions covering ALL career fields
const sampleQuizQuestions = [
  // EDUCATION LEVEL QUESTION
  {
    questionId: 'education-level',
    question: 'What is your current education level?',
    type: 'multiple-choice',
    category: 'background',
    order: 1,
    options: [
      {
        optionId: 'edu-10th',
        text: 'Just completed 10th standard',
        weight: 1,
        careerAffinities: [
          { career: 'school-teacher', score: 5 },
          { career: 'nurse', score: 6 },
          { career: 'entrepreneur', score: 4 }
        ]
      },
      {
        optionId: 'edu-12th',
        text: 'Completed/Pursuing 12th standard',
        weight: 1,
        careerAffinities: [
          { career: 'software-engineer', score: 7 },
          { career: 'doctor-mbbs', score: 8 },
          { career: 'ca-chartered-accountant', score: 7 }
        ]
      },
      {
        optionId: 'edu-graduate',
        text: 'Graduate (Bachelor\'s degree)',
        weight: 1,
        careerAffinities: [
          { career: 'mba-manager', score: 8 },
          { career: 'ias-officer', score: 9 },
          { career: 'banker', score: 8 }
        ]
      },
      {
        optionId: 'edu-postgraduate',
        text: 'Post-graduate (Master\'s/PhD)',
        weight: 1,
        careerAffinities: [
          { career: 'professor', score: 9 },
          { career: 'scientist', score: 9 },
          { career: 'entrepreneur', score: 7 }
        ]
      }
    ]
  },

  // FIELD INTEREST QUESTION - COMPREHENSIVE
  {
    questionId: 'field-interest',
    question: 'Which field interests you the most?',
    type: 'multiple-choice',
    category: 'interests',
    order: 2,
    options: [
      {
        optionId: 'field-healthcare',
        text: 'Healthcare & Medicine - Helping people stay healthy',
        weight: 1,
        careerAffinities: [
          { career: 'doctor-mbbs', score: 9 },
          { career: 'nurse', score: 8 },
          { career: 'pharmacist', score: 7 }
        ]
      },
      {
        optionId: 'field-technology',
        text: 'Technology & Engineering - Building innovative solutions',
        weight: 1,
        careerAffinities: [
          { career: 'software-engineer', score: 9 },
          { career: 'civil-engineer', score: 8 },
          { career: 'mechanical-engineer', score: 8 }
        ]
      },
      {
        optionId: 'field-business',
        text: 'Business & Finance - Managing money and operations',
        weight: 1,
        careerAffinities: [
          { career: 'ca-chartered-accountant', score: 9 },
          { career: 'mba-manager', score: 8 },
          { career: 'banker', score: 8 }
        ]
      },
      {
        optionId: 'field-education',
        text: 'Education & Teaching - Sharing knowledge and skills',
        weight: 1,
        careerAffinities: [
          { career: 'school-teacher', score: 9 },
          { career: 'professor', score: 8 }
        ]
      },
      {
        optionId: 'field-government',
        text: 'Government & Public Service - Serving the nation',
        weight: 1,
        careerAffinities: [
          { career: 'ias-officer', score: 9 },
          { career: 'police-officer', score: 8 }
        ]
      },
      {
        optionId: 'field-creative',
        text: 'Arts & Creative Fields - Expressing creativity',
        weight: 1,
        careerAffinities: [
          { career: 'graphic-designer', score: 9 },
          { career: 'journalist', score: 7 }
        ]
      }
    ]
  },

  // WORK ENVIRONMENT PREFERENCE - GENERALIZED
  {
    questionId: 'work-environment',
    question: 'What type of work environment appeals to you?',
    type: 'multiple-choice',
    category: 'work-style',
    order: 3,
    options: [
      {
        optionId: 'env-office',
        text: 'Professional office environment with regular hours',
        weight: 1,
        careerAffinities: [
          { career: 'ca-chartered-accountant', score: 8 },
          { career: 'banker', score: 8 },
          { career: 'software-engineer', score: 7 }
        ]
      },
      {
        optionId: 'env-hospital',
        text: 'Hospital/clinic environment helping patients',
        weight: 1,
        careerAffinities: [
          { career: 'doctor-mbbs', score: 9 },
          { career: 'nurse', score: 9 },
          { career: 'pharmacist', score: 6 }
        ]
      },
      {
        optionId: 'env-field',
        text: 'Field work, construction sites, or outdoor environments',
        weight: 1,
        careerAffinities: [
          { career: 'civil-engineer', score: 9 },
          { career: 'agricultural-engineer', score: 8 },
          { career: 'police-officer', score: 7 }
        ]
      },
      {
        optionId: 'env-classroom',
        text: 'Classroom/educational institutions',
        weight: 1,
        careerAffinities: [
          { career: 'school-teacher', score: 9 },
          { career: 'professor', score: 9 }
        ]
      },
      {
        optionId: 'env-flexible',
        text: 'Flexible/entrepreneurial environment',
        weight: 1,
        careerAffinities: [
          { career: 'entrepreneur', score: 9 },
          { career: 'graphic-designer', score: 7 },
          { career: 'journalist', score: 6 }
        ]
      }
    ]
  },

  // PERSONALITY QUESTIONS - GENERALIZED
  {
    questionId: 'personality-001',
    question: 'How do you prefer to work on projects?',
    type: 'multiple-choice',
    category: 'personality',
    order: 4,
    options: [
      {
        optionId: 'opt-001-a',
        text: 'Independently with minimal supervision',
        weight: 1,
        careerAffinities: [
          { career: 'scientist', score: 8 },
          { career: 'doctor-mbbs', score: 7 },
          { career: 'ca-chartered-accountant', score: 7 }
        ]
      },
      {
        optionId: 'opt-001-b', 
        text: 'In small, collaborative teams',
        weight: 1,
        careerAffinities: [
          { career: 'nurse', score: 8 },
          { career: 'school-teacher', score: 8 },
          { career: 'graphic-designer', score: 7 }
        ]
      },
      {
        optionId: 'opt-001-c',
        text: 'Leading and coordinating large teams',
        weight: 1,
        careerAffinities: [
          { career: 'ias-officer', score: 9 },
          { career: 'mba-manager', score: 9 },
          { career: 'professor', score: 8 }
        ]
      },
      {
        optionId: 'opt-001-d',
        text: 'Flexible - depends on the project needs',
        weight: 1,
        careerAffinities: [
          { career: 'entrepreneur', score: 8 },
          { career: 'journalist', score: 7 },
          { career: 'graphic-designer', score: 6 }
        ]
      }
    ]
  },
  
  // INTERESTS QUESTIONS - GENERALIZED
  {
    questionId: 'interests-001',
    question: 'Which type of problems do you find most exciting to solve?',
    type: 'multiple-choice',
    category: 'interests',
    order: 5,
    options: [
      {
        optionId: 'opt-002-a',
        text: 'Helping people and solving human problems',
        weight: 1,
        careerAffinities: [
          { career: 'doctor-mbbs', score: 9 },
          { career: 'nurse', score: 8 },
          { career: 'school-teacher', score: 8 }
        ]
      },
      {
        optionId: 'opt-002-b',
        text: 'Building and creating physical or digital solutions',
        weight: 1,
        careerAffinities: [
          { career: 'software-engineer', score: 8 },
          { career: 'civil-engineer', score: 9 },
          { career: 'mechanical-engineer', score: 8 }
        ]
      },
      {
        optionId: 'opt-002-c',
        text: 'Analyzing data and finding patterns',
        weight: 1,
        careerAffinities: [
          { career: 'scientist', score: 9 },
          { career: 'ca-chartered-accountant', score: 8 },
          { career: 'banker', score: 7 }
        ]
      },
      {
        optionId: 'opt-002-d',
        text: 'Managing people and coordinating activities',
        weight: 1,
        careerAffinities: [
          { career: 'mba-manager', score: 9 },
          { career: 'ias-officer', score: 8 },
          { career: 'professor', score: 7 }
        ]
      },
      {
        optionId: 'opt-002-e',
        text: 'Creating artistic and creative content',
        weight: 1,
        careerAffinities: [
          { career: 'graphic-designer', score: 9 },
          { career: 'journalist', score: 8 },
          { career: 'entrepreneur', score: 6 }
        ]
      }
    ]
  },

  // WORK STYLE QUESTIONS - GENERALIZED
  {
    questionId: 'work-style-001',
    question: 'What type of work environment energizes you most?',
    type: 'multiple-choice',
    category: 'work-style',
    order: 6,
    options: [
      {
        optionId: 'opt-003-a',
        text: 'Fast-paced environment with constant challenges',
        weight: 1,
        careerAffinities: [
          { career: 'doctor-mbbs', score: 8 },
          { career: 'police-officer', score: 8 },
          { career: 'entrepreneur', score: 9 }
        ]
      },
      {
        optionId: 'opt-003-b',
        text: 'Structured environment with clear processes',
        weight: 1,
        careerAffinities: [
          { career: 'ca-chartered-accountant', score: 8 },
          { career: 'banker', score: 8 },
          { career: 'ias-officer', score: 7 }
        ]
      },
      {
        optionId: 'opt-003-c',
        text: 'Flexible environment with work-life balance',
        weight: 1,
        careerAffinities: [
          { career: 'school-teacher', score: 8 },
          { career: 'graphic-designer', score: 7 },
          { career: 'journalist', score: 7 }
        ]
      },
      {
        optionId: 'opt-003-d',
        text: 'Research and academic environment',
        weight: 1,
        careerAffinities: [
          { career: 'professor', score: 9 },
          { career: 'scientist', score: 9 },
          { career: 'doctor-mbbs', score: 6 }
        ]
      }
    ]
  },

  // SKILLS QUESTIONS - GENERALIZED
  {
    questionId: 'skills-001',
    question: 'Which area are you most confident in or interested in learning?',
    type: 'multiple-choice',
    category: 'skills',
    order: 7,
    options: [
      {
        optionId: 'opt-004-a',
        text: 'Mathematics and logical reasoning',
        weight: 1,
        careerAffinities: [
          { career: 'software-engineer', score: 8 },
          { career: 'ca-chartered-accountant', score: 9 },
          { career: 'civil-engineer', score: 8 }
        ]
      },
      {
        optionId: 'opt-004-b',
        text: 'Communication and interpersonal skills',
        weight: 1,
        careerAffinities: [
          { career: 'school-teacher', score: 9 },
          { career: 'nurse', score: 8 },
          { career: 'mba-manager', score: 8 }
        ]
      },
      {
        optionId: 'opt-004-c',
        text: 'Creative and artistic abilities',
        weight: 1,
        careerAffinities: [
          { career: 'graphic-designer', score: 9 },
          { career: 'journalist', score: 7 },
          { career: 'entrepreneur', score: 6 }
        ]
      },
      {
        optionId: 'opt-004-d',
        text: 'Leadership and management skills',
        weight: 1,
        careerAffinities: [
          { career: 'ias-officer', score: 9 },
          { career: 'mba-manager', score: 9 },
          { career: 'professor', score: 7 }
        ]
      },
      {
        optionId: 'opt-004-e',
        text: 'Scientific and analytical thinking',
        weight: 1,
        careerAffinities: [
          { career: 'scientist', score: 9 },
          { career: 'doctor-mbbs', score: 8 },
          { career: 'pharmacist', score: 7 }
        ]
      }
    ]
  },

  // VALUES QUESTIONS - GENERALIZED
  {
    questionId: 'values-001',
    question: 'What do you value most in a career?',
    type: 'multiple-choice', 
    category: 'values',
    order: 8,
    options: [
      {
        optionId: 'opt-006-a',
        text: 'Helping others and making a positive impact',
        weight: 1,
        careerAffinities: [
          { career: 'doctor-mbbs', score: 9 },
          { career: 'nurse', score: 9 },
          { career: 'school-teacher', score: 8 }
        ]
      },
      {
        optionId: 'opt-006-b',
        text: 'Job security and stability',
        weight: 1,
        careerAffinities: [
          { career: 'ias-officer', score: 8 },
          { career: 'banker', score: 8 },
          { career: 'ca-chartered-accountant', score: 7 }
        ]
      },
      {
        optionId: 'opt-006-c',
        text: 'High earning potential and financial success',
        weight: 1,
        careerAffinities: [
          { career: 'mba-manager', score: 8 },
          { career: 'software-engineer', score: 7 },
          { career: 'entrepreneur', score: 9 }
        ]
      },
      {
        optionId: 'opt-006-d',
        text: 'Creative freedom and self-expression',
        weight: 1,
        careerAffinities: [
          { career: 'graphic-designer', score: 9 },
          { career: 'journalist', score: 8 },
          { career: 'entrepreneur', score: 7 }
        ]
      },
      {
        optionId: 'opt-006-e',
        text: 'Intellectual growth and learning',
        weight: 1,
        careerAffinities: [
          { career: 'professor', score: 9 },
          { career: 'scientist', score: 9 },
          { career: 'doctor-mbbs', score: 7 }
        ]
      }
    ]
  },

  // MOTIVATION QUESTIONS - NEW
  {
    questionId: 'motivation-001',
    question: 'What motivates you most in your work?',
    type: 'multiple-choice',
    category: 'motivation',
    order: 9,
    options: [
      {
        optionId: 'opt-007-a',
        text: 'Saving lives and helping people in need',
        weight: 1,
        careerAffinities: [
          { career: 'doctor-mbbs', score: 9 },
          { career: 'nurse', score: 9 },
          { career: 'police-officer', score: 7 }
        ]
      },
      {
        optionId: 'opt-007-b',
        text: 'Building something that lasts and benefits society',
        weight: 1,
        careerAffinities: [
          { career: 'civil-engineer', score: 9 },
          { career: 'software-engineer', score: 8 },
          { career: 'ias-officer', score: 8 }
        ]
      },
      {
        optionId: 'opt-007-c',
        text: 'Solving complex problems and puzzles',
        weight: 1,
        careerAffinities: [
          { career: 'scientist', score: 9 },
          { career: 'ca-chartered-accountant', score: 8 },
          { career: 'software-engineer', score: 7 }
        ]
      },
      {
        optionId: 'opt-007-d',
        text: 'Teaching and sharing knowledge with others',
        weight: 1,
        careerAffinities: [
          { career: 'school-teacher', score: 9 },
          { career: 'professor', score: 9 },
          { career: 'doctor-mbbs', score: 6 }
        ]
      },
      {
        optionId: 'opt-007-e',
        text: 'Creating beautiful and meaningful content',
        weight: 1,
        careerAffinities: [
          { career: 'graphic-designer', score: 9 },
          { career: 'journalist', score: 8 },
          { career: 'entrepreneur', score: 6 }
        ]
      }
    ]
  },

  // LIFESTYLE PREFERENCES - NEW
  {
    questionId: 'lifestyle-001',
    question: 'What kind of lifestyle do you prefer?',
    type: 'multiple-choice',
    category: 'lifestyle',
    order: 10,
    options: [
      {
        optionId: 'opt-008-a',
        text: 'Regular hours with predictable schedule',
        weight: 1,
        careerAffinities: [
          { career: 'banker', score: 8 },
          { career: 'ca-chartered-accountant', score: 8 },
          { career: 'school-teacher', score: 7 }
        ]
      },
      {
        optionId: 'opt-008-b',
        text: 'Flexible schedule with work-life balance',
        weight: 1,
        careerAffinities: [
          { career: 'graphic-designer', score: 8 },
          { career: 'journalist', score: 7 },
          { career: 'entrepreneur', score: 6 }
        ]
      },
      {
        optionId: 'opt-008-c',
        text: 'Challenging work that requires dedication',
        weight: 1,
        careerAffinities: [
          { career: 'doctor-mbbs', score: 9 },
          { career: 'ias-officer', score: 8 },
          { career: 'scientist', score: 8 }
        ]
      },
      {
        optionId: 'opt-008-d',
        text: 'Travel and field work opportunities',
        weight: 1,
        careerAffinities: [
          { career: 'civil-engineer', score: 8 },
          { career: 'journalist', score: 8 },
          { career: 'police-officer', score: 7 }
        ]
      }
    ]
  }
];

// Sample quiz templates
const sampleQuizTemplates = [
  {
    templateId: 'comprehensive-career-quiz',
    name: 'Comprehensive Career Assessment',
    description: 'A complete career assessment covering all fields - medical, engineering, business, arts, government, and more.',
    duration: 15,
    questionIds: [
      'education-level',      
      'field-interest',
      'work-environment', 
      'personality-001',
      'interests-001', 
      'work-style-001',
      'skills-001',
      'values-001',
      'motivation-001',
      'lifestyle-001'
    ],
    targetAudience: 'all'
  },
  {
    templateId: 'quick-career-quiz',
    name: 'Quick Career Match',
    description: 'A shorter assessment focusing on core interests and skills across all career fields.',
    duration: 8,
    questionIds: [
      'education-level',
      'field-interest',
      'interests-001',
      'skills-001', 
      'values-001'
    ],
    targetAudience: 'all'
  }
];

// Initialize quiz data
async function initializeQuizData() {
  try {
    const existingQuestions = await QuizQuestion.countDocuments();
    if (existingQuestions > 0) {
      console.log('Quiz data already initialized');
      return;
    }

    await QuizQuestion.insertMany(sampleQuizQuestions);
    console.log(`Inserted ${sampleQuizQuestions.length} quiz questions`);

    await QuizTemplate.insertMany(sampleQuizTemplates);
    console.log(`Inserted ${sampleQuizTemplates.length} quiz templates`);

  } catch (error) {
    console.error('Error initializing quiz data:', error);
  }
}

// Get quiz template with questions
async function getQuizTemplate(templateId) {
  try {
    const template = await QuizTemplate.findOne({ templateId, isActive: true });
    if (!template) throw new Error('Quiz template not found');

    const questions = await QuizQuestion.find({
      questionId: { $in: template.questionIds },
      isActive: true
    }).sort({ order: 1 });

    return {
      template,
      questions
    };
  } catch (error) {
    console.error('Error getting quiz template:', error);
    throw error;
  }
}

// Start new quiz session
async function startQuizSession(userId, templateId) {
  try {
    const sessionId = uuidv4();
    
    const quizData = await getQuizTemplate(templateId);
    
    const newResponse = new UserQuizResponse({
      userId,
      sessionId,
      responses: [],
      results: {},
      status: 'in-progress'
    });

    await newResponse.save();

    return {
      sessionId,
      template: quizData.template,
      questions: quizData.questions.map(q => ({
        questionId: q.questionId,
        question: q.question,
        type: q.type,
        category: q.category,
        options: q.options.map(opt => ({
          optionId: opt.optionId,
          text: opt.text
        }))
      }))
    };
  } catch (error) {
    console.error('Error starting quiz session:', error);
    throw error;
  }
}

// Save user response
async function saveQuizResponse(sessionId, questionId, response) {
  try {
    const session = await UserQuizResponse.findOne({ sessionId });
    if (!session) throw new Error('Quiz session not found');

    // Update or add response
    const existingIndex = session.responses.findIndex(r => r.questionId === questionId);
    const responseData = {
      questionId,
      selectedOption: response.selectedOption,
      value: response.value,
      timeSpent: response.timeSpent || 0
    };

    if (existingIndex >= 0) {
      session.responses[existingIndex] = responseData;
    } else {
      session.responses.push(responseData);
    }

    await session.save();
    return session;
  } catch (error) {
    console.error('Error saving quiz response:', error);
    throw error;
  }
}

// Calculate quiz results
async function calculateQuizResults(sessionId) {
  try {
    const session = await UserQuizResponse.findOne({ sessionId });
    if (!session) throw new Error('Quiz session not found');

    const questionIds = session.responses.map(r => r.questionId);
    const questions = await QuizQuestion.find({
      questionId: { $in: questionIds }
    });

    //  USE AI FOR PERSONALITY ANALYSIS
    const personalityProfile = await analyzePersonalityWithAI(session.responses, questions);
    
    //  EXTRACT EDUCATION LEVEL FROM RESPONSES
    const educationResponse = session.responses.find(r => r.questionId === 'education-level');
    const educationLevel = educationResponse ? educationResponse.selectedOption.replace('edu-', '') : 'graduate';
    
    //  USE NEW COMPREHENSIVE MATCHING
    const topCareers = matchCareersToIndianStudent(
      session.responses, 
      personalityProfile, 
      educationLevel, 
      []
    );

    //  GET AI RECOMMENDATIONS
    const aiRecommendations = await generateAICareerRecommendations(
      personalityProfile,
      [],
      educationLevel
    );

    // Update session with results
    session.results = {
      topCareers,
      personalityProfile,
      recommendations: aiRecommendations,
      overallConfidence: calculateConfidence(session.responses.length, questions.length)
    };
    session.status = 'completed';
    session.completedAt = new Date();

    await session.save();
    return session;
  } catch (error) {
    console.error('Error calculating quiz results:', error);
    throw error;
  }
}


// Generate recommendation reasoning
function generateRecommendationReasoning(responses, careerRole) {
  const reasoningMap = {
    "frontend-developer": [
      "You showed strong interest in creating user interfaces",
      "Your collaborative work style aligns well with frontend teams",
      "You value user satisfaction and product usability"
    ],
    "backend-developer": [
      "You prefer working independently on technical challenges",
      "You're interested in building robust systems and APIs",
      "You value code quality and technical excellence"
    ],
    "data-scientist": [
      "You enjoy analyzing data to find insights and patterns",
      "You're interested in statistics and machine learning",
      "You value continuous learning in technical fields"
    ],
    "product-manager": [
      "You excel at coordinating projects and aligning teams",
      "You understand business strategy and user needs",
      "You measure success through business impact"
    ],
    "ui-ux-designer": [
      "You're passionate about creating beautiful user interfaces",
      "You value user satisfaction and product usability",
      "You want to make a positive impact on users"
    ]
  };

  return reasoningMap[careerRole] || ["Based on your quiz responses, this career aligns with your interests and skills"];
}

// Generate personality profile
function generatePersonalityProfile(responses, questions) {
  // Simple personality trait calculation based on responses
  const traits = [
    {
      trait: 'Collaborative',
      score: calculateTraitScore(responses, ['work-style', 'preferences'], 'team'),
      description: 'You work well with others and value teamwork'
    },
    {
      trait: 'Technical',
      score: calculateTraitScore(responses, ['skills', 'interests'], 'technical'),
      description: 'You have strong technical interests and aptitude'
    },
    {
      trait: 'Creative',
      score: calculateTraitScore(responses, ['interests', 'values'], 'creative'),
      description: 'You enjoy creative problem-solving and design'
    },
    {
      trait: 'Leadership',
      score: calculateTraitScore(responses, ['personality', 'preferences'], 'leadership'),
      description: 'You have natural leadership tendencies'
    }
  ];

  return { traits };
}

// Calculate trait scores (simplified)
function calculateTraitScore(responses, categories, traitType) {
  // This is a simplified calculation - in production, you'd use more sophisticated algorithms
  const relevantResponses = responses.filter(r => {
    const questionCategory = r.questionId.split('-')[0];
    return categories.includes(questionCategory);
  });

  if (relevantResponses.length === 0) return 3; // Default middle score

  // Simple scoring based on option selection patterns
  let totalScore = 0;
  relevantResponses.forEach(response => {
    // Simple heuristic scoring
    const optionIndex = response.selectedOption.split('-').pop();
    totalScore += optionIndex === 'a' ? 4 : optionIndex === 'b' ? 5 : optionIndex === 'c' ? 3 : 2;
  });

  return Math.min(5, Math.max(1, Math.round(totalScore / relevantResponses.length)));
}

// Generate recommendations
function generateRecommendations(topCareers) {
  const recommendations = [];
  
  if (topCareers.length > 0) {
    const topCareer = topCareers[0];
    recommendations.push(`Focus on building skills for ${topCareer.title} roles`);
    recommendations.push(`Look for entry-level positions or internships in ${topCareer.careerRole}`);
    recommendations.push('Consider taking relevant courses or certifications');
    
    if (topCareers.length > 1) {
      recommendations.push(`Also explore ${topCareers[1].title} as an alternative path`);
    }
  }

  return recommendations;
}

// Calculate confidence based on completion
function calculateConfidence(answeredQuestions, totalQuestions) {
  const completionRate = answeredQuestions / totalQuestions;
  return Math.round(completionRate * 100);
}

// Get user's quiz history
async function getUserQuizHistory(userId) {
  try {
    const sessions = await UserQuizResponse.find({ userId })
      .sort({ createdAt: -1 })
      .limit(10);
    
    return sessions;
  } catch (error) {
    console.error('Error getting user quiz history:', error);
    throw error;
  }
}

// Get quiz templates list
async function getQuizTemplates() {
  try {
    return await QuizTemplate.find({ isActive: true }).sort({ templateId: 1 });
  } catch (error) {
    console.error('Error getting quiz templates:', error);
    throw error;
  }
}

async function forceResetQuizData() {
  try {
    console.log('🔄 FORCE RESETTING quiz data...');
    
    // Delete ALL existing data
    await QuizQuestion.deleteMany({});
    await QuizTemplate.deleteMany({});
    await UserQuizResponse.deleteMany({}); // Clear old responses too
    
    // Insert NEW comprehensive questions (make sure you have the new inclusiveQuizQuestions array)
    await QuizQuestion.insertMany(sampleQuizQuestions);
    console.log(`✅ Inserted ${sampleQuizQuestions.length} NEW quiz questions`);

    // Insert updated templates
    await QuizTemplate.insertMany(sampleQuizTemplates);
    console.log(`✅ Inserted ${sampleQuizTemplates.length} quiz templates`);

  } catch (error) {
    console.error('❌ Error resetting quiz data:', error);
  }
}

module.exports = {
  initializeQuizData,
  getQuizTemplate,
  getQuizTemplates,
  startQuizSession,
  saveQuizResponse,
  calculateQuizResults,
  getUserQuizHistory,
  forceResetQuizData,
  QuizQuestion,
  UserQuizResponse,
  QuizTemplate,
};

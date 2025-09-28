export const personalityQuestions = [
  {
    id: 1,
    question: "When working on a project, you prefer to:",
    options: [
      { text: "Work independently and focus deeply", trait: "analytical", score: 2 },
      { text: "Collaborate with team members regularly", trait: "social", score: 2 },
      { text: "Lead and coordinate the team", trait: "leadership", score: 2 },
      { text: "Support others and help where needed", trait: "supportive", score: 2 }
    ]
  },
  {
    id: 2,
    question: "In a stressful situation, you typically:",
    options: [
      { text: "Analyze the problem systematically", trait: "analytical", score: 2 },
      { text: "Talk through it with others", trait: "social", score: 2 },
      { text: "Take charge and make decisions quickly", trait: "leadership", score: 2 },
      { text: "Stay calm and provide stability", trait: "supportive", score: 2 }
    ]
  },
  {
    id: 3,
    question: "Your ideal work environment is:",
    options: [
      { text: "Quiet space where you can concentrate", trait: "analytical", score: 2 },
      { text: "Open office with lots of interaction", trait: "social", score: 2 },
      { text: "Dynamic environment with challenges", trait: "leadership", score: 2 },
      { text: "Collaborative space focused on helping others", trait: "supportive", score: 2 }
    ]
  },
  {
    id: 4,
    question: "When making decisions, you rely most on:",
    options: [
      { text: "Data and logical analysis", trait: "analytical", score: 2 },
      { text: "Input from others and consensus", trait: "social", score: 2 },
      { text: "Your instincts and experience", trait: "leadership", score: 2 },
      { text: "What's best for everyone involved", trait: "supportive", score: 2 }
    ]
  },
  {
    id: 5,
    question: "Your communication style is best described as:",
    options: [
      { text: "Precise and fact-based", trait: "analytical", score: 2 },
      { text: "Warm and engaging", trait: "social", score: 2 },
      { text: "Direct and persuasive", trait: "leadership", score: 2 },
      { text: "Patient and encouraging", trait: "supportive", score: 2 }
    ]
  },
  {
    id: 6,
    question: "What type of problems do you find most interesting?",
    options: [
      { text: "Complex technical or scientific problems", trait: "analytical", score: 2 },
      { text: "Problems involving people and relationships", trait: "social", score: 2 },
      { text: "Strategic and organizational challenges", trait: "leadership", score: 2 },
      { text: "Problems that help others or improve society", trait: "supportive", score: 2 }
    ]
  },
  {
    id: 7,
    question: "How do you prefer to learn new things?",
    options: [
      { text: "Through research and self-study", trait: "analytical", score: 2 },
      { text: "Through discussion and collaboration", trait: "social", score: 2 },
      { text: "Through hands-on experience and leadership", trait: "leadership", score: 2 },
      { text: "Through mentoring and helping others", trait: "supportive", score: 2 }
    ]
  },
  {
    id: 8,
    question: "What motivates you most in your work?",
    options: [
      { text: "Solving complex puzzles and discovering new knowledge", trait: "analytical", score: 2 },
      { text: "Building relationships and working with people", trait: "social", score: 2 },
      { text: "Achieving goals and driving results", trait: "leadership", score: 2 },
      { text: "Making a positive difference in people's lives", trait: "supportive", score: 2 }
    ]
  }
];

export const careerMatches = {
  analytical: {
    type: "The Analyst",
    description: "You excel at problem-solving and working with data. You prefer structured environments where you can dive deep into complex issues.",
    careers: [
      "Medical Doctor",
      "Research Scientist",
      "Software Engineer",
      "Chartered Accountant",
      "Civil Engineer",
      "Pharmacist",
      "Data Scientist",
      "Financial Analyst"
    ],
    strengths: ["Critical thinking", "Attention to detail", "Problem solving", "Technical skills"]
  },
  social: {
    type: "The Collaborator",
    description: "You thrive in team environments and excel at building relationships. You're energized by working with others.",
    careers: [
      "Nurse",
      "School Teacher",
      "Human Resources Manager",
      "Marketing Manager",
      "Sales Representative",
      "Journalist",
      "Graphic Designer",
      "Customer Success Manager"
    ],
    strengths: ["Communication", "Team building", "Relationship management", "Empathy"]
  },
  leadership: {
    type: "The Leader",
    description: "You naturally take charge and inspire others. You're comfortable making decisions and driving results.",
    careers: [
      "IAS Officer",
      "Business Manager (MBA)",
      "Police Officer",
      "Professor",
      "Entrepreneur",
      "Operations Manager",
      "Product Manager",
      "Bank Manager"
    ],
    strengths: ["Decision making", "Strategic thinking", "Motivation", "Vision"]
  },
  supportive: {
    type: "The Helper",
    description: "You're motivated by helping others succeed. You excel in roles where you can make a positive impact on people's lives.",
    careers: [
      "Medical Doctor",
      "Nurse",
      "School Teacher",
      "Social Worker",
      "Counselor",
      "Pharmacist",
      "Non-profit Manager",
      "Healthcare Professional"
    ],
    strengths: ["Empathy", "Patience", "Active listening", "Mentoring"]
  }
};

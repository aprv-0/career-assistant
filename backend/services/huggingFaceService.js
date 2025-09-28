const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));


const HUGGINGFACE_API_TOKEN = process.env.HUGGINGFACE_API_TOKEN;

// Hugging Face model endpoints
const HF_MODELS = {
  personality: 'https://api-inference.huggingface.co/models/KevSun/Personality_LM',
  conversational: 'https://api-inference.huggingface.co/models/meta-llama/Llama-2-7b-chat-hf',
  textGeneration: 'https://api-inference.huggingface.co/models/microsoft/DialoGPT-medium'
};

// Analyze personality using Hugging Face Personality_LM model
async function analyzePersonalityWithAI(responses, questions) {
  try {
    if (!HUGGINGFACE_API_TOKEN) {
      console.warn('Hugging Face API token not found, using fallback analysis');
      return fallbackPersonalityAnalysis(responses, questions);
    }

    // Combine user responses into a coherent text for analysis
    const responseText = combineResponsesToText(responses, questions);
    
    const response = await fetch(HF_MODELS.personality, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${HUGGINGFACE_API_TOKEN}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ 
        inputs: responseText,
        parameters: {
          return_all_scores: true
        }
      })
    });

    if (!response.ok) {
      console.warn('Hugging Face API error, using fallback');
      return fallbackPersonalityAnalysis(responses, questions);
    }

    const data = await response.json();
    return processPersonalityResults(data);

  } catch (error) {
    console.error('Error with Hugging Face personality analysis:', error);
    return fallbackPersonalityAnalysis(responses, questions);
  }
}

// Generate AI-powered career recommendations
async function generateAICareerRecommendations(personalityProfile, interests, educationLevel) {
  try {
    if (!HUGGINGFACE_API_TOKEN) {
      return generateFallbackRecommendations(personalityProfile, interests, educationLevel);
    }

    const prompt = buildCareerRecommendationPrompt(personalityProfile, interests, educationLevel);
    
    const response = await fetch(HF_MODELS.conversational, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${HUGGINGFACE_API_TOKEN}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ 
        inputs: prompt,
        parameters: {
          max_length: 500,
          temperature: 0.7,
          do_sample: true
        }
      })
    });

    if (!response.ok) {
      return generateFallbackRecommendations(personalityProfile, interests, educationLevel);
    }

    const data = await response.json();
    return processAIRecommendations(data);

  } catch (error) {
    console.error('Error with AI career recommendations:', error);
    return generateFallbackRecommendations(personalityProfile, interests, educationLevel);
  }
}

// Helper functions
function combineResponsesToText(responses, questions) {
  let text = "";
  responses.forEach(response => {
    const question = questions.find(q => q.questionId === response.questionId);
    if (question && response.selectedOption) {
      const option = question.options.find(opt => opt.optionId === response.selectedOption);
      if (option) {
        text += `${option.text}. `;
      }
    }
  });
  return text.trim();
}

function processPersonalityResults(aiData) {
  // Process Hugging Face Personality_LM results (Big Five traits)
  const traits = [
    { trait: 'Openness', score: 0, description: 'Open to new experiences and ideas' },
    { trait: 'Conscientiousness', score: 0, description: 'Organized and disciplined' },
    { trait: 'Extraversion', score: 0, description: 'Outgoing and energetic' },
    { trait: 'Agreeableness', score: 0, description: 'Cooperative and trusting' },
    { trait: 'Neuroticism', score: 0, description: 'Emotional stability and stress management' }
  ];

  // Map AI results to Big Five traits
  if (Array.isArray(aiData) && aiData.length > 0) {
    const scores = aiData[0];
    if (scores) {
      traits.score = Math.min(5, Math.max(1, Math.round(scores.openness * 5) || 3));
      traits[13].score = Math.min(5, Math.max(1, Math.round(scores.conscientiousness * 5) || 3));
      traits.score = Math.min(5, Math.max(1, Math.round(scores.extraversion * 5) || 3));
      traits.score = Math.min(5, Math.max(1, Math.round(scores.agreeableness * 5) || 3));
      traits.score = Math.min(5, Math.max(1, Math.round((1 - scores.neuroticism) * 5) || 3));
    }
  }

  return { traits };
}

function buildCareerRecommendationPrompt(personalityProfile, interests, educationLevel) {
  const traits = personalityProfile.traits.map(t => `${t.trait}: ${t.score}/5`).join(', ');
  
  return `Based on personality traits (${traits}) and education level (${educationLevel}), suggest 3 specific career paths with reasons. Focus on practical careers suitable for Indian students including both traditional and modern opportunities in fields like medicine, engineering, arts, business, science, teaching, government services, and entrepreneurship. Be specific and encouraging.`;
}

function processAIRecommendations(aiData) {
  // Process AI-generated recommendations
  let recommendations = [];
  
  if (Array.isArray(aiData) && aiData.length > 0) {
    const generatedText = aiData.generated_text || aiData.text || '';
    
    // Parse AI recommendations (simple parsing - can be enhanced)
    const lines = generatedText.split('\n').filter(line => line.trim());
    recommendations = lines.slice(0, 5).map(line => line.trim());
  }
  
  // Fallback if AI parsing fails
  if (recommendations.length === 0) {
    recommendations = [
      "Explore careers that match your personality profile",
      "Consider both traditional and emerging career opportunities", 
      "Focus on developing relevant skills for your chosen field",
      "Seek guidance from career counselors and industry professionals"
    ];
  }
  
  return recommendations;
}

function fallbackPersonalityAnalysis(responses, questions) {
  // Original rule-based analysis as fallback
  const traits = [
    {
      trait: 'Analytical',
      score: calculateTraitScore(responses, ['skills', 'interests'], 'analytical'),
      description: 'You enjoy analyzing problems and finding logical solutions'
    },
    {
      trait: 'Creative',
      score: calculateTraitScore(responses, ['interests', 'values'], 'creative'),
      description: 'You have strong creative abilities and artistic interests'
    },
    {
      trait: 'Social',
      score: calculateTraitScore(responses, ['personality', 'work-style'], 'social'),
      description: 'You work well with others and enjoy collaborative environments'
    },
    {
      trait: 'Leadership',
      score: calculateTraitScore(responses, ['personality', 'preferences'], 'leadership'),
      description: 'You have natural leadership qualities and initiative'
    }
  ];

  return { traits };
}

function calculateTraitScore(responses, categories, traitType) {
  const relevantResponses = responses.filter(r => {
    const questionCategory = r.questionId.split('-')[0];
    return categories.includes(questionCategory);
  });

  if (relevantResponses.length === 0) return 3;

  let totalScore = 0;
  relevantResponses.forEach(response => {
    const optionIndex = response.selectedOption.split('-').pop();
    totalScore += optionIndex === 'a' ? 4 : optionIndex === 'b' ? 5 : optionIndex === 'c' ? 3 : 2;
  });

  return Math.min(5, Math.max(1, Math.round(totalScore / relevantResponses.length)));
}

function generateFallbackRecommendations(personalityProfile, interests, educationLevel) {
  const recommendations = [
    "Focus on building skills that align with your personality strengths",
    "Explore internship opportunities in your areas of interest",
    "Consider pursuing additional certifications in your chosen field",
    "Network with professionals in your target career areas",
    "Stay updated with industry trends and emerging opportunities"
  ];
  
  return recommendations;
}

module.exports = {
  analyzePersonalityWithAI,
  generateAICareerRecommendations
};

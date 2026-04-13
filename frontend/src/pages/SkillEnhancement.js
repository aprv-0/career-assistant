import React, { useState, useEffect } from 'react';
import skillsService from '../services/skillsService';

const SkillEnhancement = () => {
  const [skills, setSkills] = useState([]);
  const [categories, setCategories] = useState([]);
  const [userSkills, setUserSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [skillResources, setSkillResources] = useState([]);
  const [loadingResources, setLoadingResources] = useState(false);
  const [showResources, setShowResources] = useState(false);

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    try {
      setLoading(true);
      const [skillsResponse, categoriesResponse] = await Promise.all([
        skillsService.getSkills().catch(() => ({ success: false, data: [] })),
        skillsService.getCategories().catch(() => ({ success: false, data: [] }))
      ]);

      if (skillsResponse.success) {
        setSkills(skillsResponse.data || []);
      }

      if (categoriesResponse.success) {
        setCategories(categoriesResponse.data || []);
      }

      // Try to get user skills
      try {
        const userSkillsResponse = await skillsService.getUserSkills();
        if (userSkillsResponse.success) {
          setUserSkills(userSkillsResponse.data || []);
        }
      } catch (err) {
        // User not logged in or no skills - that's OK
      }

      setError('');
    } catch (error) {
      console.error('Error fetching data:', error);
      setError('Failed to load skills data');
    } finally {
      setLoading(false);
    }
  };

  const addSkillToProfile = async (skill, currentLevel, targetLevel) => {
    try {
      const skillData = {
        skillId: skill._id,
        currentLevel,
        targetLevel,
        selfAssessment: {
          confidence: 3,
          yearsOfExperience: 0
        }
      };

      const response = await skillsService.updateUserSkill(skillData);
      
      if (response.success) {
        setUserSkills(prev => [...prev, response.data]);
      } else {
        setError('Failed to add skill to profile');
      }
    } catch (error) {
      console.error('Error adding skill:', error);
      setError('Failed to add skill to profile');
    }
  };

  const viewSkillResources = async (skill) => {
    try {
      setLoadingResources(true);
      setSelectedSkill(skill);
      setShowResources(true);
      
      const resourcesResponse = await skillsService.getSkillResources(skill._id, {
        limit: 10
      });
      
      if (resourcesResponse.success) {
        setSkillResources(resourcesResponse.data || []);
      } else {
        setError('Failed to load resources for this skill.');
      }
    } catch (error) {
      console.error('Error loading skill resources:', error);
      setError('Failed to load skill resources.');
    } finally {
      setLoadingResources(false);
    }
  };

  const getUserSkillLevel = (skillId) => {
    const userSkill = userSkills.find(us => 
      us.skillId && us.skillId._id === skillId
    );
    return userSkill ? userSkill.currentLevel : 'None';
  };

  const filteredSkills = skills.filter(skill => {
    if (!skill) return false;
    
    const matchesCategory = !selectedCategory || skill.category === selectedCategory;
    const matchesDifficulty = !selectedDifficulty || skill.difficulty === selectedDifficulty;
    const matchesSearch = !searchTerm || 
      (skill.name && skill.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (skill.description && skill.description.toLowerCase().includes(searchTerm.toLowerCase()));
    
    return matchesCategory && matchesDifficulty && matchesSearch;
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-lightPink mx-auto"></div>
          <p className="mt-4 text-lightPink">Loading skills...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-dark backdrop-blur-sm border-b border-deepPurple/50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-lightPink to-secondary bg-clip-text text-transparent">Skill Enhancement</h1>
            <p className="mt-2 text-lg text-lightPink">
              Discover, learn, and master new skills to advance your career
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Error Display */}
        {error && (
          <div className="bg-deepPurple/20 border border-deepPink/30 rounded-lg p-4 mb-6">
            <p className="text-lightPink">{error}</p>
            <button
              onClick={() => setError('')}
              className="text-lightPink hover:text-lightPink text-sm ml-2 transition-colors"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Filters */}
        <div className="bg-dark backdrop-blur-sm border border-deepPurple/50 rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-white mb-4">Find Skills</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-lightPink mb-2">Search</label>
              <input
                type="text"
                placeholder="Search skills..."
                className="w-full bg-dark border border-deepPurple/50 rounded-lg px-3 py-2 text-white placeholder-lightPink focus:outline-none focus:ring-2 focus:ring-lightPink focus:border-deepPurple/50"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-lightPink mb-2">Category</label>
              <select
                className="w-full bg-dark border border-deepPurple/50 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-lightPink focus:border-deepPurple/50"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="">All Categories</option>
                {categories.map((cat, index) => (
                  <option key={index} value={cat.category}>
                    {cat.category} ({cat.count})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-lightPink mb-2">Difficulty</label>
              <select
                className="w-full bg-dark border border-deepPurple/50 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-lightPink focus:border-deepPurple/50"
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
              >
                <option value="">All Levels</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
            <div className="flex items-end">
              <button
                onClick={() => {
                  setSelectedCategory('');
                  setSelectedDifficulty('');
                  setSearchTerm('');
                }}
                className="w-full bg-gradient-to-r from-deepPurple to-richPurple hover:from-deepPurple/90 hover:to-richPurple/90 text-lightPink py-2 px-4 rounded-lg transition-all duration-300"
              >
                Clear Filters
              </button>
            </div>
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.length > 0 ? (
            filteredSkills.map((skill) => (
              <SkillCard
                key={skill._id}
                skill={skill}
                userLevel={getUserSkillLevel(skill._id)}
                onAddSkill={addSkillToProfile}
                onViewResources={viewSkillResources}
              />
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <div className="text-lightPink text-4xl mb-4">🔍</div>
              <h3 className="text-lg font-medium text-white mb-2">No skills found</h3>
              <p className="text-lightPink">Try adjusting your search filters</p>
            </div>
          )}
        </div>

        {/* Resources Modal */}
        {showResources && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-40 p-4">
            <div className="bg-dark backdrop-blur-sm border border-deepPurple/50 rounded-lg max-w-4xl w-full max-h-96 overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-semibold text-white">
                    Learning Resources for {selectedSkill?.name}
                  </h3>
                  <button
                    onClick={() => setShowResources(false)}
                    className="text-lightPink hover:text-lightPink text-2xl"
                  >
                    ×
                  </button>
                </div>
                
                {loadingResources ? (
                  <div className="text-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                    <p className="mt-2 text-lightPink">Loading resources...</p>
                  </div>
                ) : skillResources.length > 0 ? (
                  <div className="space-y-4">
                    {skillResources.map((resource, index) => (
                      <div key={index} className="border border-deepPurple/50 rounded-lg p-4">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-semibold text-white">{resource.title}</h4>
                          <div className="flex gap-2">
                            <span className={`text-xs px-2 py-1 rounded ${resource.price?.isFree ? 'bg-lightPink/20 text-lightPink' : 'bg-lightPink/20 text-lightPink'}`}>
                              {resource.price?.isFree ? 'Free' : `₹${resource.price?.amount}`}
                            </span>
                            <span className="text-xs bg-lightPink/20 text-lightPink px-2 py-1 rounded">
                              {resource.provider}
                            </span>
                          </div>
                        </div>
                        
                        <p className="text-lightPink text-sm mb-3">{resource.description}</p>
                        
                        <div className="flex justify-between items-center">
                          <div className="flex gap-4 text-sm text-lightPink">
                            <span>⭐ {resource.rating?.toFixed(1)}</span>
                            <span>⏱️ {resource.duration?.hours}h</span>
                            <span>📈 {resource.difficulty}</span>
                          </div>
                          
                          <a
                            href={resource.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-gradient-to-r from-richPurple to-deepPink hover:from-richPurple/90 hover:to-deepPink/90 text-white px-4 py-2 rounded text-sm font-medium transition duration-300"
                          >
                            Start Learning →
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <div className="text-lightPink text-4xl mb-4">📚</div>
                    <h4 className="text-lg font-medium text-white mb-2">No resources found</h4>
                    <p className="text-lightPink">Resources for this skill will be added soon.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Skill Card Component
const SkillCard = ({ skill, userLevel, onAddSkill, onViewResources }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [currentLevel, setCurrentLevel] = useState('Basic');
  const [targetLevel, setTargetLevel] = useState('Intermediate');

  const handleAddSkill = async () => {
    await onAddSkill(skill, currentLevel, targetLevel);
    setShowAddForm(false);
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-lightPink/20 text-lightPink';
      case 'Intermediate': return 'bg-lightPink/20 text-lightPink';
      case 'Advanced': return 'bg-lightPink/20 text-lightPink';
      default: return 'bg-dark text-lightPink';
    }
  };

  const getDemandColor = (demand) => {
    switch (demand) {
      case 'High': return 'bg-lightPink/20 text-lightPink';
      case 'Medium': return 'bg-lightPink/20 text-lightPink';
      case 'Low': return 'bg-lightPink/20 text-lightPink';
      default: return 'bg-dark text-lightPink';
    }
  };

  return (
    <div className="bg-dark backdrop-blur-sm border border-deepPurple/50 rounded-lg p-6 hover:shadow-xl transition-all duration-300">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-lg font-semibold text-white">{skill.name || 'Unknown Skill'}</h3>
        {userLevel !== 'None' && (
          <span className="bg-lightPink/20 text-lightPink text-xs font-medium px-2 py-1 rounded">
            {userLevel}
          </span>
        )}
      </div>

      <p className="text-lightPink text-sm mb-4">{skill.description || 'No description available'}</p>

      <div className="flex flex-wrap gap-2 mb-4">
        <span className={`text-xs font-medium px-2 py-1 rounded ${getDifficultyColor(skill.difficulty)}`}>
          {skill.difficulty || 'Unknown'}
        </span>
        <span className={`text-xs font-medium px-2 py-1 rounded ${getDemandColor(skill.marketDemand)}`}>
          {skill.marketDemand || 'Unknown'} Demand
        </span>
        <span className="bg-lightPink/20 text-lightPink text-xs font-medium px-2 py-1 rounded">
          {skill.category || 'General'}
        </span>
      </div>

      <div className="text-sm text-lightPink mb-4">
        ⏱️ ~{skill.learningTimeEstimate || 'N/A'} hours to learn
      </div>

      {/* View Resources Button */}
      <div className="mb-3">
        <button
          onClick={() => onViewResources(skill)}
          className="w-full bg-gradient-to-r from-richPurple to-deepPink hover:from-richPurple/90 hover:to-deepPink/90 text-white font-medium py-2 px-4 rounded-lg transition duration-300 mb-2"
        >
          📚 View Learning Resources
        </button>
      </div>

      {/* Add to Profile Section */}
      {userLevel === 'None' ? (
        !showAddForm ? (
          <button
            onClick={() => setShowAddForm(true)}
            className="w-full bg-gradient-to-r from-richPurple to-deepPink hover:from-richPurple/90 hover:to-deepPink/90 text-white font-medium py-2 px-4 rounded-lg transition duration-300"
          >
            Add to Profile
          </button>
        ) : (
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-lightPink mb-1">
                Current Level
              </label>
              <select
                value={currentLevel}
                onChange={(e) => setCurrentLevel(e.target.value)}
                className="w-full text-sm border border-deepPurple/50 rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-lightPink"
              >
                <option value="None">None</option>
                <option value="Basic">Basic</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
            
            <div>
              <label className="block text-xs font-medium text-lightPink mb-1">
                Target Level
              </label>
              <select
                value={targetLevel}
                onChange={(e) => setTargetLevel(e.target.value)}
                className="w-full text-sm border border-deepPurple/50 rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-lightPink"
              >
                <option value="Basic">Basic</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
                <option value="Expert">Expert</option>
              </select>
            </div>
            
            <div className="flex gap-2">
              <button
                onClick={handleAddSkill}
                className="flex-1 bg-gradient-to-r from-richPurple to-deepPink hover:from-richPurple/90 hover:to-deepPink/90 text-white text-sm font-medium py-1 px-3 rounded transition duration-300"
              >
                Add
              </button>
              <button
                onClick={() => setShowAddForm(false)}
                className="flex-1 bg-gradient-to-r from-deepPurple to-richPurple hover:from-deepPurple/90 hover:to-richPurple/90 text-lightPink text-sm font-medium py-1 px-3 rounded transition duration-300"
              >
                Cancel
              </button>
            </div>
          </div>
        )
      ) : (
        <button className="w-full bg-lightPink/20 text-lightPink font-medium py-2 px-4 rounded-lg cursor-default">
          ✓ In Your Profile
        </button>
      )}
    </div>
  );
};

export default SkillEnhancement;

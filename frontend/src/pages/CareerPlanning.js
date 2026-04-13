import React, { useState, useEffect, useRef } from 'react';
import { fetchCareerRoles, getCareerRecommendations, analyzeSkillsGap } from '../services/careerService';
import CareerFilters from '../components/CareerFilters';
import CareerRolesList from '../components/CareerRolesList';
import CareerRoleCard from '../components/CareerRoleCard';

const CareerPlanning = () => {
  const [roles, setRoles] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({});
  const [activeTab, setActiveTab] = useState('explore'); // 'explore' or 'recommendations'
  const [skillsGapAnalysis, setSkillsGapAnalysis] = useState(null);
  const [analyzingRole, setAnalyzingRole] = useState(null);
  const [analyzedRoleId, setAnalyzedRoleId] = useState(null); // Track which role was analyzed

  // Refs for scrolling
  const skillsGapRef = useRef(null);
  const roleRefs = useRef({});

  useEffect(() => {
    loadInitialData();
  }, []);

  useEffect(() => {
    if (activeTab === 'explore') {
      loadRoles();
    } else if (activeTab === 'recommendations') {
      loadRecommendations();
    }
  }, [filters, activeTab]);

  const loadInitialData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      if (activeTab === 'explore') {
        await loadRoles();
      } else {
        await loadRecommendations();
      }
    } catch (err) {
      setError('Failed to load career data. Please try again.');
      console.error('Error loading initial data:', err);
    } finally {
      setLoading(false);
    }
  };

  const loadRoles = async () => {
    try {
      setLoading(true);
      const response = await fetchCareerRoles(filters);
      setRoles(response.roles || []);
    } catch (err) {
      setError('Failed to load career roles.');
      console.error('Error loading roles:', err);
    } finally {
      setLoading(false);
    }
  };

  const loadRecommendations = async () => {
    try {
      setLoading(true);
      const response = await getCareerRecommendations();
      setRecommendations(response.recommendations || []);
    } catch (err) {
      setError('Failed to load recommendations. Please make sure you are logged in.');
      console.error('Error loading recommendations:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleAnalyzeSkills = async (roleId) => {
    try {
      setAnalyzingRole(roleId);
      setAnalyzedRoleId(roleId); // Track which role was analyzed
      const response = await analyzeSkillsGap(roleId);
      setSkillsGapAnalysis(response.analysis);
      
      // Smooth scroll to skills gap analysis section
      setTimeout(() => {
        if (skillsGapRef.current) {
          skillsGapRef.current.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }, 100);
    } catch (err) {
      setError('Failed to analyze skills gap. Please make sure you are logged in.');
      console.error('Error analyzing skills:', err);
    } finally {
      setAnalyzingRole(null);
    }
  };

  const handleScrollBackToCard = () => {
    if (analyzedRoleId && roleRefs.current[analyzedRoleId]) {
      roleRefs.current[analyzedRoleId].scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });
    }
  };

  const handleViewRoleDetails = (role) => {
    console.log('View role details:', role);
    // TODO: Open modal or navigate to role details page
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setError(null);
    setSkillsGapAnalysis(null);
    setAnalyzedRoleId(null);
  };

  // Component to render roles with refs
  const RoleWithRef = ({ role, index, isRecommendation = false }) => (
    <div 
      ref={el => roleRefs.current[role.roleId] = el}
      key={role.roleId || index}
    >
      {isRecommendation ? (
        <div className="bg-dark backdrop-blur-sm border border-deepPurple/50 rounded-lg p-4">
          <div className="flex justify-between items-center mb-2">
            <div className="text-lg font-semibold text-white">
              {role.title}
            </div>
            <div className="text-lightPink font-bold">
              {role.matchScore}% match
            </div>
          </div>
          <CareerRoleCard 
            role={role}
            onAnalyzeSkills={handleAnalyzeSkills}
            onViewDetails={handleViewRoleDetails}
            showActions={true}
          />
        </div>
      ) : (
        <CareerRoleCard
          role={role}
          onAnalyzeSkills={handleAnalyzeSkills}
          onViewDetails={handleViewRoleDetails}
          showActions={true}
        />
      )}
    </div>
  );

  return (
    <div className="min-h-screen py-4 px-2 sm:py-8 sm:px-4">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8 px-2">
          <div className="inline-block bg-dark backdrop-blur-sm border border-deepPurple/50 rounded-full p-4 mb-4 shadow-lg">
            <span className="text-4xl">🎯</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold bg-gradient-to-r from-lightPink to-secondary bg-clip-text text-transparent mb-2 sm:mb-4">
            Career Planning
          </h1>
          <p className="text-sm sm:text-lg text-lightPink max-w-2xl mx-auto leading-relaxed">
            Explore career opportunities, get personalized recommendations based on your skills,
            and plan your professional growth journey.
          </p>
        </div>

        {/* Stats Banner */}
        {!loading && !error && (
          <div className="bg-gradient-to-r from-purple-600/20 to-blue-600/20 backdrop-blur-sm border border-purple-500/30 rounded-lg p-4 sm:p-6 mb-6 mx-2 sm:mx-0">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <div className="mb-2 sm:mb-0">
                <div className="text-2xl sm:text-3xl font-bold text-white">
                  {activeTab === 'explore' ? roles.length : recommendations.length}
                </div>
                <div className="text-purple-200">
                  {activeTab === 'explore' ? 'career roles available' : 'personalized recommendations'}
                </div>
              </div>
              <div className="flex items-center space-x-4 text-purple-200 text-sm">
                <span className="flex items-center">
                  <span className="mr-1">🏆</span>
                  Skill-based matching
                </span>
                <span className="flex items-center">
                  <span className="mr-1">📈</span>
                  Growth focused
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div className="flex justify-center mb-4 sm:mb-6">
          <div className="bg-dark backdrop-blur-sm rounded-lg p-1 shadow-lg border border-deepPurple/50 w-full max-w-md sm:w-auto">
            <button
              onClick={() => handleTabChange('explore')}
              className={`w-1/2 sm:w-auto px-4 sm:px-6 py-2 rounded-md font-medium transition-all duration-300 text-sm sm:text-base ${
                activeTab === 'explore'
                  ? 'bg-gradient-to-r from-richPurple to-deepPink text-white shadow-lg'
                  : 'text-lightPink hover:text-white hover:bg-deepPurple/50'
              }`}
            >
              <span className="mr-2">🔍</span>
              Explore Roles
            </button>
            <button
              onClick={() => handleTabChange('recommendations')}
              className={`w-1/2 sm:w-auto px-4 sm:px-6 py-2 rounded-md font-medium transition-all duration-300 text-sm sm:text-base ${
                activeTab === 'recommendations'
                  ? 'bg-gradient-to-r from-richPurple to-deepPink text-white shadow-lg'
                  : 'text-lightPink hover:text-white hover:bg-deepPurple/50'
              }`}
            >
              <span className="mr-2">✨</span>
              For You
            </button>
          </div>
        </div>

        {/* Filters - Only show for explore tab */}
        {activeTab === 'explore' && (
          <CareerFilters 
            onFiltersChange={handleFiltersChange} 
            currentFilters={filters}
          />
        )}

        {/* Skills Gap Analysis Results */}
        {skillsGapAnalysis && (
          <div 
            ref={skillsGapRef}
            className="bg-dark backdrop-blur-sm border border-primary-500/30 rounded-lg shadow-xl p-4 sm:p-6 mb-6 mx-2 sm:mx-0 relative"
          >
            {/* Back to Card Button */}
            <button
              onClick={handleScrollBackToCard}
              className="absolute top-4 right-4 bg-dark hover:bg-deepPurple text-lightPink p-2 rounded-full transition-colors duration-200"
              title="Back to role card"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </button>

            <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
              <span className="mr-2">🎯</span>
              Skills Gap Analysis: {skillsGapAnalysis.roleTitle}
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-dark/50 rounded-lg">
                <div className="text-2xl font-bold text-lightPink">
                  {skillsGapAnalysis.overallMatch}%
                </div>
                <div className="text-sm text-lightPink">Overall Match</div>
              </div>
              <div className="text-center p-4 bg-dark/50 rounded-lg">
                <div className="text-2xl font-bold text-lightPink">
                  {skillsGapAnalysis.matchingSkills.length}
                </div>
                <div className="text-sm text-lightPink">Skills You Have</div>
              </div>
              <div className="text-center p-4 bg-dark/50 rounded-lg">
                <div className="text-2xl font-bold text-lightPink">
                  {skillsGapAnalysis.missingSkills.length}
                </div>
                <div className="text-sm text-lightPink">Skills to Learn</div>
              </div>
            </div>

            {skillsGapAnalysis.matchingSkills.length > 0 && (
              <div className="mt-4">
                <h4 className="font-medium text-lightPink mb-2">✅ Skills you already have:</h4>
                <div className="flex flex-wrap gap-2">
                  {skillsGapAnalysis.matchingSkills.map((skill, index) => (
                    <span key={index} className="px-3 py-1 bg-lightPink/20 text-lightPink rounded-full text-sm border border-lightPink/30">
                      {skill.skill} ({skill.proficiency})
                    </span>
                  ))}
                </div>
              </div>
            )}

            {skillsGapAnalysis.missingSkills.length > 0 && (
              <div className="mt-4">
                <h4 className="font-medium text-lightPink mb-2">📚 Skills to develop:</h4>
                <div className="flex flex-wrap gap-2">
                  {skillsGapAnalysis.missingSkills.map((skill, index) => (
                    <span key={index} className="px-3 py-1 bg-lightPink/20 text-lightPink rounded-full text-sm border border-lightPink/30">
                      {skill.skill} ({skill.proficiency})
                    </span>
                  ))}
                </div>
              </div>
            )}

            {skillsGapAnalysis.additionalSkills.length > 0 && (
              <div className="mt-4">
                <h4 className="font-medium text-lightPink mb-2">🌟 Additional skills you have:</h4>
                <div className="flex flex-wrap gap-2">
                  {skillsGapAnalysis.additionalSkills.map((skill, index) => (
                    <span key={index} className="px-3 py-1 bg-lightPink/20 text-lightPink rounded-full text-sm border border-lightPink/30">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Progress Bar */}
            <div className="mt-6">
              <div className="flex justify-between text-sm text-lightPink mb-2">
                <span>Skill Match Progress</span>
                <span>{skillsGapAnalysis.overallMatch}%</span>
              </div>
              <div className="w-full bg-dark/30 rounded-full h-3">
                <div 
                  className="bg-gradient-to-r from-lightPink to-secondary h-3 rounded-full transition-all duration-300"
                  style={{ width: `${skillsGapAnalysis.overallMatch}%` }}
                ></div>
              </div>
            </div>
          </div>
        )}

        {/* Career Roles List */}
        <div className="mx-2 sm:mx-0">
          {activeTab === 'explore' ? (
            <div>
              {loading ? (
                <CareerRolesList loading={true} />
              ) : error ? (
                <div className="bg-dark/50 border border-deepPink/30 rounded-lg p-6 text-center">
                  <div className="text-lightPink font-medium mb-2">{error}</div>
                </div>
              ) : roles.length === 0 ? (
                <div className="bg-dark/50 border border-deepPurple/30 rounded-lg p-8 text-center">
                  <div className="text-lightPink text-4xl mb-4">🎯</div>
                  <div className="text-lightPink mb-2 font-medium">No career roles match your criteria</div>
                  <div className="text-lightPink text-sm">Try adjusting your filters to see more opportunities</div>
                </div>
              ) : (
                <div>
                  <div className="mb-4 text-sm text-lightPink">
                    Found <strong>{roles.length}</strong> career role{roles.length !== 1 ? 's' : ''}
                  </div>
                  <div className="space-y-4">
                    {roles.map((role, index) => (
                      <RoleWithRef 
                        key={role.roleId || index}
                        role={role}
                        index={index}
                        isRecommendation={false}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div>
              {loading ? (
                <CareerRolesList loading={true} />
              ) : error ? (
                <div className="bg-dark/50 border border-deepPink/30 rounded-lg p-6 text-center">
                  <div className="text-lightPink font-medium mb-2">{error}</div>
                </div>
              ) : recommendations.length === 0 ? (
                <div className="bg-dark/50 border border-lightPink/30 rounded-lg p-6 text-center">
                  <div className="text-lightPink font-medium mb-2">No recommendations yet</div>
                  <div className="text-lightPink text-sm">Add skills to your profile to get personalized career recommendations</div>
                </div>
              ) : (
                <div>
                  <div className="mb-4 text-sm text-lightPink">
                    Based on your skills, here are <strong>{recommendations.length}</strong> recommended career paths
                  </div>
                  <div className="space-y-4">
                    {recommendations.map((rec, index) => (
                      <RoleWithRef 
                        key={rec.role.roleId || index}
                        role={{ ...rec.role, matchScore: rec.matchScore }}
                        index={index}
                        isRecommendation={true}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Help Section */}
        {!loading && !error && ((activeTab === 'explore' && roles.length > 0) || (activeTab === 'recommendations' && recommendations.length > 0)) && (
          <div className="mt-8 bg-dark/50 border border-lightPink/30 rounded-lg p-4 sm:p-6 mx-2 sm:mx-0">
            <div className="flex items-start">
              <span className="text-2xl mr-3 flex-shrink-0">💡</span>
              <div>
                <h4 className="font-semibold text-lightPink mb-2">
                  Tips for Career Planning
                </h4>
                <div className="text-sm text-lightPink space-y-1">
                  <p>• <strong>Skills Gap Analysis:</strong> Click "Analyze Skills Gap" to see what skills you need to develop</p>
                  <p>• <strong>Career Growth:</strong> Look at "Time to advance" to plan your progression timeline</p>
                  <p>• <strong>Personalized Recommendations:</strong> Update your skills in your profile for better matches</p>
                  <p>• <strong>Smooth Navigation:</strong> Use the arrow button in analysis results to return to the role card</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CareerPlanning;

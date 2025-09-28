import React, { useState } from 'react';
import { careerFields, skillCategories, modernJobRoles, educationLevels } from '../data/comprehensiveCareerData';

const SkillsAnalysis = () => {
  const [userSkills, setUserSkills] = useState([]);
  const [selectedField, setSelectedField] = useState('');
  const [selectedSubField, setSelectedSubField] = useState('');
  const [selectedRole, setSelectedRole] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('traditional'); // 'traditional' or 'modern'

  const handleSkillToggle = (skill) => {
    setUserSkills(prev => 
      prev.includes(skill) 
        ? prev.filter(s => s !== skill)
        : [...prev, skill]
    );
  };

  const handleFieldChange = (field) => {
    setSelectedField(field);
    setSelectedSubField('');
    setSelectedRole('');
  };

  const handleSubFieldChange = (subField) => {
    setSelectedSubField(subField);
    setSelectedRole('');
  };

  const handleRoleChange = (role) => {
    setSelectedRole(role);
  };

  // Get all available job roles from the selected sub-field
  const getAvailableRoles = () => {
    if (!selectedField || !selectedSubField) return [];
    return careerFields[selectedField]?.subFields[selectedSubField]?.jobRoles || [];
  };

  // Get modern job roles
  const getModernRoles = () => {
    return Object.keys(modernJobRoles);
  };

  // Get all available roles based on current selection
  const getAllAvailableRoles = () => {
    if (activeTab === 'modern') {
      return getModernRoles();
    }
    return getAvailableRoles();
  };

  const submitAnalysis = async (e) => {
    e.preventDefault();
    if (!selectedRole || userSkills.length === 0) return;
    
    setLoading(true);
    
    // Simulate analysis (replace with actual API call later)
    setTimeout(() => {
      let requiredSkills = [];
      let niceToHaveSkills = [];
      
      // Get skills based on the role type
      if (activeTab === 'modern' && modernJobRoles[selectedRole]) {
        requiredSkills = modernJobRoles[selectedRole].required;
        niceToHaveSkills = modernJobRoles[selectedRole].nice_to_have;
      } else if (selectedField && selectedSubField) {
        const subFieldData = careerFields[selectedField]?.subFields[selectedSubField];
        requiredSkills = subFieldData?.requiredSkills || [];
        niceToHaveSkills = subFieldData?.niceToHave || [];
      }
      
      const hasRequired = requiredSkills.filter(skill => userSkills.includes(skill));
      const missingRequired = requiredSkills.filter(skill => !userSkills.includes(skill));
      const hasNiceToHave = niceToHaveSkills.filter(skill => userSkills.includes(skill));
      const missingNiceToHave = niceToHaveSkills.filter(skill => !userSkills.includes(skill));
      
      const readinessScore = requiredSkills.length > 0 
        ? Math.round((hasRequired.length / requiredSkills.length) * 100)
        : Math.floor(Math.random() * 80) + 20;
      
      setAnalysis({
        role: selectedRole,
        field: selectedField,
        subField: selectedSubField,
        userSkillsCount: userSkills.length,
        readinessScore: readinessScore,
        hasRequired: hasRequired,
        missingRequired: missingRequired,
        hasNiceToHave: hasNiceToHave,
        missingNiceToHave: missingNiceToHave,
        totalRequiredSkills: requiredSkills.length,
        recommendations: getRecommendations(readinessScore, missingRequired)
      });
      setLoading(false);
    }, 1500);
  };

  const getRecommendations = (score, missingSkills) => {
    const baseRecommendations = [
      'Take online courses to improve relevant skills',
      'Practice interview questions for this field',
      'Network with professionals in this industry',
      'Build a portfolio showcasing your abilities'
    ];
    
    if (score < 40) {
      return [
        'Consider foundational courses in this field',
        'Gain practical experience through internships',
        'Focus on developing core competencies',
        ...baseRecommendations.slice(0, 2)
      ];
    } else if (score < 70) {
      return [
        'Enhance your existing skills with advanced training',
        'Seek mentorship from industry experts',
        ...baseRecommendations
      ];
    } else {
      return [
        'You\'re well-prepared! Focus on interview preparation',
        'Consider specialization in specific areas',
        'Build leadership and soft skills',
        ...baseRecommendations.slice(2)
      ];
    }
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-6xl mx-auto bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-8 shadow-2xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Comprehensive Skills Analysis</h1>
          <p className="text-slate-300">Explore traditional and modern career paths, analyze your skills gap, and get personalized recommendations.</p>
        </div>

        {/* Tab Navigation */}
        <div className="mb-8">
          <div className="border-b border-slate-700/50">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveTab('traditional')}
                className={`py-2 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                  activeTab === 'traditional'
                    ? 'border-blue-400 text-blue-400'
                    : 'border-transparent text-slate-400 hover:text-slate-300 hover:border-slate-500'
                }`}
              >
                🏛️ Traditional Careers
              </button>
              <button
                onClick={() => setActiveTab('modern')}
                className={`py-2 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                  activeTab === 'modern'
                    ? 'border-blue-400 text-blue-400'
                    : 'border-transparent text-slate-400 hover:text-slate-300 hover:border-slate-500'
                }`}
              >
                🚀 Modern Careers
              </button>
            </nav>
          </div>
        </div>

        <form onSubmit={submitAnalysis} className="space-y-6">
          {activeTab === 'traditional' ? (
            <>
              {/* Traditional Career Path Selection */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-slate-300 mb-2 font-medium">Career Field</label>
                  <select
                    value={selectedField}
                    onChange={(e) => handleFieldChange(e.target.value)}
                    className="w-full bg-slate-800/50 border border-slate-600/50 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select Field...</option>
                    {Object.keys(careerFields).map(field => (
                      <option key={field} value={field}>{field}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 mb-2 font-medium">Sub-Field</label>
                  <select
                    value={selectedSubField}
                    onChange={(e) => handleSubFieldChange(e.target.value)}
                    disabled={!selectedField}
                    className="w-full bg-slate-800/50 border border-slate-600/50 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-slate-700/50 disabled:text-slate-400"
                  >
                    <option value="">Select Sub-Field...</option>
                    {selectedField && Object.keys(careerFields[selectedField]?.subFields || {}).map(subField => (
                      <option key={subField} value={subField}>{subField}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 mb-2 font-medium">Job Role</label>
                  <select
                    value={selectedRole}
                    onChange={(e) => handleRoleChange(e.target.value)}
                    disabled={!selectedSubField}
                    className="w-full bg-slate-800/50 border border-slate-600/50 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-slate-700/50 disabled:text-slate-400"
                  >
                    <option value="">Select Role...</option>
                    {getAvailableRoles().map(role => (
                      <option key={role} value={role}>{role}</option>
                    ))}
                  </select>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Modern Career Selection */}
              <div>
                <label className="block text-slate-300 mb-2 font-medium">Modern Job Role</label>
                <select
                  value={selectedRole}
                  onChange={(e) => handleRoleChange(e.target.value)}
                  className="w-full bg-slate-800/50 border border-slate-600/50 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select Modern Role...</option>
                  {getModernRoles().map(role => (
                    <option key={role} value={role}>{role}</option>
                  ))}
                </select>
              </div>
            </>
          )}

          {/* Skills Selection */}
          {selectedRole && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white">Select Your Current Skills:</h3>
              
              {Object.entries(skillCategories).map(([category, skills]) => (
                <div key={category} className="border border-slate-600/50 rounded-lg p-4 bg-slate-800/30">
                  <h4 className="font-medium text-slate-300 mb-3">{category}:</h4>
                  <div className="flex flex-wrap gap-2">
                    {skills.map(skill => (
                      <button
                        key={skill}
                        type="button"
                        onClick={() => handleSkillToggle(skill)}
                        className={`px-3 py-1 rounded-full text-sm font-medium transition-all duration-300 ${
                          userSkills.includes(skill)
                            ? 'bg-blue-500 text-white shadow-lg'
                            : 'bg-slate-700 text-slate-300 hover:bg-slate-600 hover:text-white'
                        }`}
                      >
                        {skill}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          <button
            type="submit"
            disabled={loading || !selectedRole || userSkills.length === 0}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 disabled:from-slate-600 disabled:to-slate-700 text-white font-medium py-3 px-6 rounded-lg transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-xl disabled:shadow-none"
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Analyzing...
              </>
            ) : (
              'Analyze Skills Gap'
            )}
          </button>
        </form>

        {analysis && (
          <div className="mt-8 space-y-6">
            <div className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 rounded-xl p-6 border border-blue-500/30">
              <h3 className="text-xl font-bold mb-4 text-blue-400 flex items-center">
                📊 Analysis Results for: {analysis.role}
              </h3>
              
              {analysis.field && (
                <div className="mb-4 text-sm text-slate-300">
                  <span className="font-medium">Field:</span> {analysis.field} → {analysis.subField}
                </div>
              )}
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-slate-800/50 rounded-lg p-4 text-center shadow-lg border border-slate-700/50">
                  <div className="text-2xl font-bold text-blue-400">{analysis.userSkillsCount}</div>
                  <div className="text-sm text-slate-300">Skills Selected</div>
                </div>
                <div className="bg-slate-800/50 rounded-lg p-4 text-center shadow-lg border border-slate-700/50">
                  <div className={`text-2xl font-bold ${analysis.readinessScore >= 70 ? 'text-green-400' : analysis.readinessScore >= 40 ? 'text-yellow-400' : 'text-red-400'}`}>
                    {analysis.readinessScore}%
                  </div>
                  <div className="text-sm text-slate-300">Job Readiness</div>
                </div>
                <div className="bg-slate-800/50 rounded-lg p-4 text-center shadow-lg border border-slate-700/50">
                  <div className="text-2xl font-bold text-purple-400">{analysis.missingRequired.length}</div>
                  <div className="text-sm text-slate-300">Skills to Learn</div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                {/* Skills You Have */}
                <div className="bg-green-900/20 rounded-lg p-4 border border-green-500/30">
                  <h4 className="font-semibold text-green-400 mb-3">✅ Skills You Have:</h4>
                  
                  {analysis.hasRequired.length > 0 && (
                    <div className="mb-3">
                      <h5 className="font-medium text-green-300 mb-2">Required Skills:</h5>
                      <div className="flex flex-wrap gap-2">
                        {analysis.hasRequired.map((skill, i) => (
                          <span key={i} className="bg-green-600/20 text-green-300 px-3 py-1 rounded-full text-sm border border-green-500/30">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {analysis.hasNiceToHave.length > 0 && (
                    <div>
                      <h5 className="font-medium text-green-300 mb-2">Nice-to-Have Skills:</h5>
                      <div className="flex flex-wrap gap-2">
                        {analysis.hasNiceToHave.map((skill, i) => (
                          <span key={i} className="bg-green-600/20 text-green-300 px-3 py-1 rounded-full text-sm border border-green-500/30">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Skills to Learn */}
                <div className="bg-red-900/20 rounded-lg p-4 border border-red-500/30">
                  <h4 className="font-semibold text-red-400 mb-3">📚 Skills to Learn:</h4>
                  
                  {analysis.missingRequired.length > 0 && (
                    <div className="mb-3">
                      <h5 className="font-medium text-red-300 mb-2">Missing Required Skills:</h5>
                      <div className="flex flex-wrap gap-2">
                        {analysis.missingRequired.map((skill, i) => (
                          <span key={i} className="bg-red-600/20 text-red-300 px-3 py-1 rounded-full text-sm border border-red-500/30">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {analysis.missingNiceToHave.length > 0 && (
                    <div>
                      <h5 className="font-medium text-red-300 mb-2">Additional Skills to Consider:</h5>
                      <div className="flex flex-wrap gap-2">
                        {analysis.missingNiceToHave.map((skill, i) => (
                          <span key={i} className="bg-orange-600/20 text-orange-300 px-3 py-1 rounded-full text-sm border border-orange-500/30">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="bg-blue-900/20 rounded-lg p-4 border border-blue-500/30">
                <h4 className="font-semibold text-blue-400 mb-3">💡 Recommendations:</h4>
                <ul className="space-y-2">
                  {analysis.recommendations.map((rec, i) => (
                    <li key={i} className="flex items-start">
                      <span className="text-blue-400 mr-2 mt-1">✓</span>
                      <span className="text-slate-300">{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SkillsAnalysis;

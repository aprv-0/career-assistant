import React, { useState } from 'react';
import { jobRoles, skillCategories } from '../data/jobSkills';

const SkillsGapAnalysis = () => {
  const [selectedRole, setSelectedRole] = useState('');
  const [userSkills, setUserSkills] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [analysis, setAnalysis] = useState(null);

  const handleSkillToggle = (skill) => {
    setUserSkills(prev => 
      prev.includes(skill) 
        ? prev.filter(s => s !== skill)
        : [...prev, skill]
    );
  };

  const analyzeSkills = () => {
    if (!selectedRole) return;

    const roleRequirements = jobRoles[selectedRole];
    
    const hasRequired = roleRequirements.required.filter(skill => userSkills.includes(skill));
    const missingRequired = roleRequirements.required.filter(skill => !userSkills.includes(skill));
    const hasNiceToHave = roleRequirements.nice_to_have.filter(skill => userSkills.includes(skill));
    const missingNiceToHave = roleRequirements.nice_to_have.filter(skill => !userSkills.includes(skill));

    const readinessScore = (hasRequired.length / roleRequirements.required.length) * 100;

    setAnalysis({
      hasRequired,
      missingRequired,
      hasNiceToHave,
      missingNiceToHave,
      readinessScore: Math.round(readinessScore),
      totalRequiredSkills: roleRequirements.required.length,
      userHasRequired: hasRequired.length
    });

    setShowResults(true);
  };

  const resetAnalysis = () => {
    setSelectedRole('');
    setUserSkills([]);
    setShowResults(false);
    setAnalysis(null);
  };

  if (showResults && analysis) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-lg shadow-xl p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-slate-200 mb-4">Skills Gap Analysis Results</h2>
            <div className="inline-block bg-blue-100 text-blue-800 px-6 py-3 rounded-full text-xl font-semibold">
              {selectedRole}
            </div>
          </div>

          <div className="mb-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">{analysis.readinessScore}%</div>
              <div className="text-slate-400">Job Readiness Score</div>
              <div className="text-sm text-slate-400 mt-2">
                You have {analysis.userHasRequired} of {analysis.totalRequiredSkills} required skills
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-green-50 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-green-800 mb-4">✅ Skills You Have</h3>
              
              {analysis.hasRequired.length > 0 && (
                <div className="mb-4">
                  <h4 className="font-medium text-green-700 mb-2">Required Skills:</h4>
                  <div className="flex flex-wrap gap-2">
                    {analysis.hasRequired.map(skill => (
                      <span key={skill} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {analysis.hasNiceToHave.length > 0 && (
                <div>
                  <h4 className="font-medium text-green-700 mb-2">Nice-to-Have Skills:</h4>
                  <div className="flex flex-wrap gap-2">
                    {analysis.hasNiceToHave.map(skill => (
                      <span key={skill} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="bg-red-50 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-red-800 mb-4">📚 Skills to Learn</h3>
              
              {analysis.missingRequired.length > 0 && (
                <div className="mb-4">
                  <h4 className="font-medium text-red-700 mb-2">Missing Required Skills:</h4>
                  <div className="flex flex-wrap gap-2">
                    {analysis.missingRequired.map(skill => (
                      <span key={skill} className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {analysis.missingNiceToHave.length > 0 && (
                <div>
                  <h4 className="font-medium text-red-700 mb-2">Additional Skills to Consider:</h4>
                  <div className="flex flex-wrap gap-2">
                    {analysis.missingNiceToHave.map(skill => (
                      <span key={skill} className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="mt-8 bg-blue-50 rounded-lg p-6">
            <h3 className="text-xl font-semibold text-blue-800 mb-4">📈 Recommendations</h3>
            <div className="space-y-3 text-slate-300">
              {analysis.readinessScore >= 80 ? (
                <p>🎉 Great job! You're well-prepared for this role. Consider applying to positions and highlighting your strong skill set.</p>
              ) : analysis.readinessScore >= 60 ? (
                <p>👍 You're on the right track! Focus on learning the missing required skills to increase your competitiveness.</p>
              ) : (
                <p>💪 You have room to grow! Start with the required skills and consider taking online courses or building projects to gain experience.</p>
              )}
              
              {analysis.missingRequired.length > 0 && (
                <p>Priority: Focus on learning <strong>{analysis.missingRequired.slice(0, 3).join(', ')}</strong> first.</p>
              )}
            </div>
          </div>

          <div className="mt-8 text-center">
            <button 
              onClick={resetAnalysis}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors mr-4"
            >
              Analyze Another Role
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-2xl font-bold text-slate-200 mb-6">Skills Gap Analysis</h2>
        
        <div className="mb-8">
          <label className="block text-sm font-medium text-slate-300 mb-3">
            Select your target job role:
          </label>
          <select 
            value={selectedRole} 
            onChange={(e) => setSelectedRole(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Choose a role...</option>
            {Object.keys(jobRoles).map(role => (
              <option key={role} value={role}>{role}</option>
            ))}
          </select>
        </div>

        {selectedRole && (
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-slate-200 mb-4">
              Select your current skills:
            </h3>
            
            {Object.entries(skillCategories).map(([category, skills]) => (
              <div key={category} className="mb-6">
                <h4 className="font-medium text-slate-300 mb-3">{category} Skills:</h4>
                <div className="flex flex-wrap gap-3">
                  {skills.map(skill => (
                    <button
                      key={skill}
                      onClick={() => handleSkillToggle(skill)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                        userSkills.includes(skill)
                          ? 'bg-blue-500 text-white'
                          : 'bg-slate-800/50 text-slate-300 hover:bg-slate-700'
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

        {selectedRole && userSkills.length > 0 && (
          <div className="text-center">
            <button 
              onClick={analyzeSkills}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium transition-colors"
            >
              Analyze Skills Gap
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SkillsGapAnalysis;

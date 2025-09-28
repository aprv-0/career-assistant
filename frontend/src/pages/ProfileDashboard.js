import React, { useState, useEffect } from 'react';
import profileService from '../services/profileService';

const ProfileDashboard = () => {
  const [profile, setProfile] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('overview');
  const [editingSection, setEditingSection] = useState(null);

  useEffect(() => {
    fetchProfileData();
  }, []);

  const fetchProfileData = async () => {
    try {
      setLoading(true);
      const [profileResponse, analyticsResponse] = await Promise.all([
        profileService.getProfile(),
        profileService.getAnalytics().catch(() => ({ success: true, data: null }))
      ]);

      if (profileResponse.success) {
        setProfile(profileResponse.data);
      }

      if (analyticsResponse.success && analyticsResponse.data) {
        setAnalytics(analyticsResponse.data);
      }

      setError('');
    } catch (error) {
      console.error('Error fetching profile data:', error);
      setError('Please log in to view your profile');
    } finally {
      setLoading(false);
    }
  };

  const handleSectionUpdate = async (section, data) => {
    try {
      const response = await profileService.updateProfileSection(section, data);
      if (response.success) {
        setProfile(response.data);
        setEditingSection(null);
        // Refresh analytics after update
        const analyticsResponse = await profileService.getAnalytics();
        if (analyticsResponse.success) {
          setAnalytics(analyticsResponse.data);
        }
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      setError('Failed to update profile');
    }
  };

  const handleDeleteItem = async (section, itemId) => {
    try {
      await profileService.deleteProfileItem(section, itemId);
      // Refresh profile data
      fetchProfileData();
    } catch (error) {
      console.error('Error deleting item:', error);
      setError('Failed to delete item');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-slate-400">Loading your profile...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-400 text-4xl mb-4">⚠️</div>
          <h3 className="text-lg font-medium text-white mb-2">Unable to Load Profile</h3>
          <p className="text-slate-400 mb-4">{error}</p>
          <button
            onClick={fetchProfileData}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition duration-300"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-slate-900/50 backdrop-blur-sm border-b border-slate-700/50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-white">My Profile</h1>
              <p className="mt-2 text-lg text-slate-400">
                Manage your professional profile and career information
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => profileService.exportProfile()}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition duration-300 flex items-center gap-2"
              >
                📥 Export Profile
              </button>
              {analytics && (
                <div className="bg-blue-100 text-blue-800 px-4 py-2 rounded-lg">
                  <span className="font-medium">{analytics.completionScore}%</span> Complete
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Tab Navigation */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {[
                { id: 'overview', name: 'Overview', icon: '👤' },
                { id: 'personal', name: 'Personal Info', icon: '📝' },
                { id: 'education', name: 'Education', icon: '🎓' },
                { id: 'experience', name: 'Experience', icon: '💼' },
                { id: 'projects', name: 'Projects', icon: '🚀' },
                { id: 'settings', name: 'Settings', icon: '⚙️' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-2 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-slate-400 hover:text-slate-300 hover:border-gray-300'
                  }`}
                >
                  {tab.icon} {tab.name}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <OverviewTab 
            profile={profile} 
            analytics={analytics} 
            onEditSection={setEditingSection}
          />
        )}
        
        {activeTab === 'personal' && (
          <PersonalInfoTab 
            profile={profile}
            editingSection={editingSection}
            onEdit={setEditingSection}
            onSave={handleSectionUpdate}
            onCancel={() => setEditingSection(null)}
          />
        )}
        
        {activeTab === 'education' && (
          <EducationTab 
            profile={profile}
            editingSection={editingSection}
            onEdit={setEditingSection}
            onSave={handleSectionUpdate}
            onDelete={handleDeleteItem}
            onCancel={() => setEditingSection(null)}
          />
        )}
        
        {activeTab === 'experience' && (
          <ExperienceTab 
            profile={profile}
            editingSection={editingSection}
            onEdit={setEditingSection}
            onSave={handleSectionUpdate}
            onDelete={handleDeleteItem}
            onCancel={() => setEditingSection(null)}
          />
        )}
        
        {activeTab === 'projects' && (
          <ProjectsTab 
            profile={profile}
            editingSection={editingSection}
            onEdit={setEditingSection}
            onSave={handleSectionUpdate}
            onDelete={handleDeleteItem}
            onCancel={() => setEditingSection(null)}
          />
        )}
        
        {activeTab === 'settings' && (
          <SettingsTab 
            profile={profile}
            onSave={handleSectionUpdate}
          />
        )}
      </div>
    </div>
  );
};

// Overview Tab Component
const OverviewTab = ({ profile, analytics, onEditSection }) => {
  const completionScore = analytics?.completionScore || 0;
  const recommendations = analytics?.recommendations || [];
  const strengths = analytics?.strengths || [];

  return (
    <div className="space-y-8">
      {/* Profile Summary Card */}
      <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-lg shadow-xl p-6">
        <div className="flex items-center space-x-6">
          <div className="flex-shrink-0">
            <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center">
              {profile?.personalInfo?.profilePicture ? (
                <img 
                  src={profile.personalInfo.profilePicture} 
                  alt="Profile" 
                  className="w-24 h-24 rounded-full object-cover"
                />
              ) : (
                <span className="text-3xl text-blue-600">👤</span>
              )}
            </div>
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-white">
              {profile?.personalInfo?.firstName || 'Your'} {profile?.personalInfo?.lastName || 'Name'}
            </h2>
            <p className="text-lg text-slate-400 mb-2">
              {profile?.personalInfo?.headline || 'Add your professional headline'}
            </p>
            <p className="text-slate-400">
              {profile?.personalInfo?.bio || 'Add a professional bio to tell your story'}
            </p>
            <div className="mt-4 flex gap-2">
              {profile?.location?.city && (
                <span className="bg-slate-800/50 text-slate-200 text-sm px-3 py-1 rounded-full">
                  📍 {profile.location.city}, {profile.location.country}
                </span>
              )}
              {profile?.experience?.length > 0 && (
                <span className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full">
                  💼 {profile.experience.length} Experience{profile.experience.length !== 1 ? 's' : ''}
                </span>
              )}
            </div>
          </div>
          <div className="flex-shrink-0">
            <button
              onClick={() => onEditSection('personalInfo')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition duration-300"
            >
              Edit Profile
            </button>
          </div>
        </div>
      </div>

      {/* Profile Completion */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Completion Score */}
        <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-lg shadow-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Profile Completion</h3>
          <div className="text-center">
            <div className="relative w-24 h-24 mx-auto mb-4">
              <svg className="w-24 h-24 transform -rotate-90">
                <circle
                  cx="48"
                  cy="48"
                  r="40"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  className="text-gray-200"
                />
                <circle
                  cx="48"
                  cy="48"
                  r="40"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  strokeDasharray={`${2 * Math.PI * 40}`}
                  strokeDashoffset={`${2 * Math.PI * 40 * (1 - completionScore / 100)}`}
                  className="text-blue-600 transition-all duration-300"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-bold text-blue-600">{completionScore}%</span>
              </div>
            </div>
            <p className="text-slate-400">
              {completionScore < 50 ? 'Getting Started' :
               completionScore < 80 ? 'Making Progress' : 'Almost Complete!'}
            </p>
          </div>
        </div>

        {/* Profile Views */}
        <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-lg shadow-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Profile Views</h3>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">
              {profile?.analytics?.profileViews || 0}
            </div>
            <p className="text-slate-400 mb-2">Total Views</p>
            <div className="text-sm text-slate-400">
              Last updated {new Date(profile?.analytics?.lastProfileUpdate || new Date()).toLocaleDateString()}
            </div>
          </div>
        </div>

        {/* Profile Strengths */}
        <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-lg shadow-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Profile Strengths</h3>
          {strengths.length > 0 ? (
            <div className="space-y-2">
              {strengths.slice(0, 3).map((strength, index) => (
                <div key={index} className="flex justify-between items-center">
                  <span className="text-sm text-slate-400">{strength.area}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-16 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-green-600 h-2 rounded-full"
                        style={{ width: `${strength.score}%` }}
                      ></div>
                    </div>
                    <span className="text-xs text-slate-400">{strength.score}%</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center text-slate-400">
              <div className="text-2xl mb-2">💪</div>
              <p className="text-sm">Complete your profile to see strengths</p>
            </div>
          )}
        </div>
      </div>

      {/* Recommendations */}
      {recommendations.length > 0 && (
        <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-lg shadow-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">🎯 Recommendations to Improve</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recommendations.slice(0, 4).map((rec, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-medium text-white">{rec.title}</h4>
                  <span className={`text-xs px-2 py-1 rounded ${
                    rec.priority === 'High' ? 'bg-red-100 text-red-800' :
                    rec.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-slate-800/50 text-slate-200'
                  }`}>
                    {rec.priority}
                  </span>
                </div>
                <p className="text-sm text-slate-400 mb-3">{rec.description}</p>
                <button
                  onClick={() => {
                    // Navigate to appropriate tab based on category
                    const tabMap = {
                      'Personal Info': 'personal',
                      'Education': 'education',
                      'Experience': 'experience',
                      'Projects': 'projects'
                    };
                    // This would need to be passed down from parent
                  }}
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                >
                  Complete Now →
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-lg shadow-lg p-4 text-center">
          <div className="text-2xl font-bold text-blue-600">{profile?.education?.length || 0}</div>
          <div className="text-sm text-slate-400">Education</div>
        </div>
        <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-lg shadow-lg p-4 text-center">
          <div className="text-2xl font-bold text-green-600">{profile?.experience?.length || 0}</div>
          <div className="text-sm text-slate-400">Experience</div>
        </div>
        <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-lg shadow-lg p-4 text-center">
          <div className="text-2xl font-bold text-purple-600">{profile?.projects?.length || 0}</div>
          <div className="text-sm text-slate-400">Projects</div>
        </div>
        <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-lg shadow-lg p-4 text-center">
          <div className="text-2xl font-bold text-orange-600">{profile?.certifications?.length || 0}</div>
          <div className="text-sm text-slate-400">Certificates</div>
        </div>
      </div>
    </div>
  );
};

// Personal Info Tab Component (simplified for now)
const PersonalInfoTab = ({ profile, editingSection, onEdit, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    firstName: profile?.personalInfo?.firstName || '',
    lastName: profile?.personalInfo?.lastName || '',
    headline: profile?.personalInfo?.headline || '',
    bio: profile?.personalInfo?.bio || '',
    phoneNumber: profile?.personalInfo?.phoneNumber || '',
    alternateEmail: profile?.personalInfo?.alternateEmail || ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave('personalInfo', formData);
  };

  if (editingSection === 'personalInfo') {
    return (
      <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-lg shadow-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-6">Edit Personal Information</h3>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">First Name</label>
              <input
                type="text"
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Last Name</label>
              <input
                type="text"
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Professional Headline</label>
            <input
              type="text"
              value={formData.headline}
              onChange={(e) => setFormData({ ...formData, headline: e.target.value })}
              placeholder="e.g., Full Stack Developer at Tech Company"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Bio</label>
            <textarea
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              rows={4}
              placeholder="Tell us about yourself, your experience, and career goals..."
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Phone Number</label>
              <input
                type="tel"
                value={formData.phoneNumber}
                onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Alternate Email</label>
              <input
                type="email"
                value={formData.alternateEmail}
                onChange={(e) => setFormData({ ...formData, alternateEmail: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          
          <div className="flex gap-3">
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition duration-300"
            >
              Save Changes
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="bg-slate-700 hover:bg-slate-600 text-slate-300 px-6 py-2 rounded-lg transition duration-300"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-lg shadow-xl p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-white">Personal Information</h3>
        <button
          onClick={() => onEdit('personalInfo')}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition duration-300"
        >
          Edit
        </button>
      </div>
      
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Name</label>
            <p className="text-white">
              {profile?.personalInfo?.firstName} {profile?.personalInfo?.lastName || 'Not specified'}
            </p>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Phone</label>
            <p className="text-white">{profile?.personalInfo?.phoneNumber || 'Not specified'}</p>
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1">Professional Headline</label>
          <p className="text-white">{profile?.personalInfo?.headline || 'Not specified'}</p>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1">Bio</label>
          <p className="text-white">{profile?.personalInfo?.bio || 'Not specified'}</p>
        </div>
      </div>
    </div>
  );
};

// Placeholder components for other tabs (we'll implement these next)
const EducationTab = ({ profile, onEdit }) => (
  <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-lg shadow-xl p-6">
    <div className="flex justify-between items-center mb-6">
      <h3 className="text-lg font-semibold text-white">Education</h3>
      <button 
        onClick={() => onEdit('education')}
        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition duration-300"
      >
        Add Education
      </button>
    </div>
    {profile?.education?.length > 0 ? (
      <div className="space-y-4">
        {profile.education.map((edu, index) => (
          <div key={index} className="border border-gray-200 rounded-lg p-4">
            <h4 className="font-medium text-white">{edu.degree} in {edu.field}</h4>
            <p className="text-slate-400">{edu.institution}</p>
            <p className="text-sm text-slate-400">{edu.startDate} - {edu.endDate || 'Present'}</p>
          </div>
        ))}
      </div>
    ) : (
      <div className="text-center py-8 text-slate-400">
        <div className="text-4xl mb-4">🎓</div>
        <p>No education added yet</p>
      </div>
    )}
  </div>
);

const ExperienceTab = ({ profile, onEdit }) => (
  <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-lg shadow-xl p-6">
    <div className="flex justify-between items-center mb-6">
      <h3 className="text-lg font-semibold text-white">Work Experience</h3>
      <button 
        onClick={() => onEdit('experience')}
        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition duration-300"
      >
        Add Experience
      </button>
    </div>
    {profile?.experience?.length > 0 ? (
      <div className="space-y-4">
        {profile.experience.map((exp, index) => (
          <div key={index} className="border border-gray-200 rounded-lg p-4">
            <h4 className="font-medium text-white">{exp.jobTitle}</h4>
            <p className="text-slate-400">{exp.company}</p>
            <p className="text-sm text-slate-400">{exp.startDate} - {exp.endDate || 'Present'}</p>
          </div>
        ))}
      </div>
    ) : (
      <div className="text-center py-8 text-slate-400">
        <div className="text-4xl mb-4">💼</div>
        <p>No experience added yet</p>
      </div>
    )}
  </div>
);

const ProjectsTab = ({ profile, onEdit }) => (
  <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-lg shadow-xl p-6">
    <div className="flex justify-between items-center mb-6">
      <h3 className="text-lg font-semibold text-white">Projects</h3>
      <button 
        onClick={() => onEdit('projects')}
        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition duration-300"
      >
        Add Project
      </button>
    </div>
    {profile?.projects?.length > 0 ? (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {profile.projects.map((project, index) => (
          <div key={index} className="border border-gray-200 rounded-lg p-4">
            <h4 className="font-medium text-white">{project.title}</h4>
            <p className="text-slate-400 text-sm mb-2">{project.description}</p>
            <p className="text-xs text-slate-400">{project.category}</p>
          </div>
        ))}
      </div>
    ) : (
      <div className="text-center py-8 text-slate-400">
        <div className="text-4xl mb-4">🚀</div>
        <p>No projects added yet</p>
      </div>
    )}
  </div>
);

const SettingsTab = ({ profile, onSave }) => (
  <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-lg shadow-xl p-6">
    <h3 className="text-lg font-semibold text-white mb-6">Profile Settings</h3>
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">Profile Visibility</label>
        <select className="w-full md:w-64 border border-gray-300 rounded-lg px-3 py-2">
          <option value="Private">Private</option>
          <option value="Public">Public</option>
          <option value="Connections Only">Connections Only</option>
        </select>
      </div>
      <div className="space-y-3">
        <label className="flex items-center">
          <input type="checkbox" className="mr-3" />
          <span className="text-slate-300">Allow recruiters to contact me</span>
        </label>
        <label className="flex items-center">
          <input type="checkbox" className="mr-3" />
          <span className="text-slate-300">Show salary expectations</span>
        </label>
        <label className="flex items-center">
          <input type="checkbox" className="mr-3" />
          <span className="text-slate-300">Email notifications for profile views</span>
        </label>
      </div>
    </div>
  </div>
);

export default ProfileDashboard;

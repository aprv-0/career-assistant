import React, { useState, useEffect } from 'react';
import progressService from '../services/progressService';

const ProgressTracker = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('overview');
  const [showCreateGoal, setShowCreateGoal] = useState(false);
  const [goals, setGoals] = useState([]);
  const [goalsLoading, setGoalsLoading] = useState(false);
  const [goalsError, setGoalsError] = useState(null);

  useEffect(() => {
    fetchDashboardData();
    fetchGoals();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const response = await progressService.getDashboard();
      
      if (response.success) {
        setDashboardData(response.data);
        setError('');
      } else {
        setError('Failed to load dashboard data');
      }
    } catch (error) {
      console.error('Error fetching dashboard:', error);
      setError('Please log in to view your progress');
    } finally {
      setLoading(false);
    }
  };

  const fetchGoals = async () => {
    try {
      setGoalsLoading(true);
      setGoalsError(null);
      const response = await progressService.getGoals();
      
      if (response.success) {
        setGoals(response.data || []);
      } else {
        setGoalsError('Failed to load goals');
      }
    } catch (error) {
      console.error('Error fetching goals:', error);
      setGoalsError('Please log in to view your goals');
    } finally {
      setGoalsLoading(false);
    }
  };

  const handleCreateGoal = async (newGoal) => {
    try {
      setGoalsLoading(true);
      setGoalsError(null);
      
      const response = await progressService.createGoal({
        title: newGoal.title,
        description: newGoal.description,
        category: newGoal.category,
        priority: newGoal.priority,
        targetDate: newGoal.targetDate,
        reason: newGoal.reason,
        targetSkills: [],
        targetResources: [],
        milestones: [],
        benefits: [],
        rewards: []
      });
      
      if (response.success) {
        // Refresh goals list
        await fetchGoals();
        setShowCreateGoal(false);
      } else {
        setGoalsError('Failed to create goal');
      }
    } catch (error) {
      console.error('Error creating goal:', error);
      setGoalsError('Failed to create goal. Please try again.');
    } finally {
      setGoalsLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-lightPink mx-auto"></div>
          <p className="mt-4 text-lightPink">Loading your progress...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-lightPink text-4xl mb-4">⚠️</div>
          <h3 className="text-lg font-medium text-white mb-2">Unable to Load Progress</h3>
          <p className="text-lightPink mb-4">{error}</p>
          <button
            onClick={fetchDashboardData}
            className="bg-gradient-to-r from-richPurple to-deepPink hover:from-richPurple/90 hover:to-deepPink/90 text-white px-4 py-2 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Try Again
          </button>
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
            <h1 className="text-3xl font-bold bg-gradient-to-r from-lightPink to-secondary bg-clip-text text-transparent">Progress Tracker</h1>
            <p className="mt-2 text-lg text-lightPink">
              Track your learning journey, achievements, and goals
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Tab Navigation */}
        <div className="mb-8">
          <div className="border-b border-deepPurple/50">
            <nav className="-mb-px flex space-x-8">
              {[
                { id: 'overview', name: 'Overview', icon: '📊' },
                { id: 'achievements', name: 'Achievements', icon: '🏆' },
                { id: 'goals', name: 'Goals', icon: '🎯' },
                { id: 'activity', name: 'Activity', icon: '📈' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-2 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                    activeTab === tab.id
                      ? 'border-lightPink text-lightPink'
                      : 'border-deepPurple/50 text-lightPink hover:text-lightPink hover:border-primary-500'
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
          <OverviewTab data={dashboardData} />
        )}
        
        {activeTab === 'achievements' && (
          <AchievementsTab data={dashboardData?.achievements} />
        )}
        
        {activeTab === 'goals' && (
          <GoalsTab 
            data={goals} 
            loading={goalsLoading}
            error={goalsError}
            onCreateGoal={() => setShowCreateGoal(true)}
            onRefresh={fetchGoals}
          />
        )}
        
        {activeTab === 'activity' && (
          <ActivityTab data={dashboardData?.recentProgress} />
        )}

        {/* Create Goal Modal */}
        {showCreateGoal && (
          <CreateGoalModal 
            onClose={() => setShowCreateGoal(false)}
            onCreate={handleCreateGoal}
          />
        )}
      </div>
    </div>
  );
};

// Create Goal Modal Component
const CreateGoalModal = ({ onClose, onCreate }) => {
  const [goalData, setGoalData] = useState({
    title: '',
    description: '',
    category: 'Skill Development',
    priority: 'Medium',
    targetDate: '',
    reason: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (goalData.title && goalData.description && goalData.targetDate && goalData.reason) {
      onCreate(goalData);
    }
  };

  const categories = [
    'Skill Development',
    'Career Advancement',
    'Certification',
    'Project Completion',
    'Learning Habit',
    'Knowledge Expansion'
  ];

  const priorities = ['Low', 'Medium', 'High', 'Critical'];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-40 p-4">
      <div className="bg-dark backdrop-blur-sm border border-deepPurple/50 rounded-lg max-w-2xl w-full max-h-96 overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-semibold text-white">Create New Learning Goal</h3>
            <button
              onClick={onClose}
              className="text-lightPink hover:text-lightPink text-2xl"
            >
              ×
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-lightPink mb-2">Goal Title</label>
              <input
                type="text"
                value={goalData.title}
                onChange={(e) => setGoalData({ ...goalData, title: e.target.value })}
                className="w-full bg-dark border border-deepPurple/50 rounded-lg px-3 py-2 text-white placeholder-lightPink focus:outline-none focus:ring-2 focus:ring-lightPink focus:border-deepPurple/50"
                placeholder="e.g., Master React.js Development"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-lightPink mb-2">Description</label>
              <textarea
                value={goalData.description}
                onChange={(e) => setGoalData({ ...goalData, description: e.target.value })}
                rows={3}
                className="w-full bg-dark border border-deepPurple/50 rounded-lg px-3 py-2 text-white placeholder-lightPink focus:outline-none focus:ring-2 focus:ring-lightPink focus:border-deepPurple/50"
                placeholder="Describe what you want to achieve and how you'll measure success..."
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-lightPink mb-2">Category</label>
                <select
                  value={goalData.category}
                  onChange={(e) => setGoalData({ ...goalData, category: e.target.value })}
                  className="w-full bg-dark border border-deepPurple/50 rounded-lg px-3 py-2 text-white placeholder-lightPink focus:outline-none focus:ring-2 focus:ring-lightPink focus:border-deepPurple/50"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-lightPink mb-2">Priority</label>
                <select
                  value={goalData.priority}
                  onChange={(e) => setGoalData({ ...goalData, priority: e.target.value })}
                  className="w-full bg-dark border border-deepPurple/50 rounded-lg px-3 py-2 text-white placeholder-lightPink focus:outline-none focus:ring-2 focus:ring-lightPink focus:border-deepPurple/50"
                >
                  {priorities.map(priority => (
                    <option key={priority} value={priority}>{priority}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-lightPink mb-2">Target Completion Date</label>
              <input
                type="date"
                value={goalData.targetDate}
                onChange={(e) => setGoalData({ ...goalData, targetDate: e.target.value })}
                className="w-full bg-dark border border-deepPurple/50 rounded-lg px-3 py-2 text-white placeholder-lightPink focus:outline-none focus:ring-2 focus:ring-lightPink focus:border-deepPurple/50"
                min={new Date().toISOString().split('T')[0]}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-lightPink mb-2">Why is this important to you?</label>
              <textarea
                value={goalData.reason}
                onChange={(e) => setGoalData({ ...goalData, reason: e.target.value })}
                rows={2}
                className="w-full bg-dark border border-deepPurple/50 rounded-lg px-3 py-2 text-white placeholder-lightPink focus:outline-none focus:ring-2 focus:ring-lightPink focus:border-deepPurple/50"
                placeholder="Your motivation and the benefits you expect..."
                required
              />
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="submit"
                className="bg-gradient-to-r from-richPurple to-deepPink hover:from-richPurple/90 hover:to-deepPink/90 text-white px-6 py-2 rounded-lg transition duration-300"
              >
                Create Goal
              </button>
              <button
                type="button"
                onClick={onClose}
                className="bg-gradient-to-r from-deepPurple to-richPurple hover:from-deepPurple/90 hover:to-richPurple/90 text-lightPink px-6 py-2 rounded-lg transition-all duration-300"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

// Overview Tab Component
const OverviewTab = ({ data }) => {
  const stats = data?.overallStats || {};
  const streakData = data?.streakData || {};
  const skillProgress = data?.skillProgress || [];

  return (
    <div className="space-y-8">
      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Courses Completed"
          value={stats.completedResources || 0}
          total={stats.totalResources || 0}
          icon="📚"
          color="blue"
        />
        <StatCard
          title="Learning Hours"
          value={`${stats.totalHours || 0}h`}
          subtitle={`${stats.inProgressResources || 0} in progress`}
          icon="⏰"
          color="green"
        />
        <StatCard
          title="Current Streak"
          value={`${streakData.currentStreak || 0} days`}
          subtitle={`Best: ${streakData.longestStreak || 0} days`}
          icon="🔥"
          color="orange"
        />
        <StatCard
          title="Goals Achieved"
          value={stats.completedGoals || 0}
          total={stats.totalGoals || 0}
          icon="🎯"
          color="purple"
        />
      </div>

      {/* Progress Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Completion Rate Chart */}
        <div className="bg-dark backdrop-blur-sm border border-deepPurple/50 rounded-lg shadow-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Learning Progress</h3>
          <div className="space-y-4">
            <div className="flex justify-between text-sm">
              <span>Overall Completion Rate</span>
              <span className="font-medium">{stats.completionRate || 0}%</span>
            </div>
            <div className="w-full bg-dark/30 rounded-full h-3">
              <div
                className="bg-gradient-to-r from-richPurple to-deepPink h-3 rounded-full transition-all duration-300"
                style={{ width: `${stats.completionRate || 0}%` }}
              ></div>
            </div>
            
            <div className="flex justify-between text-sm">
              <span>Goal Achievement Rate</span>
              <span className="font-medium">{stats.goalCompletionRate || 0}%</span>
            </div>
            <div className="w-full bg-dark/30 rounded-full h-3">
              <div
                className="bg-gradient-to-r from-richPurple to-deepPink h-3 rounded-full transition-all duration-300"
                style={{ width: `${stats.goalCompletionRate || 0}%` }}
              ></div>
            </div>
            
            <div className="pt-4 border-t">
              <div className="flex justify-between text-sm text-lightPink">
                <span>Average Rating</span>
                <span className="flex items-center">
                  ⭐ {stats.averageRating || 0}/5
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Streak Calendar */}
        <div className="bg-dark backdrop-blur-sm border border-deepPurple/50 rounded-lg shadow-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Learning Streak</h3>
          <div className="text-center">
            <div className="text-4xl mb-2">🔥</div>
            <div className="text-3xl font-bold text-lightPink mb-2">
              {streakData.currentStreak || 0}
            </div>
            <div className="text-lightPink mb-4">Day Streak</div>
            
            <div className="grid grid-cols-7 gap-1 mb-4">
              {[...Array(7)].map((_, i) => (
                <div key={i} className="text-xs text-center py-1">
                  {['S', 'M', 'T', 'W', 'T', 'F', 'S'][i]}
                </div>
              ))}
              {[...Array(7)].map((_, i) => (
                <div
                  key={i}
                  className={`h-8 rounded ${
                    i < (streakData.studyDaysThisWeek || 0) 
                      ? 'bg-lightPink/30' 
                      : 'bg-dark'
                  }`}
                ></div>
              ))}
            </div>
            
            <div className="text-sm text-lightPink">
              {streakData.studyDaysThisWeek || 0} study days this week
            </div>
          </div>
        </div>
      </div>

      {/* Skill Progress */}
      {skillProgress.length > 0 && (
        <div className="bg-dark backdrop-blur-sm border border-deepPurple/50 rounded-lg shadow-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Skill Progress</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {skillProgress.slice(0, 6).map((skill, index) => (
              <div key={index} className="border border-deepPurple/50 rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-medium text-white">{skill.skill.name}</h4>
                  <span className="text-sm text-lightPink">{skill.skill.category}</span>
                </div>
                <div className="flex justify-between text-sm text-lightPink mb-2">
                  <span>{skill.levels.current} → {skill.levels.target}</span>
                  <span>{skill.resources.completed}/{skill.resources.total} resources</span>
                </div>
                <div className="w-full bg-dark/30 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-richPurple to-deepPink h-2 rounded-full"
                    style={{ width: `${skill.resources.completionRate}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// Achievements Tab Component
const AchievementsTab = ({ data }) => {
  const earned = data?.earned || [];
  const inProgress = data?.inProgress || [];

  return (
    <div className="space-y-8">
      {/* Achievement Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-dark backdrop-blur-sm border border-deepPurple/50 rounded-lg shadow-xl p-6 text-center">
          <div className="text-2xl font-bold text-lightPink">{earned.length}</div>
          <div className="text-lightPink">Achievements Earned</div>
        </div>
        <div className="bg-dark backdrop-blur-sm border border-deepPurple/50 rounded-lg shadow-xl p-6 text-center">
          <div className="text-2xl font-bold text-lightPink">{data?.totalPoints || 0}</div>
          <div className="text-lightPink">Total Points</div>
        </div>
        <div className="bg-dark backdrop-blur-sm border border-deepPurple/50 rounded-lg shadow-xl p-6 text-center">
          <div className="text-2xl font-bold text-lightPink">{inProgress.length}</div>
          <div className="text-lightPink">In Progress</div>
        </div>
      </div>

      {/* Earned Achievements */}
      {earned.length > 0 && (
        <div className="bg-dark backdrop-blur-sm border border-deepPurple/50 rounded-lg shadow-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">🏆 Earned Achievements</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {earned.map((achievement) => (
              <AchievementCard key={achievement.id} achievement={achievement} earned={true} />
            ))}
          </div>
        </div>
      )}

      {/* In Progress Achievements */}
      {inProgress.length > 0 && (
        <div className="bg-dark backdrop-blur-sm border border-deepPurple/50 rounded-lg shadow-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">🎯 In Progress</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {inProgress.map((achievement) => (
              <AchievementCard key={achievement.id} achievement={achievement} earned={false} />
            ))}
          </div>
        </div>
      )}

      {earned.length === 0 && inProgress.length === 0 && (
        <div className="text-center py-12">
          <div className="text-lightPink text-4xl mb-4">🏆</div>
          <h3 className="text-lg font-medium text-white mb-2">No achievements yet</h3>
          <p className="text-lightPink">Complete some learning activities to start earning achievements!</p>
        </div>
      )}
    </div>
  );
};

// Goals Tab Component - Updated with loading, error, and refresh functionality
const GoalsTab = ({ data, loading, error, onCreateGoal, onRefresh }) => {
  const goals = data || [];

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold text-white">Learning Goals</h2>
          <button 
            onClick={onCreateGoal}
            className="bg-gradient-to-r from-richPurple to-deepPink hover:from-richPurple/90 hover:to-deepPink/90 text-white px-4 py-2 rounded-lg transition duration-300 flex items-center gap-2"
          >
            <span>➕</span> Create New Goal
          </button>
        </div>
        
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <div className="ml-3 text-lightPink">Loading goals...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold text-white">Learning Goals</h2>
          <button 
            onClick={onCreateGoal}
            className="bg-gradient-to-r from-richPurple to-deepPink hover:from-richPurple/90 hover:to-deepPink/90 text-white px-4 py-2 rounded-lg transition duration-300 flex items-center gap-2"
          >
            <span>➕</span> Create New Goal
          </button>
        </div>
        
        <div className="bg-deepPurple/20 border border-deepPink/30 rounded-lg p-6 text-center">
          <div className="text-lightPink font-medium mb-2">Error Loading Goals</div>
          <div className="text-lightPink text-sm mb-4">{error}</div>
          <button 
            onClick={onRefresh}
            className="bg-gradient-to-r from-deepPink to-richPurple hover:from-deepPink/90 hover:to-richPurple/90 text-white px-4 py-2 rounded-md text-sm font-medium"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-white">Learning Goals</h2>
        <button 
          onClick={onCreateGoal}
          className="bg-gradient-to-r from-richPurple to-deepPink hover:from-richPurple/90 hover:to-deepPink/90 text-white px-4 py-2 rounded-lg transition duration-300 flex items-center gap-2"
        >
          <span>➕</span> Create New Goal
        </button>
      </div>

      {goals.length > 0 ? (
        goals.map((goal) => (
          <GoalCard key={goal._id || goal.id} goal={goal} />
        ))
      ) : (
        <div className="text-center py-12">
          <div className="text-lightPink text-4xl mb-4">🎯</div>
          <h3 className="text-lg font-medium text-white mb-2">No active goals</h3>
          <p className="text-lightPink mb-4">Set learning goals to track your progress and stay motivated!</p>
          <button 
            onClick={onCreateGoal}
            className="bg-gradient-to-r from-richPurple to-deepPink hover:from-richPurple/90 hover:to-deepPink/90 text-white px-4 py-2 rounded-lg transition duration-300"
          >
            Create Your First Goal
          </button>
        </div>
      )}
    </div>
  );
};

// Activity Tab Component
const ActivityTab = ({ data }) => {
  const activities = data || [];

  return (
    <div className="bg-dark backdrop-blur-sm border border-deepPurple/50 rounded-lg shadow-xl">
      <div className="p-6 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-white">Recent Learning Activity</h3>
      </div>
      
      {activities.length > 0 ? (
        <div className="divide-y divide-gray-200">
          {activities.map((activity, index) => (
            <ActivityItem key={index} activity={activity} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="text-lightPink text-4xl mb-4">📈</div>
          <h3 className="text-lg font-medium text-white mb-2">No recent activity</h3>
          <p className="text-lightPink">Start learning to see your progress here!</p>
        </div>
      )}
    </div>
  );
};

// Utility Components
const StatCard = ({ title, value, total, subtitle, icon, color }) => {
  const colorClasses = {
    blue: 'text-lightPink bg-blue-100',
    green: 'text-green-400 bg-dark/20',
    orange: 'text-lightPink bg-dark/20',
    purple: 'text-purple-400 bg-purple-900/20'
  };

  return (
    <div className="bg-dark backdrop-blur-sm border border-deepPurple/50 rounded-lg shadow-xl p-6">
      <div className="flex items-center">
        <div className={`${colorClasses[color]} rounded-lg p-3 mr-4`}>
          <span className="text-2xl">{icon}</span>
        </div>
        <div className="flex-1">
          <p className="text-sm font-medium text-lightPink">{title}</p>
          <div className="flex items-baseline">
            <p className="text-2xl font-semibold text-white">{value}</p>
            {total && <span className="text-sm text-lightPink ml-1">/ {total}</span>}
          </div>
          {subtitle && <p className="text-sm text-lightPink">{subtitle}</p>}
        </div>
      </div>
    </div>
  );
};

const AchievementCard = ({ achievement, earned }) => {
  const typeColors = {
    Bronze: 'border-yellow-600 bg-yellow-50',
    Silver: 'border-lightPink/50 bg-dark/50',
    Gold: 'border-yellow-400 bg-yellow-50',
    Platinum: 'border-deepPurple/50 bg-dark/50',
    Special: 'border-green-400 bg-green-50'
  };

  return (
    <div className={`border-2 rounded-lg p-4 ${typeColors[achievement.type]} ${earned ? 'opacity-100' : 'opacity-75'}`}>
      <div className="text-center">
        <div className="text-3xl mb-2">{achievement.icon}</div>
        <h4 className="font-semibold text-white mb-1">{achievement.name}</h4>
        <p className="text-sm text-lightPink mb-2">{achievement.description}</p>
        <div className="flex justify-center gap-2 text-xs">
          <span className="bg-dark text-lightPink px-2 py-1 rounded border border-deepPurple/50">{achievement.type}</span>
          <span className="bg-dark text-lightPink px-2 py-1 rounded border border-deepPurple/50">{achievement.category}</span>
        </div>
        
        {!earned && achievement.progress && (
          <div className="mt-3">
            <div className="text-xs text-lightPink mb-1">
              {achievement.progress.current} / {achievement.progress.target}
            </div>
            <div className="w-full bg-dark/30 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-richPurple to-deepPink h-2 rounded-full"
                style={{ width: `${achievement.progress.percentage}%` }}
              ></div>
            </div>
          </div>
        )}
        
        {earned && (
          <div className="mt-2 text-xs text-lightPink">
            Earned {new Date(achievement.earnedAt).toLocaleDateString()}
          </div>
        )}
      </div>
    </div>
  );
};

const GoalCard = ({ goal }) => {
  const priorityColors = {
    Low: 'bg-dark text-slate-200',
    Medium: 'bg-dark/20 text-lightPink',
    High: 'bg-dark/20 text-lightPink',
    Critical: 'bg-deepPurple/20 text-lightPink'
  };

  // Calculate days remaining from backend data
  const targetDate = goal.timeline?.targetDate || goal.targetDate;
  const daysRemaining = Math.ceil((new Date(targetDate) - new Date()) / (1000 * 60 * 60 * 24));
  const isOverdue = daysRemaining < 0;
  const isUrgent = daysRemaining <= 7 && daysRemaining >= 0;

  // Get progress from backend data
  const progress = goal.progress?.percentage || 0;

  return (
    <div className="bg-dark backdrop-blur-sm border border-deepPurple/50 rounded-lg shadow-xl p-6">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h4 className="text-lg font-semibold text-white mb-2">{goal.title}</h4>
          <p className="text-lightPink text-sm mb-2">{goal.description}</p>
          <div className="flex gap-2">
            <span className={`text-xs px-2 py-1 rounded ${priorityColors[goal.priority]}`}>
              {goal.priority} Priority
            </span>
            <span className="text-xs bg-purple-900/20 text-purple-300 px-2 py-1 rounded border border-purple-500/30">
              {goal.category}
            </span>
            <span className="text-xs bg-dark/20 text-lightPink px-2 py-1 rounded border border-lightPink/30">
              {goal.status || 'Planning'}
            </span>
          </div>
        </div>
        <div className="text-right">
          <div className={`text-sm font-medium ${isOverdue ? 'text-red-600' : isUrgent ? 'text-lightPink' : 'text-lightPink'}`}>
            {isOverdue ? `${Math.abs(daysRemaining)} days overdue` :
             daysRemaining === 0 ? 'Due today' :
             `${daysRemaining} days left`}
          </div>
          <div className="text-xs text-lightPink">
            {new Date(targetDate).toLocaleDateString()}
          </div>
        </div>
      </div>
      
      <div className="mb-4">
        <div className="flex justify-between text-sm mb-1">
          <span>Progress</span>
          <span>{progress}%</span>
        </div>
        <div className="w-full bg-dark/30 rounded-full h-2">
          <div
            className={`h-2 rounded-full ${progress >= 100 ? 'bg-gradient-to-r from-richPurple to-deepPink' : 'bg-gradient-to-r from-richPurple to-deepPink'}`}
            style={{ width: `${Math.min(progress, 100)}%` }}
          ></div>
        </div>
      </div>
      
      {goal.targetSkills && goal.targetSkills.length > 0 && (
        <div className="text-sm mb-2">
          <span className="text-lightPink">Target Skills: </span>
          {goal.targetSkills.map((skill, index) => (
            <span key={index} className="text-lightPink">
              {skill.skillId?.name || skill.name}{index < goal.targetSkills.length - 1 ? ', ' : ''}
            </span>
          ))}
        </div>
      )}

      {goal.motivation?.reason && (
        <div className="mt-3 p-3 bg-dark/20 border border-lightPink/30 rounded-lg">
          <p className="text-sm text-lightPink font-medium">Why this matters:</p>
          <p className="text-sm text-lightPink">{goal.motivation.reason}</p>
        </div>
      )}
    </div>
  );
};

const ActivityItem = ({ activity }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed': return 'text-green-400 bg-dark/20';
      case 'In Progress': return 'text-lightPink bg-dark/20';
      case 'Paused': return 'text-lightPink bg-dark/20';
      default: return 'text-lightPink bg-dark';
    }
  };

  return (
    <div className="p-6 hover:bg-dark/50 transition-colors">
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <h4 className="font-medium text-white mb-1">{activity.resource.title}</h4>
          <p className="text-sm text-lightPink mb-2">
            {activity.skill.name} • {activity.resource.provider}
          </p>
          <div className="flex items-center gap-4 text-sm text-lightPink">
            <span>⏱️ {activity.timeSpent}h</span>
            <span className={`px-2 py-1 rounded text-xs ${getStatusColor(activity.status)}`}>
              {activity.status}
            </span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-lg font-semibold text-lightPink mb-1">{activity.progress}%</div>
          <div className="text-xs text-lightPink">
            {new Date(activity.lastAccessed).toLocaleDateString()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressTracker;

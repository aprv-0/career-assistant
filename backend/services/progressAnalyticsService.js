const UserProgress = require('../models/UserProgress');
const { Achievement, UserAchievement } = require('../models/Achievement');
const LearningGoal = require('../models/LearningGoal');
const UserSkill = require('../models/UserSkill');
const LearningResource = require('../models/LearningResource');

class ProgressAnalyticsService {
  // Get comprehensive user progress dashboard
  async getUserDashboard(userId) {
    try {
      const [
        overallStats,
        recentProgress,
        achievements,
        activeGoals,
        streakData,
        skillProgress
      ] = await Promise.all([
        this.getOverallStats(userId),
        this.getRecentProgress(userId),
        this.getUserAchievements(userId),
        this.getActiveGoals(userId),
        this.getStreakData(userId),
        this.getSkillProgress(userId)
      ]);

      return {
        success: true,
        data: {
          overallStats,
          recentProgress,
          achievements,
          activeGoals,
          streakData,
          skillProgress
        }
      };
    } catch (error) {
      console.error('Error getting user dashboard:', error);
      return {
        success: false,
        message: error.message
      };
    }
  }

  // Get overall learning statistics
  async getOverallStats(userId) {
    try {
      const [
        totalResources,
        completedResources,
        inProgressResources,
        totalTimeSpent,
        averageRating,
        totalGoals,
        completedGoals
      ] = await Promise.all([
        UserProgress.countDocuments({ userId, isActive: true }),
        UserProgress.countDocuments({ userId, status: 'Completed', isActive: true }),
        UserProgress.countDocuments({ userId, status: 'In Progress', isActive: true }),
        UserProgress.aggregate([
          { $match: { userId, isActive: true } },
          { $group: { _id: null, total: { $sum: '$progress.timeSpent' } } }
        ]),
        UserProgress.aggregate([
          { $match: { userId, 'engagement.rating': { $exists: true }, isActive: true } },
          { $group: { _id: null, avgRating: { $avg: '$engagement.rating' } } }
        ]),
        LearningGoal.countDocuments({ userId, isActive: true }),
        LearningGoal.countDocuments({ userId, status: 'Completed', isActive: true })
      ]);

      const completionRate = totalResources > 0 ? Math.round((completedResources / totalResources) * 100) : 0;
      const totalHours = totalTimeSpent.length > 0 ? Math.round(totalTimeSpent[0].total / 60 * 100) / 100 : 0;
      const avgRating = averageRating.length > 0 ? Math.round(averageRating[0].avgRating * 10) / 10 : 0;

      return {
        totalResources,
        completedResources,
        inProgressResources,
        completionRate,
        totalHours,
        averageRating: avgRating,
        totalGoals,
        completedGoals,
        goalCompletionRate: totalGoals > 0 ? Math.round((completedGoals / totalGoals) * 100) : 0
      };
    } catch (error) {
      console.error('Error getting overall stats:', error);
      return {};
    }
  }

  // Get recent learning progress
  async getRecentProgress(userId, limit = 10) {
    try {
      const recentProgress = await UserProgress.find({
        userId,
        isActive: true,
        'progress.lastAccessed': { $exists: true }
      })
      .populate('resourceId', 'title provider resourceType duration')
      .populate('skillId', 'name category')
      .sort({ 'progress.lastAccessed': -1 })
      .limit(limit);

      return recentProgress.map(progress => ({
        id: progress._id,
        resource: {
          title: progress.resourceId?.title || 'Unknown Resource',
          provider: progress.resourceId?.provider || 'Unknown',
          type: progress.resourceId?.resourceType || 'Course'
        },
        skill: {
          name: progress.skillId?.name || 'Unknown Skill',
          category: progress.skillId?.category || 'General'
        },
        progress: progress.progress.percentage,
        status: progress.status,
        timeSpent: Math.round(progress.progress.timeSpent / 60 * 10) / 10, // Convert to hours
        lastAccessed: progress.progress.lastAccessed
      }));
    } catch (error) {
      console.error('Error getting recent progress:', error);
      return [];
    }
  }

  // Get user achievements
  async getUserAchievements(userId) {
    try {
      const userAchievements = await UserAchievement.find({ userId })
        .populate('achievementId')
        .sort({ earnedAt: -1 });

      const earnedAchievements = userAchievements
        .filter(ua => ua.isCompleted)
        .map(ua => ({
          id: ua._id,
          name: ua.achievementId.name,
          description: ua.achievementId.description,
          category: ua.achievementId.category,
          type: ua.achievementId.type,
          icon: ua.achievementId.icon,
          color: ua.achievementId.color,
          rarity: ua.achievementId.rarity,
          earnedAt: ua.earnedAt,
          points: ua.achievementId.rewards.points
        }));

      const inProgressAchievements = userAchievements
        .filter(ua => !ua.isCompleted)
        .map(ua => ({
          id: ua._id,
          name: ua.achievementId.name,
          description: ua.achievementId.description,
          category: ua.achievementId.category,
          type: ua.achievementId.type,
          icon: ua.achievementId.icon,
          progress: {
            current: ua.progress.current,
            target: ua.progress.target,
            percentage: Math.round((ua.progress.current / ua.progress.target) * 100)
          }
        }));

      return {
        earned: earnedAchievements,
        inProgress: inProgressAchievements,
        totalEarned: earnedAchievements.length,
        totalPoints: earnedAchievements.reduce((sum, ach) => sum + (ach.points || 0), 0)
      };
    } catch (error) {
      console.error('Error getting user achievements:', error);
      return { earned: [], inProgress: [], totalEarned: 0, totalPoints: 0 };
    }
  }

  // Get active learning goals
  async getActiveGoals(userId) {
    try {
      const activeGoals = await LearningGoal.find({
        userId,
        status: { $in: ['Planning', 'Active'] },
        isActive: true
      })
      .populate('targetSkills.skillId', 'name category')
      .populate('targetResources.resourceId', 'title provider')
      .sort({ priority: -1, 'timeline.targetDate': 1 });

      return activeGoals.map(goal => ({
        id: goal._id,
        title: goal.title,
        description: goal.description,
        category: goal.category,
        priority: goal.priority,
        progress: goal.progress.percentage,
        targetDate: goal.timeline.targetDate,
        daysRemaining: Math.ceil((new Date(goal.timeline.targetDate) - new Date()) / (1000 * 60 * 60 * 24)),
        status: goal.status,
        targetSkills: goal.targetSkills.map(ts => ({
          name: ts.skillId?.name || 'Unknown',
          category: ts.skillId?.category || 'General',
          targetLevel: ts.targetLevel
        })),
        resourcesCompleted: goal.progress.resourcesCompleted,
        totalResources: goal.progress.totalResources
      }));
    } catch (error) {
      console.error('Error getting active goals:', error);
      return [];
    }
  }

  // Get streak data
  async getStreakData(userId) {
    try {
      const streakInfo = await UserProgress.aggregate([
        { $match: { userId, isActive: true } },
        {
          $group: {
            _id: null,
            currentStreak: { $max: '$streakData.currentStreak' },
            longestStreak: { $max: '$streakData.longestStreak' },
            lastStudyDate: { $max: '$streakData.lastStudyDate' }
          }
        }
      ]);

      const streak = streakInfo.length > 0 ? streakInfo[0] : {
        currentStreak: 0,
        longestStreak: 0,
        lastStudyDate: null
      };

      // Calculate study days this week
      const weekStart = new Date();
      weekStart.setDate(weekStart.getDate() - weekStart.getDay());
      weekStart.setHours(0, 0, 0, 0);

      const studyDaysThisWeek = await UserProgress.distinct('progress.lastAccessed', {
        userId,
        'progress.lastAccessed': { $gte: weekStart },
        isActive: true
      });

      return {
        currentStreak: streak.currentStreak || 0,
        longestStreak: streak.longestStreak || 0,
        lastStudyDate: streak.lastStudyDate,
        studyDaysThisWeek: studyDaysThisWeek.length,
        isStreakActive: streak.lastStudyDate && 
          (new Date() - new Date(streak.lastStudyDate)) < (48 * 60 * 60 * 1000) // Within 48 hours
      };
    } catch (error) {
      console.error('Error getting streak data:', error);
      return {
        currentStreak: 0,
        longestStreak: 0,
        lastStudyDate: null,
        studyDaysThisWeek: 0,
        isStreakActive: false
      };
    }
  }

  // Get skill progress overview
async getSkillProgress(userId) {
  try {
    const UserSkill = require('../models/UserSkill');
    const userSkills = await UserSkill.find({ userId, isActive: true })
      .populate('skillId')
      .sort({ updatedAt: -1 });

    const skillsWithProgress = await Promise.all(
      userSkills.map(async (userSkill) => {
        // Defensive: skip if missing skill
        const skillId = userSkill.skillId && userSkill.skillId._id ? userSkill.skillId._id : null;
        if (!skillId) return null;

        const UserProgress = require('../models/UserProgress');
        const progressData = await UserProgress.find({
          userId,
          skillId: skillId,
          isActive: true
        });

        const totalResources = progressData.length;
        const completedResources = progressData.filter(p => p.status === 'Completed').length;
        const totalTimeSpent = progressData.reduce((sum, p) => sum + (p.progress.timeSpent || 0), 0);

        return {
          skill: {
            id: userSkill.skillId._id,
            name: userSkill.skillId.name,
            category: userSkill.skillId.category,
            marketDemand: userSkill.skillId.marketDemand
          },
          levels: {
            current: userSkill.currentLevel,
            target: userSkill.targetLevel
          },
          resources: {
            total: totalResources,
            completed: completedResources,
            completionRate: totalResources > 0 ? Math.round((completedResources / totalResources) * 100) : 0
          },
          timeSpent: Math.round(totalTimeSpent / 60 * 10) / 10, // Hours
          confidence: userSkill.selfAssessment?.confidence || 1,
          lastUpdated: userSkill.updatedAt
        };
      })
    );

    // Only include skills that are not null
    return skillsWithProgress.filter(Boolean);
  } catch (error) {
    console.error('Error getting skill progress:', error);
    return [];
  }
}

  // Update user progress
  async updateProgress(userId, resourceId, progressData) {
    try {
      const updatedProgress = await UserProgress.findOneAndUpdate(
        { userId, resourceId },
        {
          $set: {
            'progress.percentage': progressData.percentage,
            'progress.currentSection': progressData.currentSection,
            'progress.timeSpent': progressData.timeSpent,
            'progress.lastAccessed': new Date(),
            status: progressData.status || 'In Progress'
          },
          $push: progressData.sectionCompleted ? {
            'progress.sectionsCompleted': {
              sectionName: progressData.sectionCompleted,
              completedAt: new Date()
            }
          } : {}
        },
        { new: true, upsert: true }
      );

      // Update streak data
      await this.updateStreakData(userId);

      // Check for achievement unlocks
      await this.checkAchievements(userId);

      return {
        success: true,
        data: updatedProgress
      };
    } catch (error) {
      console.error('Error updating progress:', error);
      return {
        success: false,
        message: error.message
      };
    }
  }

  // Update streak data
  async updateStreakData(userId) {
    try {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const yesterday = new Date(today);
      yesterday.setDate(yesterday.getDate() - 1);

      // Check if user studied yesterday
      const studiedYesterday = await UserProgress.exists({
        userId,
        'progress.lastAccessed': {
          $gte: yesterday,
          $lt: today
        }
      });

      // Get current streak data
      const currentProgress = await UserProgress.findOne(
        { userId },
        { streakData: 1 }
      );

      let currentStreak = currentProgress?.streakData?.currentStreak || 0;
      let longestStreak = currentProgress?.streakData?.longestStreak || 0;

      // Update streak
      if (studiedYesterday) {
        currentStreak += 1;
      } else {
        currentStreak = 1; // Reset streak
      }

      // Update longest streak
      if (currentStreak > longestStreak) {
        longestStreak = currentStreak;
      }

      // Update all user progress records with new streak data
      await UserProgress.updateMany(
        { userId },
        {
          $set: {
            'streakData.currentStreak': currentStreak,
            'streakData.longestStreak': longestStreak,
            'streakData.lastStudyDate': new Date()
          }
        }
      );

      return { currentStreak, longestStreak };
    } catch (error) {
      console.error('Error updating streak data:', error);
      return null;
    }
  }

  // Check and unlock achievements
  async checkAchievements(userId) {
    try {
      const allAchievements = await Achievement.find({ isActive: true });
      const stats = await this.getOverallStats(userId);
      const streakData = await this.getStreakData(userId);

      for (const achievement of allAchievements) {
        let currentValue = 0;

        // Determine current value based on achievement criteria
        switch (achievement.criteria.type) {
          case 'courses_completed':
            currentValue = stats.completedResources;
            break;
          case 'learning_streak':
            currentValue = streakData.currentStreak;
            break;
          case 'time_spent':
            currentValue = Math.floor(stats.totalHours);
            break;
          case 'goals_achieved':
            currentValue = stats.completedGoals;
            break;
        }

        // Check if achievement should be unlocked
        const shouldUnlock = this.checkCriteria(
          currentValue,
          achievement.criteria.value,
          achievement.criteria.condition
        );

        // Update or create user achievement
        await UserAchievement.findOneAndUpdate(
          { userId, achievementId: achievement._id },
          {
            userId,
            achievementId: achievement._id,
            'progress.current': currentValue,
            'progress.target': achievement.criteria.value,
            isCompleted: shouldUnlock,
            ...(shouldUnlock && { earnedAt: new Date() })
          },
          { upsert: true, new: true }
        );
      }
    } catch (error) {
      console.error('Error checking achievements:', error);
    }
  }

  // Check if criteria is met
  checkCriteria(current, target, condition) {
    switch (condition) {
      case 'equals':
        return current === target;
      case 'greater_than':
        return current >= target;
      case 'less_than':
        return current <= target;
      default:
        return current >= target;
    }
  }
}

module.exports = new ProgressAnalyticsService();

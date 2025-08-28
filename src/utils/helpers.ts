// Helper functions for Vybe Social app

export const calculateLevel = (xp: number): number => {
  // Simple level calculation: every 1000 XP = 1 level
  return Math.floor(xp / 1000) + 1;
};

export const calculateXPToNextLevel = (xp: number): number => {
  const currentLevel = calculateLevel(xp);
  const xpForCurrentLevel = (currentLevel - 1) * 1000;
  const xpForNextLevel = currentLevel * 1000;
  return xpForNextLevel - xp;
};

export const formatDistance = (distance: string): string => {
  return distance;
};

export const formatTimestamp = (timestamp: string): string => {
  return timestamp;
};

export const getDifficultyColor = (difficulty: string): string => {
  switch (difficulty) {
    case 'Easy':
      return '#10B981';
    case 'Medium':
      return '#F59E0B';
    case 'Hard':
      return '#EF4444';
    default:
      return '#10B981';
  }
};

export const getCategoryColor = (category: string): string => {
  switch (category) {
    case 'Cafe':
      return '#F97316';
    case 'Viewpoint':
      return '#3B82F6';
    case 'Nature':
      return '#10B981';
    case 'Art':
      return '#8B5CF6';
    case 'Food':
      return '#EF4444';
    default:
      return '#6B7280';
  }
};

export const validateQuestData = (quest: any): boolean => {
  return quest.title && quest.description && quest.xpReward > 0;
};

export const validateSpotData = (spot: any): boolean => {
  return spot.name && spot.description && spot.category;
};

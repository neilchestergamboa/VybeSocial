import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Quest, Brand } from '../types';

const initialActiveQuests: Quest[] = [
  {
    id: '1',
    title: 'Local Coffee Hunt',
    description: 'Visit 5 local coffee shops and share your experience',
    difficulty: 'Easy',
    xpReward: 100,
    progress: 2,
    totalSteps: 5,
    duration: '7 days',
    participants: 12,
    isActive: true,
    icon: 'camera',
    coinReward: 50,
    isBrandQuest: false,
  },
  {
    id: '2',
    title: 'Nike Running Challenge',
    description: 'Complete 3 runs this week and track your progress',
    difficulty: 'Medium',
    xpReward: 200,
    progress: 1,
    totalSteps: 3,
    duration: '7 days',
    participants: 8,
    isActive: true,
    icon: 'heart',
    coinReward: 100,
    isBrandQuest: true,
    brand: {
      id: 'brand1',
      name: 'Nike',
      logo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100&h=100&fit=crop',
      description: 'Just Do It',
      website: 'nike.com',
      quests: ['1', '2'],
      rewards: [],
    },
    brandRewards: ['Free Nike Running App Premium', '20% off next purchase'],
  },
];

const initialAvailableQuests: Quest[] = [
  {
    id: '3',
    title: 'Red Bull Adventure',
    description: 'Find 3 extreme sports locations in your city',
    difficulty: 'Hard',
    xpReward: 300,
    progress: 0,
    totalSteps: 3,
    duration: '14 days',
    participants: 5,
    isActive: false,
    icon: 'people',
    coinReward: 150,
    isBrandQuest: true,
    brand: {
      id: 'brand2',
      name: 'Red Bull',
      logo: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=100&h=100&fit=crop',
      description: 'Gives You Wings',
      website: 'redbull.com',
      quests: ['3'],
      rewards: [],
    },
    brandRewards: ['Free Red Bull Energy Drinks', 'Exclusive event access'],
  },
  {
    id: '4',
    title: 'Starbucks Coffee Tour',
    description: 'Visit 5 different Starbucks locations and try new drinks',
    difficulty: 'Easy',
    xpReward: 150,
    progress: 0,
    totalSteps: 5,
    duration: '10 days',
    participants: 15,
    isActive: false,
    icon: 'camera',
    coinReward: 75,
    isBrandQuest: true,
    brand: {
      id: 'brand3',
      name: 'Starbucks',
      logo: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=100&h=100&fit=crop',
      description: 'Inspiring and nurturing the human spirit',
      website: 'starbucks.com',
      quests: ['4'],
      rewards: [],
    },
    brandRewards: ['Free drink voucher', 'Starbucks Rewards points'],
  },
  {
    id: '5',
    title: 'Photo-a-Day Challenge',
    description: 'Take one creative photo every day for a week',
    difficulty: 'Medium',
    xpReward: 100,
    progress: 0,
    totalSteps: 7,
    duration: '7 days',
    participants: 25,
    isActive: false,
    icon: 'camera',
    coinReward: 50,
    isBrandQuest: false,
  },
];

export default function QuestsScreen() {
  const [activeQuests, setActiveQuests] = useState<Quest[]>(initialActiveQuests);
  const [availableQuests, setAvailableQuests] = useState<Quest[]>(initialAvailableQuests);

  const handleCreateQuest = () => {
    Alert.alert(
      'Create New Quest',
      'This feature will allow you to create custom quests for your community!',
      [
        { text: 'OK', style: 'default' }
      ]
    );
  };

  const handleJoinQuest = (questId: string) => {
    const quest = availableQuests.find(q => q.id === questId);
    if (quest) {
      // Move quest from available to active
      const updatedQuest = { ...quest, isActive: true, participants: quest.participants + 1 };
      setActiveQuests(prev => [...prev, updatedQuest]);
      setAvailableQuests(prev => prev.filter(q => q.id !== questId));
      
      Alert.alert(
        'Quest Joined! 🎉',
        `You've joined "${quest.title}"! Start working towards ${quest.xpReward} XP and ${quest.coinReward} coins.`,
        [{ text: 'Let\'s Go!', style: 'default' }]
      );
    }
  };

  const handleUpdateProgress = (questId: string) => {
    setActiveQuests(prev => 
      prev.map(quest => {
        if (quest.id === questId && quest.progress < quest.totalSteps) {
          const newProgress = quest.progress + 1;
          const isCompleted = newProgress >= quest.totalSteps;
          
          if (isCompleted) {
            Alert.alert(
              'Quest Completed! 🏆',
              `Congratulations! You've earned ${quest.xpReward} XP and ${quest.coinReward} coins!`,
              [{ text: 'Awesome!', style: 'default' }]
            );
          }
          
          return { ...quest, progress: newProgress };
        }
        return quest;
      })
    );
  };

  const handleBrandQuestDetails = (quest: Quest) => {
    if (quest.brand) {
      Alert.alert(
        `${quest.brand.name} Quest`,
        `${quest.description}\n\nBrand Rewards:\n${quest.brandRewards?.map(reward => `• ${reward}`).join('\n')}\n\nVisit ${quest.brand.website} for more!`,
        [
          { text: 'Close', style: 'cancel' },
          { text: 'Join Quest', onPress: () => handleJoinQuest(quest.id) }
        ]
      );
    }
  };

  const getDifficultyColor = (difficulty: string) => {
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

  const getIconName = (icon: string) => {
    switch (icon) {
      case 'camera':
        return 'camera';
      case 'heart':
        return 'heart';
      case 'people':
        return 'people';
      case 'trophy':
        return 'trophy';
      default:
        return 'star';
    }
  };

  const getIconColor = (icon: string) => {
    switch (icon) {
      case 'camera':
        return '#8B5CF6';
      case 'heart':
        return '#EF4444';
      case 'people':
        return '#3B82F6';
      case 'trophy':
        return '#10B981';
      default:
        return '#F59E0B';
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>My Quests</Text>
        <TouchableOpacity style={styles.createButton} onPress={handleCreateQuest}>
          <Ionicons name="add" size={20} color="white" />
          <Text style={styles.createButtonText}>Create Quest</Text>
        </TouchableOpacity>
      </View>

      {/* Active Quests */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Active Quests ({activeQuests.length})</Text>
        {activeQuests.map((quest) => (
          <View key={quest.id} style={styles.questCard}>
            <View style={styles.questHeader}>
              <View style={[styles.questIcon, { backgroundColor: getIconColor(quest.icon) }]}>
                <Ionicons name={getIconName(quest.icon) as any} size={20} color="white" />
              </View>
              <View style={styles.questInfo}>
                <Text style={styles.questTitle}>{quest.title}</Text>
                <Text style={styles.questDescription}>{quest.description}</Text>
                <View style={styles.questMeta}>
                  <View style={[styles.difficultyBadge, { backgroundColor: getDifficultyColor(quest.difficulty) }]}>
                    <Text style={styles.difficultyText}>{quest.difficulty}</Text>
                  </View>
                  <Text style={styles.durationText}>{quest.duration}</Text>
                  <Text style={styles.participantsText}>{quest.participants} participants</Text>
                </View>
              </View>
              {/* Phase 2: Brand Badge */}
              {quest.isBrandQuest && quest.brand && (
                <TouchableOpacity style={styles.brandBadge} onPress={() => handleBrandQuestDetails(quest)}>
                  <Image source={{ uri: quest.brand.logo }} style={styles.brandLogo} />
                </TouchableOpacity>
              )}
            </View>
            
            {/* Phase 2: Rewards Display */}
            <View style={styles.rewardsContainer}>
              <View style={styles.rewardItem}>
                <Ionicons name="trophy" size={16} color="#FFD700" />
                <Text style={styles.rewardText}>{quest.xpReward} XP</Text>
              </View>
              <View style={styles.rewardItem}>
                <Ionicons name="diamond" size={16} color="#FFD700" />
                <Text style={styles.rewardText}>{quest.coinReward} Coins</Text>
              </View>
            </View>

            {/* Progress Bar */}
            <View style={styles.progressContainer}>
              <View style={styles.progressBar}>
                <View 
                  style={[
                    styles.progressFill, 
                    { width: `${(quest.progress / quest.totalSteps) * 100}%` }
                  ]} 
                />
              </View>
              <Text style={styles.progressText}>
                {quest.progress} / {quest.totalSteps} completed
              </Text>
            </View>

            {quest.progress < quest.totalSteps && (
              <TouchableOpacity 
                style={styles.updateButton} 
                onPress={() => handleUpdateProgress(quest.id)}
              >
                <Text style={styles.updateButtonText}>Update Progress</Text>
              </TouchableOpacity>
            )}
          </View>
        ))}
      </View>

      {/* Available Quests */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Available Quests</Text>
        {availableQuests.map((quest) => (
          <View key={quest.id} style={styles.questCard}>
            <View style={styles.questHeader}>
              <View style={[styles.questIcon, { backgroundColor: getIconColor(quest.icon) }]}>
                <Ionicons name={getIconName(quest.icon) as any} size={20} color="white" />
              </View>
              <View style={styles.questInfo}>
                <Text style={styles.questTitle}>{quest.title}</Text>
                <Text style={styles.questDescription}>{quest.description}</Text>
                <View style={styles.questMeta}>
                  <View style={[styles.difficultyBadge, { backgroundColor: getDifficultyColor(quest.difficulty) }]}>
                    <Text style={styles.difficultyText}>{quest.difficulty}</Text>
                  </View>
                  <Text style={styles.durationText}>{quest.duration}</Text>
                  <Text style={styles.participantsText}>{quest.participants} participants</Text>
                </View>
              </View>
              {/* Phase 2: Brand Badge */}
              {quest.isBrandQuest && quest.brand && (
                <TouchableOpacity style={styles.brandBadge} onPress={() => handleBrandQuestDetails(quest)}>
                  <Image source={{ uri: quest.brand.logo }} style={styles.brandLogo} />
                </TouchableOpacity>
              )}
            </View>
            
            {/* Phase 2: Rewards Display */}
            <View style={styles.rewardsContainer}>
              <View style={styles.rewardItem}>
                <Ionicons name="trophy" size={16} color="#FFD700" />
                <Text style={styles.rewardText}>{quest.xpReward} XP</Text>
              </View>
              <View style={styles.rewardItem}>
                <Ionicons name="diamond" size={16} color="#FFD700" />
                <Text style={styles.rewardText}>{quest.coinReward} Coins</Text>
              </View>
            </View>

            <TouchableOpacity 
              style={styles.joinButton} 
              onPress={() => handleJoinQuest(quest.id)}
            >
              <Text style={styles.joinButtonText}>Join Quest</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
  },
  createButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#000',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  createButtonText: {
    color: 'white',
    fontWeight: '600',
    marginLeft: 6,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 15,
  },
  questCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  questHeader: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  questIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  questInfo: {
    flex: 1,
  },
  questTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  questTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 4,
  },
  difficultyTag: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  difficultyText: {
    color: 'white',
    fontSize: 10,
    fontWeight: '600',
  },
  questDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  xpReward: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    textAlign: 'right',
  },
  progressSection: {
    marginBottom: 15,
  },
  progressText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  progressBar: {
    height: 6,
    backgroundColor: '#f0f0f0',
    borderRadius: 3,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#000',
    borderRadius: 3,
  },
  questFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  questMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  metaText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
  },
  joinButton: {
    backgroundColor: '#000',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  joinButtonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 14,
  },
  updateButton: {
    backgroundColor: '#000',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    alignSelf: 'flex-end',
  },
  updateButtonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 14,
  },
  // New styles for Phase 2
  rewardsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  rewardItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rewardText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#000',
    marginLeft: 4,
  },
  progressContainer: {
    alignItems: 'center',
    marginBottom: 15,
  },
  difficultyBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  durationText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 10,
  },
  participantsText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 10,
  },
  brandBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 30,
    height: 30,
    borderRadius: 15,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#000',
  },
  brandLogo: {
    width: '100%',
    height: '100%',
  },

});

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { User, ContentItem, AvatarSkin, AvatarAccessory, CreatorTool } from '../types';

const { width } = Dimensions.get('window');

const mockUser: User = {
  id: '1',
  username: 'VybeSeeker',
  title: 'Explorer & Quest Master',
  level: 7,
  xp: 750,
  xpToNextLevel: 1000,
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
  stats: {
    posts: 9,
    quests: 23,
    spots: 12,
    friends: 8,
  },
  // Phase 2: Advanced Avatar System
  avatarCustomization: {
    baseAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    skins: [
      {
        id: 'skin1',
        name: 'Cyber Punk',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
        price: 500,
        rarity: 'Epic',
        isOwned: true,
        isEquipped: false,
      },
      {
        id: 'skin2',
        name: 'Nature Explorer',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
        price: 1000,
        rarity: 'Legendary',
        isOwned: false,
        isEquipped: false,
      },
    ],
    accessories: [
      {
        id: 'acc1',
        name: 'Golden Crown',
        type: 'Hat',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face',
        price: 200,
        rarity: 'Rare',
        isOwned: true,
        isEquipped: true,
      },
    ],
    currentSkin: 'base',
    currentAccessories: ['acc1'],
  },
  coins: 1250,
  isCreator: true,
  creatorLevel: 3,
  followers: 1250,
  following: 89,
};

const mockCreatorTools: CreatorTool[] = [
  {
    id: 'tool1',
    name: 'Advanced Analytics',
    description: 'Track your content performance and audience insights',
    price: 500,
    type: 'Analytics',
    features: ['Engagement metrics', 'Follower growth', 'Content optimization'],
    isOwned: true,
  },
  {
    id: 'tool2',
    name: 'Merch Integration',
    description: 'Sell your own merchandise directly in the app',
    price: 1000,
    type: 'Merch Integration',
    features: ['Custom store', 'Payment processing', 'Inventory management'],
    isOwned: false,
  },
];

const mockContent: ContentItem[] = [
  {
    id: '1',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=300&fit=crop',
    xpReward: 100,
    type: 'quest',
    icon: 'trophy',
  },
  {
    id: '2',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=300&h=300&fit=crop',
    xpReward: 50,
    type: 'spot',
    icon: 'location',
  },
  {
    id: '3',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&h=300&fit=crop',
    xpReward: 75,
    type: 'quest',
    icon: 'trophy',
  },
  {
    id: '4',
    image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=300&h=300&fit=crop',
    xpReward: 200,
    type: 'quest',
    icon: 'trophy',
  },
  {
    id: '5',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=300&h=300&fit=crop',
    xpReward: 50,
    type: 'spot',
    icon: 'location',
  },
  {
    id: '6',
    image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=300&h=300&fit=crop',
    xpReward: 25,
    type: 'achievement',
  },
  {
    id: '7',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop',
    xpReward: 150,
    type: 'quest',
    icon: 'trophy',
  },
  {
    id: '8',
    image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=300&h=300&fit=crop',
    xpReward: 75,
    type: 'spot',
    icon: 'location',
  },
  {
    id: '9',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=300&h=300&fit=crop',
    xpReward: 0,
    type: 'achievement',
  },
];

const tabs = ['All', 'Quests', 'Spots', 'Wins'];

export default function ProfileScreen() {
  const [selectedTab, setSelectedTab] = useState('All');
  const [showAvatarCustomization, setShowAvatarCustomization] = useState(false);
  const [showCreatorTools, setShowCreatorTools] = useState(false);

  const getIconName = (icon: string) => {
    switch (icon) {
      case 'trophy':
        return 'trophy';
      case 'location':
        return 'location';
      default:
        return 'star';
    }
  };

  const getIconColor = (icon: string) => {
    switch (icon) {
      case 'trophy':
        return '#FFD700';
      case 'location':
        return '#FF69B4';
      default:
        return '#FFD700';
    }
  };

  // Filter content based on selected tab
  const getFilteredContent = () => {
    switch (selectedTab) {
      case 'Quests':
        return mockContent.filter(item => item.type === 'quest');
      case 'Spots':
        return mockContent.filter(item => item.type === 'spot');
      case 'Wins':
        return mockContent.filter(item => item.xpReward > 0);
      default:
        return mockContent;
    }
  };

  const handleAvatarCustomization = () => {
    setShowAvatarCustomization(!showAvatarCustomization);
  };

  const handleCreatorTools = () => {
    setShowCreatorTools(!showCreatorTools);
  };

  const handlePurchaseSkin = (skin: AvatarSkin) => {
    if (mockUser.coins >= skin.price) {
      Alert.alert(
        'Purchase Skin',
        `Buy "${skin.name}" for ${skin.price} coins?`,
        [
          { text: 'Cancel', style: 'cancel' },
          { 
            text: 'Buy', 
            onPress: () => {
              Alert.alert('Success! 🎉', `You now own the ${skin.name} skin!`);
            }
          }
        ]
      );
    } else {
      Alert.alert('Insufficient Coins', 'You need more coins to purchase this skin!');
    }
  };

  const handlePurchaseTool = (tool: CreatorTool) => {
    if (mockUser.coins >= tool.price) {
      Alert.alert(
        'Purchase Creator Tool',
        `Buy "${tool.name}" for ${tool.price} coins?`,
        [
          { text: 'Cancel', style: 'cancel' },
          { 
            text: 'Buy', 
            onPress: () => {
              Alert.alert('Success! 🚀', `You now have access to ${tool.name}!`);
            }
          }
        ]
      );
    } else {
      Alert.alert('Insufficient Coins', 'You need more coins to purchase this tool!');
    }
  };

  const progressPercentage = (mockUser.xp / mockUser.xpToNextLevel) * 100;
  const filteredContent = getFilteredContent();

  return (
    <ScrollView style={styles.container}>
      {/* Profile Header */}
      <View style={styles.profileHeader}>
        <View style={styles.avatarContainer}>
          <Image source={{ uri: mockUser.avatar }} style={styles.avatar} />
          <View style={styles.levelBadge}>
            <Text style={styles.levelText}>Lv. {mockUser.level}</Text>
          </View>
          {/* Phase 2: Creator Badge */}
          {mockUser.isCreator && (
            <View style={styles.creatorBadge}>
              <Ionicons name="star" size={12} color="#FFD700" />
            </View>
          )}
        </View>
        
        <Text style={styles.username}>{mockUser.username}</Text>
        <Text style={styles.title}>{mockUser.title}</Text>
        
        {/* Phase 2: Coin Display */}
        <View style={styles.coinContainer}>
          <Ionicons name="diamond" size={20} color="#FFD700" />
          <Text style={styles.coinText}>{mockUser.coins} Coins</Text>
        </View>
        
        {/* Phase 2: Creator Stats */}
        {mockUser.isCreator && (
          <View style={styles.creatorStats}>
            <View style={styles.creatorStat}>
              <Text style={styles.creatorStatNumber}>{mockUser.followers}</Text>
              <Text style={styles.creatorStatLabel}>Followers</Text>
            </View>
            <View style={styles.creatorStat}>
              <Text style={styles.creatorStatNumber}>{mockUser.creatorLevel}</Text>
              <Text style={styles.creatorStatLabel}>Creator Level</Text>
            </View>
          </View>
        )}
        
        {/* Progress Bar */}
        <View style={styles.progressContainer}>
          <Text style={styles.progressText}>
            Progress to Level {mockUser.level + 1}
          </Text>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${progressPercentage}%` }]} />
          </View>
          <Text style={styles.xpText}>{mockUser.xp}/{mockUser.xpToNextLevel} XP</Text>
        </View>
        
        {/* Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <View style={[styles.statIcon, { backgroundColor: '#8B5CF6' }]}>
              <Ionicons name="grid" size={20} color="white" />
            </View>
            <Text style={styles.statNumber}>{mockUser.stats.posts}</Text>
            <Text style={styles.statLabel}>Posts</Text>
          </View>
          
          <View style={styles.statItem}>
            <View style={[styles.statIcon, { backgroundColor: '#F59E0B' }]}>
              <Ionicons name="trophy" size={20} color="white" />
            </View>
            <Text style={styles.statNumber}>{mockUser.stats.quests}</Text>
            <Text style={styles.statLabel}>Quests</Text>
          </View>
          
          <View style={styles.statItem}>
            <View style={[styles.statIcon, { backgroundColor: '#3B82F6' }]}>
              <Ionicons name="location" size={20} color="white" />
            </View>
            <Text style={styles.statNumber}>{mockUser.stats.spots}</Text>
            <Text style={styles.statLabel}>Spots</Text>
          </View>
          
          <View style={styles.statItem}>
            <View style={[styles.statIcon, { backgroundColor: '#10B981' }]}>
              <Ionicons name="star" size={20} color="white" />
            </View>
            <Text style={styles.statNumber}>{mockUser.stats.friends}</Text>
            <Text style={styles.statLabel}>Friends</Text>
          </View>
        </View>
      </View>

      {/* Content Tabs */}
      <View style={styles.tabsContainer}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[
              styles.tab,
              selectedTab === tab && styles.selectedTab,
            ]}
            onPress={() => setSelectedTab(tab)}
          >
            <Text
              style={[
                styles.tabText,
                selectedTab === tab && styles.selectedTabText,
              ]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Content Grid */}
      <View style={styles.contentGrid}>
        {filteredContent.map((item) => (
          <View key={item.id} style={styles.contentItem}>
            <Image source={{ uri: item.image }} style={styles.contentImage} />
            {item.icon && (
              <View style={[styles.contentIcon, { backgroundColor: getIconColor(item.icon) }]}>
                <Ionicons name={getIconName(item.icon) as any} size={16} color="white" />
              </View>
            )}
            {item.xpReward > 0 && (
              <View style={styles.xpBadge}>
                <Text style={styles.xpBadgeText}>+{item.xpReward}XP</Text>
              </View>
            )}
          </View>
        ))}
      </View>

      {/* Phase 2: Customize Profile Section */}
      <View style={styles.customizeSection}>
        <Text style={styles.customizeTitle}>Customize Profile</Text>
        <TouchableOpacity style={styles.customizeButton} onPress={handleAvatarCustomization}>
          <Text style={styles.customizeButtonText}>Customize Avatar</Text>
        </TouchableOpacity>
        
        {/* Phase 2: Creator Tools */}
        {mockUser.isCreator && (
          <TouchableOpacity style={styles.creatorToolsButton} onPress={handleCreatorTools}>
            <Text style={styles.creatorToolsButtonText}>Creator Tools</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Phase 2: Avatar Customization Modal */}
      {showAvatarCustomization && (
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Avatar Customization</Text>
              <TouchableOpacity onPress={() => setShowAvatarCustomization(false)}>
                <Ionicons name="close" size={24} color="#000" />
              </TouchableOpacity>
            </View>
            
            {/* Skins Section */}
            <Text style={styles.sectionTitle}>Skins</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {mockUser.avatarCustomization.skins.map((skin) => (
                <TouchableOpacity 
                  key={skin.id} 
                  style={styles.skinItem}
                  onPress={() => handlePurchaseSkin(skin)}
                >
                  <Image source={{ uri: skin.image }} style={styles.skinImage} />
                  <Text style={styles.skinName}>{skin.name}</Text>
                  <Text style={styles.skinPrice}>{skin.price} Coins</Text>
                  <View style={[styles.rarityBadge, { backgroundColor: getRarityColor(skin.rarity) }]}>
                    <Text style={styles.rarityText}>{skin.rarity}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      )}

      {/* Phase 2: Creator Tools Modal */}
      {showCreatorTools && (
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Creator Tools</Text>
              <TouchableOpacity onPress={() => setShowCreatorTools(false)}>
                <Ionicons name="close" size={24} color="#000" />
              </TouchableOpacity>
            </View>
            
            {mockCreatorTools.map((tool) => (
              <TouchableOpacity 
                key={tool.id} 
                style={styles.toolItem}
                onPress={() => handlePurchaseTool(tool)}
              >
                <View style={styles.toolInfo}>
                  <Text style={styles.toolName}>{tool.name}</Text>
                  <Text style={styles.toolDescription}>{tool.description}</Text>
                  <Text style={styles.toolPrice}>{tool.price} Coins</Text>
                </View>
                <TouchableOpacity style={styles.buyButton}>
                  <Text style={styles.buyButtonText}>Buy</Text>
                </TouchableOpacity>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}
    </ScrollView>
  );
}

const getRarityColor = (rarity: string) => {
  switch (rarity) {
    case 'Common':
      return '#6B7280';
    case 'Rare':
      return '#3B82F6';
    case 'Epic':
      return '#8B5CF6';
    case 'Legendary':
      return '#FFD700';
    default:
      return '#6B7280';
  }
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  profileHeader: {
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 15,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  levelBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#000',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  levelText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  username: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  title: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
  },
  coinContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  coinText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    marginLeft: 5,
  },
  creatorBadge: {
    position: 'absolute',
    top: 0,
    left: 0,
    backgroundColor: '#000',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  creatorStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 20,
  },
  creatorStat: {
    alignItems: 'center',
  },
  creatorStatNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
  },
  creatorStatLabel: {
    fontSize: 12,
    color: '#666',
  },
  progressContainer: {
    width: '100%',
    marginBottom: 25,
  },
  progressText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#f0f0f0',
    borderRadius: 4,
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#000',
    borderRadius: 4,
  },
  xpText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 30,
  },
  statItem: {
    alignItems: 'center',
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  statNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
  },
  tabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 10,
    borderRadius: 20,
  },
  selectedTab: {
    backgroundColor: '#000',
  },
  tabText: {
    fontSize: 14,
    color: '#666',
  },
  selectedTabText: {
    color: 'white',
  },
  contentGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  contentItem: {
    width: (width - 60) / 3,
    height: (width - 60) / 3,
    marginBottom: 10,
    marginRight: 10,
    position: 'relative',
  },
  contentImage: {
    width: '100%',
    height: '100%',
    borderRadius: 12,
  },
  contentIcon: {
    position: 'absolute',
    top: 8,
    left: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  xpBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#000',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  xpBadgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  customizeSection: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  customizeTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  customizeButton: {
    marginTop: 15,
    backgroundColor: '#000',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  customizeButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  customizeButton: {
    marginTop: 15,
    backgroundColor: '#000',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  creatorToolsButton: {
    marginTop: 15,
    backgroundColor: '#000',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  creatorToolsButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  modalOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    width: '90%',
    maxWidth: 400,
    alignItems: 'center',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 15,
  },
  skinItem: {
    width: 120,
    height: 180,
    marginRight: 10,
    borderRadius: 15,
    overflow: 'hidden',
    backgroundColor: '#f0f0f0',
    position: 'relative',
  },
  skinImage: {
    width: '100%',
    height: '100%',
    borderRadius: 15,
  },
  skinName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#000',
    marginTop: 5,
    textAlign: 'center',
  },
  skinPrice: {
    fontSize: 12,
    color: '#FFD700',
    fontWeight: 'bold',
    marginTop: 2,
  },
  rarityBadge: {
    position: 'absolute',
    top: 5,
    left: 5,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  rarityText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  toolItem: {
    width: '100%',
    backgroundColor: '#f0f0f0',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  toolInfo: {
    flex: 1,
  },
  toolName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 2,
  },
  toolDescription: {
    fontSize: 12,
    color: '#666',
    marginBottom: 5,
  },
  toolPrice: {
    fontSize: 14,
    color: '#FFD700',
    fontWeight: 'bold',
  },
  buyButton: {
    backgroundColor: '#000',
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 8,
  },
  buyButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
});

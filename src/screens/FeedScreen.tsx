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
import { Post, Tip } from '../types';

const initialPosts: Post[] = [
  {
    id: '1',
    userId: 'user1',
    username: 'VybeSeeker',
    userLevel: 7,
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face',
    title: 'Just completed the Nike Running Challenge! 🏃‍♂️',
    content: '3 runs this week, feeling amazing! Who else is up for the challenge?',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop',
    location: 'Central Park, NYC',
    group: 'Fitness Enthusiasts',
    timestamp: '2 hours ago',
    likes: 24,
    comments: 8,
    type: 'Quest',
    xpEarned: 200,
    // Phase 2: Collab Stories & Creator Economy
    isCollabStory: false,
    collabParticipants: [],
    coinsEarned: 15,
    isBoosted: false,
    boostMultiplier: 1,
    tips: [],
  },
  {
    id: '2',
    userId: 'user2',
    username: 'CoffeeExplorer',
    userLevel: 5,
    userAvatar: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=50&h=50&fit=crop&crop=face',
    title: 'Local Coffee Hunt Complete! ☕',
    content: 'Found 5 amazing local coffee shops. The hidden gems are real!',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400&h=300&fit=crop',
    location: 'Brooklyn, NYC',
    group: 'Coffee Lovers',
    timestamp: '4 hours ago',
    likes: 18,
    comments: 12,
    type: 'Quest',
    xpEarned: 100,
    // Phase 2: Collab Stories & Creator Economy
    isCollabStory: true,
    collabParticipants: ['VybeSeeker', 'UrbanExplorer', 'CoffeeExplorer'],
    coinsEarned: 45,
    isBoosted: true,
    boostMultiplier: 2,
    tips: [
      {
        id: 'tip1',
        fromUserId: 'user3',
        fromUsername: 'UrbanExplorer',
        amount: 10,
        message: 'Amazing finds!',
        timestamp: '1 hour ago',
      },
    ],
  },
  {
    id: '3',
    userId: 'user3',
    username: 'UrbanExplorer',
    userLevel: 6,
    userAvatar: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=50&h=50&fit=crop&crop=face',
    title: 'New Vybe Spot Discovered! 🌟',
    content: 'Check out this amazing rooftop garden I found. Perfect for sunset photos!',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=300&fit=crop',
    location: 'Manhattan, NYC',
    group: 'Photography',
    timestamp: '6 hours ago',
    likes: 31,
    comments: 15,
    type: 'Spot',
    xpEarned: 50,
    // Phase 2: Collab Stories & Creator Economy
    isCollabStory: false,
    collabParticipants: [],
    coinsEarned: 8,
    isBoosted: false,
    boostMultiplier: 1,
    tips: [],
  },
];

export default function FeedScreen() {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set());

  const handleShareUpdate = () => {
    Alert.alert(
      'Share Update',
      'This feature will allow you to create new posts, share quest completions, or discover new spots!',
      [
        { text: 'OK', style: 'default' }
      ]
    );
  };

  const handleLike = (postId: string) => {
    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        const isLiked = likedPosts.has(postId);
        return { ...post, likes: isLiked ? post.likes - 1 : post.likes + 1 };
      }
      return post;
    }));
    
    setLikedPosts(prev => {
      const newSet = new Set(prev);
      if (newSet.has(postId)) {
        newSet.delete(postId);
      } else {
        newSet.add(postId);
      }
      return newSet;
    });
  };

  const handleComment = (postId: string) => {
    Alert.prompt(
      'Add Comment',
      'What would you like to say?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Post', 
          onPress: (comment) => {
            if (comment) {
              setPosts(prev => prev.map(post => {
                if (post.id === postId) {
                  return { ...post, comments: post.comments + 1 };
                }
                return post;
              }));
              Alert.alert('Comment Posted! 💬', 'Your comment has been added to the post.');
            }
          }
        }
      ],
      'plain-text'
    );
  };

  const handleShare = (postId: string) => {
    const post = posts.find(p => p.id === postId);
    if (post) {
      Alert.alert(
        'Share Post',
        `Share "${post.title}" with your friends?`,
        [
          { text: 'Cancel', style: 'cancel' },
          { 
            text: 'Share', 
            onPress: () => Alert.alert('Shared! 📤', 'This post has been shared with your network.', [
              { text: 'Great!', style: 'default' }
            ])
          }
        ]
      );
    }
  };

  // Phase 2: New Creator Economy Features
  const handleTip = (post: Post) => {
    Alert.prompt(
      'Send Tip',
      'How much would you like to tip? (in coins)',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Send Tip', 
          onPress: (amount) => {
            const tipAmount = parseInt(amount || '0');
            if (tipAmount > 0) {
              Alert.prompt(
                'Add a message (optional)',
                'Leave a message with your tip:',
                [
                  { text: 'Cancel', style: 'cancel' },
                  { 
                    text: 'Send', 
                    onPress: (message) => {
                      const newTip: Tip = {
                        id: `tip${Date.now()}`,
                        fromUserId: 'currentUser',
                        fromUsername: 'You',
                        amount: tipAmount,
                        message: message || 'Great content!',
                        timestamp: 'Just now',
                      };
                      
                      setPosts(prev => prev.map(p => {
                        if (p.id === post.id) {
                          return { 
                            ...p, 
                            tips: [...p.tips, newTip],
                            coinsEarned: p.coinsEarned + tipAmount
                          };
                        }
                        return p;
                      }));
                      
                      Alert.alert('Tip Sent! 💰', `You sent ${tipAmount} coins to ${post.username}!`);
                    }
                  }
                ],
                'plain-text'
              );
            }
          }
        }
      ],
      'plain-text'
    );
  };

  const handleBoost = (post: Post) => {
    if (post.isBoosted) {
      Alert.alert('Post Already Boosted', 'This post is already boosted!');
      return;
    }

    Alert.alert(
      'Boost Post',
      'Boost this post to increase its reach and earn more coins? (Cost: 50 coins)',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Boost! 🚀', 
          onPress: () => {
            setPosts(prev => prev.map(p => {
              if (p.id === post.id) {
                return { 
                  ...p, 
                  isBoosted: true,
                  boostMultiplier: 2
                };
              }
              return p;
            }));
            Alert.alert('Post Boosted! 🚀', 'Your post now has 2x reach and engagement!');
          }
        }
      ]
    );
  };

  const handleCollabStory = (post: Post) => {
    if (post.isCollabStory) {
      Alert.alert(
        'Collab Story Details',
        `This is a collaborative story with:\n${post.collabParticipants.map(p => `• ${p}`).join('\n')}\n\nTotal coins earned: ${post.coinsEarned}`,
        [{ text: 'Awesome!', style: 'default' }]
      );
    } else {
      Alert.alert(
        'Create Collab Story',
        'Invite friends to collaborate on this story and earn coins together!',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Create Collab', onPress: () => Alert.alert('Collab Created! 🤝', 'Your friends can now join this story!') }
        ]
      );
    }
  };

  const getTypeBadge = (type: string) => {
    switch (type) {
      case 'Quest':
        return { text: 'Quest', color: '#F59E0B', icon: 'trophy' };
      case 'Spot':
        return { text: 'Spot', color: '#3B82F6', icon: 'location' };
      case 'Update':
        return { text: 'Update', color: '#10B981', icon: 'chatbubble' };
      default:
        return { text: 'Post', color: '#6B7280', icon: 'document' };
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Event Feed</Text>
        <TouchableOpacity style={styles.shareButton} onPress={handleShareUpdate}>
          <Ionicons name="add" size={20} color="white" />
          <Text style={styles.shareButtonText}>Share Update</Text>
        </TouchableOpacity>
      </View>

      {/* Posts */}
      {posts.map((post) => {
        const typeBadge = getTypeBadge(post.type);
        const isLiked = likedPosts.has(post.id);
        
        return (
          <View key={post.id} style={styles.postCard}>
            {/* Post Header */}
            <View style={styles.postHeader}>
              <View style={styles.userInfo}>
                <Image source={{ uri: post.userAvatar }} style={styles.userAvatar} />
                <View style={styles.userDetails}>
                  <Text style={styles.username}>{post.username}</Text>
                  <View style={styles.userMeta}>
                    <Text style={styles.userLevel}>Lv. {post.userLevel}</Text>
                    <Text style={styles.timestamp}>• {post.timestamp}</Text>
                  </View>
                </View>
              </View>
              
              {/* Phase 2: Collab Story Badge */}
              {post.isCollabStory && (
                <TouchableOpacity style={styles.collabBadge} onPress={() => handleCollabStory(post)}>
                  <Ionicons name="people" size={16} color="#8B5CF6" />
                  <Text style={styles.collabBadgeText}>Collab</Text>
                </TouchableOpacity>
              )}
            </View>

            {/* Post Content */}
            <Text style={styles.postTitle}>{post.title}</Text>
            <Text style={styles.postContent}>{post.content}</Text>
            
            {post.image && (
              <Image source={{ uri: post.image }} style={styles.postImage} />
            )}

            {/* Phase 2: Enhanced Post Info */}
            <View style={styles.postInfo}>
              <View style={styles.infoItem}>
                <Ionicons name="location" size={16} color="#666" />
                <Text style={styles.infoText}>{post.location}</Text>
              </View>
              {post.group && (
                <View style={styles.infoItem}>
                  <Ionicons name="people" size={16} color="#666" />
                  <Text style={styles.infoText}>{post.group}</Text>
                </View>
              )}
              {post.xpEarned && (
                <View style={styles.infoItem}>
                  <Ionicons name="trophy" size={16} color="#FFD700" />
                  <Text style={styles.infoText}>+{post.xpEarned} XP</Text>
                </View>
              )}
              {/* Phase 2: Coin Earnings */}
              <View style={styles.infoItem}>
                <Ionicons name="diamond" size={16} color="#FFD700" />
                <Text style={styles.infoText}>+{post.coinsEarned} Coins</Text>
              </View>
            </View>

            {/* Phase 2: Boost Status */}
            {post.isBoosted && (
              <View style={styles.boostStatus}>
                <Ionicons name="rocket" size={16} color="#8B5CF6" />
                <Text style={styles.boostStatusText}>Boosted x{post.boostMultiplier}</Text>
              </View>
            )}

            {/* Phase 2: Tips Display */}
            {post.tips.length > 0 && (
              <View style={styles.tipsContainer}>
                <Text style={styles.tipsTitle}>Recent Tips:</Text>
                {post.tips.slice(0, 2).map((tip) => (
                  <View key={tip.id} style={styles.tipItem}>
                    <Text style={styles.tipText}>
                      <Text style={styles.tipUsername}>{tip.fromUsername}</Text> tipped {tip.amount} coins
                    </Text>
                    {tip.message && <Text style={styles.tipMessage}>"{tip.message}"</Text>}
                  </View>
                ))}
              </View>
            )}

            {/* Interaction Bar */}
            <View style={styles.interactionBar}>
              <TouchableOpacity 
                style={styles.interactionButton} 
                onPress={() => handleLike(post.id)}
              >
                <Ionicons 
                  name={isLiked ? "heart" : "heart-outline"} 
                  size={20} 
                  color={isLiked ? "#EF4444" : "#666"} 
                />
                <Text style={[styles.interactionText, { color: isLiked ? "#EF4444" : "#666" }]}>
                  {post.likes}
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.interactionButton} 
                onPress={() => handleComment(post.id)}
              >
                <Ionicons name="chatbubble" size={20} color="#666" />
                <Text style={styles.interactionText}>{post.comments}</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.interactionButton} 
                onPress={() => handleShare(post.id)}
              >
                <Ionicons name="arrow-up" size={20} color="#666" />
              </TouchableOpacity>

              {/* Phase 2: Creator Economy Actions */}
              <TouchableOpacity 
                style={styles.interactionButton} 
                onPress={() => handleTip(post)}
              >
                <Ionicons name="diamond" size={20} color="#FFD700" />
                <Text style={styles.interactionText}>Tip</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.interactionButton} 
                onPress={() => handleBoost(post)}
              >
                <Ionicons name="rocket" size={20} color="#8B5CF6" />
                <Text style={styles.interactionText}>Boost</Text>
              </TouchableOpacity>
            </View>
          </View>
        );
      })}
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
  shareButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#000',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  shareButtonText: {
    color: 'white',
    fontWeight: '600',
    marginLeft: 6,
  },
  postCard: {
    backgroundColor: 'white',
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  postHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  userInfo: {
    flexDirection: 'row',
    flex: 1,
  },
  userAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },
  userDetails: {
    flex: 1,
  },
  username: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 4,
  },
  userMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userLevel: {
    fontSize: 14,
    color: '#666',
    marginRight: 6,
  },
  timestamp: {
    fontSize: 14,
    color: '#666',
  },
  collabBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E0E7FF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  collabBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#8B5CF6',
    marginLeft: 4,
  },
  postTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 8,
    lineHeight: 24,
  },
  postContent: {
    fontSize: 16,
    color: '#333',
    lineHeight: 22,
    marginBottom: 12,
  },
  postImage: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    marginBottom: 15,
  },
  postInfo: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 15,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 6,
  },
  boostStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E0E7FF',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    marginBottom: 15,
  },
  boostStatusText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#8B5CF6',
    marginLeft: 6,
  },
  tipsContainer: {
    marginTop: 15,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 10,
  },
  tipItem: {
    backgroundColor: '#F0F9EB',
    padding: 12,
    borderRadius: 10,
    marginBottom: 8,
  },
  tipText: {
    fontSize: 14,
    color: '#333',
    marginBottom: 4,
  },
  tipUsername: {
    fontWeight: 'bold',
    color: '#000',
  },
  tipMessage: {
    fontSize: 14,
    color: '#666',
    fontStyle: 'italic',
  },
  interactionBar: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 15,
  },
  interactionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 24,
  },
  interactionText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 6,
  },
  shareButton: {
    backgroundColor: '#000',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  shareButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
  },
});


export interface User {
  id: string;
  username: string;
  title: string;
  level: number;
  xp: number;
  xpToNextLevel: number;
  avatar: string;
  stats: {
    posts: number;
    quests: number;
    spots: number;
    friends: number;
  };
  // Phase 2: Advanced Avatar System
  avatarCustomization: AvatarCustomization;
  coins: number;
  isCreator: boolean;
  creatorLevel: number;
  followers: number;
  following: number;
}

export interface AvatarCustomization {
  baseAvatar: string;
  skins: AvatarSkin[];
  accessories: AvatarAccessory[];
  currentSkin: string;
  currentAccessories: string[];
}

export interface AvatarSkin {
  id: string;
  name: string;
  image: string;
  price: number;
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
  isOwned: boolean;
  isEquipped: boolean;
}

export interface AvatarAccessory {
  id: string;
  name: string;
  type: 'Hat' | 'Glasses' | 'Necklace' | 'Backpack' | 'Pet';
  image: string;
  price: number;
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
  isOwned: boolean;
  isEquipped: boolean;
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  xpReward: number;
  progress: number;
  totalSteps: number;
  duration: string;
  participants: number;
  isActive: boolean;
  icon: string;
  // Phase 2: Brand Quests
  brand?: Brand;
  coinReward: number;
  isBrandQuest: boolean;
  brandRewards?: string[];
}

export interface Brand {
  id: string;
  name: string;
  logo: string;
  description: string;
  website: string;
  quests: string[];
  rewards: BrandReward[];
}

export interface BrandReward {
  id: string;
  name: string;
  description: string;
  image: string;
  type: 'Discount' | 'Free Product' | 'Exclusive Access' | 'Merchandise';
  value: number;
}

export interface Post {
  id: string;
  userId: string;
  username: string;
  userLevel: number;
  userAvatar: string;
  title: string;
  content: string;
  image?: string;
  location?: string;
  group?: string;
  timestamp: string;
  likes: number;
  comments: number;
  type: 'Quest' | 'Spot' | 'Update';
  xpEarned?: number;
  // Phase 2: Collab Stories & Creator Economy
  isCollabStory: boolean;
  collabParticipants: string[];
  coinsEarned: number;
  isBoosted: boolean;
  boostMultiplier: number;
  tips: Tip[];
}

export interface Tip {
  id: string;
  fromUserId: string;
  fromUsername: string;
  amount: number;
  message: string;
  timestamp: string;
}

export interface Spot {
  id: string;
  name: string;
  description: string;
  category: string;
  rating: number;
  reviewCount: number;
  distance: string;
  image: string;
  tags: string[];
  createdBy: {
    name: string;
    avatar: string;
  };
  coordinates?: {
    latitude: number;
    longitude: number;
  };
  // Phase 2: Enhanced Spot Features
  isVerified: boolean;
  verificationBadge: string;
  featuredUntil?: string;
  specialEvents: SpotEvent[];
}

export interface SpotEvent {
  id: string;
  name: string;
  description: string;
  startDate: string;
  endDate: string;
  image: string;
  participants: number;
  maxParticipants: number;
}

export interface ContentItem {
  id: string;
  image: string;
  xpReward: number;
  type: 'quest' | 'spot' | 'achievement';
  icon?: string;
}

// Phase 2: New Interfaces
export interface CollabStory {
  id: string;
  title: string;
  description: string;
  participants: CollabParticipant[];
  posts: string[];
  totalCoins: number;
  isActive: boolean;
  createdAt: string;
  expiresAt: string;
}

export interface CollabParticipant {
  userId: string;
  username: string;
  avatar: string;
  contribution: string;
  coinsEarned: number;
}

export interface CreatorTool {
  id: string;
  name: string;
  description: string;
  price: number;
  type: 'Analytics' | 'Merch Integration' | 'Custom Branding' | 'Advanced Analytics';
  features: string[];
  isOwned: boolean;
}

export interface Microtransaction {
  id: string;
  type: 'Skin' | 'Accessory' | 'Creator Tool' | 'Boost';
  itemId: string;
  price: number;
  currency: 'USD' | 'Coins';
  isCompleted: boolean;
  completedAt?: string;
}

// Authentication Types
export interface AuthUser {
  id: string;
  email: string;
  username: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  dateOfBirth?: string;
  phoneNumber?: string;
  isEmailVerified: boolean;
  createdAt: string;
  lastLoginAt: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignupCredentials {
  email: string;
  password: string;
  confirmPassword: string;
  username: string;
  firstName: string;
  lastName: string;
  dateOfBirth?: string;
  phoneNumber?: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: AuthUser | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
}

# 🌊 Vybe Social - Gamified Life Companion

> "You don't scroll endlessly. You play life with your friends."

## 🎯 Vision

Vybe isn't just another social media app - it's a gamified life companion where users complete real-world challenges, discover amazing spots, and level up together. By Year 3, we aim to be a real alternative to TikTok/Instagram with 10M+ users worldwide.

## ✨ Phase 1 MVP Features (Current)

### 🎭 User Profiles + Avatars
- **Level-up system** with XP progression
- **Customizable avatars** and titles
- **Stats tracking** (Posts, Quests, Spots, Friends)
- **Progress bars** showing advancement to next level

### 🏆 Simple Quests
- **Fitness challenges** (Morning Walk Streak)
- **Creative challenges** (7-Day Photo Challenge)
- **Social challenges** (Connect & Share)
- **Difficulty levels** (Easy, Medium, Hard)
- **Progress tracking** with visual progress bars
- **XP rewards** for completion

### 📱 Shared Event Feeds
- **Group-based feeds** (Morning Walkers, Coffee Hunters)
- **Quest completion posts** with XP earned
- **Spot discovery posts** with location sharing
- **Social interactions** (Likes, Comments, Shares)
- **User level badges** and group affiliations

### 🗺️ Local Discovery
- **User-generated "Vybe spots"** with ratings
- **Category filtering** (Cafe, Viewpoint, Nature, Art, Food)
- **Search functionality** for spots and tags
- **Interactive map placeholder** (ready for real maps)
- **Distance tracking** and creator attribution

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Android Studio (for Android development)
- Android device or emulator

### Installation

1. **Clone and navigate to the project:**
   ```bash
   cd VybeSocial
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Run on Android:**
   ```bash
   npm run android
   ```

### Alternative: Using Expo Go App

1. **Install Expo Go** on your Android device from Google Play Store
2. **Start the development server:**
   ```bash
   npm start
   ```
3. **Scan the QR code** with Expo Go app

## 📱 App Structure

```
VybeSocial/
├── src/
│   ├── screens/
│   │   ├── ProfileScreen.tsx    # User profile with level system
│   │   ├── QuestsScreen.tsx     # Active and available quests
│   │   ├── FeedScreen.tsx       # Social event feed
│   │   └── DiscoverScreen.tsx   # Local spot discovery
│   ├── types/
│   │   └── index.ts             # TypeScript interfaces
│   ├── components/               # Reusable UI components
│   └── utils/                   # Helper functions
├── App.tsx                      # Main app with navigation
└── package.json                 # Dependencies and scripts
```

## 🎨 UI/UX Features

### Design System
- **Clean, modern interface** with rounded corners
- **Consistent color scheme** and typography
- **Smooth animations** and transitions
- **Responsive layouts** for different screen sizes

### Navigation
- **Bottom tab navigation** with intuitive icons
- **Profile tab** (no header for immersive experience)
- **Consistent headers** across other screens
- **Smooth transitions** between screens

### Interactive Elements
- **Touch feedback** on all interactive components
- **Progress bars** for quest completion
- **Category filters** with visual selection states
- **Search functionality** with real-time filtering

## 🔧 Technical Implementation

### Tech Stack
- **React Native** with Expo for cross-platform development
- **TypeScript** for type safety and better development experience
- **React Navigation** for seamless navigation between screens
- **Expo Vector Icons** for consistent iconography

### State Management
- **React Hooks** for local component state
- **Mock data** for demonstration purposes
- **Ready for Redux/Context** when backend integration is needed

### Performance
- **Optimized image loading** with proper sizing
- **Efficient list rendering** with proper keys
- **Minimal re-renders** with proper state management
- **Smooth scrolling** with optimized ScrollView usage

## 🚧 Next Steps for Phase 2

### Advanced Features Ready for Implementation
- **Real-time quest updates** and progress syncing
- **Push notifications** for quest reminders
- **Social features** (friend requests, messaging)
- **Achievement system** with badges and rewards
- **Location services** integration for real maps
- **Camera integration** for quest photo submissions

### Backend Integration Points
- **User authentication** and profile management
- **Quest creation** and management system
- **Social interactions** (likes, comments, shares)
- **Location-based services** and spot discovery
- **Analytics** and user engagement tracking

## 🎯 Success Metrics (Phase 1)

- **5,000+ active users** in one community
- **User engagement** with quest completion rates
- **Spot discovery** and user-generated content
- **Social interactions** and community building

## 🐛 Troubleshooting

### Common Issues

1. **Metro bundler issues:**
   ```bash
   npm start --reset-cache
   ```

2. **Android build errors:**
   - Ensure Android Studio is properly configured
   - Check that ANDROID_HOME environment variable is set
   - Verify Android SDK installation

3. **Expo Go connection issues:**
   - Ensure device and computer are on same network
   - Try switching between Tunnel, LAN, and Local connection modes

### Getting Help
- Check the [React Native documentation](https://reactnative.dev/)
- Visit [Expo documentation](https://docs.expo.dev/)
- Review the [React Navigation docs](https://reactnavigation.org/)

## 🤝 Contributing

This is a Phase 1 MVP. Future contributions will include:
- Backend API development
- Real-time features
- Advanced gamification
- AR/VR integration
- Brand partnerships

## 📄 License

This project is proprietary and confidential. All rights reserved.

---

**Built with ❤️ for the next generation of social experiences**

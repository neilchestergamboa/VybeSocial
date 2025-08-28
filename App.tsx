import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';

// Import screens
import ProfileScreen from './src/screens/ProfileScreen';
import QuestsScreen from './src/screens/QuestsScreen';
import FeedScreen from './src/screens/FeedScreen';
import DiscoverScreen from './src/screens/DiscoverScreen';

// Import authentication
import { AuthProvider, useAuth } from './src/contexts/AuthContext';
import AuthNavigator from './src/navigation/AuthNavigator';

const Tab = createBottomTabNavigator();

function MainApp() {
  const { isAuthenticated, isLoading, login, signup, logout } = useAuth();

  if (isLoading) {
    // You could add a splash screen here
    return null;
  }

  if (!isAuthenticated) {
    return (
      <AuthNavigator
        onLogin={login}
        onSignup={signup}
        isLoading={isLoading}
      />
    );
  }

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap;

          if (route.name === 'Profile') {
            iconName = focused ? 'person' : 'person-outline';
          } else if (route.name === 'Quests') {
            iconName = focused ? 'trophy' : 'trophy-outline';
          } else if (route.name === 'Feed') {
            iconName = focused ? 'calendar' : 'calendar-outline';
          } else if (route.name === 'Discover') {
            iconName = focused ? 'location' : 'location-outline';
          } else {
            iconName = 'help-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#000',
        tabBarInactiveTintColor: '#666',
        tabBarStyle: {
          backgroundColor: '#fff',
          borderTopWidth: 1,
          borderTopColor: '#e0e0e0',
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
        headerStyle: {
          backgroundColor: '#fff',
        },
        headerTintColor: '#000',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      })}
    >
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ 
          headerShown: false,
          headerRight: () => (
            <Ionicons 
              name="log-out-outline" 
              size={24} 
              color="#000" 
              style={{ marginRight: 16 }}
              onPress={logout}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Quests"
        component={QuestsScreen}
        options={{ title: 'My Quests' }}
      />
      <Tab.Screen
        name="Feed"
        component={FeedScreen}
        options={{ title: 'Event Feed' }}
      />
      <Tab.Screen
        name="Discover"
        component={DiscoverScreen}
        options={{ title: 'Discover Spots' }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <NavigationContainer>
        <StatusBar style="auto" />
        <MainApp />
      </NavigationContainer>
    </AuthProvider>
  );
}

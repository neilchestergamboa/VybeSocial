import React, { useState } from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import LoginScreen from '../screens/LoginScreen';
import SignupScreen from '../screens/SignupScreen';
import { LoginCredentials, SignupCredentials } from '../types';

export type AuthStackParamList = {
  Login: undefined;
  Signup: undefined;
};

const Stack = createStackNavigator<AuthStackParamList>();

interface AuthNavigatorProps {
  onLogin: (credentials: LoginCredentials) => void;
  onSignup: (credentials: SignupCredentials) => void;
  isLoading?: boolean;
}

export default function AuthNavigator({ onLogin, onSignup, isLoading }: AuthNavigatorProps) {
  const [currentScreen, setCurrentScreen] = useState<'Login' | 'Signup'>('Login');

  const handleSwitchToSignup = () => {
    setCurrentScreen('Signup');
  };

  const handleSwitchToLogin = () => {
    setCurrentScreen('Login');
  };

  return (
    <Stack.Navigator
      initialRouteName="Login"
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: '#fff' },
      }}
    >
      <Stack.Screen name="Login">
        {(props) => (
          <LoginScreen
            {...props}
            onLogin={onLogin}
            onSwitchToSignup={handleSwitchToSignup}
            isLoading={isLoading && currentScreen === 'Login'}
          />
        )}
      </Stack.Screen>
      <Stack.Screen name="Signup">
        {(props) => (
          <SignupScreen
            {...props}
            onSignup={onSignup}
            onSwitchToLogin={handleSwitchToLogin}
            isLoading={isLoading && currentScreen === 'Signup'}
          />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  );
}

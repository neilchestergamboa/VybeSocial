import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Alert } from 'react-native';
import { AuthState, LoginCredentials, SignupCredentials, AuthUser } from '../types';

interface AuthContextType extends AuthState {
  login: (credentials: LoginCredentials) => Promise<void>;
  signup: (credentials: SignupCredentials) => Promise<void>;
  logout: () => void;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: false,
    user: null,
    token: null,
    isLoading: false,
    error: null,
  });

  // Mock user data for demonstration
  const mockUser: AuthUser = {
    id: '1',
    email: 'demo@vybe.com',
    username: 'VybeSeeker',
    firstName: 'John',
    lastName: 'Doe',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    dateOfBirth: '1995-06-15',
    phoneNumber: '+1 (555) 123-4567',
    isEmailVerified: true,
    createdAt: '2024-01-01T00:00:00Z',
    lastLoginAt: new Date().toISOString(),
  };

  const login = async (credentials: LoginCredentials) => {
    setAuthState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Mock validation - in real app, this would be an API call
      if (credentials.email === 'demo@vybe.com' && credentials.password === 'password123') {
        const mockToken = 'mock_jwt_token_' + Date.now();
        
        setAuthState({
          isAuthenticated: true,
          user: mockUser,
          token: mockToken,
          isLoading: false,
          error: null,
        });

        Alert.alert('Welcome Back! 🎉', 'Successfully signed in to Vybe!');
      } else {
        throw new Error('Invalid email or password');
      }
    } catch (error) {
      setAuthState(prev => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Login failed',
      }));
      
      Alert.alert('Login Failed', error instanceof Error ? error.message : 'Please try again');
    }
  };

  const signup = async (credentials: SignupCredentials) => {
    setAuthState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Mock validation - in real app, this would be an API call
      if (credentials.email && credentials.password && credentials.username) {
        const newUser: AuthUser = {
          id: Date.now().toString(),
          email: credentials.email,
          username: credentials.username,
          firstName: credentials.firstName,
          lastName: credentials.lastName,
          dateOfBirth: credentials.dateOfBirth,
          phoneNumber: credentials.phoneNumber,
          avatar: undefined,
          isEmailVerified: false,
          createdAt: new Date().toISOString(),
          lastLoginAt: new Date().toISOString(),
        };

        const mockToken = 'mock_jwt_token_' + Date.now();
        
        setAuthState({
          isAuthenticated: true,
          user: newUser,
          token: mockToken,
          isLoading: false,
          error: null,
        });

        Alert.alert('Welcome to Vybe! 🚀', 'Your account has been created successfully!');
      } else {
        throw new Error('Please fill in all required fields');
      }
    } catch (error) {
      setAuthState(prev => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Signup failed',
      }));
      
      Alert.alert('Signup Failed', error instanceof Error ? error.message : 'Please try again');
    }
  };

  const logout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: () => {
            setAuthState({
              isAuthenticated: false,
              user: null,
              token: null,
              isLoading: false,
              error: null,
            });
            Alert.alert('Signed Out', 'You have been successfully signed out.');
          }
        }
      ]
    );
  };

  const clearError = () => {
    setAuthState(prev => ({ ...prev, error: null }));
  };

  // Auto-login for demo purposes (remove in production)
  useEffect(() => {
    const checkExistingAuth = async () => {
      // In a real app, you'd check for stored tokens here
      // For demo, we'll start with no authentication
      setAuthState(prev => ({ ...prev, isLoading: false }));
    };

    checkExistingAuth();
  }, []);

  const value: AuthContextType = {
    ...authState,
    login,
    signup,
    logout,
    clearError,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// src/navigation/MainTabs.tsx
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import HomeScreen from '../screens/HomeScreen';
import JournalScreen from '../screens/JournalScreen';
import ProgressScreen from '../screens/ProgressScreen';
import ProfileScreen from '../screens/ProfileScreen';
import { Ionicons } from '@expo/vector-icons';
import { MainStackParamList } from './MainStack';

const Tab = createBottomTabNavigator();

type MainTabsRouteProp = RouteProp<MainStackParamList, 'Tabs'>;

export default function MainTabs() {
  const route = useRoute<MainTabsRouteProp>();

  function ProfileScreenWrapper() {
    const isLoggedIn = true;
    return <ProfileScreen isLoggedIn={isLoggedIn} />;
  }

  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: true,
        tabBarActiveTintColor: '#453071',
        tabBarInactiveTintColor: '#999',
        tabBarStyle: {
          backgroundColor: 'white',
          borderTopWidth: 1,
          borderTopColor: '#f0f0f0',
          height: 80,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '700',
          marginTop: 4,
        },
        tabBarIcon: ({ color, size, focused }) => {
          let iconName: keyof typeof Ionicons.glyphMap = 'home-outline';

          if (route.name === 'Home')
            iconName = focused ? 'home' : 'home-outline';

          if (route.name === 'Journal')
            iconName = focused ? 'book' : 'book-outline';

          if (route.name === 'Progress')
            iconName = focused ? 'bar-chart' : 'bar-chart-outline';

          if (route.name === 'Profile')
            iconName = focused ? 'person' : 'person-outline';

          return <Ionicons name={iconName} size={size} color={color} />;
        }
      })}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeScreen}
      />
      <Tab.Screen 
        name="Progress" 
        component={ProgressScreen}
        options={{ tabBarLabel: 'Progress' }}
      />
      <Tab.Screen 
        name="Journal" 
        component={JournalScreen}
        options={{ tabBarLabel: 'Journal' }}
      />
      <Tab.Screen 
        name="Profile" 
        component={ProfileScreenWrapper}
        options={{ tabBarLabel: 'Profile' }}
      />
    </Tab.Navigator>
  );
}

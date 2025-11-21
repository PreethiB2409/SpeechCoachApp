// src/navigation/MainTabs.tsx
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import HomeScreen from '../screens/HomeScreen';
import JournalScreen from '../screens/JournalScreen';
import ProgressScreen from '../screens/ProgressScreen';
import ProfileScreen from '../screens/ProfileScreen';
import { Feather } from '@expo/vector-icons';
import { MainStackParamList } from './MainStack';

const Tab = createBottomTabNavigator();

type MainTabsRouteProp = RouteProp<MainStackParamList, 'Tabs'>;

export default function MainTabs() {
  const route = useRoute<MainTabsRouteProp>();
  const userEmail = route.params?.userEmail;

  // Create a wrapper component that passes the isLoggedIn prop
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
        tabBarActiveTintColor: '#453071',  // Active icon & label color
        tabBarInactiveTintColor: '#999',   // Inactive icon & label color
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
          let name: React.ComponentProps<typeof Feather>['name'] = 'home';
          if (route.name === 'Home') name = 'home';
          if (route.name === 'Journal') name = 'book-open';
          if (route.name === 'Progress') name = 'bar-chart-2';
          if (route.name === 'Profile') name = 'user';
          
          return <Feather name={name} size={size} color={color} />;
        }
      })}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeScreen}
        initialParams={{ userEmail }}
      />
      <Tab.Screen 
        name="Progress" 
        component={ProgressScreen}
        options={{
          tabBarLabel: 'Progress'
        }}
      />
      <Tab.Screen 
        name="Journal" 
        component={JournalScreen}
        options={{
          tabBarLabel: 'Journal'
        }}
      />
      <Tab.Screen 
        name="Profile" 
        component={ProfileScreenWrapper}
        options={{
          tabBarLabel: 'Profile'
        }}
      />
    </Tab.Navigator>
  );
}
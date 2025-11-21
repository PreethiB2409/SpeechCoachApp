// src/navigation/MainStack.tsx
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MainTabs from './MainTabs';
import ConfidenceSkillBuildingScreen from '../screens/SkillBuildingScreen';
import ResourceHubScreen from '../screens/ResourceHubScreen';
import ExercisesGamesScreen from '../screens/ExercisesScreen';
import ContentCreationFlow from '../screens/ContentCreationFlow';
import SpeechPracticeFlow from '../screens/SpeechPracticeFlow';

export type MainStackParamList = {
  Tabs: undefined;
  ConfidenceSkill: undefined;
  ResourceHub: undefined;
  Exercises: undefined;
  ContentCreation: undefined;
  SpeechPractice: undefined;
};

const Stack = createNativeStackNavigator<MainStackParamList>();

export default function MainStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Tabs" component={MainTabs} />
      <Stack.Screen name="ConfidenceSkill" component={ConfidenceSkillBuildingScreen} />
      <Stack.Screen name="ResourceHub" component={ResourceHubScreen} />
      <Stack.Screen name="Exercises" component={ExercisesGamesScreen} />
      <Stack.Screen name="ContentCreation" component={ContentCreationFlow} />
      <Stack.Screen name="SpeechPractice" component={SpeechPracticeFlow} />
    </Stack.Navigator>
  );
}

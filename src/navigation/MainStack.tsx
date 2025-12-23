// src/navigation/MainStack.tsx
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MainTabs from './MainTabs';
import ConfidenceSkillBuildingScreen from '../screens/SkillBuildingScreen';
import ContentCreationFlow from '../screens/ContentCreationFlow';
import SpeechPracticeFlow from '../screens/SpeechPracticeFlow';
import SpeechPracticeStep7 from '../screens/speechdeliverysteps/SpeechPracticeStep7';


export type MainStackParamList = {
  Tabs: undefined;
  ConfidenceSkill: undefined;
  ResourceHub: undefined;
  Exercises: undefined;
  ContentCreation: undefined;
  SpeechPractice: undefined;
  SpeechPracticeStep7: {
    videoType: "virtual" | "mirror";
    demographic: "Mixed" | "Students" | "Professionals" | null;
  };
};

const Stack = createNativeStackNavigator<MainStackParamList>();

export default function MainStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Tabs" component={MainTabs} />
      <Stack.Screen name="ConfidenceSkill" component={ConfidenceSkillBuildingScreen} />
      <Stack.Screen name="ContentCreation" component={ContentCreationFlow} />
      <Stack.Screen name="SpeechPractice" component={SpeechPracticeFlow} />
      <Stack.Screen
        name="SpeechPracticeStep7"
        component={SpeechPracticeStep7}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}

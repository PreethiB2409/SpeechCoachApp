import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Feather } from '@expo/vector-icons';
import styles from '../styles';

import HomeScreen from '../screens/HomeScreen';
import JournalScreen from '../screens/JournalScreen';
import ProgressScreen from '../screens/ProgressScreen';
import ProfileScreen from '../screens/ProfileScreen';
import ContentCreationFlow from '../screens/ContentCreationFlow';
import SpeechPracticeFlow from '../screens/SpeechPracticeFlow';
import SkillBuildingScreen from '../screens/SkillBuildingScreen';
import ResourceHubScreen from '../screens/ResourceHubScreen';
import ExercisesScreen from '../screens/ExercisesScreen';

interface MainAppProps {
  isLoggedIn: boolean;
}

type Screen =
  | 'home'
  | 'journal'
  | 'progress'
  | 'profile'
  | 'contentCreation'
  | 'speechPractice'
  | 'confidenceSkill'
  | 'resourceHub'
  | 'exercisesGames';

export default function MainApp({ isLoggedIn }: MainAppProps) {
  const [active, setActive] = useState<Screen>('home');

  const nav = [
    { id: 'home', icon: 'home', label: 'Home' },
    { id: 'journal', icon: 'book-open', label: 'Journal' },
    { id: 'progress', icon: 'bar-chart-2', label: 'Progress' },
    { id: 'profile', icon: 'user', label: 'Profile' }
  ] as const;

  const renderScreen = () => {
    switch (active) {
      case 'home':
        return (
          <HomeScreen
            onContentCreationClick={() => setActive('contentCreation')}
            onSpeechDeliveryPracticeClick={() => setActive('speechPractice')}
            onConfidenceSkillClick={() => setActive('confidenceSkill')}
          />
        );
      case 'journal':
        return <JournalScreen />;
      case 'progress':
        return <ProgressScreen />;
      case 'profile':
        return <ProfileScreen isLoggedIn={isLoggedIn} />;
      case 'contentCreation':
        return <ContentCreationFlow onClose={() => setActive('home')} />;
      case 'speechPractice':
        return <SpeechPracticeFlow onClose={() => setActive('home')} />;
      case 'confidenceSkill':
        return (
          <SkillBuildingScreen
            onBack={() => setActive('home')}
            onResourceHubClick={() => setActive('resourceHub')}
            onExercisesClick={() => setActive('exercisesGames')}
          />
        );
      case 'resourceHub':
        return <ResourceHubScreen onBack={() => setActive('confidenceSkill')} />;
      case 'exercisesGames':
        return <ExercisesScreen onBack={() => setActive('confidenceSkill')} />;
    }
  };

  return (
    <View style={styles.main_container}>
      <ScrollView style={styles.main_content}>{renderScreen()}</ScrollView>

      {/* Bottom Nav */}
      {!['contentCreation', 'speechPractice', 'confidenceSkill', 'resourceHub', 'exercisesGames'].includes(
        active
      ) && (
        <View style={styles.nav_container}>
          {nav.map((item) => (
            <TouchableOpacity key={item.id} onPress={() => setActive(item.id as Screen)} style={styles.nav_button}>
              <Feather
                name={item.icon as any}
                size={24}
                color={active === item.id ? '#ec4899' : '#6b7280'}
              />
              <Text style={active === item.id ? styles.nav_labelActive : styles.nav_label}>
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
}

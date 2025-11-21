// src/components/screens/ConfidenceSkillBuildingScreen.tsx
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import styles from '../styles';
import { Feather } from '@expo/vector-icons';

export default function ConfidenceSkillBuildingScreen() {
  const navigation = useNavigation<any>();
  return (
    <View style={styles.screen_container}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.back_button}>
        <Feather name="chevron-left" size={24} color="#212525" />
      </TouchableOpacity>

      <Text style={styles.screen_title}>Confidence and Skill Building</Text>
      <Text style={styles.screen_subtext}>Improve your communication skills through guided practice and personalized exercises.</Text>

      <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('ResourceHub')}>
        <Text style={styles.card_title}>Resource Hub</Text>
        <Text style={styles.card_text}>Curated guides, tips, and tools to support your speech improvement.</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('Exercises')}>
        <Text style={styles.card_title}>Exercises & Challenges</Text>
        <Text style={styles.card_text}>Practice structured exercises designed to build skill and confidence.</Text>
      </TouchableOpacity>
    </View>
  );
}

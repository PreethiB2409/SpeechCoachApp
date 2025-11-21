// src/components/screens/ResourceHubScreen.tsx
import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import styles from '../styles';
import { Feather } from '@expo/vector-icons';

export default function ResourceHubScreen() {
  const navigation = useNavigation<any>();
  return (
    <View style={styles.screen_container}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.back_button}>
        <Feather name="chevron-left" size={24} color="#212525" />
      </TouchableOpacity>

      <Text style={styles.screen_title}>Resource Hub</Text>
      <Text style={styles.screen_subtext}>Helpful guides, learning materials, and curated content.</Text>

      <ScrollView style={{ marginTop: 15 }}>
        {[1,2,3,4].map(i => (
          <View key={i} style={styles.card}>
            <Text style={styles.card_title}>Resource {i}</Text>
            <Text style={styles.card_text}>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

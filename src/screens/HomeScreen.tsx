// src/components/screens/HomeScreen.tsx
import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import styles from '../styles';
import AuthBg from "../../assets/home.svg"; 

export default function HomeScreen() {
  const navigation = useNavigation<any>();


  return (
    <ScrollView contentContainerStyle={styles.home_container}>
      <Text style={styles.home_greeting}>
        Hello, Arjun!
      </Text>

      <View style={styles.home_card}>
        <AuthBg width="100%" height="100%" style={styles.headerhomeSvg} />
        <Text style={styles.home_cardTitle}>Word of the Day</Text>
        <Text style={styles.home_word}>Edify</Text>
        <Text style={styles.home_pronounce}>verb | ED-uh-fye</Text>
        <Text style={styles.home_wordDescription}>
          To edify someone is to teach them in a way that improves their mind or character.
        </Text>
      </View>

      <Text style={styles.home_sectionTitle}>Get Started</Text>

      <TouchableOpacity
        style={styles.home_featureCard}
        onPress={() => navigation.navigate('ContentCreation')}
      >
        <View style={styles.home_featureTextWrapper}>
          <Text style={styles.home_featureTitle}>Content Creation and Refinement</Text>
          <Text style={styles.home_featureDesc}>Refine your speech with expert tips</Text>
        </View>
        <Image
          source={require('../../assets/home1.png')}
          style={styles.home_featureImage}
        />
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.home_featureCard}
        onPress={() => navigation.navigate('SpeechPractice')}
      >
        <View style={styles.home_featureTextWrapper}>
          <Text style={styles.home_featureTitle}>Speech Delivery Practice</Text>
          <Text style={styles.home_featureDesc}>Practice your delivery skills with live analytics</Text>
        </View>
        <Image
          source={require('../../assets/home2.png')}
          style={styles.home_featureImage}
        />
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.home_featureCard}
        onPress={() => navigation.navigate('ConfidenceSkill')}
      >
        <View style={styles.home_featureTextWrapper}>
          <Text style={styles.home_featureTitle}>Confidence and Skill Building</Text>
          <Text style={styles.home_featureDesc}>
            Build confidence through guided exercises and feedback
          </Text>
        </View>
        <Image
          source={require('../../assets/home3.png')}
          style={styles.home_featureImage}
        />
      </TouchableOpacity>
    </ScrollView>
  );
}

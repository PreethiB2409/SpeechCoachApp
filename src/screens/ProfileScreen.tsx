import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import styles from '../styles';
import { Feather } from '@expo/vector-icons';
import { supabase } from "../lib/supabase";

interface ProfileScreenProps {
  isLoggedIn: boolean;
}

export default function ProfileScreen({ isLoggedIn }: ProfileScreenProps) {
  const navigation = useNavigation<any>();
  const [userName, setUserName] = useState('User');
  const [fullName, setFullName] = useState('User');

  // Load user data when screen comes into focus
  useFocusEffect(
    React.useCallback(() => {
      loadUserData();
    }, [])
  );

  const loadUserData = async () => {
    try {
      // Get user email from AsyncStorage
      const userEmail = await AsyncStorage.getItem('userEmail');
      
      if (userEmail) {
        // Fetch user details from database
        const { data: user, error } = await supabase
          .from("users")
          .select("name")
          .eq("email", userEmail)
          .single();

        if (user && !error) {
          setFullName(user.name);
          // Get first name for greeting
          const firstName = user.name.split(' ')[0];
          setUserName(firstName);
        }
      }
    } catch (error) {
      console.error('Error loading user data:', error);
    }
  };

  const handleLogout = async () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        {
          text: "Logout",
          onPress: async () => {
            try {
              await AsyncStorage.removeItem('userEmail');
              navigation.navigate('Auth');
            } catch (error) {
              console.error('Error logging out:', error);
            }
          }
        }
      ]
    );
  };

  return (
    <View style={styles.profile_container}>

      {/* Header */}
      <Text style={styles.profile_title}>Hello, {userName}!</Text>

      {/* User card */}
      <View style={styles.profile_card}>
        <View style={styles.profile_row}>
          <View style={styles.profile_left}>
            <View style={styles.profile_iconCircle}>
              <Feather name="user" size={24} color="#212525" />
            </View>
            <Text style={styles.profile_userName}>{fullName}</Text>
          </View>

          <View style={styles.profile_right}>
            <Text style={styles.profile_progressLabel}>Overall progress</Text>
            <Text style={styles.profile_progressValue}>83%</Text>
          </View>
        </View>

        {/* Progress Bar */}
        <View style={styles.profile_progressBarBackground}>
          <View style={styles.profile_progressBarFill} />
        </View>
      </View>

      {/* Settings Options */}
      <View style={styles.profile_listContainer}>
        <TouchableOpacity style={styles.profile_listItem}>
          <Feather name="edit-2" size={20} color="#212525" />
          <Text style={styles.profile_listText}>Edit profile</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.profile_listItem}>
          <Feather name="bookmark" size={20} color="#212525" />
          <Text style={styles.profile_listText}>Saved resources</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.profile_listItem}>
          <Feather name="globe" size={20} color="#212525" />
          <Text style={styles.profile_listText}>Language settings</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.profile_listItem}>
          <Feather name="settings" size={20} color="#212525" />
          <Text style={styles.profile_listText}>Settings</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.profile_listItem} onPress={handleLogout}>
          <Feather name="log-out" size={20} color="#212525" />
          <Text style={styles.profile_listText}>Log out</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
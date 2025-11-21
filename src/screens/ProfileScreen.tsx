import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import styles from '../styles';
import { Feather } from '@expo/vector-icons';

interface ProfileScreenProps {
  isLoggedIn: boolean;
}

export default function ProfileScreen({ isLoggedIn }: ProfileScreenProps) {
  return (
    <View style={styles.profile_container}>

      {/* Header */}
      <Text style={styles.profile_title}>Hello, Arjun!</Text>

      {/* User card */}
      <View style={styles.profile_card}>
        <View style={styles.profile_row}>
          <View style={styles.profile_left}>
            <View style={styles.profile_iconCircle}>
              <Feather name="user" size={24} color="#212525" />
            </View>
            <Text style={styles.profile_userName}>Arjun M</Text>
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

        <TouchableOpacity style={styles.profile_listItem}>
          <Feather name="log-out" size={20} color="#212525" />
          <Text style={styles.profile_listText}>Log out</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
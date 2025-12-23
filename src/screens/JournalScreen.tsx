import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import styles from '../styles';
import { Feather } from '@expo/vector-icons';

export default function JournalScreen() {
  // Fake data for now – you can later replace with real entries
  const todayEntries = [
    { title: "Speech - 'Importance of Education'", date: "13/10/25" },
    { title: "New Words Learnt", date: "13/10/25" }
  ];

  const yesterdayEntries = [
    { title: "Notes for Lecture", date: "12/10/25" },
    { title: "Important Resources", date: "12/10/25" }
  ];

  const olderEntries = [
    { title: "Speech Requirements", date: "08/10/25" }
  ];

  const renderEntry = (item: { title: string; date: string }, idx: number) => (
    <View key={idx} style={styles.journal_entryCard}>
      <Text style={styles.journal_entryTitle}>{item.title}</Text>
      <Text style={styles.journal_entryDate}>{item.date}</Text>
    </View>
  );

  return (
    <View style={styles.journal_container}>
      <ScrollView contentContainerStyle={styles.journal_scroll}>

        {/* Page Title */}
        <Text style={styles.journal_title}>Journal</Text>

        {/* TODAY */}
        <Text style={styles.journal_sectionTitle}>Today</Text>
        {todayEntries.map(renderEntry)}

        {/* YESTERDAY */}
        <Text style={styles.journal_sectionTitle}>Yesterday</Text>
        {yesterdayEntries.map(renderEntry)}

        {/* 30 DAYS */}
        <Text style={styles.journal_sectionTitle}>Previous 30 Days</Text>
        {olderEntries.map(renderEntry)}

      </ScrollView>

      {/* Floating Add Button */}
      <TouchableOpacity style={styles.journal_fab}>
        <Feather name="edit-2" size={24} color="#453071" />
      </TouchableOpacity>
    </View>
  );
}

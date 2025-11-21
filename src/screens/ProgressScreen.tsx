import React from "react";
import { View, Text, ScrollView, Image } from "react-native";
import styles from "../styles";

export default function ProgressScreen() {
  return (
    <View style={styles.progress_container}>
      <ScrollView contentContainerStyle={styles.progress_scroll}>
        
        <Text style={styles.progress_title}>Performance Dashboard</Text>

        {/* 1 — Total Speeches */}
        <View style={styles.progress_card}>
          <Image
            source={require("../../assets/speech.png")}
            style={styles.progress_imageScale}
          />
        </View>

        {/* 2 — Daily Streaks */}
        <View style={styles.progress_card}>
          <Image
            source={require("../../assets/dailystreak.png")}
            style={styles.progress_imageScale}
          />
        </View>

        {/* 3 — Overall Progress */}
        <View style={styles.progress_card}>
          <Image
            source={require("../../assets/overall.png")}
            style={styles.progress_imageScale}
          />
        </View>

        {/* 4 — Speech Clarity */}
        <View style={styles.progress_card}>
          <Image
            source={require("../../assets/clarity.png")}
            style={styles.progress_imageScale}
          />
        </View>

      </ScrollView>
    </View>
  );
}

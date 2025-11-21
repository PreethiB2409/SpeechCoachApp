// src/components/screens/ExercisesGamesScreen.tsx
import React from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { useNavigation } from "@react-navigation/native";
import styles from "../styles";
import { Feather } from "@expo/vector-icons";

export default function ExercisesScreen() {
  const navigation = useNavigation<any>();

  const items = Array(8).fill(0); // number of empty tiles

  return (
    <View style={styles.screen_container}>
      {/* Back Button */}
      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={styles.back_button}
      >
        <Feather name="chevron-left" size={24} color="#212525" />
      </TouchableOpacity>

      {/* Title */}
      <Text style={styles.screen_title}>Exercises and Games</Text>
      <Text style={styles.screen_subtext}>
        Lorem ipsum dolor sit amet, consect adipisicing elit, sed sed do eiusmod
      </Text>

      {/* GRID */}
      <ScrollView showsVerticalScrollIndicator={false} style={{ marginTop: 16 }}>
        <View
          style={{
            flexDirection: "row",
            flexWrap: "wrap",
            justifyContent: "space-between",
          }}
        >
          {items.map((_, idx) => (
            <View
              key={idx}
              style={{
                width: "48%",
                height: 140,
                backgroundColor: "#FAFAFA",
                borderRadius: 16,
                borderWidth: 1,
                borderColor: "#e3e2e2ff",
                marginBottom: 8,
              }}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

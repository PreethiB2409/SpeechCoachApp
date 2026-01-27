// src/components/screens/ViewScriptScreen.tsx
import React from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { Feather } from "@expo/vector-icons";
import styles from "../../styles";

interface ViewScriptScreenProps {
  scriptText: string;
  onClose: () => void; // go home
}

export function ViewScriptScreen({ scriptText, onClose }: ViewScriptScreenProps) {
  return (
    <View style={styles.step_container}>
      <TouchableOpacity onPress={onClose} style={styles.step_backButton}>
        <Feather name="x" size={24} color="#212525" />
      </TouchableOpacity>

      <Text style={styles.step_title}>Your Script</Text>

      <View
        style={{
          borderWidth: 1,
          borderColor: "#E5E5E5",
          borderRadius: 12,
          height: 600,
          marginTop: 12,
          padding: 14,
          backgroundColor: "#fff",
        }}
      >
        <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>
          <Text style={{ fontSize: 14, color: "#333", lineHeight: 20 }}>
            {scriptText}
          </Text>
        </ScrollView>
      </View>
    </View>
  );
}

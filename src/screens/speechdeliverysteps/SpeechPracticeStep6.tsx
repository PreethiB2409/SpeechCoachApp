// src/components/screens/speechdeliverysteps/SpeechPracticeStep6.tsx
import React from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import styles from "../../styles";
import { Feather } from "@expo/vector-icons";

interface Props {
  onNext: () => void;
  onBack: () => void;
}

export function SpeechPracticeStep6({ onNext, onBack }: Props) {
  return (
    <View style={styles.step_container}>
      {/* Back Button */}
      <TouchableOpacity style={styles.step_backButton} onPress={onBack}>
        <Feather name="chevron-left" size={24} color="#212525" />
      </TouchableOpacity>

      {/* Title */}
      <Text style={styles.step_title}>Mic and Audio Settings</Text>

      {/* HARD-CODED VIDEO BOX */}
      <View
        style={{
          width: "100%",
          height: 170,
          borderWidth: 1,
          borderColor: "#d1cfcf",
          borderRadius: 12,
          backgroundColor: "#fafafa",
          justifyContent: "center",
          alignItems: "center",
          marginTop: 15,
        }}
      >
        <Image
          source={require("../../../assets/1.png")}
          style={{ width: 120, height: 60, tintColor: "#453071" }}
          resizeMode="contain"
        />
      </View>

      {/* SETTINGS LIST */}
      <View style={{ marginTop: 30 }}>
        {/* CAMERA ROW */}
        <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 14 }}>
          <Text style={{ fontSize: 16, color: "#111" }}>Camera</Text>
          <Text style={{ fontSize: 16, color: "#666" }}>iPhone Back Camera</Text>
        </View>

        {/* MIC ROW */}
        <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 14 }}>
          <Text style={{ fontSize: 16, color: "#111" }}>Mic</Text>
          <Text style={{ fontSize: 16, color: "#666" }}>Built-in Microphone</Text>
        </View>

        {/* SPEAKER ROW */}
        <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 14 }}>
          <Text style={{ fontSize: 16, color: "#111" }}>Speaker</Text>
          <Text style={{ fontSize: 16, color: "#666" }}>iPhone Speaker</Text>
        </View>
      </View>

      {/* BEGIN BUTTON */}
      <TouchableOpacity
        style={[
          styles.primary_button,
          {
            marginTop: 280,
            marginBottom: 30,
            backgroundColor: "#f3d6e6",
          },
        ]}
        onPress={onNext}
      >
        <Text style={[styles.primary_buttonText, { color: "#453071" }]}>
          Begin!
        </Text>
      </TouchableOpacity>
    </View>
  );
}

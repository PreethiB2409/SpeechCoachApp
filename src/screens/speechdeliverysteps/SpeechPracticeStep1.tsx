// src/components/screens/speechdeliverysteps/SpeechPracticeStep1.tsx
import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import * as DocumentPicker from "expo-document-picker";
import styles from "../../styles";
import { Feather } from "@expo/vector-icons";

interface SpeechPracticeStep1Props {
  onNext: () => void;
  onBack: () => void;
  onFileSelect: (file: any) => void;
}

export function SpeechPracticeStep1({ onNext, onBack, onFileSelect }: SpeechPracticeStep1Props) {

  const handlePick = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        multiple: false,
      });

      if (!result.canceled && result.assets?.length > 0) {
        const file = result.assets[0];
        onFileSelect(file);
        onNext();
      }
    } catch (error) {
      console.log("File pick failed:", error);
    }
  };

  return (
    <View style={styles.step_container}>
      
      {/* Back button */}
      <TouchableOpacity onPress={onBack} style={styles.step_backButton}>
        <Feather name="chevron-left" size={24} color="#212525" />
      </TouchableOpacity>

      {/* Title */}
      <Text style={styles.step_title}>Speech Delivery Practice</Text>
      <Text style={styles.step_subtitle}>
        Lorem ipsum dolor sit amet, consect adipiscing elit, sed sed do eiusmod
      </Text>

      {/* Upload Box */}
      <TouchableOpacity
        onPress={handlePick}
        style={[styles.step_inputBox, { height: 160, borderStyle: "dashed" }]}
      >
      <View style={{ alignItems: "center", gap:4 }}>
        <Feather name="upload" size={24} color="#212525" />
        <Text style={{ fontSize: 16 }}>Browse files</Text>
        <Text style={{ fontSize: 14, color: "red", marginTop: 4 }}>
          Max file size: 10MB
        </Text>
      </View>
      </TouchableOpacity>
    </View>
  );
}

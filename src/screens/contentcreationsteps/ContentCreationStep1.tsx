// src/components/screens/contentcreationsteps/ContentCreationStep1.tsx
import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import * as DocumentPicker from "expo-document-picker";
import styles from "../../styles";
import { Feather } from '@expo/vector-icons';

interface ContentCreationStep1Props {
  onNext: () => void;
  onBack: () => void;
  onFileSelect: (file: any) => void;
}

export function ContentCreationStep1({ onNext, onBack, onFileSelect }: ContentCreationStep1Props) {

  const handleFilePick = async () => {
  try {
    const result = await DocumentPicker.getDocumentAsync({
    type: "text/plain",
    multiple: false,
  });


    if (!result.canceled && result.assets && result.assets.length > 0) {
      const file = result.assets[0];     
      onFileSelect(file);
      onNext();
    }

  } catch (error) {
    console.log("File pick error", error);
  }
};


  return (
    <View style={styles.step_container}>

      <TouchableOpacity onPress={onBack} style={styles.step_backButton}>
        <Feather name="chevron-left" size={24} color="#212525" />
      </TouchableOpacity>

      <Text style={styles.step_title}>Content Creation and Refinement</Text>
      <Text style={styles.step_subtitle}>
        Shape your ideas into powerful speeches.
      </Text>

      {/* Upload Box */}
      <TouchableOpacity
        onPress={handleFilePick}
        style={[styles.step_inputBox, { height: 160, borderStyle: "dashed"}]}
      >
        <View style={{ alignItems: "center", gap:4 }}>
          <Feather name="upload" size={24} color="#212525" />
          <Text style={{ fontSize: 16 }}>Browse files (.txt only)</Text>
          <Text style={{ fontSize: 14, color: "red", marginTop: 4 }}>
            Max file size: 10MB
          </Text>
        </View>
      </TouchableOpacity>

    </View>
  );
}

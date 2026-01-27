// src/components/screens/contentcreationsteps/ContentCreationStep4.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import * as FileSystem from "expo-file-system/legacy";
import styles from "../../styles";
import { Feather } from "@expo/vector-icons";

interface ContentCreationStep4Props {
  onComplete: () => void;
  onBack: () => void;
  onViewScript: (content: string) => void; // pass SAVED file content
  scriptText: string;
}

export function ContentCreationStep4({
  onComplete,
  onBack,
  onViewScript,
  scriptText,
}: ContentCreationStep4Props) {
  const [downloaded, setDownloaded] = useState(false);
  const fileUri = `${FileSystem.documentDirectory}script.txt`;

  const handleDownload = async () => {
    try {
      await FileSystem.writeAsStringAsync(fileUri, scriptText, {
        encoding: FileSystem.EncodingType.UTF8,
      });

      setDownloaded(true);
      Alert.alert("Download Complete", "Your script has been saved in the app.");
    } catch (error) {
      console.error(error);
      Alert.alert("Download Failed", "Something went wrong while saving.");
    }
  };

  const handleLastSaved = async () => {
    const info = await FileSystem.getInfoAsync(fileUri);
    if (!info.exists) {
      Alert.alert("No Script Found", "You have not saved any script yet.");
      return;
    }

    const savedContent = await FileSystem.readAsStringAsync(fileUri);
    onViewScript(savedContent); // pass FILE content, not generatedScript
  };

  return (
    <View style={styles.step_container}>
      {/* Back */}
      <TouchableOpacity onPress={onBack} style={styles.step_backButton}>
        <Feather name="chevron-left" size={24} color="#212525" />
      </TouchableOpacity>

      {/* Title */}
      <Text style={styles.step_title}>Script preview</Text>

      {/* Preview box */}
      <View
        style={{
          borderWidth: 1,
          borderColor: "#E5E5E5",
          borderRadius: 12,
          height: 475,
          marginTop: 8,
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

      {/* Download Script */}
      {!downloaded && (
        <TouchableOpacity
          style={[
            styles.step_nextButton,
            {
              marginTop: 40,
              marginBottom: -20,
              backgroundColor: "#f5d9e5",
              flexDirection: "row",
            },
          ]}
          onPress={handleDownload}
        >
          <Feather name="download" size={18} color="#453071" />
          <Text style={[styles.step_nextText, { marginLeft: 8 }]}>
            Download Script
          </Text>
        </TouchableOpacity>
      )}

      {/* Last Saved */}
      <TouchableOpacity
        style={{
          height: 50,
          borderRadius: 24,
          borderWidth: 1,
          borderColor: "#f5d9e5",
          justifyContent: "center",
          alignItems: "center",
          width: "100%",
          alignSelf: "center",
          marginTop: 40,
          flexDirection: "row",
        }}
        onPress={handleLastSaved}
      >
        <Feather name="clock" size={18} color="#453071" />
        <Text
          style={{
            fontSize: 18,
            fontWeight: "700",
            color: "#453071",
            marginLeft: 8,
          }}
        >
          Last Saved
        </Text>
      </TouchableOpacity>
    </View>
  );
}

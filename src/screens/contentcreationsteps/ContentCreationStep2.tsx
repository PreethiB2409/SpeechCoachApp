// src/components/screens/contentcreationsteps/ContentCreationStep2.tsx
import React from "react";
import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import styles from "../../styles";
import { Feather } from "@expo/vector-icons";

interface ContentCreationStep2Props {
  onNext: () => void;
  onBack: () => void;
  file: any;
  onDeleteFile: () => void;
}

export function ContentCreationStep2({
  onNext,
  onBack,
  file,
  onDeleteFile,
}: ContentCreationStep2Props) {
  const fileName = file?.name ?? "Unknown";

  let fileSize = "—";
  if (typeof file?.size === "number") {
    const sizeInKB = file.size / 1024;
    const sizeInMB = sizeInKB / 1024;
    fileSize = sizeInMB >= 1
      ? `${Math.floor(sizeInMB * 100) / 100} MB`
      : `${Math.floor(sizeInKB)} KB`;
  }

  return (
    <ScrollView
      contentContainerStyle={{
        flexGrow: 1,
        paddingHorizontal: 24,
        paddingTop: 115,
        paddingBottom: 40,
        backgroundColor: "#fff",
      }}
    >
      {/* BACK */}
      <TouchableOpacity onPress={onBack} style={styles.step_backButton}>
        <Feather name="chevron-left" size={24} color="#212525" />
      </TouchableOpacity>

      <Text style={styles.step_title}>Content Creation and Refinement</Text>
      <Text style={styles.step_subtitle}>
        Shape your ideas into powerful speeches.
      </Text>

      {/* FILE PREVIEW BOX */}
      <View
        style={[
          styles.step_inputBox,
          {
            height: 60,
            flexDirection: "row",
            alignItems: "center",
            backgroundColor: "#e8e8e8",
          },
        ]}
      >
        <Feather name="file" size={24} color="#212525" />

        <View style={{ flexDirection: "row", alignItems: "center", flex: 1 }}>
          <Text style={{ fontSize: 14, fontWeight: "600" }}>
            {fileName}
          </Text>

          <View
            style={{
              width: 1,
              height: 20,
              backgroundColor: "rgba(33,37,37,0.4)",
              marginHorizontal: 12,
            }}
          />

          <Text style={{ fontSize: 14, color: "rgba(33,37,37,0.8)" }}>
            {fileSize}
          </Text>
        </View>

        <TouchableOpacity onPress={onDeleteFile}>
          <Feather name="x" size={24} color="#21252581" />
        </TouchableOpacity>
      </View>

      {/* FLEX SPACER */}
      <View style={{ flex: 1 }} />

      {/* NEXT */}
      <TouchableOpacity
        style={[
          styles.step_nextButton,
          { flexDirection: "row", gap: 8 },
        ]}
        onPress={onNext}
      >
        <Text style={styles.step_nextText}>Next</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

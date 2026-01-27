// src/components/screens/contentcreationsteps/ContentCreationStep3.tsx
import React, { useState , useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  TouchableWithoutFeedback,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import styles from "../../styles";
import { Feather, Ionicons } from "@expo/vector-icons";
import { generateSpeechWithGemini } from "../../services/gemini";
import * as FileSystem from "expo-file-system/legacy";
import { ActivityIndicator } from "react-native";

interface ContentCreationStep3Props {
  onBack: () => void;
  onNext: () => void;
  file: any;
  onScriptGenerated: (script: string) => void;
}

export function ContentCreationStep3({
  onBack,
  onNext,
  file,
  onScriptGenerated,
}: ContentCreationStep3Props) {

  const [useCase, setUseCase] = useState("");
  const [duration, setDuration] = useState("");
  const [proficiency, setProficiency] = useState("");
  const [extraPrompt, setExtraPrompt] = useState("");

  const [openDropdown, setOpenDropdown] = useState<
    "usecase" | "proficiency" | null
  >(null);

  const useCaseOptions = ["Presentation", "Interview", "Debate", "Casual"];
  const proficiencyOptions = ["Beginner", "Intermediate", "Advanced"];

  const handleReset = () => {
    setUseCase("");
    setDuration("");
    setProficiency("");
    setExtraPrompt("");
    setOpenDropdown(null);
  };

  const [loading, setLoading] = useState(false);

  const handleModifyScript = async () => {
  if (loading) return;

    try {
      setLoading(true);

    if (!file?.uri) {
      alert("No file selected");
      return;
    }

    // Read .txt file (safe)
    const fileContent = await FileSystem.readAsStringAsync(file.uri);

    const prompt = `
    You are an expert public speaking coach.

    Rewrite the following content into a beginner/intermediate level speech. Only give the speech name and content. Nothing else

    CONTENT:
    ${fileContent}
    `;

    const generatedScript = await generateSpeechWithGemini(prompt);

    onScriptGenerated(generatedScript);
    onNext();
  } catch (error) {
    console.error("Error generating script:", error);
    alert("Failed to generate script");
  } finally {
    setLoading(false);
  }
};

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
      keyboardVerticalOffset={Platform.OS === "ios" ? 100 : 0}
    >
      <TouchableWithoutFeedback
        onPress={() => {
          Keyboard.dismiss();
          setOpenDropdown(null);
        }}
      >
        <View style={styles.step_container}>
          {/* Back button */}
          <TouchableOpacity onPress={onBack} style={styles.step_backButton}>
            <Feather name="chevron-left" size={24} color="#212525" />
          </TouchableOpacity>

          {/* Section Title */}
          <Text style={styles.step_sectionTitle}>Parameters</Text>

          {/* Reset button */}
          <TouchableOpacity
            onPress={handleReset}
            style={{ position: "absolute", right: 24, top: 135 }}
          >
            <Text style={{ color: "rgba(33,37,37,0.5)", fontSize: 14 }}>
              Reset
            </Text>
            <View
              style={{
                width: 36,
                height: 1,
                backgroundColor: "rgba(33,37,37,0.5)",
                marginTop: 1,
              }}
            />
          </TouchableOpacity>

          <ScrollView 
            style={{ flex: 1 }}
            contentContainerStyle={{ paddingBottom: 100 }}
            showsVerticalScrollIndicator={false}
          >
            {/* ===== USE CASE ===== */}
            <Text style={styles.step_label}>Use case</Text>

            <TouchableOpacity
              style={styles.step_dropdown}
              onPress={() =>
                setOpenDropdown(openDropdown === "usecase" ? null : "usecase")
              }
            >
              <Text style={[
                styles.step_dropdownText,
                useCase && { color: "#212525" }
              ]}>
                {useCase || "Select use case"}
              </Text>
              <View style={{ width: 40, alignItems: "center" }}>
                <Ionicons name="chevron-down" style={styles.step_dropdownArrow} />
              </View>
            </TouchableOpacity>

            {openDropdown === "usecase" && (
              <View style={styles.step_dropdownMenu}>
                {useCaseOptions.map((item) => (
                  <TouchableOpacity
                    key={item}
                    style={[
                      styles.step_dropdownItem,
                      useCase === item && styles.step_dropdownItemSelected,
                    ]}
                    onPress={() => {
                      setUseCase(item);
                      setOpenDropdown(null);
                    }}
                  >
                    <Text style={styles.step_dropdownItemText}>{item}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {/* ===== DURATION ===== */}
            <Text style={styles.step_label}>Duration</Text>

            <View style={styles.step_inputBox}>
              <TextInput
                placeholder="Enter duration"
                placeholderTextColor="#909292"
                style={{ 
                  fontSize: 14, 
                  width: "100%",
                  color: duration ? "#212525" : "#909292"
                }}
                value={duration}
                onChangeText={setDuration}
                keyboardType="numeric"
              />
            </View>

            {/* ===== PROFICIENCY ===== */}
            <Text style={styles.step_label}>Proficiency</Text>

            <TouchableOpacity
              style={styles.step_dropdown}
              onPress={() =>
                setOpenDropdown(
                  openDropdown === "proficiency" ? null : "proficiency"
                )
              }
            >
              <Text style={[
                styles.step_dropdownText,
                proficiency && { color: "#212525" }
              ]}>
                {proficiency || "Select level of proficiency"}
              </Text>
              <View style={{ width: 40, alignItems: "center"}}>
                <Ionicons name="chevron-down" style={styles.step_dropdownArrow} />
              </View>
            </TouchableOpacity>

            {openDropdown === "proficiency" && (
              <View style={styles.step_dropdownMenu}>
                {proficiencyOptions.map((item) => (
                  <TouchableOpacity
                    key={item}
                    style={[
                      styles.step_dropdownItem,
                      proficiency === item && styles.step_dropdownItemSelected,
                    ]}
                    onPress={() => {
                      setProficiency(item);
                      setOpenDropdown(null);
                    }}
                  >
                    <Text style={styles.step_dropdownItemText}>{item}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {/* ===== ADDITIONAL PROMPT ===== */}
            <Text style={styles.step_label}>Additional prompt</Text>

            <View
              style={[
                styles.step_inputBox,
                { height: 130, paddingVertical: 10, alignItems: "flex-start" },
              ]}
            >
              <TextInput
                placeholder="Enter your prompt"
                placeholderTextColor="#909292"
                style={{ 
                  width: "100%", 
                  fontSize: 14,
                  color: extraPrompt ? "#212525" : "#909292"
                }}
                value={extraPrompt}
                onChangeText={setExtraPrompt}
                multiline
              />
            </View>

            {/* MODIFY SCRIPT BUTTON */}
            <TouchableOpacity
              style={[
                styles.step_nextButton,
                {
                  marginTop: 75,
                  opacity: loading ? 0.7 : 1,
                  flexDirection: "row",
                  justifyContent: "center",
                  alignItems: "center",
                },
              ]}
              onPress={handleModifyScript}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#453071" />
              ) : (
                <>
                  <Text style={styles.step_nextText}>Modify Script</Text>
                  <Feather name="zap" size={20} color="#453071" />
                </>
              )}
            </TouchableOpacity>
          </ScrollView>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}
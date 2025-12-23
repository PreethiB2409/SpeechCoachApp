// src/components/screens/speechdeliverysteps/SpeechPracticeStep3.tsx

import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  TouchableWithoutFeedback,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import styles from "../../styles";
import { Feather, Ionicons } from "@expo/vector-icons";

interface SpeechPracticeStep3Props {
  onNext: () => void;
  onBack: () => void;
}

export function SpeechPracticeStep3({ onNext, onBack }: SpeechPracticeStep3Props) {
  const [useCase, setUseCase] = useState("");
  const [duration, setDuration] = useState("");

  const [recordingChecked, setRecordingChecked] = useState(false);
  const [teleprompterChecked, setTeleprompterChecked] = useState(false);

  const [openDropdown, setOpenDropdown] = useState<"usecase" | null>(null);

  const useCaseOptions = ["Presentation", "Interview", "Debate", "Casual"];

  const handleReset = () => {
    setUseCase("");
    setDuration("");
    setRecordingChecked(false);
    setTeleprompterChecked(false);
    setOpenDropdown(null);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 100 : 0}
    >
      <TouchableWithoutFeedback
        onPress={() => {
          Keyboard.dismiss();
          setOpenDropdown(null);
        }}
      >
        <View style={styles.step_container}>
          {/* Back Button */}
          <TouchableOpacity onPress={onBack} style={styles.step_backButton}>
            <Feather name="chevron-left" size={24} color="#212525" />
          </TouchableOpacity>

          {/* Title */}
          <Text style={styles.step_sectionTitle}>Speech Settings</Text>

          {/* Reset */}
          <TouchableOpacity
            onPress={handleReset}
            style={{ position: "absolute", right: 24, top: 135 }}
          >
            <Text style={{ color: "#909292", fontSize: 14 }}>Reset</Text>
            <View
              style={{
                width: 36,
                height: 1,
                backgroundColor: "#909292",
                marginTop: 1,
              }}
            />
          </TouchableOpacity>

          {/* Scrollable Content */}
          <ScrollView
            style={{ flex: 1 }}
            contentContainerStyle={{ paddingBottom: 120 }}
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

            {/* Recording */}
            <TouchableOpacity
              style={styles.step_checkboxRow}
              onPress={() => setRecordingChecked(!recordingChecked)}
            >
              <View
                style={[
                  styles.step_checkbox,
                  recordingChecked && styles.step_checkboxChecked,
                ]}
              />
              <Text style={styles.step_checkboxLabel}>Recording</Text>
            </TouchableOpacity>

            {/* Teleprompter */}
            <TouchableOpacity
              style={styles.step_checkboxRow}
              onPress={() => setTeleprompterChecked(!teleprompterChecked)}
            >
              <View
                style={[
                  styles.step_checkbox,
                  teleprompterChecked && styles.step_checkboxChecked,
                ]}
              />
              <Text style={styles.step_checkboxLabel}>Teleprompter</Text>
            </TouchableOpacity>

            {/* Next Button */}
            <TouchableOpacity
              style={[styles.step_nextButton, { marginTop: 300 }]}
              onPress={onNext}
            >
              <Text style={styles.step_nextText}>Next</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}
// src/components/screens/contentcreationsteps/ContentCreationStep4.tsx
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";
import styles from "../../styles";
import { Feather } from "@expo/vector-icons";

interface ContentCreationStep4Props {
  onComplete: () => void;
  onBack: () => void;
}

export function ContentCreationStep4({ onComplete, onBack }: ContentCreationStep4Props) {
  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.step_container}>
          
          {/* Back */}
          <TouchableOpacity onPress={onBack} style={styles.step_backButton}>
            <Feather name="chevron-left" size={24} color="#212525" />
          </TouchableOpacity>

          {/* Title */}
          <Text style={styles.step_title}>Script preview</Text>

          {/* Edit Icon */}
          <TouchableOpacity style={{ position: "absolute", top: 120, right: 30 }}>
            <Feather name="edit-2" size={18} color="#212525" />
          </TouchableOpacity>

          {/* Preview box */}
          <View
            style={{
              borderWidth: 1,
              borderColor: "#E5E5E5",
              borderRadius: 12,
              height: 426,
              marginTop: 8,
              padding: 14,
              backgroundColor: "#fff",
            }}
          >
            <TextInput
              style={{ flex: 1, fontSize: 14, color: "#333" }}
              multiline
              placeholder="Your generated script will appear here..."
              placeholderTextColor="rgba(33,37,37,0.5)"
            />
          </View>

          {/* Buttons */}
          <TouchableOpacity
            style={[
              styles.step_nextButton,
              { marginTop: 100, backgroundColor: "#f5d9e5", flexDirection: "row" },
            ]}
            onPress={onComplete}
          >
            <Feather name="download" size={18} color="#453071" />
            <Text style={[styles.step_nextText, { marginLeft: 8 }]}>
              Download Script
            </Text>
          </TouchableOpacity>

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
              marginTop: 16,
              flexDirection: "row",
            }}
            onPress={onComplete}
          >
            <Feather name="zap" size={18} color="#453071" />
            <Text
              style={{
                fontSize: 18,
                fontWeight: "700",
                color: "#453071",
                marginLeft: 8,
              }}
            >
              Regenerate Script
            </Text>
          </TouchableOpacity>

        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

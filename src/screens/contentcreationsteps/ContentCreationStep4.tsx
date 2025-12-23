// src/components/screens/contentcreationsteps/ContentCreationStep4.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import styles from "../../styles";
import { Feather } from "@expo/vector-icons";

interface ContentCreationStep4Props {
  onComplete: () => void;
  onBack: () => void;
  scriptText: string;
}

export function ContentCreationStep4({
  onComplete,
  onBack,
  scriptText,
}: ContentCreationStep4Props) {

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
              height: 500,
              marginTop: 8,
              padding: 14,
              backgroundColor: "#fff",
            }}
          >
            <ScrollView
              contentContainerStyle={{ paddingBottom: 20 }}
              showsVerticalScrollIndicator={true}
            >
              <Text style={{ fontSize: 14, color: "#333", lineHeight: 20 }}>
                {scriptText}

              </Text>
            </ScrollView>
          </View>

          {/* Buttons */}
          <TouchableOpacity
            style={[
              styles.step_nextButton,
              { marginTop: 40, backgroundColor: "#f5d9e5", flexDirection: "row" },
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
  );
}
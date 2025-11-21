// SpeechPracticeStep5.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import styles from "../../styles";
import { Feather } from "@expo/vector-icons";

interface Props {
  onNext: () => void;
  onBack: () => void;
  onSwitchToVirtualAudience: () => void;
}

export function SpeechPracticeStep5({
  onNext,
  onBack,
  onSwitchToVirtualAudience,
}: Props) {
  const [mode, setMode] = useState<"Mirror Mode" | "Virtual Audience">(
    "Mirror Mode"
  );
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const trackingOptions = ["Body Language", "Expressions", "Stammering"];
  const [tracking, setTracking] = useState<string[]>([]);

  const toggleTracking = (item: string) => {
    setTracking((prev) =>
      prev.includes(item)
        ? prev.filter((i) => i !== item)
        : [...prev, item]
    );
  };

  const handleSelectMode = (m: "Mirror Mode" | "Virtual Audience") => {
    setMode(m);
    setDropdownOpen(false);

    if (m === "Virtual Audience") {
      onSwitchToVirtualAudience(); // Go back to Step 4
    }
  };

  return (
    <View style={styles.step_container}>
      <TouchableOpacity style={styles.step_backButton} onPress={onBack}>
        <Feather name="chevron-left" size={24} color="#212525" />
      </TouchableOpacity>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <Text style={styles.step_title}>Speech Mode</Text>

          <TouchableOpacity
            onPress={() => {
              setMode("Mirror Mode");
              setTracking([]);
            }}
          >
            <Text style={{ color: "rgba(33,37,37,0.5)", fontSize: 14 }}>
              Reset
            </Text>
          </TouchableOpacity>
        </View>

        {/* DROPDOWN */}
        <TouchableOpacity
          style={styles.step_dropdown}
          onPress={() => setDropdownOpen(!dropdownOpen)}
        >
          <Text style={styles.step_dropdownText}>{mode}</Text>
          <Text style={styles.step_dropdownArrow}>⌄</Text>
        </TouchableOpacity>

        {dropdownOpen && (
          <View style={styles.step_dropdownMenu}>
            {["Mirror Mode", "Virtual Audience"].map((label) => (
              <TouchableOpacity
                key={label}
                onPress={() =>
                  handleSelectMode(label as "Mirror Mode" | "Virtual Audience")
                }
                style={[
                  styles.step_dropdownItem,
                  mode === label && styles.step_dropdownItemSelected,
                ]}
              >
                <Text style={styles.step_dropdownItemText}>{label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* TRACKING */}
        <Text style={styles.step_sectionTitle}>Tracking</Text>

        {trackingOptions.map((t) => (
          <TouchableOpacity
            key={t}
            style={styles.step_checkboxRow}
            onPress={() => toggleTracking(t)}
          >
            <View
              style={[
                styles.step_checkbox,
                tracking.includes(t) && styles.step_checkboxChecked,
              ]}
            />
            <Text style={styles.step_checkboxLabel}>{t}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* NEXT */}
      <TouchableOpacity style={styles.step_nextButton} onPress={onNext}>
        <Text style={styles.step_nextText}>Next</Text>
      </TouchableOpacity>
    </View>
  );
}

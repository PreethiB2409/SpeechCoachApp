import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  Pressable,
  ScrollView,
} from "react-native";
import styles from "../../styles";
import { Feather } from "@expo/vector-icons";

interface Props {
  onNext: () => void;
  onBack: () => void;
  onSwitchToMirrorMode: () => void;
  onSelectDemographic: (demo: "Mixed" | "Students" | "Professionals") => void;
}

export function SpeechPracticeStep4({ onNext, onBack, onSwitchToMirrorMode,onSelectDemographic }: Props) {
  // ───────────────────────────────────────────────
  // STATE
  // ───────────────────────────────────────────────
  const modeOptions = ["virtual-audience", "mirror-mode"] as const;
  const [mode, setMode] =
  useState<"virtual-audience" | "mirror-mode">("virtual-audience");

  const [audienceSize, setAudienceSize] = useState<string | null>(null);
  const [demographic, setDemographic] = useState<string | null>(null);

  const [openDropdown, setOpenDropdown] = useState<
    null | "mode" | "size" | "demo"
  >(null);

  const reactionOptions = ["Clap", "Nod", "Distraction"];
  const [selectedReactions, setSelectedReactions] = useState<string[]>([]);

  const toggleReaction = (reaction: string) => {
    setSelectedReactions((prev) =>
      prev.includes(reaction)
        ? prev.filter((r) => r !== reaction)
        : [...prev, reaction]
    );
  };

  // ───────────────────────────────────────────────
  // DROPDOWN SELECTION HANDLERS
  // ───────────────────────────────────────────────
  const handleSelect = (value: string) => {
    if (openDropdown === "mode") {
      setMode(value as any);
    }
    if (openDropdown === "size") {
      setAudienceSize(value);
    }
    if (openDropdown === "demo") {
      setDemographic(value);
    }
    setOpenDropdown(null);
  };

  // VALUES
  const sizeOptions = ["Small", "Medium", "Large", "Full auditorium"];
  const demoOptions = ["Mixed", "Students", "Professionals", "Elders"];

  // ───────────────────────────────────────────────
  // RENDER
  // ───────────────────────────────────────────────
  return (
    <View style={styles.step_container}>
      {/* BACK */}
      <TouchableOpacity onPress={onBack} style={styles.step_backButton}>
        <Feather name="chevron-left" size={24} color="#212525" />
      </TouchableOpacity>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* TITLE */}
        <Text style={styles.step_title}>Speech Mode</Text>

        <TouchableOpacity onPress={() => {
          setMode("virtual-audience");
          setAudienceSize(null);
          setDemographic(null);
          setSelectedReactions([]);
        }}>
         <Text style={{ color: "rgba(33,37,37,0.5)", fontSize: 14, alignSelf:"flex-end", top:-32,}}>
            Reset
         </Text>
        <View
            style={{
              width: 36,
              height: 1,
              backgroundColor: "rgba(33,37,37,0.5)",
              marginTop: 1,
              alignSelf:"flex-end", 
              top: -32,
            }}
        />
        </TouchableOpacity>

        {/* MODE DROPDOWN */}

        <TouchableOpacity
          style={[styles.step_dropdown, {marginTop:-10, }]}
          onPress={() => setOpenDropdown(openDropdown === "mode" ? null : "mode")}
        >
          <Text style={styles.step_dropdownText}>
            {mode === "virtual-audience" ? "Virtual Audience" : "Mirror Mode"}
          </Text>
          <Text style={styles.step_dropdownArrow}>⌄</Text>
        </TouchableOpacity>

        {openDropdown === "mode" && (
          <View style={styles.step_dropdownMenu}>
            {/* Virtual Audience */}
            <TouchableOpacity
              style={[
                styles.step_dropdownItem,
                mode === "virtual-audience" && styles.step_dropdownItemSelected,
              ]}
              onPress={() => {
                setMode("virtual-audience");
                setOpenDropdown(null);

                // ⬅️ If user was in step 5, go back to step 4
                onBack();
              }}
            >
              <Text style={styles.step_dropdownItemText}>Virtual Audience</Text>
            </TouchableOpacity>

            {/* Mirror Mode */}
            <TouchableOpacity
              style={[
                styles.step_dropdownItem,
                mode === "mirror-mode" && styles.step_dropdownItemSelected,
              ]}
              onPress={() => {
                setMode("mirror-mode");
                setOpenDropdown(null);

                // ➡️ Navigate to Step 5
                onSwitchToMirrorMode();
              }}
            >
              <Text style={styles.step_dropdownItemText}>Mirror Mode</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* SECTION HEADER */}
        <Text style={styles.step_sectionTitle}>Mode Settings</Text>

        {/* AUDIENCE SIZE DROPDOWN */}
        <Text style={styles.step_label}>Audience Size</Text>
        <TouchableOpacity
          style={styles.step_dropdown}
          onPress={() => setOpenDropdown(openDropdown === "size" ? null : "size")}
        >
          <Text style={styles.step_dropdownText}>
            {audienceSize || "Select audience size"}
          </Text>
          <Text style={styles.step_dropdownArrow}>⌄</Text>
        </TouchableOpacity>

        {openDropdown === "size" && (
                      <View style={styles.step_dropdownMenu}>
                        {sizeOptions.map((item) => (
                          <TouchableOpacity
                            key={item}
                            style={[
                              styles.step_dropdownItem,
                              audienceSize === item && styles.step_dropdownItemSelected,
                            ]}
                            onPress={() => {
                              setAudienceSize(item);
                              setOpenDropdown(null);
                            }}
                          >
                            <Text style={styles.step_dropdownItemText}>{item}</Text>
                          </TouchableOpacity>
                        ))}
                      </View>
                    )}

        {/* DEMOGRAPHIC DROPDOWN */}
        <Text style={styles.step_label}>Demographic</Text>
        <TouchableOpacity
          style={styles.step_dropdown}
          onPress={() => setOpenDropdown(openDropdown === "demo" ? null : "demo")}
        >
          <Text style={styles.step_dropdownText}>
            {demographic || "Select demographic"}
          </Text>
          <Text style={styles.step_dropdownArrow}>⌄</Text>
        </TouchableOpacity>

        {openDropdown === "demo" && (
                      <View style={styles.step_dropdownMenu}>
                        {demoOptions.map((item) => (
                          <TouchableOpacity
                            key={item}
                            style={[
                              styles.step_dropdownItem,
                              demographic === item && styles.step_dropdownItemSelected,
                            ]}
                            onPress={() => {
                              setDemographic(item);
                              setOpenDropdown(null);

                              if (item === "Mixed" || item === "Students" || item === "Professionals") {
                                onSelectDemographic(item);
                              }
                            }}
                          >
                            <Text style={styles.step_dropdownItemText}>{item}</Text>
                          </TouchableOpacity>
                        ))}
                      </View>
                    )}

        {/* REACTIONS */}
        <Text style={[styles.step_sectionTitle, {marginBottom:8,}]}>Reactions</Text>

        {reactionOptions.map((r) => {
          const checked = selectedReactions.includes(r);
          return (
            <TouchableOpacity
              key={r}
              style={styles.step_checkboxRow}
              onPress={() => toggleReaction(r)}
            >
              <View
                style={[
                  styles.step_checkbox,
                  checked && styles.step_checkboxChecked,
                ]}
              />
              <Text style={styles.step_checkboxLabel}>{r}</Text>
            </TouchableOpacity>
          );
        })}

        {/* NEXT BUTTON */}
        <TouchableOpacity
          style={[styles.step_nextButton, { flexDirection: "row", gap: 8, marginTop: 85 }]}
          onPress={onNext}
        >
          <Text style={styles.step_nextText}>Next</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
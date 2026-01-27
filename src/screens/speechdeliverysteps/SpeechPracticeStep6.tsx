import React, { useEffect, useRef } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Video, ResizeMode } from "expo-av";
import { CameraView, useCameraPermissions } from "expo-camera";
import styles from "../../styles";
import { Feather } from "@expo/vector-icons";

interface Step6Props {
  onNext: () => void;
  onBack: () => void;
  videoType: "virtual" | "mirror";
  demographic: "Mixed" | "Students" | "Professionals" | "Elders" | null;
}

export function SpeechPracticeStep6({
  onNext,
  onBack,
  videoType,
  demographic,
}: Step6Props) {
  const videoRef = useRef<Video>(null);

  const [permission, requestPermission] = useCameraPermissions();

  useEffect(() => {
    if (videoType === "mirror" && !permission?.granted) {
      requestPermission();
    }
  }, [videoType]);

  // Ensure video is muted when component mounts or video changes
  useEffect(() => {
    if (videoRef.current && videoType === "virtual") {
      videoRef.current.setIsMutedAsync(true);
    }
  }, [videoType, demographic]);

  const videoSource =
    demographic === "Students"
      ? require("../../../assets/students.mp4")
      : demographic === "Mixed"
      ? require("../../../assets/mixed.mp4")
      : demographic === "Professionals"
      ? require("../../../assets/professionals.mp4")
      : demographic === "Elders"
      ? require("../../../assets/elders.mp4")
      : undefined;

  return (
    <View style={styles.step_container}>
      {/* Back */}
      <TouchableOpacity style={styles.step_backButton} onPress={onBack}>
        <Feather name="chevron-left" size={24} color="#212525" />
      </TouchableOpacity>

      <Text style={styles.step_title}>Mic and Audio Settings</Text>

      {/* VIDEO / CAMERA PREVIEW */}
      <View
        style={{
          width: "100%",
          height: 170,
          borderWidth: 1,
          borderColor: "#d1cfcf",
          borderRadius: 12,
          backgroundColor: "#fafafa",
          justifyContent: "center",
          alignItems: "center",
          marginTop: 15,
          overflow: "hidden",
        }}
      >
        {videoType === "mirror" ? (
          permission?.granted && (
            <CameraView
              style={{ width: "100%", height: "100%" }}
              facing="front"
            />
          )
        ) : (
          videoSource && (
            <Video
              ref={videoRef}
              source={videoSource}
              style={{ width: "100%", height: "100%" }}
              resizeMode={ResizeMode.CONTAIN}
              shouldPlay
              isLooping
              isMuted={true}
              volume={0}
            />
          )
        )}
      </View>

      {/* SETTINGS */}
      <View style={{ marginTop: 30 }}>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginBottom: 14,
          }}
        >
          <Text style={{ fontSize: 16, color: "#111" }}>Camera</Text>
          <Text style={{ fontSize: 16, color: "#666" }}>
            {videoType === "mirror"
              ? "iPhone Front Camera"
              : "Virtual Audience"}
          </Text>
        </View>

        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginBottom: 14,
          }}
        >
          <Text style={{ fontSize: 16, color: "#111" }}>Mic</Text>
          <Text style={{ fontSize: 16, color: "#666" }}>
            Built-in Microphone
          </Text>
        </View>

        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginBottom: 14,
          }}
        >
          <Text style={{ fontSize: 16, color: "#111" }}>Speaker</Text>
          <Text style={{ fontSize: 16, color: "#666" }}>iPhone Speaker</Text>
        </View>
      </View>

      {/* BEGIN */}
      <TouchableOpacity
        style={[
          styles.primary_button,
          {
            marginTop: 280,
            marginBottom: 30,
            backgroundColor: "#f3d6e6",
          },
        ]}
        onPress={onNext}
      >
        <Text style={[styles.primary_buttonText, { color: "#453071" }]}>
          Begin!
        </Text>
      </TouchableOpacity>
    </View>
  );
}
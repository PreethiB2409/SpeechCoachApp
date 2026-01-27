import React, { useEffect } from "react";
import { View, TouchableOpacity, Text } from "react-native";
import { Video, ResizeMode } from "expo-av";
import { CameraView } from "expo-camera";
import * as ScreenOrientation from "expo-screen-orientation";
import styles from "../../styles";
import { useNavigation, useRoute } from "@react-navigation/native";

export default function SpeechPracticeStep7() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();

  const { videoType, demographic } = route.params;

  useEffect(() => {
    ScreenOrientation.lockAsync(
      ScreenOrientation.OrientationLock.LANDSCAPE
    );

    return () => {
      ScreenOrientation.unlockAsync();
    };
  }, []);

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
    <View style={{ flex: 1, backgroundColor: "#000" }}>
      {videoType === "mirror" ? (
        <CameraView style={{ flex: 1 }} facing="front" />
      ) : (
        <Video
          source={videoSource}
          style={{ flex: 1 }}
          resizeMode={ResizeMode.COVER}
          shouldPlay
          isLooping
        />
      )}

      {/* END SESSION BUTTON */}
      <View
        style={{
          position: "absolute",
          bottom: 24,
          width: "100%",
          alignItems: "center",
        }}
      >
        <TouchableOpacity
          style={[styles.primary_button, { width: "80%" }]}
          onPress={() =>
            navigation.reset({
                index: 0,
                routes: [{ name: "Tabs" }],
            })
            }
        >
          <Text style={styles.primary_buttonText}>End Session</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

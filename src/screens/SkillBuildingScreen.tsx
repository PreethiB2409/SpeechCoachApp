// src/components/screens/ConfidenceSkillBuildingScreen.tsx
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
  Linking,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import styles from "../styles";
import { Feather } from "@expo/vector-icons";

export default function ConfidenceSkillBuildingScreen() {
  const navigation = useNavigation<any>();

  const tileStyle = {
    width: "48%",
    height: 140,
    backgroundColor: "#FAFAFA",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#e3e2e2ff",
    marginBottom: 8,
    overflow: "hidden",
    position: "relative" as const,
  };

  const renderTile = (
    image: any,
    label: string,
    link?: string
  ) => (
    <TouchableOpacity
      style={tileStyle}
      onPress={() => link && Linking.openURL(link)}
      activeOpacity={0.85}
    >
      {/* Background image */}
      <Image
        source={image}
        style={{
          width: "100%",
          height: "100%",
          position: "absolute",
          opacity: 0.6,
        }}
      />

      {/* Text overlay */}
      <View
        style={{
          position: "absolute",
          bottom: 0,
          width: "100%",
          backgroundColor: "rgba(0,0,0,0.55)",
          paddingVertical: 8,
          paddingHorizontal: 10,
        }}
      >
        <Text
          style={{
            color: "#fff",
            fontSize: 14,
            fontWeight: "600",
            textAlign: "center",
          }}
        >
          {label}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.screen_container}>
      {/* Back button */}
      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={styles.back_button}
      >
        <Feather name="chevron-left" size={24} color="#212525" />
      </TouchableOpacity>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        {/* Title */}
        <Text style={styles.screen_title}>Confidence and Skill Building</Text>
        <Text style={styles.screen_subtext}>
          Practice your speaking skills with guided resources, exercises, and
          interactive challenges.
        </Text>

        {/* ================= VIDEOS ================= */}
        <Text style={styles.section_title}>Videos</Text>
        <View style={styles.grid_row}>
          {renderTile(
            require("../../assets/video1.png"),
            "Public Speaking Tips",
            "https://www.youtube.com/watch?v=oGnpKf83H_s"
          )}
          {renderTile(
            require("../../assets/video2.png"),
            "HBR: Speaking with Confidence",
            "https://hbr.org/2019/09/to-overcome-your-fear-of-public-speaking-stop-thinking-about-yourself"
          )}
        </View>

        {/* ================= ARTICLES ================= */}
        <Text style={styles.section_title}>Articles</Text>
        <View style={styles.grid_row}>
          {renderTile(
            require("../../assets/article1.png"),
            "Overcome Your Fear of Public Speaking",
            "https://hbr.org/2019/09/to-overcome-your-fear-of-public-speaking-stop-thinking-about-yourself"
          )}
          {renderTile(
            require("../../assets/article2.png"),
            "Seven Principles of Effective Speaking",
            "https://www.amanet.org/articles/seven-principles-of-effective-public-speaking/"
          )}
        </View>

        {/* ================= GAMES ================= */}
        <Text style={styles.section_title}>Games</Text>
        <View style={styles.grid_row}>
          {renderTile(
            require("../../assets/game1.png"),
            "JAM (Just A Minute)",
            "https://www.baamboozle.com/game/528732"
          )}
          {renderTile(
            require("../../assets/game2.png"),
            "No Filler Challenge",
            "https://byjus.com/english/tongue-twisters/"
          )}
        </View>

        {/* ================= PODCASTS ================= */}
        <Text style={styles.section_title}>Podcasts</Text>
        <View style={styles.grid_row}>
          {renderTile(
            require("../../assets/podcast1.png"),
            "Speak with Confidence",
            "https://open.spotify.com/show/3CwNcTgwEP5Q9fnSeTktuS?si=TMbjVYtsSQKRo1F35evGJg"
          )}
          {renderTile(
            require("../../assets/podcast2.png"),
            "British Council Podcast",
            "https://learnenglish.britishcouncil.org/general-english/audio-series/podcasts"
          )}
        </View>
      </ScrollView>
    </View>
  );
}

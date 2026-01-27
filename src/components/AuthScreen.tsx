import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Image,
  Alert,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from '@react-native-async-storage/async-storage';
import AuthBg from "../../assets/auth.svg"; 
import styles from "../styles";
import { supabase } from "../lib/supabase";

export default function AuthScreen() {
  const navigation = useNavigation<any>();
  const [tab, setTab] = useState<"login" | "signup">("signup");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!email || !password || (tab === "signup" && !name)) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    setLoading(true);

    try {
      if (tab === "signup") {
        // Check if user already exists
        const { data: existingUser } = await supabase
          .from("users")
          .select("*")
          .eq("email", email)
          .single();

        if (existingUser) {
          Alert.alert("Error", "User with this email already exists");
          setLoading(false);
          return;
        }

        // Insert new user
        const { error } = await supabase
          .from("users")
          .insert([{ name, email, password }]);

        if (error) {
          Alert.alert("Error", error.message);
          setLoading(false);
          return;
        }

        // Store user email in AsyncStorage
        await AsyncStorage.setItem('userEmail', email);

        Alert.alert("Success", "Account created successfully!", [
          { text: "OK", onPress: () => navigation.navigate("Main") }
        ]);
      } else {
        // Login - check credentials
        const { data: user, error } = await supabase
          .from("users")
          .select("*")
          .eq("email", email)
          .eq("password", password)
          .single();

        if (error || !user) {
          Alert.alert("Error", "Invalid email or password");
          setLoading(false);
          return;
        }

        // Store user email in AsyncStorage
        await AsyncStorage.setItem('userEmail', email);

        // Credentials are correct
        navigation.navigate("Main");
      }
    } catch (error) {
      Alert.alert("Error", "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <AuthBg width="100%" height="100%" style={styles.headerSvg} />

        <View style={styles.headerTextWrapper}>
          <Text style={styles.headerTitle}>
            {tab === "signup" ? "Create Your \nAccount" : "Welcome Back"}
          </Text>

          <Text style={styles.headerSubtitle}>
            {tab === "signup"
              ? "Welcome! Sign in to begin your journey."
              : "Welcome back! Let's dive back in."}
          </Text>
        </View>
      </View>

      {/* ===== WHITE CARD AREA ===== */}
      <View style={styles.cardContainer}>
        <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
          {tab === "signup" && (
            <>
              <Text style={styles.inputLabel}>Name</Text>
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="Enter your name"
                style={styles.input}
                placeholderTextColor="#909292"
              />
            </>
          )}

          <Text style={styles.inputLabel}>Email</Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="Enter your email"
            autoCapitalize="none"
            keyboardType="email-address"
            style={styles.input}
            placeholderTextColor="#909292"
          />

          <Text style={styles.inputLabel}>Password</Text>
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="Enter a password"
            secureTextEntry
            style={styles.input}
            placeholderTextColor="#909292"
          />

          {tab === "login" && (
            <Text style={styles.forgotPassword}>Forgot Password?</Text>
          )}

          {/* PRIMARY BUTTON */}
          <TouchableOpacity 
            style={styles.primary_button} 
            onPress={handleSubmit}
            disabled={loading}
          >
            <Text style={styles.primary_buttonText}>
              {loading 
                ? "Please wait..." 
                : tab === "signup" 
                  ? "Create Account" 
                  : "Get Started"}
            </Text>
          </TouchableOpacity>

          {/* FOOTER SWITCH */}
          <Text style={styles.footerText}>
            {tab === "signup"
              ? "Already have an account? "
              : "Don't have an account? "}
            <Text
              style={styles.footerLink}
              onPress={() => {
                setTab(tab === "signup" ? "login" : "signup");
                setName("");
                setEmail("");
                setPassword("");
              }}
            >
              {tab === "signup" ? "Sign In" : "Sign Up"}
            </Text>
          </Text>

          {/* DIVIDER */}
          <View style={styles.dividerWrapper}>
            <View style={styles.divider} />
            <Text style={styles.dividerText}>or</Text>
            <View style={styles.divider} />
          </View>

          {/* GOOGLE BUTTON */}
          <TouchableOpacity style={styles.googleButton}>
            <Image
              source={require("../../assets/google.png")}
              style={{ width: 22, height: 22 }}
            />
            <Text style={styles.googleText}>
              {tab === "signup" ? "Sign up with Google" : "Sign in with Google"}
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </View>
  );
}
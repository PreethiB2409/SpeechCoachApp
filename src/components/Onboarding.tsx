import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import styles from '../styles';

type RootStackParamList = {
  Onboarding: undefined;
  Auth: undefined;
  Main: undefined;
};

type Props = NativeStackScreenProps<RootStackParamList, 'Onboarding'>;

const steps = [
  {
    image: require('../../assets/1.png'),
    description: 'Build Confidence and Sharpen Your Skills!'
  },
  {
    image: require('../../assets/2.png'),
    description: 'Master the Stage with Pro Practice Modes!'
  },
  {
    image: require('../../assets/3.png'),
    description: 'Craft Compelling Content with AI Precision!'
  }
];

export default function OnboardingFlow({ navigation }: Props) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % steps.length);
    }, 3500);

    return () => clearInterval(timer);
  }, []);

  const step = steps[current];

  return (
    <View style={styles.onboarding_container}>
      <View style={styles.onboarding_top}>
        <Text style={styles.onboarding_description}>{step.description}</Text>
        <View style={styles.onboarding_imageWrapper}>
          <Image
            source={step.image}
            style={styles.onboarding_image}
            resizeMode="contain"
          />
        </View>
      </View>

      <View style={styles.onboarding_bottom}>
        <View style={styles.onboarding_dotsWrapper}>
          {steps.map((_, i) => (
            <View
              key={i}
              style={i === current ? styles.onboarding_dotActive : styles.onboarding_dot}
            />
          ))}
        </View>

        <TouchableOpacity
          style={styles.primary_button}
          onPress={() => navigation.navigate('Auth')}
        >
          <Text style={styles.primary_buttonText}>Get Started</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

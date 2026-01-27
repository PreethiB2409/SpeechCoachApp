// src/components/screens/SpeechPracticeFlow.tsx
import React, { useState } from "react";
import { useNavigation } from "@react-navigation/native";

import { SpeechPracticeStep1 } from "../screens/speechdeliverysteps/SpeechPracticeStep1";
import { SpeechPracticeStep2 } from "../screens/speechdeliverysteps/SpeechPracticeStep2";
import { SpeechPracticeStep3 } from "../screens/speechdeliverysteps/SpeechPracticeStep3";
import { SpeechPracticeStep4 } from "../screens/speechdeliverysteps/SpeechPracticeStep4"; 
import { SpeechPracticeStep5 } from "../screens/speechdeliverysteps/SpeechPracticeStep5"; 
import { SpeechPracticeStep6 } from "../screens/speechdeliverysteps/SpeechPracticeStep6"; 

export default function SpeechPracticeFlow() {
  const navigation = useNavigation<any>();

  const [currentStep, setCurrentStep] = useState(1);

  // mode controls which between step 4 & 5 appears
  const [mode, setMode] = useState<"virtual" | "mirror">("virtual");

  // file for step 1 → step 2
  const [uploadedFile, setUploadedFile] = useState<any>(null);

  const [demographic, setDemographic] = useState<
    "Mixed" | "Students" | "Professionals" | "Elders" | null
  >(null);

  // ----------------------------------------------------------
  // Navigation Handlers
  // ----------------------------------------------------------

  const handleNext = () => {
    // Step 1 → Step 2
    if (currentStep === 1) return setCurrentStep(2);
    // Step 2 → Step 3
    if (currentStep === 2) return setCurrentStep(3);
    // Step 3 → Step 4 (default virtual audience)
    if (currentStep === 3) return setCurrentStep(4);

    // Step 4 → Step 6
    if (currentStep === 4) return setCurrentStep(6);

    // Step 5 → Step 6
    if (currentStep === 5) return setCurrentStep(6);

    // Step 6 → SpeechPracticeStep7 (full-screen session)
    if (currentStep === 6) {
      navigation.navigate("SpeechPracticeStep7", {
        videoType: mode,
        demographic: demographic,
      });
      return;
    }
  };

  const handleBack = () => {
    if (currentStep === 1) return navigation.goBack();

    // Step 6 → Step 4 or Step 5 depending on mode
    if (currentStep === 6) {
      if (mode === "virtual") setCurrentStep(4);
      else setCurrentStep(5);
      return;
    }

    // Normal back
    setCurrentStep(currentStep - 1);
  };

  // ----------------------------------------------------------
  // Mode Switch Handlers
  // ----------------------------------------------------------

  const switchToMirrorMode = () => {
    setMode("mirror");
    setCurrentStep(5);
  };

  const switchToVirtualAudience = () => {
    setMode("virtual");
    setCurrentStep(4);
  };

  // ----------------------------------------------------------
  // Render Steps
  // ----------------------------------------------------------

  return (
    <>
      {currentStep === 1 && (
        <SpeechPracticeStep1
          onNext={handleNext}
          onBack={handleBack}
          onFileSelect={(file) => setUploadedFile(file)}
        />
      )}

      {currentStep === 2 && (
        <SpeechPracticeStep2
          onNext={handleNext}
          onBack={handleBack}
          file={uploadedFile}
          onDeleteFile={() => setUploadedFile(null)}
        />
      )}

      {currentStep === 3 && (
        <SpeechPracticeStep3
          onNext={handleNext}
          onBack={handleBack}
        />
      )}

      {/* STEP 4 — VIRTUAL AUDIENCE */}
      {currentStep === 4 && (
        <SpeechPracticeStep4
          onNext={handleNext}
          onBack={handleBack}
          onSwitchToMirrorMode={switchToMirrorMode}
          onSelectDemographic={setDemographic}
        />
      )}

      {/* STEP 5 — MIRROR MODE */}
      {currentStep === 5 && (
        <SpeechPracticeStep5
          onNext={handleNext}
          onBack={handleBack}
          onSwitchToVirtualAudience={switchToVirtualAudience}
        />
      )}

      {/* STEP 6 — MIC + AUDIO SETTINGS */}
      {currentStep === 6 && (
        <SpeechPracticeStep6
          onNext={handleNext}
          onBack={handleBack}
          videoType={mode}
          demographic={demographic}
        />
      )}
    </>
  );
}
// src/components/screens/ContentCreationFlow.tsx
import React, { useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { ContentCreationStep1 } from "./contentcreationsteps/ContentCreationStep1";
import { ContentCreationStep2 } from "./contentcreationsteps/ContentCreationStep2";
import { ContentCreationStep3 } from "./contentcreationsteps/ContentCreationStep3";
import { ContentCreationStep4 } from "./contentcreationsteps/ContentCreationStep4";

export default function ContentCreationFlow() {
  const navigation = useNavigation<any>();
  const [currentStep, setCurrentStep] = useState(1);

  const [uploadedFile, setUploadedFile] = useState<any>(null); // stores file

  const handleNext = () => {
    setCurrentStep((p) => p + 1);
  };

  const handleBack = () => {
    if (currentStep === 1) navigation.goBack();
    else setCurrentStep((p) => p - 1);
  };

  return (
    <>
      {currentStep === 1 && (
        <ContentCreationStep1
          onNext={handleNext}
          onBack={handleBack}
          onFileSelect={(file) => setUploadedFile(file)}
        />
      )}

      {currentStep === 2 && (
        <ContentCreationStep2
          onNext={handleNext}
          onBack={handleBack}
          file={uploadedFile}
          onDeleteFile={() => setUploadedFile(null)}
        />
      )}

      {currentStep === 3 && (
        <ContentCreationStep3 
        onNext={handleNext}
        onBack={handleBack}/>
      )}

      {currentStep == 4 && (
        <ContentCreationStep4 onBack={handleBack} onComplete={() => navigation.goBack()} />
      )}
    </>
  );
}

import React, { useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { ContentCreationStep1 } from "./contentcreationsteps/ContentCreationStep1";
import { ContentCreationStep2 } from "./contentcreationsteps/ContentCreationStep2";
import { ContentCreationStep3 } from "./contentcreationsteps/ContentCreationStep3";
import { ContentCreationStep4 } from "./contentcreationsteps/ContentCreationStep4";
import { ViewScriptScreen } from "./contentcreationsteps/ViewScriptScreen";

export default function ContentCreationFlow() {
  const navigation = useNavigation<any>();
  const [currentStep, setCurrentStep] = useState(1);
  const [showViewScript, setShowViewScript] = useState(false);

  const [uploadedFile, setUploadedFile] = useState<any>(null);
  const [generatedScript, setGeneratedScript] = useState<string>("");
  const [savedScript, setSavedScript] = useState<string>(""); // <- this is key

  const handleNext = () => setCurrentStep((p) => p + 1);

  const handleBack = () => {
    if (currentStep === 1) navigation.goBack();
    else setCurrentStep((p) => p - 1);
  };

  if (showViewScript) {
    return (
      <ViewScriptScreen
        scriptText={savedScript}
        onClose={() => navigation.goBack()}
      />
    );
  }

  return (
    <>
      {currentStep === 1 && (
        <ContentCreationStep1
          onNext={handleNext}
          onBack={handleBack}
          onFileSelect={setUploadedFile}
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
          onBack={handleBack}
          file={uploadedFile}
          onScriptGenerated={setGeneratedScript}
        />
      )}

      {currentStep === 4 && (
        <ContentCreationStep4
          onBack={handleBack}
          onComplete={() => navigation.goBack()}
          onViewScript={(content) => {
            setSavedScript(content);   // <- content read from FILE
            setShowViewScript(true);
          }}
          scriptText={generatedScript}
        />
      )}
    </>
  );
}

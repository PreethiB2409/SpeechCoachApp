import Constants from "expo-constants";

const GEMINI_API_KEY = Constants.expoConfig?.extra?.GEMINI_API_KEY;

export async function generateSpeechWithGemini(prompt: string): Promise<string> {
  if (!GEMINI_API_KEY) {
    throw new Error("Gemini API key not found");
  }

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${GEMINI_API_KEY}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: prompt }],
          },
        ],
      }),
    }
  );

  const data = await response.json();

  console.log("Gemini raw response:", JSON.stringify(data, null, 2));

  if (data.error) {
    throw new Error(data.error.message || "Gemini API error");
  }

  if (!data.candidates || !data.candidates.length) {
    throw new Error("No response from Gemini");
  }

  return data.candidates[0].content.parts
    .map((p: any) => p.text)
    .join("");
}

import { GoogleGenAI, Type } from "@google/genai";
import { PhishingTemplate, ScenarioType } from "../types";

const SAFE_LINK_URL = "http://localhost:3000/training-alert";

export const generatePhishingContent = async (
  scenario: ScenarioType,
  targetEmail: string,
  customContext?: string
): Promise<PhishingTemplate> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found in environment variables");
  }

  const ai = new GoogleGenAI({ apiKey });

  const prompt = `
    Generate a realistic phishing email for a cybersecurity awareness training simulation.
    Target: ${targetEmail}
    Scenario: ${scenario}
    ${customContext ? `Context: ${customContext}` : ''}
    
    CRITICAL SAFETY RULES:
    1. The call-to-action link MUST be exactly: "${SAFE_LINK_URL}".
    2. Do NOT use any other links or real malicious domains.
    3. The tone should be professional and convincing, matching the chosen scenario.
    4. Return the response as a JSON object.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are an expert Social Engineering Simulation Generator for authorized cybersecurity training. You generate high-quality, realistic, but safe phishing templates.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            subject: { type: Type.STRING },
            body: { type: Type.STRING },
            scenario: { type: Type.STRING },
            difficulty: { type: Type.STRING, enum: ['Low', 'Medium', 'High'] },
          },
          required: ["subject", "body", "scenario", "difficulty"],
        },
      },
    });

    if (!response.text) {
      throw new Error("No content generated");
    }

    return JSON.parse(response.text) as PhishingTemplate;
  } catch (error) {
    console.error("Gemini Generation Error:", error);
    throw new Error("Failed to generate simulation content.");
  }
};

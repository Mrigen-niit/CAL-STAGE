
import { GoogleGenAI } from "@google/genai";

// Ensure you have your API key set as an environment variable
const apiKey = process.env.API_KEY;

if (!apiKey) {
  console.warn("API_KEY environment variable not set. AI features will not work.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || '' });

export async function generateSatelliteConfig(userInput: string): Promise<string> {
  if (!apiKey) {
    return Promise.reject(new Error("API key is not configured."));
  }
  
  try {
    const model = 'gemini-2.5-flash';
    
    const prompt = `
      You are an AI assistant for satellite design within the QSV DesignForge Sandbox.
      A user has provided a natural language prompt to configure a satellite.
      Your task is to generate a plausible set of modifications or a configuration summary based on their request.
      The response should be concise, technical, and formatted as a list of key parameters or suggestions using markdown-style bullet points.

      User Prompt: "${userInput}"

      Generate a configuration summary. For example:
      - **Orbit:** 500km Equatorial LEO
      - **Power System:** Added deployable solar sail (+20% power margin)
      - **Payload:** Standard 3U EO Multispectral Imager
      - **Structure:** Reinforced bus frame for sail deployment stress
      - **Comms:** Upgraded S-band transceiver for higher data throughput
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });
    
    return response.text;
  } catch (error) {
    console.error("Error generating content from Gemini:", error);
    throw new Error("Failed to communicate with the AI model.");
  }
}

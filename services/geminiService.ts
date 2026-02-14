
import { GoogleGenAI } from "@google/genai";

// Initialize the Gemini client with the API key from environment variables as required
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const generateAppetizingDescription = async (itemName: string) => {
  if (!process.env.API_KEY) return `Takjil lezat ${itemName} siap menemani buka puasa Anda.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Buatkan deskripsi singkat dan sangat menggugah selera dalam Bahasa Indonesia (maksimal 15 kata) untuk menu takjil bernama: ${itemName}. Berikan kesan segar dan cocok untuk buka puasa.`,
    });
    // Correctly access the .text property of GenerateContentResponse
    return response.text?.trim() || `Takjil lezat ${itemName} siap menemani buka puasa Anda.`;
  } catch (error) {
    console.error("Gemini error:", error);
    return `Menu favorit di Pasar Takjil Moswaren.`;
  }
};

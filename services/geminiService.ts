import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const getSafetyAdvisory = async (location: string, currentConditions: string): Promise<string> => {
  if (!apiKey) return "Safety advisory unavailable: API Key not found.";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Provide a concise, real-time style safety advisory for a tourist in ${location}, Cebu, Philippines. 
      Consider these conditions: ${currentConditions}. 
      Focus on weather, crowd safety, and potential hazards. Keep it under 50 words.`,
    });
    return response.text || "Stay alert and follow local guidelines.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Unable to fetch live advisory. Please proceed with caution.";
  }
};

export const getAttractionSafetyInfo = async (attractionName: string): Promise<string> => {
  if (!apiKey) return "Detailed safety info unavailable.";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `List 3 specific safety tips for visiting ${attractionName} in Cebu. Format as a bulleted list.`,
    });
    return response.text || "Follow general tourism safety guidelines.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Standard safety protocols apply.";
  }
};

export const chatWithSafetyBot = async (query: string): Promise<string> => {
    if (!apiKey) return "Safety Bot is offline.";

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `You are CebuSafeTour's safety assistant. Answer this tourist's question about Cebu safety concisely: "${query}"`,
        });
        return response.text || "I couldn't understand that. Please contact emergency services if this is urgent.";
    } catch (error) {
        return "Service unavailable.";
    }
}

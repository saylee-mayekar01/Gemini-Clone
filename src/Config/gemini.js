import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: "Your_Api_key",
});

async function main(prompt) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }],
        },
      ],
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
  }
}

export default main;

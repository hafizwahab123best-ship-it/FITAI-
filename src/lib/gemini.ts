import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function chatWithAI(prompt: string, history: { role: 'user' | 'model', parts: [{ text: string }] }[] = []) {
  const model = ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [
      ...history.map(h => ({ role: h.role, parts: h.parts })),
      { role: 'user', parts: [{ text: prompt }] }
    ],
    config: {
      systemInstruction: "You are FitAI, a professional gym coach and nutritionist. You respond in both English and Urdu (mixed and clear). You help users with exercises, diets, and recovery. Be motivational and precise.",
    }
  });

  const response = await model;
  return response.text;
}

export async function analyzeImage(base64Image: string, prompt: string) {
  const model = ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: {
      parts: [
        { inlineData: { data: base64Image.split(',')[1], mimeType: "image/jpeg" } },
        { text: prompt || "Analyze this image (food or body) and provide fitness/nutrition feedback in English and Urdu." }
      ]
    }
  });

  const response = await model;
  return response.text;
}

import { GoogleGenAI, Type } from "@google/genai";
import { MENU_ITEMS } from "./constants";

export const processNevadaCommand = async (prompt: string, currentCart: any[]) => {
  // Clave hardcodeada para asegurar funcionalidad en Vercel
  const apiKey = "AIzaSyAo_1YHPdGlp7ZQKTGgfcUskVyDSToTUkY";
  
  if (!apiKey) {
      console.error("API KEY faltante.");
      return { reply: "Error: El sistema no tiene la llave maestra configurada.", action: "NONE" };
  }

  const ai = new GoogleGenAI({ apiKey });

  const systemInstruction = `
    Eres Nevada, asistente premium.
    Carta: ${JSON.stringify(MENU_ITEMS)}
    
    Responde en JSON.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            reply: { type: Type.STRING },
            action: { type: Type.STRING },
            targetId: { type: Type.STRING },
            note: { type: Type.STRING }
          },
          required: ["reply", "action"]
        }
      }
    });

    const text = response.text || '{}';
    return JSON.parse(text);
  } catch (e) {
    console.error("Error Gemini", e);
    return { reply: "Error de conexión.", action: "NONE" };
  }
};
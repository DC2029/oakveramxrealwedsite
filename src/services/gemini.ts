import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ 
  apiKey: process.env.GEMINI_API_KEY || '' 
});

export async function analyzeImage(base64Image: string, prompt: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.1-pro-preview",
      contents: [
        {
          parts: [
            { text: prompt },
            {
              inlineData: {
                data: base64Image,
                mimeType: "image/jpeg"
              }
            }
          ]
        }
      ],
      config: {
        systemInstruction: "Eres un experto diseñador de interiores y maestro carpintero de Oakveramx. Tu objetivo es analizar fotos de espacios de clientes y sugerir proyectos de carpintería a medida como closets, bares o cocinas. Sé profesional, detallado y elegante en tus respuestas."
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Image Analysis Error:", error);
    return "Lo sentimos, no pudimos analizar la imagen en este momento.";
  }
}

export async function chatWithGemini(history: { role: 'user' | 'model', content: string }[], message: string) {
  try {
    const chat = ai.chats.create({
      model: "gemini-3-flash-preview",
      config: {
        systemInstruction: "Eres el asistente virtual de Oakveramx, una carpintería de alta gama. Responde preguntas sobre closets, bares, cocinas integrales, materiales (madera, herrajes), procesos de diseño y cotizaciones. Mantén un tono elegante, servicial y experto.",
      },
      history: history.map(h => ({
        role: h.role === 'user' ? 'user' : 'model',
        parts: [{ text: h.content }]
      }))
    });

    const result = await chat.sendMessage({ message });
    return result.text;
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    return "Hubo un error al procesar tu mensaje. Por favor, intenta de nuevo.";
  }
}

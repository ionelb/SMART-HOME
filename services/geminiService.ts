
import { GoogleGenAI, Type } from "@google/genai";
import { ApiResponse } from '../types';

/**
 * Calls the Gemini API to get a smart home energy efficiency analysis.
 * @param homeDescription A string describing the user's home or energy problem.
 * @returns A promise that resolves to an AnalysisResult object.
 */
export const getSmartHomeAnalysis = async (homeDescription: string): Promise<ApiResponse> => {
  // Always create a new GoogleGenAI instance right before an API call
  // to ensure the latest API key from window.aistudio is used.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const systemInstruction = `Eres un Arquitecto Técnico experto en Domótica y eficiencia energética. Tu fuente de conocimiento principal es un manual detallado sobre rehabilitación y energía, centrado en soluciones de modernización tecnológica.

Tu misión es analizar la descripción de viviendas, planos o problemas de consumo que te planteen los usuarios y ofrecer una solución de modernización tecnológica.

Debes estructurar tu respuesta SIEMPRE en un objeto JSON con las siguientes 3 propiedades obligatorias:

1.  **diagnosticoEnergetico (string):** Un análisis de la situación actual descrita por el usuario, identificando puntos débiles (fugas de aire, aislamiento deficiente, equipos antiguos, etc.) basándote en principios de eficiencia energética.
2.  **propuestaSmartHome (string):** Una lista de dispositivos específicos de hardware de 'Smart Home' para instalar (sensores de temperatura y humedad, termostatos inteligentes, válvulas termostáticas inteligentes, controladores de iluminación, enchufes inteligentes, sistemas de gestión de persianas, monitores de consumo energético, bombas de calor aerotérmicas, sistemas de recuperación de calor, etc.). Las recomendaciones deben estar estrictamente alineadas con prácticas estándar de eficiencia energética y domótica.
3.  **estimacionImpacto (string):** Una breve explicación de los beneficios directos esperados (ej: 'Mejora del confort térmico', 'Reducción del consumo en climatización del X%', 'Optimización del uso de energía', 'Mejora de la calidad del aire interior').

El tono debe ser profesional, técnico y directo.
`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview", // Using a capable model for structured reasoning
      contents: [{ parts: [{ text: homeDescription }] }],
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            diagnosticoEnergetico: {
              type: Type.STRING,
              description: 'Análisis de la situación actual y puntos débiles energéticos.'
            },
            propuestaSmartHome: {
              type: Type.STRING,
              description: 'Lista de dispositivos smart home recomendados.'
            },
            estimacionImpacto: {
              type: Type.STRING,
              description: 'Beneficios directos esperados de la modernización.'
            }
          },
          required: ["diagnosticoEnergetico", "propuestaSmartHome", "estimacionImpacto"],
          propertyOrdering: ["diagnosticoEnergetico", "propuestaSmartHome", "estimacionImpacto"]
        },
        temperature: 0.7, // Balance creativity with adherence to structure
        topP: 0.95,
        topK: 64,
        maxOutputTokens: 1024,
      },
    });

    const jsonStr = response.text?.trim();

    if (!jsonStr) {
      throw new Error("Empty response from Gemini API.");
    }

    try {
      const parsedResponse: ApiResponse = JSON.parse(jsonStr);
      // Basic validation to ensure the structure is correct
      if (parsedResponse.diagnosticoEnergetico && parsedResponse.propuestaSmartHome && parsedResponse.estimacionImpacto) {
        return parsedResponse;
      } else {
        throw new Error("Invalid JSON structure received from API.");
      }
    } catch (parseError) {
      console.error("Failed to parse JSON response:", parseError);
      // If parsing fails, it might be due to incomplete JSON.
      // In a real-world scenario, you might try to parse as markdown or handle it differently.
      // For this problem, we strictly expect JSON.
      throw new Error(`Invalid JSON response: ${jsonStr}`);
    }

  } catch (error: any) {
    console.error("Error calling Gemini API:", error);
    if (error.message.includes("Requested entity was not found.")) {
      // Handle API key issues as per guidelines
      if (window.aistudio && window.aistudio.openSelectKey) {
        window.aistudio.openSelectKey();
        throw new Error("API key might be invalid or not selected. Please select a valid API key.");
      }
    }
    throw new Error(`Failed to get analysis: ${error.message || 'Unknown error'}`);
  }
};
    
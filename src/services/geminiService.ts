import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface Recipe {
  id: string;
  title: string;
  description: string;
  difficulty: "Easy" | "Medium" | "Hard";
  prepTime: string;
  calories: number;
  ingredients: { name: string; amount: string; isMissing?: boolean }[];
  instructions: string[];
  dietaryTags: string[];
}

export async function analyzeFridgeImage(base64Image: string): Promise<{ ingredients: string[] }> {
  const model = "gemini-3.1-pro-preview";
  
  const prompt = "Identify all visible food ingredients in this fridge photo. Return a simple list of ingredient names.";

  const response = await ai.models.generateContent({
    model,
    contents: [
      {
        parts: [
          { inlineData: { mimeType: "image/jpeg", data: base64Image } },
          { text: prompt }
        ]
      }
    ],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          ingredients: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        },
        required: ["ingredients"]
      }
    }
  });

  try {
    return JSON.parse(response.text || '{"ingredients": []}');
  } catch (e) {
    console.error("Failed to parse ingredients", e);
    return { ingredients: [] };
  }
}

export async function generateRecipes(ingredients: string[], dietaryRestrictions: string[]): Promise<Recipe[]> {
  const model = "gemini-3.1-pro-preview";
  
  const prompt = `Based on these ingredients: ${ingredients.join(", ")}, suggest 5 recipes. 
  Consider these dietary restrictions: ${dietaryRestrictions.join(", ")}.
  For each recipe, identify if any essential ingredients are missing from the provided list.`;

  const response = await ai.models.generateContent({
    model,
    contents: [{ parts: [{ text: prompt }] }],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            difficulty: { type: Type.STRING, enum: ["Easy", "Medium", "Hard"] },
            prepTime: { type: Type.STRING },
            calories: { type: Type.NUMBER },
            ingredients: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  amount: { type: Type.STRING },
                  isMissing: { type: Type.BOOLEAN }
                },
                required: ["name", "amount"]
              }
            },
            instructions: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            dietaryTags: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["id", "title", "description", "difficulty", "prepTime", "calories", "ingredients", "instructions", "dietaryTags"]
        }
      }
    }
  });

  try {
    return JSON.parse(response.text || "[]");
  } catch (e) {
    console.error("Failed to parse recipes", e);
    return [];
  }
}

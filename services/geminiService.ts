import { GoogleGenAI, Type } from "@google/genai";
import type { PersonalityScores, PerfumeData } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set. Please ensure it is configured in your environment.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        profile: {
            type: Type.OBJECT,
            properties: {
                en: { type: Type.STRING, description: "An evocative description of the perfume's character, mood, and scent families (top, middle, base notes) in English." },
                ar: { type: Type.STRING, description: "An evocative description of the perfume's character, mood, and scent families (top, middle, base notes) in Arabic." }
            }
        },
        story: {
            type: Type.OBJECT,
            properties: {
                en: { type: Type.STRING, description: "A short, literary, and enchanting story (around 150 words) about this perfume in English." },
                ar: { type: Type.STRING, description: "A short, literary, and enchanting story (around 150 words) about this perfume in Arabic." }
            }
        },
        suggestedNames: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    en: { type: Type.STRING, description: "A creative and fitting name for this perfume in English." },
                    ar: { type: Type.STRING, description: "A creative and fitting name for this perfume in Arabic." }
                }
            },
            description: "An array of 3 suggested perfume names, each with an English and Arabic version."
        },
        secretRecipe: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    ingredient: { type: Type.STRING },
                    concentration: { type: Type.NUMBER }
                }
            },
            description: "A confidential list of 5-8 specific ingredients and their exact percentage concentrations, totaling 100. This is for the producer only."
        }
    }
};

export const generatePerfumeProfile = async (scores: PersonalityScores): Promise<PerfumeData> => {
  const prompt = `
    You are an expert perfumer and psychologist. Your task is to create a unique perfume concept based on a user's Big Five (OCEAN) personality scores.

    The user's scores (out of 5) are:
    - Openness (O): ${scores.O}
    - Conscientiousness (C): ${scores.C}
    - Extraversion (E): ${scores.E}
    - Agreeableness (A): ${scores.A}
    - Neuroticism (N): ${scores.N}

    Based on these scores, generate a complete perfume profile.

    **Analysis Guidelines:**
    - **High Openness:** Suggests complex, unconventional, artistic scents (e.g., incense, spices, unique florals, green notes).
    - **Low Openness:** Suggests classic, comforting, familiar scents (e.g., simple florals, fresh citrus, clean musk).
    - **High Conscientiousness:** Suggests clean, organized, reliable scents (e.g., crisp woods, lavender, light florals, powdery notes).
    - **Low Conscientiousness:** Suggests spontaneous, carefree scents (e.g., fruity, gourmand, ozonic, aquatic notes).
    - **High Extraversion:** Suggests bold, noticeable, vibrant scents (e.g., strong florals, oriental spices, amber).
    - **Low Extraversion:** Suggests subtle, intimate, close-to-the-skin scents (e.g., soft musk, sandalwood, gentle florals).
    - **High Agreeableness:** Suggests warm, soft, inviting scents (e.g., vanilla, tonka bean, creamy florals, sweet woods).
    - **Low Agreeableness:** Suggests sharp, assertive, edgy scents (e.g., leather, vetiver, sharp citrus, metallic notes).
    - **High Neuroticism:** Suggests calming, grounding, reassuring scents (e.g., chamomile, sandalwood, lavender, warm woods).
    - **Low Neuroticism:** Suggests confident, stable, bright scents (e.g., bold citrus, radiant florals, confident woods).

    Generate a response in JSON format following the provided schema. The \`secretRecipe\` must be realistic for a perfumer, with concentrations summing to 100. The user-facing profile and story should be evocative and literary, without revealing the secret ingredients. Provide all text in both English and Arabic.
  `;

  try {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: responseSchema,
        },
    });

    const jsonString = response.text;
    // The response is already a JSON string, so we just parse it.
    const perfumeData = JSON.parse(jsonString) as PerfumeData;

    // We only return the user-facing data to the frontend
    return {
        profile: perfumeData.profile,
        story: perfumeData.story,
        suggestedNames: perfumeData.suggestedNames,
    };
  } catch (error) {
    console.error("Error generating perfume profile:", error);
    throw new Error("Failed to generate perfume profile from AI.");
  }
};

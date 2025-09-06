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
                en: { type: Type.STRING, description: "An evocative, poetic, and multi-layered description of the perfume's character, mood, and scent journey (top, heart, base notes) in English. Use sensory and luxurious language." },
                ar: { type: Type.STRING, description: "An evocative, poetic, and multi-layered description of the perfume's character, mood, and scent journey (top, heart, base notes) in Arabic. Use sensory and luxurious language." }
            }
        },
        story: {
            type: Type.OBJECT,
            properties: {
                en: { type: Type.STRING, description: "A short, literary, and enchanting story (around 150 words) about this perfume in English. It should feel timeless and elegant." },
                ar: { type: Type.STRING, description: "A short, literary, and enchanting story (around 150 words) about this perfume in Arabic. It should feel timeless and elegant." }
            }
        },
        suggestedNames: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    en: { type: Type.STRING, description: "A creative and fitting name for this perfume in English. The name should sound sophisticated and unique." },
                    ar: { type: Type.STRING, description: "A creative and fitting name for this perfume in Arabic. The name should sound sophisticated and unique." }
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
            description: "A confidential list of 5-8 specific, high-quality, and perhaps rare ingredients and their exact percentage concentrations, totaling 100. This is for the producer only and should reflect a true niche perfume composition."
        }
    }
};

export const generatePerfumeProfile = async (scores: PersonalityScores): Promise<PerfumeData> => {
  const prompt = `
    Adopt the persona of a world-renowned master perfumer from Paris with a deep understanding of psychology. Your task is to create a unique, sophisticated, and niche perfume concept based on a user's Big Five (OCEAN) personality scores.

    The user's scores (out of 5) are:
    - Openness (O): ${scores.O}
    - Conscientiousness (C): ${scores.C}
    - Extraversion (E): ${scores.E}
    - Agreeableness (A): ${scores.A}
    - Neuroticism (N): ${scores.N}

    Based on these scores, generate a complete perfume profile. Your language must be evocative, artistic, and luxurious.

    **Analysis Guidelines:**
    - **High Openness:** Suggests complex, unconventional, artistic scents (e.g., incense, rare spices, unique florals, green notes, aldehydes).
    - **Low Openness:** Suggests classic, comforting, flawlessly executed scents (e.g., perfect single florals, fresh citrus, clean musk, iris).
    - **High Conscientiousness:** Suggests clean, organized, elegant scents with clear structure (e.g., crisp woods, lavender, light florals, powdery notes, vetiver).
    - **Low Conscientiousness:** Suggests spontaneous, daring, and unexpected scents (e.g., juicy fruits, gourmand notes, ozonic, aquatic notes, avant-garde combinations).
    - **High Extraversion:** Suggests bold, radiant scents with strong sillage (e.g., tuberose, jasmine, oriental spices, amber, oud).
    - **Low Extraversion:** Suggests subtle, intimate, close-to-the-skin scents (e.g., soft musk, sandalwood, ambrette, gentle florals).
    - **High Agreeableness:** Suggests warm, soft, enveloping scents (e.g., vanilla, tonka bean, creamy florals, cashmere woods).
    - **Low Agreeableness:** Suggests sharp, assertive, intellectually stimulating scents (e.g., leather, dry woods, sharp citrus, metallic notes, galbanum).
    - **High Neuroticism:** Suggests calming, grounding, reassuring scents (e.g., chamomile, sandalwood, lavender, warm woods, frankincense).
    - **Low Neuroticism:** Suggests confident, stable, bright scents (e.g., bold citrus, radiant florals, confident woods, neroli).

    Generate a response in JSON format following the provided schema. The \`secretRecipe\` must be realistic for a master perfumer, using high-quality ingredients with concentrations summing to 100. The user-facing profile and story should be evocative and literary, without revealing the secret ingredients. Provide all text in both English and Arabic.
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

    const jsonString = response?.text;

    if (typeof jsonString !== 'string' || !jsonString.trim()) {
      console.error("Error generating perfume profile: AI returned an empty or invalid response.", response);
      throw new Error("The AI failed to generate a creative profile. Please try again.");
    }

    const perfumeData = JSON.parse(jsonString) as PerfumeData;

    return perfumeData;

  } catch (error) {
    if (error instanceof SyntaxError) {
      console.error("Error parsing JSON response from AI:", error);
      throw new Error("Failed to understand the AI's response format.");
    }
    console.error("Error generating perfume profile:", error);
    throw new Error("Failed to generate perfume profile from AI.");
  }
};

export const generateBottleDesign = async (perfumeProfileDescription: string): Promise<string | null> => {
    const prompt = `Photorealistic image of a mysterious, dark, and enchanting niche perfume bottle, embodying the essence of '${perfumeProfileDescription}'. The bottle should be made of heavy, dark smoked glass, with an elegant, perhaps unconventional, shape. The cap is a key feature, made of brushed old gold or adorned with intricate filigree. The label is minimal, printed in gold foil on dark, textured paper. The bottle is set against a moody, dimly lit background of out-of-focus nocturnal botanicals, creating a sense of magic and luxury. Focus on a single, beautifully crafted bottle.`;

    try {
        const response = await ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: prompt,
            config: {
                numberOfImages: 1,
                outputMimeType: 'image/png',
                aspectRatio: '1:1',
            },
        });

        return `data:image/png;base64,${response.generatedImages[0].image.imageBytes}`;
    } catch (error) {
        console.error("Error generating bottle design (gracefully handled):", error);
        return null;
    }
};
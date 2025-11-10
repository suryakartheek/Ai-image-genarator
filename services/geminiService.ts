import { GoogleGenAI, Modality } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const fileToGenerativePart = (base64Data: string, mimeType: string) => {
  return {
    inlineData: {
      data: base64Data.split(",")[1],
      mimeType,
    },
  };
};

export const generateImage = async (prompt: string): Promise<string[]> => {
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
    
    return response.generatedImages.map(img => `data:image/png;base64,${img.image.imageBytes}`);

  } catch (error) {
    console.error("Error generating image:", error);
    throw new Error("Failed to generate image. Please check the console for details.");
  }
};

export const editImage = async (
  base64Image: string,
  mimeType: string,
  prompt: string
): Promise<string> => {
  try {
    const imagePart = fileToGenerativePart(base64Image, mimeType);
    const textPart = { text: prompt };

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: { parts: [imagePart, textPart] },
        config: {
            responseModalities: [Modality.IMAGE],
        },
    });
    
    const firstPart = response.candidates?.[0]?.content?.parts[0];
    if (firstPart && firstPart.inlineData) {
        const base64ImageBytes = firstPart.inlineData.data;
        return `data:${firstPart.inlineData.mimeType};base64,${base64ImageBytes}`;
    } else {
        throw new Error("No image was generated in the response.");
    }
  } catch (error) {
    console.error("Error editing image:", error);
    throw new Error("Failed to edit image. Please check your prompt and image.");
  }
};


export const generateMockup = async (
  base64Logo: string,
  logoMimeType: string,
  productDescription: string
): Promise<string> => {
    try {
        const logoPart = fileToGenerativePart(base64Logo, logoMimeType);
        const textPrompt = `Generate a realistic product mockup of a ${productDescription}. This logo should be placed prominently and realistically on the product.`;
        const textPart = { text: textPrompt };

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: { parts: [textPart, logoPart] },
            config: {
                responseModalities: [Modality.IMAGE],
            },
        });
        
        const firstPart = response.candidates?.[0]?.content?.parts[0];
        if (firstPart && firstPart.inlineData) {
            const base64ImageBytes = firstPart.inlineData.data;
            return `data:${firstPart.inlineData.mimeType};base64,${base64ImageBytes}`;
        } else {
            throw new Error("No mockup image was generated in the response.");
        }
    } catch(error) {
        console.error("Error generating mockup:", error);
        throw new Error("Failed to generate mockup. Please try again.");
    }
};

import { GoogleGenAI } from "@google/genai";

const getAIClient = () => {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error(
      "API Key is missing. Add GEMINI_API_KEY=your_key_here to .env.local and restart the dev server."
    );
  }
  return new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
};

/**
 * FIX #3 & #4: Fetch a remote image URL and return base64 + mimeType.
 * Uses arrayBuffer + btoa (browser-safe, no FileReader, no CORS issues with blob).
 * Also dynamically detects the real mimeType instead of hardcoding 'image/jpeg'.
 */
async function imageUrlToBase64(
  url: string
): Promise<{ data: string; mimeType: string }> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch garment image: ${response.statusText}`);
  }
  const blob = await response.blob();
  // Detect real mime type from the response, fall back to jpeg
  const mimeType =
    blob.type && blob.type !== "application/octet-stream"
      ? blob.type
      : "image/jpeg";
  const arrayBuffer = await blob.arrayBuffer();
  // Convert to base64 in chunks to avoid call-stack overflow on large images
  const uint8Array = new Uint8Array(arrayBuffer);
  let binary = "";
  const chunkSize = 8192;
  for (let i = 0; i < uint8Array.length; i += chunkSize) {
    binary += String.fromCharCode(...uint8Array.subarray(i, i + chunkSize));
  }
  const data = btoa(binary);
  return { data, mimeType };
}

export const applyVirtualTryOn = async (
  silhouetteBase64: string,
  garmentDescription: string,
  garmentImageUrl: string
): Promise<string> => {
  try {
    const ai = getAIClient();

    // Clean the silhouette base64 — strip the data URI prefix if present
    const cleanSilhouetteBase64 = silhouetteBase64.includes("base64,")
      ? silhouetteBase64.split("base64,")[1]
      : silhouetteBase64;

    // FIX #3 & #4: Use arrayBuffer-based fetch with dynamic mimeType
    const garment = await imageUrlToBase64(garmentImageUrl);

    // FIX #1: Correct model name (GA since Oct 2025)
    // FIX #2: Added responseModalities: ['IMAGE'] so the model actually returns an image
    const response = await ai.models.generateContent({
      model: "gemini-2.5 ",
      contents: {
        parts: [
          {
            // PART 1: The target person (Silhouette / uploaded photo)
            inlineData: {
              data: cleanSilhouetteBase64,
              mimeType: "image/png",
            },
          },
          {
            // PART 2: The exact garment from the Selection Bag
            inlineData: {
              data: garment.data,
              mimeType: garment.mimeType, // FIX #4: dynamic, not hardcoded
            },
          },
          {
            // PART 3: Precision instructions
            text: `You are an expert AI Tailor. Perform a 100% IDENTICAL VIRTUAL TRY-ON.

REFERENCE: The second image is the garment the user selected.
TARGET: The first image is the person who will wear it.

STRICT FIDELITY RULES:
1. PRINT & GRAPHIC ACCURACY: Reproduce the exact graphic, text, logo, and print from the garment reference image with sharp, correct positioning.
2. COLOR MATCHING: Match the garment color exactly. Do not alter shades.
3. PIXEL-PERFECT FIT: Drape the garment over the person following their pose and body contours while preserving print integrity.
4. ANATOMICAL PRESERVATION: Keep the person's face, hands, hair, and original background exactly as they are.
5. ZERO HALLUCINATION: Do not add or remove any elements. Reproduce only what is in the reference garment.

The result should look like a professional product photograph of this person wearing this exact garment.`,
          },
        ],
      },
      // FIX #2: CRITICAL — without this the model returns text only, not an image
      config: {
        responseModalities: ["IMAGE"],
      },
    } as any);

    // Extract the image from the response parts
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if ((part as any).inlineData) {
        const inlineData = (part as any).inlineData;
        const outputMime = inlineData.mimeType || "image/png";
        return `data:${outputMime};base64,${inlineData.data}`;
      }
    }

    throw new Error(
      "The Gemini model did not return an image. Check that your API key has image generation access and billing is enabled."
    );
  } catch (error: any) {
    console.error("Virtual Try-On Error:", error);
    // Re-throw with a user-friendly message
    if (error?.message?.includes("API_KEY_INVALID")) {
      throw new Error("Invalid API key. Check your .env.local file.");
    }
    if (error?.message?.includes("PERMISSION_DENIED")) {
      throw new Error(
        "Permission denied. Ensure your API key has Gemini API access and billing is enabled."
      );
    }
    if (error?.message?.includes("quota")) {
      throw new Error(
        "API quota exceeded. Check your Google AI Studio usage limits."
      );
    }
    throw error;
  }
};

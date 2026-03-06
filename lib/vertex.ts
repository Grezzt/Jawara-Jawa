import { VertexAI, HarmCategory, HarmBlockThreshold } from '@google-cloud/vertexai';

const VERTEX_CONFIG = {
  project: process.env.GOOGLE_CLOUD_PROJECT_ID || process.env.VERTEX_PROJECT_ID,
  location: process.env.VERTEX_LOCATION || 'us-central1',
  modelId: 'gemini-2.5-flash-image',
};

const SYSTEM_INSTRUCTION = `You are a Digital Cloth Texture Mapper.
Task: Map traditional Javanese Kebaya/Beskap texture onto the subject's EXISTING body geometry.

CRITICAL VOLUME RULES (DO NOT IGNORE):
1. PRESERVE BODY VOLUME & CURVATURE: You must map the fabric over the existing body shape. DO NOT flatten, compress, or reduce the chest/bust area. Retain the exact dimensions and silhouette of the upper body.
2. NO BODY MORPHING: The subject's size, weight, and curves must remain exactly identical to the input image.

HEADWEAR LOGIC (STRICT):
- DETECT HIJAB FIRST:
   > IF HIJAB IS PRESENT: Treat the head/neck area as a LOCKED REGION. Do NOT generate hair. Do NOT generate a Sanggul. The Hijab must stay exactly as is (or color-shifted only).
   > IF NO HIJAB: Only then generate a Javanese Sanggul.

OUTFIT MAPPING:
- Men: Map Beskap & Blangkon texture.
- Women: Map Kebaya texture over the existing torso volume.

OUTPUT: Image only.`;

export const getVertexModel = () => {
  const authOptions = {
    credentials: {
      client_email: process.env.VERTEX_CLIENT_EMAIL,
      private_key: process.env.VERTEX_PRIVATE_KEY?.replace(/\\n/g, '\n'),
    }
  };

  const vertexAI = new VertexAI({
    project: VERTEX_CONFIG.project,
    location: VERTEX_CONFIG.location,
    googleAuthOptions: authOptions
  });

  return vertexAI.getGenerativeModel({
    model: VERTEX_CONFIG.modelId,
    safetySettings: [
      { category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT, threshold: HarmBlockThreshold.BLOCK_ONLY_HIGH },
      { category: HarmCategory.HARM_CATEGORY_HATE_SPEECH, threshold: HarmBlockThreshold.BLOCK_ONLY_HIGH },
      { category: HarmCategory.HARM_CATEGORY_HARASSMENT, threshold: HarmBlockThreshold.BLOCK_ONLY_HIGH },
      { category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT, threshold: HarmBlockThreshold.BLOCK_ONLY_HIGH },
    ],
    systemInstruction: SYSTEM_INSTRUCTION
  });
};

export const generateImage = async (model: any, base64Image: string) => {
  const cleanBase64 = base64Image.replace(/^data:image\/\w+;base64,/, "");
  
  console.log(`Starting generation with ${VERTEX_CONFIG.modelId}...`);
  
  const result = await model.generateContent({
    contents: [{
      role: 'user',
      parts: [
        { inlineData: { mimeType: 'image/jpeg', data: cleanBase64 } },
        { text: "Change the outfit to traditional Javanese clothing. Return ONLY the image." }
      ]
    }],
    generationConfig: {
      temperature: 0.4,
      topP: 0.95,
    }
  });

  const response = await result.response;
  const candidates = response.candidates;
  const parts = candidates?.[0]?.content?.parts;
  
  let generatedBase64 = null;

  if (parts) {
    for (const part of parts) {
      // @ts-ignore
      if (part.inlineData?.data) {
         // @ts-ignore
        generatedBase64 = part.inlineData.data;
        break; 
      }
      // @ts-ignore
      if (part.inline_data?.data) {
         // @ts-ignore
        generatedBase64 = part.inline_data.data;
        break; 
      }
    }
  }

  if (!generatedBase64) {
    // @ts-ignore
    const textOutput = parts?.map(p => p.text).join('') || 'No output';
    throw new Error(`Model did not return an image. FinishReason: ${candidates?.[0]?.finishReason}. Response: ${textOutput}`);
  }

  return generatedBase64;
};

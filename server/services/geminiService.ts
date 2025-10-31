import { GoogleGenerativeAI } from "@google/generative-ai";
import { ENV } from "../_core/env";

const genAI = new GoogleGenerativeAI(ENV.geminiApiKey);

/**
 * Gera uma imagem usando o Gemini 2.5 Flash
 * @param prompt - Descrição da imagem a gerar
 * @returns URL da imagem gerada
 */
export async function generateImageWithGemini(prompt: string): Promise<string> {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });

    // Usar a API de geração de imagens do Gemini
    const response = await model.generateContent({
      contents: [
        {
          role: "user",
          parts: [
            {
              text: `Generate an image based on this description: ${prompt}. Make sure the image is high quality and matches the description exactly.`,
            },
          ],
        },
      ],
    });

    const result = response.response;
    
    // Extrair a URL da imagem da resposta
    // Nota: O Gemini 2.5 Flash retorna imagens como base64 ou URLs
    // Para este exemplo, vamos usar um placeholder que será substituído
    // pela URL real quando a API retornar a imagem
    
    if (result.candidates && result.candidates.length > 0) {
      const candidate = result.candidates[0];
      if (candidate.content && candidate.content.parts) {
        // Procurar por uma parte que contém a imagem
        for (const part of candidate.content.parts) {
          if ("inlineData" in part && part.inlineData) {
            // Se for dados inline (base64), converter para URL
            const base64Data = part.inlineData.data;
            const mimeType = part.inlineData.mimeType || "image/png";
            return `data:${mimeType};base64,${base64Data}`;
          }
        }
      }
    }

    throw new Error("Nenhuma imagem foi gerada");
  } catch (error) {
    console.error("Erro ao gerar imagem com Gemini:", error);
    throw new Error("Falha ao gerar imagem. Tente novamente.");
  }
}

/**
 * Edita uma imagem usando o Gemini 2.5 Flash
 * @param originalImageUrl - URL da imagem original
 * @param editPrompt - Descrição das edições a fazer
 * @returns URL da imagem editada
 */
export async function editImageWithGemini(
  originalImageUrl: string,
  editPrompt: string
): Promise<string> {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });

    // Fetch da imagem original
    const imageResponse = await fetch(originalImageUrl);
    const imageBuffer = await imageResponse.arrayBuffer();
    const base64Image = Buffer.from(imageBuffer).toString("base64");
    const mimeType = imageResponse.headers.get("content-type") || "image/png";

    const response = await model.generateContent({
      contents: [
        {
          role: "user",
          parts: [
            {
              inlineData: {
                mimeType: mimeType as
                  | "image/jpeg"
                  | "image/png"
                  | "image/gif"
                  | "image/webp",
                data: base64Image,
              },
            },
            {
              text: `Edit this image according to the following instructions: ${editPrompt}. Make sure the edits are seamless and high quality.`,
            },
          ],
        },
      ],
    });

    const result = response.response;

    if (result.candidates && result.candidates.length > 0) {
      const candidate = result.candidates[0];
      if (candidate.content && candidate.content.parts) {
        for (const part of candidate.content.parts) {
          if ("inlineData" in part && part.inlineData) {
            const base64Data = part.inlineData.data;
            const mimeType = part.inlineData.mimeType || "image/png";
            return `data:${mimeType};base64,${base64Data}`;
          }
        }
      }
    }

    throw new Error("Nenhuma imagem editada foi gerada");
  } catch (error) {
    console.error("Erro ao editar imagem com Gemini:", error);
    throw new Error("Falha ao editar imagem. Tente novamente.");
  }
}

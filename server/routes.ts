import type { Express } from "express";
import express from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import axios from "axios";
import sharp from "sharp";
import { z } from "zod";
import { GoogleGenAI, Modality } from "@google/genai";

const generateImageSchema = z.object({
  provider: z.enum(["gemini", "openai"]),
  prompt: z.string().min(1),
  size: z.enum(["1500x500", "512x512"]),
  baseImage: z.string().optional(),
  userApiKey: z.string().optional(),
});

const removeBackgroundSchema = z.object({
  image: z.string(),
});

export async function registerRoutes(app: Express): Promise<Server> {
  app.use(express.json({ limit: "50mb" }));
  
  // Image Generation Route
  app.post("/api/generate-image", async (req, res) => {
    try {
      const body = generateImageSchema.parse(req.body);
      const { provider, prompt, size, userApiKey } = body;

      // Determine which API key to use
      const apiKey = userApiKey || (provider === "gemini" ? process.env.GEMINI_API_KEY : process.env.OPENAI_API_KEY);

      if (!apiKey) {
        return res.status(400).json({
          error: "API key not set, please use your own key.",
        });
      }

      let imageBase64: string = "";

      if (provider === "gemini") {
        // Google Gemini API using @google/genai
        const ai = new GoogleGenAI({ apiKey });
        
        const response = await ai.models.generateContent({
          model: "gemini-2.0-flash-preview-image-generation",
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          config: {
            responseModalities: [Modality.TEXT, Modality.IMAGE],
          },
        });

        const candidates = response.candidates;
        if (!candidates || candidates.length === 0) {
          throw new Error("No image returned from Gemini");
        }

        const content = candidates[0].content;
        if (!content || !content.parts) {
          throw new Error("No image returned from Gemini");
        }

        // Extract image from response
        let foundImage = false;
        for (const part of content.parts) {
          if (part.inlineData && part.inlineData.data) {
            imageBase64 = part.inlineData.data;
            foundImage = true;
            break;
          }
        }

        if (!foundImage) {
          throw new Error("No image returned from Gemini");
        }
      } else {
        // OpenAI API
        const response = await axios.post(
          "https://api.openai.com/v1/images/generations",
          {
            model: "dall-e-3",
            prompt: prompt,
            n: 1,
            size: size === "1500x500" ? "1792x1024" : "1024x1024",
            response_format: "b64_json",
          },
          {
            headers: {
              "Content-Type": "application/json",
              "Authorization": `Bearer ${apiKey}`,
            },
          }
        );

        if (response.data?.data?.[0]?.b64_json) {
          imageBase64 = response.data.data[0].b64_json;
        } else {
          throw new Error("No image returned from OpenAI");
        }
      }

      // Resize image to exact dimensions if needed
      const buffer = Buffer.from(imageBase64, "base64");
      const [width, height] = size === "1500x500" ? [1500, 500] : [512, 512];
      
      const resizedBuffer = await sharp(buffer)
        .resize(width, height, { fit: "cover" })
        .toBuffer();

      const finalBase64 = resizedBuffer.toString("base64");

      res.json({
        image: `data:image/png;base64,${finalBase64}`,
      });
    } catch (error: any) {
      console.error("Image generation error:", error);
      res.status(500).json({
        error: error.response?.data?.error?.message || error.message || "Failed to generate image",
      });
    }
  });

  // Background Removal Route
  app.post("/api/remove-background", async (req, res) => {
    try {
      const body = removeBackgroundSchema.parse(req.body);
      const { image } = body;

      // Extract base64 data from data URL
      const base64Data = image.replace(/^data:image\/\w+;base64,/, "");
      const buffer = Buffer.from(base64Data, "base64");

      // Get raw image data
      const { data, info } = await sharp(buffer)
        .ensureAlpha()
        .raw()
        .toBuffer({ resolveWithObject: true });

      // Sample corner pixels to determine background color
      const corners = [
        { x: 0, y: 0 },
        { x: info.width - 1, y: 0 },
        { x: 0, y: info.height - 1 },
        { x: info.width - 1, y: info.height - 1 },
      ];

      let bgR = 0, bgG = 0, bgB = 0;
      corners.forEach(({ x, y }) => {
        const i = (y * info.width + x) * 4;
        bgR += data[i];
        bgG += data[i + 1];
        bgB += data[i + 2];
      });
      bgR = Math.floor(bgR / 4);
      bgG = Math.floor(bgG / 4);
      bgB = Math.floor(bgB / 4);

      // Create alpha channel based on color similarity to background
      const threshold = 40; // Color distance threshold
      const softEdge = 20; // Gradient range for soft edges

      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];

        // Calculate color distance from background
        const distance = Math.sqrt(
          Math.pow(r - bgR, 2) +
          Math.pow(g - bgG, 2) +
          Math.pow(b - bgB, 2)
        );

        // Create gradient alpha based on distance
        if (distance < threshold) {
          // Fully transparent if very close to background
          data[i + 3] = 0;
        } else if (distance < threshold + softEdge) {
          // Gradient for soft edges
          const alpha = ((distance - threshold) / softEdge) * 255;
          data[i + 3] = Math.floor(alpha);
        } else {
          // Fully opaque for foreground
          data[i + 3] = 255;
        }
      }

      // Convert to PNG with transparency
      const processedBuffer = await sharp(data, {
        raw: {
          width: info.width,
          height: info.height,
          channels: 4,
        },
      })
        .png()
        .toBuffer();

      const resultBase64 = processedBuffer.toString("base64");

      res.json({
        image: `data:image/png;base64,${resultBase64}`,
      });
    } catch (error: any) {
      console.error("Background removal error:", error);
      res.status(500).json({
        error: error.message || "Failed to remove background",
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}

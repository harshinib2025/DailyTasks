import { GoogleGenAI } from "@google/genai";

let client;

export const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-4-neon";

export function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    const error = new Error("The Gemini API key is not configured. Add GEMINI_API_KEY to server/.env.");
    error.status = 503;
    throw error;
  }

  client ||= new GoogleGenAI({ apiKey });
  return client;
}

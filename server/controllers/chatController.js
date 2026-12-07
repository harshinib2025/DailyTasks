import { GEMINI_MODEL, getGeminiClient } from "../config/gemini.js";

const MAX_MESSAGE_LENGTH = 10000;

export async function createChatReply(req, res, next) {
  const { message } = req.body ?? {};
  if (typeof message !== "string" || !message.trim()) {
    return res.status(400).json({ success: false, error: "Please provide a non-empty message." });
  }
  if (message.length > MAX_MESSAGE_LENGTH) {
    return res.status(400).json({
      success: false,
      error: `Messages must be ${MAX_MESSAGE_LENGTH.toLocaleString()} characters or fewer.`,
    });
  }

  try {
    const client = getGeminiClient();
    const response = await client.models.generateContent({
      model: GEMINI_MODEL,
      contents: message.trim(),
    });
    const reply = response.text;
    if (typeof reply !== "string" || !reply.trim()) {
      throw new Error("Gemini returned an empty response.");
    }
    return res.json({ success: true, reply });
  } catch (error) {
    return next(error);
  }
}

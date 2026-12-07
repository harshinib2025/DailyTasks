import rateLimit from "express-rate-limit";

export const chatRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: {
    success: false,
    error: "You're sending messages too quickly. Please wait a few minutes and try again.",
  },
});

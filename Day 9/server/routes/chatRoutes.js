import { Router } from "express";
import { createChatReply } from "../controllers/chatController.js";
import { chatRateLimiter } from "../middleware/rateLimiter.js";

const router = Router();

router.post("/chat", chatRateLimiter, createChatReply);

export default router;

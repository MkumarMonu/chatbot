import express from "express";
import authRoutes from "../modules/auth/auth.routes.js";
import chatbotRoutes from "../modules/chatbot/chatbot.routes.js";

const router = express.Router();

// Mount modules
router.use("/chatbot", chatbotRoutes);
router.use("/auth", authRoutes);

export default router;
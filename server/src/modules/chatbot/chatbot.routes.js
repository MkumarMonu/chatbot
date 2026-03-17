import express from "express";
import { handleChat } from "./chatbot.controller.js";

const router = express.Router();

router.post("/query", handleChat);

export default router;
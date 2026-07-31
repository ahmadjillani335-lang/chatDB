import express from "express";
import { authenticate } from "../middleware/authMiddleware.js";
import { handleChat } from "../controllers/chatController.js";

const router = express.Router();

router.post("/", authenticate, handleChat);

export default router;
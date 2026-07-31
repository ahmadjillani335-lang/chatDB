import express from "express";
import cors from "cors";

import authRoutes from "./routes/authRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

// Authentication Routes
app.use("/api/auth", authRoutes);

// Chat Routes
app.use("/api/chat", chatRoutes);

// Health Check
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "ChatDB backend is running"
    });
});

export default app;
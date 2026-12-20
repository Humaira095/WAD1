import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import chatRoutes from "./routes/chatRoutes.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

const path = require("path");
app.use(express.static(path.join(__dirname, "../frontend")));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve ALL Assignment 3 static files: index.html, pages/, formValidation/, assets/, css/, js/
app.use(express.static(__dirname));

// Mount AI Chatbot API routes
app.use("/api/chat", chatRoutes);

// Health check for debugging env/DB status safely (no secret leakage)
app.get("/api/health", (req, res) => {
  res.json({
    ok: true,
    mongoConnected: mongoose.connection.readyState === 1,
    hasGeminiKey: Boolean(process.env.GOOGLE_GENERATIVE_AI_API_KEY),
  });
});

// Connect to MongoDB Atlas
if (process.env.MONGODB_URI) {
  mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => console.log("Connected to MongoDB Atlas"))
    .catch((err) => console.error("MongoDB connection error:", err.message));
}

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`MedExplain Rural running at http://localhost:${PORT}`);
  });
}

export default app;

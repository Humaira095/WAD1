import express from "express";
import { getHistory, handleChat, clearHistory } from "../controllers/chatController.js";

const router = express.Router();

router.get("/", getHistory);
router.post("/", handleChat);
router.delete("/", clearHistory);

export default router;

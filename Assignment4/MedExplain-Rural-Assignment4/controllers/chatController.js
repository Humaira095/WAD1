import Chat from "../models/Chat.js";
import { generateMedicalReply } from "../services/aiService.js";

export async function getHistory(req, res) {
  try {
    const history = await Chat.find().sort({ createdAt: 1 }).limit(30);
    res.json({ messages: history });
  } catch (error) {
    console.error("History error:", error);
    res.status(500).json({ error: "Failed to load chat history." });
  }
}

export async function handleChat(req, res) {
  try {
    const prompt = (req.body.prompt || "").trim();
    const model = req.body.model || "gemini-3.5-flash-lite";
    const mode = req.body.mode === "detailed" ? "detailed" : "concise";

    if (!prompt || prompt.length > 4000) {
      return res.status(400).json({ error: "Please enter a valid question (1-4000 characters)." });
    }

    const historyDocs = await Chat.find().sort({ createdAt: 1 }).limit(16);
    const messages = [
      ...historyDocs.map((doc) => ({ role: doc.role, content: doc.content })),
      { role: "user", content: prompt },
    ];

    const { text, modelUsed } = await generateMedicalReply(messages, model, mode);

    await Chat.create([
      { role: "user", content: prompt, modelUsed },
      { role: "assistant", content: text, modelUsed },
    ]);

    res.json({ reply: text, modelUsed, mode });
  } catch (error) {
    console.error("Chat error:", error);
    res.status(500).json({
      error: error.message || "AI request failed. Check server terminal logs.",
    });
  }
}

export async function clearHistory(req, res) {
  try {
    await Chat.deleteMany({});
    res.json({ cleared: true });
  } catch (error) {
    console.error("Clear error:", error);
    res.status(500).json({ error: "Failed to clear chat history." });
  }
}
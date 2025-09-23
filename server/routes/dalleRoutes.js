// routes/dalleRoutes.js
import express from "express";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    // ✅ Retourner directement l'URL Pollinations
    const imageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=512&height=512&nologo=true`;
    
    res.status(200).json({ 
      success: true,
      photo: imageUrl 
    });

  } catch (error) {
    console.error("❌ Error generating image:", error);
    res.status(500).json({ 
      success: false,
      error: "Failed to generate image" 
    });
  }
});

export default router;
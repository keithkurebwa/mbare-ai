
const express = require("express");
const path = require("path");
const { GoogleGenAI } = require("@google/genai");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "20kb" }));
app.use(express.static(path.join(__dirname, "public")));

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

app.post("/api/chat", async (req, res) => {
    try {
        const question = req.body.message;

        if (!question || typeof question !== "string" || !question.trim()) {
            return res.status(400).json({
                error: "Please enter a question."
            });
        }

        if (!process.env.GEMINI_API_KEY) {
            return res.status(500).json({
                error: "AI service is not configured."
            });
        }

        const response = await ai.models.generateContent({
            model: "gemini-3.8-flash",
            contents: question.trim()
        });

        res.json({
            answer: response.text
        });

    } catch (error) {
        console.error("Gemini error:", error.message);

        res.status(500).json({
            error: "MBARE AI could not generate a response. Please try again."
        });
    }
});

app.listen(PORT, () => {
    console.log(`MBARE AI running on port ${PORT}`);
});

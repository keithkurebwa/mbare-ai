const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/chat", async (req, res) => {
    try {
        const question = req.body.message;

        if (!question || !question.trim()) {
            return res.status(400).json({
                error: "Please enter a question."
            });
        }

        const response = await fetch("http://127.0.0.1:11434/api/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                model: "llama3.2:1b",
                stream: false,
                messages: [
                    {
                        role: "system",
                        content: "You are MBARE AI, a helpful all-in-one AI assistant."
                    },
                    {
                        role: "user",
                        content: question
                    }
                ]
            })
        });

        if (!response.ok) {
            throw new Error("AI engine unavailable.");
        }

        const data = await response.json();
        res.json({ answer: data.message.content });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: "MBARE AI could not generate a response."
        });
    }
});

app.listen(PORT, () => {
    console.log(`MBARE AI running at http://localhost:${PORT}`);
});
import { GoogleGenAI } from "@google/genai";
import 'dotenv/config';
import express from "express";
import multer from "multer";
import fs from "fs/promises";
import cors from "cors";

const app = express();
const upload = multer();
const ai = new GoogleGenAI({});

// AI model initialization
const geminiModels = {
    text: "gemini-2.5-flash-lite",
    image: "gemini-2.5-flash",
    audio: "gemini-2.5-flash",
    document: "gemini-2.5-flash-lite",
};

// middleware initialization
app.use(cors());
app.use(express.json());

// route initialization
app.post('/generate-text', async (req, res) => {
    const { message } = req.body || {};;

    if (!message || typeof message !== "string") {
        res.status(400).json({ message: "Message shouldn't be empty"});
        return;
    }

    const response = await ai.models.generateContent({
        contents: message,
        model: geminiModels.text,
    });

    res.status(200).json({
        replay: response.text,
    });
});

// run the server
const port = 3000;

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
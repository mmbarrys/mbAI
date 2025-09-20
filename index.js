import { GoogleGenAI } from "@google/genai";
import 'dotenv/config';
import express from "express";
import multer from "multer";
import fs from "fs/promises";
import cors from "cors";

const app = express();
const upload = multer();
const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_API_KEY,
});

const geminiModel = {
  text: "gemini-2.5-flash-lite",
  audio: "gemini-2.5-flash-lite",
  image: "gemini-2.5-flash-lite",
  document: "gemini-2.5-flash-lite",
};

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.post("/chat", async (req, res) => {
  const { body } = req;

  if (!body) {
    return res.status(400).send("tidak ada payload");
  }

  if (typeof body !== "object") {
    return res.status(400).send("payload harus berupa object");
  }

  const { message } = body;

  if (!message || typeof message !== "string") {
    return res.status(400).send("tidak ada atau format pesan salah");
  }

  try {
    const result = await ai.generateContent({
      model: "gemini-2.5-flash-lite",
      contents: [{ role: "user", parts: [{ text: message }] }],
    });

    const text = result.response?.candidates?.[0]?.content?.parts?.[0]?.text || "Tidak ada respon dari AI";
    res.status(200).send(text);
  } catch (err) {
    console.error(err);
    res.status(500).send("Terjadi kesalahan saat memproses permintaan.");
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});

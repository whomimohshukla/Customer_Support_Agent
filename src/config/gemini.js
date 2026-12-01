import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { fileURLToPath } from "node:url";

dotenv.config({ path: fileURLToPath(new URL("../../.env", import.meta.url)) });

if (!process.env.GEMINI_API_KEY) {
	throw new Error("GEMINI_API_KEY is missing");
}

export const ai = new GoogleGenAI({
	apiKey: process.env.GEMINI_API_KEY,
});

export const MODEL = "gemini-3.5-flash-lite";

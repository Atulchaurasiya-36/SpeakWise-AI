import { getGeminiResponse } from "./gemini.service.js";
import { getGroqResponse } from "./groq.service.js";

/**
 * Central AI Orchestrator
 * - Tries Gemini first
 * - Falls back to Groq
 * - Never crashes controller
 */
export const getAIResponse = async (question) => {
  if (!question?.trim()) {
    return "Please ask a valid question 😊";
  }

  // 1️⃣ Try Gemini first
  try {
    const geminiReply = await getGeminiResponse(question);

    if (geminiReply?.trim()) {
      console.log("✅ Response from Gemini");
      return geminiReply;
    }
  } catch (error) {
    console.error("⚠️ Gemini failed, switching to Groq");
  }

  // 2️⃣ Fallback to Groq
  try {
    const groqReply = await getGroqResponse(question);

    if (groqReply && groqReply.trim()) {
      console.log("✅ Response from Groq");
      return groqReply;
    }
  } catch (error) {
    console.error("❌ Groq failed");
  }

  // 3️⃣ Final fallback (never return error to user)
  return "Sorry 😔 I am having trouble answering right now. Please try again later.";
};

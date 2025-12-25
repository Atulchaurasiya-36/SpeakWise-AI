import Chat from "../models/chat.model.js";
import Message from "../models/message.model.js";
import { getAIResponse } from "../services/ai.service.js";


export const sendMessage = async (req, res) => {
  try {
    const { text, chatId } = req.body;
    const userId = req.user.id;

    if (!text?.trim()) {
      return res.status(400).json({ error: "Text is required" });
    }

    let chat;
    if (chatId) {
      chat = await Chat.findOne({ _id: chatId, userId });
      if (!chat) {
        return res.status(404).json({ error: "Chat not found" });
      }
    } else {
      chat = await Chat.create({
        userId,
        title: text.slice(0, 30) || "New Chat"
      });
    }
    await Message.create({
      chatId: chat._id,
      sender: "user",
      text
    });
    const aiReply = await getAIResponse(text);
    await Message.create({
      chatId: chat._id,
      sender: "bot",
      text: aiReply
    });

    return res.status(200).json({
      chatId: chat._id,
      userMessage: text,
      botMessage: aiReply
    });

  } catch (error) {
    console.error("Chatbot Error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
};

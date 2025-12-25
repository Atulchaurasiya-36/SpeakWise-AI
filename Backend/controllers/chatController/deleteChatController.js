// controllers/chat.controller.js
import Chat from "../../models/chat.model.js";
import Message from "../../models/message.model.js";

export const deleteChat = async (req, res) => {
  try {
    const { chatId } = req.params;
    const userId = req.user.id;

    // Ensure chat belongs to logged-in user
    const chat = await Chat.findOne({
      _id: chatId,
      userId
    });

    if (!chat) {
      return res.status(404).json({ message: "Chat not found" });
    }

    // Delete all messages of this chat
    await Message.deleteMany({ chatId });

    // Delete the chat itself
    const deletedChat = await Chat.findByIdAndDelete(chatId);

    if (!deletedChat) {
      return res.status(404).json({ message: "Chat could not be deleted" });
    }

    res.status(200).json({ message: "Chat deleted successfully" });
  } catch (err) {
    console.error("Delete chat error:", err);
    res.status(500).json({ message: "Failed to delete chat" });
  }
};

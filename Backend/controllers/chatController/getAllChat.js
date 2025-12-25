import Chat from "../../models/chat.model.js";

export const getMyChats = async (req, res) => {
  try {
    const chats = await Chat.find({ userId: req.user.id })
      .sort({ updatedAt: -1 }) // latest chats first
      .limit(5);

    res.status(200).json(chats);
  } catch (err) {
    console.error("Error fetching chats:", err);
    res.status(500).json({ message: "Failed to fetch chats" });
  }
};

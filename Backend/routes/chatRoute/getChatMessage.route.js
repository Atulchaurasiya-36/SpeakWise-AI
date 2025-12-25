import express from "express";
import { protect } from "../../middleware/auth.js";
import {getChatMessages } from '../../controllers/chatController/getChatMessage.js';

const router=express.Router()
router.get("/:chatId/messages", protect, getChatMessages);
export default router;


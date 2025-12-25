import express from "express";
import { protect } from "../../middleware/auth.js";
import {deleteChat } from '../../controllers/chatController/deleteChatController.js';

const router=express.Router()
router.delete("/:chatId", protect, deleteChat);
export default router;


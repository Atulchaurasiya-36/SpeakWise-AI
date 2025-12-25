import express from "express";
import { protect } from "../../middleware/auth.js";
import { getMyChats } from "../../controllers/chatController/getAllChat.js";


const router=express.Router()

router.get("/", protect, getMyChats);

export default router;


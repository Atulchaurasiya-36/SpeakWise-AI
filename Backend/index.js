import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose'
import messageRoute from './routes/chatbot.message.route.js'
import cors from "cors";
import registerRoute from './routes/authRoute/register.route.js'
import logiRoute from './routes/authRoute/login.route.js'
import getAllChatRoute from './routes/chatRoute/getAllChat.route.js';
import getChatMessage from './routes/chatRoute/getChatMessage.route.js'
import deleteChatRoute from './routes/chatRoute/deleteChat.route.js'
import { apiLimiter } from "./middleware/rateLimiter.js";
const app=express();
dotenv.config();
const port=process.env.PORT || 3000

// DB connection

try{
  mongoose.connect(process.env.DB_URL)
  console.log("DataBase has connected successfully")

}catch(err){
  console.log("something went wrong while connecting to DB",err)

}
app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));
app.use(express.json())
app.use(apiLimiter);

app.get('/abc',(req,res ,next)=>{
  res.send("hello world")
  next()
})


app.use('/api/chatbot',messageRoute);

// auth routes
app.use('/api/reg',registerRoute);
app.use('/api/log',logiRoute);

// 
app.use('/api/chats', getAllChatRoute);
app.use('/api/msg', getChatMessage);
app.use('/api/deleteChat', deleteChatRoute);

app.listen(port,()=>{
  console.log("server is   running on port "+port);
})
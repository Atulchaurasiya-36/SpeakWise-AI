// components/Bot.jsx
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Sidebar from "./Sidebar";
import ChatArea from "./ChatArea";

const Bot = () => {
  const navigate = useNavigate();
  const messagesEndRef = useRef(null);

  const [chats, setChats] = useState([]);
  const [activeChatId, setActiveChatId] = useState(null);
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const [messages, setMessages] = useState([
    {
      text: "Hello! I'm your AI English Tutor. How can I help you practice English today?",
      sender: "bot",
      timestamp: new Date().toISOString(),
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);

  const token = localStorage.getItem("token");

  // Scroll to bottom when messages update
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Load user data and chats on mount
  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      try {
        const user = JSON.parse(userData);
        setUserName(user.name || user.userName || "User");
        setUserEmail(user.email || "");
      } catch {
        setUserName("User");
      }
    } else {
      setUserName("User");
    }

    fetchChats();
  }, []);

  // Fetch all chats
  const fetchChats = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/chats", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setChats(res.data);
    } catch (error) {
      console.error("Error fetching chats:", error);
    }
  };

  // Open an existing chat
  const openChat = async (chatId) => {
    setActiveChatId(chatId);
    setInput("");

    try {
      const res = await axios.get(
        `http://localhost:4000/api/msg/${chatId}/messages`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessages(res.data);
    } catch (error) {
      console.error("Error opening chat:", error);
    }
  };

  // Start a new chat
  const startNewChat = () => {
    setActiveChatId(null);
    setMessages([
      {
        text: "Hello! I'm your AI English Tutor. How can I help you practice English today?",
        sender: "bot",
        timestamp: new Date().toISOString(),
      },
    ]);
    setInput("");
  };

  // Delete a chat
  const deleteChat = async (chatId) => {
    try {
      await axios.delete(
        `http://localhost:4000/api/deleteChat/${chatId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      fetchChats();

      if (chatId === activeChatId) {
        startNewChat();
      }
    } catch (error) {
      console.error("Error deleting chat:", error);
    }
  };

  // Send a message
  const handleSendMessages = async () => {
    if (!input.trim() || loading) return;

    const userMsg = {
      text: input,
      sender: "user",
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);
    setIsTyping(true);

    try {
      const body = {
        text: userMsg.text,
        ...(activeChatId && { chatId: activeChatId }),
      };

      const res = await axios.post(
        "http://localhost:4000/api/chatbot/message",
        body,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setTimeout(() => {
        setIsTyping(false);

        if (res.data.chatId && !activeChatId) {
          setActiveChatId(res.data.chatId);
          fetchChats();
        }

        setMessages((prev) => [
          ...prev,
          {
            text: res.data.botMessage,
            sender: "bot",
            timestamp: new Date().toISOString(),
          },
        ]);
      }, 800);
    } catch (error) {
      console.error("Error sending message:", error);
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          text: "Sorry, there was an error. Please try again.",
          sender: "bot",
          timestamp: new Date().toISOString(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.clear();
    navigate("/login", { replace: true });
  };

  return (
    <div className="flex h-screen overflow-hidden bg-gradient-to-r from-[#667eea] to-[#764ba2]">
      <Sidebar
        chats={chats}
        activeChatId={activeChatId}
        onSelectChat={openChat}
        onDeleteChat={deleteChat}
        onNewChat={startNewChat}
        userName={userName}
        userEmail={userEmail}
        onLogout={handleLogout}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      {/* MAIN CONTENT */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* HEADER */}
        <header className="flex-shrink-0 bg-white backdrop-blur-sm border-b border-gray-200 px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            {sidebarCollapsed && (
              <button
                onClick={() => setSidebarCollapsed(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <svg
                  className="w-5 h-5 text-gray-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>
            )}

            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-r from-[#667eea] to-[#764ba2] rounded-xl flex items-center justify-center">
                <span className="text-xl text-white">🤖</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">
                  AI English Tutor
                </h1>
                <p className="text-xs text-gray-500">
                  Your personal language assistant
                </p>
              </div>
            </div>
          </div>

          {/* <div className="flex items-center gap-4">
            <div className="text-sm text-gray-600 bg-gray-100 px-3 py-1.5 rounded-full">
              {activeChatId ? "" : ""}
            </div>
            <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-blue-500 rounded-full animate-pulse"></div>
          </div> */}
        </header>

        {/* CHAT AREA (ONLY THIS SCROLLS) */}
        <div className="flex-1 overflow-hidden">
          <ChatArea
            messages={messages}
            input={input}
            setInput={setInput}
            loading={loading}
            isTyping={isTyping}
            onSend={handleSendMessages}
            messagesEndRef={messagesEndRef}
            userName={userName}
          />
        </div>
      </div>
    </div>
  );
};

export default Bot;

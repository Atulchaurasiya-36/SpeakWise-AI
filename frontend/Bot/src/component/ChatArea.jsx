import { useState } from "react";

const ChatArea = ({
  messages,
  input,
  setInput,
  loading,
  isTyping,
  onSend,
  messagesEndRef,
  userName,
}) => {
  const [copiedMessageId, setCopiedMessageId] = useState(null);

  const formatTime = (timestamp) => {
    if (!timestamp) return "";
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  const copyToClipboard = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedMessageId(index);
    setTimeout(() => setCopiedMessageId(null), 2000);
  };

  return (
    <div className="h-full flex flex-col p-2 sm:p-4 overflow-hidden">
      <div className="flex flex-col h-full bg-white rounded-xl sm:rounded-2xl shadow-xl border border-gray-200 overflow-hidden">

        {/* HEADER */}
        <div className="flex-shrink-0 px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-blue-50">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base sm:text-lg font-semibold text-gray-800">
                AI English Tutor
              </h2>
              <p className="text-xs sm:text-sm text-gray-500">
                Practice English conversations with AI
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              <span className="text-xs sm:text-sm text-gray-600">Online</span>
            </div>
          </div>
        </div>

        {/* MESSAGES */}
        <div className="flex-1 overflow-y-auto px-3 sm:px-6 py-4 sm:py-6 space-y-4 sm:space-y-6 bg-gradient-to-b from-white to-gray-50/60">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${
                msg.sender === "user" ? "justify-end" : "justify-start"
              } group`}
            >
              <div className="flex max-w-full sm:max-w-3xl">
                {msg.sender === "bot" && (
                  <div className="flex-shrink-0 mr-2 sm:mr-3 mt-1">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 bg-gradient-to-r from-[#667eea] to-[#764ba2] rounded-full flex items-center justify-center text-white text-xs sm:text-sm">
                      AI
                    </div>
                  </div>
                )}

                <div className="relative">
                  <div
                    className={`px-4 sm:px-5 py-3 rounded-2xl shadow-sm text-sm sm:text-base ${
                      msg.sender === "user"
                        ? "bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white rounded-br-md"
                        : "bg-white text-gray-800 border border-gray-200 rounded-bl-md"
                    }`}
                  >
                    <p className="whitespace-pre-wrap leading-relaxed">
                      {msg.text}
                    </p>
                    <div
                      className={`mt-1.5 text-[10px] sm:text-xs ${
                        msg.sender === "user"
                          ? "text-white/70"
                          : "text-gray-500"
                      }`}
                    >
                      {formatTime(msg.timestamp)}
                    </div>
                  </div>

                  {/* COPY */}
                  <div
                    className={`absolute top-2 hidden sm:block ${
                      msg.sender === "user" ? "-left-10" : "-right-10"
                    } opacity-0 group-hover:opacity-100 transition-opacity`}
                  >
                    <button
                      onClick={() => copyToClipboard(msg.text, index)}
                      className="p-1.5 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
                    >
                      {copiedMessageId === index ? "✓" : "📋"}
                    </button>
                  </div>
                </div>

                {msg.sender === "user" && (
                  <div className="flex-shrink-0 ml-2 sm:ml-3 mt-1">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 bg-gray-700 rounded-full flex items-center justify-center text-white text-xs sm:text-sm">
                      You
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center gap-1 text-[#667eea] text-sm">
              <span className="animate-bounce">Pondering</span>
              
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* INPUT */}
        <div className="flex-shrink-0 border-t border-gray-200 bg-white px-3 sm:px-6 py-3 sm:py-4">
          <div className="relative">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && onSend()}
              placeholder="Type your message..."
              className="w-full bg-gray-50 border border-gray-300 px-4 sm:px-5 py-3 sm:py-4 pr-14 sm:pr-16 rounded-xl outline-none focus:ring-2 focus:ring-[#667eea]/20 text-sm sm:text-base"
              disabled={loading}
            />

            <button
              onClick={onSend}
              disabled={!input.trim() || loading}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white p-2.5 sm:p-3 rounded-lg shadow-md"
            >
              ➤
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatArea;

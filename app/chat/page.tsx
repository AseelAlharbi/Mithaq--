"use client";

import { useState } from "react";

export default function ChatPage() {
  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "owner",
      text: "مرحباً، كيف أستطيع مساعدتك؟",
    },
  ]);

  const handleSend = () => {
    if (!message.trim()) return;

    setMessages([
      ...messages,
      {
        id: Date.now(),
        sender: "user",
        text: message,
      },
    ]);

    setMessage("");
  };

  return (
    <main className="min-h-screen bg-[#F5F9FB]">

      <div className="max-w-4xl mx-auto h-screen flex flex-col">

        {/* الهيدر */}
        <div className="bg-white border-b p-4 flex items-center gap-4 shadow-sm">

          <div className="w-12 h-12 rounded-full bg-slate-300 flex items-center justify-center">
            👤
          </div>

          <div>
            <h2 className="font-bold text-lg">
              محمد أحمد
            </h2>

            <p className="text-sm text-green-600">
              متصل الآن
            </p>
          </div>

        </div>

        {/* الرسائل */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">

          {messages.map((msg) => (

            <div
              key={msg.id}
              className={`flex ${
                msg.sender === "user"
                  ? "justify-end"
                  : "justify-start"
              }`}
            >

              <div
                className={`max-w-[70%] px-4 py-3 rounded-2xl ${
                  msg.sender === "user"
                    ? "bg-[#005F7A] text-white"
                    : "bg-white border"
                }`}
              >
                {msg.text}
              </div>

            </div>

          ))}

        </div>

        {/* الكتابة */}
        <div className="bg-white border-t p-4">

          <div className="flex gap-3">

            <input
              type="text"
              value={message}
              onChange={(e) =>
                setMessage(e.target.value)
              }
              placeholder="اكتب رسالتك..."
              className="flex-1 border rounded-xl px-4 py-3"
            />

            <button
              onClick={handleSend}
              className="bg-[#005F7A] text-white px-6 rounded-xl"
            >
              إرسال
            </button>

          </div>

        </div>

      </div>

    </main>
  );
}
// components/ChatClient.tsx
"use client";
import React, { useEffect, useRef, useState } from "react";
import { useAPI } from "../../context/useAPI";

type Message = {
  message_id: string;
  sender: string;
  content: string;
  sent_at: string;
};

interface ChatClientProps {
  roomName: string; 
  user: any;
}

export default function ChatClient({ roomName, user }: ChatClientProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const socketRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    const wsURL = `ws://localhost:8000/ws/chat/${roomName}/`;
    socketRef.current = new WebSocket(wsURL);

    socketRef.current.onmessage = (e) => {
      const data = JSON.parse(e.data);
      if (data.message) {
        setMessages((msgs) => [...msgs, data.message]);
      }
    };

    fetch(`/api/messages/?room=${roomName}`)
      .then(res => res.json())
      .then(data => setMessages(data));

    return () => {
      socketRef.current?.close();
    };
  }, [roomName]);

  function sendMessage() {
    if (!input.trim() || !socketRef.current) return;
    socketRef.current.send(
      JSON.stringify({
        message: input,
        sender: user?.user_id,
      })
    );
    setInput("");
  }

  return (
    <div className="bg-white/90 shadow-lg rounded-2xl w-full h-[70vh] max-w-lg mx-auto flex flex-col">
      <div className="flex-1 p-3 overflow-y-auto space-y-2">
        {messages.map((msg, i) => (
          <div
            key={msg.message_id || i}
            className={`flex ${
              msg.sender === user?.user_id ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`px-4 py-2 rounded-xl shadow
                ${
                  msg.sender === user?.user_id
                    ? "bg-blue-500 text-white"
                    : "bg-slate-200 text-slate-900"
                }
              `}
            >
              {msg.content}
              <div className="text-xs mt-1 text-right text-slate-500">
                {new Date(msg.sent_at).toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'})}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="flex gap-2 border-t p-2 bg-slate-100">
        <input
          className="flex-1 px-3 py-2 rounded-xl border bg-white focus:outline-none"
          placeholder="Type a message…"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && sendMessage()}
        />
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded-xl shadow hover:bg-blue-700"
          onClick={sendMessage}
        >
          Send
        </button>
      </div>
    </div>
  );
}

"use client"; //this is is a client component for a chat room
import React, { useEffect, useState, useRef } from "react";

const WS_BASE = process.env.NEXT_PUBLIC_WS_URL || "ws://localhost:8000/ws/chat/";

export default function ChatClient({ roomName, user }: { roomName: string, user: any }) {
  const [messages, setMessages] = useState<string[]>([]);
  const [input, setInput] = useState("");
  const wsRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    const socket = new WebSocket(`${WS_BASE}${roomName}/`);
    wsRef.current = socket;

    socket.onmessage = (e) => {
      const data = JSON.parse(e.data);
      setMessages((msgs) => [...msgs, data.message]);
    };
    socket.onclose = () => console.log("Chat socket closed");
    return () => socket.close();
  }, [roomName]);

  const sendMessage = () => {
    if (wsRef.current && input.trim()) {
      wsRef.current.send(JSON.stringify({ message: `${user.first_name}: ${input}` }));
      setInput("");
    }
  };

  return (
    <div className="p-4">
      <div className="mb-2">
        <strong>Room: {roomName}</strong>
      </div>
      <div className="h-40 overflow-y-scroll border p-2 bg-gray-50 mb-2 rounded">
        {messages.map((msg, idx) => (
          <div key={idx}>{msg}</div>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && sendMessage()}
          className="border px-2 py-1 rounded flex-1"
          placeholder="Type a message…"
        />
        <button onClick={sendMessage} className="bg-blue-500 text-white px-3 py-1 rounded">Send</button>
      </div>
    </div>
  );
}

"use client";
import React, { useEffect, useState, useCallback, useRef } from "react";
import { useAPI } from "../../context/useAPI";
import { useAuth } from "../../context/AuthContext";
import { useWebSocket } from "../hooks/useWebSocket";
import { Paperclip } from "lucide-react";

interface Message {
  message_id: string;
  sender: string;
  sender_email: string;
  recipient: string;
  recipient_email: string;
  content: string;
  sent_at: string;
  file_url?: string;
}

interface ChatBoxProps {
  recipientId: string;
  bookingId?: string;
  wsRoomId: string; 
}

const WS_BASE = process.env.NEXT_PUBLIC_WS_BASE_URL || "ws://52.52.40.129:8000";

export default function ChatBox({ recipientId, bookingId, wsRoomId }: ChatBoxProps) {
  const { user } = useAuth();
  const { get, post } = useAPI();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [typingUser, setTypingUser] = useState<string | null>(null);
  const typingTimeout = useRef<NodeJS.Timeout | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);


  useEffect(() => {
    (async () => {
      const res = await get(`/messages/?recipient=${recipientId}${bookingId ? `&booking=${bookingId}` : ""}`);
      setMessages(res.data);
    })();
  }, [get, recipientId, bookingId]);

  const wsSend = useWebSocket(
    `${WS_BASE}${wsRoomId}/`,
    msg => {
      if (msg.type === "typing" && msg.user_id !== user?.user_id) {
        setTypingUser(msg.username || "Someone");
        if (typingTimeout.current) clearTimeout(typingTimeout.current);
        typingTimeout.current = setTimeout(() => setTypingUser(null), 2000); 
      } else if (msg.message_id) {
        setMessages(prev => [...prev, msg]);
      }
    }
  );

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (!file) {
      setFilePreview(null);
      return;
    }
    if (file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = e => setFilePreview(e.target?.result as string);
      reader.readAsDataURL(file);
    } else {
      setFilePreview(null);
    }
  }, [file]);

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim() && !file) return;

    let res;
    if (file) {
      const formData = new FormData();
      formData.append("recipient", recipientId);
      if (bookingId) formData.append("booking", bookingId);
      formData.append("content", input.trim());
      formData.append("file", file);

      res = await post("/messages/", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
    } else {
      const messageData = {
        recipient: recipientId,
        booking: bookingId,
        content: input.trim(),
      };
      res = await post("/messages/", messageData);
    }
    wsSend({ ...res.data, sender_email: user?.email });
    setInput("");
    setFile(null);
    setFilePreview(null);
  };

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
    wsSend({ type: "typing" });
  };

  return (
    <div className="flex flex-col h-full w-full max-w-lg bg-white shadow-xl rounded-2xl overflow-hidden">
      <div className="flex-1 p-4 overflow-y-auto space-y-2">
        {/* ... messages ... */}
        {typingUser && (
          <div className="italic text-sm text-slate-400 px-2 py-1">{typingUser} is typing…</div>
        )}
        <div ref={messagesEndRef} />
      </div>
      <form className="flex p-2 border-t bg-slate-50" onSubmit={handleSend}>
        <input
          className="flex-1 px-3 py-2 rounded-xl border mr-2"
          placeholder="Type your message..."
          value={input}
          onChange={handleInput}
        />
        <button
          type="submit"
          className="px-4 py-2 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700"
        >
          Send
        </button>
      </form>
    </div>
  );
}
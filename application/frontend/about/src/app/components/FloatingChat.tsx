//FloatingChat.tsx
"use client";
import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import ChatClient from "../components/ChatClient";

export default function FloatingChat() {
  const [open, setOpen] = useState(false);
  const { user } = useAuth();

  return (
    <>
      {open && (
        <div className="fixed inset-0 bg-black/40 flex items-end md:items-center justify-center z-50">
          <div className="w-full max-w-lg mx-auto">
            <ChatClient roomName="support" user={user} />
            <button
              className="absolute top-2 right-2 text-slate-600 hover:text-red-500"
              onClick={() => setOpen(false)}
            >
              ✕
            </button>
          </div>
        </div>
      )}
      <button
        className="fixed bottom-6 right-6 bg-blue-600 text-white p-4 rounded-full shadow-lg z-50 hover:bg-blue-700"
        onClick={() => setOpen(true)}
      >
        💬
      </button>
    </>
  );
}
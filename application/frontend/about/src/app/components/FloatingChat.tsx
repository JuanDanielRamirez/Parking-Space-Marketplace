//FloatingChat.tsx
"use client";
import React, { useState } from "react";
import { MessageCircle, X } from "lucide-react"; 
import ChatBox from "./ChatBox";

export default function FloatingChat() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Floating button */}
      {!open && (
        <button
          className="fixed bottom-6 right-6 z-50 bg-blue-600 text-white rounded-full p-4 shadow-xl hover:bg-blue-700 transition"
          onClick={() => setOpen(true)}
          aria-label="Open chat"
        >
          <MessageCircle size={28} />
        </button>
      )}
      {/* Chat Drawer */}
      {open && (
        <div className="fixed bottom-6 right-6 z-50 w-full max-w-sm sm:max-w-md md:max-w-lg bg-white rounded-2xl shadow-2xl flex flex-col"
             style={{ minHeight: 400, maxHeight: "70vh" }}>
          <div className="flex justify-between items-center p-2 border-b bg-blue-600 rounded-t-2xl">
            <span className="text-white font-semibold">Chat</span>
            <button onClick={() => setOpen(false)} className="text-white"><X size={24} /></button>
          </div>
          <div className="flex-1 flex flex-col h-full">
            {/* Set these props as appropriate for your context */}
            <ChatBox
              recipientId={"admin-user-id"}  
              wsRoomId={"global-support"}    
            />
          </div>
        </div>
      )}
    </>
  );
}

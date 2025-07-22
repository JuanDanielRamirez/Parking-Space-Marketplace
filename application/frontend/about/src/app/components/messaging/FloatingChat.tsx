//FloatingChat.tsx
"use client";
import React, { useState } from "react";
import { MessageCircle, X, User2, Headset } from "lucide-react";
import ChatBox from "./ChatBox";
import { useAuth } from "../../context/AuthContext";
import { useUserStatus } from "./status";

const SUPPORT_USER_ID = "admin-user-id";


function sortedIds(id1: string, id2: string) {
  return [id1, id2].sort().join("-");
}

type ChatMode = "support" | "user";

const demoUsers = [
  { user_id: "user-1", name: "John Owner" },
  { user_id: "user-2", name: "Jane Renter" },
];


export default function FloatingChat() {

  const { user } = useAuth();


  const [open, setOpen] = useState(false);
  const [chatMode, setChatMode] = useState<ChatMode>("support");
  const [selectedUser, setSelectedUser] = useState(demoUsers[0].user_id);

  if (!user) return null;

const otherUserIds = demoUsers.filter(u => u.user_id !== user?.user_id).map(u => u.user_id);
const status = useUserStatus([user.user_id, ...otherUserIds]);

  let recipientId: string;
  let wsRoomId: string;

  if (chatMode === "support") {
    recipientId = SUPPORT_USER_ID;
    wsRoomId = `support-${user?.user_id}`;
  } else {
    recipientId = selectedUser;
    wsRoomId = `userchat-${sortedIds(user?.user_id ?? "", selectedUser)}`;
  }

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
            <span className="text-white font-semibold flex items-center gap-2">
              {chatMode === "support" ? <Headset size={18}/> : <User2 size={18}/>}
              {chatMode === "support" ? "Support" : "User Chat"}
            </span>
            <div className="flex gap-2">
              <button
                onClick={() => setChatMode(chatMode === "support" ? "user" : "support")}
                className="text-white bg-blue-700 px-2 py-1 rounded hover:bg-blue-900"
              >
                {chatMode === "support" ? "User Chat" : "Support"}
              </button>
              <button onClick={() => setOpen(false)} className="text-white"><X size={24} /></button>
            </div>
          </div>

          {/* If user chat, show user selector */}
          {chatMode === "user" && (
            <div className="p-2 bg-slate-100 border-b">
              <select
                value={selectedUser}
                onChange={e => setSelectedUser(e.target.value)}
                className="p-2 rounded border"
              >
                {demoUsers
                  .filter(u => u.user_id !== user?.user_id)
                  .map(u => (
                    <option value={u.user_id} key={u.user_id}>
                      {u.name}
                    </option>
                  ))}
              </select>
            </div>
          )}

          <div className="flex-1 flex flex-col h-full">
            <ChatBox
              recipientId={recipientId}
              wsRoomId={wsRoomId}
            />
          </div>
        </div>
      )}
    </>
  );
}

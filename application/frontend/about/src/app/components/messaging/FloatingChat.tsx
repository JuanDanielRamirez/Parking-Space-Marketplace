//FloatingChat.tsx 

"use client";
import React, { useState } from "react";
import { ChatBubbleLeftRightIcon, XMarkIcon, ArrowUturnLeftIcon } from "@heroicons/react/24/solid";
import { useAuth } from "../../context/AuthContext";
import { useChatUsers } from "./useChatUsers";
import ChatBox from "./ChatBox"; 

const SUPPORT_USER_ID = "cabc6c5-9ed0-42d5-b77a-a8d16ac414a2";

type ChatUser = {
  user_id: string;
  first_name: string;
  last_name?: string;
};

function safeRoomId(...ids: string[]) {
  return ids.sort().join("-");
}

export default function FloatingChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<ChatUser | null>(null);
  const { user } = useAuth();
  const { users: availableUsers, loading: usersLoading } = useChatUsers();

  const renderChatSelection = () => (
    <div className="p-4">
      <h3 className="text-lg font-bold text-center mb-4">Start a Conversation</h3>
      <button
        onClick={() => setSelectedUser({ user_id: SUPPORT_USER_ID, first_name: "Support" })}
        className="w-full bg-blue-500 text-white p-2 rounded-md mb-2 hover:bg-blue-600"
      >
        Chat with Support
      </button>
      <div className="my-2 text-center text-gray-500">or</div>
      <h4 className="font-semibold mb-2">Chat with another user:</h4>
      {usersLoading ? (
        <p className="text-center text-gray-500">Loading users...</p>
      ) : (
        <ul className="max-h-64 overflow-y-auto border rounded-md">
          {availableUsers.map(u => (
            <li
              key={u.user_id}
              onClick={() => setSelectedUser(u)}
              className="p-2 hover:bg-gray-100 cursor-pointer border-b last:border-b-0"
            >
              {u.first_name} {u.last_name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );

  const renderChatBox = () => {
    if (!user || !selectedUser) return null;
    const wsRoomId = safeRoomId(user.user_id, selectedUser.user_id);

    return (
      <div className="flex flex-col h-full">
        <div className="p-2 border-b flex items-center bg-gray-50">
          <button onClick={() => setSelectedUser(null)} className="mr-2 p-1 rounded-full hover:bg-gray-200">
            <ArrowUturnLeftIcon className="h-5 w-5" />
          </button>
          <h3 className="font-bold text-gray-800">{selectedUser.first_name}</h3>
        </div>
        {/* All chat logic is now delegated to the ChatBox component */}
        <ChatBox recipientId={selectedUser.user_id} wsRoomId={wsRoomId} />
      </div>
    );
  };

  if (!user) return null;

  return (
    <>
      <div className="fixed bottom-5 right-5 z-50">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="bg-blue-600 text-white rounded-full p-4 shadow-lg hover:bg-blue-700 transition-transform transform hover:scale-110"
        >
          {isOpen ? <XMarkIcon className="h-8 w-8" /> : <ChatBubbleLeftRightIcon className="h-8 w-8" />}
        </button>
      </div>
      {isOpen && (
        <div className="fixed bottom-24 right-5 w-96 h-[32rem] bg-white rounded-lg shadow-2xl z-50 flex flex-col overflow-hidden">
          {selectedUser ? renderChatBox() : renderChatSelection()}
        </div>
      )}
    </>
  );
}

//FloatingChat.tsx this file is used to display a floating chat interface in the application

"use client";
import React, { useState, useEffect } from "react";
import { ChatBubbleLeftRightIcon, XMarkIcon, PaperAirplaneIcon, ArrowUturnLeftIcon } from "@heroicons/react/24/solid";
import { useAuth } from "../../context/AuthContext";
import { useAPI } from "../../context/useAPI";
import { useWebSocket } from "../hooks/useWebSocket";
import { useChatUsers } from "./useChatUsers"; 

const SUPPORT_USER_ID = "cabc6c5-9ed0-42d5-b77a-a8d16ac414a2";
type ChatMode = "support" | "user";

function safeRoomId(...ids: string[]) {
  return ids.sort().join("-");
}

interface Message {
  id: string;
  sender: { user_id: string; first_name: string };
  recipient: { user_id: string; first_name: string };
  content: string;
  timestamp: string;
  is_read: boolean;
}

export default function FloatingChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [wsUrl, setWsUrl] = useState<string | undefined>(undefined);

  const { user, accessToken } = useAuth();
  const { get, post } = useAPI();
  const { users: availableUsers, loading: usersLoading } = useChatUsers(); 

  const handleNewMessage = (data: any) => {
    if (data.type === "chat.message") {
      setMessages(prev => [...prev, data.message]);
    }
  };

  const sendOverSocket = useWebSocket(wsUrl, handleNewMessage);

  useEffect(() => {
    if (!selectedUser || !user) return;

    const recipientId = selectedUser.user_id;
    const roomId = safeRoomId(user.user_id, recipientId);
    const socketUrl = `${process.env.NEXT_PUBLIC_WS_BASE_URL}/api/ws/chat/${roomId}/?token=${accessToken}`;
    setWsUrl(socketUrl);

    get(`/messages/?recipient=${recipientId}`)
      .then(res => setMessages(res.data))
      .catch(err => console.error("Failed to fetch messages:", err));
  }, [selectedUser, user, accessToken, get]);

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !user || !selectedUser) return;

    const payload = {
      recipient: selectedUser.user_id,
      content: newMessage,
    };

    try {
      const res = await post("/messages/", payload);
      setNewMessage("");
    } catch (error) {
      console.error("Failed to send message:", error);
    }
  };

  const selectChat = (targetUser: any) => {
    setSelectedUser(targetUser);
  };

  const renderChatSelection = () => (
    <div className="p-4">
      <h3 className="text-lg font-bold text-center mb-4">Start a Conversation</h3>
      <button
        onClick={() => selectChat({ user_id: SUPPORT_USER_ID, first_name: "Support" })}
        className="w-full bg-blue-500 text-white p-2 rounded-md mb-2 hover:bg-blue-600"
      >
        Chat with Support
      </button>
      <div className="my-2 text-center text-gray-500">or</div>
      <h4 className="font-semibold mb-2">Chat with another user:</h4>
      {usersLoading ? (
        <p className="text-center text-gray-500">Loading users...</p>
      ) : (
        <ul className="max-h-48 overflow-y-auto border rounded-md">
          {availableUsers.map(u => (
            <li
              key={u.user_id}
              onClick={() => selectChat(u)}
              className="p-2 hover:bg-gray-100 cursor-pointer border-b last:border-b-0"
            >
              {u.first_name} {u.last_name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );

  const renderChatBox = () => (
    <div className="flex flex-col h-full">
      <div className="p-2 border-b flex items-center bg-gray-50">
        <button onClick={() => setSelectedUser(null)} className="mr-2 p-1 rounded-full hover:bg-gray-200">
          <ArrowUturnLeftIcon className="h-5 w-5" />
        </button>
        <h3 className="font-bold text-gray-800">{selectedUser?.first_name}</h3>
      </div>
      <div className="flex-1 p-4 overflow-y-auto bg-gray-100">
        {messages.map(msg => (
          <div
            key={msg.id}
            className={`mb-2 flex ${msg.sender.user_id === user?.user_id ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-xs p-2 rounded-lg ${
                msg.sender.user_id === user?.user_id ? "bg-blue-500 text-white" : "bg-white text-gray-800 shadow-sm"
              }`}
            >
              {msg.content}
            </div>
          </div>
        ))}
      </div>
      <div className="p-2 border-t flex bg-white">
        <input
          type="text"
          value={newMessage}
          onChange={e => setNewMessage(e.target.value)}
          onKeyPress={e => e.key === "Enter" && handleSendMessage()}
          className="flex-1 p-2 border rounded-l-md focus:ring-blue-500 focus:border-blue-500"
          placeholder="Type a message..."
        />
        <button
          onClick={handleSendMessage}
          className="bg-blue-500 text-white p-2 rounded-r-md hover:bg-blue-600 disabled:bg-blue-300"
          disabled={!newMessage.trim()}
        >
          <PaperAirplaneIcon className="h-5 w-5" />
        </button>
      </div>
    </div>
  );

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


// "use client";
// import React, { useState, useEffect } from "react";
// import { MessageCircle, X, User2, Headset } from "lucide-react";
// import ChatBox from "./ChatBox"; // ChatBox component for handling chat messages
// import { useAuth } from "../../context/AuthContext";
// // import { useUserStatus } from "./status";
// import { useChatUsers } from "./useChatUsers"; // Custom hook to fetch chat users

// const SUPPORT_USER_ID = "admin-user-id";
// type ChatMode = "support" | "user";

// function safeRoomId(...ids: string[]) {
//   return ids.map(id => id.replace(/[^a-zA-Z0-9_\-]/g, "")).join("-");
// }

// export default function FloatingChat() {
//   const { user } = useAuth();
//   const { users, loading } = useChatUsers();

//   const [open, setOpen] = useState(false);
//   const [chatMode, setChatMode] = useState<ChatMode>("support");
//   const [selectedUser, setSelectedUser] = useState<string>("");

//   useEffect(() => {
//     if (users.length > 0 && !selectedUser) setSelectedUser(users[0].user_id);
//   }, [users, selectedUser]);

//   const otherUserIds = users.map(u => u.user_id);
//   // const status = useUserStatus(user ? [user.user_id, ...otherUserIds] : []);

//   if (!user || loading || !selectedUser) return null;

//   let recipientId: string;
//   let wsRoomId: string;

// if (chatMode === "support") {
//   recipientId = SUPPORT_USER_ID;
//   wsRoomId = safeRoomId("support", user.user_id);
// } else {
//   recipientId = selectedUser;
//   wsRoomId = safeRoomId("userchat", user.user_id, selectedUser);
// }

// return (
//     <>
//       {/* Floating button */}
//       {!open && (
//         <button
//           className="fixed bottom-6 right-6 z-50 bg-blue-600 text-white rounded-full p-4 shadow-xl hover:bg-blue-700 transition"
//           onClick={() => setOpen(true)}
//           aria-label="Open chat"
//         >
//           <MessageCircle size={28} />
//         </button>
//       )}
//       {open && (
//         <div className="fixed bottom-6 right-6 z-50 w-full max-w-sm sm:max-w-md md:max-w-lg bg-white rounded-2xl shadow-2xl flex flex-col"
//           style={{ minHeight: 400, maxHeight: "70vh" }}>
//           <div className="flex justify-between items-center p-2 border-b bg-blue-600 rounded-t-2xl">
//             <span className="text-white font-semibold flex items-center gap-2">
//               {chatMode === "support" ? <Headset size={18}/> : <User2 size={18}/>}
//               {chatMode === "support" ? "Support" : "User Chat"}
//             </span>
//             <div className="flex gap-2">
//               <button
//                 onClick={() => setChatMode(chatMode === "support" ? "user" : "support")}
//                 className="text-white bg-blue-700 px-2 py-1 rounded hover:bg-blue-900"
//               >
//                 {chatMode === "support" ? "User Chat" : "Support"}
//               </button>
//               <button onClick={() => setOpen(false)} className="text-white"><X size={24} /></button>
//             </div>
//           </div>
//           {chatMode === "user" && (
//             <div className="p-2 bg-slate-100 border-b">
//               <select
//                 value={selectedUser}
//                 onChange={e => setSelectedUser(e.target.value)}
//                 className="p-2 rounded border"
//               >
//                 {users.map(u => (
//                   <option value={u.user_id} key={u.user_id}>
//                     {u.first_name} {u.last_name || u.email}
//                   </option>
//                 ))}
//               </select>
//             </div>
//           )}
//           <div className="flex-1 flex flex-col h-full">
//             <ChatBox
//               recipientId={recipientId}
//               wsRoomId={wsRoomId}
//             />
//           </div>
//         </div>
//       )}
//     </>
//   );
// }

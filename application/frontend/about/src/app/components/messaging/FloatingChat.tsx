//FloatingChat.tsx
//FIX FLOATING CHAT POSITION
"use client";
import React, { useState, useEffect } from "react";
import { MessageCircle, X, User2, Headset } from "lucide-react";
import ChatBox from "./ChatBox"; // ChatBox component for handling chat messages
import { useAuth } from "../../context/AuthContext";
// import { useUserStatus } from "./status";
import { useChatUsers } from "./useChatUsers"; // Custom hook to fetch chat users

const SUPPORT_USER_ID = "admin-user-id";
type ChatMode = "support" | "user";

function safeRoomId(...ids: string[]) {
  return ids.map((id) => id.replace(/[^a-zA-Z0-9_\-]/g, "")).join("-");
}

export default function FloatingChat() {
  const { user } = useAuth();
  const { users, loading } = useChatUsers();

  const [open, setOpen] = useState(false);
  const [chatMode, setChatMode] = useState<ChatMode>("support");
  const [selectedUser, setSelectedUser] = useState<string>("");

  useEffect(() => {
    if (users.length > 0 && !selectedUser) setSelectedUser(users[0].user_id);
  }, [users, selectedUser]);

  const otherUserIds = users.map((u) => u.user_id);
  // const status = useUserStatus(user ? [user.user_id, ...otherUserIds] : []);

  if (!user || loading || !selectedUser) return null;

  let recipientId: string;
  let wsRoomId: string;

  if (chatMode === "support") {
    recipientId = SUPPORT_USER_ID;
    wsRoomId = safeRoomId("support", user.user_id);
  } else {
    recipientId = selectedUser;
    wsRoomId = safeRoomId("userchat", user.user_id, selectedUser);
  }

  const handlingAdminAction = async () => {
    try {
      const res = await fetch("/api/admin-actions/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user_id: selectedUser,
          action: "block_and_cancel",
          reason: "Inappropriate messages",
        }),
      });

      if (res.ok) {
        alert("user is blocked and the reservation canceled.");
      } else {
        alert(`Failed with status: ${res.status}`);
      }
    } catch (error) {
      console.error("Error:", error);
      alert("something went wrong.");
    }
  };

  return (
    <>
      {/* Floating button */}
      {!open && (
        <button

           className="fixed bottom-6 left-6 z-50 bg-gradient-to-r from-purple-600 via-purple-500 to-blue-600 text-white rounded-full p-4 shadow-2xl hover:shadow-purple-500/25 hover:scale-110 transition-all duration-300 transform border-2 border-purple-100 hover:border-purple-300"

          onClick={() => setOpen(true)}
          aria-label="Open chat"
        >
          <MessageCircle size={28} />

           <div className="absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-pink-500 rounded-full w-4 h-4 flex items-center justify-center border border-white shadow-lg">

            <span className="text-xs text-white font-bold">1</span>
            

          </div>

        </button>
      )}
      {open && (
        <div

            className="fixed bottom-6 left-6 z-50 w-full max-w-sm sm:max-w-md md:max-w-lg bg-gradient-to-br from-white via-purple-50/30 to-blue-50/30 rounded-3xl shadow-2xl flex flex-col border border-purple-200/50 backdrop-blur-xl overflow-hidden"


          style={{ minHeight: 400, maxHeight: "70vh", maxWidth: "400px" }}
        >
          
           <div className="flex justify-between items-center p-4 bg-gradient-to-r from-purple-600 via-purple-500 to-blue-600 text-white rounded-t-3xl">

            <span className="font-bold text-lg flex items-center gap-3">


              {chatMode === "support" ? (

                 <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">

                   <Headset size={18} />
                  
                </div>
              ) : (
                 <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">

                   <User2 size={18} />
                </div>
              )}

              {chatMode === "support" ? "Support Chat" : "User Chat"}
            </span>

             <div className="flex gap-2 items-center">
              <button
                onClick={() =>
                  setChatMode(chatMode === "support" ? "user" : "support")
                }

                 className="text-white bg-white/20 px-3 py-2 rounded-xl hover:bg-white/30 transition-all duration-200 font-medium text-sm"
              >
                {chatMode === "support" ? "User Chat" : "Support"}
              </button>
              <button 

                onClick={() => setOpen(false)} 

                 className="text-white p-2 rounded-full hover:bg-white/20 transition-all duration-200"

                  aria-label="Close chat"
              >

                <X size={20} />

              </button>
            </div>
          </div>
          
          
          {chatMode === "user" && (

             <div className="p-4 bg-gradient-to-r from-slate-50 to-purple-50/50 border-b border-purple-200/50">


              <select
                value={selectedUser}
                onChange={(e) => setSelectedUser(e.target.value)}

                 className="w-full p-3 bg-white border-2 border-purple-200/50 rounded-2xl text-slate-700 focus:outline-none focus:border-purple-400 focus:ring-4 focus:ring-purple-400/20 transition-all duration-300 font-medium"

              >
                {users.map((u) => (
                  <option value={u.user_id} key={u.user_id}>
                    {u.first_name} {u.last_name || u.email}
                  </option>
                ))}
              </select>
            </div>
          )}
          
          
          <div className="flex-1 flex flex-col h-full overflow-hidden">

            

            {chatMode === "user" && (

              <div className="p-4 bg-gradient-to-r from-red-50 to-pink-50/50 border-b border-red-200/50">

                <button

                  className="w-full p-3 bg-gradient-to-r from-red-600 to-pink-600 text-white rounded-2xl hover:from-red-700 hover:to-pink-700 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:scale-[1.02]"

                  onClick={handlingAdminAction}

                >

                   Block and Report User

                </button>

              </div>

            )}
            
            
            <div className="flex-1 overflow-hidden">

               <ChatBox recipientId={recipientId} wsRoomId={wsRoomId} />

             </div>
          </div>
        </div>
      )}
    </>
  );
}

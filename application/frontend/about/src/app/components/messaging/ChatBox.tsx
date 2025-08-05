"use client";
import React, { useEffect, useState, useRef, useCallback } from "react";
import { useAPI } from "../../context/useAPI"; // API connection for making requests
import { useAuth } from "../../context/AuthContext";
import { useWebSocket } from "../hooks/useWebSocket"; // Custom hook for WebSocket connection
import { Paperclip, Send, Smile, Image as ImageIcon } from "lucide-react";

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


 const WS_BASE = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/^http/, "ws");

export default function ChatBox({
  recipientId,
  bookingId,
  wsRoomId,
}: ChatBoxProps) {
  const { user, accessToken } = useAuth();
  const { get, post } = useAPI();
  const token = accessToken || localStorage.getItem("access_token");
  const wsUrl = `${WS_BASE}/ws/chat/${wsRoomId}/?token=${token}`;
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [typingUser, setTypingUser] = useState<string | null>(null);
  const typingTimeout = useRef<NodeJS.Timeout | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const [isSending, setIsSending] = useState(false);

  //add another useeffect
  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const res = await get(
          `/messages/?recipient=${recipientId}${bookingId ? `&booking=${bookingId}` : ""}`,
        );
        if (res && res.data) {
          setMessages(res.data);
        }
      } catch (error) {
        console.error("Failed to fetch messages:", error);
      }
    };

    // Call the async function
    fetchMessages();
  }, [get, recipientId, bookingId]);

  const handleWebSocketMessage = useCallback(
    (msg: any) => {
      if (msg.type === "typing" && msg.user_id !== user?.user_id) {
        setTypingUser(msg.username || "Someone");
        if (typingTimeout.current) clearTimeout(typingTimeout.current);
        typingTimeout.current = setTimeout(() => setTypingUser(null), 2000);
      } else if (msg.message_id) {
        setMessages((prev) => [...prev, msg]);
      }
    },
    [user?.user_id],
  );

  const wsSend = useWebSocket(wsUrl, handleWebSocketMessage);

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
      reader.onload = (e) => setFilePreview(e.target?.result as string);
      reader.readAsDataURL(file);
    } else {
      setFilePreview(null);
    }
  }, [file]);

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim() && !file) return;

    setIsSending(true);

     try {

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

      if (res && res.data && wsSend) {
        wsSend({ ...res.data, sender_email: user?.email });
      }

      setInput("");

       setFile(null);

      setFilePreview(null);

     } catch (error) {

      console.error("Failed to send message:", error);
    } finally {

      setIsSending(false);
    }
  };

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
    wsSend({ type: "typing" });
  };

  return (

     <div className="flex flex-col h-full w-full bg-transparent">
      

       <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-gradient-to-b from-slate-50/50 to-white/50">

        {messages.length === 0 ? (

          <div className="flex items-center justify-center h-full">

            <div className="text-center text-slate-500">

               <div className="w-20 h-20 bg-gradient-to-br from-purple-100 to-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">

                <svg className="w-10 h-10 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">

                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />

                 </svg>
              </div>

              <p className="text-xl font-semibold text-slate-700 mb-2">No messages yet</p>


               <p className="text-slate-500">Start a conversation to connect!</p>
            </div>
          </div>
        ) : (
          messages.map((msg, i) => (

            <div
              key={msg.message_id || i}

              className={`flex ${msg.sender === user?.user_id ? "justify-end" : "justify-start"} animate-fade-in`}
            >
              <div
                className={`

                  relative px-6 py-4 rounded-3xl shadow-lg max-w-xs lg:max-w-md
                  transform transition-all duration-300 hover:scale-105

                  ${
                    msg.sender === user?.user_id

                      ? "bg-gradient-to-r from-purple-600 via-purple-500 to-blue-600 text-white shadow-purple-500/25"

                      : "bg-white text-slate-800 border border-purple-200/50 shadow-slate-200/50"
                  }
                `}
              >
                
                <div className={`

                  absolute top-4 w-3 h-3 transform rotate-45
                  ${msg.sender === user?.user_id 

                    ? 'right-[-6px] bg-gradient-to-r from-purple-600 to-blue-600' 

                     : 'left-[-6px] bg-white border-l border-b border-purple-200/50'
                  }
                `}></div>
                
                <p className="text-sm leading-relaxed font-medium">{msg.content}</p>
                
                {msg.file_url && (
                  <div className={`mt-3 p-3 rounded-2xl ${msg.sender === user?.user_id ? 'bg-white/20' : 'bg-purple-50/50'}`}>
                    <a

                      href={msg.file_url}
                      target="_blank"

                      rel="noopener noreferrer"

                      className={`flex items-center text-sm font-medium transition-all duration-200 hover:scale-105 ${

                        msg.sender === user?.user_id ? 'text-purple-100 hover:text-white' : 'text-purple-600 hover:text-purple-700'
                      }`}
                    >
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">

                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />

                       </svg>

                      View Attachment
                    </a>
                  </div>
                )}
                
                <div className={`text-xs mt-3 font-medium ${

                  msg.sender === user?.user_id ? 'text-purple-100' : 'text-slate-500'
                }`}>

                  {new Date(msg.sent_at).toLocaleTimeString([], {
                    hour: "2-digit",

                    minute: "2-digit",
                  })}

                </div>
               </div>
            </div>
          ))
        )}
        
        {typingUser && (

          <div className="flex justify-start animate-fade-in">

            <div className="bg-white text-slate-800 px-6 py-4 rounded-3xl border border-purple-200/50 shadow-lg">
              <div className="flex items-center space-x-3">

                 <div className="flex space-x-1">

                   <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"></div>

                  <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>

                  <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                </div>
                <span className="text-sm font-medium text-slate-600">{typingUser} is typing...</span>

              </div>
            </div>
            
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      

      <div className="p-4 bg-white/80 backdrop-blur-sm border-t border-purple-200/50">

        <form className="flex items-center space-x-3" onSubmit={handleSend}>
          
          <label className="cursor-pointer flex items-center justify-center w-12 h-12 bg-gradient-to-r from-purple-600 via-purple-500 to-blue-600 rounded-2xl hover:from-purple-700 hover:via-purple-600 hover:to-blue-700 transition-all duration-200 hover:scale-110 shadow-lg hover:shadow-xl">

            <Paperclip className="w-5 h-5 text-white" />

            <input

              type="file"

              className="hidden"

              onChange={(e) => setFile(e.target.files?.[0] || null)}
            />
          </label>

         

          <div className="flex-1 relative">

             <input
               type="text"

              placeholder="Type your message..."

              className="w-full px-4 py-3 bg-gradient-to-r from-slate-50 to-purple-50/50 border-2 border-purple-200/50 rounded-2xl text-slate-900 placeholder-slate-500 focus:outline-none focus:border-purple-400 focus:ring-4 focus:ring-purple-400/20 transition-all duration-300 font-medium"

              value={input}
              onChange={handleInput}
            />
            
            <button
              type="button"

               className="absolute right-3 top-1/2 transform -translate-y-1/2 p-2 text-slate-400 hover:text-purple-600 transition-colors duration-200"

            >
              <Smile className="w-5 h-5" />
            </button>
          </div>

          
          <button

            type="submit"
            disabled={(!input.trim() && !file) || isSending}
            className={`

              w-12 h-12 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-110 shadow-lg hover:shadow-xl
              ${(!input.trim() && !file) || isSending

                ? 'bg-slate-300 text-slate-500 cursor-not-allowed'

                 : 'bg-gradient-to-r from-purple-600 via-purple-500 to-blue-600 text-white hover:from-purple-700 hover:via-purple-600 hover:to-blue-700'
              }
            `}
          >
            {isSending ? (
              <div className="flex items-center justify-center">

                 <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              </div>
            ) : (

                <Send className="w-5 h-5" />
            )}
          </button>
        </form>

        
        {filePreview && (

          <div className="mt-4 p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl border border-purple-200/50">
            <div className="flex items-center justify-between mb-2">

              <span className="text-sm font-medium text-slate-700">File Preview</span>
              <button
                onClick={() => {
                  setFile(null);
                  setFilePreview(null);
                }}
                
                 className="text-slate-400 hover:text-red-500 transition-colors duration-200"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>

              </button>

            </div>

            <img

              src={filePreview}

               alt="Preview"

                className="max-w-full max-h-32 rounded-lg shadow-md"

            />
          </div>

        )}
       </div>
    </div>
  );
}


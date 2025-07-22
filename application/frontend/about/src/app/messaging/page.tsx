//messaging/page.tsx  populate chat client with user data
"use client";
import ChatClient from "../components/ChatClient";
import { useAuth } from "../context/AuthContext";
import { useSearchParams } from "next/navigation";

export default function ChatPage() {
  const { user } = useAuth();
  return (
    <div className="min-h-screen flex items-center justify-center">
      <ChatClient roomName="support" user={user} />
    </div>
  );
}
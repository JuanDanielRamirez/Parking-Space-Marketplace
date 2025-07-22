//messaging/page.tsx  populate chat client with user data
"use client";
import ChatClient from "../components/ChatClient";
import { useAuth } from "../context/AuthContext";
import { useSearchParams } from "next/navigation";

export default function ChatPage() {
  const { user } = useAuth();
  const searchParams = useSearchParams();
  const other_user_id = searchParams.get("other_user_id");

  if (!other_user_id) {
    return <div>Select a user to chat with.</div>;
  }

  if (!user) {
    return <div>Loading...</div>;
  }

  const roomName = `${user.user_id}_${other_user_id}`;
  return (
    <div className="max-w-lg mx-auto mt-8">
      <ChatClient roomName={roomName} user={user} />
    </div>
  );
}
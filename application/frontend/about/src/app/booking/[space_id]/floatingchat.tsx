//page.tsx
"use client";
import { useParams } from "next/navigation";
import { useAuth } from "../../context/AuthContext";
import ChatClient from "../../components/ChatClient";

export default function BookingChatPage() {
  const { user } = useAuth();
  const params = useParams();
  const bookingId = params.booking_id as string;

  return (
    <div className="min-h-screen flex items-center justify-center">
      <ChatClient roomName={bookingId} user={user} />
    </div>
  );
}
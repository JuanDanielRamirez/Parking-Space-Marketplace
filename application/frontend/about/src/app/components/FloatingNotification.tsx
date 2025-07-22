//FloatingNotification.tsx
"use client";
import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import axios from "axios";
const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000/api";

type Notification = {
  notification_id: string;
  type: string;
  content: string;
  is_read: boolean;
  sent_at: string;
};

export default function FloatingNotification() {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const { user, accessToken } = useAuth();

  // Poll notifications (or use WebSocket for advanced)
  useEffect(() => {
    if (!user || !accessToken) return;
    const fetchNotifications = async () => {
      const res = await axios.get(`${API_BASE}/notifications/`, {
        headers: { Authorization: `Bearer ${accessToken}` }
      });
      setNotifications(res.data);
    };
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 15000); // Poll every 15s
    return () => clearInterval(interval);
  }, [user, accessToken]);

  if (!user) return null;

  const unread = notifications.filter(n => !n.is_read).length;

  return (
    <>
      {/* Floating Notification Button */}
      <button
        aria-label="Show notifications"
        onClick={() => setOpen(o => !o)}
        className="fixed bottom-44 right-6 z-50 bg-purple-600 text-white p-4 rounded-full shadow-xl hover:bg-purple-700 transition-colors"
        style={{ boxShadow: "0 8px 32px rgba(109,40,217,0.16)" }}
      >
        🔔
        {unread > 0 && (
          <span className="absolute top-1 right-1 bg-red-500 text-xs text-white px-1.5 rounded-full">{unread}</span>
        )}
      </button>
      {open && (
        <div className="fixed bottom-44 right-6 z-50 w-80 max-w-[98vw] h-96 bg-white rounded-2xl shadow-2xl flex flex-col border border-slate-200">
          <div className="p-4 border-b flex justify-between items-center">
            <span className="font-semibold text-slate-900">Notifications</span>
            <button onClick={() => setOpen(false)} className="text-slate-400 hover:text-slate-800">&times;</button>
          </div>
          <div className="flex-1 overflow-y-auto px-4 py-2 space-y-2 bg-slate-50">
            {notifications.length === 0 && (
              <div className="text-slate-400 text-center pt-10">No notifications.</div>
            )}
            {notifications.map(n => (
              <div key={n.notification_id} className={`px-3 py-2 rounded-xl bg-${n.is_read ? "slate-100" : "yellow-50"} text-slate-900 border border-slate-200`}>
                <div className="text-xs opacity-50">{n.type}</div>
                <div>{n.content}</div>
                <div className="text-xs opacity-50 text-right">{new Date(n.sent_at).toLocaleString()}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

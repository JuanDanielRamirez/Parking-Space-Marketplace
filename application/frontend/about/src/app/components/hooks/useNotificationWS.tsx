'use client';
import { useEffect } from "react";

export function useNotificationWS(userId: string, onNotif: (notif: any) => void) {
  useEffect(() => {
    if (!userId) return;
    const token = localStorage.getItem("token");
    let wsUrl = process.env.NEXT_PUBLIC_WS_BASE_URL?.replace(/^http/, "ws") + "/ws/notifications/";
    if (token) wsUrl += `?token=${token}`;
    const ws = new WebSocket(wsUrl);

    ws.onopen = () => {};
    ws.onmessage = (evt) => {
      try {
        const notif = JSON.parse(evt.data);
        onNotif(notif);
      } catch {}
    };
    ws.onerror = (e) => {};
    ws.onclose = () => {};

    return () => ws.close();
  }, [userId, onNotif]);
}


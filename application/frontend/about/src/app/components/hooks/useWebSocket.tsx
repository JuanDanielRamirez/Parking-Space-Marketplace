'use strict';
// useWebSocket.tsx 
import { useEffect, useRef } from "react";
import { useAuth } from "@/app/context/AuthContext";

export function useWebSocket(url: string | undefined, onMessage: (data: any) => void) {
  const ws = useRef<WebSocket | null>(null);
  const { accessToken } = useAuth();

  useEffect(() => {
    if (!url) return;

    const token = accessToken || localStorage.getItem("access_token");
    const socket = new WebSocket(`ws://<your-domain>/api/ws/chat/support-${room_Id}/?token=${accessToken}`);
    if (token) {
      socket.url.searchParams.append("token", token);
    }

    ws.current = socket;
    ws.current.onmessage = (evt) => {
      try {
        onMessage(JSON.parse(evt.data));
       } catch (err) {
        console.error("WebSocket message parse error:", err);
      }
    };

    ws.current.onerror = (err) => {
      console.error("WebSocket error:", err);
    };

    ws.current.onclose = () => {
      console.warn("WebSocket closed");
    };

    return () => ws.current?.close();
  }, [url, accessToken, onMessage]);

  const send = (msg: any) => {
    if (ws.current && ws.current.readyState === WebSocket.OPEN) {
      ws.current.send(JSON.stringify(msg));
    }
  };

  return send;
}
'use strict';
// useWebSocket.tsx
import { useEffect, useRef } from "react";

/**
 * useWebSocket
 * @param url WebSocket URL, or undefined if not ready
 * @param onMessage callback for message events
 * @returns send function to send a message through the socket
 */
export function useWebSocket(
  url: string | undefined,
  onMessage: (data: any) => void
) {
  const ws = useRef<WebSocket | null>(null);

  useEffect(() => {
    if (!url || !url.startsWith("ws")) return; 
    ws.current = new WebSocket(url);

    ws.current.onmessage = (evt) => {
      try {
        onMessage(JSON.parse(evt.data));
      } catch (e) {
        console.error("WebSocket message parse error:", e);
      }
    };

    return () => {
      ws.current?.close();
    };
  }, [url, onMessage]);

  const send = (msg: any) => {
    if (ws.current && ws.current.readyState === 1) {
      ws.current.send(JSON.stringify(msg));
    }
  };
  return send;
}

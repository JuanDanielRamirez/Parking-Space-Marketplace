'use strict';
// useWebSocket.tsx
import { useEffect, useRef } from "react";

export function useWebSocket(url: string, onMessage: (data: any) => void) {
  const ws = useRef<WebSocket | null>(null);

  useEffect(() => {
    ws.current = new WebSocket(url);
    ws.current.onmessage = (evt) => {
      onMessage(JSON.parse(evt.data));
    };
    return () => ws.current?.close();
  }, [url, onMessage]);

  const send = (msg: any) => {
    if (ws.current && ws.current.readyState === 1) {
      ws.current.send(JSON.stringify(msg));
    }
  };
  return send;
}

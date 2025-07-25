'use strict';
// useWebSocket.tsx 
import { useEffect, useRef } from "react";

export function useWebSocket(url: string | undefined, onMessage: (data: any) => void) {
  const ws = useRef<WebSocket | null>(null);

  useEffect(() => {
    if (!url || !(url.startsWith("ws://") || url.startsWith("wss://"))) return; 

    ws.current = new WebSocket(url);

    ws.current.onmessage = (evt) => {
      try {
        onMessage(JSON.parse(evt.data));
      } catch (err) {
      }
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


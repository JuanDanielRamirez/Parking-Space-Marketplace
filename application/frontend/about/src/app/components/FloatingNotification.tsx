//FloatingNotification.tsx
"use client";
import React, { useState, useEffect } from "react";
import NotificationPanel from "./NotificationPanel";

export default function FloatingNotification() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {open && (
        <div className="fixed inset-0 bg-black/40 flex items-end md:items-center justify-end z-50">
          <NotificationPanel />
          <button
            className="absolute top-2 right-2 text-slate-600 hover:text-red-500"
            onClick={() => setOpen(false)}
          >
            ✕
          </button>
        </div>
      )}
      <button
        className="fixed bottom-24 right-6 bg-yellow-400 text-slate-800 p-4 rounded-full shadow-lg z-50 hover:bg-yellow-500"
        onClick={() => setOpen(true)}
      >
        🔔
      </button>
    </>
  );
}
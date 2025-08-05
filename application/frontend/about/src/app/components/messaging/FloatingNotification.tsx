//FloatingNotification.tsx
"use client"; //this file is used to display floating notifications in the application
import React, { useState, useEffect } from "react";
import { useAPI } from "../../context/useAPI"; // API connection for making requests
import { useAuth } from "../../context/AuthContext";
import { BellIcon, XIcon, CheckIcon } from "lucide-react";
import { useNotificationWS } from "../hooks/useNotificationWS"; // Custom hook for WebSocket notifications

export default function FloatingNotification() {
  const { get, post } = useAPI();
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  useNotificationWS(user?.user_id ?? "", (notif) => {
    setNotifications((prev) => [notif, ...prev]);
    
    setIsAnimating(true);

    
     setTimeout(() => setIsAnimating(false), 1000);
  });

  useEffect(() => {
    if (!user) return;
    const fetchNotifications = async () => {
      setLoading(true);
      try {
        const res = await get("/notifications/"); // API connection for fetching notifications
        setNotifications(res.data || []);
      } catch (e) {
      } finally {
        setLoading(false);
      }
    };
    fetchNotifications();

    const interval = setInterval(fetchNotifications, 60000);
    return () => clearInterval(interval);
  }, [get, user]);

  const markRead = async (notification_id: string) => {
    try {
      await post(`/notifications/${notification_id}/mark_read/`); // API connection for marking a notification as read
      setNotifications((prev) =>
        prev.map((n) =>
          n.notification_id === notification_id ? { ...n, is_read: true } : n,
        ),
      );
    } catch (e) {}
  };

  const unreadCount = notifications.filter(n => !n.is_read).length;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Enhanced Notification Button */}
      <button
        aria-label="Open notifications"
        onClick={() => setOpen(!open)}
        className={`

           relative group bg-gradient-to-r from-purple-600 via-purple-500 to-blue-600 shadow-2xl rounded-full p-4 border-2 border-purple-100 

          hover:border-purple-300 hover:shadow-purple-500/25 hover:shadow-2xl 

          
          transition-all duration-300 ease-out transform hover:scale-110 hover:-translate-y-1

           ${isAnimating ? 'animate-pulse ring-4 ring-purple-400/50' : ''}

          ${open ? 'bg-gradient-to-r from-purple-600 via-purple-500 to-blue-600 border-purple-400' : ''}

        `}
      >
        
        <BellIcon className={`

          w-7 h-7 transition-all duration-300 ease-out text-white

           ${isAnimating ? 'animate-bounce' : ''}

        `} />
        
        
         {unreadCount > 0 && (

          <span className={`

            absolute -top-2 -right-2 bg-gradient-to-r from-red-500 to-pink-500 

            text-white text-xs font-bold rounded-full min-w-[20px] h-5 

             flex items-center justify-center px-1 border-2 border-white


            shadow-lg animate-pulse

            ${unreadCount > 9 ? 'text-[10px]' : 'text-xs'}

          `}>

            {unreadCount > 99 ? '99+' : unreadCount}
           </span>
        )}
        
        

        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-400/20 to-blue-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>


      </button>

      
      {open && (
        <div className="mt-4 w-96 max-w-sm bg-gradient-to-br from-white via-purple-50/30 to-blue-50/30 backdrop-blur-xl border border-purple-200/50 shadow-2xl rounded-3xl overflow-hidden animate-fadeIn">

          
          <div className="bg-gradient-to-r from-purple-600 via-purple-500 to-blue-600 p-4 text-white">

            <div className="flex justify-between items-center">

              <div className="flex items-center space-x-2">

                <BellIcon className="w-5 h-5" />

                <span className="font-bold text-lg">Notifications</span>

                {unreadCount > 0 && (

                   <span className="bg-white/20 text-white text-xs font-bold rounded-full px-2 py-1">

                    {unreadCount} new

                  </span>
                )}

              </div>
              <button 

                onClick={() => setOpen(false)} 

                 aria-label="Close"
                 
                className="p-1 rounded-full hover:bg-white/20 transition-colors duration-200"

              >
                <XIcon className="w-5 h-5" />

              </button>
            </div>
          </div>

          
          <div className="max-h-96 overflow-y-auto">
            {loading ? (

              <div className="flex items-center justify-center py-12">
                <div className="flex space-x-2">

                  <div className="w-3 h-3 bg-purple-500 rounded-full animate-bounce"></div>

                   <div className="w-3 h-3 bg-purple-500 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>


                  <div className="w-3 h-3 bg-purple-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                </div>

              </div>

            ) : notifications.length === 0 ? (

              <div className="text-center py-12">

                <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                   <BellIcon className="w-8 h-8 text-purple-400" />
                </div>

                 <p className="text-slate-500 font-medium">No notifications yet</p>

                <p className="text-slate-400 text-sm">We'll notify you when something happens!</p>
              </div>
            ) : (

              <div className="p-2">

                {notifications.map((notif, index) => (
                  <div

                    key={notif.notification_id}

                     onClick={() => !notif.is_read && markRead(notif.notification_id)}

                    className={`

                      group relative p-4 rounded-2xl cursor-pointer transition-all duration-300 ease-out

                       hover:shadow-lg hover:scale-[1.02] mb-2

                        ${notif.is_read 

                        ? 'bg-slate-50/80 hover:bg-slate-100/80' 

                         : 'bg-gradient-to-r from-purple-50/80 to-blue-50/80 hover:from-purple-100/80 hover:to-blue-100/80 border-l-4 border-purple-500'

                      }

                       ${index === 0 ? 'animate-slideIn' : ''}

                    `}
                  >
                                         {/* Unread indicator */}
                     {!notif.is_read && (
                       <div className="absolute top-4 right-4 w-3 h-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full animate-pulse"></div>
                     )}
                    
                    
                    <div className="pr-8">

                      <div className="text-xs text-slate-500 mb-2 font-medium">
                        {new Date(notif.sent_at).toLocaleString('en-US', {
                          month: 'short',

                           day: 'numeric',

                          hour: '2-digit',

                           minute: '2-digit'
                        })}
                      </div>

                      <div className={`text-slate-700 leading-relaxed ${!notif.is_read ? 'font-semibold' : ''}`}>

                        {notif.content}

                      </div>
                                             <div className="text-xs text-purple-600 font-medium mt-2 uppercase tracking-wide">
                         {notif.type}

                       </div>

                    </div>

                    

                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  </div>
                ))}
              </div>
            )}
          </div>

          
          {notifications.length > 0 && (

            <div className="p-3 bg-gradient-to-r from-slate-50 to-purple-50/30 border-t border-purple-100/50">
              <div className="text-center">

                <span className="text-xs text-slate-500">

                   {notifications.length} notification{notifications.length !== 1 ? 's' : ''}

                </span>

               </div>

            </div>
          )}
        </div>
      )}
    </div>
  );
}

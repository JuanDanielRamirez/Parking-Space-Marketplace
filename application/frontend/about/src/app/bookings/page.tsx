//bookings/page.tsx this file handles the user's bookings, edits, payments, messages, and reviews
"use client"; //FIX REVIEWS BEFORE TUESDAY!!!!!

import { toast } from "react-toastify"; 
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useAPI } from "../context/useAPI"; // API connection for making requests
import { useRouter } from "next/navigation";
import Link from "next/link";

type Booking = {
  booking_id: string;
  space?: any;
  start_time: string;
  end_time: string;
  status: string;
  amount_total: number;
  payment_status?: string;
};

type Message = { id: number; sender: string; text: string; timestamp: string };

export default function BookingsPage() {
  const { user, isLoading } = useAuth();
  const api = useAPI();
  const router = useRouter();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  // Review   FIX REVIEW SUBMISSION
  const [reviewTarget, setReviewTarget] = useState<Booking | null>(null);
  const [reviewText, setReviewText] = useState("");
  const [reviewError, setReviewError] = useState("");
  const [reviewSuccess, setReviewSuccess] = useState("");
  const [rating, setRating] = useState(5);
  const [reviews, setReviews] = useState<Record<string, any[]>>({});

  // Cancel
  const [cancelLoadingId, setCancelLoadingId] = useState<string | null>(null);

  // Messaging
  const [messageTarget, setMessageTarget] = useState<Booking | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [messageLoading, setMessageLoading] = useState(false);

  // Payments
  const [payLoadingId, setPayLoadingId] = useState<string | null>(null);
  const [paymentSuccess, setPaymentSuccess] = useState("");

  useEffect(() => {
    // API connection for redirecting to login if user is not authenticated
    if (!isLoading && !user) router.push("/login");
    async function fetchBookings() {
      setLoading(true);
      try {
        const res = await api.get(`/bookings/`); // Fetch bookings from API
        setBookings(res.data);

        //Fetch reviews here
        const reviewsMap: Record<string, any[]> = {};
        await Promise.all(
          res.data.map(async (b: Booking) => {
            if (b.space?.id) {
              try {
                const revRes = await api.get(
                  '/reviews/?target_type=space&target_id=${b.space.id}',
                );
                  reviewsMap[b.space.id] = revRes.data;
              } catch {
                reviewsMap[b.space.id] = [];
              }
            }
          })
        );
        setReviews(reviewsMap); 
      } catch {
        setBookings([]);
      }
      setLoading(false);
    }
   
    if (user) fetchBookings();
  }, [user, isLoading, router, api]);
  

  // Cancel booking
  async function handleCancel(bookingId: string) {
    setCancelLoadingId(bookingId);
    try {
      await api.delete(`/bookings/${bookingId}/`); // API connection for deleting a booking
      setBookings((b) => b.filter((x) => x.booking_id !== bookingId));
    } catch {
      alert("Failed to cancel booking.");
    }
    setCancelLoadingId(null);
  }

  // Submit review
  const handleReviewSubmit = async (bookingId: string) => {
    if (!reviewText) {
      toast.error("Enter your review");
      return;
    }
      //find booking
      const booking = bookings.find((b: Booking) => b.booking_id === String(bookingId));
      if (!booking) {
        toast.error("Booking not found.");
        return;
      }
      // Logs
      console.log("Review booking object:", booking);
      console.log("Booking.space:", booking.space);

      // //get space id and author id
      // const targetId = booking.space?.id || booking.space?.id;
      // const authorId = user?.user_id;
      // const targetType = "space";

      if (!user) {
        toast.error("You must be logged in to leave a review")
        return;
      }

      let targetId: string | null = null;

      if (!booking.space) {
        toast.error("Missing ID for review");
        return;
      }
      
      targetId = booking.space;

      if (booking.status !== "completed") {
        toast.error("You can only review completed bookings.");
        return;
      }

      // testing
      if (!user?.user_id) {
        toast.error("Missing User ID for review")
        return;
      }

      console.log("Review submit payload:", {
        booking: bookingId,
        target_type: "space",
        target_id: targetId,
        rating,
        comment: reviewText,
        author: user.user_id,

      });

      try {
        await api.post("/reviews/", {
          booking: bookingId,
          target_type: "space",
          target_id: targetId,
          rating,
          comment: reviewText,
        });

       toast.success("Review submitted successfully!");
       setReviewTarget(null);
       setReviewText("");
       setRating(0);
      } catch (error: any) {
        console.error("❌ Full error object:", error);

        if (error.response?.data) {
          console.error("❌ Backend response:", JSON.stringify(error.response.data, null, 2));
        } else if (error.message) {
          console.error("❌ Error message:", error.message);
        } else {
          console.error("❌ Unknown error:", error);
        }

        toast.error("Failed to submit review");
      }
    };
  

  // Fetch messages for a booking
  async function openMessages(b: Booking) {
    setMessageTarget(b);
    setMessageLoading(true);
    try {
      const res = await api.get(`/messages/?booking=${b.booking_id}`); // API connection for fetching messages
      setMessages(res.data);
    } catch {
      setMessages([]);
    }
    setMessageLoading(false);
  }
  async function sendMessage() {
    if (!newMessage.trim() || !messageTarget) return;
    setMessageLoading(true);
    try {
      await api.post(`/messages/`, {
        // API connection for sending a message
        booking: messageTarget.booking_id,
        sender: user?.email,
        text: newMessage,
      });
      // Refresh messages
      const res = await api.get(
        `/messages/?booking=${messageTarget.booking_id}`,
      ); // API connection for fetching messages
      setMessages(res.data);
      setNewMessage("");
    } catch {}
    setMessageLoading(false);
  }

  // Payment
  async function handlePay(bookingId: string) {
    console.log("handlePay called for bookingId:", bookingId);
    setPayLoadingId(bookingId);
    setPaymentSuccess("");
    try {
      console.log(
        "Attempting to post to /payments/ with bookingId:",
        bookingId,
      );
      await api.post(`/payments/`, {
        booking: bookingId,
        user: user?.user_id,
      });
      console.log("Payment API call successful!");
      setPaymentSuccess("Payment successful!");
      setBookings((bks) =>
        bks.map((b) =>
          b.booking_id === bookingId
            ? {
                ...b,
                payment_status: "paid",
                status:
                  new Date() < new Date(b.end_time)
                    ? "active"
                    : "completed",
              }
            : b,
        ),
      );
    } catch (error) {
      console.error("Payment API call failed:", error);
      setPaymentSuccess("Payment failed!");
    } finally {
      console.log("handlePay finally block reached for bookingId:", bookingId);
      setTimeout(() => setPaymentSuccess(""), 1500);
      setPayLoadingId(null);
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-emerald-100 text-emerald-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "canceled":
        return "bg-red-100 text-red-800";
      case "completed":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-slate-100 text-slate-800";
    }
  };

  if (loading || isLoading)
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-600">
        Loading your bookings...
      </div>
    );
  if (!user) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 bg-clip-text text-transparent mb-2">
            My Bookings
          </h1>
          <p className="text-slate-600">Manage your parking reservations</p>
        </div>
        <div className="space-y-7">
          {bookings.map((booking, idx) => (
            <div
              key={booking.booking_id || idx}
              className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-2xl shadow-xl p-8 glass animate-scale-in hover-lift"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">
                    {booking.space?.address}
                  </h3>
                  <div className="flex flex-wrap items-center gap-5 text-slate-600 mb-1">
                    <span className="flex items-center">
                      <svg
                        className="w-4 h-4 mr-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                      {new Date(booking.start_time).toLocaleDateString()} -{" "}
                      {new Date(booking.end_time).toLocaleDateString()}
                    </span>
                    <span className="flex items-center">
                      <svg
                        className="w-4 h-4 mr-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      {new Date(booking.start_time).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                      {" – "}
                      {new Date(booking.end_time).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                  <div className="flex items-center mt-2 space-x-4">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(booking.status)}`}
                    >
                      {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                    </span>
                  </div>
                </div>
                <div className="text-right min-w-[150px]">
                  <p className="text-2xl font-bold text-slate-900">
                    ${booking.amount_total}
                  </p>
                  <div className="mt-1 text-slate-700">
                    Payment:{" "}
                    <span className="font-semibold">
                      {booking.payment_status || "unpaid"}
                    </span>
                    {booking.payment_status !== "paid" && (
                      <button
                        className="ml-2 px-3 py-1 rounded-xl bg-blue-600 text-white text-xs font-medium shadow hover:from-blue-700 hover:to-purple-700 transition"
                        onClick={() => handlePay(booking.booking_id)}
                        disabled={payLoadingId === booking.booking_id}
                      >
                        {payLoadingId === booking.booking_id
                          ? "Paying..."
                          : "Pay"}
                      </button>
                    )}
                    {paymentSuccess && payLoadingId === booking.booking_id && (
                      <span className="ml-2 text-green-600 text-xs">
                        {paymentSuccess}
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <div className="border-t border-slate-200 pt-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <p className="text-sm text-slate-600">Space Owner</p>
                  <p className="font-medium text-slate-900">
                    {booking.space?.owner?.email}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <button
                    className="px-4 py-2 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition"
                    onClick={() => openMessages(booking)}
                  >
                    Contact Owner
                  </button>
                  <button className="px-4 py-2 border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 transition">
                    View Details
                  </button>
                  {booking.status === "completed" && (     //add other statuses later!
                    <button
                      className="px-4 py-2 border border-red-200 text-red-600 rounded-xl hover:bg-red-50 transition"
                      disabled={cancelLoadingId === booking.booking_id}
                      onClick={() => handleCancel(booking.booking_id)}
                    >
                      {cancelLoadingId === booking.booking_id
                        ? "Cancelling..."
                        : "Cancel"}
                    </button>
                  )}
                  <button
                    className="px-4 py-2 border border-emerald-200 text-emerald-600 rounded-xl hover:bg-emerald-50 transition"
                    onClick={() => {
                      setReviewTarget(booking);
                      setReviewText("");
                      setReviewError("");
                      setReviewSuccess("");
                    }}
                  >
                    Leave Review
                  </button>
                </div>
              </div>

              {/* Review Modal */}
              {reviewTarget &&
                reviewTarget.booking_id === booking.booking_id && (
                  <div className="mt-6 rounded-xl border border-emerald-200 bg-slate-50/90 p-6 shadow-inner animate-fade-in">
                    <div className="font-semibold mb-2 text-emerald-900">
                      Leave a Review
                    </div>
                    <textarea
                      className="w-full border border-slate-200 rounded-xl p-3 mb-2 text-slate-900"
                      value={reviewText}
                      onChange={(e) => setReviewText(e.target.value)}
                      placeholder="Your review..."
                      rows={3}
                    />
                    <div className="mb-2">
                      <label className="font-medium text-slate-700 mr-2">
                        Rating:
                      </label>
                      <select
                        value={rating}
                        onChange={(e) => setRating(Number(e.target.value))}
                        className="border rounded px-2 py-1"
                      >
                        {[1, 2, 3, 4, 5].map((n) => (
                          <option key={n} value={n}>
                            {n} Star{n > 1 ? "s" : ""}
                          </option>
                        ))}
                      </select>
                    </div>
                    {reviewError && (
                      <div className="text-red-600 text-sm mb-2">
                        {reviewError}
                      </div>
                    )}
                    {reviewSuccess && (
                      <div className="text-emerald-600 text-sm mb-2">
                        {reviewSuccess}
                      </div>
                    )}
                    <div className="flex gap-2">
                      <button
                        className="px-4 py-2 rounded-xl bg-slate-200"
                        onClick={() => setReviewTarget(null)}
                      >
                        Cancel
                      </button>
                      <button
                        className="px-4 py-2 rounded-xl bg-blue-600 text-white"
                        onClick={() => handleReviewSubmit(booking.booking_id)}
                      >
                        Submit Review
                      </button>
                    </div>
                  </div>
                )}

              {/* Messaging Modal */}
              {messageTarget &&
                messageTarget.booking_id === booking.booking_id && (
                  <div className="mt-6 rounded-xl border border-blue-200 bg-blue-50/90 p-6 shadow-inner animate-fade-in">
                    <div className="font-semibold mb-2 text-blue-900">
                      Conversation
                    </div>
                    <div className="max-h-40 overflow-y-auto space-y-1 mb-2 bg-white p-2 rounded-xl border">
                      {messageLoading ? (
                        <div>Loading...</div>
                      ) : messages.length === 0 ? (
                        <div className="text-sm text-slate-400">
                          No messages yet.
                        </div>
                      ) : (
                        messages.map((m) => (
                          <div
                            key={m.id}
                            className={`text-sm mb-1 ${
                              m.sender === user?.email ? "text-right" : "text-left"
                            }`}
                          >
                            <span className="block font-bold">
                              {m.sender === user?.email ? "You" : m.sender}
                            </span>
                            <span className="inline-block px-2 py-1 rounded bg-slate-100">
                              {m.text}
                            </span>
                            <span className="ml-2 text-xs text-slate-400">
                              {new Date(m.timestamp).toLocaleString()}
                            </span>
                          </div>
                        ))
                      )}
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        className="w-full border border-slate-200 rounded-xl p-3"
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        placeholder="Type a message..."
                      />
                      <button
                        className="px-4 py-2 rounded-xl bg-blue-600 text-white"
                        onClick={sendMessage}
                        disabled={messageLoading}
                      >
                        Send
                      </button>
                      <button
                        className="px-4 py-2 rounded-xl bg-slate-200"
                        onClick={() => setMessageTarget(null)}
                      >
                        Close
                      </button>
                    </div>
                  </div>
                )}
            </div>
          ))}
        </div>
        {bookings.length === 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg
                className="w-12 h-12 text-slate-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">
              No bookings yet
            </h3>
            <p className="text-slate-600 mb-6">
              Book your first parking space to see your reservations here
            </p>
            <Link
              href="/map"
              className="inline-flex bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105 font-semibold"
            >
              Find Parking
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

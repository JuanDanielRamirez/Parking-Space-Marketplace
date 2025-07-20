'use client';

import { useState, useEffect } from 'react';
import { useAuth } from "../context/AuthContext";
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import axios from 'axios';

type Booking = {
  id: number;
  spaceName?: string;
  address?: string;
  date: string;
  time: string;
  price: number;
  status: string;
  ownerContact?: string;
  space?: any;
  payment_status?: string;
  messages?: Message[];
};
type Message = { id: number; sender: string; text: string; timestamp: string; };

export default function BookingsPage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  // Review
  const [reviewTarget, setReviewTarget] = useState<Booking | null>(null);
  const [reviewText, setReviewText] = useState('');
  const [reviewError, setReviewError] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState('');

  // Cancel
  const [cancelLoadingId, setCancelLoadingId] = useState<number | null>(null);

  // Messaging
  const [messageTarget, setMessageTarget] = useState<Booking | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [messageLoading, setMessageLoading] = useState(false);

  // Payments
  const [payLoadingId, setPayLoadingId] = useState<number | null>(null);
  const [paymentSuccess, setPaymentSuccess] = useState('');

  useEffect(() => {
    if (!isLoading && !user) router.push('/login');
    async function fetchBookings() {
      setLoading(true);
      try {
        const res = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000/api'}/bookings/?user=${user?.user_id}`);
        setBookings(res.data);
      } catch {
        setBookings([]);
      }
      setLoading(false);
    }
    if (user) fetchBookings();
  }, [user, isLoading, router]);

  // Cancel booking
  async function handleCancel(bookingId: number) {
    setCancelLoadingId(bookingId);
    try {
      await axios.delete(`${process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000/api'}/bookings/${bookingId}/`);
      setBookings(b => b.filter(x => x.id !== bookingId));
    } catch { alert('Failed to cancel booking.'); }
    setCancelLoadingId(null);
  }

  // Submit review
  async function handleReviewSubmit() {
    if (!reviewText) return setReviewError('Enter your review');
    try {
      await axios.post(`${process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000/api'}/reviews/`, {
        booking: reviewTarget!.id,
        user: user?.user_id,
        text: reviewText,
      });
      setReviewSuccess('Review submitted!');
      setTimeout(() => {
        setReviewSuccess('');
        setReviewTarget(null);
      }, 1200);
    } catch { setReviewError('Failed to submit review.'); }
  }

  // Fetch messages for a booking
  async function openMessages(b: Booking) {
    setMessageTarget(b);
    setMessageLoading(true);
    try {
      const res = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000/api'}/messages/?booking=${b.id}`);
      setMessages(res.data);
    } catch { setMessages([]); }
    setMessageLoading(false);
  }
  async function sendMessage() {
    if (!newMessage.trim() || !messageTarget) return;
    setMessageLoading(true);
    try {
      await axios.post(`${process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000/api'}/messages/`, {
        booking: messageTarget.id,
        sender: user?.email,
        text: newMessage,
      });
      // Refresh messages
      const res = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000/api'}/messages/?booking=${messageTarget.id}`);
      setMessages(res.data);
      setNewMessage('');
    } catch {}
    setMessageLoading(false);
  }

  // Payment
  async function handlePay(bookingId: number) {
    setPayLoadingId(bookingId);
    setPaymentSuccess('');
    try {
      // Call payment API
      await axios.post(`${process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000/api'}/payments/`, {
        booking: bookingId,
        user: user?.user_id,
      });
      setPaymentSuccess('Payment successful!');
      // Update booking status in UI
      setBookings(bks => bks.map(b => b.id === bookingId ? { ...b, payment_status: 'paid' } : b));
    } catch {
      setPaymentSuccess('Payment failed!');
    }
    setTimeout(() => setPaymentSuccess(''), 1500);
    setPayLoadingId(null);
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-emerald-100 text-emerald-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-slate-100 text-slate-800';
    }
  };

  if (loading || isLoading) return <div className="min-h-screen flex items-center justify-center">Loading your bookings...</div>;
  if (!user) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">My Bookings</h1>
          <p className="text-slate-600">Manage your parking reservations</p>
        </div>
        <div className="space-y-6">
          {bookings.map(booking => (
            <div key={booking.id} className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900 mb-2">{booking.spaceName || booking.space?.address}</h3>
                    <p className="text-slate-600 mb-2">{booking.address || booking.space?.address}</p>
                    <div className="flex items-center space-x-4">
                      <span className="flex items-center text-slate-600">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        {booking.date}
                      </span>
                      <span className="flex items-center text-slate-600">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {booking.time}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium mb-2 ${getStatusColor(booking.status)}`}>
                      {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                    </span>
                    <p className="text-2xl font-bold text-slate-900">${booking.price}</p>
                    <div className="mt-1">
                      Payment: <span className="font-semibold">{booking.payment_status || 'unpaid'}</span>
                      {booking.payment_status !== 'paid' && (
                        <button
                          className="ml-2 px-3 py-1 rounded bg-blue-600 text-white text-xs"
                          onClick={() => handlePay(booking.id)}
                          disabled={payLoadingId === booking.id}
                        >
                          {payLoadingId === booking.id ? 'Paying...' : 'Pay'}
                        </button>
                      )}
                      {paymentSuccess && payLoadingId === booking.id && (
                        <span className="ml-2 text-green-600 text-xs">{paymentSuccess}</span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="border-t border-slate-200 pt-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-600">Space Owner</p>
                      <p className="font-medium text-slate-900">{booking.ownerContact || booking.space?.owner?.email}</p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <button className="px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors"
                        onClick={() => openMessages(booking)}
                      >Contact Owner</button>
                      <button className="px-4 py-2 border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 transition-colors">
                        View Details
                      </button>
                      {booking.status === 'pending' && (
                        <button
                          className="px-4 py-2 border border-red-200 text-red-600 rounded-xl hover:bg-red-50 transition-colors"
                          disabled={cancelLoadingId === booking.id}
                          onClick={() => handleCancel(booking.id)}
                        >
                          {cancelLoadingId === booking.id ? "Cancelling..." : "Cancel"}
                        </button>
                      )}
                      <button className="px-4 py-2 border border-emerald-200 text-emerald-600 rounded-xl hover:bg-emerald-50 transition-colors"
                        onClick={() => { setReviewTarget(booking); setReviewText(''); setReviewError(''); setReviewSuccess(''); }}>
                        Leave Review
                      </button>
                    </div>
                  </div>
                  {/* Review Modal */}
                  {reviewTarget && reviewTarget.id === booking.id && (
                    <div className="mt-4 p-4 border rounded bg-slate-50">
                      <textarea className="w-full border rounded p-2 mb-2"
                        value={reviewText}
                        onChange={e => setReviewText(e.target.value)}
                        placeholder="Your review..."
                        rows={3}
                      />
                      {reviewError && <div className="text-red-600 text-sm mb-2">{reviewError}</div>}
                      {reviewSuccess && <div className="text-emerald-600 text-sm mb-2">{reviewSuccess}</div>}
                      <div className="flex gap-2">
                        <button className="px-3 py-1 rounded bg-slate-200" onClick={() => setReviewTarget(null)}>Cancel</button>
                        <button className="px-3 py-1 rounded bg-blue-600 text-white" onClick={handleReviewSubmit}>Submit Review</button>
                      </div>
                    </div>
                  )}
                  {/* Messaging Modal */}
                  {messageTarget && messageTarget.id === booking.id && (
                    <div className="mt-4 p-4 border rounded bg-blue-50">
                      <div className="mb-2 font-semibold">Conversation</div>
                      <div className="max-h-40 overflow-y-auto space-y-1 mb-2 bg-white p-2 rounded border">
                        {messageLoading
                          ? <div>Loading...</div>
                          : messages.length === 0
                            ? <div className="text-sm text-slate-400">No messages yet.</div>
                            : messages.map(m => (
                              <div key={m.id} className={`text-sm mb-1 ${m.sender === user?.email ? 'text-right' : 'text-left'}`}>
                                <span className="block font-bold">{m.sender === user?.email ? 'You' : m.sender}</span>
                                <span className="inline-block px-2 py-1 rounded bg-slate-100">{m.text}</span>
                                <span className="ml-2 text-xs text-slate-400">{new Date(m.timestamp).toLocaleString()}</span>
                              </div>
                            ))}
                      </div>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          className="w-full border rounded p-2"
                          value={newMessage}
                          onChange={e => setNewMessage(e.target.value)}
                          placeholder="Type a message..."
                        />
                        <button className="px-3 py-1 rounded bg-blue-600 text-white" onClick={sendMessage} disabled={messageLoading}>
                          Send
                        </button>
                        <button className="px-3 py-1 rounded bg-slate-200" onClick={() => setMessageTarget(null)}>Close</button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        {bookings.length === 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-12 h-12 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">No bookings yet</h3>
            <p className="text-slate-600 mb-6">Book your first parking space to see your reservations here</p>
            <Link href="/map" className="inline-flex bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105 font-semibold">
              Find Parking
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

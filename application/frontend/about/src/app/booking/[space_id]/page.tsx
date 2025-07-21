// booking/[space_id]/page.tsx
'use client';

import { useState, useEffect } from "react";
import { useRouter, useParams } from 'next/navigation';
import { useAPI } from "../../context/useAPI";
import { useAuth } from "../../context/AuthContext";

export default function BookingPage() {
  const router = useRouter();
  const api = useAPI();
  const { user, isLoading } = useAuth();
  const params = useParams();
  const spaceId = params.space_id;

  const [space, setSpace] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const today = new Date().toISOString().split('T')[0];
  const [date, setDate] = useState(today);
  const [startTime, setStartTime] = useState('10:00');
  const [endTime, setEndTime] = useState('12:00');

    useEffect(() => {
      if (!isLoading && !user) router.push('/login');
      async function fetchSpace() {
        setLoading(true);
        try {
          const res = await api.get(`/spaces/${spaceId}/`);
          setSpace(res.data);
        } catch (e) {
          setError("Failed to load parking space.");
        }
        setLoading(false);
      }
      if (spaceId && user) fetchSpace();
    }, [spaceId, user, isLoading, router, api]);

  async function handleBook() {
    setSubmitting(true);
    setError('');
    try {
      const start_time = `${date}T${startTime}:00`;
      const end_time = `${date}T${endTime}:00`;
      const hours = (parseInt(endTime) - parseInt(startTime)) || 2;
      const amount_total = Number(space.price_per_hour) * hours;
      await api.post('/bookings/', {
        space: space.space_id,
        start_time,
        end_time,
        amount_total,
      });
      router.push('/bookings');
    } catch (e: any) {
      setError(e?.response?.data?.detail || "Booking failed.");
    }
    setSubmitting(false);
  }

  if (loading || isLoading) return <div className="min-h-screen flex items-center justify-center">Loading booking info...</div>;
  if (!space) return <div className="min-h-screen flex items-center justify-center">{error || "No space found."}</div>;
  if (!user) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 py-12">
      <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Book Parking Space</h1>
          <p className="text-slate-600 mb-1">{space.address}</p>
          <div className="mb-4">
            <span className="text-sm font-medium text-blue-700">${space.price_per_hour}/hour</span>
          </div>
        </div>
        <div className="bg-white/90 rounded-2xl shadow-lg border border-slate-200 p-8 space-y-6">
          <form onSubmit={e => { e.preventDefault(); handleBook(); }}>
            {/* Pick date/time - comment out to hardcode */}
            <div className="mb-4">
              <label className="block font-medium mb-1">Date</label>
              <input
                type="date"
                className="border p-2 rounded w-full"
                value={date}
                min={today}
                onChange={e => setDate(e.target.value)}
                required
              />
            </div>
            <div className="mb-4 flex gap-4">
              <div>
                <label className="block font-medium mb-1">Start Time</label>
                <input
                  type="time"
                  className="border p-2 rounded w-full"
                  value={startTime}
                  onChange={e => setStartTime(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="block font-medium mb-1">End Time</label>
                <input
                  type="time"
                  className="border p-2 rounded w-full"
                  value={endTime}
                  onChange={e => setEndTime(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="mb-4">
              <div>
                <span className="font-semibold">Total:</span>{' '}
                <span>
                  $
                  {(() => {
                    const hours = parseInt(endTime) - parseInt(startTime) || 2;
                    return (Number(space.price_per_hour) * hours).toFixed(2);
                  })()}
                </span>
              </div>
            </div>
            {error && <div className="text-red-600 mb-3">{error}</div>}
            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all"
            >
              {submitting ? "Booking..." : "Confirm Booking"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

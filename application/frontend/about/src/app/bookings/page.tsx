'use client';

import { useState, useEffect } from 'react';

import { useAuth } from "../context/AuthContext";

import { useRouter } from 'next/navigation';

import Link from 'next/link';

export default function BookingsPage() {


  const { user, isLoading } = useAuth();

  const router = useRouter();
  
  
  const [bookings] = useState([
    {
      id: 1,

      spaceName: "Secure Garage Downtown",

      address: "456 Market St, San Francisco, CA",
       date: "2025-01-15",

      time: "2:00 PM - 6:00 PM",
       price: 48,

      status: "confirmed",
        ownerContact: "john343@fakeemail.com"
    },
    {
      id: 2,
      spaceName: "Covered Driveway",

       address: "789 Mission St, San Francisco, CA", 

      date: "2025-01-20",

      time: "9:00 AM - 5:00 PM",

      price: 64,
      status: "pending",

        ownerContact: "mary777@fakeemail.com"
    }
  ]);

  useEffect(() => {


    if (!isLoading && !user) {

       router.push('/login');
    }


  }, [user, isLoading, router]);

  
  if (isLoading) {
    return (

      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 flex items-center justify-center">
         <div className="text-center">

           <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 animate-spin">
            <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          </div>

          <p className="text-slate-600 font-medium">Loading your bookings...</p>
         </div>
      </div>
    );
  }

  
  if (!user) {
    return null;
  }

  const getStatusColor = (status: string) => {
    switch (status) {

      case 'confirmed': return 'bg-emerald-100 text-emerald-800';

       case 'pending': return 'bg-yellow-100 text-yellow-800';

        case 'cancelled': return 'bg-red-100 text-red-800';

      default: return 'bg-slate-100 text-slate-800';
    }
  };

  return (

    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 py-12">

       <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}

        <div className="mb-8">

           <h1 className="text-3xl font-bold text-slate-900 mb-2">My Bookings</h1>

          <p className="text-slate-600">Manage your parking reservations</p>

        </div>

        {/* Bookings List */}

        <div className="space-y-6">

           {bookings.map(booking => (
            <div key={booking.id} className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-slate-200 overflow-hidden">

               <div className="p-6">

                <div className="flex items-start justify-between mb-4">

                  <div>

                     <h3 className="text-xl font-semibold text-slate-900 mb-2">{booking.spaceName}</h3>

                    <p className="text-slate-600 mb-2">{booking.address}</p>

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

                  </div>
                </div>

                <div className="border-t border-slate-200 pt-4">

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-600">Space Owner</p>

                       <p className="font-medium text-slate-900">{booking.ownerContact}</p>
                    </div>
                    
                    <div className="flex space-x-3">

                      <button className="px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors">

                         Contact Owner
                      </button>
                      <button className="px-4 py-2 border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 transition-colors">

                        View Details
                      </button>

                      {booking.status === 'pending' && (

                        <button className="px-4 py-2 border border-red-200 text-red-600 rounded-xl hover:bg-red-50 transition-colors">

                          Cancel
                        </button>
                      )}

                    </div>

                  </div>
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
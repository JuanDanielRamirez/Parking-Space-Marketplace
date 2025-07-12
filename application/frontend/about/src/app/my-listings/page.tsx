'use client';

import { useState, useEffect } from 'react';

import { useAuth } from "../context/AuthContext";
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function MyListingsPage() {

  
  const { user, isLoading } = useAuth();

  const router = useRouter();
  
  
  const [listings] = useState([
    {
      id: 1,

      title: "Secure Driveway Near Downtown",

      address: "123 Main St, San Francisco, CA",
       price: 12,

      status: "Active",
      
      bookings: 15,
      earnings: 180,
      rating: 4.8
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

           <p className="text-slate-600 font-medium">Loading your listings...</p>
        </div>
        </div>
    );
  }

  
  if (!user) {

    return null;
  }

  return (

    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 py-12">

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}

        <div className="mb-8 flex justify-between items-center">

          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">My Listings</h1>

             <p className="text-slate-600">Manage your parking spaces and track earnings</p>

          </div>

           <Link 
            href="/list"

            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105 font-semibold"
          >
            + Add New Space

          </Link>

        </div>

        {/* Stats Cards */}

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">

          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-slate-200 p-6">

            <div className="flex items-center justify-between">
              <div>

                <p className="text-slate-600 text-sm">Total Listings</p>

                <p className="text-2xl font-bold text-slate-900">1</p>

               </div>
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">

                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">

                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />

                </svg>
                </div>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-slate-200 p-6">

            <div className="flex items-center justify-between">

               <div>

                <p className="text-slate-600 text-sm">Total Bookings</p>

                <p className="text-2xl font-bold text-slate-900">15</p>
              </div>

              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">

                <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">

                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>

               </div>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-slate-200 p-6">

            <div className="flex items-center justify-between">
              <div>

                <p className="text-slate-600 text-sm">Total Earnings</p>

                <p className="text-2xl font-bold text-slate-900">$180</p>
              </div>

               <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">

                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-slate-200 p-6">

            <div className="flex items-center justify-between">
              <div>

                <p className="text-slate-600 text-sm">Avg. Rating</p>

                <p className="text-2xl font-bold text-slate-900">4.8</p>
              </div>

               <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center">

                <svg className="w-6 h-6 text-yellow-600" fill="currentColor" viewBox="0 0 24 24">

                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Listings */}

        <div className="space-y-6">

          {listings.map(listing => (

            <div key={listing.id} className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-slate-200 overflow-hidden">

               <div className="p-6">
                <div className="flex items-start justify-between">

                   <div className="flex-1">
                    <div className="flex items-start justify-between mb-4">

                      <div>
                        <h3 className="text-xl font-semibold text-slate-900 mb-2">{listing.title}</h3>

                        <p className="text-slate-600 mb-2">{listing.address}</p>

                         <div className="flex items-center space-x-4">

                          <span className="text-2xl font-bold text-emerald-600">${listing.price}/hour</span>

                           <span className={`px-3 py-1 rounded-full text-sm font-medium ${

                             listing.status === 'Active' 

                              ? 'bg-emerald-100 text-emerald-800' 
                              : 'bg-red-100 text-red-800'
                          }`}>
                            {listing.status}

                          </span>
                        </div>
                      </div>
                      
                      <div className="flex space-x-2">

                        <button className="p-2 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">

                           <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">

                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />

                           </svg>
                        </button>

                        <button className="p-2 text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">

                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">

                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />

                          </svg>
                         </button>
                      </div>
                    </div>

                     <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                      <div className="text-center p-4 bg-slate-50 rounded-xl">
                        <p className="text-sm text-slate-600">Total Bookings</p>

                         <p className="text-lg font-semibold text-slate-900">{listing.bookings}</p>

                      </div>
                      
                      <div className="text-center p-4 bg-slate-50 rounded-xl">

                        <p className="text-sm text-slate-600">Total Earnings</p>

                         <p className="text-lg font-semibold text-slate-900">${listing.earnings}</p>

                      </div>
                      <div className="text-center p-4 bg-slate-50 rounded-xl">

                        <p className="text-sm text-slate-600">Rating</p>

                         <p className="text-lg font-semibold text-slate-900">⭐ {listing.rating}</p>

                      </div>
                     </div>
                  </div>
                 </div>
              </div>
            </div>
          ))}
        </div>

        {listings.length === 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-12 h-12 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">No listings yet</h3>
            <p className="text-slate-600 mb-6">Start earning money by listing your first parking space</p>
            <Link 
              href="/list"
              className="inline-flex bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105 font-semibold"
            >
              List Your First Space
            </Link>
          </div>
        )}
      </div>
    </div>
  );
} 
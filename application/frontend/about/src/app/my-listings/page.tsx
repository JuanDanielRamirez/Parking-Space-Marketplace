//my-listings/page.tsx
'use client';

import { useState, useEffect, useCallback } from 'react';
import { useAuth } from "../context/AuthContext";
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import axios, { AxiosError } from 'axios';

interface Listing {
    space_id: string;
    owner_email?: string;
    owner_id?: string;
    address: string;
    latitude: number;
    longitude: number;
    description: string;
    price_per_hour: string;
    price_per_day: string | null;
    is_accessible: boolean;
    features: { [key: string]: any };
    images: string[];
    status: 'active' | 'unlisted' | 'pending' | 'banned';
    rules: string | null;
    created_at: string;
    updated_at: string;
    availability_schedule: { [key: string]: any };
}

export default function MyListingsPage() {
    const { user, accessToken, isLoading } = useAuth();
    const router = useRouter();

    const [listings, setListings] = useState<Listing[]>([]);
    const [loadingListings, setLoadingListings] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchListings = useCallback(async () => {
        setLoadingListings(true);
        setError(null);

        if (!accessToken) {
            setLoadingListings(false);
            return;
        }

        try {
            const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
            if (!API_BASE_URL) {
                throw new Error("NEXT_PUBLIC_API_BASE_URL is not defined in .env.local.");
            }
            console.log('Current accessToken:', accessToken);
            const response = await axios.get<Listing[]>(`${API_BASE_URL}/spaces/`, {
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                },
            });
            setListings(response.data);
        } catch (err: unknown) {
            console.error("Failed to fetch listings:", err);
            let errorMessage = "Failed to load listings. Please try again.";

            if (axios.isAxiosError(err) && err.response) {
                if (err.response.status === 401) {
                    errorMessage = "Session expired or unauthorized. Please log in again.";
                    router.push('/login');
                } else if (err.response.status === 403) {
                    errorMessage = "You do not have permission to view these listings.";
                } else {
                    errorMessage = `Server responded with status ${err.response.status}: ${JSON.stringify(err.response.data)}`;
                }
            } else if (err instanceof Error) {
                errorMessage = `Network or unexpected error: ${err.message}`;
            } else {
                errorMessage = String(err);
            }
            setError(errorMessage);
        } finally {
            setLoadingListings(false);
        }
    }, [accessToken, router]);

    useEffect(() => {
        if (isLoading) {
            return;
        }

        if (!user) {
            router.push('/login');
            return;
        }

        if (user && (user.role === 'owner' || user.role === 'admin')) {
            fetchListings();
        } else if (user) { 
            setLoadingListings(false);
            setListings([]);
            setError("You must be an owner or administrator to view your listings.");
        }
    }, [user, accessToken, isLoading, router, fetchListings]);

    if (isLoading || loadingListings) {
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

    if (error) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 py-12 flex items-center justify-center">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center text-red-600 bg-red-100 p-6 rounded-xl shadow-lg">
                        <p className="text-lg font-semibold mb-4">{error}</p>
                        {user && (user.role === 'owner' || user.role === 'admin') && (
                            <button onClick={fetchListings} className="mt-4 bg-blue-500 text-white px-4 py-2 rounded">Retry Fetching Listings</button>
                        )}
                        {!user && <p>Please log in to view your listings.</p>}
                        {user && user.role === 'renter' && <p>Only owners and admins can manage listings.</p>}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 py-12">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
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

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-slate-200 p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-slate-600 text-sm">Total Listings</p>
                                <p className="text-2xl font-bold text-slate-900">{listings.length}</p>
                            </div>
                            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    {listings.length > 0 ? (
                        listings.map(listing => (
                            <div key={listing.space_id} className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
                                <div className="p-6">
                                    <div className="flex items-start justify-between">
                                        <div className="flex-1">
                                            <div className="flex items-start justify-between mb-4">
                                                <div>
                                                    <h3 className="text-xl font-semibold text-slate-900 mb-2">{listing.address}</h3>
                                                    <p className="text-slate-600 mb-2">{listing.description}</p>
                                                    <div className="flex items-center space-x-4">
                                                        <span className="text-2xl font-bold text-emerald-600">${listing.price_per_hour}/hour</span>
                                                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                                                            listing.status === 'active'
                                                            ? 'bg-emerald-100 text-emerald-800'
                                                            : 'bg-red-100 text-red-800'
                                                        }`}>
                                                            {listing.status}
                                                        </span>
                                                    </div>
                                                </div>

                                                <div className="flex space-x-2">
                                                    <Link href={`/edit-listing/${listing.space_id}`} className="p-2 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                        </svg>
                                                    </Link>
                                                    <button onClick={() => handleDeleteListing(listing.space_id)} className="p-2 text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                        </svg>
                                                    </button>
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                                <div className="text-center p-4 bg-slate-50 rounded-xl">
                                                    <p className="text-sm text-slate-600">Total Bookings</p>
                                                    <p className="text-lg font-semibold text-slate-900">N/A</p>
                                                </div>
                                                <div className="text-center p-4 bg-slate-50 rounded-xl">
                                                    <p className="text-sm text-slate-600">Total Earnings</p>
                                                    <p className="text-lg font-semibold text-slate-900">N/A</p>
                                                </div>
                                                <div className="text-center p-4 bg-slate-50 rounded-xl">
                                                    <p className="text-sm text-slate-600">Rating</p>
                                                    <p className="text-lg font-semibold text-slate-900">⭐ N/A</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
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
        </div>
    );

    async function handleDeleteListing(spaceId: string) {
        if (!confirm('Are you sure you want to delete this listing?')) {
            return;
        }

        try {
            const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
            if (!API_BASE_URL) {
                throw new Error("NEXT_PUBLIC_API_BASE_URL is not defined.");
            }
            await axios.delete(`${API_BASE_URL}/spaces/${spaceId}/`, {
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                },
            });
            setListings(prevListings => prevListings.filter(listing => listing.space_id !== spaceId));
            alert('Listing deleted successfully!');
        } catch (err: unknown) { 
            console.error("Failed to delete listing:", err);
            alert('Failed to delete listing. Please try again.');
            if (axios.isAxiosError(err) && err.response) {
                if (err.response.status === 401) {
                    router.push('/login');
                } else if (err.response.status === 403) {
                    alert("You don't have permission to delete this listing.");
                }
            }
        }
    }
}
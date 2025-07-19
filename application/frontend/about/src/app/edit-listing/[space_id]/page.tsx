'use client';

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import { useAuth } from "../../context/AuthContext";

export default function EditListingPage() {
    const { space_id } = useParams();
    const { accessToken } = useAuth();
    const [listing, setListing] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const fetchListing = async () => {
            try {
                const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
                const res = await axios.get(`${API_BASE_URL}/spaces/${space_id}/`, {
                    headers: {
                        Authorization: `Bearer ${accessToken}`,
                    },
                });
                setListing(res.data);
            } catch (err) {
                alert("Failed to load listing.");
                router.push('/my-listings');
            } finally {
                setLoading(false);
            }
        };
        if (space_id && accessToken) fetchListing();
    }, [space_id, accessToken, router]);

    if (loading) return <div>Loading...</div>;
    if (!listing) return <div>Listing not found.</div>;

    // Render your edit form here, pre-filled with 'listing' data!
    return (
        <div>
            <h1>Edit Listing</h1>
            <pre>{JSON.stringify(listing, null, 2)}</pre>
            {/* Replace above with your form */}
        </div>
    );
}

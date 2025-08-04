"use client"; 

import { useState, useEffect } from "react";
import { useAuth} from "../context/AuthContext";
import { useAPI, APIContextType } from "../context/useAPI"; // API connection for making requests
import { useRouter, useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { Listing } from "../my-listings/page";
import Link from "next/link";

export type ServiceRequest = {
  request_id: string;
  booking?: string;
  created_at: string;
  resolved_at: string | null;
  service_type: string;

  status: string;
  location?: string;
  vehicle_info?: string;
  preferred_provider?: string;
  description?: string;
  urgency?: string;
  notes?: string;
};

export default function ServiceRequestsPage() {
  const router = useRouter();
  const api = useAPI();
  const { user, isLoading: isAuthLoading } = useAuth();
  const { request_id } = useParams();
  const [serviceRequests, setServiceRequests] = useState<ServiceRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [spaceId, setSpaceId] = useState<any>(null);
  const [submitting, setSubmitting] = useState(false);
  const [filter, setFilter] = useState<string>("all");

  useEffect(() => {
    if (!isAuthLoading && !user) router.push("/login");
    async function fetchServiceRequests() {

       if (!user) return;
      
      setLoading(true);
      try {
        const res = await api.get(`/service-requests/`);

        setServiceRequests(res.data);
      } catch (error) {


        console.error("Error fetching service requests:", error);

        setServiceRequests([]);
      }
      setLoading(false);
    }
    if (user) fetchServiceRequests();
  }, [user, isAuthLoading, router, api]);

  const {
    data: listings,
    isLoading: isLoadingListings,
    error,
    // refetch,
  } = useQuery<Listing[], Error>({
    queryKey: ["myListings", user?.user_id],
    queryFn: () => fetchUserListings(api),
    enabled: !!user && (user.role === "owner" || user.role === "admin"),
    retry: 1,
  });

  useEffect(() => {
    if (!isAuthLoading && !user) {
      router.push("/login"); // API connection for redirecting to login if not authenticated
    }
  }, [user, isAuthLoading, router]);

  if (isAuthLoading || (isLoadingListings && !listings)) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 animate-spin">
            <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          </div>


          <p className="text-slate-600 font-medium">Loading service requests...</p>

        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "in_progress":
        return "bg-blue-100 text-blue-800";
      case "resolved":
        return "bg-green-100 text-green-800";
      case "canceled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-slate-100 text-slate-800";
    }
  };

  const getServiceTypeIcon = (serviceType: string) => {
    switch (serviceType) {
      case "roadside":
        return "🚗";
      case "unlock":
        return "🔓";
      case "other":
        return "🛠️";
      default:
        return "❓";
    }
  };

  const getServiceTypeLabel = (serviceType: string) => {
    switch (serviceType) {
      case "roadside":
        return "Roadside Assistance";
      case "unlock":
        return "Vehicle Unlock";
      case "other":
        return "Other Services";
      default:
        return "Unknown";
    }
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case "low":
        return "text-green-600";

      case "normal":
        return "text-yellow-600";

      case "high":
        return "text-red-600";

      default:
        return "text-slate-600";
    }
  };
  const filteredRequests = serviceRequests.filter((request) => {
    if (filter === "all") return true;

    return request.status === filter;
  });

  const formatDate = (dateString: string) => {


    if (!dateString) return "N/A";

    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const handleCall = (phone: string) => {
    window.location.href = `tel:${phone}`;
  };
  const handleCancelRequest = async (requestId: string) => {
    if (confirm("Are you sure you want to cancel this service request?")) {
      try {
        await patch(`/service-requests/${requestId}/cancel`);

        setServiceRequests([]);
      } catch (err) {
        console.error("Error canceling request:", err);

        alert("Failed to cancel request. Please try again.");
      }
    }
  };

  return (

    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 py-8">

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}

        <div className="text-center mb-8">

          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">

            Service Requests
          </h1>
          <p className="text-lg text-slate-600">

            Track your roadside assistance and vehicle service requests


          </p>
        </div>

        {/* Back Button */}

        <div className="mb-6">

           <Link

            href="/"
            className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium"


          >
            ← Back to Home

          </Link>
        </div>

        {/* Error State */}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-6 mb-8">
            {error.message}
          </div>
        )}

        {/* Service Requests List */}

        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-slate-200/50 overflow-hidden">

          <div className="bg-gradient-to-r from-slate-50 to-blue-50 px-6 py-4 border-b border-slate-200/50">

            <h2 className="text-xl font-bold text-slate-900">

              Your Service Requests ({serviceRequests.length})
            </h2>
          </div>

          <div className="p-6">

            {serviceRequests.length === 0 ? (

              <div className="text-center py-12">

                <div className="text-6xl mb-4">🚗</div>

                <h3 className="text-xl font-semibold text-slate-900 mb-2">

                  No service requests yet
                </h3>

                <p className="text-slate-600 mb-6">

                  When you request roadside assistance, it will appear here.
                 </p>
                <Link
                  href="/roadside-assistance"


                   className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition-colors"
                >
                  Request Assistance
                </Link>
              </div>
            ) : (

              <div className="space-y-4">

                {serviceRequests.map((request) => (
                  <div

                    key={request.request_id}
                    className="bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-lg transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-4">

                       <div className="flex items-center space-x-3">
                        <div className="text-2xl">
                          {getServiceTypeIcon(request.service_type)}
                        </div>

                        <div>
                          <h3 className="text-lg font-semibold text-slate-900">
                             {getServiceTypeLabel(request.service_type)}
                          </h3>
                          <p className="text-sm text-slate-500">
                            Request ID: {request.request_id.slice(0, 8)}...
                          </p>


                        </div>

                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(


                          request.status
                        )}`}
                      >

                        {request.status.replace("_", " ").toUpperCase()}

                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">


                      {request.location && (

                        <div>
                          <p className="text-sm font-medium text-slate-700">Location</p>
                           <p className="text-slate-900">{request.location}</p>
                        </div>
                      )}

                      {request.vehicle_info && (

                        <div>

                          <p className="text-sm font-medium text-slate-700">Vehicle</p>

                           <p className="text-slate-900">{request.vehicle_info}</p>

                        </div>

                      )}

                      {request.description && (

                        <div>

                          <p className="text-sm font-medium text-slate-700">Description</p>

                          <p className="text-slate-900">{request.description}</p>

                        </div>
                      )}
                      {request.urgency && (

                        <div>

                          <p className="text-sm font-medium text-slate-700">Urgency</p>


                          <p className="text-slate-900 capitalize">{request.urgency}</p>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between text-sm text-slate-500 border-t border-slate-100 pt-4">

                      <span>Created: {formatDate(request.created_at)}</span>

                      {request.resolved_at && (


                        <span>Resolved: {formatDate(request.resolved_at)}</span>

                      )}
                    </div>
                  </div>
                ))}
               </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
function fetchUserListings(api: APIContextType): Listing[] | Promise<Listing[]> {
  throw new Error("Function not implemented.");
}

function patch(arg0: string) {
  throw new Error("Function not implemented.");
}
}

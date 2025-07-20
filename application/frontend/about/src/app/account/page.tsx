///account/page.tsx
'use client';

import { useState, useEffect, useRef } from 'react';
<<<<<<< HEAD

=======
>>>>>>> 84c01894f05359816046333bbfb6ddbe3ccc4a16
import { useAuth } from "../context/AuthContext";
import { useRouter } from 'next/navigation';

import { User } from '../context/AuthContext'; 

export default function AccountPage() {
    const { user, isLoading, signup } = useAuth(); 
    const router = useRouter();

    const sidebarRef = useRef<HTMLDivElement>(null);
    const [sidebarToggled, setSidebarToggled] = useState(false);

  useEffect(() => {
    function handler (e: MouseEvent){
      if(sidebarRef.current){
        const target = e.target as HTMLElement;
        if(!sidebarRef.current.contains(target) && !target.closest('.sidebar-toggle')){
            setSidebarToggled(false)
        }
      }
    }
    document.addEventListener("click", handler)

<<<<<<< HEAD
  const router = useRouter();

  const [sidebarToggled, setSidebarToggled] = useState(false);

  const sidebarRef = useRef(null);

  useEffect(() => {
    function handler (e){
      if(sidebarRef.current){
        if(!e.target.classList.contains('sidebar') && !e.target.classList.contains('sidebar-toggle')){
          setSidebarToggled(false)
        }
      }
    }
    document.addEventListener("click", handler)

    return () => {
      document.removeEventListener("click", handler)
    }
  })
=======
    return () => {
      document.removeEventListener("click", handler)
    }
  }, []);
>>>>>>> 84c01894f05359816046333bbfb6ddbe3ccc4a16
  
  const [formData, setFormData] = useState({

    firstName: user?.first_name || '',
    lastName: user?.last_name || '',
    email: user?.email || '',
    phone: user?.phone_number || '',
    bio: (user as any)?.bio || '',
    profilePic: null as File | null
  });

    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        if (!isLoading && !user) {
            router.push('/login');
        }

        if (user && !formData.firstName && !formData.lastName && !formData.email) {
            setFormData({
                ...formData,
                firstName: user.first_name || '',
                lastName: user.last_name || '',
                email: user.email || '',
                phone: user.phone_number || '', 
                bio: (user as any).bio || '', 
            });
        }
    }, [user, isLoading, router, formData]);
    if (isLoading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 animate-spin">
                        <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    </div>
                    <p className="text-slate-600 font-medium">Loading your account...</p>
                </div>
            </div>
        );
    }

    if (!user) {
        return null;
    }

  const handleSave = () => {

     signup({
       ...user,

       first_name: formData.firstName,

       last_name: formData.lastName,
       password: ''
     });

    setIsEditing(false);
  };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFormData({ ...formData, profilePic: e.target.files[0] });
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 py-12">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-slate-900 mb-2">My Account</h1>
                    <p className="text-slate-600">Manage your profile and account settings</p>
                </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Profile Card */}

          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-slate-200 p-6">
             <div className="text-center">

               <div className="relative inline-block">

                <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <span className="text-white text-2xl font-bold">

                    {user.first_name ? user.first_name[0].toUpperCase() : user.email[0].toUpperCase()}
                  </span>
                </div>

                <button className="absolute -bottom-2 -right-2 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white hover:bg-blue-700 transition-colors">

                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">

                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />

                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                 </button>
              </div>

              <h3 className="text-xl font-semibold text-slate-900">{user.first_name || 'User'} {user.last_name || ''}</h3>

              <p className="text-slate-600">{user.email}</p>

               <div className="mt-4 flex justify-center space-x-2">

                 <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">

                   {user.role === 'owner' ? 'Space Owner' : 'Driver'}
                </span>

               </div>
             </div>
          </div>

          {/* Account Details */}

                    <div className="lg:col-span-2 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-slate-200">
                        <div className="p-6 border-b border-slate-200 flex justify-between items-center">
                            <h2 className="text-xl font-semibold text-slate-900">Account Details</h2>
                            <button
                                onClick={() => setIsEditing(!isEditing)}
                                className="px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors"
                            >
                                {isEditing ? 'Cancel' : 'Edit'}
                            </button>
                        </div>

            <div className="p-6 space-y-6">

               {/* Personal Information */}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">First Name</label>

                   {isEditing ? (
                    <input
                      type="text"
                      value={formData.firstName}

                       onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}

                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                    />
                  ) : (
                    <p className="text-slate-900 py-3">{user.first_name || 'Not set'}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Last Name</label>

                   {isEditing ? (
                    <input
                      type="text"
                      value={formData.lastName}

                       onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                    />
                  ) : (
                    <p className="text-slate-900 py-3">{user.last_name || 'Not set'}</p>
                  )}
                </div>
              </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Email</label>
                                <p className="text-slate-900 py-3">{user.email}</p>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Phone Number</label>
                                {isEditing ? (
                                    <input
                                        type="tel"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                                    />
                                ) : (
                                    <p className="text-slate-900 py-3">{user.phone_number || 'Not set'}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">About Me</label>
                                {isEditing ? (
                                    <textarea
                                        value={formData.bio}
                                        onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                                        rows={4}
                                        className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                                        placeholder="Tell us about yourself..."
                                    />
                                ) : (
                                    <p className="text-slate-900 py-3">{formData.bio || 'Not set'}</p>
                                )}
                            </div>

                            {isEditing && (
                                <div className="flex justify-end space-x-3">
                                    <button
                                        onClick={() => setIsEditing(false)}
                                        className="px-6 py-3 border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={handleSave}
                                        className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105 font-semibold"
                                    >
                                        Save Changes
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="mt-8"
                        style={{ display: "flex", justifyContent: "center" }}
                    >
                        <button
                            className="px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors sidebar-toggle"
                            onClick={() => setSidebarToggled(true)}
                        >
                            Payment Method
                        </button>
                    </div>

                    <aside ref={sidebarRef} className={`sidebar ${sidebarToggled ? "visible" : ""}`}>
                        <div className="p-6 border-b border-slate-200">
                            <h2 className="text-xl font-semibold text-slate-900">Enter Payment Information</h2>
                        </div>

                        <div className="mt-4">
                            <label className="block text-sm font-semibold text-slate-900 mb-3">
                                Credit Card Number
                            </label>
                            <input
                                type="text"
                                placeholder="123456789"
                                className="sidebar w-full px-4 py-3 bg-slate-50/50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                            />
                        </div>

                        <div className="mt-4">
                            <label className="block text-sm font-semibold text-slate-900 mb-3">
                                Expiration Date
                            </label>
                            <input
                                type="text"
                                placeholder="01/01/2025"
                                className="sidebar w-full px-4 py-3 bg-slate-50/50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                            />
                        </div>

                        <div className="mt-4">
                            <label className="block text-sm font-semibold text-slate-900 mb-3">
                                CCV
                            </label>
                            <input
                                type="text"
                                placeholder="123"
                                className="sidebar w-full px-4 py-3 bg-slate-50/50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                            />
                        </div>

                        <div className="mt-4">
                            <label className="block text-sm font-semibold text-slate-900 mb-3">
                                Name on Card
                            </label>
                            <input
                                type="text"
                                placeholder="John Doe"
                                className="sidebar w-full px-4 py-3 bg-slate-50/50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                            />
                        </div>

                        <div style={{ display: "flex", justifyContent: "center" }}>
                            <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors">
                                Save Payment Method
                            </button>
                        </div>
                    </aside>

                    <div className="mt-8 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-slate-200">
                        <div className="p-6 border-b border-slate-200">
                            <h2 className="text-xl font-semibold text-slate-900">Account Settings</h2>
                        </div>

                        <div className="p-6 space-y-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h3 className="text-lg font-medium text-slate-900">Email Notifications</h3>
                                    <p className="text-sm text-slate-600">Receive notifications about your bookings and listings</p>
                                </div>
                                <button className="relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 bg-blue-600">
                                    <span className="translate-x-5 inline-block h-5 w-5 transform rounded-full bg-white transition duration-200 ease-in-out"></span>
                                </button>
                            </div>

                            <div className="flex items-center justify-between">
                                <div>
                                    <h3 className="text-lg font-medium text-slate-900">SMS Notifications</h3>
                                    <p className="text-sm text-slate-600">Get text updates about your reservations</p>
                                </div>
                                <button className="relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 bg-slate-200">
                                    <span className="translate-x-0 inline-block h-5 w-5 transform rounded-full bg-white transition duration-200 ease-in-out"></span>
                                </button>
                            </div>

                            <div className="border-t border-slate-200 pt-6">
                                <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                                    <h3 className="text-lg font-medium text-red-900 mb-2">Danger Zone</h3>
                                    <p className="text-sm text-red-700 mb-4">Once you delete your account, there is no going back. Please be certain.</p>
                                    <button className="px-4 py-2 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-colors">
                                        Delete Account
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
<<<<<<< HEAD

        {/* Payment method sidebar */}

        <div className="mt-8"
          style={{display:"flex", justifyContent:"center"}}
        >
          <button 
            className="px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors"
            onClick={() => setSidebarToggled(true)}
          >
            Payment Method
          </button>
        </div>
        
        {/* Earnings Button */}

        <div className="mt=8"
          style={{display:"flex", justifyContent:"center"}}
        >
          <a
          href = "/earnings"
            className="mt-3 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors"
            >
              Earnings
            </a>
          </div>      


        <aside ref={sidebarRef} className={`sidebar ${sidebarToggled ? "visible": "" }`}>
            <div className="p-6 border-b border-slate-200">
              <h2 className="text-xl font-semibold text-slate-900">Enter Payment Information</h2>
            </div>

            <div className="mt-4">
              <label className="block text-sm font-semibold text-slate-900 mb-3">
                Credit Card Number
              </label>
              <input
                type="text"
                placeholder="123456789"
                className="sidebar w-full px-4 py-3 bg-slate-50/50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
              />
            </div>

            <div className="mt-4">
              <label className="block text-sm font-semibold text-slate-900 mb-3">
                Expiration Date
              </label>
              <input
                type="text"
                placeholder="01/01/2025"
                className="sidebar w-full px-4 py-3 bg-slate-50/50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
              />
            </div>

            <div className="mt-4">
              <label className="block text-sm font-semibold text-slate-900 mb-3">
                CCV
              </label>
              <input
                type="text"
                placeholder="123"
                className="sidebar w-full px-4 py-3 bg-slate-50/50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
              />
            </div>

            <div className="mt-4">
              <label className="block text-sm font-semibold text-slate-900 mb-3">
                Name on Card
              </label>
              <input
                type="text"
                placeholder="John Doe"
                className="sidebar w-full px-4 py-3 bg-slate-50/50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
              />
            </div>

            <div style={{display:"flex", justifyContent:"center"}}>
              <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors">
                Save Payment Method
              </button>
            </div>
        </aside>

        {/* Additional Settings */}

        <div className="mt-8 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-slate-200">

          <div className="p-6 border-b border-slate-200">
            <h2 className="text-xl font-semibold text-slate-900">Account Settings</h2>
          </div>

          <div className="p-6 space-y-6">

            {/* Privacy Settings */}

            <div className="flex items-center justify-between">
              <div>

                <h3 className="text-lg font-medium text-slate-900">Email Notifications</h3>

                <p className="text-sm text-slate-600">Receive notifications about your bookings and listings</p>
              </div>

               <button className="relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 bg-blue-600">
                
                <span className="translate-x-5 inline-block h-5 w-5 transform rounded-full bg-white transition duration-200 ease-in-out"></span>
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-medium text-slate-900">SMS Notifications</h3>
                <p className="text-sm text-slate-600">Get text updates about your reservations</p>
              </div>

               <button className="relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 bg-slate-200">
                <span className="translate-x-0 inline-block h-5 w-5 transform rounded-full bg-white transition duration-200 ease-in-out"></span>
              </button>
            </div>

            {/* Danger Zone */}

            <div className="border-t border-slate-200 pt-6">
              <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                <h3 className="text-lg font-medium text-red-900 mb-2">Danger Zone</h3>
                <p className="text-sm text-red-700 mb-4">Once you delete your account, there is no going back. Please be certain.</p>
                <button className="px-4 py-2 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-colors">
                  Delete Account
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 
=======
    );
}
>>>>>>> 84c01894f05359816046333bbfb6ddbe3ccc4a16

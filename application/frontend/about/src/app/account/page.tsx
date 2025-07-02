'use client';

import { useState, useEffect } from 'react';

import { useAuth } from "../context/AuthContext";

import { useRouter } from 'next/navigation';

export default function AccountPage() {

  const { user, signup } = useAuth();

  const router = useRouter();
  
  const [formData, setFormData] = useState({

    firstName: user?.firstName || '',

     lastName: user?.lastName || '',
    email: user?.email || '',

     phone: '',
    bio: '',

     profilePic: null as File | null
  });

  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {

    if (!user) {

       router.push('/login');
    }

  }, [user, router]);

  if (!user) {

     return null;
  }

  const handleSave = () => {

     signup({
       ...user,

       firstName: formData.firstName,

       lastName: formData.lastName,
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
        
        {/* Header */}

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

                    {user.firstName ? user.firstName[0].toUpperCase() : user.email[0].toUpperCase()}
                  </span>
                </div>

                <button className="absolute -bottom-2 -right-2 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white hover:bg-blue-700 transition-colors">

                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">

                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />

                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                 </button>
              </div>

              <h3 className="text-xl font-semibold text-slate-900">{user.firstName || 'User'} {user.lastName || ''}</h3>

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

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>

                  <label className="block text-sm font-semibold text-slate-900 mb-2">First Name</label>
                   {isEditing ? (

                    <input

                      type="text"

                       value={formData.firstName}

                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}

                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                    />
                  ) : (
                    <p className="px-4 py-3 bg-slate-50 rounded-xl text-slate-900">{user.firstName || 'Not set'}</p>
                  )}
                </div>
                
                <div>

                  <label className="block text-sm font-semibold text-slate-900 mb-2">Last Name</label>
                  {isEditing ? (

                    <input
                      type="text"

                       value={formData.lastName}

                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}

                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                    />
                  ) : (
                    <p className="px-4 py-3 bg-slate-50 rounded-xl text-slate-900">{user.lastName || 'Not set'}</p>
                  )}
                </div>
              </div>

              <div>

                <label className="block text-sm font-semibold text-slate-900 mb-2">Email</label>

                 <p className="px-4 py-3 bg-slate-100 rounded-xl text-slate-600">{user.email}</p>

                  <p className="text-xs text-slate-500 mt-1">Email cannot be changed</p>
              </div>

              <div>

                <label className="block text-sm font-semibold text-slate-900 mb-2">Phone Number</label>

                {isEditing ? (
                  <input

                     type="tel"
                    value={formData.phone}

                     onChange={(e) => setFormData({ ...formData, phone: e.target.value })}

                    placeholder="+1 (555) 123-4567"

                     className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                  />
                ) : (
                  <p className="px-4 py-3 bg-slate-50 rounded-xl text-slate-900">{formData.phone || 'Not set'}</p>
                )}
              </div>

              <div>

                <label className="block text-sm font-semibold text-slate-900 mb-2">Bio</label>
                {isEditing ? (

                  <textarea

                     value={formData.bio}

                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}

                     placeholder="Tell us about yourself..."

                    rows={4}

                     className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all resize-none"
                  />
                ) : (
                  <p className="px-4 py-3 bg-slate-50 rounded-xl text-slate-900 min-h-[100px]">{formData.bio || 'No bio added yet'}</p>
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

                     className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105"
                  >
                    
                    Save Changes
                    </button>
                </div>
              )}

            </div>
           </div>
         </div>
      </div>
     </div>
  );
} 
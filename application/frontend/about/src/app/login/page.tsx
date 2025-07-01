'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { useAuth } from "../context/AuthContext";

export default function LoginPage() {


  const [formData, setFormData] = useState({

    email: '',

    password: '',

     rememberMe: false
  });

  const { login } = useAuth();

  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const success = login(formData.email, formData.password);

     if (!success) {

      alert('Invalid credentials');
    } else {

        router.push('/');
    }
  };

  return (

    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 flex items-center justify-center py-16 px-4">
      
        <div className="w-full max-w-md">

        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-slate-200/50 overflow-hidden">
          
           {/* Header */}

           <div className="bg-gradient-to-r from-blue-50 to-purple-50 px-8 py-8 text-center border-b border-slate-200/50">


             <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">

              <span className="text-white font-bold text-2xl">P</span>
             </div>

            <h1 className="text-2xl font-bold text-slate-900 mb-2">Welcome Back</h1>
             <p className="text-slate-600">Sign in to your ParkSpace account</p>
          </div>

           <form onSubmit={handleSubmit} className="p-8 space-y-6"> 

            
            {/* Email */}

            <div>

               <label className="block text-sm font-semibold text-slate-900 mb-3">

                Email Address
              </label>
              <input

                type="email"

                 required

                value={formData.email}

                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                 placeholder="you@example.com"

                  className="w-full px-4 py-4 bg-slate-50/50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              />
             </div>


            {/* Password */}

            <div>

              <label className="block text-sm font-semibold text-slate-900 mb-3">
                Password
              </label>
                <input

                 type="password"
                  required

                value={formData.password}

                 onChange={(e) => setFormData({ ...formData, password: e.target.value })}

                   placeholder="Enter your password"

                   className="w-full px-4 py-4 bg-slate-50/50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              />
            </div>

            {/* Remember Me & Forgot Password */}

            <div className="flex items-center justify-between">


               <label className="flex items-center">
                <input

                  type="checkbox"

                   checked={formData.rememberMe}


                   onChange={(e) => setFormData({ ...formData, rememberMe: e.target.checked })}

                   className="w-4 h-4 text-blue-600 bg-slate-100 border-slate-300 rounded focus:ring-blue-500 focus:ring-2"
                />

                <span className="ml-2 text-sm text-slate-600">Remember me</span>

              </label>

              <Link href="#" className="text-sm text-blue-600 hover:text-blue-700 transition-colors">

                 Forgot password?

              </Link>
            </div>

            {/* Submit Button */}

             <button
              type="submit"

               className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-8 rounded-2xl font-semibold shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300 hover:from-blue-700 hover:to-purple-700"
            >
               Sign In

            </button>

           </form>

          {/* Footer */}

           <div className="bg-slate-50/50 px-8 py-6 text-center border-t border-slate-200/50">

            <p className="text-slate-600">

              Don't have an account?{' '}

              <Link href="/signup" className="text-blue-600 hover:text-blue-700 font-medium transition-colors">

                Sign up
               </Link>

            </p>
          </div>
        </div>
       </div>
    </div>
  );
} 
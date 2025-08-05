"use client";

import Link from "next/link";

export default function SupportPage() {
  return (

     <div className="min-h-screen bg-slate-50 py-8 md:py-12">
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        
        <div className="text-center mb-8 md:mb-12">

          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3 md:mb-4 tracking-tight">

            Support Center

           </h1>
          <p className="text-lg md:text-xl text-slate-600 font-medium">

            We're here to help you with any questions or issues
          </p>
        </div>

        

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">

          
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-slate-200/50 p-8">
            <div className="text-center mb-6">

              <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                 <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">


                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />

                </svg>
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-2">Live Chat Support</h3>
              <p className="text-slate-600">

                Get instant help from our support team through our live chat system
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center text-sm text-slate-600">

                 <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />

                </svg>

                Available 24/7

              </div>
              <div className="flex items-center text-sm text-slate-600">

                <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">

                   <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />

                </svg>

                Real time assistance
              </div>
              <div className="flex items-center text-sm text-slate-600">

                 <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">

                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>

                Support team
              </div>
            </div>

            <div className="mt-6">

              <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl py-3 font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-200 transform hover:scale-105">

                 Start Live Chat
              </button>

            </div>
          </div>

          

          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-slate-200/50 p-8">
            <div className="text-center mb-6">

              <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mx-auto mb-4">

                 <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">

                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />

                </svg>
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-2">Roadside Assistance</h3>

               <p className="text-slate-600">


                Emergency roadside help when you need it most
              </p>
            </div>
             <div className="space-y-4">

              <div className="flex items-center text-sm text-slate-600">

                <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">

                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />

                </svg>

                Battery jump service
              </div>
              <div className="flex items-center text-sm text-slate-600">

                 <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">

                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />

                </svg>

                Flat tire assistance
              </div>
              <div className="flex items-center text-sm text-slate-600">
                <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />

                </svg>

                Vehicle unlock service
              </div>
            </div>


            <div className="mt-6">


               <Link href="/roadside-assistance" className="block w-full bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-2xl py-3 font-semibold hover:from-orange-600 hover:to-red-600 transition-all duration-200 transform hover:scale-105 text-center">

                Request Assistance
              </Link>
            </div>
          </div>
        </div>


        
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-slate-200/50 p-8 mb-8">

           <h2 className="text-2xl font-bold text-slate-900 mb-6">Frequently Asked Questions</h2>

          <div className="space-y-6">
            <div>

              <h3 className="text-lg font-semibold text-slate-900 mb-2">How would I contact support?</h3>

              <p className="text-slate-600">

                
                You can reach our support team using the live chat feature available on our product, or by submitting a support ticket through your account dashboard.

              </p>

             </div>

            <div>
              
              <h3 className="text-lg font-semibold text-slate-900 mb-2">What is roadside assistance?</h3>

               <p className="text-slate-600">

                Roadside assistance will give emergency help when your vehicle stops working. This includes battery jumps and flat tire changes as well as vehicle unlock services.
              </p>

            </div>
            <div>

              <h3 className="text-lg font-semibold text-slate-900 mb-2">How quickly can I get help?</h3>

               <p className="text-slate-600">

                Live chat support is available all the time. For roadside assistance, response times vary by your location but typically range from 30 minutes to 1 hour depending on your area as well as the type of service needed.
              </p>

            </div>
            <div>

              <h3 className="text-lg font-semibold text-slate-900 mb-2">Is support available 24/7?</h3>

              <p className="text-slate-600">
                Yes our support team is available 24 hours a day, 7 days a week to help you with any questions or emergency situations.
              </p>
             </div>
           </div>
        </div>

        
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 text-white">

          <h2 className="text-2xl font-bold mb-4">Need More Help?</h2>
           <p className="text-blue-100 mb-6">


            Our support team is here to help you with any questions or concerns about our parking product.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">

               <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">

                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />

                  </svg>
               </div>

              <h3 className="font-semibold mb-1">Phone Support</h3>

               <p className="text-blue-100 text-sm">1-800-PARKSPACE</p>

            </div>

            <div className="text-center">


               <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">

                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />

                </svg>
              </div>

              <h3 className="font-semibold mb-1">Email Support</h3>

              <p className="text-blue-100 text-sm">support123@parkspace.com</p>
             </div>
            <div className="text-center">

              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
              
                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">

                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>

              </div>
                <h3 className="font-semibold mb-1">Response Time</h3>
              <p className="text-blue-100 text-sm">Within 1-2 hours</p>
             </div>
            </div>
        </div>
      </div>
    </div>
  );
} 
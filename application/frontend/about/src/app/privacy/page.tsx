"use client";

export default function PrivacyPage() {

  return (

     <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 py-8 md:py-12">

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        
        <div className="text-center mb-8 md:mb-12">

          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3 md:mb-4 tracking-tight">

            Privacy Policy

          </h1>
          <p className="text-lg md:text-xl text-slate-600 font-medium">
             How we protect and handle your personal information
           </p>

        </div>

        

         <div className="bg-blue-50 rounded-2xl p-6 mb-8">

            <p className="text-center text-blue-800 font-medium">

             Last updated: August 2, 2025
          </p>

         </div>

        
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-slate-200/50 p-8 mb-8">

          <h2 className="text-2xl font-bold text-slate-900 mb-6">Your Privacy is important to us</h2>

           <p className="text-slate-600 mb-6">

             At ParkSpace, we are committed to protecting your privacy and making sure your personal information is safe. 
            
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            <div className="text-center p-4 bg-slate-50 rounded-2xl">

               <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">

                 <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">

                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">Secure</h3>

               <p className="text-sm text-slate-600">Your data is encrypted and protected</p>

            </div>
            <div className="text-center p-4 bg-slate-50 rounded-2xl">

               <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">

                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">


                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />

                </svg>
              </div>
              <h3 className="font-semibold text-slate-900 mb-2">Transparent</h3>

               <p className="text-sm text-slate-600">Clear about how we use your data</p>
            </div>

            <div className="text-center p-4 bg-slate-50 rounded-2xl">

               <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">


                 <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">

                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                 </svg>

              </div>

              <h3 className="font-semibold text-slate-900 mb-2">Privacy First</h3>

               <p className="text-sm text-slate-600">Your privacy is our top priority</p>

            </div>
          </div>
        </div>

        
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-slate-200/50 p-8 mb-8">

          <h2 className="text-2xl font-bold text-slate-900 mb-6">Information We Collect</h2>

          <div className="space-y-6">
             <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-3">Personal Information</h3>

              <ul className="space-y-2 text-slate-600">

                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>

                  Name, email address, and phone number for making an account 

                 </li>
                <li className="flex items-start">

                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>

                    Vehicle information for parking and roadside assistance

                </li>

                 <li className="flex items-start">

                   <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>

                  Payment information

                </li>

                <li className="flex items-start">

                   <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>


                   Location data for finding parking spaces near you
                </li>
               </ul>
            </div>
            

          </div>
        </div>

        
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-slate-200/50 p-8 mb-8">

           <h2 className="text-2xl font-bold text-slate-900 mb-6">How We Use Your Information</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

             <div className="space-y-4">

              <div className="flex items-start">

                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">

                  <span className="text-blue-600 font-bold text-sm">1</span>
                </div>
                <div>

                  <h4 className="font-semibold text-slate-900 mb-1">Provide Services</h4>

                  <p className="text-sm text-slate-600">To help you find parking and get roadside assistance when needed</p>
                </div>
              </div>

              <div className="flex items-start">

                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">

                   <span className="text-purple-600 font-bold text-sm">2</span>

                </div>

                <div>

                  <h4 className="font-semibold text-slate-900 mb-1">Communication</h4>

                   <p className="text-sm text-slate-600">To send booking confirmations and updates as well as notifications</p>
                </div>
              </div>

            </div>

            <div className="space-y-4">

              <div className="flex items-start">

                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">

                  <span className="text-green-600 font-bold text-sm">3</span>

                </div>

                <div>
                   <h4 className="font-semibold text-slate-900 mb-1">Improvement</h4>

                  <p className="text-sm text-slate-600">To make our services better and create new features</p>

                </div>

              </div>

              <div className="flex items-start">

                <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">

                  <span className="text-orange-600 font-bold text-sm">4</span>
                </div>
                <div>

                  <h4 className="font-semibold text-slate-900 mb-1">Security</h4>

                   <p className="text-sm text-slate-600">To ensure platform security and prevent fraud</p>

                </div>

              </div>

             </div>

           </div>
        </div>

        


        
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 text-white">

           <h2 className="text-2xl font-bold mb-6">Your Privacy Rights</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <div className="space-y-4">
              <div className="flex items-start">

                 <svg className="w-5 h-5 text-blue-200 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">

                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />

                </svg>

                 <span className="text-blue-100">Access your personal information</span>

              </div>

               <div className="flex items-start">
                
                <svg className="w-5 h-5 text-blue-200 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">


                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />

                </svg>

                <span className="text-blue-100">Request data </span>

              </div>

            </div>
            <div className="space-y-4">
              <div className="flex items-start">

                <svg className="w-5 h-5 text-blue-200 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />

                </svg>

                 <span className="text-blue-100">Delete your account</span>
              </div>

              <div className="flex items-start">

                <svg className="w-5 h-5 text-blue-200 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">

                   <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>

                 <span className="text-blue-100">Opt out of communications</span>

              </div>
            </div>
          </div>
          
          <div className="mt-8 p-6 bg-white/10 rounded-2xl">

            <h3 className="font-semibold mb-2">Contact Us</h3>
            <p className="text-blue-100 mb-4">

              If you have any questions about this Privacy Policy, please contact us:
            </p>
            <div className="space-y-2 text-blue-100">

              <p>Email: privacy@parkspace.com</p>

               <p>Phone: 1-800-PARKSPACE</p>

               <p>Address: 123 Parking Street, San Francisco, CA 94102</p>
            </div>

           </div>
        </div>
        
      </div>

    </div>
  );
} 
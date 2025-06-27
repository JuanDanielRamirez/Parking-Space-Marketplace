'use client';

import { useState } from 'react';

export default function ListSpacePage() {

  const [formData, setFormData] = useState({

    address: '',

     description: '',

       pricePerHour: '',

    pricePerDay: '',

    features: [] as string[],

    rules: '',
     photos: [] as File[]
  });

  const availableFeatures = [

    'EV Charging',

     'Covered',

    'Security Camera',

    '24/7 Access',

     'Accessible',

    'Valet Service',
    
     'Car Wash',

    'Concierge'
  ];

  const handleFeatureToggle = (feature: string) => {

     setFormData(prev => ({
      ...prev,

       features: prev.features.includes(feature)

        ? prev.features.filter(f => f !== feature)

         : [...prev.features, feature]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {

     e.preventDefault();

      console.log('Form submitted:', formData);
    
  };

  return (

    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      
      {/* Hero Section */}

       <section className="relative pt-16 pb-16 overflow-hidden">

         <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/5 via-blue-600/5 to-purple-600/5"></div>

         <div className="absolute w-64 h-64 rounded-full -top-32 -right-32 bg-emerald-400/10 blur-3xl animate-float"></div>
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

          <div className="inline-flex items-center px-4 py-2 mb-8 border rounded-full bg-gradient-to-r from-emerald-500/10 to-blue-500/10 border-emerald-200/50 animate-scale-in">
            <div className="w-2 h-2 mr-3 bg-emerald-500 rounded-full animate-pulse"></div>

             <span className="text-sm font-medium text-slate-600">Earn Money</span>
          </div>
          
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight animate-slide-up">

            <span className="text-transparent bg-gradient-to-r from-slate-900 via-emerald-900 to-slate-900 bg-clip-text">
              List Your
            </span>
             <br />
            <span className="text-transparent bg-gradient-to-r from-emerald-600 via-blue-600 to-purple-600 bg-clip-text">
              Parking Space
            </span>
           </h1>
          
           <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto leading-relaxed animate-slide-up" style={{ animationDelay: '0.2s' }}>
            Turn your unused parking space into a steady income stream. 
            It's free to list and takes less than 5 minutes.
          </p>
        </div>
        </section>

      {/* Form Section */}

      <section className="pb-24">

         <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

           <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-slate-200/50 overflow-hidden">
            
            {/* Form Header */}

            <div className="bg-gradient-to-r from-emerald-50 to-blue-50 px-8 py-6 border-b border-slate-200/50">
              <h2 className="text-2xl font-bold text-slate-900">Space Details</h2>

               <p className="text-slate-600 mt-1">Tell us about your parking space</p>
             </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-8">
              
              {/* Address */}

               <div className="animate-slide-up">

                  <label className="block text-sm font-semibold text-slate-900 mb-3">

                  Location Address *
                </label>
                <div className="relative">

                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">

                    <svg className="h-5 w-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    </svg>
                   </div>
                  <input

                    type="text"
                    required

                     value={formData.address}

                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}

                    placeholder="123 Main Street, San Francisco, CA"

                     className="w-full pl-12 pr-4 py-4 bg-slate-50/50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                  />
                </div>
               </div>

              {/* Description */}

               <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>

                <label className="block text-sm font-semibold text-slate-900 mb-3">
                  Description *
                </label>
                 <textarea

                  required
                   rows={4}
                    value={formData.description}

                   onChange={(e) => setFormData({ ...formData, description: e.target.value })}


                  placeholder="Describe your parking space, location benefits, and any special instructions..."

                   className="w-full px-4 py-4 bg-slate-50/50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all resize-none"
                />
              </div>

              {/* Pricing */}


               <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
                <div>

                   <label className="block text-sm font-semibold text-slate-900 mb-3">

                     Price per Hour *

                  </label>

                  <div className="relative">

                     <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                       <span className="text-slate-500 font-medium">$</span>
                      </div>

                    <input

                      type="number"
                        required

                      min="1"
                       step="0.50"
                        value={formData.pricePerHour}


                      onChange={(e) => setFormData({ ...formData, pricePerHour: e.target.value })}

                       placeholder="12.00"

                      className="w-full pl-8 pr-4 py-4 bg-slate-50/50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                    />
                  </div>
                </div>

                <div>

                  <label className="block text-sm font-semibold text-slate-900 mb-3">

                    Price per Day (Optional)

                  </label>

                  <div className="relative">

                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">

                      <span className="text-slate-500 font-medium">$</span>

                    </div>
                    <input

                      type="number"

                       min="1"

                        step="0.50"

                       value={formData.pricePerDay}

                      onChange={(e) => setFormData({ ...formData, pricePerDay: e.target.value })}

                       placeholder="50.00"

                      className="w-full pl-8 pr-4 py-4 bg-slate-50/50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                    />
                  </div>

                 </div>
              </div>

              {/* Features */}


              <div className="animate-slide-up" style={{ animationDelay: '0.3s' }}>

                 <label className="block text-sm font-semibold text-slate-900 mb-4">

                  Features & Amenities
                </label>


                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">

                  {availableFeatures.map((feature) => (
                    <button

                      key={feature}

                      type="button"

                       onClick={() => handleFeatureToggle(feature)}

                      className={`p-3 rounded-xl text-sm font-medium transition-all duration-200 ${

                         formData.features.includes(feature)

                          ? 'bg-gradient-to-r from-emerald-500 to-blue-500 text-white shadow-lg'

                           : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
                      }`}
                    >
                      {feature}

                    </button>
                  ))}
                </div>
               </div>

              {/* Rules */}

              <div className="animate-slide-up" style={{ animationDelay: '0.4s' }}>

                 <label className="block text-sm font-semibold text-slate-900 mb-3">

                  Rules & Restrictions (Optional)
                 </label>

                 <textarea

                   rows={3}

                  value={formData.rules}


                   onChange={(e) => setFormData({ ...formData, rules: e.target.value })}

                  placeholder="No overnight parking, compact cars only, call before arrival..."

                   className="w-full px-4 py-4 bg-slate-50/50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all resize-none"
                />

              </div>

              {/* Photos Upload */}

              <div className="animate-slide-up" style={{ animationDelay: '0.5s' }}>


                <label className="block text-sm font-semibold text-slate-900 mb-3">

                   Photos
                </label>

                 <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center hover:border-emerald-400 transition-colors">

                  <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4">


                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">

                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />

                    </svg>
                   </div>

                  <p className="text-slate-600 mb-2">Click to upload photos or drag and drop</p>

                   <p className="text-sm text-slate-500">PNG, JPG up to 5MB each (max 10 photos)</p>


                   <input

                    type="file"

                     multiple

                    accept="image/*"

                    className="hidden"

                    onChange={(e) => {


                      const files = Array.from(e.target.files || []);

                       setFormData({ ...formData, photos: files });
                    }}
                  />
                </div>

              </div>

              {/* Submit Button */}

               <div className="pt-6 animate-slide-up" style={{ animationDelay: '0.6s' }}>

                <button

                  type="submit"

                   className="w-full bg-gradient-to-r from-emerald-600 to-blue-600 text-white py-4 px-8 rounded-2xl font-semibold text-lg shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300 hover:from-emerald-700 hover:to-blue-700"
                >
                  List My Space
                 </button>

                 <p className="text-center text-sm text-slate-500 mt-4">


                   By listing your space, you agree to our Terms of Service and Privacy Policy

                </p>
              </div>
            
            </form>
           </div>
         </div>
      </section>

      {/* Benefits Section */}

      <section className="pb-24">


        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">



          <div className="text-center mb-16">

            <h2 className="text-3xl md:text-4xl font-bold text-transparent bg-gradient-to-r from-slate-900 via-emerald-900 to-slate-900 bg-clip-text mb-4">
              Why List With ParkSpace?

            </h2>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {[
              {
                icon: "💰",


                title: "Earn Extra Income",

                description: "Turn your unused space into steady monthly income with no upfront costs.",
                color: "emerald"

              },
              {
                icon: "🛡️",

                title: "Secure & Insured",

                description: "All bookings are covered by our comprehensive insurance policy.",
                color: "blue"
              },
              {
                icon: "📱",

                  title: "Easy Management",

                 description: "Manage bookings, pricing, and availability from your phone.",

                color: "purple"
              }
            ].map((benefit, index) => (

              <div

                key={index}

                 className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-slate-200/50 hover:shadow-xl transition-all duration-300 text-center animate-scale-in"

                 style={{ animationDelay: `${index * 0.1}s` }}
                
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br from-${benefit.color}-500 to-${benefit.color}-600 flex items-center justify-center text-2xl mx-auto mb-6 shadow-lg`}>
                  {benefit.icon}

                </div>

                 <h3 className="text-xl font-semibold text-slate-900 mb-4">{benefit.title}</h3>

                 <p className="text-slate-600 leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
} 
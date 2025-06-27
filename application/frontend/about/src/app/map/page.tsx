'use client';

import { useState, useEffect } from 'react';

import { useSearchParams } from 'next/navigation';

export default function MapPage() {

  const [searchQuery, setSearchQuery] = useState('');

   const [selectedFilter, setSelectedFilter] = useState('all');

    const [showFilters, setShowFilters] = useState(false);


      const searchParams = useSearchParams();

  
  useEffect(() => {

     const search = searchParams.get('search');
    if (search) {

       setSearchQuery(search);

    }
  }, [searchParams]);

  
   const parkingSpaces = [

    {
      id: 1,
      address: "123 SF St, San Francisco",

      price: "$13/hour",

       distance: "0.3 miles",

      rating: 4.8,

       features: ["EV Charging", "Covered"],
      available: true
    },
    {
      id: 2,
       address: "456 City St, San Francisco",

      price: "$8/hour",
      distance: "0.5 miles",

      rating: 4.6,

       features: ["24/7 Access"],
      available: true
    },
    {
      id: 3,

      address: "789 Howard St, San Francisco",
      price: "$15/hour",

      distance: "0.3 miles",
      rating: 4.9,

       features: ["Security Camera", "Covered", "Accessible"],
      available: false
    }
  ];

  const filters = [

    { id: 'all', label: 'All Spaces', count: 12 },

     { id: 'available', label: 'Available Now', count: 8 },

    { id: 'ev', label: 'EV Charging', count: 3 },

      { id: 'covered', label: 'Covered', count: 5 },

     { id: 'accessible', label: 'Accessible', count: 2 }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      
      {/* Search Header */}

      <div className="bg-white border-b border-slate-200 sticky top-16 z-40 shadow-sm">
        
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">

           <div className="flex items-center space-x-4">


            
            {/* Search Input */}

            <div className="flex-1 max-w-2xl">

              <div className="relative">
                
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">

                   <svg className="h-5 w-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">

                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                 </div>
                 <input

                  type="text"


                  placeholder="Search for parking near..."



                  value={searchQuery}

                  onChange={(e) => setSearchQuery(e.target.value)}

                   className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                />
              </div>
            </div>

            {/* Filter Toggle */}

            <button

              onClick={() => setShowFilters(!showFilters)}

               className="px-4 py-3 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-xl text-slate-700 font-medium transition-all duration-200 flex items-center space-x-2"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">

                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
               </svg>

               <span>Filters</span>
             </button>

          </div>

          {/* Filters Row */}

          {showFilters && (

            <div className="mt-4 flex flex-wrap gap-2 animate-slide-up">
               {filters.map((filter) => (
                 <button

                  key={filter.id}

                   onClick={() => setSelectedFilter(filter.id)}

                   className={`px-4 py-2 rounded-xl font-medium text-sm transition-all duration-200 ${

                     selectedFilter === filter.id

                      ? 'bg-blue-600 text-white shadow-lg'

                      : 'bg-white text-slate-700 border border-slate-200 hover:border-blue-200 hover:text-blue-600'
                  }`}
                >
                  {filter.label} ({filter.count})
                </button>
              ))}
              </div>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Map Section */}

          <div className="col-span-2">

             <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">

              <div className="h-96 lg:h-[600px] bg-gradient-to-br from-blue-100 via-slate-100 to-purple-100 flex items-center justify-center relative">

                {/* Map Placeholder */}

                <div className="text-center">

                   <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">

                    <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">

                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />

                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                     </svg>
                   </div>

                  <h3 className="text-xl font-semibold text-slate-900 mb-2">Interactive Map</h3>

                   <p className="text-slate-600">Map integration coming soon!</p>

                  <p className="text-sm text-slate-500 mt-2">

                    This will show real parking spaces with live availability
                  </p>
                </div>

                {/* Mock Map Pins */}

                <div className="absolute top-20 left-20 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center shadow-lg animate-bounce">

                   <span className="text-white text-xs font-bold">$12</span>
                 </div>

                <div className="absolute top-32 right-24 w-8 h-8 bg-emerald-600 rounded-full flex items-center justify-center shadow-lg animate-bounce" style={{ animationDelay: '0.5s' }}>
                  <span className="text-white text-xs font-bold">$8</span>
                 </div>

                <div className="absolute bottom-24 left-32 w-8 h-8 bg-slate-400 rounded-full flex items-center justify-center shadow-lg">
                   <span className="text-white text-xs font-bold">$15</span>
                </div>
               </div>
            </div>
          </div>

          {/* Parking Spaces List */}

          <div className="space-y-4">

            <div className="flex items-center justify-between mb-6">

               <h2 className="text-2xl font-bold text-slate-900">

                Nearby Parking
              </h2>


              <span className="text-sm text-slate-500">

                 {parkingSpaces.length} spaces found
              </span>
             </div>

            {parkingSpaces.map((space, index) => (
              <div

                key={space.id}

                className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-blue-200 hover:shadow-lg transition-all duration-300 animate-scale-in"

                 style={{ animationDelay: `${index * 0.1}s` }}

              >
                <div className="flex items-start justify-between mb-4">
                  <div>

                    <h3 className="font-semibold text-slate-900 mb-1">{space.address}</h3>
                     <p className="text-sm text-slate-500">{space.distance} away</p>
                   </div>
                   <div className="text-right">
                     <p className="text-lg font-bold text-blue-600">{space.price}</p>
                    <div className="flex items-center text-sm text-slate-500">

                      <svg className="w-4 h-4 text-yellow-400 mr-1" fill="currentColor" viewBox="0 0 20 20">

                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      {space.rating}
                    </div>
                  </div>
                 </div>

                <div className="flex flex-wrap gap-2 mb-4">

                  {space.features.map((feature) => (
                    <span

                      key={feature}

                       className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-medium rounded-full"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                <button

                   className={`w-full py-3 px-4 rounded-xl font-semibold transition-all duration-200 ${

                     space.available

                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl transform hover:scale-105'

                       : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                  }`}

                  disabled={!space.available}

                >
                  {space.available ? 'Book Now' : 'Not Available'}
                 </button>
               </div>
            ))}

            {/* Load More Button */}

            <button className="w-full py-4 px-4 bg-white border border-slate-200 rounded-xl text-slate-700 font-medium hover:border-blue-200 hover:text-blue-600 transition-all duration-200">
              Load More Spaces
             </button>
           </div>
         </div>
        </div>
     </div>
  );
} 
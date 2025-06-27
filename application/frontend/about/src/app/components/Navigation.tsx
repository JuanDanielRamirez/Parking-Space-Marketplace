'use client';

import { useState } from 'react';

import Link from 'next/link';

import { useRouter } from 'next/navigation';

export default function Navigation() {

  const [isMenuOpen, setIsMenuOpen] = useState(false);
   const [searchQuery, setSearchQuery] = useState('');

    const router = useRouter();


  const handleSearch = (e: React.FormEvent) => {


     e.preventDefault();

    if (searchQuery.trim()) {



      
      router.push(`/map?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (

      <header className="bg-white/90 backdrop-blur-lg border-b border-slate-200/50 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
          
          {/* Logo */}

          <Link href="/" className="flex items-center space-x-3 group">

             <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg transform transition-transform duration-200 group-hover:scale-105">
              <span className="text-white font-bold text-xl">P</span>
            </div>
             <span className="text-2xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
              ParkSpace
            </span>
          </Link>

          {/* Search Bar - Desktop */}

          <div className="hidden md:flex flex-1 max-w-2xl mx-8">
             <form onSubmit={handleSearch} className="w-full">
               <div className="relative">


                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>

                <input
                
                  type="text"
                   placeholder="Search addresses, locations, or pages..."
                     value={searchQuery}

                   onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-slate-50/50 border border-slate-200 rounded-2xl text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 hover:bg-slate-50"
                />
                {searchQuery && (

                  <button
                    type="button"
                     onClick={() => setSearchQuery('')}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center"
                  >
                     <svg className="h-4 w-4 text-slate-400 hover:text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
             </form>
          </div>

          {/* Navigation Links - Desktop */}

          <nav className="hidden lg:flex items-center space-x-1">
            <Link href="/map" className="px-4 py-2 text-slate-700 hover:text-blue-600 hover:bg-blue-50/50 rounded-xl transition-all duration-200 font-medium">
               Find Parking
             </Link>

            <Link href="/list" className="px-4 py-2 text-slate-700 hover:text-blue-600 hover:bg-blue-50/50 rounded-xl transition-all duration-200 font-medium">
              List Space

             </Link>
             <Link href="/about" className="px-4 py-2 text-slate-700 hover:text-blue-600 hover:bg-blue-50/50 rounded-xl transition-all duration-200 font-medium">
              About
            </Link>
          </nav>

          {/* Auth Buttons - Desktop */}

           <div className="hidden md:flex items-center space-x-3">
             <Link href="/login" className="px-4 py-2 text-slate-700 hover:text-blue-600 transition-colors font-medium">
              Sign In
            </Link>

             <Link href="/signup" className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2.5 rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-200 font-medium shadow-lg hover:shadow-xl transform hover:scale-105">
              Get Started
            </Link>
          </div>

          {/* Mobile menu button */}

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}

            className="md:hidden p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
               {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
             </svg>
          </button>
        </div>

        {/* Mobile Menu */}


         {isMenuOpen && (

          <div className="md:hidden border-t border-slate-200 mt-2 pt-4 pb-4">

            {/* Mobile Search */}

            <form onSubmit={handleSearch} className="mb-4">
              <div className="relative">

                 <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">

                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                 </div>
                 <input
                  type="text"

                  placeholder="Search addresses..."
                  value={searchQuery}


                  onChange={(e) => setSearchQuery(e.target.value)}


                   className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                />
              </div>
            </form>

            {/* Mobile Navigation */}

             <div className="space-y-2">

              <Link

                href="/map" 

                className="block px-4 py-3 text-slate-700 hover:text-blue-600 hover:bg-blue-50/50 rounded-xl transition-all font-medium"
                 onClick={() => setIsMenuOpen(false)}
              >
                Find Parking
              </Link>
               <Link 

                href="/list" 

                className="block px-4 py-3 text-slate-700 hover:text-blue-600 hover:bg-blue-50/50 rounded-xl transition-all font-medium"
                onClick={() => setIsMenuOpen(false)}

              >
                List Your Space
              </Link>
              <Link 

                href="/about" 

                className="block px-4 py-3 text-slate-700 hover:text-blue-600 hover:bg-blue-50/50 rounded-xl transition-all font-medium"
                onClick={() => setIsMenuOpen(false)}

              >
                About
              </Link>
              
               <div className="border-t border-slate-200 mt-4 pt-4 space-y-2">

                <Link 
                  href="/login" 


                   className="block px-4 py-3 text-slate-700 hover:text-blue-600 transition-colors font-medium"

                    onClick={() => setIsMenuOpen(false)}
                >
                  Sign In

                </Link>
                <Link 

                  href="/signup" 

                   className="block bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-3 rounded-xl font-medium text-center shadow-lg"
                    onClick={() => setIsMenuOpen(false)}
                >
                  Get Started

                 </Link>
              </div>
             </div>
          </div>
        )}
      </div>
    </header>
  );
} 
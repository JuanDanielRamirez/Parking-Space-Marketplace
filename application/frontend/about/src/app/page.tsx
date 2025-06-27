
import Link from 'next/link';

import Image from 'next/image';

export default function Home() {
  return (

    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      
      {/* Hero Section */}

      <section className="relative pt-16 pb-32 overflow-hidden">

         <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-purple-600/5 to-indigo-600/5"></div>
        <div className="absolute w-96 h-96 rounded-full -top-48 -left-48 bg-blue-400/10 blur-3xl animate-float"></div>

        <div className="absolute w-64 h-64 rounded-full top-1/4 right-10 bg-purple-400/10 blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center">

            <div className="inline-flex items-center px-4 py-2 mb-8 border rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 border-blue-200/50 animate-scale-in">
              <div className="w-2 h-2 mr-3 bg-blue-500 rounded-full animate-pulse"></div>

              <span className="text-sm font-medium text-slate-600">Reimagining Urban Parking</span>
             </div>
            
             <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight animate-slide-up">
              <span className="text-transparent bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 bg-clip-text">
                Find Parking

              </span>
               <br />
              <span className="text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text">

                Anywhere

              </span>
            </h1>
            
             <p className="text-xl md:text-2xl text-slate-600 mb-12 max-w-3xl mx-auto leading-relaxed animate-slide-up" style={{ animationDelay: '0.2s' }}>
              Connect with parking space owners in your area. Book instantly or list your space 
              to earn extra income. It's that simple.
             </p>
            
             <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: '0.4s' }}>

              <Link 

                href="/map"

                 className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-2xl font-semibold text-lg shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300 hover:from-blue-700 hover:to-purple-700"
              >
                Find Parking Now
                </Link>
              <Link 
                href="/list" 

                className="bg-white/80 backdrop-blur-sm border border-slate-200 text-slate-700 px-8 py-4 rounded-2xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 hover:bg-white hover:text-blue-600"
              >
                List Your Space
              </Link>
            </div>
           </div>
        </div>
      </section>

      {/* Features Section */}

       <section className="py-24 relative">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">

            <div className="inline-flex items-center px-4 py-2 mb-6 border rounded-full bg-gradient-to-r from-emerald-500/10 to-blue-500/10 border-emerald-200/50">
              <div className="w-2 h-2 mr-3 rounded-full bg-emerald-500 animate-pulse"></div>

              <span className="text-sm font-medium text-slate-600">Features</span>
            </div>
            
             <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 bg-clip-text mb-6">
              Why Choose ParkSpace?

            </h2>
            
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">

              We make parking simple, secure, and accessible for everyone
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "🚗",
                 title: "Instant Booking",

                description: "Find and book parking spaces in seconds with our real-time availability system.",

                  gradient: "from-blue-500 to-purple-500"
              },
              {
                icon: "💳",
                 title: "Secure Payments",

                description: "Safe and secure transactions with multiple payment methods and instant confirmations.",

                gradient: "from-emerald-500 to-blue-500"
              },
              {
                icon: "📍",
                 title: "Smart Location",


                description: "Advanced GPS integration helps you find the perfect parking spot near your destination.",

                 gradient: "from-purple-500 to-pink-500"
              }
            ].map((feature, index) => (
              <div


                key={index}

                className="relative group animate-scale-in"

                style={{ animationDelay: `${index * 0.1}s` }}

              >
                <div className="absolute -inset-1 bg-gradient-to-r opacity-20 group-hover:opacity-30 blur transition-all duration-500 rounded-3xl" 

                     style={{ backgroundImage: `linear-gradient(135deg, var(--tw-gradient-stops))` }}></div>

                
                 <div className="relative p-8 bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/50 hover:border-slate-300/50 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2">

                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center text-2xl mb-6 shadow-lg`}>
                    {feature.icon}

                  </div>
                  
                  <h3 className="text-xl font-semibold text-slate-900 mb-4">{feature.title}</h3>

                  <p className="text-slate-600 leading-relaxed">{feature.description}</p>

                </div>
              </div>
            ))}
          </div>
          </div>
       </section>

      {/* How It Works Section */}

      <section className="py-24 bg-gradient-to-r from-slate-50 to-blue-50/50">


        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">


          <div className="text-center mb-20">

             <div className="inline-flex items-center px-4 py-2 mb-6 border rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 border-blue-200/50">
              <div className="w-2 h-2 mr-3 rounded-full bg-blue-500 animate-pulse"></div>

              <span className="text-sm font-medium text-slate-600">Process</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 bg-clip-text mb-6">
              How It Works
            </h2>
          </div>

           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {[
              {
                step: "01",

                title: "Search",

                 description: "Enter your destination and find available parking spaces nearby.",
                color: "blue"
              },
              {
                step: "02", 

                title: "Book",

                description: "Select your preferred spot and book instantly with secure payment.",
                 color: "purple"
              },
              {
                step: "03",

                 title: "Park",

                  description: "Navigate to your reserved space and park with confidence.",
                   color: "emerald"

              }

            ].map((step, index) => (

              <div key={index} className="text-center">

                 <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br from-${step.color}-500 to-${step.color}-600 flex items-center justify-center mx-auto mb-6 shadow-lg`}>
                  <span className="text-white font-bold text-xl">{step.step}</span>

                </div>

                <h3 className="text-xl font-semibold text-slate-900 mb-4">{step.title}</h3>

                <p className="text-slate-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}

      <section className="py-24 relative overflow-hidden">

         <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-purple-600/5 to-indigo-600/5"></div>

         <div className="absolute w-96 h-96 rounded-full -bottom-48 -right-48 bg-purple-400/10 blur-3xl"></div>
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

           <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 bg-clip-text mb-6">
            Ready to Get Started?
          </h2>
          
          <p className="text-xl text-slate-600 mb-12 max-w-2xl mx-auto">

            Join thousands of drivers and space owners who are already using ParkSpace 

            to make parking easier and more affordable.

          </p>
          
           <div className="flex flex-col sm:flex-row gap-4 justify-center">

             <Link 

               href="/map" 

              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-2xl font-semibold text-lg shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300"
            >
              Start Finding Parking

            </Link>

             <Link 
              href="/about" 

              className="bg-white/80 backdrop-blur-sm border border-slate-200 text-slate-700 px-8 py-4 rounded-2xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 hover:bg-white hover:text-blue-600"
            >
              Learn More

            </Link>
          </div>
         </div>
      </section>

      {/* Background Elements */}


      <div className="fixed inset-0 overflow-hidden pointer-events-none">

         <div className="absolute left-1/4 top-1/3 w-96 h-96 bg-gradient-to-r from-blue-300/5 to-purple-300/5 rounded-full blur-3xl"></div>

        <div className="absolute right-1/4 bottom-1/3 w-96 h-96 bg-gradient-to-r from-purple-300/5 to-indigo-300/5 rounded-full blur-3xl"></div>

        </div>
    </div>
  );
}

import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-purple-50/30 relative overflow-hidden">
      
      <div className="fixed inset-0 overflow-hidden pointer-events-none">

         <div className="absolute left-1/4 top-1/3 w-96 h-96 bg-gradient-to-r from-purple-300/10 to-blue-300/10 rounded-full blur-3xl animate-float"></div>

        <div className="absolute right-1/4 bottom-1/3 w-96 h-96 bg-gradient-to-r from-blue-300/10 to-purple-300/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }}></div>

         <div className="absolute left-1/2 top-1/2 w-64 h-64 bg-gradient-to-r from-purple-400/5 to-indigo-400/5 rounded-full blur-3xl animate-float" style={{ animationDelay: "4s" }}></div>
        
        
        <div className="absolute inset-0 opacity-[0.02]" style={{

          backgroundImage: `radial-gradient(circle at 1px 1px, #8b5cf6 1px, transparent 0)`,

           backgroundSize: '40px 40px'

        }}></div>

        
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-purple-400/30 rounded-full animate-pulse" style={{ animationDelay: "0s" }}></div>

         <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-blue-400/40 rounded-full animate-pulse" style={{ animationDelay: "1s" }}></div>


        <div className="absolute bottom-1/4 left-1/3 w-1.5 h-1.5 bg-indigo-400/35 rounded-full animate-pulse" style={{ animationDelay: "2s" }}></div>

         <div className="absolute top-1/2 right-1/4 w-1 h-1 bg-purple-400/25 rounded-full animate-pulse" style={{ animationDelay: "3s" }}></div>


      </div>

      
       <section className="relative pt-16 pb-32 overflow-hidden">

        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/5 via-blue-600/5 to-indigo-600/5"></div>

        
        
        <div className="absolute w-96 h-96 rounded-full -top-48 -left-48 bg-gradient-to-r from-purple-400/10 to-blue-400/10 blur-3xl animate-float"></div>

         <div className="absolute w-64 h-64 rounded-full top-1/4 right-10 bg-gradient-to-r from-blue-400/10 to-purple-400/10 blur-3xl animate-float" style={{ animationDelay: "2s" }}></div>

        <div className="absolute w-80 h-80 rounded-full bottom-1/4 left-1/4 bg-gradient-to-r from-indigo-400/10 to-purple-400/10 blur-3xl animate-float" style={{ animationDelay: "4s" }}></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center">

            
            <div className="inline-flex items-center px-6 py-3 mb-8 border-2 rounded-full bg-gradient-to-r from-purple-500/10 to-blue-500/10 border-purple-200/50 animate-scale-in shadow-purple-glow hover:shadow-purple-glow hover:scale-105 transition-all duration-300 animate-breathing">

              <div className="w-3 h-3 mr-3 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full animate-pulse"></div>


              <span className="text-sm font-semibold text-slate-700 animate-textShimmer">
                
                Reimagining Urban Parking
              </span>
            </div>

            
            <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight animate-slide-up">

              <span className="text-transparent bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 bg-clip-text animate-gradientFlow">
                Find Parking
              </span>
              <br />

              <span className="text-transparent bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 bg-clip-text animate-gradientFlow">
                Anywhere
              </span>
            </h1>

            
            <p
               className="text-xl md:text-2xl text-slate-600 mb-12 max-w-3xl mx-auto leading-relaxed animate-slide-up font-medium"

              style={{ animationDelay: "0.2s" }}
            >
              Connect with parking space owners around you. Book instantly or
              list your own space to earn money. It's so simple!
            </p>

            
            <div

              className="flex flex-col sm:flex-row gap-6 justify-center animate-slide-up"

              style={{ animationDelay: "0.4s" }}
            >
              <Link
                href="/map"

                className="group relative bg-gradient-to-r from-purple-600 via-purple-500 to-blue-600 text-white px-10 py-5 rounded-3xl font-bold text-lg shadow-2xl hover:shadow-purple-500/25 transform hover:scale-105 transition-all duration-300 hover:from-purple-700 hover:via-purple-600 hover:to-blue-700 overflow-hidden animate-neonGlow"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

                <span className="relative flex items-center justify-center">

                   <svg className="w-5 h-5 mr-2 animate-wave" fill="none" stroke="currentColor" viewBox="0 0 24 24">

                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />

                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />

                   </svg>

                   Find Parking Now

                </span>
              </Link>
              
              <Link
                href="/list"

                 className="group relative bg-white/90 backdrop-blur-sm border-2 border-purple-200/50 text-slate-700 px-10 py-5 rounded-3xl font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 hover:bg-white hover:border-purple-300 hover:text-purple-600 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/0 via-purple-500/5 to-purple-500/0 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>


                <span className="relative flex items-center justify-center">

                   <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">

                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />


                   </svg>

                  List Your Space

                </span>
              </Link>
            </div>


           </div>
        </div>

       </section>
    </div>
  );
}

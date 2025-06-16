import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const sfPro = Inter({ 
  variable: "--font-sf-pro",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "ParkSpace | Premium Parking Solutions",
  description: "Find and rent parking spaces instantly. Connect with local property owners for convenient, secure parking.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${sfPro.variable} antialiased`}
      >
        
        <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">P</span>
                </div>
                <span className="text-xl font-semibold text-gray-900">ParkSpace</span>
              </div>

              
              <nav className="hidden md:flex items-center space-x-8">
                <a href="/find" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Find Parking</a>
                <a href="/list" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">List Your Space</a>
                <a href="/how-it-works" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">How It Works</a>
                <a href="/about" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">About</a>
              </nav>

              
              <div className="flex items-center space-x-4">
                <a href="/login" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Sign In</a>
                <a href="/signup" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium">Get Started</a>
              </div>
            </div>
          </div>
        </header>

        
        <main className="min-h-screen">{children}</main>

        
        <footer className="bg-gray-50 border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-6 py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="col-span-1 md:col-span-2">
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-lg">P</span>
                  </div>
                  <span className="text-xl font-semibold text-gray-900">ParkSpace</span>
                </div>
                <p className="text-gray-600 max-w-md">
                We're a passionate group committed to building a platform that connects parking space owners with drivers, 
                making city parking easier and more accessible.
                </p>
              </div>
              
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Platform</h3>
                <ul className="space-y-2 text-gray-600">
                  <li><a href="/find" className="hover:text-blue-600 transition-colors">Find Parking</a></li>
                  <li><a href="/list" className="hover:text-blue-600 transition-colors">List Your Space</a></li>
                  <li><a href="/pricing" className="hover:text-blue-600 transition-colors">Pricing</a></li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Company</h3>
                <ul className="space-y-2 text-gray-600">
                  <li><a href="/about" className="hover:text-blue-600 transition-colors">About Us</a></li>
                  <li><a href="/support" className="hover:text-blue-600 transition-colors">Support</a></li>
                  <li><a href="/privacy" className="hover:text-blue-600 transition-colors">Privacy</a></li>
                </ul>
              </div>
            </div>
            
            <div className="border-t border-gray-200 mt-8 pt-8 text-center text-gray-500">
              <p>&copy; 2025 ParkSpace. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}












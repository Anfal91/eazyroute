import { Play, Monitor } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function DemoSection() {
  return (
    <section id="demo" className="py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center bg-gradient-to-r from-[#325eae]/10 to-[#5fb376]/10 text-[#325eae] px-4 py-2 rounded-full mb-4 sm:mb-6">
            <Monitor className="w-4 h-4 mr-2" />
            <span className="text-xs sm:text-sm font-semibold">See it in Action</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 sm:mb-6 bg-gradient-to-r from-[#325eae] to-[#5fb376] bg-clip-text text-transparent px-4">
            Experience EazyRoute Live
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto px-4">
            Watch how our platform simplifies recurring payments and automates your financial workflows
          </p>
        </div>

        {/* Demo Video/Image Container */}
        <div className="max-w-6xl mx-auto">
          <div className="relative group">
            {/* Premium shadow effect */}
            <div className="absolute -inset-2 sm:-inset-4 bg-gradient-to-r from-[#325eae]/20 to-[#5fb376]/20 rounded-2xl sm:rounded-3xl blur-2xl opacity-75 group-hover:opacity-100 transition-opacity"></div>
            
            {/* Main demo container */}
            <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-gray-700">
              {/* Browser mockup header */}
              <div className="bg-gray-800 px-3 sm:px-4 py-2 sm:py-3 flex items-center gap-2 border-b border-gray-700">
                <div className="flex gap-1.5 sm:gap-2">
                  <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-red-500"></div>
                  <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-green-500"></div>
                </div>
                <div className="flex-1 mx-2 sm:mx-4">
                  <div className="bg-gray-700 rounded-lg px-2 sm:px-4 py-1 sm:py-1.5 text-xs sm:text-sm text-gray-400 flex items-center">
                    <span className="text-[#5fb376] mr-1 sm:mr-2">🔒</span>
                    <span className="truncate">https://admin.eazyroute.in</span>
                  </div>
                </div>
              </div>
              
              {/* Demo placeholder with play button */}
              <div className="relative aspect-video bg-gradient-to-br from-[#325eae]/20 to-[#5fb376]/20 flex items-center justify-center">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=675&fit=crop"
                  alt="EazyRoute Dashboard Demo"
                  className="w-full h-full object-cover"
                />
                
                {/* Play button overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/50 transition-colors">
                  <button className="relative group/play">
                    <div className="absolute inset-0 bg-white rounded-full blur-xl opacity-50 group-hover/play:opacity-75 transition-opacity"></div>
                    <div className="relative bg-white rounded-full p-6 sm:p-8 shadow-2xl transform group-hover/play:scale-110 transition-transform">
                      <Play className="w-8 h-8 sm:w-10 lg:w-12 sm:h-10 lg:h-12 text-[#325eae] fill-current ml-1" />
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Feature highlights below demo */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8 sm:mt-12">
            <div className="text-center">
              <div className="text-3xl sm:text-4xl mb-2">⚙️</div>
              <h3 className="font-semibold text-gray-900 mb-2 text-sm sm:text-base">Easy Setup</h3>
              <p className="text-gray-600 text-xs sm:text-sm">Get started in minutes with our intuitive interface</p>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl mb-2">📱</div>
              <h3 className="font-semibold text-gray-900 mb-2 text-sm sm:text-base">Mobile-First</h3>
              <p className="text-gray-600 text-xs sm:text-sm">Manage everything on the go with our mobile app</p>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl mb-2">🎯</div>
              <h3 className="font-semibold text-gray-900 mb-2 text-sm sm:text-base">Real-Time Insights</h3>
              <p className="text-gray-600 text-xs sm:text-sm">Track payments and analytics as they happen</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
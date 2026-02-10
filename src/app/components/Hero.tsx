import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router";

interface HeroProps {
  onGetStarted: () => void;
}

export function Hero({ onGetStarted }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#325eae] via-[#2d5399] to-[#1e3a66] py-12 sm:py-16 lg:py-20">
      {/* Premium Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Animated gradient orbs */}
        <div className="absolute top-10 right-10 w-64 sm:w-96 lg:w-[500px] h-64 sm:h-96 lg:h-[500px] bg-[#5fb376]/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 left-10 w-64 sm:w-96 lg:w-[500px] h-64 sm:h-96 lg:h-[500px] bg-[#4a78c9]/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>
        
        {/* Floating particles */}
        <div className="absolute top-20 left-[10%] w-3 h-3 bg-[#5fb376] rounded-full animate-ping"></div>
        <div className="absolute top-40 right-[15%] w-2 h-2 bg-white/60 rounded-full animate-ping" style={{ animationDelay: '0.5s' }}></div>
        <div className="absolute bottom-40 left-[20%] w-2 h-2 bg-[#5fb376] rounded-full animate-ping" style={{ animationDelay: '1.5s' }}></div>
        <div className="absolute top-[60%] right-[25%] w-3 h-3 bg-white/40 rounded-full animate-ping" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Limited time banner - Premium */}
          <div className="inline-flex items-center bg-white/10 backdrop-blur-md border border-white/20 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-full mb-6 sm:mb-8 shadow-2xl hover:scale-105 transition-transform hover:bg-white/15">
            <Sparkles className="w-4 sm:w-5 h-4 sm:h-5 mr-2 text-[#5fb376] animate-pulse" />
            <span className="text-xs sm:text-sm font-semibold">Limited Time Offer – Up to 56% Off on All Plans</span>
          </div>

          {/* Main headline - Premium */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-4 sm:mb-6 text-white leading-tight tracking-tight px-4 font-extrabold">
            Empowering Business Through
            <br />
            <span className="relative inline-block mt-2">
              <span className="relative z-10 bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent">
                Effortless Automation
              </span>
              {/* Animated underline */}
              <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-blue-300 via-white to-blue-300 rounded-full shadow-lg shadow-white/50"></div>
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-base sm:text-lg md:text-xl text-white/80 max-w-3xl mx-auto mb-8 sm:mb-10 leading-relaxed px-4">
            Democratize financial automation for your business. From gyms to NGOs, we provide 
            transparent, secure, and simple recurring payment solutions.
          </p>

          {/* CTA Buttons - Premium */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center mb-10 sm:mb-12 px-4">
            <button 
              onClick={onGetStarted}
              className="w-full sm:w-auto group relative bg-gradient-to-r from-[#5fb376] to-[#7bc98f] text-white px-8 sm:px-10 py-4 sm:py-5 rounded-2xl transition-all transform hover:scale-105 shadow-2xl hover:shadow-[#5fb376]/50 flex items-center justify-center text-base sm:text-lg font-bold overflow-hidden"
            >
              <span className="relative z-10 flex items-center">
                Get Started Free
                <ArrowRight className="ml-2 sm:ml-3 w-5 sm:w-6 h-5 sm:h-6 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#7bc98f] to-[#5fb376] opacity-0 group-hover:opacity-100 transition-opacity"></div>
              {/* Shimmer effect */}
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
            </button>
            <Link 
              to="/pricing"
              className="w-full sm:w-auto group bg-white/10 backdrop-blur-md border-2 border-white/30 text-white px-8 sm:px-10 py-4 sm:py-5 rounded-2xl hover:bg-white/20 transition-all text-base sm:text-lg font-bold flex items-center justify-center hover:shadow-xl"
            >
              View Pricing
              <svg className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
          </div>

          {/* Trust indicators - Premium Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-5xl mx-auto px-4">
            {[
              { icon: "🔒", title: "Bank-Grade", subtitle: "Security" },
              { icon: "⚡", title: "Instant", subtitle: "Payments" },
              { icon: "📊", title: "Audit", subtitle: "Ready" },
              { icon: "💯", title: "100%", subtitle: "Transparent" }
            ].map((item, index) => (
              <div key={index} className="relative bg-white/10 backdrop-blur-md border-2 border-white/20 rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-2 hover:scale-105 duration-300 group overflow-hidden hover:bg-white/15">
                {/* Shine effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                
                <div className="relative">
                  <div className="text-3xl sm:text-4xl lg:text-5xl mb-2 sm:mb-3 group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
                  <div className="font-bold text-white text-sm sm:text-base">{item.title}</div>
                  <div className="text-white/70 text-xs sm:text-sm font-medium">{item.subtitle}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
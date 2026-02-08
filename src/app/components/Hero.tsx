import { ArrowRight, Sparkles } from "lucide-react";

export function Hero() {
  const scrollToPricing = () => {
    const element = document.getElementById('pricing');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#325eae]/5 via-white to-[#5fb376]/5 py-16 sm:py-24 lg:py-32 xl:py-40">
      {/* Premium Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-64 sm:w-80 lg:w-96 h-64 sm:h-80 lg:h-96 bg-[#325eae]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-64 sm:w-80 lg:w-96 h-64 sm:h-80 lg:h-96 bg-[#5fb376]/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] sm:w-[600px] lg:w-[800px] h-[500px] sm:h-[600px] lg:h-[800px] bg-gradient-to-r from-[#325eae]/5 to-[#5fb376]/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Limited time banner - Premium */}
          <div className="inline-flex items-center bg-gradient-to-r from-[#325eae]/10 to-[#5fb376]/10 border border-[#325eae]/20 text-[#325eae] px-4 sm:px-6 py-2 sm:py-3 rounded-full mb-8 sm:mb-10 shadow-lg backdrop-blur-sm">
            <Sparkles className="w-4 sm:w-5 h-4 sm:h-5 mr-2 text-[#5fb376]" />
            <span className="text-xs sm:text-sm font-semibold">Limited Time Offer – Up to 56% Off on All Plans</span>
          </div>

          {/* Main headline - Premium */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl mb-6 sm:mb-8 bg-gradient-to-r from-[#325eae] via-[#4a78c9] to-[#5fb376] bg-clip-text text-transparent leading-tight tracking-tight px-4">
            Empowering Business
            <br />
            <span className="font-extrabold">Effortless Automation</span>
          </h1>

          {/* Subheadline */}
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-600 max-w-4xl mx-auto mb-10 sm:mb-12 leading-relaxed px-4">
            Democratize financial automation for your business. From gyms to NGOs, we provide 
            transparent, secure, and simple recurring payment solutions.
          </p>

          {/* CTA Buttons - Premium */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center mb-16 sm:mb-20 px-4">
            <button className="w-full sm:w-auto group relative bg-gradient-to-r from-[#325eae] to-[#4a78c9] text-white px-8 sm:px-10 py-4 sm:py-5 rounded-2xl transition-all transform hover:scale-105 shadow-2xl hover:shadow-[#325eae]/30 flex items-center justify-center text-base sm:text-lg font-semibold overflow-hidden">
              <span className="relative z-10 flex items-center">
                Get Started Free
                <ArrowRight className="ml-2 sm:ml-3 w-5 sm:w-6 h-5 sm:h-6 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#4a78c9] to-[#325eae] opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </button>
            <button 
              onClick={scrollToPricing}
              className="w-full sm:w-auto border-2 border-[#325eae] text-[#325eae] px-8 sm:px-10 py-4 sm:py-5 rounded-2xl hover:bg-[#325eae]/5 transition-all text-base sm:text-lg font-semibold backdrop-blur-sm"
            >
              View Pricing
            </button>
          </div>

          {/* Trust indicators - Premium Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-5xl mx-auto px-4">
            {[
              { icon: "🔒", title: "Bank-Grade", subtitle: "Security" },
              { icon: "⚡", title: "Instant", subtitle: "Payments" },
              { icon: "📊", title: "Audit", subtitle: "Ready" },
              { icon: "💯", title: "100%", subtitle: "Transparent" }
            ].map((item, index) => (
              <div key={index} className="bg-white/80 backdrop-blur-sm border border-gray-100 rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1">
                <div className="text-3xl sm:text-4xl lg:text-5xl mb-2 sm:mb-3">{item.icon}</div>
                <div className="font-semibold text-gray-900 text-sm sm:text-base">{item.title}</div>
                <div className="text-gray-600 text-xs sm:text-sm">{item.subtitle}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
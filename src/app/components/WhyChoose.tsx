import { RefreshCw, Receipt, FileCheck, TrendingUp } from "lucide-react";

export function WhyChoose() {
  const features = [
    {
      icon: RefreshCw,
      title: "Recurring Auto-Debit",
      description: "Weekly, Monthly, or Yearly. Set the schedule, and our system collects it automatically via UPI/NACH.",
      gradient: "from-[#325eae] to-[#4a78c9]"
    },
    {
      icon: Receipt,
      title: "Instant Receipts",
      description: "No more paper. Digital receipts are sent automatically to your customers via WhatsApp & SMS.",
      gradient: "from-[#5fb376] to-[#7bc98f]"
    },
    {
      icon: FileCheck,
      title: "Audit-Ready",
      description: "Every transaction is logged. Export clean reports for your CA in one click.",
      gradient: "from-[#325eae] to-[#5fb376]"
    },
    {
      icon: TrendingUp,
      title: "Smart Retries",
      description: "Payment failed? Our AI retries automatically at the best time to recover your revenue.",
      gradient: "from-[#4a78c9] to-[#5fb376]"
    }
  ];

  return (
    <section id="features" className="py-16 sm:py-20 lg:py-24 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden opacity-40">
        <div className="absolute top-1/4 -right-32 sm:-right-48 w-64 sm:w-80 lg:w-96 h-64 sm:h-80 lg:h-96 bg-[#325eae]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 -left-32 sm:-left-48 w-64 sm:w-80 lg:w-96 h-64 sm:h-80 lg:h-96 bg-[#5fb376]/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 sm:mb-6 bg-gradient-to-r from-[#325eae] to-[#5fb376] bg-clip-text text-transparent px-4">
            Why Choose EazyRoute?
          </h2>
          <div className="w-20 sm:w-24 h-1 sm:h-1.5 bg-gradient-to-r from-[#325eae] to-[#5fb376] mx-auto rounded-full"></div>
        </div>

        {/* Features Grid - Premium Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10">
          {features.map((feature, index) => (
            <div 
              key={index}
              className={`group relative bg-gradient-to-br ${feature.gradient} bg-opacity-10 rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-xl hover:shadow-2xl transition-all duration-300 border-2 border-white/50 hover:border-white/80 overflow-hidden backdrop-blur-sm`}
            >
              {/* Animated background effect */}
              <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className={`absolute -top-24 -right-24 w-48 h-48 bg-gradient-to-br ${feature.gradient} opacity-20 rounded-full blur-3xl group-hover:opacity-30 transition-opacity duration-500`}></div>
              
              {/* Content */}
              <div className="relative">
                {/* Icon */}
                <div className={`inline-flex p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-white shadow-xl mb-4 sm:mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                  <feature.icon className={`w-6 h-6 sm:w-8 sm:h-8 text-[#325eae]`} />
                </div>

                {/* Title */}
                <h3 className="text-xl sm:text-2xl mb-3 sm:mb-4 text-white font-bold group-hover:text-white transition-colors drop-shadow-lg">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-sm sm:text-base text-white/90 leading-relaxed font-medium">
                  {feature.description}
                </p>
              </div>

              {/* Shine effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 sm:mt-20 text-center">
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-center justify-center px-4">
            <button className="w-full sm:w-auto bg-gradient-to-r from-[#325eae] to-[#4a78c9] text-white px-8 sm:px-10 py-4 sm:py-5 rounded-2xl hover:shadow-2xl hover:shadow-[#325eae]/30 transition-all transform hover:scale-105 font-semibold text-base sm:text-lg">
              Start Your Free Trial
            </button>
            <button className="w-full sm:w-auto border-2 border-[#5fb376] text-[#5fb376] px-8 sm:px-10 py-4 sm:py-5 rounded-2xl hover:bg-[#5fb376]/5 transition-all font-semibold text-base sm:text-lg">
              Schedule a Demo
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
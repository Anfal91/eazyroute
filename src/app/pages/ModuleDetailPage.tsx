import { useParams, Link } from "react-router";
import { getModuleById } from "../data/modulesData";
import { ArrowLeft, Check, Play } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function ModuleDetailPage() {
  const { moduleId } = useParams();
  const module = moduleId ? getModuleById(moduleId) : undefined;

  if (!module) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl mb-4">Module Not Found</h1>
          <Link to="/" className="text-primary hover:underline">
            Go back to home
          </Link>
        </div>
      </div>
    );
  }

  const ModuleIcon = module.icon;

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-lg z-50 border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-20">
            <div className="flex items-center gap-4 sm:gap-6">
              <Link to="/">
                <img 
                  src="https://res.cloudinary.com/dql8xbmqj/image/upload/v1770393502/PNG_vmphjl.png" 
                  alt="EazyRoute 11" 
                  className="h-8 sm:h-10 md:h-12 w-auto"
                />
              </Link>
            </div>
            <Link 
              to="/"
              className="flex items-center gap-2 text-gray-700 hover:text-primary transition-colors font-medium text-sm sm:text-base"
            >
              <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="hidden sm:inline">Back to Home</span>
              <span className="sm:hidden">Back</span>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 sm:pt-32 pb-12 sm:pb-16 bg-gradient-to-br from-[#325eae]/5 via-white to-[#5fb376]/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center mb-12">
            {/* Icon */}
            <div className={`inline-flex p-6 sm:p-8 rounded-3xl bg-gradient-to-br ${module.color} mb-6 sm:mb-8 shadow-2xl`}>
              <ModuleIcon className="w-12 h-12 sm:w-16 sm:h-16 text-white" />
            </div>

            {/* Title */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 sm:mb-6 text-gray-900 max-w-4xl px-4">
              {module.title}
            </h1>

            {/* Description */}
            <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 max-w-3xl mb-8 sm:mb-10 px-4">
              {module.description}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 w-full sm:w-auto px-4">
              <button className="w-full sm:w-auto bg-gradient-to-r from-[#325eae] to-[#4a78c9] text-white px-8 sm:px-10 py-4 sm:py-5 rounded-2xl hover:shadow-2xl hover:shadow-[#325eae]/30 transition-all transform hover:scale-105 font-semibold text-base sm:text-lg">
                Start Free Trial
              </button>
              <button className="w-full sm:w-auto border-2 border-[#5fb376] text-[#5fb376] px-8 sm:px-10 py-4 sm:py-5 rounded-2xl hover:bg-[#5fb376]/5 transition-all font-semibold text-base sm:text-lg">
                Schedule Demo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Image Section */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl overflow-hidden shadow-2xl border border-gray-200">
            <ImageWithFallback
              src={module.image}
              alt={module.title}
              className="w-full h-auto aspect-video object-cover"
            />
          </div>
        </div>
      </section>

      {/* Detailed Description Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-6 sm:mb-8 text-gray-900 text-center">
              Overview
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-gray-700 leading-relaxed mb-8 sm:mb-12">
              {module.detailedDescription}
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-4 sm:mb-6 bg-gradient-to-r from-[#325eae] to-[#5fb376] bg-clip-text text-transparent">
              Key Features
            </h2>
            <div className="w-20 sm:w-24 h-1 sm:h-1.5 bg-gradient-to-r from-[#325eae] to-[#5fb376] mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto">
            {module.features.map((feature, index) => (
              <div 
                key={index}
                className="flex items-start gap-4 bg-gradient-to-br from-gray-50 to-white p-6 sm:p-8 rounded-2xl border border-gray-100 hover:shadow-xl transition-all"
              >
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-[#325eae] to-[#5fb376] flex items-center justify-center flex-shrink-0 shadow-lg">
                  <Check className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                </div>
                <p className="text-sm sm:text-base lg:text-lg text-gray-700 flex-1">
                  {feature}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-4 sm:mb-6 text-gray-900">
              See It In Action
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto">
              Watch how our {module.name} system can transform your business operations
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="relative group">
              {/* Premium shadow effect */}
              <div className="absolute -inset-2 sm:-inset-4 bg-gradient-to-r from-[#325eae]/20 to-[#5fb376]/20 rounded-2xl sm:rounded-3xl blur-2xl opacity-75 group-hover:opacity-100 transition-opacity"></div>
              
              {/* Video container */}
              <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl">
                {/* Browser mockup header */}
                <div className="bg-gray-800 px-3 sm:px-4 py-2 sm:py-3 flex items-center gap-2 border-b border-gray-700">
                  <div className="flex gap-1.5 sm:gap-2">
                    <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-red-500"></div>
                    <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-green-500"></div>
                  </div>
                </div>

                {/* Video iframe */}
                <div className="relative aspect-video bg-black">
                  <iframe
                    className="w-full h-full"
                    src={module.videoUrl}
                    title={`${module.title} Demo`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-r from-[#325eae] to-[#5fb376]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-4 sm:mb-6 text-white">
            Ready to Get Started?
          </h2>
          <p className="text-lg sm:text-xl lg:text-2xl text-white/90 mb-8 sm:mb-10 max-w-3xl mx-auto">
            Join thousands of businesses already using EazyRoute to automate their operations
          </p>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center px-4">
            <button className="w-full sm:w-auto bg-white text-[#325eae] px-8 sm:px-10 py-4 sm:py-5 rounded-2xl hover:shadow-2xl transition-all transform hover:scale-105 font-bold text-base sm:text-lg">
              Start Free Trial
            </button>
            <Link 
              to="/#pricing"
              className="w-full sm:w-auto border-2 border-white text-white px-8 sm:px-10 py-4 sm:py-5 rounded-2xl hover:bg-white/10 transition-all font-semibold text-base sm:text-lg inline-flex items-center justify-center"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12 mb-8 sm:mb-12">
            <div className="sm:col-span-2">
              <Link to="/">
                <img 
                  src="https://res.cloudinary.com/dql8xbmqj/image/upload/v1770393502/PNG_vmphjl.png" 
                  alt="EazyRoute 11" 
                  className="h-10 sm:h-12 w-auto mb-4 sm:mb-6 brightness-0 invert"
                />
              </Link>
              <p className="text-gray-400 text-base sm:text-lg mb-4 sm:mb-6">Empowering Business with Effortless Automation</p>
              <p className="text-gray-500 text-sm">Democratize financial automation for businesses of all sizes.</p>
            </div>
            <div>
              <h4 className="mb-4 sm:mb-6 text-base sm:text-lg">Quick Links</h4>
              <ul className="space-y-2 sm:space-y-3 text-gray-400 text-sm sm:text-base">
                <li><Link to="/#demo" className="hover:text-white transition-colors">Demo</Link></li>
                <li><Link to="/#features" className="hover:text-white transition-colors">Features</Link></li>
                <li><Link to="/#modules" className="hover:text-white transition-colors">Modules</Link></li>
                <li><Link to="/#pricing" className="hover:text-white transition-colors">Pricing</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 sm:mb-6 text-base sm:text-lg">Contact</h4>
              <p className="text-gray-400 mb-4 text-sm sm:text-base">Ready to automate your business?</p>
              <button className="bg-gradient-to-r from-primary to-[#4a78c9] text-white px-4 sm:px-6 py-2 sm:py-3 rounded-xl hover:shadow-lg transition-all transform hover:scale-105 text-sm sm:text-base">
                Contact Us
              </button>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-6 sm:pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2026 EazyRoute 11 Pvt Ltd. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

import { useState } from "react";
import { Check, Crown, Star, Sparkles, Gem, Wrench, Users, ArrowRight, Home, Menu, X } from "lucide-react";
import { Link } from "react-router";
import { EnquiryForm } from "../components/EnquiryForm";

export function PricingPage() {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-lg z-50 border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-20">
            <div className="flex items-center">
              <Link to="/">
                <img 
                  src="https://res.cloudinary.com/dql8xbmqj/image/upload/v1770393502/PNG_vmphjl.png" 
                  alt="EazyRoute 11" 
                  className="h-8 sm:h-10 md:h-12 w-auto"
                />
              </Link>
            </div>
            
            {/* Desktop Navigation */}
            <Link 
              to="/"
              className="hidden md:flex items-center gap-2 text-sm lg:text-base text-gray-700 hover:text-primary transition-colors font-medium"
            >
              <Home className="w-4 h-4" />
              Back to Home
            </Link>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-gray-700" />
              ) : (
                <Menu className="w-6 h-6 text-gray-700" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div 
          className={`md:hidden transition-all duration-300 ease-in-out ${
            isMobileMenuOpen 
              ? 'max-h-24 opacity-100' 
              : 'max-h-0 opacity-0 overflow-hidden'
          }`}
        >
          <div className="px-4 pt-2 pb-4 bg-white border-t border-gray-100">
            <Link 
              to="/" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-2 px-4 py-3 text-base text-gray-700 hover:bg-gray-50 rounded-lg transition-colors font-medium"
            >
              <Home className="w-4 h-4" />
              Back to Home
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-24 sm:pt-28 pb-16 sm:pb-20">
        <section className="relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0 overflow-hidden opacity-40">
            <div className="absolute top-1/3 left-0 w-96 h-96 bg-[#325eae]/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-[#5fb376]/20 rounded-full blur-3xl"></div>
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section Header */}
            <div className="text-center mb-12 sm:mb-16">
              <div className="inline-flex items-center bg-gradient-to-r from-[#325eae]/10 to-[#5fb376]/10 text-[#325eae] px-4 py-2 rounded-full mb-4 sm:mb-6">
                <Crown className="w-4 h-4 mr-2" />
                <span className="text-xs sm:text-sm font-semibold">Flexible Pricing</span>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 sm:mb-6 bg-gradient-to-r from-[#325eae] to-[#5fb376] bg-clip-text text-transparent px-4">
                Choose Your Route to
                <br />
                Financial Freedom
              </h1>
              <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto px-4">
                Automate collections, simplify audits, and grow your revenue. Select the plan that fits your scale.
              </p>
            </div>

            {/* Limited Time Banner */}
            <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 text-white text-center py-4 sm:py-5 px-4 sm:px-6 rounded-xl sm:rounded-2xl mb-12 sm:mb-16 shadow-2xl relative overflow-hidden">
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLW9wYWNpdHk9IjAuMSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-30"></div>
              <div className="relative flex items-center justify-center gap-2 sm:gap-3 flex-wrap">
                <Sparkles className="w-5 sm:w-6 h-5 sm:h-6 animate-pulse" />
                <span className="text-base sm:text-lg lg:text-xl font-bold">🎉 Limited Time Offer – Save Up to 56% on All Plans!</span>
                <Sparkles className="w-5 sm:w-6 h-5 sm:h-6 animate-pulse" />
              </div>
            </div>

            {/* Pricing Cards Grid - Top 3 */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 mb-6 sm:mb-8">
              {/* SILVER */}
              <div className="group relative bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 border-2 border-gray-200 hover:border-gray-300 overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-gray-400/20 to-transparent rounded-bl-full"></div>
                
                <div className="relative p-4 sm:p-6 md:p-8">
                  <div className="flex items-center justify-between mb-4 sm:mb-6">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Star className="w-5 h-5 sm:w-6 sm:h-6 text-gray-500" />
                        <h3 className="text-xl sm:text-2xl text-gray-900">SILVER</h3>
                      </div>
                      <p className="text-xs sm:text-sm text-gray-600">The Starter</p>
                    </div>
                  </div>

                  <div className="mb-6 pb-4 sm:pb-6 border-b border-gray-200">
                    <p className="text-xs sm:text-sm text-gray-600 mb-3 sm:mb-4">
                      Best for: <span className="font-semibold text-gray-900">Small Freelancers, Single-Property Owners</span>
                    </p>
                    
                    <div className="flex items-baseline gap-2 mb-2">
                      <span className="text-gray-400 line-through text-base sm:text-lg">₹11,111</span>
                      <span className="bg-green-100 text-green-700 px-2 py-1 rounded-lg text-xs font-bold">55% OFF</span>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl sm:text-5xl text-gray-900">₹5,000</span>
                      <span className="text-sm sm:text-base text-gray-500">+ GST</span>
                    </div>
                  </div>

                  <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Users className="w-4 h-4 text-gray-600" />
                      </div>
                      <span className="text-sm text-gray-700"><strong>2 Users</strong> (1 Admin + 1 Staff)</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-4 h-4 text-green-600" />
                      </div>
                      <span className="text-sm text-gray-700">Up to <strong>100 Customers</strong></span>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-4 h-4 text-green-600" />
                      </div>
                      <span className="text-sm text-gray-700">Select <strong>1 Module</strong></span>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-4 h-4 text-green-600" />
                      </div>
                      <span className="text-sm text-gray-700">Monthly & Quarterly Auto-Debit</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-4 h-4 text-green-600" />
                      </div>
                      <span className="text-sm text-gray-700">Basic Digital Receipts</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-4 h-4 text-green-600" />
                      </div>
                      <span className="text-sm text-gray-700">Email Support</span>
                    </div>
                  </div>

                  <button 
                    onClick={() => setIsEnquiryOpen(true)}
                    className="w-full bg-gradient-to-r from-gray-500 to-gray-600 text-white py-4 rounded-xl hover:shadow-lg transition-all transform hover:scale-[1.02] font-semibold flex items-center justify-center gap-2 group-hover:gap-3"
                  >
                    Choose Silver
                    <ArrowRight className="w-5 h-5 transition-all" />
                  </button>
                </div>
              </div>

              {/* GOLD - Featured */}
              <div className="group relative bg-gradient-to-br from-amber-50 to-yellow-50 rounded-3xl shadow-2xl hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] transition-all duration-300 border-2 border-amber-400 overflow-hidden transform lg:scale-105">
                {/* Popular badge */}
                <div className="absolute top-4 right-4 sm:top-6 sm:right-6 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-xs font-bold shadow-lg z-10 flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  POPULAR
                </div>
                
                <div className="absolute top-0 left-0 w-40 h-40 bg-gradient-to-br from-amber-400/30 to-transparent rounded-br-full"></div>
                
                <div className="relative p-4 sm:p-6 md:p-8">
                  <div className="flex items-center justify-between mb-4 sm:mb-6">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Crown className="w-6 h-6 sm:w-7 sm:h-7 text-amber-500" />
                        <h3 className="text-2xl sm:text-3xl text-gray-900 font-bold">GOLD</h3>
                      </div>
                      <p className="text-xs sm:text-sm text-amber-700 font-semibold">The Professional</p>
                    </div>
                  </div>

                  <div className="mb-6 pb-4 sm:pb-6 border-b border-amber-300">
                    <p className="text-xs sm:text-sm text-gray-700 mb-3 sm:mb-4">
                      Best for: <span className="font-semibold text-gray-900">Growing Gyms, Cable Operators, NGOs</span>
                    </p>
                    
                    <div className="flex items-baseline gap-2 mb-2">
                      <span className="text-gray-500 line-through text-base sm:text-lg">₹25,111</span>
                      <span className="bg-green-500 text-white px-2 sm:px-3 py-1 rounded-lg text-xs font-bold shadow-md">56% OFF</span>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl sm:text-5xl text-gray-900 font-bold">₹11,000</span>
                      <span className="text-sm sm:text-base text-gray-600">+ GST</span>
                    </div>
                  </div>

                  <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-amber-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Users className="w-4 h-4 text-amber-700" />
                      </div>
                      <span className="text-sm text-gray-700"><strong>6 Users</strong> (1 Admin + 5 Staff)</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-4 h-4 text-green-600" />
                      </div>
                      <span className="text-sm text-gray-700">Up to <strong>500 Customers</strong></span>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-4 h-4 text-green-600" />
                      </div>
                      <span className="text-sm text-gray-700">Select <strong>2 Modules</strong></span>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-4 h-4 text-green-600" />
                      </div>
                      <span className="text-sm text-gray-700">Weekly, Monthly, Quarterly Auto-Debit</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-4 h-4 text-green-600" />
                      </div>
                      <span className="text-sm text-gray-700"><strong>WhatsApp Integration</strong> for Receipts</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-4 h-4 text-green-600" />
                      </div>
                      <span className="text-sm text-gray-700">Basic Audit Reports</span>
                    </div>
                  </div>

                  <button 
                    onClick={() => setIsEnquiryOpen(true)}
                    className="w-full bg-gradient-to-r from-amber-500 to-yellow-500 text-white py-4 rounded-xl hover:shadow-2xl transition-all transform hover:scale-[1.02] font-bold text-base sm:text-lg flex items-center justify-center gap-2 group-hover:gap-3 shadow-lg"
                  >
                    Choose Gold
                    <ArrowRight className="w-5 h-5 transition-all" />
                  </button>
                </div>
              </div>

              {/* PLATINUM */}
              <div className="group relative bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 border-2 border-purple-400 overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-400/20 to-transparent rounded-bl-full"></div>
                
                <div className="relative p-4 sm:p-6 md:p-8">
                  <div className="flex items-center justify-between mb-4 sm:mb-6">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Gem className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" />
                        <h3 className="text-xl sm:text-2xl text-gray-900">PLATINUM</h3>
                      </div>
                      <p className="text-xs sm:text-sm text-purple-600 font-semibold">The Scaler</p>
                    </div>
                  </div>

                  <div className="mb-6 pb-4 sm:pb-6 border-b border-gray-200">
                    <p className="text-xs sm:text-sm text-gray-600 mb-3 sm:mb-4">
                      Best for: <span className="font-semibold text-gray-900">Large Trusts, Schools, Societies</span>
                    </p>
                    
                    <div className="flex items-baseline gap-2 mb-2">
                      <span className="text-gray-400 line-through text-base sm:text-lg">₹63,111</span>
                      <span className="bg-green-100 text-green-700 px-2 py-1 rounded-lg text-xs font-bold">55% OFF</span>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl sm:text-5xl text-gray-900">₹30,000</span>
                      <span className="text-sm sm:text-base text-gray-500">+ GST</span>
                    </div>
                  </div>

                  <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Users className="w-4 h-4 text-purple-600" />
                      </div>
                      <span className="text-sm text-gray-700"><strong>26 Users</strong> (1 Admin + 25 Staff)</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-4 h-4 text-green-600" />
                      </div>
                      <span className="text-sm text-gray-700"><strong>Unlimited Customers</strong></span>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-4 h-4 text-green-600" />
                      </div>
                      <span className="text-sm text-gray-700">Select <strong>3 Modules</strong></span>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-4 h-4 text-green-600" />
                      </div>
                      <span className="text-sm text-gray-700">Full Auto-Debit Suite (All Cycles)</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-4 h-4 text-green-600" />
                      </div>
                      <span className="text-sm text-gray-700"><strong>Advanced Audit Dashboard</strong> (CA Ready)</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-4 h-4 text-green-600" />
                      </div>
                      <span className="text-sm text-gray-700">Own Branded Payment Page</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-4 h-4 text-green-600" />
                      </div>
                      <span className="text-sm text-gray-700">Priority Phone Support</span>
                    </div>
                  </div>

                  <button 
                    onClick={() => setIsEnquiryOpen(true)}
                    className="w-full bg-gradient-to-r from-purple-500 to-indigo-600 text-white py-4 rounded-xl hover:shadow-lg transition-all transform hover:scale-[1.02] font-semibold flex items-center justify-center gap-2 group-hover:gap-3"
                  >
                    Choose Platinum
                    <ArrowRight className="w-5 h-5 transition-all" />
                  </button>
                </div>
              </div>
            </div>

            {/* DIAMOND & CUSTOM - Premium Full Width Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-8 sm:mb-12">
              {/* DIAMOND */}
              <div className="group relative bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 text-white rounded-3xl shadow-2xl hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.4)] transition-all duration-300 border-2 border-cyan-500/50 overflow-hidden">
                {/* Enterprise badge */}
                <div className="absolute top-4 right-4 sm:top-6 sm:right-6 bg-gradient-to-r from-yellow-400 to-amber-500 text-gray-900 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-xs font-bold shadow-lg z-10">
                  ENTERPRISE
                </div>
                
                <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-br from-cyan-500/20 to-transparent rounded-br-full"></div>
                
                <div className="relative p-6 sm:p-8 md:p-10">
                  <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                    <Gem className="w-8 h-8 sm:w-10 sm:h-10 text-cyan-400" />
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-bold">DIAMOND</h3>
                      <p className="text-xs sm:text-sm text-cyan-300">The Enterprise</p>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-gray-300 mb-4 sm:mb-6">
                    Best for: <span className="font-semibold text-white">Multi-Branch Institutions, Large Networks</span>
                  </p>

                  <div className="grid md:grid-cols-2 gap-6 sm:gap-8 mb-6 sm:mb-8">
                    <div>
                      <div className="flex items-baseline gap-2 mb-2">
                        <span className="text-gray-400 line-through text-base sm:text-lg">₹1,11,111</span>
                        <span className="bg-green-500 text-white px-2 sm:px-3 py-1 rounded-lg text-xs font-bold">54% OFF</span>
                      </div>
                      <div className="flex items-baseline gap-2 mb-4 sm:mb-6">
                        <span className="text-4xl sm:text-5xl font-bold">₹1,00,111</span>
                        <span className="text-sm sm:text-base text-gray-300">+ GST</span>
                      </div>

                      <div className="space-y-3">
                        <div className="flex items-start gap-3">
                          <div className="w-6 h-6 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <Users className="w-4 h-4 text-cyan-400" />
                          </div>
                          <span className="text-sm"><strong>101 Users</strong> (1 Admin + 100 Staff)</span>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="w-6 h-6 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <Check className="w-4 h-4 text-cyan-400" />
                          </div>
                          <span className="text-sm"><strong>All Modules Included</strong></span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <p className="text-xs sm:text-sm text-gray-400 mb-3 font-semibold">Premium Features:</p>
                      <ul className="space-y-2 sm:space-y-3">
                        <li className="flex items-start gap-3">
                          <Check className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                          <span className="text-sm">White Label Option</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <Check className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                          <span className="text-sm">Dedicated Account Manager</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <Check className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                          <span className="text-sm">Custom API Integration</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <Check className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                          <span className="text-sm">Data Migration Assistance</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <Check className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                          <span className="text-sm">24/7 Priority Support</span>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <button 
                    onClick={() => setIsEnquiryOpen(true)}
                    className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white py-4 rounded-xl hover:shadow-2xl transition-all transform hover:scale-[1.02] font-bold text-lg flex items-center justify-center gap-2 group-hover:gap-3"
                  >
                    Choose Diamond
                    <ArrowRight className="w-5 h-5 transition-all" />
                  </button>
                </div>
              </div>

              {/* CUSTOM */}
              <div className="group relative bg-gradient-to-br from-white to-gray-50 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 border-2 border-[#325eae]/30 overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#325eae]/10 via-[#5fb376]/10 to-transparent rounded-bl-full"></div>
                
                <div className="relative p-6 sm:p-8 md:p-10">
                  <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                    <Wrench className="w-8 h-8 sm:w-10 sm:h-10 text-[#325eae]" />
                    <div>
                      <h3 className="text-2xl sm:text-3xl text-gray-900 font-bold">CUSTOM</h3>
                      <p className="text-xs sm:text-sm text-[#5fb376] font-semibold">The Architect</p>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-gray-600 mb-6 sm:mb-8">
                    Best for: <span className="font-semibold text-gray-900">Unique Business Models requiring tailored workflows</span>
                  </p>

                  <div className="text-4xl sm:text-5xl text-gray-900 mb-1 sm:mb-2 font-bold">Let's Talk</div>
                  <p className="text-sm sm:text-base text-gray-600 mb-6 sm:mb-8">Custom pricing based on your specific needs</p>

                  <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
                    <div className="flex items-start gap-3 sm:gap-4">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-[#325eae] to-[#4a78c9] rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                        <Wrench className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                      </div>
                      <div>
                        <p className="text-sm sm:text-base font-semibold text-gray-900 mb-0.5 sm:mb-1">Custom User Limits</p>
                        <p className="text-xs sm:text-sm text-gray-600">Scale to any team size</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 sm:gap-4">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-[#5fb376] to-[#7bc98f] rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                        <Check className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                      </div>
                      <div>
                        <p className="text-sm sm:text-base font-semibold text-gray-900 mb-0.5 sm:mb-1">Custom Modules</p>
                        <p className="text-xs sm:text-sm text-gray-600">Built for your industry</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 sm:gap-4">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-[#325eae] to-[#5fb376] rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                        <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                      </div>
                      <div>
                        <p className="text-sm sm:text-base font-semibold text-gray-900 mb-0.5 sm:mb-1">ERP Integration</p>
                        <p className="text-xs sm:text-sm text-gray-600">Connect existing systems</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 sm:gap-4">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-[#5fb376] to-[#325eae] rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                        <Users className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                      </div>
                      <div>
                        <p className="text-sm sm:text-base font-semibold text-gray-900 mb-0.5 sm:mb-1">24/7 Tech Team</p>
                        <p className="text-xs sm:text-sm text-gray-600">Dedicated support</p>
                      </div>
                    </div>
                  </div>

                  <button 
                    onClick={() => setIsEnquiryOpen(true)}
                    className="w-full bg-gradient-to-r from-[#325eae] to-[#5fb376] text-white py-4 rounded-xl hover:shadow-2xl transition-all transform hover:scale-[1.02] font-bold text-base sm:text-lg flex items-center justify-center gap-2 group-hover:gap-3"
                  >
                    Contact for Custom Plan
                    <ArrowRight className="w-5 h-5 transition-all" />
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="text-center bg-gradient-to-r from-[#325eae]/5 via-white to-[#5fb376]/5 rounded-2xl sm:rounded-3xl p-8 sm:p-10 lg:p-12 border-2 border-[#325eae]/10">
              <h3 className="text-2xl sm:text-3xl text-gray-900 mb-3 sm:mb-4 px-4">
                Still Not Sure Which Plan is Right for You?
              </h3>
              <p className="text-sm sm:text-base lg:text-lg text-gray-600 mb-6 sm:mb-8 max-w-2xl mx-auto px-4">
                Our team is here to help you find the perfect solution for your business needs. 
                Schedule a free consultation to discuss your requirements.
              </p>
              <button 
                onClick={() => setIsEnquiryOpen(true)}
                className="w-full sm:w-auto bg-gradient-to-r from-[#325eae] to-[#5fb376] text-white px-8 sm:px-10 py-4 sm:py-5 rounded-2xl hover:shadow-2xl hover:shadow-[#325eae]/30 transition-all transform hover:scale-105 font-bold text-base sm:text-lg"
              >
                Schedule Free Consultation
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Enquiry Form Modal */}
      <EnquiryForm isOpen={isEnquiryOpen} onClose={() => setIsEnquiryOpen(false)} />
    </div>
  );
}
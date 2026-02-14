import { useState } from "react";
import { Link } from "react-router";
import { Menu, X } from "lucide-react";
import { Hero } from "../components/Hero";
import { DemoSection } from "../components/DemoSection";
import { WhyChoose } from "../components/WhyChoose";
import { ModulesSection } from "../components/ModulesSection";
import { EnquiryForm } from "../components/EnquiryForm";
import { User } from "lucide-react";

export function LandingPage() {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false); // Close mobile menu after navigation
  };

  return (
    <div className="min-h-screen bg-white">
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
            <div className="hidden md:flex space-x-4 lg:space-x-8 items-center">
              <button onClick={() => scrollToSection('demo')} className="text-sm lg:text-base text-gray-700 hover:text-primary transition-colors font-medium">Demo</button>
              <button onClick={() => scrollToSection('features')} className="text-sm lg:text-base text-gray-700 hover:text-primary transition-colors font-medium">Features</button>
              <button onClick={() => scrollToSection('modules')} className="text-sm lg:text-base text-gray-700 hover:text-primary transition-colors font-medium">Modules</button>
              <Link to="/pricing" className="text-sm lg:text-base text-gray-700 hover:text-primary transition-colors font-medium">Pricing</Link>
            </div>
            
            {/* Desktop CTA Buttons */}
            <div className="hidden md:flex items-center gap-3">
              <Link 
                to="/customer-enrollment"
                className="flex items-center gap-1.5 px-4 py-2.5 border-2 border-[#325eae] text-[#325eae] rounded-xl hover:bg-[#325eae] hover:text-white transition-all font-medium text-sm"
              >
                <User className="w-4 h-4" />
                <span>Enrollment</span>
              </Link>
              <button 
                onClick={() => setIsEnquiryOpen(true)}
                className="bg-gradient-to-r from-primary to-[#4a78c9] text-white px-6 py-2.5 rounded-xl hover:shadow-lg transition-all transform hover:scale-105 font-medium text-base"
              >
                Get Started
              </button>
            </div>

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
              ? 'max-h-96 opacity-100' 
              : 'max-h-0 opacity-0 overflow-hidden'
          }`}
        >
          <div className="px-4 pt-2 pb-4 space-y-3 bg-white border-t border-gray-100">
            <button 
              onClick={() => scrollToSection('demo')} 
              className="block w-full text-left px-4 py-3 text-base text-gray-700 hover:bg-gray-50 rounded-lg transition-colors font-medium"
            >
              Demo
            </button>
            <button 
              onClick={() => scrollToSection('features')} 
              className="block w-full text-left px-4 py-3 text-base text-gray-700 hover:bg-gray-50 rounded-lg transition-colors font-medium"
            >
              Features
            </button>
            <button 
              onClick={() => scrollToSection('modules')} 
              className="block w-full text-left px-4 py-3 text-base text-gray-700 hover:bg-gray-50 rounded-lg transition-colors font-medium"
            >
              Modules
            </button>
            <Link 
              to="/pricing" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="block w-full text-left px-4 py-3 text-base text-gray-700 hover:bg-gray-50 rounded-lg transition-colors font-medium"
            >
              Pricing
            </Link>
            <Link 
              to="/customer-enrollment" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="block w-full text-center bg-gradient-to-r from-[#5fb376] to-[#7bc98f] text-white px-4 py-3 rounded-xl hover:shadow-lg transition-all font-medium text-base"
            >
              Customer Enrollment
            </Link>
            <button 
              onClick={() => {
                setIsEnquiryOpen(true);
                setIsMobileMenuOpen(false);
              }}
              className="block w-full bg-gradient-to-r from-primary to-[#4a78c9] text-white px-4 py-3 rounded-xl hover:shadow-lg transition-all font-medium text-base mt-2"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-16 sm:pt-20">
        <Hero onGetStarted={() => setIsEnquiryOpen(true)} />
        <DemoSection />
        <WhyChoose />
        <ModulesSection />
        
        {/* Footer */}
        <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-12 sm:py-16 mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 mb-8 sm:mb-12">
              <div className="sm:col-span-2 lg:col-span-1">
                <img 
                  src="https://res.cloudinary.com/dql8xbmqj/image/upload/v1770393502/PNG_vmphjl.png" 
                  alt="EazyRoute 11" 
                  className="h-10 sm:h-12 w-auto mb-4 sm:mb-6 brightness-0 invert"
                />
                <p className="text-gray-400 text-base sm:text-lg mb-4 sm:mb-6">Empowering Business with Effortless Automation</p>
                <p className="text-gray-500 text-sm">Democratize financial automation for businesses of all sizes.</p>
              </div>
              <div>
                <h4 className="mb-4 sm:mb-6 text-base sm:text-lg font-semibold">Quick Links</h4>
                <ul className="space-y-2 sm:space-y-3 text-gray-400 text-sm sm:text-base">
                  <li><button onClick={() => scrollToSection('demo')} className="hover:text-white transition-colors">Demo</button></li>
                  <li><button onClick={() => scrollToSection('features')} className="hover:text-white transition-colors">Features</button></li>
                  <li><button onClick={() => scrollToSection('modules')} className="hover:text-white transition-colors">Modules</button></li>
                  <li><Link to="/pricing" className="hover:text-white transition-colors">Pricing</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="mb-4 sm:mb-6 text-base sm:text-lg font-semibold">Legal</h4>
                <ul className="space-y-2 sm:space-y-3 text-gray-400 text-sm sm:text-base">
                  <li><Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                  <li><Link to="/terms-and-conditions" className="hover:text-white transition-colors">Terms & Conditions</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="mb-4 sm:mb-6 text-base sm:text-lg font-semibold">Contact Us</h4>
                <ul className="space-y-3 text-gray-400 text-sm sm:text-base">
                  <li>
                    <a href="mailto:info@eazyroute.in" className="hover:text-white transition-colors">
                      info@eazyroute.in
                    </a>
                  </li>
                  <li>
                    <a href="tel:+919371121126" className="hover:text-white transition-colors">
                      +91 9371121126
                    </a>
                  </li>
                  <li className="text-gray-400 text-sm">
                    Sn 46-14-12-1 Kondhwa<br />
                    Kdkent Hill View<br />
                    Kondhwa Kh Pune<br />
                    Pune - 411048<br />
                    Maharashtra - India
                  </li>
                </ul>
              </div>
            </div>
            <div className="border-t border-gray-700 pt-6 sm:pt-8">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
                <p className="text-gray-400 text-sm">&copy; 2026 EazyRoute 11 Pvt Ltd. All rights reserved.</p>
                <div className="flex gap-4 text-gray-400 text-sm">
                  <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
                  <span>|</span>
                  <Link to="/terms-and-conditions" className="hover:text-white transition-colors">Terms & Conditions</Link>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </main>

      {/* Enquiry Form Modal */}
      <EnquiryForm isOpen={isEnquiryOpen} onClose={() => setIsEnquiryOpen(false)} />
    </div>
  );
}
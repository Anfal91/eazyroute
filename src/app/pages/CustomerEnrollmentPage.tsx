import { useState } from "react";
import { Link } from "react-router";
import { Home, Search, CheckCircle, User, Mail, Phone, MapPin, Calendar, ArrowRight, Building2 } from "lucide-react";

// Mock data for branches and entities
const mockData = [
  {
    id: "BR140226123",
    type: "Branch",
    name: "Fitness First Gym - Koregaon Park",
    email: "koregaonpark@fitnessfirst.com",
    phone: "+91 9876543210",
    address: "Lane 5, Koregaon Park, Pune - 411001, Maharashtra, India"
  },
  {
    id: "BR150226456",
    type: "Branch",
    name: "Sky Cable Network - Hadapsar Branch",
    email: "hadapsar@skycable.com",
    phone: "+91 9876543211",
    address: "Magarpatta Road, Hadapsar, Pune - 411028, Maharashtra, India"
  },
  {
    id: "BR160226789",
    type: "Branch",
    name: "PowerFit Gym - Baner",
    email: "baner@powerfit.com",
    phone: "+91 9876543212",
    address: "Baner Road, Baner, Pune - 411045, Maharashtra, India"
  },
  {
    id: "EN130226123",
    type: "Entity",
    name: "Sahyadri Education Foundation",
    email: "info@sahyadriedu.org",
    phone: "+91 9988776655",
    address: "Karve Road, Deccan Gymkhana, Pune - 411004, Maharashtra, India"
  },
  {
    id: "EN140226456",
    type: "Entity",
    name: "Annapurna Seva Trust",
    email: "contact@annapurnaseva.org",
    phone: "+91 9988776656",
    address: "Shivajinagar, Pune - 411005, Maharashtra, India"
  },
  {
    id: "EN150226789",
    type: "Entity",
    name: "Green Earth Foundation",
    email: "hello@greenearthfoundation.org",
    phone: "+91 9988776657",
    address: "Kothrud, Pune - 411038, Maharashtra, India"
  }
];

type AutoDebitType = "weekly" | "monthly" | "yearly";

export function CustomerEnrollmentPage() {
  const [step, setStep] = useState(1);
  const [uniqueId, setUniqueId] = useState("");
  const [verifiedProfile, setVerifiedProfile] = useState<typeof mockData[0] | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationError, setVerificationError] = useState("");

  // Customer details
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [amount, setAmount] = useState("");
  const [autoDebitType, setAutoDebitType] = useState<AutoDebitType>("monthly");
  const [duration, setDuration] = useState("12");
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  // Static payment link for now
  const paymentLink = "https://payment.eazyroute.in/enroll-autodebit?ref=12345";

  const getDurationLabel = () => {
    switch (autoDebitType) {
      case "weekly":
        return "How many weeks?";
      case "monthly":
        return "How many months?";
      case "yearly":
        return "How many years?";
    }
  };

  const handleVerifyId = () => {
    setIsVerifying(true);
    setVerificationError("");

    // Simulate API call
    setTimeout(() => {
      const profile = mockData.find(item => item.id === uniqueId.toUpperCase());
      
      if (profile) {
        setVerifiedProfile(profile);
        setVerificationError("");
      } else {
        setVerifiedProfile(null);
        setVerificationError("Invalid Branch/Entity ID. Please check and try again.");
      }
      setIsVerifying(false);
    }, 1000);
  };

  const handleNext = () => {
    if (step === 1 && verifiedProfile) {
      setStep(2);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (acceptedTerms) {
      setStep(3);
    }
  };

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
            <Link 
              to="/"
              className="flex items-center gap-2 text-sm lg:text-base text-gray-700 hover:text-primary transition-colors font-medium"
            >
              <Home className="w-4 h-4" />
              <span className="hidden sm:inline">Back to Home</span>
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-24 sm:pt-28 pb-16 sm:pb-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-8 sm:mb-12">
            <div className="inline-flex items-center bg-gradient-to-r from-[#325eae]/10 to-[#5fb376]/10 text-[#325eae] px-4 py-2 rounded-full mb-4 sm:mb-6">
              <User className="w-4 h-4 mr-2" />
              <span className="text-sm font-semibold">Customer Enrollment</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Customer Enrollment
            </h1>
            <p className="text-gray-600 text-base sm:text-lg">
              Register for automated recurring payments
            </p>
          </div>

          {/* Progress Steps */}
          <div className="mb-8 sm:mb-12">
            <div className="flex items-center justify-center gap-2 sm:gap-4">
              <div className={`flex items-center gap-2 ${step >= 1 ? 'text-[#325eae]' : 'text-gray-400'}`}>
                <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center ${step >= 1 ? 'bg-[#325eae] text-white' : 'bg-gray-200'}`}>
                  1
                </div>
                <span className="hidden sm:inline text-sm font-medium">Verify ID</span>
              </div>
              <div className={`w-8 sm:w-16 h-1 ${step >= 2 ? 'bg-[#325eae]' : 'bg-gray-200'}`}></div>
              <div className={`flex items-center gap-2 ${step >= 2 ? 'text-[#325eae]' : 'text-gray-400'}`}>
                <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center ${step >= 2 ? 'bg-[#325eae] text-white' : 'bg-gray-200'}`}>
                  2
                </div>
                <span className="hidden sm:inline text-sm font-medium">Customer Details</span>
              </div>
              <div className={`w-8 sm:w-16 h-1 ${step >= 3 ? 'bg-[#5fb376]' : 'bg-gray-200'}`}></div>
              <div className={`flex items-center gap-2 ${step >= 3 ? 'text-[#5fb376]' : 'text-gray-400'}`}>
                <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center ${step >= 3 ? 'bg-[#5fb376] text-white' : 'bg-gray-200'}`}>
                  3
                </div>
                <span className="hidden sm:inline text-sm font-medium">Complete</span>
              </div>
            </div>
          </div>

          {/* Step 1: Verify Branch/Entity ID */}
          {step === 1 && (
            <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 md:p-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Verify Branch/Entity ID</h2>
              
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Enter Branch/Entity Unique ID
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={uniqueId}
                    onChange={(e) => setUniqueId(e.target.value.toUpperCase())}
                    placeholder="e.g., BR140226123 or EN130226123"
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#325eae] focus:border-transparent"
                  />
                  <button
                    onClick={handleVerifyId}
                    disabled={!uniqueId || isVerifying}
                    className="bg-[#325eae] text-white px-6 py-3 rounded-xl hover:bg-[#2a4f93] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isVerifying ? (
                      <span className="animate-spin">⏳</span>
                    ) : (
                      <Search className="w-5 h-5" />
                    )}
                    <span>Verify</span>
                  </button>
                </div>
                {verificationError && (
                  <p className="mt-2 text-red-600 text-sm">{verificationError}</p>
                )}
              </div>

              {/* Example IDs */}
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
                <p className="text-sm font-medium text-blue-900 mb-2">Try these example IDs:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {mockData.slice(0, 4).map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setUniqueId(item.id)}
                      className="text-left text-sm text-blue-700 hover:text-blue-900 bg-white px-3 py-2 rounded-lg hover:bg-blue-100 transition-colors"
                    >
                      <span className="font-mono font-semibold">{item.id}</span>
                      <span className="block text-xs text-gray-600 truncate">{item.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Profile Details */}
              {verifiedProfile && (
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-300 rounded-xl p-4 sm:p-6 mb-6">
                  <div className="flex items-start gap-3 mb-4">
                    <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 mb-1">Verified Successfully!</h3>
                      <p className="text-sm text-gray-600">
                        {verifiedProfile.type} ID: <span className="font-mono font-semibold">{verifiedProfile.id}</span>
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 bg-white rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <Building2 className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-gray-500">Name</p>
                        <p className="text-sm font-semibold text-gray-900 break-words">{verifiedProfile.name}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Mail className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-gray-500">Email</p>
                        <p className="text-sm font-semibold text-gray-900 break-words">{verifiedProfile.email}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Phone className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-gray-500">Phone</p>
                        <p className="text-sm font-semibold text-gray-900">{verifiedProfile.phone}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-gray-500">Address</p>
                        <p className="text-sm font-semibold text-gray-900 break-words">{verifiedProfile.address}</p>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={handleNext}
                    className="w-full mt-6 bg-gradient-to-r from-[#325eae] to-[#5fb376] text-white py-3 rounded-xl hover:shadow-lg transition-all transform hover:scale-[1.02] font-semibold flex items-center justify-center gap-2"
                  >
                    Next: Enter Customer Details
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Step 2: Customer Details */}
          {step === 2 && verifiedProfile && (
            <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 md:p-10">
              <div className="mb-6 pb-6 border-b border-gray-200">
                <p className="text-sm text-gray-600">Paying to:</p>
                <p className="text-lg font-bold text-gray-900 break-words">{verifiedProfile.name}</p>
              </div>

              <h2 className="text-2xl font-bold text-gray-900 mb-6">Customer Details</h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Customer Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    required
                    placeholder="Enter your full name"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#325eae] focus:border-transparent"
                  />
                </div>

                {/* Customer Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    required
                    placeholder="your.email@example.com"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#325eae] focus:border-transparent"
                  />
                </div>

                {/* Customer Phone */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    required
                    placeholder="+91 9876543210"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#325eae] focus:border-transparent"
                  />
                </div>

                {/* Amount */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Amount (₹) *
                  </label>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    required
                    min="1"
                    placeholder="1000"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#325eae] focus:border-transparent"
                  />
                </div>

                {/* Auto Debit Settings */}
                <div className="bg-green-50 border border-green-200 rounded-xl p-4 sm:p-6 space-y-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className="w-5 h-5 text-[#5fb376]" />
                    <h3 className="font-semibold text-gray-900">Auto Debit Settings</h3>
                  </div>
                  
                  {/* Debit Frequency */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Debit Frequency *
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setAutoDebitType("weekly");
                          setDuration("4");
                        }}
                        className={`py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                          autoDebitType === "weekly"
                            ? "bg-[#5fb376] text-white"
                            : "bg-white text-gray-700 border border-gray-300"
                        }`}
                      >
                        Weekly
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setAutoDebitType("monthly");
                          setDuration("12");
                        }}
                        className={`py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                          autoDebitType === "monthly"
                            ? "bg-[#5fb376] text-white"
                            : "bg-white text-gray-700 border border-gray-300"
                        }`}
                      >
                        Monthly
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setAutoDebitType("yearly");
                          setDuration("3");
                        }}
                        className={`py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                          autoDebitType === "yearly"
                            ? "bg-[#5fb376] text-white"
                            : "bg-white text-gray-700 border border-gray-300"
                        }`}
                      >
                        Yearly
                      </button>
                    </div>
                  </div>

                  {/* Duration */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {getDurationLabel()} *
                    </label>
                    <input
                      type="number"
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                      required
                      min="1"
                      placeholder={autoDebitType === "weekly" ? "4" : autoDebitType === "monthly" ? "12" : "3"}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#5fb376] focus:border-transparent bg-white"
                    />
                  </div>
                </div>

                {/* Terms and Conditions */}
                <div className="bg-gray-50 rounded-xl p-4">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={acceptedTerms}
                      onChange={(e) => setAcceptedTerms(e.target.checked)}
                      required
                      className="mt-1 w-5 h-5 text-[#325eae] border-gray-300 rounded focus:ring-[#325eae] flex-shrink-0"
                    />
                    <span className="text-sm text-gray-700">
                      I accept the{" "}
                      <Link to="/terms-and-conditions" target="_blank" className="text-[#325eae] hover:underline font-medium">
                        Terms & Conditions
                      </Link>{" "}
                      and{" "}
                      <Link to="/privacy-policy" target="_blank" className="text-[#325eae] hover:underline font-medium">
                        Privacy Policy
                      </Link>
                      . I authorize EazyRoute 11 and {verifiedProfile.name} to process my payment.
                    </span>
                  </label>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={!acceptedTerms}
                  className="w-full bg-gradient-to-r from-[#325eae] to-[#5fb376] text-white py-4 rounded-xl hover:shadow-lg transition-all transform hover:scale-[1.02] font-bold text-lg flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continue to Payment
                  <ArrowRight className="w-5 h-5" />
                </button>
              </form>
            </div>
          )}

          {/* Step 3: Payment Link */}
          {step === 3 && verifiedProfile && (
            <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 md:p-10 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Calendar className="w-10 h-10 text-[#325eae]" />
              </div>
              
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Almost There!</h2>
              <p className="text-gray-600 mb-2">
                Your details have been verified. Complete your auto debit setup to finish enrollment.
              </p>
              <p className="text-sm text-amber-600 font-medium mb-8">
                Note: Enrollment will not be complete until auto debit payment is successfully set up.
              </p>

              {/* Summary */}
              <div className="bg-gray-50 rounded-xl p-4 sm:p-6 mb-8 text-left">
                <h3 className="font-semibold text-gray-900 mb-4">Summary</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-gray-600">Paying to:</span>
                    <span className="font-semibold text-gray-900 text-right break-words">{verifiedProfile.name}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-gray-600">Name:</span>
                    <span className="font-semibold text-gray-900 text-right break-words">{customerName}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-gray-600">Amount:</span>
                    <span className="font-semibold text-gray-900">₹{amount}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-gray-600">Frequency:</span>
                    <span className="font-semibold text-gray-900 capitalize">{autoDebitType}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-gray-600">Duration:</span>
                    <span className="font-semibold text-gray-900">
                      {duration} {autoDebitType === "weekly" ? "weeks" : autoDebitType === "monthly" ? "months" : "years"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Payment Link */}
              <a
                href={paymentLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-[#325eae] to-[#5fb376] text-white px-6 sm:px-8 py-4 rounded-xl hover:shadow-lg transition-all transform hover:scale-105 font-bold text-base sm:text-lg mb-4"
              >
                Enroll for Auto Debit
                <ArrowRight className="w-5 h-5" />
              </a>

              <p className="text-xs text-gray-500 mb-6">
                You will be redirected to our secure payment partner
              </p>

              <Link 
                to="/"
                className="text-[#325eae] hover:underline font-medium text-sm"
              >
                ← Back to Home
              </Link>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
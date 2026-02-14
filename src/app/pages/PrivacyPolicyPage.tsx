import { Link } from "react-router";
import { Home, Shield } from "lucide-react";

export function PrivacyPolicyPage() {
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
              Back to Home
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-24 sm:pt-28 pb-16 sm:pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center bg-gradient-to-r from-[#325eae]/10 to-[#5fb376]/10 text-[#325eae] px-4 py-2 rounded-full mb-6">
              <Shield className="w-4 h-4 mr-2" />
              <span className="text-sm font-semibold">Privacy Policy</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Privacy Policy
            </h1>
            <p className="text-gray-600">
              Last Updated: 12 February 2026 | Effective Date: 12 February 2026
            </p>
          </div>

          {/* Content */}
          <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 md:p-10 space-y-8">
            <div>
              <p className="text-gray-700 leading-relaxed">
                At EazyRoute 11 Pvt Ltd, we value your trust. This Privacy Policy outlines how we collect, use, store, and protect your data when you use our SaaS platform, website, and associated services (collectively, the "Services").
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Information We Collect</h2>
              <p className="text-gray-700 mb-4">We collect data to facilitate recurring payments and provide analytical insights.</p>
              <ul className="space-y-3 text-gray-700">
                <li><strong>Personal Information:</strong> Name, Email Address, Phone Number, and Business details (GSTIN, PAN), etc. of the Merchant/Entity.</li>
                <li><strong>End-Customer Data:</strong> Information uploaded by Merchants to setup auto-debits (Customer Name, Mobile Number, Subscription Plan details).</li>
                <li><strong>Financial Information:</strong> UPI IDs, Virtual Payment Addresses (VPA), and Transaction Logs. Note: We do not store raw Credit/Debit card numbers or CVVs. All sensitive card data is processed via PCI-DSS compliant payment gateway partners.</li>
                <li><strong>Device & Log Data:</strong> IP address, browser type, and login timestamps for security auditing.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">2. How We Use Your Data</h2>
              <p className="text-gray-700 mb-4">We process data for the following specific purposes:</p>
              <ul className="space-y-3 text-gray-700">
                <li><strong>Transaction Processing:</strong> To execute auto-debit instructions via UPI/NACH on Weekly, Monthly, Quarterly, or Yearly schedules.</li>
                <li><strong>Communication:</strong> To send automated digital receipts, payment reminders, and failure alerts via SMS/Email.</li>
                <li><strong>Legal Compliance:</strong> To maintain transaction records for audit purposes as required by Indian financial regulations.</li>
                <li><strong>Admin Dashboard & Analytics:</strong>
                  <ul className="ml-6 mt-2 space-y-2">
                    <li>We use aggregated transaction data to display the data analytics on the Merchant Dashboard.</li>
                    <li>This includes visual graphs for "Total Revenue," "Pending Collections," "Churn Rate," and "Success vs. Failure Ratios."</li>
                    <li>Note: These analytics are strictly for the business owner to track performance and are not shared externally for advertising.</li>
                  </ul>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Data Sharing & Disclosure</h2>
              <p className="text-gray-700 mb-4">We do not sell your personal data. We share information only in the following necessary scenarios:</p>
              <ul className="space-y-3 text-gray-700">
                <li><strong>Payment Processors:</strong> Data is shared with authorized Payment Aggregators, Banks, and NPCI (National Payments Corporation of India) to facilitate money transfer.</li>
                <li><strong>Legal Authorities:</strong> If required by law, court order, or government agency for fraud investigation or audit compliance.</li>
                <li><strong>Service Providers:</strong> Trusted third-party vendors (e.g., SMS gateway providers) strictly for operational delivery.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Data Security (Protection Measures)</h2>
              <p className="text-gray-700 mb-4">We employ industry-standard security protocols to safeguard your financial data:</p>
              <ul className="space-y-3 text-gray-700">
                <li><strong>Encryption:</strong> All data in transit is encrypted using TLS 1.3 (Transport Layer Security). Data at rest is encrypted using AES-256 standards.</li>
                <li><strong>Access Control:</strong> Internal access to data is restricted based on Role-Based Access Control (RBAC). Only authorized employees can access sensitive logs for troubleshooting.</li>
                <li><strong>Tokenization:</strong> Sensitive payment details are tokenized to prevent exposure during processing.</li>
                <li><strong>Regular Audits:</strong> We conduct periodic vulnerability assessments and penetration testing.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Your Rights</h2>
              <p className="text-gray-700 mb-4">As a user of EazyRoute 11, you have the right to:</p>
              <ul className="space-y-3 text-gray-700">
                <li><strong>Access:</strong> Request a copy of the personal data we hold about you.</li>
                <li><strong>Correction:</strong> Update or correct inaccuracies in your business or personal profile.</li>
                <li><strong>Deletion (Right to be Forgotten):</strong> Request deletion of your account. Note: Transaction logs must be retained for a mandatory period (typically 5-8 years) as per Indian Tax and Banking laws.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Contact Us</h2>
              <p className="text-gray-700 mb-4">For any privacy-related queries or to exercise your rights, please contact our Data Protection Officer (DPO):</p>
              <div className="bg-gray-50 p-6 rounded-xl">
                <p className="text-gray-900 font-semibold mb-3">EazyRoute 11 Pvt Ltd</p>
                <ul className="space-y-2 text-gray-700">
                  <li><strong>Email:</strong> <a href="mailto:info@eazyroute.in" className="text-[#325eae] hover:underline">info@eazyroute.in</a></li>
                  <li><strong>Contact Number:</strong> <a href="tel:+919371121126" className="text-[#325eae] hover:underline">9371121126</a></li>
                  <li><strong>Address:</strong> Kent Hill View, Kondhwa Pune, Maharashtra, 411048</li>
                </ul>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Security</h2>
              <p className="text-gray-700">
                We value your trust in providing us your Personal Information, thus we are striving to use commercially acceptable means of protecting it. But remember that no method of transmission over the internet, or method of electronic storage is 100% secure and reliable, and we cannot guarantee its absolute security.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Links to Other Sites</h2>
              <p className="text-gray-700">
                This Service may contain links to other sites. If you click on a third-party link, you will be directed to that site. Note that these external sites are not operated by us. Therefore, We strongly advise you to review the Privacy Policy of these websites. We have no control over, and assume no responsibility for the content, privacy policies, or practices of any third-party sites or services.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Children's Privacy</h2>
              <p className="text-gray-700">
                This Services do not address anyone under the age of 18. We do not knowingly collect personal identifiable information from minor under 18. In the case we discover that a child under 18 has provided us with personal information, we immediately delete this from our servers. If you are a parent or guardian and you are aware that your child has provided us with personal information, please contact us so that we will be able to do necessary actions.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Changes to This Privacy Policy</h2>
              <p className="text-gray-700">
                We may update our Privacy Policy from time to time. Thus, you are advised to review this page periodically for any changes. We will notify you of any changes by posting the new Privacy Policy on this page. These changes are effective immediately, after they are posted on this page.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">User Rights</h2>
              <p className="text-gray-700">
                You have the right to access, correct, or delete your personal data stored with us. To exercise these rights, Navigate to the app Settings &gt; Profile &gt; Delete my account.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Retention of Data</h2>
              <p className="text-gray-700">
                We retain your personal data for as long as necessary to provide you with our services and as required by applicable laws. Once you delete your account or withdraw consent, we will delete or anonymize your data, except where retention is required for legal obligations.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Log Data</h2>
              <p className="text-gray-700">
                We want to inform you that whenever you use in our Service, in case of an error in the app we collect data and information (through third party products) on your phone called Log Data. This Log Data may include information such as your device's Internet Protocol (IP) address, device name, operating system version, configuration of the app when utilising our Service, the time and date of your use of the Service, and other statistics.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Information Collection and Use</h2>
              <p className="text-gray-700">
                The app does not use any third party services that may collect information used to identify you. Specific to human faces. We are not detecting or collecting human faces from any of our application or services.
              </p>
            </div>
          </div>

          {/* Back Button */}
          <div className="mt-8 text-center">
            <Link 
              to="/"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#325eae] to-[#5fb376] text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all transform hover:scale-105 font-medium"
            >
              <Home className="w-4 h-4" />
              Back to Home
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

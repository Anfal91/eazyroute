import { Link } from "react-router";
import { Home, FileText } from "lucide-react";

export function TermsAndConditionsPage() {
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
              <FileText className="w-4 h-4 mr-2" />
              <span className="text-sm font-semibold">Terms & Conditions</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Terms & Conditions
            </h1>
            <p className="text-gray-600">
              Please read these terms carefully before using our services
            </p>
          </div>

          {/* Content */}
          <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 md:p-10 space-y-8">
            <div>
              <p className="text-gray-700 font-semibold mb-4">
                PLEASE READ THE FOLLOWING TERMS CAREFULLY BEFORE USING THIS WEBSITE OR APPLICATION PRODUCTS.
              </p>
              <p className="text-gray-700">
                The operator of this website we offers access to the website and app conditioned on your acceptance without modification of the terms, conditions and notices contained herein (collectively, Terms) and the Privacy Policy displayed on the Site. In addition, particular features, applications and activities offered as part of the Site and application may also be subject to additional terms specified in connection with such features, applications and activities, all of which are incorporated herein by reference.
              </p>
              <p className="text-gray-700 mt-4 font-semibold">
                BY ACCESSING OR USING THE SITE AND APPS, YOU AGREE TO THESE TERMS AND THE PRIVACY POLICY. IF YOU DO NOT AGREE TO THESE TERMS AND THE PRIVACY POLICY, DO NOT USE THE SITE AND APPS PRODUCTS.
              </p>
              <p className="text-gray-700 mt-4">
                Please review the Applicable Laws and Disputes section of these Terms for complete details.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">MODIFICATION OF THESE TERMS</h2>
              <p className="text-gray-700">
                From time to time, we may change these Terms. When we do, the Last Updated line above will be revised. You are responsible for regularly reviewing these Terms. Your continued use of the Site following the posting of changes to the Terms indicates your acceptance of those changes. Unless we provide you with specific notice, no changes to the Terms will apply retroactively.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">ELIGIBILITY</h2>
              <p className="text-gray-700">
                The Site is not intended for use by people who are younger than age 18. Do not use the Site or App Products if you are under 18.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Use of Data</h2>
              <p className="text-gray-700">
                Your data is used to provide and personalize app services. We may use aggregated, non-identifiable data for analytical purposes to improve website/app system performance and user experience.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Data Security</h2>
              <p className="text-gray-700">
                We implement industry-standard security measures to protect your personal data from unauthorized access, disclosure, alteration, or destruction. However, no method of transmission over the internet or method of electronic storage is 100% secure, and we cannot guarantee absolute security.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">PERSONAL USE OF SITE/APPS</h2>
              <p className="text-gray-700 mb-4">
                The Site and App Products is for your personal, commercial and non-commercial use only. You shall not sell or commercially exploit in any manner the Site and App Products, access to the Site and App Products or any of the content that is featured or displayed on the Site (Content). You shall not modify, distribute, transmit, display, perform, reproduce, publish, create derivative works from or transfer any of the Content without our express written permission.
              </p>
              <p className="text-gray-700 mb-4">
                You acknowledge that any unauthorized use of any Content could cause irreparable harm to us and agree that in the event of any such unauthorized use, we will be entitled to an injunction in addition to any other remedies available at law or in equity.
              </p>
              <p className="text-gray-700">
                We may suspend or terminate your account or your use of the Site at any time, for any reason or for no reason, including in the event that you violate these Terms, we are unable to verify or authenticate any information you provide to us or we believe that your actions may cause losses to, or legal liability for, you, other users of the Site and Apps or us.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">USER SUBMISSIONS</h2>
              <p className="text-gray-700 mb-4">
                Any comment, material, information or other communication that you post, upload or submit to the Site and App Products or that is displayed on the Site and App Products at your direction (each a Communication) will be considered non-confidential and non-proprietary, and we will be under no obligation to maintain the confidentiality of any Communication.
              </p>
              <p className="text-gray-700 mb-4">
                You are responsible for your Communications. You shall ensure that your Communications do not infringe any copyright or trademark, do not defame or constitute trade libel with respect to any person, entity, product or service, or violate any other rights of any other of another person or entity.
              </p>
              <p className="text-gray-700">
                By posting, uploading or otherwise submitting any Communication, you grant to us a non-exclusive, perpetual, irrevocable, royalty-free, fully paid-up worldwide, fully sublicensable right to use, reproduce, modify, adapt, publish, sell, translate, create derivative works from, archive, aggregate, distribute, transmit, perform and display such Communication.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">LIABILITY DISCLAIMER FOR EDITORIAL CONTENT</h2>
              <p className="text-gray-700 mb-4">
                The Site contains reviews, images, opinions and information regarding products and services manufactured or provided by third parties. We are not responsible in any way for such products and services, and nothing contained on the Site should be construed as a guarantee of the functionality, utility, safety or reliability of any product or services reviewed or discussed on the Site.
              </p>
              <p className="text-gray-700">
                Although we use reasonable efforts to ensure that the Content we prepare is accurate and informative, we cannot guarantee the accuracy or completeness of the Content. The reader should consult his or her medical/legal/financial professional before adopting any suggestion contained in, drawing any inference from or taking any other action in reliance on any Content that addresses such issues.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">DISCLAIMER</h2>
              <p className="text-gray-700 mb-4">
                We make no warranties or representations about the accuracy or completeness of any Content or any Communication.
              </p>
              <p className="text-gray-700 font-semibold">
                ALL OF THE CONTENT, COMMUNICATIONS, INFORMATION AND FUNCTIONALITY CONTAINED IN AND/OR PROVIDED VIA THE SITE AND APP PRODUCTS, INCLUDING, WITHOUT LIMITATION, TEXT, GRAPHICS, AND LINKS, ARE PROVIDED AS IS AND WITHOUT WARRANTIES OF ANY KIND, WHETHER EXPRESS OR IMPLIED. TO THE FULLEST EXTENT PERMISSIBLE PURSUANT TO APPLICABLE LAW, WE DISCLAIM ALL WARRANTIES, EXPRESS OR IMPLIED, INCLUDING, BUT NOT LIMITED TO, IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE, NON-INFRINGEMENT, FREEDOM FROM COMPUTER VIRUS, AND WARRANTIES ARISING FROM COURSE OF DEALING OR COURSE OF PERFORMANCE.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">LIMITATION OF LIABILITY</h2>
              <p className="text-gray-700 font-semibold">
                IN NO EVENT WILL WE BE LIABLE FOR ANY DIRECT, INDIRECT, SPECIAL, PUNITIVE, INCIDENTAL, EXEMPLARY OR CONSEQUENTIAL, DAMAGES, OR ANY DAMAGES WHATSOEVER, EVEN IF WE HAVE BEEN PREVIOUSLY ADVISED OF THE POSSIBILITY OF SUCH DAMAGES, WHETHER IN AN ACTION UNDER CONTRACT, NEGLIGENCE, OR ANY OTHER THEORY, ARISING OUT OF OR IN CONNECTION WITH THE USE, INABILITY TO USE, OR PERFORMANCE OF THE INFORMATION, SITE, PRODUCTS, FUNCTIONALITY AND MATERIALS AVAILABLE FROM THIS SITE.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">INDEMNIFICATION</h2>
              <p className="text-gray-700">
                You agree to indemnify, defend, and hold us harmless from and against all losses, expenses, damages and costs, including reasonable attorneys fees, resulting from any violation by you of these Terms and/or your use of the Site.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">APPLICABLE LAW AND DISPUTES</h2>
              <p className="text-gray-700 mb-4">
                These Terms will be governed by and interpreted in all respects in accordance with the substantive laws of the India, without regard to its choice of law provisions. You hereby irrevocably consent to such venue and to the exclusive jurisdiction of any such court over any such dispute.
              </p>
              <p className="text-gray-700 mb-4">
                Any and all disputes directly or indirectly arising out of or relating to the Terms or the Site will be resolved individually, without resort to any form of class action.
              </p>
              <p className="text-gray-700">
                Any cause of action or claim you may have directly or indirectly arising out of or relating to the Terms or the Site and App Products must be commenced within one (1) year after the claim or cause of action arises.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">INTELLECTUAL PROPERTY</h2>
              <p className="text-gray-700">
                The Site and App Products are our property. The Site and App Products may include content owned by others that is licensed to us. ALL RIGHTS RESERVED.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">NOTICES AND PROCEDURES FOR MAKING CLAIMS OF COPYRIGHT INFRINGEMENT</h2>
              <p className="text-gray-700 mb-4">
                We respect the intellectual property of others, and we ask our users and visitors to do the same. We will process and investigate Notices and will take appropriate actions under the Digital Millennium Copyright Act (DMCA) and other applicable intellectual property laws.
              </p>
              <p className="text-gray-700 mb-4">The Notice must include ALL of the following:</p>
              <ol className="list-decimal list-inside space-y-2 text-gray-700 ml-4">
                <li>A physical or electronic signature of the person authorized to act on behalf of the owner of an exclusive copyright that is allegedly infringed;</li>
                <li>A description of the copyrighted work that you claim has been infringed;</li>
                <li>A description of where the material that you claim is infringing is located on the Site and App Products;</li>
                <li>Your address, telephone number, and email address and all other information reasonably sufficient to permit us to contact you;</li>
                <li>A statement by you that you have a good faith belief that the disputed use is not authorized by the copyright owner, its agent, or the law;</li>
                <li>A statement by you, made under penalty of perjury, that the above information in your Notice is accurate and that you are the copyright owner or authorized to act on behalf of the owner.</li>
              </ol>
              <p className="text-gray-700 mt-4">
                Notices of claimed copyright infringement should be directed to: <a href="mailto:info@eazyroute.in" className="text-[#325eae] hover:underline font-semibold">info@eazyroute.in</a>
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">CODE OF CONDUCT</h2>
              <p className="text-gray-700 mb-4">You shall not, and shall not authorize or facilitate any attempt by another person or entity to:</p>
              <ol className="list-decimal list-inside space-y-2 text-gray-700 ml-4">
                <li>Post, transmit, or cause to be exhibited or displayed on or using the Site any Communication that is harmful, threatening, abusive, harassing, vulgar, offensive, obscene, pornographic, lewd, lascivious or otherwise objectionable;</li>
                <li>Post, transmit, or cause to be exhibited or displayed on or using the Site any Communication that infringes another person or entity's copyright, trademark, right of publicity or other personal or proprietary right;</li>
                <li>Impersonate another person or entity;</li>
                <li>Solicit personally identifiable information from any person;</li>
                <li>Engage in disruptive activity such as posting Communications that are unrelated to a forum's designated topic or theme;</li>
                <li>Invade the privacy of any person, including posting personally identifying or otherwise private or sensitive information about a person without their consent.</li>
              </ol>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">THIRD-PARTY SITES</h2>
              <p className="text-gray-700">
                The Site and App Products may contain links to other sites on the Internet, all of which have their own privacy and data collection practices. Links to sites and apps are provided only for your convenience and you access such sites at your own risk. Links do not imply that we sponsor, endorse, are affiliated with or associated with, or have been legally authorized to use any trademark, trade name, service mark, design, logo, symbol or other copyrighted material displayed on or accessible through such sites.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Us</h2>
              <p className="text-gray-700 mb-4">
                If you have any questions or suggestions about our Terms of Use, do not hesitate to contact us:
              </p>
              <div className="bg-gray-50 p-6 rounded-xl">
                <p className="text-gray-900 font-semibold mb-3">EazyRoute 11 Pvt Ltd</p>
                <ul className="space-y-2 text-gray-700">
                  <li><strong>Email:</strong> <a href="mailto:info@eazyroute.in" className="text-[#325eae] hover:underline">info@eazyroute.in</a></li>
                  <li><strong>Contact Number:</strong> <a href="tel:+919371121126" className="text-[#325eae] hover:underline">9371121126</a></li>
                  <li><strong>Address:</strong> Sn 46-14-12-1 Kondhwa, Kdkent Hill View, Kondhwa Kh Pune, Pune - 411048, Maharashtra - India</li>
                </ul>
              </div>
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

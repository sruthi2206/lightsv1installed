import { motion } from "framer-motion";
import { FileText, Users, CreditCard, AlertCircle, Scale, Shield } from "lucide-react";

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          {/* Header */}
          <div className="text-center mb-12">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center justify-center w-16 h-16 bg-[#483D8B] rounded-full mb-6"
            >
              <FileText className="w-8 h-8 text-white" />
            </motion.div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Terms of Service</h1>
            <p className="text-lg text-gray-600">
              Guidelines for using ScatteredLights platform responsibly
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Last updated: August 3, 2025
            </p>
          </div>

          {/* Content */}
          <div className="bg-white rounded-2xl shadow-lg p-8 space-y-8">
            
            {/* Introduction */}
            <section>
              <div className="flex items-center mb-4">
                <Scale className="w-6 h-6 text-[#483D8B] mr-3" />
                <h2 className="text-2xl font-semibold text-gray-900">Agreement to Terms</h2>
              </div>
              <p className="text-gray-700 leading-relaxed">
                Welcome to ScatteredLights. By accessing or using our platform, you agree to be bound by these Terms of Service. 
                If you do not agree to these terms, please do not use our services. We reserve the right to update these terms 
                at any time, and continued use constitutes acceptance of any changes.
              </p>
            </section>

            {/* Service Description */}
            <section>
              <div className="flex items-center mb-4">
                <Users className="w-6 h-6 text-[#483D8B] mr-3" />
                <h2 className="text-2xl font-semibold text-gray-900">Our Services</h2>
              </div>
              <p className="text-gray-700 leading-relaxed mb-4">
                ScatteredLights provides a digital wellness platform featuring:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li>Personal journaling with AI-powered insights</li>
                <li>AI coaching conversations for spiritual growth</li>
                <li>Chakra assessments and healing recommendations</li>
                <li>Community features for connection and support</li>
                <li>Guided healing rituals and courses</li>
                <li>Premium membership features and content</li>
              </ul>
            </section>

            {/* User Responsibilities */}
            <section>
              <div className="flex items-center mb-4">
                <Shield className="w-6 h-6 text-[#483D8B] mr-3" />
                <h2 className="text-2xl font-semibold text-gray-900">User Responsibilities</h2>
              </div>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium text-gray-800 mb-2">Account Security</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                    <li>Maintain the confidentiality of your account credentials</li>
                    <li>Notify us immediately of any unauthorized access</li>
                    <li>Provide accurate and current information</li>
                    <li>Use the platform for personal, non-commercial purposes</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-800 mb-2">Acceptable Use</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                    <li>Respect other community members and their beliefs</li>
                    <li>Do not share harmful, offensive, or illegal content</li>
                    <li>Respect intellectual property rights</li>
                    <li>Do not attempt to reverse engineer or hack our systems</li>
                    <li>Use AI features responsibly and ethically</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Subscription Terms */}
            <section>
              <div className="flex items-center mb-4">
                <CreditCard className="w-6 h-6 text-[#483D8B] mr-3" />
                <h2 className="text-2xl font-semibold text-gray-900">Subscription & Payment Terms</h2>
              </div>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium text-gray-800 mb-2">Free Trial</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                    <li>New users receive a 30-day free trial of premium features</li>
                    <li>After trial expiration, premium features require subscription</li>
                    <li>Basic features (Dashboard, Journal) remain free</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-800 mb-2">Premium Membership</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                    <li>Monthly ($25) or Annual ($120) subscription options</li>
                    <li>Automatic renewal unless cancelled</li>
                    <li>Cancel anytime through your account settings</li>
                    <li>No refunds for partial subscription periods</li>
                    <li>Payments processed securely through Stripe</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* AI Services Disclaimer */}
            <section>
              <div className="flex items-center mb-4">
                <AlertCircle className="w-6 h-6 text-[#483D8B] mr-3" />
                <h2 className="text-2xl font-semibold text-gray-900">AI Services & Medical Disclaimer</h2>
              </div>
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
                <p className="text-yellow-800 font-medium">
                  <AlertCircle className="w-5 h-5 inline mr-2" />
                  Important Medical Disclaimer
                </p>
              </div>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  Our AI coaching and analysis features are designed for spiritual growth and personal reflection, 
                  not as a substitute for professional medical, psychological, or therapeutic advice.
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                  <li>AI responses are generated based on patterns and may not always be accurate</li>
                  <li>Do not rely on our platform for crisis intervention or emergency support</li>
                  <li>Consult qualified healthcare professionals for medical or mental health concerns</li>
                  <li>We are not responsible for decisions made based on AI recommendations</li>
                  <li>AI conversations are processed through OpenAI's secure systems</li>
                </ul>
              </div>
            </section>

            {/* Intellectual Property */}
            <section>
              <div className="flex items-center mb-4">
                <FileText className="w-6 h-6 text-[#483D8B] mr-3" />
                <h2 className="text-2xl font-semibold text-gray-900">Intellectual Property</h2>
              </div>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium text-gray-800 mb-2">Your Content</h3>
                  <p className="text-gray-700 leading-relaxed">
                    You retain ownership of your journal entries, posts, and personal content. By using our platform, 
                    you grant us permission to process this content to provide our services (AI analysis, insights, etc.).
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-800 mb-2">Our Content</h3>
                  <p className="text-gray-700 leading-relaxed">
                    ScatteredLights owns all platform features, design, courses, and proprietary content. 
                    You may not copy, reproduce, or distribute our content without written permission.
                  </p>
                </div>
              </div>
            </section>

            {/* Limitation of Liability */}
            <section>
              <div className="flex items-center mb-4">
                <Scale className="w-6 h-6 text-[#483D8B] mr-3" />
                <h2 className="text-2xl font-semibold text-gray-900">Limitation of Liability</h2>
              </div>
              <p className="text-gray-700 leading-relaxed">
                ScatteredLights is provided "as is" without warranties. We are not liable for any indirect, 
                incidental, or consequential damages arising from your use of our platform. Our total liability 
                is limited to the amount you paid for our services in the past 12 months.
              </p>
            </section>

            {/* Termination */}
            <section>
              <div className="flex items-center mb-4">
                <AlertCircle className="w-6 h-6 text-[#483D8B] mr-3" />
                <h2 className="text-2xl font-semibold text-gray-900">Account Termination</h2>
              </div>
              <p className="text-gray-700 leading-relaxed">
                You may terminate your account at any time. We reserve the right to suspend or terminate accounts 
                that violate these terms. Upon termination, you will lose access to premium features and your data 
                may be deleted according to our retention policies.
              </p>
            </section>

            {/* Contact */}
            <section className="border-t pt-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Contact Us</h2>
              <p className="text-gray-700 leading-relaxed">
                Questions about these Terms of Service? Contact us at:
              </p>
              <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                <p className="text-gray-800">
                  <strong>Email:</strong> legal@scatteredlights.com<br />
                  <strong>Address:</strong> ScatteredLights Legal Team<br />
                  We will respond to your inquiry within 7 business days.
                </p>
              </div>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
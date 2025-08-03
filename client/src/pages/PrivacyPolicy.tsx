import { motion } from "framer-motion";
import { Shield, Lock, Eye, Database, UserCheck, Mail } from "lucide-react";

export default function PrivacyPolicy() {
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
              <Shield className="w-8 h-8 text-white" />
            </motion.div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Privacy Policy</h1>
            <p className="text-lg text-gray-600">
              Your privacy and trust are fundamental to our mission at ScatteredLights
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
                <Eye className="w-6 h-6 text-[#483D8B] mr-3" />
                <h2 className="text-2xl font-semibold text-gray-900">Our Commitment to Privacy</h2>
              </div>
              <p className="text-gray-700 leading-relaxed">
                At ScatteredLights, we understand that your spiritual journey and personal growth are deeply private matters. 
                This Privacy Policy explains how we collect, use, protect, and share your information when you use our platform 
                for journaling, AI coaching, chakra assessments, and community features.
              </p>
            </section>

            {/* Information We Collect */}
            <section>
              <div className="flex items-center mb-4">
                <Database className="w-6 h-6 text-[#483D8B] mr-3" />
                <h2 className="text-2xl font-semibold text-gray-900">Information We Collect</h2>
              </div>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium text-gray-800 mb-2">Personal Information</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                    <li>Email address and username for account creation</li>
                    <li>Profile information you choose to share</li>
                    <li>Payment information for premium subscriptions (processed securely through Stripe)</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-800 mb-2">Usage Information</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                    <li>Journal entries and personal reflections</li>
                    <li>AI coach conversations and interactions</li>
                    <li>Chakra assessment responses and results</li>
                    <li>Community posts and interactions</li>
                    <li>Usage patterns and feature preferences</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* How We Use Information */}
            <section>
              <div className="flex items-center mb-4">
                <UserCheck className="w-6 h-6 text-[#483D8B] mr-3" />
                <h2 className="text-2xl font-semibold text-gray-900">How We Use Your Information</h2>
              </div>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li>Provide personalized AI coaching and recommendations</li>
                <li>Analyze journal entries for emotional insights and growth tracking</li>
                <li>Generate customized chakra assessments and healing suggestions</li>
                <li>Facilitate community connections and discussions</li>
                <li>Process payments and manage your subscription</li>
                <li>Send important updates about your account and our services</li>
                <li>Improve our platform through anonymized usage analytics</li>
              </ul>
            </section>

            {/* Data Protection */}
            <section>
              <div className="flex items-center mb-4">
                <Lock className="w-6 h-6 text-[#483D8B] mr-3" />
                <h2 className="text-2xl font-semibold text-gray-900">Data Protection & Security</h2>
              </div>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  We implement industry-standard security measures to protect your personal information:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                  <li>Encrypted data transmission using SSL/TLS protocols</li>
                  <li>Secure database storage with access controls</li>
                  <li>Regular security audits and vulnerability assessments</li>
                  <li>Limited access to personal data on a need-to-know basis</li>
                  <li>AI processing through secure, privacy-focused APIs</li>
                </ul>
              </div>
            </section>

            {/* Data Sharing */}
            <section>
              <div className="flex items-center mb-4">
                <Mail className="w-6 h-6 text-[#483D8B] mr-3" />
                <h2 className="text-2xl font-semibold text-gray-900">Data Sharing & Third Parties</h2>
              </div>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  We do not sell, rent, or trade your personal information. We only share data with:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                  <li><strong>OpenAI:</strong> For AI coaching and journal analysis (data is not used for training)</li>
                  <li><strong>Stripe:</strong> For secure payment processing</li>
                  <li><strong>Email Service:</strong> For sending important account notifications</li>
                  <li><strong>Legal Requirements:</strong> When required by law or to protect our users</li>
                </ul>
              </div>
            </section>

            {/* Your Rights */}
            <section>
              <div className="flex items-center mb-4">
                <UserCheck className="w-6 h-6 text-[#483D8B] mr-3" />
                <h2 className="text-2xl font-semibold text-gray-900">Your Rights & Choices</h2>
              </div>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li>Access and download your personal data</li>
                <li>Update or correct your information</li>
                <li>Delete your account and associated data</li>
                <li>Opt out of non-essential communications</li>
                <li>Request data portability</li>
                <li>File a complaint with data protection authorities</li>
              </ul>
            </section>

            {/* Contact */}
            <section className="border-t pt-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Contact Us</h2>
              <p className="text-gray-700 leading-relaxed">
                If you have questions about this Privacy Policy or your data, please contact us at:
              </p>
              <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                <p className="text-gray-800">
                  <strong>Email:</strong> privacy@scatteredlights.com<br />
                  <strong>Address:</strong> ScatteredLights Privacy Team<br />
                  We will respond to your inquiry within 30 days.
                </p>
              </div>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
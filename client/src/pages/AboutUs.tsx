import { motion } from "framer-motion";
import { Sparkles, Heart, Lightbulb, Users, Zap, Globe, Star, ArrowRight } from "lucide-react";

export default function AboutUs() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      <div className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          {/* Header */}
          <div className="text-center mb-16">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-[#483D8B] to-purple-600 rounded-full mb-8"
            >
              <Sparkles className="w-10 h-10 text-white" />
            </motion.div>
            <h1 className="text-5xl font-bold text-gray-900 mb-6">About ScatteredLights</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Transforming inner wounds into golden wisdom, one soul at a time
            </p>
          </div>

          {/* Vision Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="bg-white rounded-3xl shadow-xl p-8 mb-12"
          >
            <div className="flex items-center mb-6">
              <Globe className="w-8 h-8 text-[#483D8B] mr-4" />
              <h2 className="text-3xl font-bold text-gray-900">What if the world was truly abundant?</h2>
            </div>
            
            <div className="space-y-6 text-gray-700 leading-relaxed text-lg">
              <p>
                Where clean air flows freely, water is pure, time feels spacious, and joy is the natural rhythm of life. 
                Imagine a world where people aren't rushing to offices with tight shoulders and anxious hearts—but instead 
                are living authentically, rooted in ease, creativity, and connection. No masks, no pressure to conform—just 
                the genuine light of who we truly are.
              </p>
              
              <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-6 border-l-4 border-amber-400">
                <h3 className="text-2xl font-semibold text-gray-900 mb-3">So what's stopping us?</h3>
                <p>
                  Beneath the surface of our daily lives lie old wounds, scarcity stories, and inherited fears—programs 
                  that convince us we're not enough, there's not enough, and we must endlessly strive. These invisible 
                  patterns dim our brilliance and limit the abundant future that is already within reach.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Mission Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="bg-gradient-to-r from-[#483D8B] to-purple-600 rounded-3xl shadow-xl p-8 mb-12 text-white"
          >
            <div className="flex items-center mb-6">
              <Heart className="w-8 h-8 text-white mr-4" />
              <h2 className="text-3xl font-bold">At ScatteredLights, we believe it's time to remember our power.</h2>
            </div>
            
            <div className="space-y-6 text-lg leading-relaxed">
              <p>
                We're here to unleash the light trapped in your limiting beliefs, to transform inner wounds into golden 
                wisdom, and to walk beside you as you reclaim your inherent worth and abundance.
              </p>
              
              <p>
                Through our curated tools, intuitive techniques, and transformative programs, we guide you to dissolve 
                money blocks, release generational scarcity, and heal emotional patterns that keep you small.
              </p>
              
              <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
                <p className="text-xl font-medium">
                  This isn't just about financial abundance—it's about a soul-deep restoration of your joy, purpose, and vitality.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Core Values */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="bg-white rounded-3xl shadow-xl p-8 mb-12"
          >
            <div className="flex items-center mb-8">
              <Star className="w-8 h-8 text-[#483D8B] mr-4" />
              <h2 className="text-3xl font-bold text-gray-900">Our Core Belief</h2>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-red-500" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">We're not fixing you.</h3>
                <p className="text-gray-600">You are already whole and complete.</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Lightbulb className="w-8 h-8 text-blue-500" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">We're reminding you.</h3>
                <p className="text-gray-600">Of the infinite potential within you.</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="w-8 h-8 text-green-500" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">You were never broken.</h3>
                <p className="text-gray-600">Only covered in dust.</p>
              </div>
            </div>
          </motion.div>

          {/* Platform Features */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.6 }}
            className="bg-white rounded-3xl shadow-xl p-8 mb-12"
          >
            <div className="flex items-center mb-8">
              <Zap className="w-8 h-8 text-[#483D8B] mr-4" />
              <h2 className="text-3xl font-bold text-gray-900">Intuitive AI Tools for Higher Connection</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-start">
                  <ArrowRight className="w-5 h-5 text-[#483D8B] mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">AI-Powered Journaling</h3>
                    <p className="text-gray-600">Transform daily reflections into profound insights with intelligent analysis.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <ArrowRight className="w-5 h-5 text-[#483D8B] mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Intuitive AI Coaches</h3>
                    <p className="text-gray-600">Four specialized guides to support your unique spiritual journey.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <ArrowRight className="w-5 h-5 text-[#483D8B] mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Chakra Assessment</h3>
                    <p className="text-gray-600">Discover energy blocks and receive personalized healing recommendations.</p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-start">
                  <ArrowRight className="w-5 h-5 text-[#483D8B] mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Healing Rituals</h3>
                    <p className="text-gray-600">Guided practices to release old patterns and embrace abundance.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <ArrowRight className="w-5 h-5 text-[#483D8B] mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Community Connection</h3>
                    <p className="text-gray-600">Connect with like-minded souls on the path to authentic living.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <ArrowRight className="w-5 h-5 text-[#483D8B] mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Progress Tracking</h3>
                    <p className="text-gray-600">Witness your transformation with detailed insights and celebrations.</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-400 rounded-3xl shadow-xl p-8 text-center"
          >
            <div className="flex items-center justify-center mb-6">
              <Users className="w-8 h-8 text-white mr-4" />
              <h2 className="text-3xl font-bold text-white">Join the Light Revolution</h2>
            </div>
            
            <p className="text-white text-lg leading-relaxed mb-6 max-w-2xl mx-auto">
              Together, let's scatter the light within you—across your life, your community, and the collective future 
              we are all dreaming into being.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl px-6 py-3">
                <p className="text-white font-medium">✨ 30-Day Free Trial</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl px-6 py-3">
                <p className="text-white font-medium">🌟 No Commitment Required</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl px-6 py-3">
                <p className="text-white font-medium">💫 Begin Your Journey Today</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
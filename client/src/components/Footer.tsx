import { Link } from "wouter";
import { Heart, Sparkles } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="md:col-span-2">
            <div className="flex items-center mb-4">
              <Sparkles className="h-8 w-8 text-[#483D8B] mr-3" />
              <span className="text-xl font-bold">ScatteredLights</span>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              Transforming inner wounds into golden wisdom. Connect to your higher self 
              using intuitive AI tools for spiritual growth and authentic living.
            </p>
            <div className="flex items-center text-sm text-gray-400">
              <span>Made with</span>
              <Heart className="w-4 h-4 mx-1 text-red-500" />
              <span>for your spiritual journey</span>
            </div>
          </div>

          {/* Platform Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Platform</h3>
            <ul className="space-y-2 text-gray-300">
              <li>
                <Link href="/dashboard" className="hover:text-white transition-colors">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link href="/journal" className="hover:text-white transition-colors">
                  Journal
                </Link>
              </li>
              <li>
                <Link href="/coach/inner_child" className="hover:text-white transition-colors">
                  AI Coaches
                </Link>
              </li>
              <li>
                <Link href="/chakra-assessment" className="hover:text-white transition-colors">
                  Chakra Assessment
                </Link>
              </li>
              <li>
                <Link href="/money-archetype-quiz" className="hover:text-white transition-colors">
                  Money Archetype Quiz
                </Link>
              </li>
              <li>
                <Link href="/healing-rituals" className="hover:text-white transition-colors">
                  Healing Rituals
                </Link>
              </li>
              <li>
                <Link href="/community" className="hover:text-white transition-colors">
                  Community
                </Link>
              </li>
              <li>
                <Link href="/ayurvedic-quiz" className="hover:text-white transition-colors">
                  Ayurvedic Quiz
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-gray-300">
              <li>
                <Link href="/about-us" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service" className="hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/membership" className="hover:text-white transition-colors">
                  Membership
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {currentYear} ScatteredLights. All rights reserved.</p>
          <p className="mt-2 text-sm">
            Scatter the light within you—across your life, your community, and the collective future.
          </p>
        </div>
      </div>
    </footer>
  );
}
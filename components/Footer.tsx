import Link from 'next/link';
import { Heart, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-pastel-pink via-pastel-purple to-pastel-blue mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div>
            <h3 className="font-display text-xl font-bold text-gray-800 mb-4">
              Gianna&apos;s Bracelets
            </h3>
            <p className="text-gray-700 text-sm">
              Handmade with love and creativity. Each bracelet is unique and made with care.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-xl font-bold text-gray-800 mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-700 hover:text-magenta transition-colors text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/shop" className="text-gray-700 hover:text-magenta transition-colors text-sm">
                  Shop All
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-700 hover:text-magenta transition-colors text-sm">
                  About Gianna
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-xl font-bold text-gray-800 mb-4">
              Get in Touch
            </h3>
            <p className="text-gray-700 text-sm mb-2">
              Have questions or want a custom order?
            </p>
            <a 
              href="mailto:hello@giannasbracelets.com" 
              className="inline-flex items-center space-x-2 text-gray-700 hover:text-magenta transition-colors text-sm"
            >
              <Mail className="w-4 h-4" />
              <span>Email Us</span>
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-300 mt-8 pt-8 text-center">
          <p className="text-gray-600 text-sm flex items-center justify-center space-x-2">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-magenta fill-magenta" />
            <span>by Gianna</span>
          </p>
          <p className="text-gray-500 text-xs mt-2">
            © {new Date().getFullYear()} Gianna&apos;s Bracelets. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}


'use client'

import Link from 'next/link'
import { Mail, Phone, MessageCircle, Heart, Music, Share } from 'lucide-react'


export default function Footer() {
  const currentYear = new Date().getFullYear()

  const handleWhatsApp = () => {
    window.open('https://wa.me/2347012345678?text=Hello%20Uggy%20Events', '_blank')
  }

  return (
    <footer className="bg-[#080608] border-t border-[rgba(212,160,23,0.25)] mt-20 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-playfair font-bold mb-4">
              <span className="text-[#d4a017]">Uggy</span>
              <span className="text-white"> Events</span>
            </h3>
            <p className="text-[#fef3c7] text-sm mb-4">
              We Make Your Moments Unforgettable
            </p>
            <p className="text-gray-400 text-sm">
              Premium event planning, decoration & rentals across Nigeria.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-playfair font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link href="/" className="hover:text-[#d4a017] transition-colors">Home</Link></li>
              <li><Link href="/decoration" className="hover:text-[#d4a017] transition-colors">Decoration</Link></li>
              <li><Link href="/rentals" className="hover:text-[#d4a017] transition-colors">Rentals</Link></li>
              <li><Link href="/booking" className="hover:text-[#d4a017] transition-colors">Book Now</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-playfair font-bold text-white mb-4">Services</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link href="/surprise-packages" className="hover:text-[#d4a017] transition-colors">Surprise Packages</Link></li>
              <li><Link href="/catering" className="hover:text-[#d4a017] transition-colors">Catering</Link></li>
              <li><Link href="/photography" className="hover:text-[#d4a017] transition-colors">Photography</Link></li>
              <li><Link href="/contact" className="hover:text-[#d4a017] transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="font-playfair font-bold text-white mb-4">Contact</h4>
            <div className="space-y-3">
              <a href="tel:+2347012345678" className="flex items-center gap-2 text-[#d4a017] hover:text-[#ffd700] transition-colors text-sm">
                <Phone size={16} />
                +234 (0) 701 234 5678
              </a>
              <a href="mailto:info@uggyevents.com" className="flex items-center gap-2 text-[#d4a017] hover:text-[#ffd700] transition-colors text-sm">
                <Mail size={16} />
                info@uggyevents.com
              </a>
              <button onClick={handleWhatsApp} className="flex items-center gap-2 text-[#d4a017] hover:text-[#ffd700] transition-colors text-sm">
                <MessageCircle size={16} />
                WhatsApp
              </button>
            </div>
            <div className="flex gap-4 mt-4">
              <a href="#" className="text-[#d4a017] hover:text-[#ffd700] transition-colors">
                <Heart size={18} />
              </a>
              <a href="#" className="text-[#d4a017] hover:text-[#ffd700] transition-colors">
                <Music size={18} />
              </a>
              <a href="#" className="text-[#d4a017] hover:text-[#ffd700] transition-colors">
                <Share size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[rgba(143, 23, 212, 0.29)] pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm text-center md:text-left">
            &copy; {currentYear} Uggy Events & Decoration. All rights reserved.
          </p>
          <div className="flex gap-6 text-gray-400 text-sm">
            <Link href="#" className="hover:text-[#d4a017] transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-[#d4a017] transition-colors">Terms & Conditions</Link>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <button
        onClick={handleWhatsApp}
        className="fixed bottom-6 right-6 bg-[#25d366] hover:bg-[#20ba5a] transition-colors text-white rounded-full p-4 shadow-lg z-40"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={24} fill="currentColor" />
      </button>
    </footer>
  )
}

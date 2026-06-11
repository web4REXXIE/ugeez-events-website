'use client'

import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/decoration', label: 'Decoration' },
    { href: '/surprise-packages', label: 'Surprise Packages' },
    { href: '/rentals', label: 'Rentals' },
    { href: '/catering', label: 'Catering' },
    { href: '/photography', label: 'Photography' },
    { href: '/contact', label: 'Contact' },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#080608]/95 backdrop-blur-sm border-b border-[rgba(212,160,23,0.25)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="text-2xl font-playfair font-bold">
            <div className="flex flex-col items-center">
  <img src="https://res.cloudinary.com/dwwqf4p69/image/upload/v1781174387/Screenshot_20260611_113812_TikTok_oywezp.jpg" alt="Ugeez Events" className="h-10 w-auto" />
  <span className="text-[#d4a017] text-xs font-semibold">Ugeez Events</span>
</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-white hover:text-[#d4a017] transition-colors text-sm font-medium"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Section */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:+2347012345678"
              className="text-[#d4a017] text-sm font-medium hover:text-[#ffd700] transition-colors"
            >
              +234 (0) 701 234 5678
            </a>
            <Link
              href="/booking"
              className="gold-gradient-btn px-6 py-2 rounded-lg text-sm font-semibold"
            >
              Book Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-[#d4a017]"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden bg-[#0e0a14] border-t border-[rgba(212,160,23,0.25)]">
            <div className="px-4 py-4 space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block text-white hover:text-[#d4a017] transition-colors py-2"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="border-t border-[rgba(212,160,23,0.25)] pt-3 mt-3">
                <a
                  href="tel:+2347012345678"
                  className="block text-[#d4a017] mb-3"
                >
                  +234 (0) 701 234 5678
                </a>
                <Link
                  href="/booking"
                  className="block gold-gradient-btn px-4 py-2 rounded-lg text-center font-semibold"
                >
                  Book Now
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

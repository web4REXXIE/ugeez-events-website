'use client'

import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function Catering() {
  const cateringPackages = [
    {
      name: 'Light Refreshments',
      pricePerHead: '₦5,000',
      minGuests: 50,
      description: 'Appetizers, drinks, and light snacks',
      items: ['Assorted Appetizers', 'Soft Drinks', 'Water & Juice', 'Light Pastries'],
    },
    {
      name: 'Buffet Package',
      pricePerHead: '₦12,000',
      minGuests: 50,
      description: 'Full meal service with multiple options',
      items: ['Main Courses (2)', 'Sides & Vegetables', 'Salads', 'Desserts', 'Beverages'],
    },
    {
      name: 'Premium Package',
      pricePerHead: '₦18,000',
      minGuests: 100,
      description: 'Customized multi-course dining experience',
      items: ['Appetizers', 'Main Courses (3)', 'Premium Sides', 'Wine Selection', 'Desserts & Coffee'],
    },
    {
      name: 'Corporate Package',
      pricePerHead: '₦8,000',
      minGuests: 50,
      description: 'Professional corporate catering',
      items: ['Breakfast Options', 'Lunch Set Menu', 'Coffee & Tea Service', 'Snacks'],
    },
  ]

  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="section-bg-main pt-32 pb-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 animated-gradient opacity-30" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h1 className="font-playfair text-5xl sm:text-6xl font-bold text-white mb-4">
            Catering <span className="text-[#d4a017]">Services</span>
          </h1>
          <p className="text-lg text-[#fef3c7]">
            Delicious cuisine tailored to your event
          </p>
        </div>
      </section>

      {/* Packages */}
      <section className="section-bg-alt py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {cateringPackages.map((pkg, idx) => (
              <div key={idx} className="card-glow rounded-lg p-8">
                <h3 className="font-playfair text-2xl font-bold text-white mb-2">
                  {pkg.name}
                </h3>
                <p className="text-gray-400 text-sm mb-4">{pkg.description}</p>

                <div className="mb-6">
                  <p className="text-3xl font-bold text-[#d4a017] mb-1">
                    {pkg.pricePerHead}
                  </p>
                  <p className="text-sm text-gray-400">
                    Per head • Minimum {pkg.minGuests} guests
                  </p>
                </div>

                <div className="mb-8">
                  <p className="font-semibold text-white mb-3">Includes:</p>
                  <ul className="space-y-2">
                    {pkg.items.map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-gray-300 text-sm">
                        <span className="text-[#d4a017]">✓</span> {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/booking"
                  className="block text-center gold-gradient-btn px-6 py-3 rounded-lg font-semibold"
                >
                  Inquire Now
                </Link>
              </div>
            ))}
          </div>

          {/* Additional Info */}
          <div className="mt-16 bg-[#13101a] border border-[rgba(212,160,23,0.25)] rounded-lg p-8">
            <h3 className="font-playfair text-2xl font-bold text-white mb-4">
              Why Choose Our Catering?
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-300">
              <div>
                <p className="font-semibold text-white mb-2">Professional Chefs</p>
                <p className="text-sm">Experienced culinary team specializing in events</p>
              </div>
              <div>
                <p className="font-semibold text-white mb-2">Quality Ingredients</p>
                <p className="text-sm">Fresh, premium ingredients sourced locally</p>
              </div>
              <div>
                <p className="font-semibold text-white mb-2">Customizable Menus</p>
                <p className="text-sm">Tailor menus to your preferences & dietary needs</p>
              </div>
              <div>
                <p className="font-semibold text-white mb-2">Proper Service</p>
                <p className="text-sm">Professional servers and table management</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}

'use client'

import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function SurprisePackages() {
  const packages = [
    {
      name: 'Basic Package',
      price: '₦15,000',
      tier: 'basic',
      inclusions: [
        'Balloon Decoration',
        'Banner Design',
        'Small Cake',
        'Surprise Box',
      ],
    },
    {
      name: 'Standard Package',
      price: '₦35,000',
      tier: 'standard',
      popular: true,
      inclusions: [
        'Full Room Decoration',
        'Custom Banner',
        'Cake & Refreshments',
        'Flowers Arrangement',
        'Professional Photographer (1 hour)',
        'Surprise Box',
      ],
    },
    {
      name: 'Premium Package',
      price: '₦75,000',
      tier: 'premium',
      inclusions: [
        'Complete Venue Decoration',
        'Custom Themed Banner',
        '3-Tier Cake',
        'Premium Flower Arrangement',
        'Professional Photographer (3 hours)',
        'Professional Videographer',
        'Special Effects Setup',
        'Premium Surprise Boxes (3)',
      ],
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
            Surprise <span className="text-[#d4a017]">Packages</span>
          </h1>
          <p className="text-lg text-[#fef3c7]">
            Create unforgettable moments with our curated surprise packages
          </p>
        </div>
      </section>

      {/* Packages */}
      <section className="section-bg-alt py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg, idx) => (
              <div
                key={idx}
                className={`card-glow rounded-lg p-8 relative flex flex-col ${
                  pkg.popular ? 'ring-2 ring-[#d4a017] md:scale-105' : ''
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-[#d4a017] text-[#080608] px-4 py-1 rounded-full text-sm font-bold">
                      Most Popular
                    </span>
                  </div>
                )}

                <h3 className="font-playfair text-2xl font-bold text-white mb-2">
                  {pkg.name}
                </h3>
                <p className="text-sm text-gray-400 mb-6">
                  Perfect for {pkg.tier === 'basic' ? 'intimate' : pkg.tier === 'standard' ? 'medium' : 'grand'} celebrations
                </p>
                <p className="text-4xl font-bold text-[#d4a017] mb-8">
                  {pkg.price}
                </p>

                {/* Inclusions */}
                <div className="flex-1 mb-8">
                  <p className="font-semibold text-white mb-4">Includes:</p>
                  <ul className="space-y-3">
                    {pkg.inclusions.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-gray-300 text-sm">
                        <span className="text-[#d4a017] text-lg leading-none">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/booking"
                  className="block text-center gold-gradient-btn px-6 py-3 rounded-lg font-semibold"
                >
                  Book This Package
                </Link>
              </div>
            ))}
          </div>

          {/* Info Section */}
          <div className="mt-16 bg-[#13101a] border border-[rgba(212,160,23,0.25)] rounded-lg p-8">
            <h3 className="font-playfair text-2xl font-bold text-white mb-4">
              Why Choose Our Surprise Packages?
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-300">
              <li className="flex items-start gap-3">
                <span className="text-[#d4a017] text-lg">✓</span>
                <span>Professionally planned and executed</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#d4a017] text-lg">✓</span>
                <span>Customizable to your preferences</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#d4a017] text-lg">✓</span>
                <span>All-inclusive service solutions</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#d4a017] text-lg">✓</span>
                <span>Dedicated event coordinator</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}

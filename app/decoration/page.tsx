'use client'

import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { useState } from 'react'

export default function Decoration() {
  const [selectedFilter, setSelectedFilter] = useState('all')

  const decorationServices = [
    { type: 'Birthday', price: '₦25,000', description: 'Colorful and fun birthday decorations' },
    { type: 'Wedding', price: '₦150,000', description: 'Elegant and romantic wedding setups' },
    { type: 'Corporate', price: '₦50,000', description: 'Professional corporate event decorations' },
    { type: 'Baby Shower', price: '₦30,000', description: 'Sweet and adorable baby shower themes' },
    { type: 'Anniversary', price: '₦45,000', description: 'Romantic anniversary celebrations' },
    { type: 'Graduation', price: '₦35,000', description: 'Celebratory graduation decorations' },
    { type: 'Burial', price: '₦40,000', description: 'Dignified funeral decorations' },
    { type: 'Naming', price: '₦35,000', description: 'Traditional naming ceremony decor' },
    { type: 'Traditional', price: '₦55,000', description: 'Authentic traditional event setup' },
    { type: 'Religious', price: '₦50,000', description: 'Religious ceremony decorations' },
  ]

  const filteredServices = decorationServices.filter(
    (service) => selectedFilter === 'all' || service.type.toLowerCase().includes(selectedFilter.toLowerCase())
  )

  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="section-bg-main pt-32 pb-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 animated-gradient opacity-30" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h1 className="font-playfair text-5xl sm:text-6xl font-bold text-white mb-4">
            Premium Event <span className="text-[#d4a017]">Decoration</span>
          </h1>
          <p className="text-lg text-[#fef3c7]">
            Transform your venue with stunning, customized decorations
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="section-bg-alt py-8 px-4 sm:px-6 lg:px-8 sticky top-20 z-40">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-2 justify-center">
            <button
              onClick={() => setSelectedFilter('all')}
              className={`px-4 py-2 rounded-full font-semibold transition-all ${
                selectedFilter === 'all'
                  ? 'bg-[#d4a017] text-[#080608]'
                  : 'border border-[#d4a017] text-[#d4a017] hover:bg-[rgba(212,160,23,0.1)]'
              }`}
            >
              All
            </button>
            {['Birthday', 'Wedding', 'Corporate', 'Baby Shower', 'Anniversary', 'Graduation'].map((type) => (
              <button
                key={type}
                onClick={() => setSelectedFilter(type)}
                className={`px-4 py-2 rounded-full font-semibold transition-all ${
                  selectedFilter === type
                    ? 'bg-[#d4a017] text-[#080608]'
                    : 'border border-[#d4a017] text-[#d4a017] hover:bg-[rgba(212,160,23,0.1)]'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-bg-main py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service, idx) => (
              <div
                key={idx}
                className="card-glow rounded-lg overflow-hidden flex flex-col"
              >
                {/* Image Placeholder */}
                <div className="h-48 bg-gradient-to-br from-[#2d1b69] to-[#1a0a3e] flex items-center justify-center">
                  <span className="text-gray-400 text-sm">Decoration Image</span>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-playfair text-xl font-bold text-white">
                      {service.type}
                    </h3>
                    <span className="text-[#d4a017] text-xs font-bold px-3 py-1 rounded-full border border-[#d4a017]">
                      Decor
                    </span>
                  </div>
                  <p className="text-gray-300 text-sm mb-4 flex-1">
                    {service.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <p className="text-2xl font-bold text-[#d4a017]">
                      {service.price}
                    </p>
                    <Link
                      href="/booking"
                      className="gold-gradient-btn px-4 py-2 rounded-lg text-sm font-semibold"
                    >
                      Book This
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}

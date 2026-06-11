'use client'

import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function Photography() {
  const services = [
    {
      name: 'Basic Coverage',
      price: '₦40,000',
      hours: '4 hours',
      deliverables: ['100+ edited photos', 'Digital gallery link', '2-3 days delivery'],
    },
    {
      name: 'Standard Coverage',
      price: '₦70,000',
      hours: '8 hours',
      deliverables: ['200+ edited photos', 'Highlight video (3 min)', 'Digital & USB delivery', '5-7 days delivery'],
      popular: true,
    },
    {
      name: 'Premium Coverage',
      price: '₦120,000',
      hours: '12 hours',
      deliverables: ['300+ edited photos', 'Full event video (20 min)', 'Cinematic highlight (5 min)', 'Digital, USB & Print delivery', '10 days delivery', 'Drone footage (if applicable)'],
    },
  ]

  const portfolioItems = Array.from({ length: 12 }).map((_, i) => ({
    id: i,
    title: `Event ${i + 1}`,
    category: ['Wedding', 'Corporate', 'Birthday', 'Anniversary'][i % 4],
  }))

  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="section-bg-main pt-32 pb-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 animated-gradient opacity-30" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h1 className="font-playfair text-5xl sm:text-6xl font-bold text-white mb-4">
            Photography & <span className="text-[#d4a017]">Videography</span>
          </h1>
          <p className="text-lg text-[#fef3c7]">
            Capture your precious moments professionally
          </p>
        </div>
      </section>

      {/* Service Packages */}
      <section className="section-bg-alt py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl font-bold text-white mb-4">
              Our <span className="text-[#d4a017]">Packages</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <div
                key={idx}
                className={`card-glow rounded-lg p-8 relative flex flex-col ${
                  service.popular ? 'ring-2 ring-[#d4a017] md:scale-105' : ''
                }`}
              >
                {service.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-[#d4a017] text-[#080608] px-4 py-1 rounded-full text-sm font-bold">
                      Most Popular
                    </span>
                  </div>
                )}

                <h3 className="font-playfair text-2xl font-bold text-white mb-2">
                  {service.name}
                </h3>
                <p className="text-[#d4a017] font-semibold mb-6">{service.hours}</p>

                <p className="text-4xl font-bold text-[#ffd700] mb-8">
                  {service.price}
                </p>

                <div className="flex-1 mb-8">
                  <p className="font-semibold text-white mb-4">Deliverables:</p>
                  <ul className="space-y-3">
                    {service.deliverables.map((item, i) => (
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
                  Book Now
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section className="section-bg-main py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl font-bold text-white mb-4">
              Our <span className="text-[#d4a017]">Portfolio</span>
            </h2>
            <p className="text-gray-400">
              Gallery of captured moments from events we&apos;ve documented
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {portfolioItems.map((item) => (
              <div
                key={item.id}
                className="card-glow rounded-lg overflow-hidden aspect-square flex items-center justify-center bg-gradient-to-br from-[#2d1b69] to-[#1a0a3e] group cursor-pointer"
              >
                <div className="text-center group-hover:scale-110 transition-transform duration-300">
                  <p className="text-gray-400 text-sm mb-2">📸</p>
                  <p className="text-white font-semibold text-sm">{item.title}</p>
                  <p className="text-[#d4a017] text-xs">{item.category}</p>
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

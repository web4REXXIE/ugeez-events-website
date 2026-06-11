'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import ServiceCard from '@/components/ServiceCard'
import Footer from '@/components/Footer'
import {
  Sparkles,
  Gift,
  Armchair,
  UtensilsCrossed,
  Camera,
  PlaneLanding,
} from 'lucide-react'

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const services = [
    {
      icon: Sparkles,
      title: 'Decoration',
      description: 'Transform any venue with stunning decorations tailored to your event theme.',
      href: '/decoration',
    },
    {
      icon: Gift,
      title: 'Surprise Packages',
      description: 'Create unforgettable moments with our curated surprise packages.',
      href: '/surprise-packages',
    },
    {
      icon: Armchair,
      title: 'Rentals',
      description: 'Everything you need for your event - furniture, lighting, and more.',
      href: '/rentals',
    },
    {
      icon: UtensilsCrossed,
      title: 'Catering',
      description: 'Delicious cuisine that delights your guests and enhances your celebration.',
      href: '/catering',
    },
    {
      icon: Camera,
      title: 'Photography',
      description: 'Professional photography and videography to capture your special moments.',
      href: '/photography',
    },
    {
      icon: PlaneLanding,
      title: 'Event Planning',
      description: 'Complete event management from concept to execution.',
      href: '/decoration',
    },
  ]

  const eventTypes = [
    'Birthday',
    'Wedding',
    'Corporate',
    'Baby Shower',
    'Anniversary',
    'Graduation',
    'Burial',
    'Naming Ceremony',
    'Traditional',
    'Religious',
  ]

  return (
    <>
      <Navbar />
      <Hero />

      {/* Services Section */}
      <section id="services" className="section-bg-main py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-5xl font-bold text-white mb-4">
              Our <span className="text-[#d4a017]">Services</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Comprehensive event solutions tailored to make your celebration perfect
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <div key={idx} className="fade-in" style={{ animationDelay: `${idx * 0.1}s` }}>
                <ServiceCard {...service} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Events We Cover */}
      <section className="section-bg-alt py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-5xl font-bold text-white mb-4">
              Events We <span className="text-[#d4a017]">Cover</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-4 justify-center">
            {eventTypes.map((event, idx) => (
              <div
                key={idx}
                className="px-6 py-3 rounded-full border border-[rgba(212,160,23,0.4)] bg-[rgba(212,160,23,0.05)] text-[#d4a017] font-semibold hover:border-[#d4a017] hover:bg-[rgba(212,160,23,0.1)] transition-all duration-300 cursor-pointer fade-in"
                style={{ animationDelay: `${idx * 0.05}s` }}
              >
                {event}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Work */}
      <section className="section-bg-main py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-5xl font-bold text-white mb-4">
              Featured <span className="text-[#d4a017]">Work</span>
            </h2>
            <p className="text-gray-400 text-lg">
              Gallery of our most stunning event creations
            </p>
          </div>

         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[250px]">
            <div className="card-glow rounded-lg overflow-hidden"><img src="https://res.cloudinary.com/dwwqf4p69/image/upload/v1781178758/Screenshot_20260611_125158_WhatsAppBusiness_pad23g.jpg" alt="Event 1" className="w-full h-full object-cover" /></div>
            <div className="card-glow rounded-lg overflow-hidden"><img src="https://res.cloudinary.com/dwwqf4p69/image/upload/v1781178791/d9b747421359ab6e92a056c1c37ac33c_wpct1b.webp" alt="Event 2" className="w-full h-full object-cover" /></div>
            <div className="card-glow rounded-lg overflow-hidden"><img src="https://res.cloudinary.com/dwwqf4p69/image/upload/v1781178823/6db3c93b20f06c1da3057cec16728cea_tjtgh0.webp" alt="Event 3" className="w-full h-full object-cover" /></div>
            <div className="card-glow rounded-lg overflow-hidden"><img src="https://res.cloudinary.com/dwwqf4p69/image/upload/q_auto/f_auto/v1781178880/Screenshot_20260611_125407_WhatsAppBusiness_l1uvxw.jpg" alt="Event 4" className="w-full h-full object-cover" /></div>
          </div>
        </div>
      </section>

      {/* Surprise Packages Preview */}
      <section className="section-bg-alt py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-5xl font-bold text-white mb-4">
              Surprise <span className="text-[#d4a017]">Packages</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Basic', price: '₦200,000', items: ['Balloon Decoration', 'Banner', 'Small Cake', 'Surprise Box'] },
              { name: 'Standard', price: '₦300,000', items: ['Full Room Decoration', 'Custom Banner', 'Cake', 'Flowers', 'Photographer 1hr'], popular: true },
              { name: 'Premium', price: '₦500,000', items : ['Full Venue Decoration', 'Custom Banner', '3-Tier Cake', 'Flowers', 'Photographer 3hrs', 'Videographer'] },
            ].map((pkg, idx) => (
              <div
                key={idx}
                className={`card-glow rounded-lg p-8 relative fade-in ${
                  pkg.popular ? 'ring-2 ring-[#d4a017] md:scale-105' : ''
                }`}
                style={{ animationDelay: `${idx * 0.1}s` }}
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
                <p className="text-3xl font-bold text-[#d4a017] mb-6">
                  {pkg.price}
                </p>
                <ul className="space-y-3 mb-8">
                  {pkg.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-gray-300">
                      <span className="text-[#d4a017]">✓</span> {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/booking"
                  className="block text-center gold-gradient-btn px-6 py-3 rounded-lg font-semibold"
                >
                  Book This Package
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-bg-main py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-5xl font-bold text-white mb-4">
              Client <span className="text-[#d4a017]">Testimonials</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Chioma Okafor', event: 'Wedding', text: 'Uggy Events made our wedding day absolutely magical. From decoration to catering, everything was perfect!', rating: 5 },
              { name: 'Tunde Adeyemi', event: 'Corporate Event', text: 'Professional, creative, and exceeded all expectations. Highly recommended for any corporate gathering.', rating: 5 },
              { name: 'Zainab Hassan', event: 'Birthday', text: 'The surprise package was incredible! My daughter&apos;s birthday will forever be remembered. Thank you!', rating: 5 },
            ].map((testimonial, idx) => (
              <div
                key={idx}
                className="card-glow rounded-lg p-8 fade-in"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <span key={i} className="text-[#d4a017] text-lg">
                      ★
                    </span>
                  ))}
                </div>
                <p className="text-gray-300 mb-4 italic">
                  &quot;{testimonial.text}&quot;
                </p>
                <div>
                  <p className="font-semibold text-white">{testimonial.name}</p>
                  <p className="text-[#d4a017] text-sm">{testimonial.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 animated-gradient" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h2 className="font-playfair text-5xl font-bold text-white mb-6">
            Ready to Plan Your <span className="text-[#d4a017]">Perfect Event?</span>
          </h2>
          <p className="text-lg text-[#fef3c7] mb-8">
            Let us bring your vision to life with our premium services
          </p>
          <Link
            href="/booking"
            className="inline-block gold-gradient-btn px-10 py-4 rounded-lg font-semibold text-lg"
          >
            Book Now
          </Link>
        </div>
      </section>

      <Footer />
    </>
  )
}

'use client'

import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { Phone, Mail, MessageCircle, MapPin } from 'lucide-react'
import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name || !formData.email || !formData.message) {
      alert('Please fill in all required fields')
      return
    }

    const message = `Hello Uggy Events,\n\nName: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\n\nMessage: ${formData.message}`

    window.open(
      `https://wa.me/2347012345678?text=${encodeURIComponent(message)}`,
      '_blank'
    )

    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: '', email: '', phone: '', message: '' })
    }, 3000)
  }

  const contactMethods = [
    {
      icon: Phone,
      title: 'Phone',
      value: '+234 (0) 701 234 5678',
      link: 'tel:+2347012345678',
    },
    {
      icon: Mail,
      title: 'Email',
      value: 'info@uggyevents.com',
      link: 'mailto:info@uggyevents.com',
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      value: 'Chat with us',
      link: 'https://wa.me/2347012345678',
    },
  ]

  const locations = [
    { city: 'Lagos', address: 'Victoria Island, Lagos' },
    { city: 'Abuja', address: 'Central Business District, Abuja' },
    { city: 'Port Harcourt', address: 'GRA, Port Harcourt' },
  ]

  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="section-bg-main pt-32 pb-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 animated-gradient opacity-30" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h1 className="font-playfair text-5xl sm:text-6xl font-bold text-white mb-4">
            Get In <span className="text-[#d4a017]">Touch</span>
          </h1>
          <p className="text-lg text-[#fef3c7]">
            We&apos;re here to help bring your vision to life
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="section-bg-alt py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {contactMethods.map((method, idx) => {
              const Icon = method.icon
              return (
                <a
                  key={idx}
                  href={method.link}
                  target="_blank"
                  rel="noreferrer"
                  className="card-glow rounded-lg p-8 text-center hover:scale-105 transition-transform"
                >
                  <div className="inline-block p-4 bg-[rgba(212,160,23,0.1)] rounded-lg mb-4">
                    <Icon size={32} className="text-[#d4a017]" />
                  </div>
                  <h3 className="font-playfair text-xl font-bold text-white mb-2">
                    {method.title}
                  </h3>
                  <p className="text-[#fef3c7] font-semibold">
                    {method.value}
                  </p>
                </a>
              )
            })}
          </div>

          {/* Locations */}
          <div>
            <h2 className="font-playfair text-3xl font-bold text-white mb-8 text-center">
              Our <span className="text-[#d4a017]">Locations</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {locations.map((loc, idx) => (
                <div key={idx} className="card-glow rounded-lg p-6 text-center">
                  <MapPin className="text-[#d4a017] mx-auto mb-3" size={28} />
                  <h3 className="font-playfair text-xl font-bold text-white mb-2">
                    {loc.city}
                  </h3>
                  <p className="text-gray-300 text-sm">
                    {loc.address}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="section-bg-main py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-4xl font-bold text-white mb-4">
              Send Us a <span className="text-[#d4a017]">Message</span>
            </h2>
            <p className="text-gray-400">
              We&apos;ll respond within 24 hours
            </p>
          </div>

          {submitted ? (
            <div className="bg-green-900/30 border border-green-600 rounded-lg p-8 text-center">
              <p className="text-2xl font-semibold text-[#d4a017] mb-2">✓ Message Sent!</p>
              <p className="text-gray-300">
                Thank you for reaching out. We&apos;ll get back to you shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="card-glow rounded-lg p-8 space-y-6">
              {/* Name */}
              <div>
                <label className="block text-white font-semibold mb-2">
                  Your Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-[#13101a] border border-[rgba(212,160,23,0.25)] rounded-lg px-4 py-3 text-white focus:border-[#d4a017] focus:outline-none transition"
                  placeholder="Full name"
                  required
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-white font-semibold mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-[#13101a] border border-[rgba(212,160,23,0.25)] rounded-lg px-4 py-3 text-white focus:border-[#d4a017] focus:outline-none transition"
                  placeholder="your@email.com"
                  required
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-white font-semibold mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full bg-[#13101a] border border-[rgba(212,160,23,0.25)] rounded-lg px-4 py-3 text-white focus:border-[#d4a017] focus:outline-none transition"
                  placeholder="+234 (0) 701 234 5678"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-white font-semibold mb-2">
                  Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-[#13101a] border border-[rgba(212,160,23,0.25)] rounded-lg px-4 py-3 text-white focus:border-[#d4a017] focus:outline-none transition resize-none"
                  placeholder="Your message here..."
                  rows={6}
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full gold-gradient-btn px-6 py-4 rounded-lg font-semibold text-lg"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 animated-gradient" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h2 className="font-playfair text-5xl font-bold text-white mb-6">
            Ready to Get <span className="text-[#d4a017]">Started?</span>
          </h2>
          <Link
            href="/booking"
            className="inline-block gold-gradient-btn px-10 py-4 rounded-lg font-semibold text-lg"
          >
            Book Your Event Now
          </Link>
        </div>
      </section>

      <Footer />
    </>
  )
}

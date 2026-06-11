'use client'

import { useState } from 'react'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { MessageCircle } from 'lucide-react'

export default function Booking() {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    eventType: '',
    serviceType: '',
    eventDate: '',
    location: '',
    guests: '',
    budget: '',
    notes: '',
  })

  const [submitted, setSubmitted] = useState(false)

  const eventTypes = ['Birthday', 'Wedding', 'Corporate', 'Baby Shower', 'Anniversary', 'Graduation', 'Burial', 'Naming Ceremony', 'Traditional', 'Religious']
  const serviceTypes = ['Decoration', 'Surprise Package', 'Rental', 'Catering', 'Photography', 'Full Planning']
  const budgetRanges = ['₦10,000 - ₦50,000', '₦50,000 - ₦100,000', '₦100,000 - ₦300,000', '₦300,000 - ₦500,000', '₦500,000+']

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Validate required fields
    if (!formData.fullName || !formData.phone || !formData.email || !formData.eventType || !formData.serviceType || !formData.eventDate || !formData.location) {
      alert('Please fill in all required fields')
      return
    }

    // Send via WhatsApp
    const message = `Hello Uggy Events, I would like to make a booking:\n\n*Booking Details*\nName: ${formData.fullName}\nPhone: ${formData.phone}\nEmail: ${formData.email}\n\n*Event Information*\nEvent Type: ${formData.eventType}\nService Type: ${formData.serviceType}\nEvent Date: ${formData.eventDate}\nLocation: ${formData.location}\nNumber of Guests: ${formData.guests || 'N/A'}\nBudget: ${formData.budget || 'N/A'}\n\n*Additional Notes*\n${formData.notes || 'None'}\n\nPlease confirm availability and send a quote.`

    window.open(
      `https://wa.me/2347012345678?text=${encodeURIComponent(message)}`,
      '_blank'
    )

    // Also send email via API
    try {
      await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
    } catch (error) {
      console.log('Email sending attempted')
    }

    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({
        fullName: '',
        phone: '',
        email: '',
        eventType: '',
        serviceType: '',
        eventDate: '',
        location: '',
        guests: '',
        budget: '',
        notes: '',
      })
    }, 3000)
  }

  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="section-bg-main pt-32 pb-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 animated-gradient opacity-30" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h1 className="font-playfair text-5xl sm:text-6xl font-bold text-white mb-4">
            Plan Your <span className="text-[#d4a017]">Event</span>
          </h1>
          <p className="text-lg text-[#fef3c7]">
            Fill in your details and we&apos;ll get back to you shortly
          </p>
        </div>
      </section>

      {/* Booking Form */}
      <section className="section-bg-alt py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <div>
              <h2 className="font-playfair text-3xl font-bold text-white mb-8">
                Event <span className="text-[#d4a017]">Details</span>
              </h2>

              {submitted ? (
                <div className="bg-green-900/30 border border-green-600 rounded-lg p-8 text-center">
                  <p className="text-2xl font-semibold text-[#d4a017] mb-2">✓ Success!</p>
                  <p className="text-gray-300">
                    Your booking has been submitted. We&apos;ll contact you via WhatsApp and email shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Full Name */}
                  <div>
                    <label className="block text-white font-semibold mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      className="w-full bg-[#13101a] border border-[rgba(212,160,23,0.25)] rounded-lg px-4 py-3 text-white focus:border-[#d4a017] focus:outline-none transition"
                      placeholder="Your full name"
                      required
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-white font-semibold mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-[#13101a] border border-[rgba(212,160,23,0.25)] rounded-lg px-4 py-3 text-white focus:border-[#d4a017] focus:outline-none transition"
                      placeholder="+234 (0) 701 234 5678"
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

                  {/* Event Type */}
                  <div>
                    <label className="block text-white font-semibold mb-2">
                      Event Type *
                    </label>
                    <select
                      name="eventType"
                      value={formData.eventType}
                      onChange={handleChange}
                      className="w-full bg-[#13101a] border border-[rgba(212,160,23,0.25)] rounded-lg px-4 py-3 text-white focus:border-[#d4a017] focus:outline-none transition"
                      required
                    >
                      <option value="">Select event type</option>
                      {eventTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Service Type */}
                  <div>
                    <label className="block text-white font-semibold mb-2">
                      Service Type *
                    </label>
                    <select
                      name="serviceType"
                      value={formData.serviceType}
                      onChange={handleChange}
                      className="w-full bg-[#13101a] border border-[rgba(212,160,23,0.25)] rounded-lg px-4 py-3 text-white focus:border-[#d4a017] focus:outline-none transition"
                      required
                    >
                      <option value="">Select service</option>
                      {serviceTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Event Date */}
                  <div>
                    <label className="block text-white font-semibold mb-2">
                      Event Date *
                    </label>
                    <input
                      type="date"
                      name="eventDate"
                      value={formData.eventDate}
                      onChange={handleChange}
                      className="w-full bg-[#13101a] border border-[rgba(212,160,23,0.25)] rounded-lg px-4 py-3 text-white focus:border-[#d4a017] focus:outline-none transition"
                      required
                    />
                  </div>

                  {/* Location */}
                  <div>
                    <label className="block text-white font-semibold mb-2">
                      Event Location *
                    </label>
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      className="w-full bg-[#13101a] border border-[rgba(212,160,23,0.25)] rounded-lg px-4 py-3 text-white focus:border-[#d4a017] focus:outline-none transition"
                      placeholder="City or venue name"
                      required
                    />
                  </div>

                  {/* Guests */}
                  <div>
                    <label className="block text-white font-semibold mb-2">
                      Number of Guests
                    </label>
                    <input
                      type="number"
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      className="w-full bg-[#13101a] border border-[rgba(212,160,23,0.25)] rounded-lg px-4 py-3 text-white focus:border-[#d4a017] focus:outline-none transition"
                      placeholder="Approximate number"
                    />
                  </div>

                  {/* Budget */}
                  <div>
                    <label className="block text-white font-semibold mb-2">
                      Budget Range
                    </label>
                    <select
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full bg-[#13101a] border border-[rgba(212,160,23,0.25)] rounded-lg px-4 py-3 text-white focus:border-[#d4a017] focus:outline-none transition"
                    >
                      <option value="">Select budget range</option>
                      {budgetRanges.map((range) => (
                        <option key={range} value={range}>
                          {range}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Notes */}
                  <div>
                    <label className="block text-white font-semibold mb-2">
                      Additional Notes
                    </label>
                    <textarea
                      name="notes"
                      value={formData.notes}
                      onChange={handleChange}
                      className="w-full bg-[#13101a] border border-[rgba(212,160,23,0.25)] rounded-lg px-4 py-3 text-white focus:border-[#d4a017] focus:outline-none transition resize-none"
                      placeholder="Any special requests or details"
                      rows={4}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full gold-gradient-btn px-6 py-4 rounded-lg font-semibold text-lg flex items-center justify-center gap-2"
                  >
                    <MessageCircle size={20} />
                    Send Booking via WhatsApp
                  </button>
                </form>
              )}
            </div>

            {/* Summary Card */}
            <div>
              <div className="sticky top-32">
                <h2 className="font-playfair text-3xl font-bold text-white mb-8">
                  Booking <span className="text-[#d4a017]">Summary</span>
                </h2>

                <div className="card-glow rounded-lg p-8 space-y-6">
                  {/* Event Type Summary */}
                  <div className="border-b border-[rgba(212,160,23,0.25)] pb-4">
                    <p className="text-gray-400 text-sm mb-1">Event Type</p>
                    <p className="text-white font-semibold text-lg">
                      {formData.eventType || 'Not selected'}
                    </p>
                  </div>

                  {/* Service Type Summary */}
                  <div className="border-b border-[rgba(212,160,23,0.25)] pb-4">
                    <p className="text-gray-400 text-sm mb-1">Service Type</p>
                    <p className="text-white font-semibold text-lg">
                      {formData.serviceType || 'Not selected'}
                    </p>
                  </div>

                  {/* Date Summary */}
                  <div className="border-b border-[rgba(212,160,23,0.25)] pb-4">
                    <p className="text-gray-400 text-sm mb-1">Event Date</p>
                    <p className="text-white font-semibold text-lg">
                      {formData.eventDate || 'Not selected'}
                    </p>
                  </div>

                  {/* Location Summary */}
                  <div className="border-b border-[rgba(212,160,23,0.25)] pb-4">
                    <p className="text-gray-400 text-sm mb-1">Location</p>
                    <p className="text-white font-semibold text-lg">
                      {formData.location || 'Not selected'}
                    </p>
                  </div>

                  {/* Guests Summary */}
                  <div className="border-b border-[rgba(212,160,23,0.25)] pb-4">
                    <p className="text-gray-400 text-sm mb-1">Guests</p>
                    <p className="text-white font-semibold text-lg">
                      {formData.guests || 'Not specified'}
                    </p>
                  </div>

                  {/* Budget Summary */}
                  <div>
                    <p className="text-gray-400 text-sm mb-1">Budget</p>
                    <p className="text-[#d4a017] font-semibold text-lg">
                      {formData.budget || 'Not specified'}
                    </p>
                  </div>

                  {/* Info Box */}
                  <div className="bg-[rgba(212,160,23,0.1)] border border-[rgba(212,160,23,0.25)] rounded-lg p-4 mt-8">
                    <p className="text-[#fef3c7] text-sm">
                      Once you submit, we&apos;ll send you a message via WhatsApp and email confirmation with next steps.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}

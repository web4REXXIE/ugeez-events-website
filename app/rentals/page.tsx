'use client'

import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { useState } from 'react'
import { ShoppingCart, X, MessageCircle } from 'lucide-react'

export default function Rentals() {
  const [selectedItems, setSelectedItems] = useState<Array<{ id: string; name: string; price: number; qty: number }>>([])
  const [cartOpen, setCartOpen] = useState(false)

  const rentalItems = [
    { id: '1', name: 'Wooden Chairs', category: 'Chairs & Tables', price: 2000, available: true },
    { id: '2', name: 'Dining Tables', category: 'Chairs & Tables', price: 5000, available: true },
    { id: '3', name: 'LED Lighting', category: 'Lighting', price: 8000, available: true },
    { id: '4', name: 'Spotlight', category: 'Lighting', price: 5000, available: true },
    { id: '5', name: 'Party Tent (20x20)', category: 'Canopies & Tents', price: 25000, available: true },
    { id: '6', name: 'Stage Setup', category: 'Decor Props', price: 15000, available: true },
    { id: '7', name: 'Sound System', category: 'Sound & AV', price: 20000, available: true },
    { id: '8', name: 'Projector & Screen', category: 'Sound & AV', price: 12000, available: true },
    { id: '9', name: 'Photo Booth', category: 'Photobooth', price: 10000, available: true },
    { id: '10', name: 'Red Carpet Backdrop', category: 'Backdrop', price: 8000, available: true },
  ]

  const addItem = (item: typeof rentalItems[0]) => {
    const existing = selectedItems.find((x) => x.id === item.id)
    if (existing) {
      setSelectedItems(
        selectedItems.map((x) =>
          x.id === item.id ? { ...x, qty: x.qty + 1 } : x
        )
      )
    } else {
      setSelectedItems([
        ...selectedItems,
        { id: item.id, name: item.name, price: item.price, qty: 1 },
      ])
    }
  }

  const removeItem = (id: string) => {
    setSelectedItems(selectedItems.filter((x) => x.id !== id))
  }

  const updateQty = (id: string, qty: number) => {
    if (qty <= 0) {
      removeItem(id)
    } else {
      setSelectedItems(
        selectedItems.map((x) => (x.id === id ? { ...x, qty } : x))
      )
    }
  }

  const total = selectedItems.reduce((sum, item) => sum + item.price * item.qty, 0)

  const handleWhatsAppRequest = () => {
    const message = `Hello Uggy Events, I would like to request the following rentals:\n\n${selectedItems
      .map((item) => `- ${item.name} x${item.qty} @ ₦${item.price.toLocaleString()}/day`)
      .join('\n')}\n\nTotal: ₦${total.toLocaleString()}/day\n\nPlease confirm availability and finalize booking.`
    window.open(
      `https://wa.me/2347012345678?text=${encodeURIComponent(message)}`,
      '_blank'
    )
  }

  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="section-bg-main pt-32 pb-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 animated-gradient opacity-30" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h1 className="font-playfair text-5xl sm:text-6xl font-bold text-white mb-4">
            Event <span className="text-[#d4a017]">Rentals</span>
          </h1>
          <p className="text-lg text-[#fef3c7]">
            Everything you need to make your event unforgettable
          </p>
        </div>
      </section>

      <div className="flex gap-8">
        {/* Main Content */}
        <section className="section-bg-alt py-20 px-4 sm:px-6 lg:px-8 flex-1">
          <div className="max-w-6xl mx-auto">
            <div className="mb-12">
              <h2 className="font-playfair text-3xl font-bold text-white mb-6">
                Available Equipment
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {rentalItems.map((item) => (
                <div key={item.id} className="card-glow rounded-lg p-6">
                  <div className="h-32 bg-gradient-to-br from-[#2d1b69] to-[#1a0a3e] rounded-lg mb-4 flex items-center justify-center">
                    <span className="text-gray-400 text-sm">Rental Image</span>
                  </div>
                  <h3 className="font-playfair text-lg font-bold text-white mb-2">
                    {item.name}
                  </h3>
                  <p className="text-[#d4a017] text-xs mb-3 font-semibold">
                    {item.category}
                  </p>
                  <div className="flex items-center justify-between">
                    <p className="text-2xl font-bold text-[#ffd700]">
                      ₦{item.price.toLocaleString()}
                    </p>
                    <button
                      onClick={() => addItem(item)}
                      className="gold-gradient-btn px-4 py-2 rounded-lg text-sm font-semibold"
                    >
                      Add
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Cart Sidebar - Desktop */}
        <aside className="hidden lg:flex w-96 section-bg-main sticky top-32 h-fit flex-col border-l border-[rgba(212,160,23,0.25)] p-6 rounded-lg">
          <h3 className="font-playfair text-xl font-bold text-white mb-6 flex items-center gap-2">
            <ShoppingCart size={24} className="text-[#d4a017]" />
            Your Cart
          </h3>

          {selectedItems.length === 0 ? (
            <p className="text-gray-400 text-center py-8">
              Select items to add to cart
            </p>
          ) : (
            <>
              <div className="space-y-4 flex-1 mb-6 max-h-96 overflow-y-auto">
                {selectedItems.map((item) => (
                  <div key={item.id} className="bg-[#13101a] rounded p-3 border border-[rgba(212,160,23,0.25)]">
                    <div className="flex justify-between items-start mb-2">
                      <p className="text-white font-semibold text-sm">{item.name}</p>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-gray-400 hover:text-[#d4a017]"
                      >
                        <X size={16} />
                      </button>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex gap-2">
                        <button
                          onClick={() => updateQty(item.id, item.qty - 1)}
                          className="text-[#d4a017] hover:bg-[rgba(212,160,23,0.2)] px-2 py-1 rounded"
                        >
                          -
                        </button>
                        <span className="text-white px-2">{item.qty}</span>
                        <button
                          onClick={() => updateQty(item.id, item.qty + 1)}
                          className="text-[#d4a017] hover:bg-[rgba(212,160,23,0.2)] px-2 py-1 rounded"
                        >
                          +
                        </button>
                      </div>
                      <p className="text-[#ffd700] font-bold">
                        ₦{(item.price * item.qty).toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-[rgba(212,160,23,0.25)] pt-4">
                <div className="mb-4">
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-400">Total per day:</span>
                    <span className="text-2xl font-bold text-[#d4a017]">
                      ₦{total.toLocaleString()}
                    </span>
                  </div>
                </div>
                <button
                  onClick={handleWhatsAppRequest}
                  className="w-full gold-gradient-btn px-4 py-3 rounded-lg font-semibold flex items-center justify-center gap-2"
                >
                  <MessageCircle size={18} />
                  Send Request via WhatsApp
                </button>
              </div>
            </>
          )}
        </aside>
      </div>

      <Footer />
    </>
  )
}

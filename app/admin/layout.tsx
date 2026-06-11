'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { LogOut, Menu, X } from 'lucide-react'
import Link from 'next/link'

interface AdminLayoutProps {
  children: React.ReactNode
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    const auth = localStorage.getItem('adminAuth')
    if (auth === 'true') {
      setIsAuthenticated(true)
    }
  }, [])

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === 'uggyevents2024') {
      setIsAuthenticated(true)
      localStorage.setItem('adminAuth', 'true')
      setPassword('')
    } else {
      alert('Invalid password')
    }
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    localStorage.removeItem('adminAuth')
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#080608] flex items-center justify-center p-4">
        <div className="card-glow rounded-lg p-8 max-w-md w-full">
          <h1 className="font-playfair text-3xl font-bold text-white mb-2 text-center">
            <span className="text-[#d4a017]">Uggy</span> Admin
          </h1>
          <p className="text-gray-400 text-center mb-8">
            Enter your password to access the admin panel
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Admin password"
              className="w-full bg-[#13101a] border border-[rgba(212,160,23,0.25)] rounded-lg px-4 py-3 text-white focus:border-[#d4a017] focus:outline-none transition"
            />
            <button
              type="submit"
              className="w-full gold-gradient-btn px-6 py-3 rounded-lg font-semibold"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    )
  }

  const navItems = [
    { href: '/admin', label: 'Dashboard' },
    { href: '/admin/services', label: 'Services' },
    { href: '/admin/rentals', label: 'Rentals' },
    { href: '/admin/packages', label: 'Packages' },
    { href: '/admin/catering', label: 'Catering' },
    { href: '/admin/gallery', label: 'Gallery' },
    { href: '/admin/bookings', label: 'Bookings' },
  ]

  return (
    <div className="min-h-screen bg-[#080608]">
      {/* Header */}
      <header className="bg-[#0e0a14] border-b border-[rgba(212,160,23,0.25)] sticky top-0 z-40">
        <div className="flex items-center justify-between p-4">
          <Link href="/admin" className="font-playfair text-2xl font-bold">
            <span className="text-[#d4a017]">Uggy</span>
            <span className="text-white"> Admin</span>
          </Link>

          <div className="hidden md:flex gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-gray-400 hover:text-[#d4a017] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={handleLogout}
              className="gold-outline-btn px-4 py-2 rounded-lg font-semibold flex items-center gap-2"
            >
              <LogOut size={18} />
              Logout
            </button>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="md:hidden text-[#d4a017]"
            >
              {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {sidebarOpen && (
          <div className="md:hidden border-t border-[rgba(212,160,23,0.25)] p-4 space-y-3">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block text-gray-400 hover:text-[#d4a017] transition-colors py-2"
                onClick={() => setSidebarOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </header>

      {/* Content */}
      <main className="p-4 sm:p-6 lg:p-8">
        {children}
      </main>
    </div>
  )
}
